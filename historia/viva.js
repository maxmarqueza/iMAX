/* Portada IMAX. Usa three.js (MIT), GSAP (gsap.com/standard-license) y Motion (MIT). Se genera con tools/build-historia.mjs */
var gx=0,lp=1,xx=2;var cp=0,Ps=1,_x=2,qo=3,Qi=0,Xn=1,Ti=2,Is=0,Xo=1,up=2,hp=3,fp=4,Zu=5;var Ds=100,vx=101,yx=102,Mx=103,Sx=104,vl=200,yl=201,bx=202,wx=203,dp=204,pp=205,Tx=206,Ax=207,Ex=208,Cx=209,Rx=210,Px=211,Ix=212,Dx=213,Lx=214,uu=0,hu=1,fu=2,Lo=3,du=4,pu=5,mu=6,gu=7,mp=0,Nx=1,Fx=2,er=0,gp=1,xp=2,_p=3,vp=4,yp=5,Mp=6,Sp=7;var bp=300,wr=301,Kr=302,Ml=303,Sl=304,xu=1e3,Hn=1001,_u=1002,vt=1003,$u=1004;var wp=1005;var qt=1006,Ox=1007;var tr=1008;var cn=1009,Tp=1010,Ap=1011,Yo=1012,Ku=1013,Qn=1014,yn=1015,hn=1016,Ju=1017,Qu=1018,Ls=1020,Ep=35902,Cp=35899,Rp=1021,Pp=1022,fn=1023,Zi=1026,nr=1027,eh=1028,th=1029,hi=1030,nh=1031;var ih=1033,bl=33776,wl=33777,Tl=33778,Al=33779,rh=35840,sh=35841,oh=35842,ah=35843,lh=36196,ch=37492,uh=37496,hh=37488,fh=37489,El=37490,dh=37491,ph=37808,mh=37809,gh=37810,xh=37811,_h=37812,vh=37813,yh=37814,Mh=37815,Sh=37816,bh=37817,wh=37818,Th=37819,Ah=37820,Eh=37821,Ch=36492,Rh=36494,Ph=36495,Ih=36283,Dh=36284,Cl=36285,Lh=36286;var Za=2300,vu=2301,lu=2302,Jd=2303,Qd=2400,ep=2401,tp=2402;var Ux=3200;var Ip=0,Bx=1,Bi="",Gn="srgb",$a="srgb-linear",Ka="linear",It="srgb";var cu=7680;var zx=519,Vx=512,kx=513,Gx=514,Rl=515,Hx=516,Wx=517,Dp=518,Lp=519,qx=35044;var Pl="300 es",bi=2e3,No=2001;function xS(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var _S={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_S.Float16Array=Float16Array);function vS(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ja(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xx(){let n=Ja("canvas");return n.style.display="block",n}var Fg={},Fo=null;function Np(...n){let e="THREE."+n.shift();Fo?Fo("log",e,...n):console.log(e,...n)}function Yx(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function et(...n){n=Yx(n);let e="THREE."+n.shift();if(Fo)Fo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Qe(...n){n=Yx(n);let e="THREE."+n.shift();if(Fo)Fo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ji(...n){let e=n.join(" ");e in Fg||(Fg[e]=!0,et(...n))}function jx(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Zx={[uu]:uu,[fu]:mu,[du]:du,[Lo]:pu,[hu]:hu,[mu]:fu,[gu]:gu,[pu]:Lo},$i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Td=Math.PI/180,yu=180/Math.PI;function jo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]).toLowerCase()}function pt(n,e,t){return Math.max(e,Math.min(t,n))}function yS(n,e){return(n%e+e)%e}function Ad(n,e,t){return(1-t)*n+t*e}function Nh(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Fp(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function MS(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Fp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function SS(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Fp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var kp=class kp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};kp.prototype.isVector2=!0;var Te=kp,Ki=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],h=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(f!==x||l!==h||c!==d||u!==g){let p=l*h+c*d+u*g+f*x;p<0&&(h=-h,d=-d,g=-g,x=-x,p=-p);let m=1-a;if(p<.9995){let v=Math.acos(p),S=Math.sin(v);m=Math.sin(m*v)/S,a=Math.sin(a*v)/S,l=l*m+h*a,c=c*m+d*a,u=u*m+g*a,f=f*m+x*a}else{l=l*m+h*a,c=c*m+d*a,u=u*m+g*a,f=f*m+x*a;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],h=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+u*f+l*d-c*h,e[t+1]=l*g+u*h+c*f-a*d,e[t+2]=c*g+u*d+a*h-l*f,e[t+3]=u*g-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),h=l(i/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"YZX":this._x=h*u*f+c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f-h*d*g;break;case"XZY":this._x=h*u*f-c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f+h*d*g;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Gp=class Gp{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Og.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Og.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ed.copy(this).projectOnVector(e),this.sub(Ed)}reflect(e){return this.sub(Ed.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gp.prototype.isVector3=!0;var q=Gp,Ed=new q,Og=new Ki,Hp=class Hp{constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],g=i[8],x=r[0],p=r[3],m=r[6],v=r[1],S=r[4],M=r[7],b=r[2],w=r[5],_=r[8];return s[0]=o*x+a*v+l*b,s[3]=o*p+a*S+l*w,s[6]=o*m+a*M+l*_,s[1]=c*x+u*v+f*b,s[4]=c*p+u*S+f*w,s[7]=c*m+u*M+f*_,s[2]=h*x+d*v+g*b,s[5]=h*p+d*S+g*w,s[8]=h*m+d*M+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*s,d=c*s-o*l,g=t*f+i*h+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(r*c-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=h*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ji("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cd.makeScale(e,t)),this}rotate(e){return ji("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cd.makeRotation(-e)),this}translate(e,t){return ji("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Hp.prototype.isMatrix3=!0;var rt=Hp,Cd=new rt,Ug=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bg=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bS(){let n={enabled:!0,workingColorSpace:$a,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===It&&(r.r=vr(r.r),r.g=vr(r.g),r.b=vr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===It&&(r.r=Do(r.r),r.g=Do(r.g),r.b=Do(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Bi?Ka:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[$a]:{primaries:e,whitePoint:i,transfer:Ka,toXYZ:Ug,fromXYZ:Bg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gn},outputColorSpaceConfig:{drawingBufferColorSpace:Gn}},[Gn]:{primaries:e,whitePoint:i,transfer:It,toXYZ:Ug,fromXYZ:Bg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gn}}}),n}var _t=bS();function vr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Do(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _o,Mu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{_o===void 0&&(_o=Ja("canvas")),_o.width=e.width,_o.height=e.height;let r=_o.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=_o}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ja("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=vr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(vr(t[i]/255)*255):t[i]=vr(t[i]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wS=0,Oo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wS++}),this.uuid=jo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Rd(r[o].image)):s.push(Rd(r[o]))}else s=Rd(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Rd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Mu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var TS=0,Pd=new q,qn=class n extends $i{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Hn,r=Hn,s=qt,o=tr,a=fn,l=cn,c=n.DEFAULT_ANISOTROPY,u=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:TS++}),this.uuid=jo(),this.name="",this.source=new Oo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pd).x}get height(){return this.source.getSize(Pd).y}get depth(){return this.source.getSize(Pd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xu:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case _u:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xu:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case _u:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=bp;qn.DEFAULT_ANISOTROPY=1;var Wp=class Wp{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(d+1)/2,b=(m+1)/2,w=(u+h)/4,_=(f+x)/4,y=(g+p)/4;return S>M&&S>b?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=w/i,s=_/i):M>b?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=w/r,s=y/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=_/s,r=y/s),this.set(i,r,s,t),this}let v=Math.sqrt((p-g)*(p-g)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(f-x)/v,this.z=(h-u)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wp.prototype.isVector4=!0;var Ne=Wp,Su=class extends $i{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ne(0,0,e,t),this.scissorTest=!1,this.viewport=new Ne(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new qn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Oo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jt=class extends Su{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Qa=class extends qn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=vt,this.minFilter=vt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bu=class extends qn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=vt,this.minFilter=vt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ju=class ju{constructor(e,t,i,r,s,o,a,l,c,u,f,h,d,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,f,h,d,g,x,p)}set(e,t,i,r,s,o,a,l,c,u,f,h,d,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ju().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/vo.setFromMatrixColumn(e,0).length(),s=1/vo.setFromMatrixColumn(e,1).length(),o=1/vo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=o*u,d=o*f,g=a*u,x=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=h-x*c,t[9]=-a*l,t[2]=x-h*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,g=c*u,x=c*f;t[0]=h+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=x+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,g=c*u,x=c*f;t[0]=h-x*a,t[4]=-o*f,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=x-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,g=a*u,x=a*f;t[0]=l*u,t[4]=g*c-d,t[8]=h*c+x,t[1]=l*f,t[5]=x*c+h,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-h*f,t[8]=g*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+g,t[10]=h-x*f}else if(e.order==="XZY"){let h=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+x,t[5]=o*u,t[9]=d*f-g,t[2]=g*f-d,t[6]=a*u,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(AS,e,ES)}lookAt(e,t,i){let r=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Vr.crossVectors(i,oi),Vr.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Vr.crossVectors(i,oi)),Vr.normalize(),Nc.crossVectors(oi,Vr),r[0]=Vr.x,r[4]=Nc.x,r[8]=oi.x,r[1]=Vr.y,r[5]=Nc.y,r[9]=oi.y,r[2]=Vr.z,r[6]=Nc.z,r[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],g=i[2],x=i[6],p=i[10],m=i[14],v=i[3],S=i[7],M=i[11],b=i[15],w=r[0],_=r[4],y=r[8],A=r[12],E=r[1],I=r[5],D=r[9],C=r[13],N=r[2],H=r[6],Y=r[10],z=r[14],Z=r[3],X=r[7],ae=r[11],oe=r[15];return s[0]=o*w+a*E+l*N+c*Z,s[4]=o*_+a*I+l*H+c*X,s[8]=o*y+a*D+l*Y+c*ae,s[12]=o*A+a*C+l*z+c*oe,s[1]=u*w+f*E+h*N+d*Z,s[5]=u*_+f*I+h*H+d*X,s[9]=u*y+f*D+h*Y+d*ae,s[13]=u*A+f*C+h*z+d*oe,s[2]=g*w+x*E+p*N+m*Z,s[6]=g*_+x*I+p*H+m*X,s[10]=g*y+x*D+p*Y+m*ae,s[14]=g*A+x*C+p*z+m*oe,s[3]=v*w+S*E+M*N+b*Z,s[7]=v*_+S*I+M*H+b*X,s[11]=v*y+S*D+M*Y+b*ae,s[15]=v*A+S*C+M*z+b*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],g=e[3],x=e[7],p=e[11],m=e[15],v=l*d-c*h,S=a*d-c*f,M=a*h-l*f,b=o*d-c*u,w=o*h-l*u,_=o*f-a*u;return t*(x*v-p*S+m*M)-i*(g*v-p*b+m*w)+r*(g*S-x*b+m*_)-s*(g*M-x*w+p*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],g=e[12],x=e[13],p=e[14],m=e[15],v=t*a-i*o,S=t*l-r*o,M=t*c-s*o,b=i*l-r*a,w=i*c-s*a,_=r*c-s*l,y=u*x-f*g,A=u*p-h*g,E=u*m-d*g,I=f*p-h*x,D=f*m-d*x,C=h*m-d*p,N=v*C-S*D+M*I+b*E-w*A+_*y;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/N;return e[0]=(a*C-l*D+c*I)*H,e[1]=(r*D-i*C-s*I)*H,e[2]=(x*_-p*w+m*b)*H,e[3]=(h*w-f*_-d*b)*H,e[4]=(l*E-o*C-c*A)*H,e[5]=(t*C-r*E+s*A)*H,e[6]=(p*M-g*_-m*S)*H,e[7]=(u*_-h*M+d*S)*H,e[8]=(o*D-a*E+c*y)*H,e[9]=(i*E-t*D-s*y)*H,e[10]=(g*w-x*M+m*v)*H,e[11]=(f*M-u*w-d*v)*H,e[12]=(a*A-o*I-l*y)*H,e[13]=(t*I-i*A+r*y)*H,e[14]=(x*S-g*b-p*v)*H,e[15]=(u*b-f*S+h*v)*H,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,h=s*c,d=s*u,g=s*f,x=o*u,p=o*f,m=a*f,v=l*c,S=l*u,M=l*f,b=i.x,w=i.y,_=i.z;return r[0]=(1-(x+m))*b,r[1]=(d+M)*b,r[2]=(g-S)*b,r[3]=0,r[4]=(d-M)*w,r[5]=(1-(h+m))*w,r[6]=(p+v)*w,r[7]=0,r[8]=(g+S)*_,r[9]=(p-v)*_,r[10]=(1-(h+x))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=vo.set(r[0],r[1],r[2]).length(),a=vo.set(r[4],r[5],r[6]).length(),l=vo.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Li.copy(this);let c=1/o,u=1/a,f=1/l;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=u,Li.elements[5]*=u,Li.elements[6]*=u,Li.elements[8]*=f,Li.elements[9]*=f,Li.elements[10]*=f,t.setFromRotationMatrix(Li),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=bi,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(i-r),h=(t+e)/(t-e),d=(i+r)/(i-r),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===bi)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===No)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=bi,l=!1){let c=this.elements,u=2/(t-e),f=2/(i-r),h=-(t+e)/(t-e),d=-(i+r)/(i-r),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===bi)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===No)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ju.prototype.isMatrix4=!0;var Rt=ju,vo=new q,Li=new Rt,AS=new q(0,0,0),ES=new q(1,1,1),Vr=new q,Nc=new q,oi=new q,zg=new Rt,Vg=new Ki,Wr=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-pt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return zg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vg.setFromEuler(this),this.setFromQuaternion(Vg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wr.DEFAULT_ORDER="XYZ";var el=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},CS=0,kg=new q,yo=new Ki,pr=new Rt,Fc=new q,Va=new q,RS=new q,PS=new Ki,Gg=new q(1,0,0),Hg=new q(0,1,0),Wg=new q(0,0,1),qg={type:"added"},IS={type:"removed"},Mo={type:"childadded",child:null},Id={type:"childremoved",child:null},Dd=!0,Ld=!0,bn=class n extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:CS++}),this.uuid=jo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new q,t=new Wr,i=new Ki,r=new q(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Rt},normalMatrix:{value:new rt}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=Dd,this.matrixWorldAutoUpdate=Ld,this.matrixWorldNeedsUpdate=!1,this.layers=new el,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yo.setFromAxisAngle(e,t),this.quaternion.multiply(yo),this}rotateOnWorldAxis(e,t){return yo.setFromAxisAngle(e,t),this.quaternion.premultiply(yo),this}rotateX(e){return this.rotateOnAxis(Gg,e)}rotateY(e){return this.rotateOnAxis(Hg,e)}rotateZ(e){return this.rotateOnAxis(Wg,e)}translateOnAxis(e,t){return kg.copy(e).applyQuaternion(this.quaternion),this.position.add(kg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gg,e)}translateY(e){return this.translateOnAxis(Hg,e)}translateZ(e){return this.translateOnAxis(Wg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Fc.copy(e):Fc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pr.lookAt(Va,Fc,this.up):pr.lookAt(Fc,Va,this.up),this.quaternion.setFromRotationMatrix(pr),r&&(pr.extractRotation(r.matrixWorld),yo.setFromRotationMatrix(pr),this.quaternion.premultiply(yo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qg),Mo.child=e,this.dispatchEvent(Mo),Mo.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(IS),Id.child=e,this.dispatchEvent(Id),Id.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pr.multiply(e.parent.matrixWorld)),e.applyMatrix4(pr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qg),Mo.child=e,this.dispatchEvent(Mo),Mo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,e,RS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,PS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ji('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ji('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ji('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ld}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ji('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ld=e}};bn.DEFAULT_UP=new q(0,1,0);var en=class extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},DS={type:"move"},Uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(DS)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new en;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},$x={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function Nd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var yt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=_t.workingColorSpace){return this.r=e,this.g=t,this.b=i,_t.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=_t.workingColorSpace){if(e=yS(e,1),t=pt(t,0,1),i=pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Nd(o,s,e+1/3),this.g=Nd(o,s,e),this.b=Nd(o,s,e-1/3)}return _t.colorSpaceToWorking(this,r),this}setStyle(e,t=Gn){function i(s){s!==void 0&&parseFloat(s)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gn){let i=$x[e.toLowerCase()];return i!==void 0?this.setHex(i,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}copyLinearToSRGB(e){return this.r=Do(e.r),this.g=Do(e.g),this.b=Do(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gn){return _t.workingToColorSpace(Fn.copy(this),e),Math.round(pt(Fn.r*255,0,255))*65536+Math.round(pt(Fn.g*255,0,255))*256+Math.round(pt(Fn.b*255,0,255))}getHexString(e=Gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(Fn.copy(this),t);let i=Fn.r,r=Fn.g,s=Fn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=Gn){_t.workingToColorSpace(Fn.copy(this),e);let t=Fn.r,i=Fn.g,r=Fn.b;return e!==Gn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(Ss),Ni.s===0&&(Ni.h=Ss.h),Ss.s===0&&(Ss.h=Ni.h);let i=Ad(Ni.h,Ss.h,t),r=Ad(Ni.s,Ss.s,t),s=Ad(Ni.l,Ss.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new yt;yt.NAMES=$x;var Mr=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wr,this.environmentIntensity=1,this.environmentRotation=new Wr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fi=new q,mr=new q,Fd=new q,gr=new q,So=new q,bo=new q,Xg=new q,Od=new q,Ud=new q,Bd=new q,zd=new Ne,Vd=new Ne,kd=new Ne,tl=class n{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Fi.subVectors(e,t),r.cross(Fi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Fi.subVectors(r,t),mr.subVectors(i,t),Fd.subVectors(e,t);let o=Fi.dot(Fi),a=Fi.dot(mr),l=Fi.dot(Fd),c=mr.dot(mr),u=mr.dot(Fd),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,g=(o*u-a*l)*h;return s.set(1-d-g,g,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,gr)===null?!1:gr.x>=0&&gr.y>=0&&gr.x+gr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,gr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,gr.x),l.addScaledVector(o,gr.y),l.addScaledVector(a,gr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return zd.setScalar(0),Vd.setScalar(0),kd.setScalar(0),zd.fromBufferAttribute(e,t),Vd.fromBufferAttribute(e,i),kd.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(zd,s.x),o.addScaledVector(Vd,s.y),o.addScaledVector(kd,s.z),o}static isFrontFacing(e,t,i,r){return Fi.subVectors(i,t),mr.subVectors(e,t),Fi.cross(mr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fi.subVectors(this.c,this.b),mr.subVectors(this.a,this.b),Fi.cross(mr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;So.subVectors(r,i),bo.subVectors(s,i),Od.subVectors(e,i);let l=So.dot(Od),c=bo.dot(Od);if(l<=0&&c<=0)return t.copy(i);Ud.subVectors(e,r);let u=So.dot(Ud),f=bo.dot(Ud);if(u>=0&&f<=u)return t.copy(r);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(So,o);Bd.subVectors(e,s);let d=So.dot(Bd),g=bo.dot(Bd);if(g>=0&&d<=g)return t.copy(s);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(bo,a);let p=u*g-d*f;if(p<=0&&f-u>=0&&d-g>=0)return Xg.subVectors(s,r),a=(f-u)/(f-u+(d-g)),t.copy(r).addScaledVector(Xg,a);let m=1/(p+x+h);return o=x*m,a=h*m,t.copy(i).addScaledVector(So,o).addScaledVector(bo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ji=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Oi):Oi.fromBufferAttribute(s,o),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Oc.copy(i.boundingBox)),Oc.applyMatrix4(e.matrixWorld),this.union(Oc)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ka),Uc.subVectors(this.max,ka),wo.subVectors(e.a,ka),To.subVectors(e.b,ka),Ao.subVectors(e.c,ka),!Gd(LS,wo,To,Ao,Uc)))return!1;kr.subVectors(To,wo),Gr.subVectors(Ao,To),bs.subVectors(wo,Ao);let t=[0,-kr.z,kr.y,0,-Gr.z,Gr.y,0,-bs.z,bs.y,kr.z,0,-kr.x,Gr.z,0,-Gr.x,bs.z,0,-bs.x,-kr.y,kr.x,0,-Gr.y,Gr.x,0,-bs.y,bs.x,0];return Gd(t,wo,To,Ao,Uc)?(Bc.crossVectors(kr,Gr),t=[Bc.x,Bc.y,Bc.z],Gd(t,wo,To,Ao,Uc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xr=[new q,new q,new q,new q,new q,new q,new q,new q],Oi=new q,Oc=new Ji,wo=new q,To=new q,Ao=new q,kr=new q,Gr=new q,bs=new q,ka=new q,Uc=new q,Bc=new q,ws=new q,LS=[1,0,0,0,1,0,0,0,1];function Gd(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ws.fromArray(n,s);let a=r.x*Math.abs(ws.x)+r.y*Math.abs(ws.y)+r.z*Math.abs(ws.z),l=e.dot(ws),c=t.dot(ws),u=i.dot(ws);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var ln=new q,zc=new Te,NS=0,Gt=class extends $i{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:NS++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=qx,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=e!==void 0?Fp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zc.fromBufferAttribute(this,t),zc.applyMatrix3(e),this.setXY(t,zc.x,zc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):MS(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):SS(e,this.array)}};var nl=class extends Gt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var il=class extends Gt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Wn=class extends Gt{constructor(e,t,i){super(new Float32Array(e),t,i)}},FS=new Ji,Ga=new q,Hd=new q,qr=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):FS.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ga.subVectors(e,this.center);let t=Ga.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ga,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ga.copy(e.center).add(Hd)),this.expandByPoint(Ga.copy(e.center).sub(Hd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},OS=0,Si=new Rt,Wd=new bn,Eo=new q,ai=new Ji,Ha=new Ji,Xi=new q,Vc=new q,kc=new q,wn=class n extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:OS++}),this.uuid=jo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xS(e)?il:nl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new rt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Si.makeRotationFromQuaternion(e),this.applyMatrix4(Si),this}rotateX(e){return Si.makeRotationX(e),this.applyMatrix4(Si),this}rotateY(e){return Si.makeRotationY(e),this.applyMatrix4(Si),this}rotateZ(e){return Si.makeRotationZ(e),this.applyMatrix4(Si),this}translate(e,t,i){return Si.makeTranslation(e,t,i),this.applyMatrix4(Si),this}scale(e,t,i){return Si.makeScale(e,t,i),this.applyMatrix4(Si),this}lookAt(e){return Wd.lookAt(e),Wd.updateMatrix(),this.applyMatrix4(Wd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Eo).negate(),this.translate(Eo.x,Eo.y,Eo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wn(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ai.setFromBufferAttribute(s),this.morphTargetsRelative?(Vc.addVectors(this.boundingBox.min,ai.min),kc.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Vc),this.boundingBox.expandByPoint(kc)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let i=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ha.setFromBufferAttribute(a),this.morphTargetsRelative?(Vc.addVectors(ai.min,Ha.min),kc.addVectors(ai.max,Ha.max),ai.expandByPoint(Vc),ai.expandByPoint(kc)):(ai.expandByPoint(Ha.min),ai.expandByPoint(Ha.max))}ai.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Xi.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Xi));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Xi.fromBufferAttribute(a,c),l&&(Eo.fromBufferAttribute(e,c),Xi.add(Eo)),r=Math.max(r,i.distanceToSquared(Xi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Gt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)a[A]=new q,l[A]=new q;let u=new q,f=new q,h=new q,d=new Te,g=new Te,x=new Te,p=new q,m=new q;function v(A,E,I){c[A]=c[E]=c[I]=1,u.fromBufferAttribute(i,A),f.fromBufferAttribute(i,E),h.fromBufferAttribute(i,I),d.fromBufferAttribute(s,A),g.fromBufferAttribute(s,E),x.fromBufferAttribute(s,I),f.sub(u),h.sub(u),g.sub(d),x.sub(d);let D=1/(g.x*x.y-x.x*g.y);isFinite(D)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(h,-g.y).multiplyScalar(D),m.copy(h).multiplyScalar(g.x).addScaledVector(f,-x.x).multiplyScalar(D),a[A].add(p),a[E].add(p),a[I].add(p),l[A].add(m),l[E].add(m),l[I].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let A=0,E=S.length;A<E;++A){let I=S[A],D=I.start,C=I.count;for(let N=D,H=Math.min(e.count,D+C);N<H;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let M=new q,b=new q,w=new q,_=new q;function y(A){w.fromBufferAttribute(r,A),_.copy(w);let E=a[A];M.copy(E),M.sub(w.multiplyScalar(w.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),b.crossVectors(_,E);let D=b.dot(l[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,D)}for(let A=0,E=i.count;A<E;++A)c[A]&&y(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let r=new q,s=new q,o=new q,a=new q,l=new q,c=new q,u=new q,f=new q;if(e)for(let h=0,d=e.count;h<d;h+=3){let g=e.getX(h+0),x=e.getX(h+1),p=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xi.fromBufferAttribute(e,t),Xi.normalize(),e.setXYZ(t,Xi.x,Xi.y,Xi.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let m=0;m<u;m++)h[g++]=c[d++]}return new Gt(h,u,f)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var qd=new q,US=new q,BS=new rt,Ui=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=qd.subVectors(i,t).cross(US.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(qd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||BS.getNormalMatrix(e),r=this.coplanarPoint(qd).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},zS=0,Es=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zS++}),this.uuid=jo(),this.name="",this.type="Material",this.blending=Xo,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dp,this.blendDst=pp,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=Lo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cu,this.stencilZFail=cu,this.stencilZPass=cu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new yt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ui().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Te().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var _r=new q,Xd=new q,Gc=new q,Hc=new q,wu=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_r)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_r.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_r.copy(this.origin).addScaledVector(this.direction,t),_r.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Xd.copy(e).add(t).multiplyScalar(.5),Gc.copy(t).sub(e).normalize(),Hc.copy(this.origin).sub(Xd);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Gc),a=Hc.dot(this.direction),l=-Hc.dot(Gc),c=Hc.lengthSq(),u=Math.abs(1-o*o),f,h,d,g;if(u>0)if(f=o*l-a,h=o*a-l,g=s*u,f>=0)if(h>=-g)if(h<=g){let x=1/u;f*=x,h*=x,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Xd).addScaledVector(Gc,h),d}intersectSphere(e,t){if(e.radius<0)return null;_r.subVectors(e.center,this.origin);let i=_r.dot(this.direction),r=_r.dot(_r)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,_r)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,g=t.x-o.x,x=t.y-o.y,p=t.z-o.z,m=i.x-o.x,v=i.y-o.y,S=i.z-o.z,M=Math.abs(l),b=Math.abs(c),w=Math.abs(u),_,y,A,E,I,D,C,N,H,Y,z,Z;if(M>=b&&M>=w?(A=l,D=f,H=g,Z=m,l>=0?(_=c,y=u,E=h,I=d,C=x,N=p,Y=v,z=S):(_=u,y=c,E=d,I=h,C=p,N=x,Y=S,z=v)):b>=w?(A=c,D=h,H=x,Z=v,c>=0?(_=u,y=l,E=d,I=f,C=p,N=g,Y=S,z=m):(_=l,y=u,E=f,I=d,C=g,N=p,Y=m,z=S)):(A=u,D=d,H=p,Z=S,u>=0?(_=l,y=c,E=f,I=h,C=g,N=x,Y=m,z=v):(_=c,y=l,E=h,I=f,C=x,N=g,Y=v,z=m)),A===0)return null;let X=_/A,ae=y/A,oe=1/A,fe=E-X*D,Se=I-ae*D,V=C-X*H,te=N-ae*H,Q=Y-X*Z,le=z-ae*Z,ee=Q*te-le*V,he=fe*le-Se*Q,Ue=V*Se-te*fe;if(r){if(ee<0||he<0||Ue<0)return null}else if((ee<0||he<0||Ue<0)&&(ee>0||he>0||Ue>0))return null;let de=ee+he+Ue;if(de===0)return null;let He=oe*(ee*D+he*H+Ue*Z);return(de>0?He<0:He>0)?null:this.at(He/de,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tu=class extends Es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wr,this.combine=mp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yg=new Rt,Ts=new wu,Wc=new qr,jg=new q,qc=new q,Xc=new q,Yc=new q,Zg=new q,$g=new q,Kg=new q,jc=new Te,Zc=new Te,$c=new Te,Yd=new Ne,Kc=new Ne,Jg=new q,Jc=new q,wt=class extends bn{constructor(e=new wn,t=new Tu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],a=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(o&&l){Kc.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(Yd.fromBufferAttribute(o[c],t),a?Kc.addScaledVector(Yd,f):Kc.addScaledVector(Yd.sub(i),f))}i.add(Kc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wc.copy(i.boundingSphere),Wc.applyMatrix4(s),Ts.copy(e.ray).recast(e.near),!(Wc.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(Wc,jg)===null||Ts.origin.distanceToSquared(jg)>(e.far-e.near)**2))&&(Yg.copy(s).invert(),Ts.copy(e.ray).applyMatrix4(Yg),!(i.boundingBox!==null&&Ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let p=h[g],m=o[p.materialIndex],v=Math.max(p.start,d.start),S=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=v,b=S;M<b;M+=3){let w=a.getX(M),_=a.getX(M+1),y=a.getX(M+2);r=Qc(this,m,e,i,c,u,f,w,_,y),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let v=a.getX(p),S=a.getX(p+1),M=a.getX(p+2);r=Qc(this,o,e,i,c,u,f,v,S,M),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let p=h[g],m=o[p.materialIndex],v=Math.max(p.start,d.start),S=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=v,b=S;M<b;M+=3){let w=M,_=M+1,y=M+2;r=Qc(this,m,e,i,c,u,f,w,_,y),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let v=p,S=p+1,M=p+2;r=Qc(this,o,e,i,c,u,f,v,S,M),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function VS(n,e,t,i,r,s,o,a){let l;if(e.side===Xn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Qi,a),l===null)return null;Jc.copy(a),Jc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Jc);return c<t.near||c>t.far?null:{distance:c,point:Jc.clone(),object:n}}function Qc(n,e,t,i,r,s,o,a,l,c){n.getVertexAttribute("position",a,qc),n.getVertexAttribute("position",l,Xc),n.getVertexAttribute("position",c,Yc);let u=VS(n,e,t,i,qc,Xc,Yc,Jg);if(u){let f=new q;tl.getBarycoord(Jg,qc,Xc,Yc,f),r&&(n.getVertexAttribute("uv",a,jc),n.getVertexAttribute("uv",l,Zc),n.getVertexAttribute("uv",c,$c),u.uv=new Te().addScaledVector(jc,f.x).addScaledVector(Zc,f.y).addScaledVector($c,f.z)),s&&(n.getVertexAttribute("uv1",a,jc),n.getVertexAttribute("uv1",l,Zc),n.getVertexAttribute("uv1",c,$c),u.uv1=new Te().addScaledVector(jc,f.x).addScaledVector(Zc,f.y).addScaledVector($c,f.z)),o&&(n.getVertexAttribute("normal",a,Zg),n.getVertexAttribute("normal",l,$g),n.getVertexAttribute("normal",c,Kg),u.normal=new q().addScaledVector(Zg,f.x).addScaledVector($g,f.y).addScaledVector(Kg,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new q,materialIndex:0};tl.getNormal(qc,Xc,Yc,h.normal),u.face=h,u.barycoord=f}return u}var li=class extends qn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=vt,u=vt,f,h){super(null,o,a,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tn=class extends Gt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Co=new Rt,Qg=new Rt,eu=[],ex=new Ji,kS=new Rt,Wa=new wt,qa=new qr,Xr=class extends wt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Tn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,kS)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ji),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Co),ex.copy(e.boundingBox).applyMatrix4(Co),this.boundingBox.union(ex)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Co),qa.copy(e.boundingSphere).applyMatrix4(Co),this.boundingSphere.union(qa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Wa.geometry=this.geometry,Wa.material=this.material,Wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qa.copy(this.boundingSphere),qa.applyMatrix4(i),e.ray.intersectsSphere(qa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Co),Qg.multiplyMatrices(i,Co),Wa.matrixWorld=Qg,Wa.raycast(e,eu);for(let o=0,a=eu.length;o<a;o++){let l=eu[o];l.instanceId=s,l.object=this,t.push(l)}eu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Tn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new li(new Float32Array(r*this.count),r,this.count,eh,yn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},As=new qr,GS=new Te(.5,.5),tu=new q,Yr=class{constructor(e=new Ui,t=new Ui,i=new Ui,r=new Ui,s=new Ui,o=new Ui){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=bi,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],d=s[7],g=s[8],x=s[9],p=s[10],m=s[11],v=s[12],S=s[13],M=s[14],b=s[15];if(r[0].setComponents(c-o,d-u,m-g,b-v).normalize(),r[1].setComponents(c+o,d+u,m+g,b+v).normalize(),r[2].setComponents(c+a,d+f,m+x,b+S).normalize(),r[3].setComponents(c-a,d-f,m-x,b-S).normalize(),i)r[4].setComponents(l,h,p,M).normalize(),r[5].setComponents(c-l,d-h,m-p,b-M).normalize();else if(r[4].setComponents(c-l,d-h,m-p,b-M).normalize(),t===bi)r[5].setComponents(c+l,d+h,m+p,b+M).normalize();else if(t===No)r[5].setComponents(l,h,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(e){As.center.set(0,0,0);let t=GS.distanceTo(e.center);return As.radius=.7071067811865476+t,As.applyMatrix4(e.matrixWorld),this.intersectsSphere(As)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(tu.x=r.normal.x>0?e.max.x:e.min.x,tu.y=r.normal.y>0?e.max.y:e.min.y,tu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(tu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tx=new Rt,Au=class n{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];tx.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Yr),i[r].setFromProjectionMatrix(tx,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Yr),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var rl=class extends qn{constructor(e=[],t=wr,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Bo=class extends qn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wi=class extends qn{constructor(e,t,i=Qn,r,s,o,a=vt,l=vt,c,u=Zi,f=1){if(u!==Zi&&u!==nr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Oo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sl=class extends wi{constructor(e,t=Qn,i=wr,r,s,o=vt,a=vt,l,c=Zi){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ol=class extends qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zo=class n extends wn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Wn(c,3)),this.setAttribute("normal",new Wn(u,3)),this.setAttribute("uv",new Wn(f,2));function g(x,p,m,v,S,M,b,w,_,y,A){let E=M/_,I=b/y,D=M/2,C=b/2,N=w/2,H=_+1,Y=y+1,z=0,Z=0,X=new q;for(let ae=0;ae<Y;ae++){let oe=ae*I-C;for(let fe=0;fe<H;fe++){let Se=fe*E-D;X[x]=Se*v,X[p]=oe*S,X[m]=N,c.push(X.x,X.y,X.z),X[x]=0,X[p]=0,X[m]=w>0?1:-1,u.push(X.x,X.y,X.z),f.push(fe/_),f.push(1-ae/y),z+=1}}for(let ae=0;ae<y;ae++)for(let oe=0;oe<_;oe++){let fe=h+oe+H*ae,Se=h+oe+H*(ae+1),V=h+(oe+1)+H*(ae+1),te=h+(oe+1)+H*ae;l.push(fe,Se,te),l.push(Se,V,te),Z+=6}a.addGroup(d,Z,A),d+=Z,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let u=i[r],h=i[r+1]-u,d=(o-u)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Te:new q);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new q,r=[],s=[],o=[],a=new q,l=new Rt;for(let d=0;d<=e;d++){let g=d/e;r[d]=this.getTangentAt(g,new q)}s[0]=new q,o[0]=new q;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(pt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(pt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Vo=class extends ci{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Te){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Eu=class extends Vo{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Op(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,r(o,a,h,d)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var nx=new q,ix=new q,jd=new Op,Zd=new Op,$d=new Op,Cu=class extends ci{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new q){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(ix.subVectors(r[0],r[1]).add(r[0]),c=ix);let f=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(nx.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=nx),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),p=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),jd.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,g,x,p),Zd.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,g,x,p),$d.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,g,x,p)}else this.curveType==="catmullrom"&&(jd.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Zd.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),$d.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(jd.calc(l),Zd.calc(l),$d.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new q().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function rx(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function HS(n,e){let t=1-n;return t*t*e}function WS(n,e){return 2*(1-n)*n*e}function qS(n,e){return n*n*e}function Ya(n,e,t,i){return HS(n,e)+WS(n,t)+qS(n,i)}function XS(n,e){let t=1-n;return t*t*t*e}function YS(n,e){let t=1-n;return 3*t*t*n*e}function jS(n,e){return 3*(1-n)*n*n*e}function ZS(n,e){return n*n*n*e}function ja(n,e,t,i,r){return XS(n,e)+YS(n,t)+jS(n,i)+ZS(n,r)}var al=class extends ci{constructor(e=new Te,t=new Te,i=new Te,r=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Te){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ja(e,r.x,s.x,o.x,a.x),ja(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ru=class extends ci{constructor(e=new q,t=new q,i=new q,r=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new q){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ja(e,r.x,s.x,o.x,a.x),ja(e,r.y,s.y,o.y,a.y),ja(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ll=class extends ci{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pu=class extends ci{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends ci{constructor(e=new Te,t=new Te,i=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Te){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ya(e,r.x,s.x,o.x),Ya(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Iu=class extends ci{constructor(e=new q,t=new q,i=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new q){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ya(e,r.x,s.x,o.x),Ya(e,r.y,s.y,o.y),Ya(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(rx(a,l.x,c.x,u.x,f.x),rx(a,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Te().fromArray(r))}return this}},sx=Object.freeze({__proto__:null,ArcCurve:Eu,CatmullRomCurve3:Cu,CubicBezierCurve:al,CubicBezierCurve3:Ru,EllipseCurve:Vo,LineCurve:ll,LineCurve3:Pu,QuadraticBezierCurve:cl,QuadraticBezierCurve3:Iu,SplineCurve:ul}),Du=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sx[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new sx[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Cs=class extends Du{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ll(this.currentPoint.clone(),new Te(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new cl(this.currentPoint.clone(),new Te(e,t),new Te(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new al(this.currentPoint.clone(),new Te(e,t),new Te(i,r),new Te(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ul(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){let c=new Vo(e,t,i,r,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ko=class extends Cs{constructor(e){super(e),this.uuid=jo(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Cs().fromJSON(r))}return this}};function $S(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=Kx(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=tb(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let u=a,f=l;for(let h=t;h<r;h+=t){let d=n[h],g=n[h+1];d<a&&(a=d),g<l&&(l=g),d>u&&(u=d),g>f&&(f=g)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return hl(s,o,t,a,l,c,0),o}function Kx(n,e,t,i,r){let s;if(r===fb(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=ox(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=ox(o/i|0,n[o],n[o+1],s);return s&&Go(s,s.next)&&(dl(s),s=s.next),s}function Rs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Go(t,t.next)||Yt(t.prev,t,t.next)===0)){if(dl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function hl(n,e,t,i,r,s,o){if(!n)return;!o&&s&&ob(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?JS(n,i,r,s):KS(n)){e.push(l.i,n.i,c.i),dl(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=QS(Rs(n),e),hl(n,e,t,i,r,s,2)):o===2&&eb(n,e,t,i,r,s):hl(Rs(n),e,t,i,r,s,1);break}}}function KS(n){let e=n.prev,t=n,i=n.next;if(Yt(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),f=Math.min(a,l,c),h=Math.max(r,s,o),d=Math.max(a,l,c),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=d&&Xa(r,a,s,l,o,c,g.x,g.y)&&Yt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function JS(n,e,t,i){let r=n.prev,s=n,o=n.next;if(Yt(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,f=s.y,h=o.y,d=Math.min(a,l,c),g=Math.min(u,f,h),x=Math.max(a,l,c),p=Math.max(u,f,h),m=np(d,g,e,t,i),v=np(x,p,e,t,i),S=n.prevZ,M=n.nextZ;for(;S&&S.z>=m&&M&&M.z<=v;){if(S.x>=d&&S.x<=x&&S.y>=g&&S.y<=p&&S!==r&&S!==o&&Xa(a,u,l,f,c,h,S.x,S.y)&&Yt(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=d&&M.x<=x&&M.y>=g&&M.y<=p&&M!==r&&M!==o&&Xa(a,u,l,f,c,h,M.x,M.y)&&Yt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=m;){if(S.x>=d&&S.x<=x&&S.y>=g&&S.y<=p&&S!==r&&S!==o&&Xa(a,u,l,f,c,h,S.x,S.y)&&Yt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=p&&M!==r&&M!==o&&Xa(a,u,l,f,c,h,M.x,M.y)&&Yt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function QS(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Go(i,r)&&Qx(i,t,t.next,r)&&fl(i,r)&&fl(r,i)&&(e.push(i.i,t.i,r.i),dl(t),dl(t.next),t=n=r),t=t.next}while(t!==n);return Rs(t)}function eb(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&cb(o,a)){let l=e_(o,a);o=Rs(o,o.next),l=Rs(l,l.next),hl(o,e,t,i,r,s,0),hl(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function tb(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=Kx(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(lb(c))}r.sort(nb);for(let s=0;s<r.length;s++)t=ib(r[s],t);return t}function nb(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function ib(n,e){let t=rb(n,e);if(!t)return e;let i=e_(t,n);return Rs(i,i.next),Rs(t,t.next)}function rb(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(Go(n,t))return t;do{if(Go(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Jx(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let f=Math.abs(r-t.y)/(i-t.x);fl(t,n)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&sb(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function sb(n,e){return Yt(n.prev,n,e.prev)<0&&Yt(e.next,n,n.next)<0}function ob(n,e,t,i){let r=n;do r.z===0&&(r.z=np(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,ab(r)}function ab(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function np(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function lb(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Jx(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Xa(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Jx(n,e,t,i,r,s,o,a)}function cb(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!ub(n,e)&&(fl(n,e)&&fl(e,n)&&hb(n,e)&&(Yt(n.prev,n,e.prev)||Yt(n,e.prev,e))||Go(n,e)&&Yt(n.prev,n,n.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Go(n,e){return n.x===e.x&&n.y===e.y}function Qx(n,e,t,i){let r=iu(Yt(n,e,t)),s=iu(Yt(n,e,i)),o=iu(Yt(t,i,n)),a=iu(Yt(t,i,e));return!!(r!==s&&o!==a||r===0&&nu(n,t,e)||s===0&&nu(n,i,e)||o===0&&nu(t,n,i)||a===0&&nu(t,e,i))}function nu(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function iu(n){return n>0?1:n<0?-1:0}function ub(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Qx(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function fl(n,e){return Yt(n.prev,n,n.next)<0?Yt(n,e,n.next)>=0&&Yt(n,n.prev,e)>=0:Yt(n,e,n.prev)<0||Yt(n,n.next,e)<0}function hb(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function e_(n,e){let t=ip(n.i,n.x,n.y),i=ip(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function ox(n,e,t,i){let r=ip(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function dl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ip(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fb(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var rp=class{static triangulate(e,t,i=2){return $S(e,t,i)}},yr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];ax(e),lx(i,e);let o=e.length;t.forEach(ax);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,lx(i,t[l]);let a=rp.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function ax(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function lx(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Sr=class n extends wn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,h=t/l,d=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let v=m*h-o;for(let S=0;S<c;S++){let M=S*f-s;g.push(M,-v,0),x.push(0,0,1),p.push(S/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let S=v+c*m,M=v+c*(m+1),b=v+1+c*(m+1),w=v+1+c*m;d.push(S,M,w),d.push(M,b,w)}this.setIndex(d),this.setAttribute("position",new Wn(g,3)),this.setAttribute("normal",new Wn(x,3)),this.setAttribute("uv",new Wn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var pl=class n extends wn{constructor(e=new ko([new Te(0,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Wn(r,3)),this.setAttribute("normal",new Wn(s,3)),this.setAttribute("uv",new Wn(o,2));function c(u){let f=r.length/3,h=u.extractPoints(t),d=h.shape,g=h.holes;yr.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let v=g[p];yr.isClockWise(v)===!0&&(g[p]=v.reverse())}let x=yr.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let v=g[p];d=d.concat(v)}for(let p=0,m=d.length;p<m;p++){let v=d[p];r.push(v.x,v.y,0),s.push(0,0,1),o.push(v.x,v.y)}for(let p=0,m=x.length;p<m;p++){let v=x[p],S=v[0]+f,M=v[1]+f,b=v[2]+f;i.push(S,M,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return db(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];i.push(o)}return new n(i,e.curveSegments)}};function db(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}function Ns(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(cx(r))r.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(cx(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function On(n){let e={};for(let t=0;t<n.length;t++){let i=Ns(n[t]);for(let r in i)e[r]=i[r]}return e}function cx(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function pb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Up(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var Fh={clone:Ns,merge:On},mb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ut=class extends Es{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mb,this.fragmentShader=gb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=pb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new yt().setHex(r.value);break;case"v2":this.uniforms[i].value=new Te().fromArray(r.value);break;case"v3":this.uniforms[i].value=new q().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ne().fromArray(r.value);break;case"m3":this.uniforms[i].value=new rt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Rt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ho=class extends Ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Lu=class extends Es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ux,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nu=class extends Es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ro(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ru(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var jr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fu=class extends jr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qd,endingEnd:Qd}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case ep:s=e,a=2*t-i;break;case tp:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ep:o=e,l=2*i-t;break;case tp:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(i-t)/(r-t),x=g*g,p=x*g,m=-h*p+2*h*x-h*g,v=(1+h)*p+(-1.5-2*h)*x+(-.5+h)*g+1,S=(-1-d)*p+(1.5+d)*x+.5*g,M=d*p-d*x;for(let b=0;b!==a;++b)s[b]=m*o[u+b]+v*o[c+b]+S*o[l+b]+M*o[f+b];return s}},Ou=class extends jr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),f=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*f+o[l+h]*u;return s}},Uu=class extends jr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Bu=class extends jr{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let g=(i-t)/(r-t),x=1-g;for(let p=0;p!==a;++p)s[p]=o[c+p]*x+o[l+p]*g;return s}let h=a*2,d=e-1;for(let g=0;g!==a;++g){let x=o[c+g],p=o[l+g],m=d*h+g*2,v=f[m],S=f[m+1],M=e*h+g*2,b=u[M],w=u[M+1],_=_b(i,t,v,b,r);s[g]=t_(_,x,S,w,p)}return s}};function t_(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function xb(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function _b(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=t_(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let l=xb(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var ui=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ro(t,this.TimeBufferType),this.values=Ro(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ro(e.times,Array),values:Ro(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),ru(e.settings)&&(i.settings={inTangents:Ro(e.settings.inTangents,Array),outTangents:Ro(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Uu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Bu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Za:t=this.InterpolantFactoryMethodDiscrete;break;case vu:t=this.InterpolantFactoryMethodLinear;break;case lu:t=this.InterpolantFactoryMethodSmooth;break;case Jd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return et("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Za;case this.InterpolantFactoryMethodLinear:return vu;case this.InterpolantFactoryMethodSmooth:return lu;case this.InterpolantFactoryMethodBezier:return Jd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;ru(this.settings)&&(ux(this.settings.inTangents,e),ux(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;ru(this.settings)&&(hx(this.settings.inTangents,e),hx(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Qe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&vS(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===lu,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*i,h=f-i,d=f+i;for(let g=0;g!==i;++g){let x=t[f+g];if(x!==t[h+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,h=o*i;for(let d=0;d!==i;++d)t[h+d]=t[f+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,ru(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function ux(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function hx(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=vu;var Zr=class extends ui{constructor(e,t,i){super(e,t,i)}};Zr.prototype.ValueTypeName="bool";Zr.prototype.ValueBufferType=Array;Zr.prototype.DefaultInterpolation=Za;Zr.prototype.InterpolantFactoryMethodLinear=void 0;Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var zu=class extends ui{constructor(e,t,i,r){super(e,t,i,r)}};zu.prototype.ValueTypeName="color";var Vu=class extends ui{constructor(e,t,i,r){super(e,t,i,r)}};Vu.prototype.ValueTypeName="number";var ku=class extends jr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Ki.slerpFlat(s,0,o,c-a,o,c,l);return s}},ml=class extends ui{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new ku(this.times,this.values,this.getValueSize(),e)}};ml.prototype.ValueTypeName="quaternion";ml.prototype.InterpolantFactoryMethodSmooth=void 0;var $r=class extends ui{constructor(e,t,i){super(e,t,i)}};$r.prototype.ValueTypeName="string";$r.prototype.ValueBufferType=Array;$r.prototype.DefaultInterpolation=Za;$r.prototype.InterpolantFactoryMethodLinear=void 0;$r.prototype.InterpolantFactoryMethodSmooth=void 0;var Gu=class extends ui{constructor(e,t,i,r){super(e,t,i,r)}};Gu.prototype.ValueTypeName="vector";var Hu=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},n_=new Hu,Wu=class{constructor(e){this.manager=e!==void 0?e:n_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Wu.DEFAULT_MATERIAL_NAME="__DEFAULT";var qu=class extends bn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Kd=new Rt,fx=new q,dx=new q,Xu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yr,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fx.setFromMatrixPosition(e.matrixWorld),t.position.copy(fx),dx.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dx),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Kd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Kd,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===No||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Kd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},su=new q,ou=new Ki,Yi=new q,gl=class extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(su,ou,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(su,ou,Yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(su,ou,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(su,ou,Yi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Hr=new q,px=new Te,mx=new Te,Sn=class extends gl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Td*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yu*2*Math.atan(Math.tan(Td*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Hr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hr.x,Hr.y).multiplyScalar(-e/Hr.z),Hr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hr.x,Hr.y).multiplyScalar(-e/Hr.z)}getViewSize(e,t){return this.getViewBounds(e,px,mx),t.subVectors(mx,px)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Td*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var br=class extends gl{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sp=class extends Xu{constructor(){super(new br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xl=class extends qu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new sp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var _l=class extends wn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Po=-90,Io=1,Wo=class extends bn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Sn(Po,Io,e,t);r.layers=this.layers,this.add(r);let s=new Sn(Po,Io,e,t);s.layers=this.layers,this.add(s);let o=new Sn(Po,Io,e,t);o.layers=this.layers,this.add(o);let a=new Sn(Po,Io,e,t);a.layers=this.layers,this.add(a);let l=new Sn(Po,Io,e,t);l.layers=this.layers,this.add(l);let c=new Sn(Po,Io,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===bi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===No)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Yu=class extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Bp="\\[\\]\\.:\\/",vb=new RegExp("["+Bp+"]","g"),zp="[^"+Bp+"]",yb="[^"+Bp.replace("\\.","")+"]",Mb=/((?:WC+[\/:])*)/.source.replace("WC",zp),Sb=/(WCOD+)?/.source.replace("WCOD",yb),bb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zp),wb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zp),Tb=new RegExp("^"+Mb+Sb+bb+wb+"$"),Ab=["material","materials","bones","map"],au=["__proto__","constructor","prototype"],op=class{constructor(e,t,i){let r=i||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vb,"")}static parseTrackName(e){let t=Tb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Ab.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(au.includes(i)||au.includes(t.objectIndex)||au.includes(r)||au.includes(s)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=op;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var QP=new Float32Array(1);var qp=class qp{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};qp.prototype.isMatrix2=!0;var ap=qp;function Vp(n,e,t,i){let r=Eb(i);switch(t){case Rp:return n*e;case eh:return n*e/r.components*r.byteLength;case th:return n*e/r.components*r.byteLength;case hi:return n*e*2/r.components*r.byteLength;case nh:return n*e*2/r.components*r.byteLength;case Pp:return n*e*3/r.components*r.byteLength;case fn:return n*e*4/r.components*r.byteLength;case ih:return n*e*4/r.components*r.byteLength;case bl:case wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Tl:case Al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sh:case ah:return Math.max(n,16)*Math.max(e,8)/4;case rh:case oh:return Math.max(n,8)*Math.max(e,8)/2;case lh:case ch:case hh:case fh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case uh:case El:case dh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ph:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case gh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case xh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case _h:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case vh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case yh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Mh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Sh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Th:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ah:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Eh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ch:case Rh:case Ph:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ih:case Dh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Cl:case Lh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Eb(n){switch(n){case cn:case Tp:return{byteLength:1,components:1};case Yo:case Ap:case hn:return{byteLength:2,components:1};case Ju:case Qu:return{byteLength:2,components:4};case Qn:case Ku:case yn:return{byteLength:4,components:1};case Ep:case Cp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function w_(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Rb(n){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,u,f),l.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let f=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,f);else{h.sort(r);let d=0;for(let g=1;g<h.length;g++){let x=h[d],p=h[g];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++d,h[d]=p)}h.length=d+1;for(let g=0,x=h.length;g<x;g++){let p=h[g];n.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:s,remove:o,update:a}}var Pb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ib=`#ifdef USE_ALPHAHASH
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
#endif`,Db=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ob=`#ifdef USE_AOMAP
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
#endif`,Ub=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bb=`#ifdef USE_BATCHING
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
#endif`,zb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hb=`#ifdef USE_IRIDESCENCE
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
#endif`,Wb=`#ifdef USE_BUMPMAP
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
#endif`,qb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$b=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qb=`#define PI 3.141592653589793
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
} // validated`,ew=`vec3 transformedNormal = objectNormal;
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
#endif`,tw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sw="gl_FragColor = linearToOutputTexel( gl_FragColor );",ow=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,aw=`#ifdef USE_ENVMAP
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
#endif`,lw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cw=`#ifdef USE_ENVMAP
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
#endif`,uw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hw=`#ifdef USE_ENVMAP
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
#endif`,fw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gw=`#ifdef USE_GRADIENTMAP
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
}`,xw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_w=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mw=`#ifdef USE_ANISOTROPY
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
#endif`,Sw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ww=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Aw=`PhysicalMaterial material;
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
#endif`,Ew=`uniform sampler2D dfgLUT;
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
}`,Cw=`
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
#endif`,Rw=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Iw=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Dw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ow=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zw=`#if defined( USE_POINTS_UV )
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
#endif`,Vw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hw=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ww=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qw=`#ifdef USE_MORPHTARGETS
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
#endif`,Xw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$w=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jw=`#ifdef USE_NORMALMAP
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
#endif`,Qw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,oT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,aT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pT=`float getShadowMask() {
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
}`,mT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gT=`#ifdef USE_SKINNING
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
#endif`,xT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_T=`#ifdef USE_SKINNING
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
#endif`,vT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,MT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ST=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bT=`#ifdef USE_TRANSMISSION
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
#endif`,wT=`#ifdef USE_TRANSMISSION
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
#endif`,TT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ET=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,RT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,PT=`uniform sampler2D t2D;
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
}`,IT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DT=`uniform float backgroundBlurriness;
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
}`,LT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FT=`#include <common>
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
}`,OT=`#if DEPTH_PACKING == 3200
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
}`,UT=`#define DISTANCE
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
}`,BT=`#define DISTANCE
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
}`,zT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,VT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kT=`uniform float scale;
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
}`,GT=`uniform vec3 diffuse;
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
}`,HT=`#include <common>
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
}`,WT=`uniform vec3 diffuse;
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
}`,qT=`#define LAMBERT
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
}`,XT=`#define LAMBERT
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
}`,YT=`#define MATCAP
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
}`,jT=`#define MATCAP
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
}`,ZT=`#define NORMAL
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
}`,$T=`#define NORMAL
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
}`,KT=`#define PHONG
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
}`,JT=`#define PHONG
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
}`,QT=`#define STANDARD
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
}`,eA=`#define STANDARD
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
}`,tA=`#define TOON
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
}`,nA=`#define TOON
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
}`,iA=`uniform float size;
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
}`,rA=`uniform vec3 diffuse;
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
}`,sA=`#include <common>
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
}`,oA=`uniform vec3 color;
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
}`,aA=`uniform float rotation;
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
}`,lA=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Pb,alphahash_pars_fragment:Ib,alphamap_fragment:Db,alphamap_pars_fragment:Lb,alphatest_fragment:Nb,alphatest_pars_fragment:Fb,aomap_fragment:Ob,aomap_pars_fragment:Ub,batching_pars_vertex:Bb,batching_vertex:zb,begin_vertex:Vb,beginnormal_vertex:kb,bsdfs:Gb,iridescence_fragment:Hb,bumpmap_pars_fragment:Wb,clipping_planes_fragment:qb,clipping_planes_pars_fragment:Xb,clipping_planes_pars_vertex:Yb,clipping_planes_vertex:jb,color_fragment:Zb,color_pars_fragment:$b,color_pars_vertex:Kb,color_vertex:Jb,common:Qb,defaultnormal_vertex:ew,displacementmap_pars_vertex:tw,displacementmap_vertex:nw,emissivemap_fragment:iw,emissivemap_pars_fragment:rw,colorspace_fragment:sw,colorspace_pars_fragment:ow,envmap_fragment:aw,envmap_common_pars_fragment:lw,envmap_pars_fragment:cw,envmap_pars_vertex:uw,envmap_physical_pars_fragment:Mw,envmap_vertex:hw,fog_vertex:fw,fog_pars_vertex:dw,fog_fragment:pw,fog_pars_fragment:mw,gradientmap_pars_fragment:gw,lightmap_pars_fragment:xw,lights_lambert_fragment:_w,lights_lambert_pars_fragment:vw,lights_pars_begin:yw,lights_toon_fragment:Sw,lights_toon_pars_fragment:bw,lights_phong_fragment:ww,lights_phong_pars_fragment:Tw,lights_physical_fragment:Aw,lights_physical_pars_fragment:Ew,lights_fragment_begin:Cw,lights_fragment_maps:Rw,lights_fragment_end:Pw,lightprobes_pars_fragment:Iw,logdepthbuf_fragment:Dw,logdepthbuf_pars_fragment:Lw,logdepthbuf_pars_vertex:Nw,logdepthbuf_vertex:Fw,map_fragment:Ow,map_pars_fragment:Uw,map_particle_fragment:Bw,map_particle_pars_fragment:zw,metalnessmap_fragment:Vw,metalnessmap_pars_fragment:kw,morphinstance_vertex:Gw,morphcolor_vertex:Hw,morphnormal_vertex:Ww,morphtarget_pars_vertex:qw,morphtarget_vertex:Xw,normal_fragment_begin:Yw,normal_fragment_maps:jw,normal_pars_fragment:Zw,normal_pars_vertex:$w,normal_vertex:Kw,normalmap_pars_fragment:Jw,clearcoat_normal_fragment_begin:Qw,clearcoat_normal_fragment_maps:eT,clearcoat_pars_fragment:tT,iridescence_pars_fragment:nT,opaque_fragment:iT,packing:rT,premultiplied_alpha_fragment:sT,project_vertex:oT,dithering_fragment:aT,dithering_pars_fragment:lT,roughnessmap_fragment:cT,roughnessmap_pars_fragment:uT,shadowmap_pars_fragment:hT,shadowmap_pars_vertex:fT,shadowmap_vertex:dT,shadowmask_pars_fragment:pT,skinbase_vertex:mT,skinning_pars_vertex:gT,skinning_vertex:xT,skinnormal_vertex:_T,specularmap_fragment:vT,specularmap_pars_fragment:yT,tonemapping_fragment:MT,tonemapping_pars_fragment:ST,transmission_fragment:bT,transmission_pars_fragment:wT,uv_pars_fragment:TT,uv_pars_vertex:AT,uv_vertex:ET,worldpos_vertex:CT,background_vert:RT,background_frag:PT,backgroundCube_vert:IT,backgroundCube_frag:DT,cube_vert:LT,cube_frag:NT,depth_vert:FT,depth_frag:OT,distance_vert:UT,distance_frag:BT,equirect_vert:zT,equirect_frag:VT,linedashed_vert:kT,linedashed_frag:GT,meshbasic_vert:HT,meshbasic_frag:WT,meshlambert_vert:qT,meshlambert_frag:XT,meshmatcap_vert:YT,meshmatcap_frag:jT,meshnormal_vert:ZT,meshnormal_frag:$T,meshphong_vert:KT,meshphong_frag:JT,meshphysical_vert:QT,meshphysical_frag:eA,meshtoon_vert:tA,meshtoon_frag:nA,points_vert:iA,points_frag:rA,shadow_vert:sA,shadow_frag:oA,sprite_vert:aA,sprite_frag:lA},Ll=class extends jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new rl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new zo(5,5,5),s=new Ut({name:"CubemapFromEquirect",uniforms:Ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xn,blending:Is});s.uniforms.tEquirect.value=t;let o=new wt(r,s),a=t.minFilter;return t.minFilter===tr&&(t.minFilter=qt),new Wo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Bh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Wo(1,10,null),this._boxMesh=new wt(new zo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===wr||e.mapping===Kr?(this._cubemapMaterial===null&&(this._cubemapMaterial=r_(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=i_(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=r_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=i_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function zh(n,e,t){return new Ll(n,{minFilter:tr,generateMipmaps:e,type:hn,colorSpace:$a,depthBuffer:t})}function $o(n,e,t){return new Ut({name:n,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:Xn,blending:Is,depthTest:!1,depthWrite:!1})}function i_(n){return $o(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function r_(n){return $o(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var cA=256,s_=256,uA=512,jp=class{constructor(e){this._cubeMapGenerator=new Bh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(Nh(6/s),16),cA),a=Math.min(2*o,s_),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=zh(o,!1,!1),i.texture.minFilter=qt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=hA());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===wr||e.mapping===Kr?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Nh(r),s_),uA);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zh(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function hA(){return $o("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ie={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},rr={basic:{uniforms:On([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:On([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new yt(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:On([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:On([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:On([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new yt(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:On([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:On([Ie.points,Ie.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:On([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:On([Ie.common,Ie.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:On([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:On([Ie.sprite,Ie.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:On([Ie.common,Ie.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:On([Ie.lights,Ie.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};rr.physical={uniforms:On([rr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Oh={r:0,b:0,g:0},fA=new Rt,T_=new rt;T_.set(-1,0,0,0,1,0,0,0,1);function dA(n,e,t,i,r,s){let o=new yt(0),a=r===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,g=null;function x(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){let _=w.mapping;(_===wr||_===Kr||_===Ml||_===Sl)&&b.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(b):w=e.get(w)}return w}function p(b){let w=b.background,_=d.get(b);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(b,_));let y=b.backgroundBlurriness;if(_.texture!==w||_.version!==w.pmremVersion||_.blurriness!==y){let A=w.image;if(!(A&&(w.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;g===null&&(g=new jp(n)),_.renderTarget=g.fromTexture(w,y,_.renderTarget),_.texture!==w&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),w.addEventListener("dispose",_.onTextureDispose),_.texture=w),_.version=w.pmremVersion,_.blurriness=y}return _.renderTarget.texture}function m(b){let w=!1,_=x(b);_===null?S(o,a):_&&_.isColor&&(S(_,1),w=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(b,w){let _=x(w);_&&_.isCubeTexture?(c===void 0&&(c=new wt(new zo(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:Ns(rr.backgroundCube.uniforms),vertexShader:rr.backgroundCube.vertexShader,fragmentShader:rr.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fA.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(T_),c.material.toneMapped=_t.getTransfer(_.colorSpace)!==It,(u!==_||f!==_.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,h=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new wt(new Sr(2,2),new Ut({name:"BackgroundMaterial",uniforms:Ns(rr.background.uniforms),vertexShader:rr.background.vertexShader,fragmentShader:rr.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=_t.getTransfer(_.colorSpace)!==It,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,h=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function S(b,w){b.getRGB(Oh,Up(n)),t.buffers.color.setClear(Oh.r,Oh.g,Oh.b,w,s)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(b,w=1){o.set(b),a=w,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,S(o,a)},render:m,addToRenderList:v,dispose:M}}function pA(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,o=!1;function a(I,D,C,N,H){let Y=!1,z=f(I,N,C,D);s!==z&&(s=z,c(s.object)),Y=d(I,N,C,H),Y&&g(I,N,C,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,M(I,D,C,N),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function f(I,D,C,N){let H=N.wireframe===!0,Y=i[D.id];Y===void 0&&(Y={},i[D.id]=Y);let z=I.isInstancedMesh===!0?I.id:0,Z=Y[z];Z===void 0&&(Z={},Y[z]=Z);let X=Z[C.id];X===void 0&&(X={},Z[C.id]=X);let ae=X[H];return ae===void 0&&(ae=h(l()),X[H]=ae),ae}function h(I){let D=[],C=[],N=[];for(let H=0;H<t;H++)D[H]=0,C[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:C,attributeDivisors:N,object:I,attributes:{},index:null}}function d(I,D,C,N){let H=s.attributes,Y=D.attributes,z=0,Z=C.getAttributes();for(let X in Z)if(Z[X].location>=0){let oe=H[X],fe=Y[X];if(fe===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(fe=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(fe=I.instanceColor)),oe===void 0||oe.attribute!==fe||fe&&oe.data!==fe.data)return!0;z++}return s.attributesNum!==z||s.index!==N}function g(I,D,C,N){let H={},Y=D.attributes,z=0,Z=C.getAttributes();for(let X in Z)if(Z[X].location>=0){let oe=Y[X];oe===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(oe=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(oe=I.instanceColor));let fe={};fe.attribute=oe,oe&&oe.data&&(fe.data=oe.data),H[X]=fe,z++}s.attributes=H,s.attributesNum=z,s.index=N}function x(){let I=s.newAttributes;for(let D=0,C=I.length;D<C;D++)I[D]=0}function p(I){m(I,0)}function m(I,D){let C=s.newAttributes,N=s.enabledAttributes,H=s.attributeDivisors;C[I]=1,N[I]===0&&(n.enableVertexAttribArray(I),N[I]=1),H[I]!==D&&(n.vertexAttribDivisor(I,D),H[I]=D)}function v(){let I=s.newAttributes,D=s.enabledAttributes;for(let C=0,N=D.length;C<N;C++)D[C]!==I[C]&&(n.disableVertexAttribArray(C),D[C]=0)}function S(I,D,C,N,H,Y,z){z===!0?n.vertexAttribIPointer(I,D,C,H,Y):n.vertexAttribPointer(I,D,C,N,H,Y)}function M(I,D,C,N){x();let H=N.attributes,Y=C.getAttributes(),z=D.defaultAttributeValues;for(let Z in Y){let X=Y[Z];if(X.location>=0){let ae=H[Z];if(ae===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(ae=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(ae=I.instanceColor)),ae!==void 0){let oe=ae.normalized,fe=ae.itemSize,Se=e.get(ae);if(Se===void 0)continue;let V=Se.buffer,te=Se.type,Q=Se.bytesPerElement,le=te===n.INT||te===n.UNSIGNED_INT||ae.gpuType===Ku;if(ae.isInterleavedBufferAttribute){let ee=ae.data,he=ee.isInterleavedBuffer===!0?ee.stride:ee.itemSize,Ue=ae.offset;if(ee.isInstancedInterleavedBuffer||ee.isInstancedBufferAttribute){for(let de=0;de<X.locationSize;de++)m(X.location+de,ee.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let de=0;de<X.locationSize;de++)p(X.location+de);n.bindBuffer(n.ARRAY_BUFFER,V);for(let de=0;de<X.locationSize;de++)S(X.location+de,fe/X.locationSize,te,oe,he*Q,(Ue+fe/X.locationSize*de)*Q,le)}else{if(ae.isInstancedBufferAttribute){for(let ee=0;ee<X.locationSize;ee++)m(X.location+ee,ae.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ee=0;ee<X.locationSize;ee++)p(X.location+ee);n.bindBuffer(n.ARRAY_BUFFER,V);for(let ee=0;ee<X.locationSize;ee++)S(X.location+ee,fe/X.locationSize,te,oe,fe*Q,fe/X.locationSize*ee*Q,le)}}else if(z!==void 0){let oe=z[Z];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(X.location,oe);break;case 3:n.vertexAttrib3fv(X.location,oe);break;case 4:n.vertexAttrib4fv(X.location,oe);break;default:n.vertexAttrib1fv(X.location,oe)}}}}v()}function b(){A();for(let I in i){let D=i[I];for(let C in D){let N=D[C];for(let H in N){let Y=N[H];for(let z in Y)u(Y[z].object),delete Y[z];delete N[H]}}delete i[I]}}function w(I){if(i[I.id]===void 0)return;let D=i[I.id];for(let C in D){let N=D[C];for(let H in N){let Y=N[H];for(let z in Y)u(Y[z].object),delete Y[z];delete N[H]}}delete i[I.id]}function _(I){for(let D in i){let C=i[D];for(let N in C){let H=C[N];if(H[I.id]===void 0)continue;let Y=H[I.id];for(let z in Y)u(Y[z].object),delete Y[z];delete H[I.id]}}}function y(I){for(let D in i){let C=i[D],N=I.isInstancedMesh===!0?I.id:0,H=C[N];if(H!==void 0){for(let Y in H){let z=H[Y];for(let Z in z)u(z[Z].object),delete z[Z];delete H[Y]}delete C[N],Object.keys(C).length===0&&delete i[D]}}}function A(){E(),o=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function mA(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function gA(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==fn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let y=_===hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==cn&&_!==yn&&!y&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(et("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:b,samples:w}}function xA(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Ui,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||r;return r=h,i=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let g=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,m=n.get(f);if(!r||g===null||g.length===0||s&&!p)s?u(null):c();else{let v=s?0:i,S=v*4,M=m.clippingState||null;l.value=M,M=u(g,h,S,d);for(let b=0;b!==S;++b)M[b]=t[b];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,d,g){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=d+x*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,M=d;S!==x;++S,M+=4)o.copy(f[S]).applyMatrix4(v,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var o_=256,_A=3,vA=20,A_=256,E_=16,yA=3,MA=new q,SA=new yt,Vh=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=MA}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(SA));let p=new Wo(i,r,u);return p.position.copy(a),p.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(o_,Nh(e))}_fromTexture(e,t){e.mapping===wr||e.mapping===Kr?this._setSize(e.image.length===0?o_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=zh(e,!1,!1),i=Math.log2(e)-_A;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=zh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=bA(),this._integrationMaterial=wA());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/E_);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-yA)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(A_*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=TA());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function bA(){return $o("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function wA(){return $o("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:E_}},`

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
	`)}function TA(){return $o("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vA}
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
	`)}function AA(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,d=!1){return h==null?null:d?o(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===Ml||d===Sl)if(e.has(h)){let g=e.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let x=new Ll(g.height);return x.fromEquirectangularTexture(n,h),e.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,g=d===Ml||d===Sl,x=d===wr||d===Kr;if(g||x){let p=t.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new Vh(n)),p=g?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let v=h.image;return g&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Vh(n)),p=g?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function a(h,d){return d===Ml?h.mapping=wr:d===Sl&&(h.mapping=Kr),h}function l(h){let d=0,g=6;for(let x=0;x<g;x++)h[x]!==void 0&&d++;return d===g}function c(h){let d=h.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function EA(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ji("WebGLRenderer: "+i+" extension not supported."),r}}}function CA(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);let x=s.get(g);x&&(e.remove(x),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(g){let x=g.attributes;for(let p in x)e.update(x[p],n.ARRAY_BUFFER)}function f(g){let x=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=x!==null?x.count:p.count-1,S=p.count>=65535?il:nl,M=new S(Math.ceil(v/3)*6,1),b=M.array;if(x!==null){let _=x.array;m=x.version;for(let y=0,A=0;y<v;y+=3){let E=_[y+0],I=_[y+1],D=_[y+2];b[A++]=E,b[A++]=I,b[A++]=I,b[A++]=D,b[A++]=D,b[A++]=E}}else{m=p.version;for(let _=0,y=0;_<v;_+=3){let A=_+0,E=_+1,I=_+2;b[y++]=A,b[y++]=E,b[y++]=E,b[y++]=I,b[y++]=I,b[y++]=A}}M.version=m;let w=s.get(g);w&&e.remove(w),s.set(g,M)}function h(g){let x=s.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&f(g)}else f(g);return s.get(g)}function d(){for(let g in r){let x=r[g].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function RA(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,h){n.drawElements(i,h,s,f*o),t.update(h,i,1)}function c(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,s,f*o,d),t.update(h,i,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,d);let x=0;for(let p=0;p<d;p++)x+=h[p];t.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function PA(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function IA(n,e,t){let i=new WeakMap,r=new Ne;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==f){let A=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let M=a.attributes.position.count*S,b=1;M>e.maxTextureSize&&(b=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*b*4*f),_=new Qa(w,M,b,f);_.type=yn,_.needsUpdate=!0;let y=S*4;for(let E=0;E<f;E++){let I=p[E],D=m[E],C=v[E],N=M*b*4*E;for(let H=0;H<I.count;H++){let Y=H*y;d===!0&&(r.fromBufferAttribute(I,H),w[N+Y+0]=r.x,w[N+Y+1]=r.y,w[N+Y+2]=r.z,w[N+Y+3]=0),g===!0&&(r.fromBufferAttribute(D,H),w[N+Y+4]=r.x,w[N+Y+5]=r.y,w[N+Y+6]=r.z,w[N+Y+7]=0),x===!0&&(r.fromBufferAttribute(C,H),w[N+Y+8]=r.x,w[N+Y+9]=r.y,w[N+Y+10]=r.z,w[N+Y+11]=C.itemSize===4?r.w:1)}}h={count:f,texture:_,size:new Te(M,b)},i.set(a,h),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function DA(n,e,t,i,r){let s=new WeakMap;function o(c){let u=r.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var LA={[gp]:"LINEAR_TONE_MAPPING",[xp]:"REINHARD_TONE_MAPPING",[_p]:"CINEON_TONE_MAPPING",[vp]:"ACES_FILMIC_TONE_MAPPING",[Mp]:"AGX_TONE_MAPPING",[Sp]:"NEUTRAL_TONE_MAPPING",[yp]:"CUSTOM_TONE_MAPPING"};function NA(n,e,t,i,r,s){let o=new jt(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new wn;u.setAttribute("position",new Wn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Wn([0,2,0,0,2,0],2));let f=new Ho({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new wt(u,f),d=new br(-1,1,1,-1,0,1),g=null,x=null,p=!1,m,v=null,S=[],M=!1,b=performance.now();this.setSize=function(w,_){o.setSize(w,_),a!==null&&a.setSize(w,_),l!==null&&l.setSize(w,_);for(let y=0;y<S.length;y++){let A=S[y];A.setSize&&A.setSize(w,_)}},this.setEffects=function(w){S=w,M=S.length>0&&S[0].isRenderPass===!0;let _=o.width,y=o.height;S.length>0&&a===null&&(a=new jt(_,y,{type:hn,depthBuffer:!1,stencilBuffer:!1}),l=new jt(_,y,{type:hn,depthBuffer:!1,stencilBuffer:!1}));let A=r===!0&&S.some(E=>E.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new wi(_,y),s===!0&&(c.format=nr,c.type=Ls)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let E=0;E<S.length;E++){let I=S[E];I.setSize&&I.setSize(_,y),A&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(w,_){if(p||w.toneMapping===er&&S.length===0)return!1;if(v=_,_!==null){let y=_.width,A=_.height;(o.width!==y||o.height!==A)&&this.setSize(y,A)}return M===!1&&w.setRenderTarget(o),m=w.toneMapping,w.toneMapping=er,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=m,p=!0;let _=performance.now(),y=(_-b)/1e3;b=_;let A=o,E=a;for(let I=0;I<S.length;I++){let D=S[I];D.enabled!==!1&&(D.render(w,E,A,y),D.needsSwap!==!1&&(A=E,E=E===a?l:a))}if(g!==w.outputColorSpace||x!==w.toneMapping){g=w.outputColorSpace,x=w.toneMapping,f.defines={},_t.getTransfer(g)===It&&(f.defines.SRGB_TRANSFER="");let I=LA[x];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=A.texture,w.setRenderTarget(v),w.render(h,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var C_=new qn,R_=new wi(1,1),P_=new sl(1),I_=new Qa,D_=new bu,L_=new rl,a_=[],l_=[],c_=new Float32Array(16),u_=new Float32Array(9),h_=new Float32Array(4);function Ko(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=a_[r];if(s===void 0&&(s=new Float32Array(r),a_[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function dn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function pn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Gh(n,e){let t=l_[e];t===void 0&&(t=new Int32Array(e),l_[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function FA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function OA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2fv(this.addr,e),pn(t,e)}}function UA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;n.uniform3fv(this.addr,e),pn(t,e)}}function BA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4fv(this.addr,e),pn(t,e)}}function zA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;h_.set(i),n.uniformMatrix2fv(this.addr,!1,h_),pn(t,i)}}function VA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;u_.set(i),n.uniformMatrix3fv(this.addr,!1,u_),pn(t,i)}}function kA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;c_.set(i),n.uniformMatrix4fv(this.addr,!1,c_),pn(t,i)}}function GA(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function HA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2iv(this.addr,e),pn(t,e)}}function WA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3iv(this.addr,e),pn(t,e)}}function qA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4iv(this.addr,e),pn(t,e)}}function XA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function YA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2uiv(this.addr,e),pn(t,e)}}function jA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3uiv(this.addr,e),pn(t,e)}}function ZA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4uiv(this.addr,e),pn(t,e)}}function Hh(n){return n.version===0&&(n.compareFunction=Lp,n.needsUpdate=!0),n}function $A(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Hh(R_):s=C_,t.setTexture2D(e||s,r)}function KA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||D_,r)}function JA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Hh(P_):s=L_,t.setTextureCube(e||s,r)}function QA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||I_,r)}function eE(n){switch(n){case 5126:return FA;case 35664:return OA;case 35665:return UA;case 35666:return BA;case 35674:return zA;case 35675:return VA;case 35676:return kA;case 5124:case 35670:return GA;case 35667:case 35671:return HA;case 35668:case 35672:return WA;case 35669:case 35673:return qA;case 5125:return XA;case 36294:return YA;case 36295:return jA;case 36296:return ZA;case 35678:case 36198:case 36298:case 36306:case 35682:return $A;case 35679:case 36299:case 36307:return KA;case 35680:case 36300:case 36308:case 36293:return JA;case 36289:case 36303:case 36311:case 36292:return QA}}function tE(n,e){n.uniform1fv(this.addr,e)}function nE(n,e){let t=Ko(e,this.size,2);n.uniform2fv(this.addr,t)}function iE(n,e){let t=Ko(e,this.size,3);n.uniform3fv(this.addr,t)}function rE(n,e){let t=Ko(e,this.size,4);n.uniform4fv(this.addr,t)}function sE(n,e){let t=Ko(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function oE(n,e){let t=Ko(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function aE(n,e){let t=Ko(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function lE(n,e){n.uniform1iv(this.addr,e)}function cE(n,e){n.uniform2iv(this.addr,e)}function uE(n,e){n.uniform3iv(this.addr,e)}function hE(n,e){n.uniform4iv(this.addr,e)}function fE(n,e){n.uniform1uiv(this.addr,e)}function dE(n,e){n.uniform2uiv(this.addr,e)}function pE(n,e){n.uniform3uiv(this.addr,e)}function mE(n,e){n.uniform4uiv(this.addr,e)}function gE(n,e,t){let i=this.cache,r=e.length,s=Gh(t,r);dn(i,s)||(n.uniform1iv(this.addr,s),pn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Hh(R_):o=C_;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function xE(n,e,t){let i=this.cache,r=e.length,s=Gh(t,r);dn(i,s)||(n.uniform1iv(this.addr,s),pn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||D_,s[o])}function _E(n,e,t){let i=this.cache,r=e.length,s=Gh(t,r);dn(i,s)||(n.uniform1iv(this.addr,s),pn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Hh(P_):o=L_;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function vE(n,e,t){let i=this.cache,r=e.length,s=Gh(t,r);dn(i,s)||(n.uniform1iv(this.addr,s),pn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||I_,s[o])}function yE(n){switch(n){case 5126:return tE;case 35664:return nE;case 35665:return iE;case 35666:return rE;case 35674:return sE;case 35675:return oE;case 35676:return aE;case 5124:case 35670:return lE;case 35667:case 35671:return cE;case 35668:case 35672:return uE;case 35669:case 35673:return hE;case 5125:return fE;case 36294:return dE;case 36295:return pE;case 36296:return mE;case 35678:case 36198:case 36298:case 36306:case 35682:return gE;case 35679:case 36299:case 36307:return xE;case 35680:case 36300:case 36308:case 36293:return _E;case 36289:case 36303:case 36311:case 36292:return vE}}var Zp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=eE(t.type)}},$p=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yE(t.type)}},Kp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Xp=/(\w+)(\])?(\[|\.)?/g;function f_(n,e){n.seq.push(e),n.map[e.id]=e}function ME(n,e,t){let i=n.name,r=i.length;for(Xp.lastIndex=0;;){let s=Xp.exec(i),o=Xp.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){f_(t,c===void 0?new Zp(a,n,e):new $p(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Kp(a),f_(t,f)),t=f}}}var Zo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);ME(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function d_(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var SE=37297,bE=0;function wE(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var p_=new rt;function TE(n){_t._getMatrix(p_,_t.workingColorSpace,n);let e=`mat3( ${p_.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(n)){case Ka:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function m_(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+wE(n.getShaderSource(e),a)}else return s}function AE(n,e){let t=TE(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var EE={[gp]:"Linear",[xp]:"Reinhard",[_p]:"Cineon",[vp]:"ACESFilmic",[Mp]:"AgX",[Sp]:"Neutral",[yp]:"Custom"};function CE(n,e){let t=EE[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uh=new q;function RE(){_t.getLuminanceCoefficients(Uh);let n=Uh.x.toFixed(4),e=Uh.y.toFixed(4),t=Uh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function PE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dl).join(`
`)}function IE(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function DE(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Dl(n){return n!==""}function g_(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function x_(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var LE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jp(n){return n.replace(LE,NE)}function NE(n,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Jp(t)}var FE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function __(n){return n.replace(FE,OE)}function OE(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function v_(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var UE={[Ps]:"SHADOWMAP_TYPE_PCF",[qo]:"SHADOWMAP_TYPE_VSM"};function BE(n){return UE[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zE={[Kr]:"ENVMAP_MODE_REFRACTION"};function VE(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":zE[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var kE={[mp]:"ENVMAP_BLENDING_MULTIPLY",[Nx]:"ENVMAP_BLENDING_MIX",[Fx]:"ENVMAP_BLENDING_ADD"};function GE(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":kE[n.combine]||"ENVMAP_BLENDING_NONE"}function HE(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=BE(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=VE(t),f=GE(t),h=PE(t),d=IE(s),g=r.createProgram(),x,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Dl).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Dl).join(`
`),p.length>0&&(p+=`
`)):(x=[v_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dl).join(`
`),p=[v_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==er?"#define TONE_MAPPING":"",t.toneMapping!==er?st.tonemapping_pars_fragment:"",t.toneMapping!==er?CE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,AE("linearToOutputTexel",t.outputColorSpace),RE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Dl).join(`
`)),o=Jp(o),o=g_(o,t),o=x_(o,t),a=Jp(a),a=g_(a,t),a=x_(a,t),o=__(o),a=__(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+x+o,S=m+p+a,M=d_(r,r.VERTEX_SHADER,v),b=d_(r,r.FRAGMENT_SHADER,S);r.attachShader(g,M),r.attachShader(g,b),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function w(E){if(n.debug.checkShaderErrors){let I=r.getProgramInfoLog(g)||"",D=r.getShaderInfoLog(M)||"",C=r.getShaderInfoLog(b)||"",N=I.trim(),H=D.trim(),Y=C.trim(),z=!0,Z=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,M,b);else{let X=m_(r,M,"vertex"),ae=m_(r,b,"fragment");Qe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+X+`
`+ae)}else N!==""?et("WebGLProgram: Program Info Log:",N):(H===""||Y==="")&&(Z=!1);Z&&(E.diagnostics={runnable:z,programLog:N,vertexShader:{log:H,prefix:x},fragmentShader:{log:Y,prefix:p}})}r.deleteShader(M),r.deleteShader(b),_=new Zo(r,g),y=DE(r,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=r.getProgramParameter(g,SE)),A},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bE++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=b,this}var WE=0,Qp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new em(e),t.set(e,i)),i}},em=class{constructor(e){this.id=WE++,this.code=e,this.usedTimes=0}};function qE(n){return n===hi||n===El||n===Cl}function XE(n,e,t,i,r,s){let o=new el,a=new Qp,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,y,A,E,I,D){let C=E.fog,N=I.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=e.get(_.envMap||H,Y),Z=h[_.type],X=i.precision;_.precision!==null&&(X=i.getMaxPrecision(_.precision),X!==_.precision&&et("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let ae=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,oe=ae!==void 0?ae.length:0,fe=0;N.morphAttributes.position!==void 0&&(fe=1),N.morphAttributes.normal!==void 0&&(fe=2),N.morphAttributes.color!==void 0&&(fe=3);let Se,V,te,Q;if(Z){let k=rr[Z];Se=k.vertexShader,V=k.fragmentShader}else{Se=_.vertexShader,V=_.fragmentShader;let k=a.getVertexShaderStage(_),ue=a.getFragmentShaderStage(_);a.update(_,k,ue),te=k.id,Q=ue.id}let le=n.getRenderTarget(),ee=n.state.buffers.depth.getReversed(),he=I.isInstancedMesh===!0,Ue=I.isBatchedMesh===!0,de=!!_.map,He=!!_.matcap,Ke=!!z,De=Ke&&z.isPMREMTexture===!0,Ve=!!_.aoMap,Ye=!!_.lightMap,me=!!_.bumpMap&&_.wireframe===!1,be=!!_.normalMap,Be=!!_.displacementMap,je=!!_.emissiveMap,Oe=!!_.metalnessMap,gt=!!_.roughnessMap,nt=_.anisotropy>0,U=_.clearcoat>0,ot=_.diffuseRoughness>0,it=_.dispersion>0,lt=_.retroreflectivity>0,ye=_.iridescence>0,Pt=_.sheen>0,Xe=_.transmission>0,pe=nt&&!!_.anisotropyMap,P=U&&!!_.clearcoatMap,T=U&&!!_.clearcoatNormalMap,W=U&&!!_.clearcoatRoughnessMap,ce=ot&&!!_.diffuseRoughnessMap,ie=ye&&!!_.iridescenceMap,_e=ye&&!!_.iridescenceThicknessMap,Me=Pt&&!!_.sheenColorMap,se=Pt&&!!_.sheenRoughnessMap,re=!!_.specularMap,we=!!_.specularColorMap,ze=!!_.specularIntensityMap,F=Xe&&!!_.transmissionMap,J=Xe&&!!_.thicknessMap,O=!!_.gradientMap,ge=!!_.alphaMap,Ae=_.alphaTest>0,Pe=!!_.alphaHash,$e=!!_.extensions,xe=er;_.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(xe=n.toneMapping);let at=De?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,L={shaderID:Z,shaderType:_.type,shaderName:_.name,vertexShader:Se,fragmentShader:V,defines:_.defines,customVertexShaderID:te,customFragmentShaderID:Q,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:Ue,batchingColor:Ue&&I._colorsTexture!==null,instancing:he,instancingColor:he&&I.instanceColor!==null,instancingMorph:he&&I.morphTexture!==null,outputColorSpace:le===null?n.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:de,matcap:He,envMap:Ke,envMapMode:Ke&&z.mapping,envMapPMREM:De,envMapMaxLod:De?at.length-1:null,envMapSize:De?at[0].width:null,aoMap:Ve,lightMap:Ye,bumpMap:me,normalMap:be,displacementMap:Be,emissiveMap:je,normalMapObjectSpace:be&&_.normalMapType===Bx,normalMapTangentSpace:be&&_.normalMapType===Ip,packedNormalMap:be&&_.normalMapType===Ip&&qE(_.normalMap.format),metalnessMap:Oe,roughnessMap:gt,anisotropy:nt,anisotropyMap:pe,clearcoat:U,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:ot,diffuseRoughnessMap:ce,dispersion:it,retroreflection:lt,iridescence:ye,iridescenceMap:ie,iridescenceThicknessMap:_e,sheen:Pt,sheenColorMap:Me,sheenRoughnessMap:se,specularMap:re,specularColorMap:we,specularIntensityMap:ze,transmission:Xe,transmissionMap:F,thicknessMap:J,gradientMap:O,opaque:_.transparent===!1&&_.blending===Xo&&_.alphaToCoverage===!1,alphaMap:ge,alphaTest:Ae,alphaHash:Pe,combine:_.combine,mapUv:de&&d(_.map.channel),aoMapUv:Ve&&d(_.aoMap.channel),lightMapUv:Ye&&d(_.lightMap.channel),bumpMapUv:me&&d(_.bumpMap.channel),normalMapUv:be&&d(_.normalMap.channel),displacementMapUv:Be&&d(_.displacementMap.channel),emissiveMapUv:je&&d(_.emissiveMap.channel),metalnessMapUv:Oe&&d(_.metalnessMap.channel),roughnessMapUv:gt&&d(_.roughnessMap.channel),anisotropyMapUv:pe&&d(_.anisotropyMap.channel),clearcoatMapUv:P&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:se&&d(_.sheenRoughnessMap.channel),specularMapUv:re&&d(_.specularMap.channel),specularColorMapUv:we&&d(_.specularColorMap.channel),specularIntensityMapUv:ze&&d(_.specularIntensityMap.channel),transmissionMapUv:F&&d(_.transmissionMap.channel),thicknessMapUv:J&&d(_.thicknessMap.channel),alphaMapUv:ge&&d(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(be||nt),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(de||ge),fog:!!C,useFog:_.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&be===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ee,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:fe,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(k=>k.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:xe,decodeVideoTexture:de&&_.map.isVideoTexture===!0&&_t.getTransfer(_.map.colorSpace)===It,decodeVideoTextureEmissive:je&&_.emissiveMap.isVideoTexture===!0&&_t.getTransfer(_.emissiveMap.colorSpace)===It,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ti,flipSided:_.side===Xn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:$e&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&_.extensions.multiDraw===!0||Ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return L.vertexUv1s=l.has(1),L.vertexUv2s=l.has(2),L.vertexUv3s=l.has(3),l.clear(),L}function x(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)y.push(A),y.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(p(y,_),m(y,_)),y.push(_.customProgramCacheKey),y.join()}function p(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapPMREM),_.push(y.envMapMaxLod),_.push(y.envMapSize),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.diffuseRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.numSunLights),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numSunLightShadows),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbeGrids),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function m(_,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let y=h[_.type],A;if(y){let E=rr[y];A=Fh.clone(E.uniforms)}else A=_.uniforms;return A}function S(_,y){let A=u.get(y);return A!==void 0?++A.usedTimes:(A=new HE(n,y,_,r),c.push(A),u.set(y,A)),A}function M(_){if(--_.usedTimes===0){let y=c.indexOf(_);c[y]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:w}}function YE(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function jE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function y_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function M_(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,g,x,p,m){let v=n[e];return v===void 0?(v={id:h.id,object:h,geometry:d,material:g,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:p,group:m},n[e]=v):(v.id=h.id,v.object=h,v.geometry=d,v.material=g,v.materialVariant=o(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=p,v.group=m),e++,v}function l(h,d,g,x,p,m,v){v.reversedDepth===!0&&(p=-p);let S=a(h,d,g,x,p,m);g.transmission>0?i.push(S):g.transparent===!0?r.push(S):t.push(S)}function c(h,d,g,x,p,m){let v=a(h,d,g,x,p,m);g.transmission>0?i.unshift(v):g.transparent===!0?r.unshift(v):t.unshift(v)}function u(h,d){t.length>1&&t.sort(h||jE),i.length>1&&i.sort(d||y_),r.length>1&&r.sort(d||y_)}function f(){for(let h=e,d=n.length;h<d;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function ZE(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new M_,n.set(i,[o])):r>=s.length?(o=new M_,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function $E(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new yt};break;case"SpotLight":t={position:new q,direction:new q,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new yt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":t={color:new yt,position:new q,halfWidth:new q,halfHeight:new q};break}return n[e.id]=t,t}}}function KE(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var JE=0;function QE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function e2(n){let e=new $E,t=KE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new q,s=new Rt,o=new Rt;function a(c){let u=0,f=0,h=0,d=0,g=0,x=0,p=0,m=0,v=0,S=0,M=0,b=0,w=0,_=0,y=0,A=0;c.sort(QE);for(let I=0,D=c.length;I<D;I++){let C=c[I],N=C.color,H=C.intensity,Y=C.distance,z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===hi?z=C.shadow.map.texture:z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=N.r*H,f+=N.g*H,h+=N.b*H;else if(C.isSunLight){let Z=e.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let X=C.shadow,ae=t.get(C);ae.shadowIntensity=X.intensity,ae.shadowBias=X.bias,ae.shadowNormalBias=X.normalBias,ae.shadowRadius=X.radius,ae.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[g]=ae,i.sunShadowMap[g]=z;let oe=X.getViewportCount();for(let fe=0;fe<oe;fe++)i.sunShadowMatrix[x+fe]=X.getMatrix(fe),i.sunShadowCascade[x+fe]=X._cascadeData[fe];x+=oe,g++}i.sun[d]=Z,d++}else if(C.isDirectionalLight){let Z=e.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let X=C.shadow,ae=t.get(C);ae.shadowIntensity=X.intensity,ae.shadowBias=X.bias,ae.shadowNormalBias=X.normalBias,ae.shadowRadius=X.radius,ae.shadowMapSize=X.mapSize,i.directionalShadow[p]=ae,i.directionalShadowMap[p]=z,i.directionalShadowMatrix[p]=C.shadow.matrix,b++}i.directional[p]=Z,p++}else if(C.isSpotLight){let Z=e.get(C);Z.position.setFromMatrixPosition(C.matrixWorld),Z.color.copy(N).multiplyScalar(H),Z.distance=Y,Z.coneCos=Math.cos(C.angle),Z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Z.decay=C.decay,i.spot[v]=Z;let X=C.shadow;if(C.map&&(i.spotLightMap[y]=C.map,y++,X.updateMatrices(C),C.castShadow&&A++),i.spotLightMatrix[v]=X.matrix,C.castShadow){let ae=t.get(C);ae.shadowIntensity=X.intensity,ae.shadowBias=X.bias,ae.shadowNormalBias=X.normalBias,ae.shadowRadius=X.radius,ae.shadowMapSize=X.mapSize,i.spotShadow[v]=ae,i.spotShadowMap[v]=z,_++}v++}else if(C.isRectAreaLight){let Z=e.get(C);Z.color.copy(N).multiplyScalar(H),Z.halfWidth.set(C.width*.5,0,0),Z.halfHeight.set(0,C.height*.5,0),i.rectArea[S]=Z,S++}else if(C.isPointLight){let Z=e.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),Z.distance=C.distance,Z.decay=C.decay,C.castShadow){let X=C.shadow,ae=t.get(C);ae.shadowIntensity=X.intensity,ae.shadowBias=X.bias,ae.shadowNormalBias=X.normalBias,ae.shadowRadius=X.radius,ae.shadowMapSize=X.mapSize,ae.shadowCameraNear=X.camera.near,ae.shadowCameraFar=X.camera.far,i.pointShadow[m]=ae,i.pointShadowMap[m]=z,i.pointShadowMatrix[m]=C.shadow.matrix,w++}i.point[m]=Z,m++}else if(C.isHemisphereLight){let Z=e.get(C);Z.skyColor.copy(C.color).multiplyScalar(H),Z.groundColor.copy(C.groundColor).multiplyScalar(H),i.hemi[M]=Z,M++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let E=i.hash;(E.sunLength!==d||E.directionalLength!==p||E.pointLength!==m||E.spotLength!==v||E.rectAreaLength!==S||E.hemiLength!==M||E.numSunShadows!==g||E.numDirectionalShadows!==b||E.numPointShadows!==w||E.numSpotShadows!==_||E.numSpotMaps!==y)&&(i.sun.length=d,i.directional.length=p,i.spot.length=v,i.rectArea.length=S,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+y-A,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=A,E.sunLength=d,E.directionalLength=p,E.pointLength=m,E.spotLength=v,E.rectAreaLength=S,E.hemiLength=M,E.numSunShadows=g,E.numDirectionalShadows=b,E.numPointShadows=w,E.numSpotShadows=_,E.numSpotMaps=y,i.version=JE++)}function l(c,u){let f=0,h=0,d=0,g=0,x=0,p=0,m=u.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let M=c[v];if(M.isSunLight){let b=i.sun[f];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let b=i.directional[h];b.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),h++}else if(M.isSpotLight){let b=i.spot[g];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let b=i.rectArea[x];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let b=i.hemi[p];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function S_(n){let e=new e2(n),t=[],i=[],r=[];function s(f){u.camera=f,t.length=0,i.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):t.push(f)}function a(f){i.push(f)}function l(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function t2(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new S_(n),e.set(r,[a])):s>=o.length?(a=new S_(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var n2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i2=`uniform sampler2D shadow_pass;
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
}`,r2=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],s2=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],b_=new Rt,Il=new q,Yp=new q;function o2(n,e,t){let i=new Yr,r=new Te,s=new Te,o=new Ne,a=new Lu,l=new Nu,c={},u=t.maxTextureSize,f={[Qi]:Xn,[Xn]:Qi,[Ti]:Ti},h=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:n2,fragmentShader:i2}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new wn;g.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new wt(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ps;let m=this.type;this.render=function(w,_,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===_x&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ps);let A=n.getRenderTarget(),E=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Is),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let C=m!==this.type;C&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(H=>H.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,H=w.length;N<H;N++){let Y=w[N],z=Y.shadow;if(z===void 0){et("WebGLShadowMap:",Y,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let Z=z.getFrameExtents();r.multiply(Z),s.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Z.x),r.x=s.x*Z.x,z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Z.y),r.y=s.y*Z.y,z.mapSize.y=s.y));let X=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||C===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===qo){if(Y.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new jt(r.x,r.y,{format:hi,type:hn,minFilter:qt,magFilter:qt,generateMipmaps:!1}),z.map.texture.name=Y.name+".shadowMap",z.map.depthTexture=new wi(r.x,r.y,yn),z.map.depthTexture.name=Y.name+".shadowMapDepth",z.map.depthTexture.format=Zi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=vt,z.map.depthTexture.magFilter=vt}else Y.isPointLight?(z.map=new Ll(r.x),z.map.depthTexture=new sl(r.x,Qn)):(z.map=new jt(r.x,r.y),z.map.depthTexture=new wi(r.x,r.y,Qn)),z.map.depthTexture.name=Y.name+".shadowMap",z.map.depthTexture.format=Zi,this.type===Ps?(z.map.depthTexture.compareFunction=X?Dp:Rl,z.map.depthTexture.minFilter=qt,z.map.depthTexture.magFilter=qt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=vt,z.map.depthTexture.magFilter=vt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);let ae=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();Y.isPointLight!==!0&&z.updateMatrices(Y,y);let oe=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let fe=0;fe<ae;fe++){let Se=z.getCamera(fe);if(Y.isPointLight){let V=z.camera,te=z.matrix,Q=Y.distance||V.far;Q!==V.far&&(V.far=Q,V.updateProjectionMatrix()),Il.setFromMatrixPosition(Y.matrixWorld),V.position.copy(Il),Yp.copy(V.position),Yp.add(r2[fe]),V.up.copy(s2[fe]),V.lookAt(Yp),V.updateMatrixWorld(),te.makeTranslation(-Il.x,-Il.y,-Il.z),b_.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),z._frustum.setFromProjectionMatrix(b_,V.coordinateSystem,V.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,fe),n.clear();else{fe===0&&(n.setRenderTarget(z.map),n.clear());let V=z.getViewport(fe);o.set(s.x*V.x,s.y*V.y,s.x*V.z,s.y*V.w),D.viewport(o)}i=z.getFrustum(fe),M(_,y,Se,Y,oe,this.type)}z.isPointLightShadow!==!0&&this.type===qo&&v(z,y),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(A,E,I)};function v(w,_){let y=e.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new jt(r.x,r.y,{format:hi,type:hn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(_,null,y,h,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(_,null,y,d,x,null)}function S(w,_,y,A){let E=null,I=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)E=I;else if(E=y.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=E.uuid,C=_.uuid,N=c[D];N===void 0&&(N={},c[D]=N);let H=N[C];H===void 0&&(H=E.clone(),N[C]=H,_.addEventListener("dispose",b)),E=H}if(E.visible=_.visible,E.wireframe=_.wireframe,A===qo?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:f[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let D=n.properties.get(E);D.light=y}return E}function M(w,_,y,A,E,I){if(w.visible===!1)return;if(w.layers.test(E)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===qo)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let N=e.update(w),H=w.material;if(Array.isArray(H)){let Y=N.groups;for(let z=0,Z=Y.length;z<Z;z++){let X=Y[z],ae=H[X.materialIndex];if(ae&&ae.visible){let oe=S(w,ae,A,I);w.onBeforeShadow(n,w,_,y,N,oe,X),n.renderBufferDirect(y,null,N,oe,w,X),w.onAfterShadow(n,w,_,y,N,oe,X)}}}else if(H.visible){let Y=S(w,H,A,I);w.onBeforeShadow(n,w,_,y,N,Y,null),n.renderBufferDirect(y,null,N,Y,w,null),w.onAfterShadow(n,w,_,y,N,Y,null)}}let C=w.children;for(let N=0,H=C.length;N<H;N++)M(C[N],_,y,A,E,I)}function b(w){w.target.removeEventListener("dispose",b);for(let y in c){let A=c[y],E=w.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function a2(n,e){function t(){let F=!1,J=new Ne,O=null,ge=new Ne(0,0,0,0);return{setMask:function(Ae){O!==Ae&&!F&&(n.colorMask(Ae,Ae,Ae,Ae),O=Ae)},setLocked:function(Ae){F=Ae},setClear:function(Ae,Pe,$e,xe,at){at===!0&&(Ae*=xe,Pe*=xe,$e*=xe),J.set(Ae,Pe,$e,xe),ge.equals(J)===!1&&(n.clearColor(Ae,Pe,$e,xe),ge.copy(J))},reset:function(){F=!1,O=null,ge.set(-1,0,0,0)}}}function i(){let F=!1,J=!1,O=null,ge=null,Ae=null;return{setReversed:function(Pe){if(J!==Pe){let $e=e.get("EXT_clip_control");Pe?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),J=Pe;let xe=Ae;Ae=null,this.setClear(xe)}},getReversed:function(){return J},setTest:function(Pe){Pe?ee(n.DEPTH_TEST):he(n.DEPTH_TEST)},setMask:function(Pe){O!==Pe&&!F&&(n.depthMask(Pe),O=Pe)},setFunc:function(Pe){if(J&&(Pe=Zx[Pe]),ge!==Pe){switch(Pe){case uu:n.depthFunc(n.NEVER);break;case hu:n.depthFunc(n.ALWAYS);break;case fu:n.depthFunc(n.LESS);break;case Lo:n.depthFunc(n.LEQUAL);break;case du:n.depthFunc(n.EQUAL);break;case pu:n.depthFunc(n.GEQUAL);break;case mu:n.depthFunc(n.GREATER);break;case gu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=Pe}},setLocked:function(Pe){F=Pe},setClear:function(Pe){Ae!==Pe&&(Ae=Pe,J&&(Pe=1-Pe),n.clearDepth(Pe))},reset:function(){F=!1,O=null,ge=null,Ae=null,J=!1}}}function r(){let F=!1,J=null,O=null,ge=null,Ae=null,Pe=null,$e=null,xe=null,at=null;return{setTest:function(L){F||(L?ee(n.STENCIL_TEST):he(n.STENCIL_TEST))},setMask:function(L){J!==L&&!F&&(n.stencilMask(L),J=L)},setFunc:function(L,k,ue){(O!==L||ge!==k||Ae!==ue)&&(n.stencilFunc(L,k,ue),O=L,ge=k,Ae=ue)},setOp:function(L,k,ue){(Pe!==L||$e!==k||xe!==ue)&&(n.stencilOp(L,k,ue),Pe=L,$e=k,xe=ue)},setLocked:function(L){F=L},setClear:function(L){at!==L&&(n.clearStencil(L),at=L)},reset:function(){F=!1,J=null,O=null,ge=null,Ae=null,Pe=null,$e=null,xe=null,at=null}}}let s=new t,o=new i,a=new r,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,g=[],x=null,p=!1,m=null,v=null,S=null,M=null,b=null,w=null,_=null,y=new yt(0,0,0),A=0,E=!1,I=null,D=null,C=null,N=null,H=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Z=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=Z>=1):X.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=Z>=2);let ae=null,oe={},fe=n.getParameter(n.SCISSOR_BOX),Se=n.getParameter(n.VIEWPORT),V=new Ne().fromArray(fe),te=new Ne().fromArray(Se);function Q(F,J,O,ge){let Ae=new Uint8Array(4),Pe=n.createTexture();n.bindTexture(F,Pe),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<O;$e++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,Ae):n.texImage2D(J+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ae);return Pe}let le={};le[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),le[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),le[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(n.DEPTH_TEST),o.setFunc(Lo),be(!1),Be(lp),ee(n.CULL_FACE),Ye(Is);function ee(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function he(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function Ue(F,J){return F===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===J&&h[n.READ_FRAMEBUFFER]===J?!1:(n.bindFramebuffer(n.FRAMEBUFFER,J),h[n.DRAW_FRAMEBUFFER]=J,h[n.READ_FRAMEBUFFER]=J,!0):h[F]===J?!1:(n.bindFramebuffer(F,J),h[F]=J,!0)}function de(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),h[F]||null}function He(F,J){let O=g,ge=!1;if(F){O=d.get(J),O===void 0&&(O=[],d.set(J,O));let Ae=F.textures;if(O.length!==Ae.length||O[0]!==n.COLOR_ATTACHMENT0){for(let Pe=0,$e=Ae.length;Pe<$e;Pe++)O[Pe]=n.COLOR_ATTACHMENT0+Pe;O.length=Ae.length,ge=!0}}else O[0]!==n.BACK&&(O[0]=n.BACK,ge=!0);ge&&n.drawBuffers(O)}function Ke(F){return x!==F?(n.useProgram(F),x=F,!0):!1}let De={[Ds]:n.FUNC_ADD,[vx]:n.FUNC_SUBTRACT,[yx]:n.FUNC_REVERSE_SUBTRACT};De[Mx]=n.MIN,De[Sx]=n.MAX;let Ve={[vl]:n.ZERO,[yl]:n.ONE,[bx]:n.SRC_COLOR,[dp]:n.SRC_ALPHA,[Rx]:n.SRC_ALPHA_SATURATE,[Ex]:n.DST_COLOR,[Tx]:n.DST_ALPHA,[wx]:n.ONE_MINUS_SRC_COLOR,[pp]:n.ONE_MINUS_SRC_ALPHA,[Cx]:n.ONE_MINUS_DST_COLOR,[Ax]:n.ONE_MINUS_DST_ALPHA,[Px]:n.CONSTANT_COLOR,[Ix]:n.ONE_MINUS_CONSTANT_COLOR,[Dx]:n.CONSTANT_ALPHA,[Lx]:n.ONE_MINUS_CONSTANT_ALPHA};function Ye(F,J,O,ge,Ae,Pe,$e,xe,at,L){if(F===Is){p===!0&&(he(n.BLEND),p=!1);return}if(p===!1&&(ee(n.BLEND),p=!0),F!==Zu){if(F!==m||L!==E){if((v!==Ds||b!==Ds)&&(n.blendEquation(n.FUNC_ADD),v=Ds,b=Ds),L)switch(F){case Xo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case up:n.blendFunc(n.ONE,n.ONE);break;case hp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fp:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",F);break}else switch(F){case Xo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case up:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case hp:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fp:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",F);break}S=null,M=null,w=null,_=null,y.set(0,0,0),A=0,m=F,E=L}return}Ae=Ae||J,Pe=Pe||O,$e=$e||ge,(J!==v||Ae!==b)&&(n.blendEquationSeparate(De[J],De[Ae]),v=J,b=Ae),(O!==S||ge!==M||Pe!==w||$e!==_)&&(n.blendFuncSeparate(Ve[O],Ve[ge],Ve[Pe],Ve[$e]),S=O,M=ge,w=Pe,_=$e),(xe.equals(y)===!1||at!==A)&&(n.blendColor(xe.r,xe.g,xe.b,at),y.copy(xe),A=at),m=F,E=!1}function me(F,J){F.side===Ti?he(n.CULL_FACE):ee(n.CULL_FACE);let O=F.side===Xn;J&&(O=!O),be(O),F.blending===Xo&&F.transparent===!1?Ye(Is):Ye(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let ge=F.stencilWrite;a.setTest(ge),ge&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Oe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ee(n.SAMPLE_ALPHA_TO_COVERAGE):he(n.SAMPLE_ALPHA_TO_COVERAGE)}function be(F){I!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),I=F)}function Be(F){F!==gx?(ee(n.CULL_FACE),F!==D&&(F===lp?n.cullFace(n.BACK):F===xx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):he(n.CULL_FACE),D=F}function je(F){F!==C&&(z&&n.lineWidth(F),C=F)}function Oe(F,J,O){F?(ee(n.POLYGON_OFFSET_FILL),(N!==J||H!==O)&&(N=J,H=O,o.getReversed()&&(J=-J,O=-O),n.polygonOffset(J,O))):he(n.POLYGON_OFFSET_FILL)}function gt(F){F?ee(n.SCISSOR_TEST):he(n.SCISSOR_TEST)}function nt(F){F===void 0&&(F=n.TEXTURE0+Y-1),ae!==F&&(n.activeTexture(F),ae=F)}function U(F,J,O){O===void 0&&(ae===null?O=n.TEXTURE0+Y-1:O=ae);let ge=oe[O];ge===void 0&&(ge={type:void 0,texture:void 0},oe[O]=ge),(ge.type!==F||ge.texture!==J)&&(ae!==O&&(n.activeTexture(O),ae=O),n.bindTexture(F,J||le[F]),ge.type=F,ge.texture=J)}function ot(){let F=oe[ae];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function it(){try{n.compressedTexImage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function lt(){try{n.compressedTexImage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function ye(){try{n.texSubImage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function Pt(){try{n.texSubImage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function Xe(){try{n.compressedTexSubImage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function pe(){try{n.compressedTexSubImage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function P(){try{n.texStorage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function T(){try{n.texStorage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function W(){try{n.texImage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function ce(){try{n.texImage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function ie(F){return f[F]!==void 0?f[F]:n.getParameter(F)}function _e(F,J){f[F]!==J&&(n.pixelStorei(F,J),f[F]=J)}function Me(F){V.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),V.copy(F))}function se(F){te.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),te.copy(F))}function re(F,J){let O=c.get(J);O===void 0&&(O=new WeakMap,c.set(J,O));let ge=O.get(F);ge===void 0&&(ge=n.getUniformBlockIndex(J,F.name),n.uniformBlockBinding(J,ge,ge),O.set(F,ge))}function we(F,J,O){let Ae=c.get(J).get(F);l[Ae]!==O&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ae,O),l[Ae]=O)}function ze(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},ae=null,oe={},h={},l={},d=new WeakMap,g=[],x=null,p=!1,m=null,v=null,S=null,M=null,b=null,w=null,_=null,y=new yt(0,0,0),A=0,E=!1,I=null,D=null,C=null,N=null,H=null,V.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ee,disable:he,bindFramebuffer:Ue,getBoundFramebuffer:de,drawBuffers:He,useProgram:Ke,setBlending:Ye,setMaterial:me,setFlipSided:be,setCullFace:Be,setLineWidth:je,setPolygonOffset:Oe,setScissorTest:gt,activeTexture:nt,bindTexture:U,unbindTexture:ot,compressedTexImage2D:it,compressedTexImage3D:lt,texImage2D:W,texImage3D:ce,pixelStorei:_e,getParameter:ie,updateUBOMapping:re,uniformBlockBinding:we,texStorage2D:P,texStorage3D:T,texSubImage2D:ye,texSubImage3D:Pt,compressedTexSubImage2D:Xe,compressedTexSubImage3D:pe,scissor:Me,viewport:se,reset:ze}}function l2(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,u=new WeakMap,f=new Set,h,d=new WeakMap,g=new Set,x=new FinalizationRegistry(P=>g.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return p?new OffscreenCanvas(P,T):Ja("canvas")}function v(P,T,W){let ce=1,ie=pe(P);if((ie.width>W||ie.height>W)&&(ce=W/Math.max(ie.width,ie.height)),ce<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let _e=Math.floor(ce*ie.width),Me=Math.floor(ce*ie.height);h===void 0&&(h=m(_e,Me));let se=T?m(_e,Me):h;return se.width=_e,se.height=Me,se.getContext("2d").drawImage(P,0,0,_e,Me),et("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+_e+"x"+Me+")."),se}else return"data"in P&&et("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function S(P){return P.type===yn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){n.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(P,T,W,ce,ie,_e=!1){if(P!==null){if(n[P]!==void 0)return n[P];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Me;ce&&(Me=e.get("EXT_texture_norm16"),Me||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=T;if(T===n.RED&&(W===n.FLOAT&&(se=n.R32F),W===n.HALF_FLOAT&&(se=n.R16F),W===n.UNSIGNED_BYTE&&(se=n.R8),W===n.UNSIGNED_SHORT&&Me&&(se=Me.R16_EXT),W===n.SHORT&&Me&&(se=Me.R16_SNORM_EXT)),T===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(se=n.R8UI),W===n.UNSIGNED_SHORT&&(se=n.R16UI),W===n.UNSIGNED_INT&&(se=n.R32UI),W===n.BYTE&&(se=n.R8I),W===n.SHORT&&(se=n.R16I),W===n.INT&&(se=n.R32I)),T===n.RG&&(W===n.FLOAT&&(se=n.RG32F),W===n.HALF_FLOAT&&(se=n.RG16F),W===n.UNSIGNED_BYTE&&(se=n.RG8),W===n.UNSIGNED_SHORT&&Me&&(se=Me.RG16_EXT),W===n.SHORT&&Me&&(se=Me.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(se=n.RG8UI),W===n.UNSIGNED_SHORT&&(se=n.RG16UI),W===n.UNSIGNED_INT&&(se=n.RG32UI),W===n.BYTE&&(se=n.RG8I),W===n.SHORT&&(se=n.RG16I),W===n.INT&&(se=n.RG32I)),T===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(se=n.RGB8UI),W===n.UNSIGNED_SHORT&&(se=n.RGB16UI),W===n.UNSIGNED_INT&&(se=n.RGB32UI),W===n.BYTE&&(se=n.RGB8I),W===n.SHORT&&(se=n.RGB16I),W===n.INT&&(se=n.RGB32I)),T===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),W===n.UNSIGNED_INT&&(se=n.RGBA32UI),W===n.BYTE&&(se=n.RGBA8I),W===n.SHORT&&(se=n.RGBA16I),W===n.INT&&(se=n.RGBA32I)),T===n.RGB&&(W===n.UNSIGNED_SHORT&&Me&&(se=Me.RGB16_EXT),W===n.SHORT&&Me&&(se=Me.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),T===n.RGBA){let re=_e?Ka:_t.getTransfer(ie);W===n.FLOAT&&(se=n.RGBA32F),W===n.HALF_FLOAT&&(se=n.RGBA16F),W===n.UNSIGNED_BYTE&&(se=re===It?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&Me&&(se=Me.RGBA16_EXT),W===n.SHORT&&Me&&(se=Me.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function _(P,T){let W;return P?T===null||T===Qn||T===Ls?W=n.DEPTH24_STENCIL8:T===yn?W=n.DEPTH32F_STENCIL8:T===Yo&&(W=n.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Qn||T===Ls?W=n.DEPTH_COMPONENT24:T===yn?W=n.DEPTH_COMPONENT32F:T===Yo&&(W=n.DEPTH_COMPONENT16),W}function y(P,T){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==vt&&P.minFilter!==qt?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function A(P){let T=new WeakRef(P);i.get(P).__ref=T,g.add(T),x.register(P,T,T)}function E(P){let T=i.get(P).__ref;T!==void 0&&(g.delete(T),x.unregister(T))}function I(P){C(P.target)}function D(P){N(P.target)}function C(P){P.removeEventListener("dispose",I),E(P),Y(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&f.delete(P)}function N(P){P.removeEventListener("dispose",D),E(P),Z(P)}function H(){for(let P of g){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):C(T))}g.clear(),f.clear()}function Y(P){let T=i.get(P);if(T.__webglInit===void 0)return;let W=P.source,ce=d.get(W);if(ce){let ie=ce[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&z(P),Object.keys(ce).length===0&&d.delete(W)}i.remove(P)}function z(P){let T=i.get(P);n.deleteTexture(T.__webglTexture);let W=P.source,ce=d.get(W);delete ce[T.__cacheKey],o.memory.textures--}function Z(P){let T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&C(W),P.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(T.__webglFramebuffer[ie]))for(let _e=0;_e<T.__webglFramebuffer[ie].length;_e++)n.deleteFramebuffer(T.__webglFramebuffer[ie][_e]);else n.deleteFramebuffer(T.__webglFramebuffer[ie]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ie])}else{if(Array.isArray(T.__webglFramebuffer))for(let ie=0;ie<T.__webglFramebuffer.length;ie++)n.deleteFramebuffer(T.__webglFramebuffer[ie]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ie=0;ie<T.__webglColorRenderbuffer.length;ie++)T.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ie]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ce=P.textures;for(let ie=0,_e=ce.length;ie<_e;ie++){let Me=i.get(ce[ie]);Me.__webglTexture&&(n.deleteTexture(Me.__webglTexture),o.memory.textures--),i.remove(ce[ie])}i.remove(P)}let X=0;function ae(){X=0}function oe(){return X}function fe(P){X=P}function Se(){let P=X;return P>=r.maxTextures&&et("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),X+=1,P}function V(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function te(P,T){let W=i.get(P);if(P.isVideoTexture&&Pt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let ce=P.image;if(ce===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{Ye(W,P,T);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+T)}function Q(P,T){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Ye(W,P,T);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+T)}function le(P,T){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Ye(W,P,T);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+T)}function ee(P,T){let W=i.get(P);if(P.version>0&&W.__version!==P.version){me(W,P,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+T)}let he={[xu]:n.REPEAT,[Hn]:n.CLAMP_TO_EDGE,[_u]:n.MIRRORED_REPEAT},Ue={[vt]:n.NEAREST,[$u]:n.NEAREST_MIPMAP_NEAREST,[wp]:n.NEAREST_MIPMAP_LINEAR,[qt]:n.LINEAR,[Ox]:n.LINEAR_MIPMAP_NEAREST,[tr]:n.LINEAR_MIPMAP_LINEAR},de={[Vx]:n.NEVER,[Lp]:n.ALWAYS,[kx]:n.LESS,[Rl]:n.LEQUAL,[Gx]:n.EQUAL,[Dp]:n.GEQUAL,[Hx]:n.GREATER,[Wx]:n.NOTEQUAL};function He(P,T){let W=T.magFilter,ce=T.minFilter;if(T.type===yn&&T.format!==Zi&&T.format!==nr&&e.has("OES_texture_float_linear")===!1&&((W!==vt||ce!==vt&&ce!==$u)&&ji("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=vt,ce=ce!==vt&&ce!==qt&&T.mipmaps.length>0?$u:vt),n.texParameteri(P,n.TEXTURE_WRAP_S,he[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,he[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,he[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Ue[W]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Ue[ce]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,de[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===vt||T.minFilter!==wp&&T.minFilter!==tr||T.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ke(P,T){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",I),A(T));let ce=T.source,ie=d.get(ce);ie===void 0&&(ie={},d.set(ce,ie));let _e=V(T);if(_e!==P.__cacheKey){ie[_e]===void 0&&(ie[_e]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ie[_e].usedTimes++;let Me=ie[P.__cacheKey];Me!==void 0&&(ie[P.__cacheKey].usedTimes--,Me.usedTimes===0&&z(T)),P.__cacheKey=_e,P.__webglTexture=ie[_e].texture}return W}function De(P,T,W){return Math.floor(Math.floor(P/W)/T)}function Ve(P,T,W,ce){let _e=P.updateRanges;if(_e.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,W,ce,T.data);else{_e.sort((ze,F)=>ze.start-F.start);let Me=0;for(let ze=1;ze<_e.length;ze++){let F=_e[Me],J=_e[ze],O=F.start+F.count,ge=De(J.start,T.width,4),Ae=De(F.start,T.width,4);J.start<=O+1&&ge===Ae&&De(J.start+J.count-1,T.width,4)===ge?F.count=Math.max(F.count,J.start+J.count-F.start):(++Me,_e[Me]=J)}_e.length=Me+1;let se=t.getParameter(n.UNPACK_ROW_LENGTH),re=t.getParameter(n.UNPACK_SKIP_PIXELS),we=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let ze=0,F=_e.length;ze<F;ze++){let J=_e[ze],O=Math.floor(J.start/4),ge=Math.ceil(J.count/4),Ae=O%T.width,Pe=Math.floor(O/T.width),$e=ge,xe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(n.TEXTURE_2D,0,Ae,Pe,$e,xe,W,ce,T.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,se),t.pixelStorei(n.UNPACK_SKIP_PIXELS,re),t.pixelStorei(n.UNPACK_SKIP_ROWS,we)}}function Ye(P,T,W){let ce=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ce=n.TEXTURE_3D);let ie=Ke(P,T),_e=T.source;t.bindTexture(ce,P.__webglTexture,n.TEXTURE0+W);let Me=i.get(_e);if(_e.version!==Me.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let xe=_t.getPrimaries(_t.workingColorSpace),at=T.colorSpace===Bi?null:_t.getPrimaries(T.colorSpace),L=T.colorSpace===Bi||xe===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,L)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let re=v(T.image,!1,r.maxTextureSize);re=Xe(T,re);let we=s.convert(T.format,T.colorSpace),ze=s.convert(T.type),F=w(T.internalFormat,we,ze,T.normalized,T.colorSpace,T.isVideoTexture);He(ce,T);let J,O=T.mipmaps,ge=T.isVideoTexture!==!0,Ae=Me.__version===void 0||ie===!0,Pe=_e.dataReady,$e=y(T,re);if(T.isDepthTexture)F=_(T.format===nr,T.type),Ae&&(ge?t.texStorage2D(n.TEXTURE_2D,1,F,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,F,re.width,re.height,0,we,ze,null));else if(T.isDataTexture)if(O.length>0){ge&&Ae&&t.texStorage2D(n.TEXTURE_2D,$e,F,O[0].width,O[0].height);for(let xe=0,at=O.length;xe<at;xe++)J=O[xe],ge?Pe&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,J.width,J.height,we,ze,J.data):t.texImage2D(n.TEXTURE_2D,xe,F,J.width,J.height,0,we,ze,J.data);T.generateMipmaps=!1}else ge?(Ae&&t.texStorage2D(n.TEXTURE_2D,$e,F,re.width,re.height),Pe&&Ve(T,re,we,ze)):t.texImage2D(n.TEXTURE_2D,0,F,re.width,re.height,0,we,ze,re.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ge&&Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,F,O[0].width,O[0].height,re.depth);for(let xe=0,at=O.length;xe<at;xe++)if(J=O[xe],T.format!==fn)if(we!==null)if(ge){if(Pe)if(T.layerUpdates.size>0){let L=Vp(J.width,J.height,T.format,T.type);for(let k of T.layerUpdates){let ue=J.data.subarray(k*L/J.data.BYTES_PER_ELEMENT,(k+1)*L/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,k,J.width,J.height,1,we,ue)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,0,J.width,J.height,re.depth,we,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xe,F,J.width,J.height,re.depth,0,J.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,0,J.width,J.height,re.depth,we,ze,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,xe,F,J.width,J.height,re.depth,0,we,ze,J.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ge&&Ae&&t.texStorage2D(n.TEXTURE_2D,$e,F,O[0].width,O[0].height);for(let xe=0,at=O.length;xe<at;xe++)J=O[xe],T.format!==fn?we!==null?ge?Pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,xe,0,0,J.width,J.height,we,J.data):t.compressedTexImage2D(n.TEXTURE_2D,xe,F,J.width,J.height,0,J.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Pe&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,J.width,J.height,we,ze,J.data):t.texImage2D(n.TEXTURE_2D,xe,F,J.width,J.height,0,we,ze,J.data)}else if(T.isDataArrayTexture)if(ge){if(Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,F,re.width,re.height,re.depth),Pe)if(T.layerUpdates.size>0){let xe=Vp(re.width,re.height,T.format,T.type);for(let at of T.layerUpdates){let L=re.data.subarray(at*xe/re.data.BYTES_PER_ELEMENT,(at+1)*xe/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,at,re.width,re.height,1,we,ze,L)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,we,ze,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,F,re.width,re.height,re.depth,0,we,ze,re.data);else if(T.isData3DTexture)ge?(Ae&&t.texStorage3D(n.TEXTURE_3D,$e,F,re.width,re.height,re.depth),Pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,we,ze,re.data)):t.texImage3D(n.TEXTURE_3D,0,F,re.width,re.height,re.depth,0,we,ze,re.data);else if(T.isFramebufferTexture){if(Ae)if(ge)t.texStorage2D(n.TEXTURE_2D,$e,F,re.width,re.height);else{let xe=re.width,at=re.height;for(let L=0;L<$e;L++)t.texImage2D(n.TEXTURE_2D,L,F,xe,at,0,we,ze,null),xe>>=1,at>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let xe=n.canvas;if(xe.getAttribute("content")!=="drawable"&&xe.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==xe){xe.appendChild(re),f.add(T),xe.onpaint=ue=>{let ve=ue.changedElements;for(let Ee of f)ve.includes(Ee.image)&&(Ee.needsUpdate=!0)},xe.requestPaint();return}let at;try{at=xe.getElementImageDefaultSize(re)}catch(ue){if(ue.name!=="InvalidStateError")throw ue;xe.requestPaint();return}let L=Math.ceil(at.width),k=Math.ceil(at.height);if(L===0||k===0)return;(Ae||P.__width!==L||P.__height!==k)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,L,k,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=L,P.__height=k),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,re,{width:L,height:k}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(O.length>0){if(ge&&Ae){let xe=pe(O[0]);t.texStorage2D(n.TEXTURE_2D,$e,F,xe.width,xe.height)}for(let xe=0,at=O.length;xe<at;xe++)J=O[xe],ge?Pe&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,we,ze,J):t.texImage2D(n.TEXTURE_2D,xe,F,we,ze,J);T.generateMipmaps=!1}else if(ge){if(Ae){let xe=pe(re);t.texStorage2D(n.TEXTURE_2D,$e,F,xe.width,xe.height)}Pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,ze,re)}else t.texImage2D(n.TEXTURE_2D,0,F,we,ze,re);S(T)&&T.mipmapsAutoUpdate===!0&&M(ce),Me.__version=_e.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function me(P,T,W){if(T.image.length!==6)return;let ce=Ke(P,T),ie=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+W);let _e=i.get(ie);if(ie.version!==_e.__version||ce===!0){t.activeTexture(n.TEXTURE0+W);let Me=_t.getPrimaries(_t.workingColorSpace),se=T.colorSpace===Bi?null:_t.getPrimaries(T.colorSpace),re=T.colorSpace===Bi||Me===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let we=T.isCompressedTexture||T.image[0].isCompressedTexture,ze=T.image[0]&&T.image[0].isDataTexture,F=[];for(let k=0;k<6;k++)!we&&!ze?F[k]=v(T.image[k],!0,r.maxCubemapSize):F[k]=ze?T.image[k].image:T.image[k],F[k]=Xe(T,F[k]);let J=F[0],O=s.convert(T.format,T.colorSpace),ge=s.convert(T.type),Ae=w(T.internalFormat,O,ge,T.normalized,T.colorSpace),Pe=T.isVideoTexture!==!0,$e=_e.__version===void 0||ce===!0,xe=ie.dataReady,at=y(T,J);He(n.TEXTURE_CUBE_MAP,T);let L;if(T.isDepthTexture){if(Ae=_(T.format===nr,T.type),$e)if(Pe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ae,J.width,J.height);else for(let k=0;k<6;k++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,Ae,J.width,J.height,0,O,ge,null)}else if(we){Pe&&$e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,at,Ae,J.width,J.height);for(let k=0;k<6;k++){L=F[k].mipmaps;for(let ue=0;ue<L.length;ue++){let ve=L[ue];T.format!==fn?O!==null?Pe?xe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,ue,0,0,ve.width,ve.height,O,ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,ue,Ae,ve.width,ve.height,0,ve.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,ue,0,0,ve.width,ve.height,O,ge,ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,ue,Ae,ve.width,ve.height,0,O,ge,ve.data)}}}else{if(L=T.mipmaps,Pe&&$e){L.length>0&&at++;let k=pe(F[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,at,Ae,k.width,k.height)}for(let k=0;k<6;k++)if(ze){Pe?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,F[k].width,F[k].height,O,ge,F[k].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,Ae,F[k].width,F[k].height,0,O,ge,F[k].data);for(let ue=0;ue<L.length;ue++){let Ee=L[ue].image[k].image;Pe?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,ue+1,0,0,Ee.width,Ee.height,O,ge,Ee.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,ue+1,Ae,Ee.width,Ee.height,0,O,ge,Ee.data)}}else{Pe?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,O,ge,F[k]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,Ae,O,ge,F[k]);for(let ue=0;ue<L.length;ue++){let ve=L[ue];Pe?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,ue+1,0,0,O,ge,ve.image[k]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,ue+1,Ae,O,ge,ve.image[k])}}}S(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),_e.__version=ie.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function be(P,T,W,ce,ie,_e){let Me=s.convert(W.format,W.colorSpace),se=s.convert(W.type),re=w(W.internalFormat,Me,se,W.normalized,W.colorSpace),we=i.get(T),ze=i.get(W);if(ze.__renderTarget=T,!we.__hasExternalTextures){let F=Math.max(1,T.width>>_e),J=Math.max(1,T.height>>_e);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,_e,re,F,J,T.depth,0,Me,se,null):t.texImage2D(ie,_e,re,F,J,0,Me,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),ye(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,ie,ze.__webglTexture,0,lt(T)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,ie,ze.__webglTexture,_e),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Be(P,T,W){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){let ce=T.depthTexture,ie=ce&&ce.isDepthTexture?ce.type:null,_e=_(T.stencilBuffer,ie),Me=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ye(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt(T),_e,T.width,T.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt(T),_e,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,_e,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,P)}else{let ce=T.textures;for(let ie=0;ie<ce.length;ie++){let _e=ce[ie],Me=s.convert(_e.format,_e.colorSpace),se=s.convert(_e.type),re=w(_e.internalFormat,Me,se,_e.normalized,_e.colorSpace);ye(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt(T),re,T.width,T.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt(T),re,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,re,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function je(P,T,W){let ce=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(T.depthTexture);ie.__renderTarget=T;let _e=ce?T.depthTexture.image[0]:T.depthTexture.image;(!ie.__webglTexture||_e.width!==T.width||_e.height!==T.height)&&(_e.width=T.width,_e.height=T.height,T.depthTexture.needsUpdate=!0),ce?ee(T.depthTexture,0):te(T.depthTexture,0);let Me=ie.__webglTexture,se=lt(T),re=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,we=T.depthTexture.format===nr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Zi)ye(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,re,Me,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,we,re,Me,0);else if(T.depthTexture.format===nr)ye(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,re,Me,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,we,re,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Oe(P){let T=i.get(P),W=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let ce=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ce){let ie=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ce.removeEventListener("dispose",ie)};ce.addEventListener("dispose",ie),T.__depthDisposeCallback=ie}T.__boundDepthTexture=ce}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let ce=0;ce<6;ce++)je(T.__webglFramebuffer[ce],P,ce);else P.texture.mipmaps.length>0?je(T.__webglFramebuffer[0],P,0):je(T.__webglFramebuffer,P,0);else if(W){T.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ce]),T.__webglDepthbuffer[ce]===void 0)T.__webglDepthbuffer[ce]=n.createRenderbuffer(),Be(T.__webglDepthbuffer[ce],P,!1);else{let ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=T.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,_e)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Be(T.__webglDepthbuffer,P,!1);else{let ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,_e)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function gt(P,T,W){let ce=i.get(P);T!==void 0&&be(ce.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Oe(P)}function nt(P){let T=P.texture,W=i.get(P),ce=i.get(T);P.addEventListener("dispose",D),A(P);let ie=P.textures,_e=P.isWebGLCubeRenderTarget===!0,Me=ie.length>1;if(Me||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=T.version,o.memory.textures++),_e){W.__webglFramebuffer=[];for(let se=0;se<6;se++)if(T.mipmaps.length>0){W.__webglFramebuffer[se]=[];for(let re=0;re<T.mipmaps.length;re++)W.__webglFramebuffer[se][re]=n.createFramebuffer()}else W.__webglFramebuffer[se]=n.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let se=0;se<T.mipmaps.length;se++)W.__webglFramebuffer[se]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Me)for(let se=0,re=ie.length;se<re;se++){let we=i.get(ie[se]);we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&ye(P)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let se=0;se<ie.length;se++){let re=ie[se];W.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[se]);let we=s.convert(re.format,re.colorSpace),ze=s.convert(re.type),F=w(re.internalFormat,we,ze,re.normalized,re.colorSpace,P.isXRRenderTarget===!0),J=lt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,F,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,W.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Be(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_e){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),He(n.TEXTURE_CUBE_MAP,T);for(let se=0;se<6;se++)if(T.mipmaps.length>0)for(let re=0;re<T.mipmaps.length;re++)be(W.__webglFramebuffer[se][re],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,re);else be(W.__webglFramebuffer[se],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);S(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let se=0,re=ie.length;se<re;se++){let we=ie[se],ze=i.get(we),F=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(F=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(F,ze.__webglTexture),He(F,we),be(W.__webglFramebuffer,P,we,n.COLOR_ATTACHMENT0+se,F,0),S(we)&&M(F)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(se=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,ce.__webglTexture),He(se,T),T.mipmaps.length>0)for(let re=0;re<T.mipmaps.length;re++)be(W.__webglFramebuffer[re],P,T,n.COLOR_ATTACHMENT0,se,re);else be(W.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,se,0);S(T)?M(se):T.mipmaps.length>0&&n.texParameteri(se,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Oe(P)}function U(P){let T=P.textures;for(let W=0,ce=T.length;W<ce;W++){let ie=T[W];if(S(ie)&&ie.mipmapsAutoUpdate===!0){let _e=b(P),Me=i.get(ie).__webglTexture;t.bindTexture(_e,Me),M(_e),t.unbindTexture()}}}let ot=[];function it(P){if(P.samples>0){if(ye(P)===!1){let T=P.textures,W=P.width,ce=P.height,ie=n.COLOR_BUFFER_BIT,_e=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(P),se=T.length>1;if(se)for(let we=0;we<T.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let we=0;we<T.length;we++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[we]);let ze=i.get(T[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ze,0)}n.blitFramebuffer(0,0,W,ce,0,0,W,ce,ie,n.NEAREST),l===!0&&(ot.length=0,ot.push(n.COLOR_ATTACHMENT0+we),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ot.push(_e),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ot))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let we=0;we<T.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,Me.__webglColorRenderbuffer[we]);let ze=i.get(T[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,ze,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function lt(P){return Math.min(r.maxSamples,P.samples)}function ye(P){let T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Pt(P){let T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function Xe(P,T){let W=P.colorSpace,ce=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==$a&&W!==Bi&&(_t.getTransfer(W)===It?(ce!==fn||ie!==cn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",W)),T}function pe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Se,this.resetTextureUnits=ae,this.getTextureUnits=oe,this.setTextureUnits=fe,this.setTexture2D=te,this.setTexture2DArray=Q,this.setTexture3D=le,this.setTextureCube=ee,this.rebindTextures=gt,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=be,this.useMultisampledRTT=ye,this.dispose=H}function c2(n,e){function t(i,r=Bi){let s,o=_t.getTransfer(r);if(i===cn)return n.UNSIGNED_BYTE;if(i===Ju)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Qu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ep)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Cp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tp)return n.BYTE;if(i===Ap)return n.SHORT;if(i===Yo)return n.UNSIGNED_SHORT;if(i===Ku)return n.INT;if(i===Qn)return n.UNSIGNED_INT;if(i===yn)return n.FLOAT;if(i===hn)return n.HALF_FLOAT;if(i===Rp)return n.ALPHA;if(i===Pp)return n.RGB;if(i===fn)return n.RGBA;if(i===Zi)return n.DEPTH_COMPONENT;if(i===nr)return n.DEPTH_STENCIL;if(i===eh)return n.RED;if(i===th)return n.RED_INTEGER;if(i===hi)return n.RG;if(i===nh)return n.RG_INTEGER;if(i===ih)return n.RGBA_INTEGER;if(i===bl||i===wl||i===Tl||i===Al)if(o===It)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===bl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Tl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Al)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===bl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Tl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Al)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rh||i===sh||i===oh||i===ah)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===rh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===oh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ah)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===lh||i===ch||i===uh||i===hh||i===fh||i===El||i===dh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===lh||i===ch)return o===It?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===uh)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===hh)return s.COMPRESSED_R11_EAC;if(i===fh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===El)return s.COMPRESSED_RG11_EAC;if(i===dh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ph||i===mh||i===gh||i===xh||i===_h||i===vh||i===yh||i===Mh||i===Sh||i===bh||i===wh||i===Th||i===Ah||i===Eh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ph)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===mh)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gh)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xh)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_h)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vh)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yh)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mh)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sh)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bh)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wh)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Th)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ah)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Eh)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ch||i===Rh||i===Ph)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ch)return o===It?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ph)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ih||i===Dh||i===Cl||i===Lh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ih)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Dh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ls?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var u2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h2=`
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

}`,tm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ol(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ut({vertexShader:u2,fragmentShader:h2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new Sr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nm=class extends $i{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,g=null,x=typeof XRWebGLBinding<"u",p=new tm,m={},v=t.getContextAttributes(),S=null,M=null,b=[],w=[],_=new Te,y=null,A=null,E=new Sn;E.viewport=new Ne;let I=new Sn;I.viewport=new Ne;let D=[E,I],C=new Yu,N=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let te=b[V];return te===void 0&&(te=new Uo,b[V]=te),te.getTargetRaySpace()},this.getControllerGrip=function(V){let te=b[V];return te===void 0&&(te=new Uo,b[V]=te),te.getGripSpace()},this.getHand=function(V){let te=b[V];return te===void 0&&(te=new Uo,b[V]=te),te.getHandSpace()};function Y(V){let te=w.indexOf(V.inputSource);if(te===-1)return;let Q=b[te];Q!==void 0&&(Q.update(V.inputSource,V.frame,c||o),Q.dispatchEvent({type:V.type,data:V.inputSource}))}function z(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",Z);for(let V=0;V<b.length;V++){let te=w[V];te!==null&&(w[V]=null,b[V].disconnect(te))}N=null,H=null,p.reset();for(let V in m)delete m[V];if(e.setRenderTarget(S),d=null,h=null,f=null,r=null,M=null,Se.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(_.width,_.height,!1),A!==null){let V=A.camera;V.fov=A.fov,V.zoom=A.zoom,V.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,i.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",z),r.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,le=null,ee=null;v.depth&&(ee=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=v.stencil?nr:Zi,le=v.stencil?Ls:Qn);let he={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(he),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new jt(h.textureWidth,h.textureHeight,{format:fn,type:cn,depthTexture:new wi(h.textureWidth,h.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Q={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Q),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new jt(d.framebufferWidth,d.framebufferHeight,{format:fn,type:cn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Se.setContext(r),Se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(V){for(let te=0;te<V.removed.length;te++){let Q=V.removed[te],le=w.indexOf(Q);le>=0&&(w[le]=null,b[le].disconnect(Q))}for(let te=0;te<V.added.length;te++){let Q=V.added[te],le=w.indexOf(Q);if(le===-1){for(let he=0;he<b.length;he++)if(he>=w.length){w.push(Q),le=he;break}else if(w[he]===null){w[he]=Q,le=he;break}if(le===-1)break}let ee=b[le];ee&&ee.connect(Q)}}function X(V,te){te===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(te.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let te=V.near,Q=V.far;p.texture!==null&&(p.depthNear>0&&(te=p.depthNear),p.depthFar>0&&(Q=p.depthFar)),C.near=I.near=E.near=te,C.far=I.far=E.far=Q,(N!==C.near||H!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),N=C.near,H=C.far),C.layers.mask=V.layers.mask|6,E.layers.mask=C.layers.mask&-5,I.layers.mask=C.layers.mask&-3;let le=V.parent,ee=C.cameras;X(C,le);for(let he=0;he<ee.length;he++)X(ee[he],le);C.projectionMatrix.copy(E.projectionMatrix),C.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&V.isPerspectiveCamera&&(A={camera:V,fov:V.fov,zoom:V.zoom}),ae(V,C,le)};function ae(V,te,Q){Q===null?V.matrix.copy(te.matrixWorld):(V.matrix.copy(Q.matrixWorld),V.matrix.invert(),V.matrix.multiply(te.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(te.projectionMatrix),V.projectionMatrixInverse.copy(te.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=yu*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(V){l=V,h!==null&&(h.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(V){return m[V]};let oe=null;function fe(V,te){if(u=te.getViewerPose(c||o),g=te,u!==null){let Q=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let le=!1;Q.length!==C.cameras.length&&(C.cameras.length=0,le=!0);for(let de=0;de<Q.length;de++){let He=Q[de],Ke=null;if(d!==null)Ke=d.getViewport(He);else{let Ve=f.getViewSubImage(h,He);Ke=Ve.viewport,de===0&&(e.setRenderTargetTextures(M,Ve.colorTexture,Ve.depthStencilTexture),e.setRenderTarget(M))}let De=D[de];De===void 0&&(De=new Sn,De.layers.enable(de),De.viewport=new Ne,D[de]=De),De.matrix.fromArray(He.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(He.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),de===0&&(C.matrix.copy(De.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),le===!0&&C.cameras.push(De)}let ee=r.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let de=f.getDepthInformation(Q[0]);de&&de.isValid&&de.texture&&p.init(de,r.renderState)}if(ee&&ee.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let de=0;de<Q.length;de++){let He=Q[de].camera;if(He){let Ke=m[He];Ke||(Ke=new ol,m[He]=Ke);let De=f.getCameraImage(He);Ke.sourceTexture=De}}}}for(let Q=0;Q<b.length;Q++){let le=w[Q],ee=b[Q];le!==null&&ee!==void 0&&ee.update(le,te,c||o)}oe&&oe(V,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}let Se=new w_;Se.setAnimationLoop(fe),this.setAnimationLoop=function(V){oe=V},this.dispose=function(){}}},f2=new Rt,N_=new rt;N_.set(-1,0,0,0,1,0,0,0,1);function d2(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Up(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,v,S,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(p,m):m.isMeshLambertMaterial?(s(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(p,m),f(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(p,m),h(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,v,S):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Xn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Xn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),S=v.envMap,M=v.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(f2.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(N_),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=S*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function p2(n,e,t,i){let r={},s={};function o(v,S){let M=S.program;i.uniformBlockBinding(v,M,r[v.id])}function a(v,S){let M=r[v.id];M===void 0&&(g(v),M=l(v),r[v.id]=M,v.addEventListener("dispose",p));let b=S.program;i.updateUBOMapping(v,b);let w=e.render.frame;s[v.id]!==w&&(c(v),s[v.id]=w)}function l(v){let S=n.createBuffer(),M=v.__size,b=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,M,b),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(v){let S=r[v.id],M=v.uniforms,b=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let w=0,_=M.length;w<_;w++){let y=M[w];if(Array.isArray(y))for(let A=0,E=y.length;A<E;A++)u(y[A],w,A,b);else u(y,w,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,S,M,b){if(h(v,S,M,b)===!0){let w=v.__offset,_=v.value;if(Array.isArray(_)){let y=0;for(let A=0;A<_.length;A++){let E=_[A],I=x(E,!0);f(E,v.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,v.__data)}}function f(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function h(v,S,M,b){let w=v.value,_=S+"_"+M;if(Array.isArray(w)){b[_]===void 0&&(b[_]=[]);let y=b[_],A=!1;for(let E=0;E<w.length;E++)d(w[E],y,E)===!0&&(A=!0);return A}return d(w,b,_)}function d(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{let b=S[M];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function g(v){let S=v.uniforms,M=0,b=16;for(let _=0,y=S.length;_<y;_++){let A=Array.isArray(S[_])?S[_]:[S[_]];for(let E=0,I=A.length;E<I;E++){let D=A[E],C=Array.isArray(D.value)?D.value:[D.value],N=Array.isArray(S[_])||Array.isArray(D.value),H=M;for(let z=0,Z=C.length;z<Z;z++){let X=C[z],ae=x(X,N),oe=M%b,fe=oe%ae.boundary,Se=oe+fe;M+=fe,Se!==0&&b-Se<ae.storage&&(M+=b-Se),z===0&&(H=M),M+=ae.storage}let Y=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new Y((M-H)/Float32Array.BYTES_PER_ELEMENT),D.__offset=H}}let w=M%b;return w>0&&(M+=b-w),v.__size=M,v.__cache={},this}function x(v,S){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):et("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){let S=v.target;S.removeEventListener("dispose",p),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function m(){for(let v in r)n.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:m}}var m2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ir=null;function g2(){return ir===null&&(ir=new li(m2,16,16,hi,hn),ir.name="DFG_LUT",ir.minFilter=qt,ir.magFilter=qt,ir.wrapS=Hn,ir.wrapT=Hn,ir.generateMipmaps=!1,ir.needsUpdate=!0),ir}var kh=class{constructor(e={}){let{canvas:t=Xx(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=cn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let x=d,p=new Set([ih,nh,th]),m=new Set([cn,Qn,Yo,Ls,Ju,Qu]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,w=null,_=[],y=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=er,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,D=null,C=null,N=null,H=null;this._outputColorSpace=Gn;let Y=0,z=0,Z=null,X=-1,ae=null,oe=new Ne,fe=new Ne,Se=null,V=new yt(0),te=0,Q=t.width,le=t.height,ee=1,he=null,Ue=null,de=new Ne(0,0,Q,le),He=new Ne(0,0,Q,le),Ke=!1,De=new Yr,Ve=new Au,Ye=!1,me=!1,be=new Rt,Be=new q,je=new Ne,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function nt(){return Z===null?ee:1}let U=i;function ot(R,G){return t.getContext(R,G)}let it,lt,ye,Pt,Xe,pe,P,T,W,ce,ie,_e,Me,se,re,we,ze,F,J,O,ge,Ae,Pe;try{let R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",L,!1),t.addEventListener("webglcontextcreationerror",k,!1),U===null){let G="webgl2";if(U=ot(G,R),U===null)throw ot(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(R){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",L,!1),t.removeEventListener("webglcontextcreationerror",k,!1),Qe("WebGLRenderer: "+R.message),R}function $e(){it=new EA(U),it.init(),ge=new c2(U,it),lt=new gA(U,it,e,ge),ye=new a2(U,it),lt.reversedDepthBuffer&&h&&ye.buffers.depth.setReversed(!0),C=U.createFramebuffer(),N=U.createFramebuffer(),H=U.createFramebuffer(),Pt=new PA(U),Xe=new YE,pe=new l2(U,it,ye,Xe,lt,ge,Pt),P=new AA(E),T=new Rb(U),Ae=new pA(U,T),W=new CA(U,T,Pt,Ae),ce=new DA(U,W,T,Ae,Pt),F=new IA(U,lt,pe),re=new xA(Xe),ie=new XE(E,P,it,lt,Ae,re),_e=new d2(E,Xe),Me=new ZE,se=new t2(it),ze=new dA(E,P,ye,ce,g,l),we=new o2(E,ce,lt),Pe=new p2(U,Pt,lt,ye),J=new mA(U,it,Pt),O=new RA(U,it,Pt),Pt.programs=ie.programs,E.capabilities=lt,E.extensions=it,E.properties=Xe,E.renderLists=Me,E.shadowMap=we,E.state=ye,E.info=Pt}x!==cn&&(A=new NA(x,t.width,t.height,a,r,s));let xe=new nm(E,U);this.xr=xe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let R=it.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=it.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(R){R===void 0||R===ee||(ee=R,this.setSize(Q,le,!1))},this.getSize=function(R){return R.set(Q,le)},this.setSize=function(R,G,ne=!0){if(xe.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=R,le=G,t.width=Math.floor(R*ee),t.height=Math.floor(G*ee),ne===!0&&(t.style.width=R+"px",t.style.height=G+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(Q*ee,le*ee).floor()},this.setDrawingBufferSize=function(R,G,ne){Q=R,le=G,ee=ne,t.width=Math.floor(R*ne),t.height=Math.floor(G*ne),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,R,G)},this.setEffects=function(R){if(x===cn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let G=0;G<R.length;G++)if(R[G].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(oe)},this.getViewport=function(R){return R.copy(de)},this.setViewport=function(R,G,ne,$){R.isVector4?de.set(R.x,R.y,R.z,R.w):de.set(R,G,ne,$),ye.viewport(oe.copy(de).multiplyScalar(nt()).round())},this.getScissor=function(R){return R.copy(He)},this.setScissor=function(R,G,ne,$){R.isVector4?He.set(R.x,R.y,R.z,R.w):He.set(R,G,ne,$),ye.scissor(fe.copy(He).multiplyScalar(nt()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(R){ye.setScissorTest(Ke=R)},this.setOpaqueSort=function(R){he=R},this.setTransparentSort=function(R){Ue=R},this.getClearColor=function(R){return R.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,ne=!0){let $=0;if(R){let K=!1;if(Z!==null){let Ce=Z.texture.format;K=p.has(Ce)}if(K){let Ce=Z.texture.type,ke=m.has(Ce),Re=ze.getClearColor(),Le=ze.getClearAlpha(),Ze=Re.r,tt=Re.g,xt=Re.b;ke?(v[0]=Ze,v[1]=tt,v[2]=xt,v[3]=Le,U.clearBufferuiv(U.COLOR,0,v)):(S[0]=Ze,S[1]=tt,S[2]=xt,S[3]=Le,U.clearBufferiv(U.COLOR,0,S))}else $|=U.COLOR_BUFFER_BIT}G&&($|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),D=R},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",L,!1),t.removeEventListener("webglcontextcreationerror",k,!1),A!==null&&A.dispose(),ze.dispose(),Me.dispose(),se.dispose(),pe.dispose(),Xe.dispose(),P.dispose(),ce.dispose(),W.dispose(),Ae.dispose(),Pe.dispose(),ie.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Lt),xe.removeEventListener("sessionend",Vt),xn.stop()};function at(R){R.preventDefault(),Np("WebGLRenderer: Context Lost."),I=!0}function L(){Np("WebGLRenderer: Context Restored."),I=!1;let R=Pt.autoReset,G=we.enabled,ne=we.autoUpdate,$=we.needsUpdate,K=we.type;$e(),Pt.autoReset=R,we.enabled=G,we.autoUpdate=ne,we.needsUpdate=$,we.type=K}function k(R){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ue(R){let G=R.target;G.removeEventListener("dispose",ue),ve(G)}function ve(R){Ee(R),Xe.remove(R)}function Ee(R){let G=Xe.get(R).programs;G!==void 0&&(G.forEach(function(ne){ie.releaseProgram(ne)}),(R.isShaderMaterial||R.isNodeMaterial)&&ie.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,ne,$,K,Ce){G===null&&(G=Oe);let ke=K.isMesh&&K.matrixWorld.determinantAffine()<0,Re=pS(R,G,ne,$,K);ye.setMaterial($,ke);let Le=ne.index,Ze=1;if($.wireframe===!0){if(Le=W.getWireframeAttribute(ne),Le===void 0)return;Ze=2}let tt=ne.drawRange,xt=ne.attributes.position,qe=tt.start*Ze,dt=(tt.start+tt.count)*Ze;Ce!==null&&(qe=Math.max(qe,Ce.start*Ze),dt=Math.min(dt,(Ce.start+Ce.count)*Ze)),Le!==null?(qe=Math.max(qe,0),dt=Math.min(dt,Le.count)):xt!=null&&(qe=Math.max(qe,0),dt=Math.min(dt,xt.count));let Qt=dt-qe;if(Qt<0||Qt===1/0)return;Ae.setup(K,$,Re,ne,Le);let kt,Ot=J;if(Le!==null&&(kt=T.get(Le),Ot=O,Ot.setIndex(kt)),K.isMesh)$.wireframe===!0?(ye.setLineWidth($.wireframeLinewidth*nt()),Ot.setMode(U.LINES)):Ot.setMode(U.TRIANGLES);else if(K.isLine){let Dn=$.linewidth;Dn===void 0&&(Dn=1),ye.setLineWidth(Dn*nt()),K.isLineSegments?Ot.setMode(U.LINES):K.isLineLoop?Ot.setMode(U.LINE_LOOP):Ot.setMode(U.LINE_STRIP)}else K.isPoints?Ot.setMode(U.POINTS):K.isSprite&&Ot.setMode(U.TRIANGLES);if(K.isBatchedMesh)if(it.get("WEBGL_multi_draw"))Ot.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Dn=K._multiDrawStarts,Ge=K._multiDrawCounts,kn=K._multiDrawCount,Ct=Le?T.get(Le).bytesPerElement:1,ys=Xe.get($).currentProgram.getUniforms();for(let Ln=0;Ln<kn;Ln++)ys.setValue(U,"_gl_DrawID",Ln),Ot.render(Dn[Ln]/Ct,Ge[Ln])}else if(K.isInstancedMesh)Ot.renderInstances(qe,Qt,K.count);else if(ne.isInstancedBufferGeometry){let Dn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ge=Math.min(ne.instanceCount,Dn);Ot.renderInstances(qe,Qt,Ge)}else Ot.render(qe,Qt)};function bt(R,G,ne,$){D!==null&&R.isNodeMaterial&&D.setObject($,R),Ye===!0&&re.setState(R,ne,!1),R.transparent===!0&&R.side===Ti&&R.forceSinglePass===!1?(R.side=Xn,R.needsUpdate=!0,ft(R,G,$),R.side=Qi,R.needsUpdate=!0,ft(R,G,$),R.side=Ti):ft(R,G,$)}this.compile=function(R,G,ne=null){ne===null&&(ne=R),D!==null&&D.renderStart(R,G,ne),w=se.get(ne),w.init(G),y.push(w),ne.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),R!==ne&&R.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),me=this.localClippingEnabled,Ye=re.init(this.clippingPlanes,me),Ye===!0&&re.setGlobalState(this.clippingPlanes,G),D!==null&&we.render(w.state.shadowsArray,ne,G);let $=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ce=K.material;if(Ce)if(Array.isArray(Ce))for(let ke=0;ke<Ce.length;ke++){let Re=Ce[ke];bt(Re,ne,G,K),$.add(Re)}else bt(Ce,ne,G,K),$.add(Ce)}),w=y.pop(),D!==null&&D.renderEnd(),$},this.compileAsync=function(R,G,ne=null){let $=this.compile(R,G,ne);return new Promise(K=>{function Ce(){if($.forEach(function(ke){let Le=Xe.get(ke).currentProgram;(Le===void 0||Le.isReady())&&$.delete(ke)}),$.size===0){K(R);return}setTimeout(Ce,10)}it.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let ct=null;function gn(R){ct&&ct(R)}function Lt(){xn.stop()}function Vt(){xn.start()}let xn=new w_;xn.setAnimationLoop(gn),typeof self<"u"&&xn.setContext(self),this.setAnimationLoop=function(R){ct=R,xe.setAnimationLoop(R),R===null?xn.stop():xn.start()},xe.addEventListener("sessionstart",Lt),xe.addEventListener("sessionend",Vt),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(R,G);let ne=xe.enabled===!0&&xe.isPresenting===!0,$=A!==null&&(Z===null||ne)&&A.begin(E,Z);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(G),G=xe.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,G,Z),w=se.get(R,y.length),w.init(G),w.state.textureUnits=pe.getTextureUnits(),y.push(w),be.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Ve.setFromArrayCamera(G):De.setFromProjectionMatrix(be,bi,G.reversedDepth),me=this.localClippingEnabled,Ye=re.init(this.clippingPlanes,me),b=Me.get(R,_.length),b.init(),_.push(b),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let ke=E.xr.getDepthSensingMesh();ke!==null&&Jn(ke,G,-1/0,E.sortObjects)}Jn(R,G,0,E.sortObjects),b.finish(),D!==null&&D.updateLights(w.state.lightsArray),E.sortObjects===!0&&b.sort(he,Ue),gt=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,gt&&ze.addToRenderList(b,R),this.info.autoReset===!0&&this.info.reset(),Ye===!0&&re.beginShadows();let K=w.state.shadowsArray;if(we.render(K,R,G),Ye===!0&&re.endShadows(),($&&A.hasRenderPass())===!1){let ke=b.opaque,Re=b.transmissive;if(w.setupLights(),G.isArrayCamera){let Le=G.cameras;if(Re.length>0)for(let Ze=0,tt=Le.length;Ze<tt;Ze++){let xt=Le[Ze];j(ke,Re,R,xt)}gt&&ze.render(R);for(let Ze=0,tt=Le.length;Ze<tt;Ze++){let xt=Le[Ze];Ii(b,R,xt,xt.viewport)}}else Re.length>0&&j(ke,Re,R,G),gt&&ze.render(R),Ii(b,R,G)}Z!==null&&z===0&&(pe.updateMultisampleRenderTarget(Z),pe.updateRenderTargetMipmap(Z)),$&&A.end(E),R.isScene===!0&&R.onAfterRender(E,R,G),Ae.resetDefaultState(),X=-1,ae=null,y.pop(),y.length>0?(w=y[y.length-1],pe.setTextureUnits(w.state.textureUnits),Ye===!0&&re.setGlobalState(E.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,D!==null&&D.renderEnd()};function Jn(R,G,ne,$){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)ne=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){let ke=G.isArrayCamera?Ve:De;if(!R.frustumCulled||R.intersectsFrustum(ke)){$&&je.setFromMatrixPosition(R.matrixWorld).applyMatrix4(be);let Re=ce.update(R),Le=R.material;Le.visible&&b.push(R,Re,Le,ne,je.z,null,G)}}else if(R.isMesh||R.isLine||R.isPoints){let ke=G.isArrayCamera?Ve:De;if(!R.frustumCulled||R.intersectsFrustum(ke)){let Re=ce.update(R),Le=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),je.copy(R.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),je.copy(Re.boundingSphere.center)),je.applyMatrix4(R.matrixWorld).applyMatrix4(be)),Array.isArray(Le)){let Ze=Re.groups;for(let tt=0,xt=Ze.length;tt<xt;tt++){let qe=Ze[tt],dt=Le[qe.materialIndex];dt&&dt.visible&&b.push(R,Re,dt,ne,je.z,qe,G)}}else Le.visible&&b.push(R,Re,Le,ne,je.z,null,G)}}}let Ce=R.children;for(let ke=0,Re=Ce.length;ke<Re;ke++)Jn(Ce[ke],G,ne,$)}function Ii(R,G,ne,$){let{opaque:K,transmissive:Ce,transparent:ke}=R;w.setupLightsView(ne),Ye===!0&&re.setGlobalState(E.clippingPlanes,ne),$&&ye.viewport(oe.copy($)),K.length>0&&Je(K,G,ne),Ce.length>0&&Je(Ce,G,ne),ke.length>0&&Je(ke,G,ne),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function j(R,G,ne,$){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[$.id]===void 0){let qe=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[$.id]=new jt(1,1,{generateMipmaps:!0,type:qe?hn:cn,minFilter:tr,samples:Math.max(4,lt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let Ce=w.state.transmissionRenderTarget[$.id],ke=$.viewport||oe;Ce.setSize(ke.z*E.transmissionResolutionScale,ke.w*E.transmissionResolutionScale);let Re=E.getRenderTarget(),Le=E.getActiveCubeFace(),Ze=E.getActiveMipmapLevel();E.setRenderTarget(Ce),E.getClearColor(V),te=E.getClearAlpha(),te<1&&E.setClearColor(16777215,.5),E.clear(),gt&&ze.render(ne);let tt=E.toneMapping;E.toneMapping=er;let xt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),w.setupLightsView($),Ye===!0&&re.setGlobalState(E.clippingPlanes,$),Je(R,ne,$),pe.updateMultisampleRenderTarget(Ce),pe.updateRenderTargetMipmap(Ce),it.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let dt=0,Qt=G.length;dt<Qt;dt++){let kt=G[dt],{object:Ot,geometry:Dn,material:Ge,group:kn}=kt;if(Ge.side===Ti&&Ot.layers.test($.layers)){let Ct=Ge.side;Ge.side=Xn,Ge.needsUpdate=!0,ut(Ot,ne,$,Dn,Ge,kn),Ge.side=Ct,Ge.needsUpdate=!0,qe=!0}}qe===!0&&(pe.updateMultisampleRenderTarget(Ce),pe.updateRenderTargetMipmap(Ce))}E.setRenderTarget(Re,Le,Ze),E.setClearColor(V,te),xt!==void 0&&($.viewport=xt),E.toneMapping=tt}function Je(R,G,ne){let $=G.isScene===!0?G.overrideMaterial:null;for(let K=0,Ce=R.length;K<Ce;K++){let ke=R[K],{object:Re,geometry:Le,group:Ze}=ke,tt=ke.material;tt.allowOverride===!0&&$!==null&&(tt=$),Re.layers.test(ne.layers)&&ut(Re,G,ne,Le,tt,Ze)}}function ut(R,G,ne,$,K,Ce){D!==null&&K.isNodeMaterial&&D.setObject(R,K),R.onBeforeRender(E,G,ne,$,K,Ce),R.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(E,G,ne,$,R,Ce),K.transparent===!0&&K.side===Ti&&K.forceSinglePass===!1?(K.side=Xn,K.needsUpdate=!0,E.renderBufferDirect(ne,G,$,K,R,Ce),K.side=Qi,K.needsUpdate=!0,E.renderBufferDirect(ne,G,$,K,R,Ce),K.side=Ti):E.renderBufferDirect(ne,G,$,K,R,Ce),R.onAfterRender(E,G,ne,$,K,Ce)}function mt(R){let G=0;for(let ne of R)ne.texture!==null&&G++;return G}function ft(R,G,ne){G.isScene!==!0&&(G=Oe);let $=Xe.get(R),K=w.state.lights,Ce=w.state.shadowsArray,ke=K.state.version,Re=ie.getParameters(R,K.state,Ce,G,ne,w.state.lightProbeGridArray),Le=ie.getProgramCacheKey(Re),Ze=$.programs;$.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?G.environment:null,$.fog=G.fog;let tt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;$.envMap=P.get(R.envMap||$.environment,tt),$.envMapRotation=$.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Ze===void 0&&(R.addEventListener("dispose",ue),Ze=new Map,$.programs=Ze,$.programVariants=new Map);let xt=Ze.get(Le);if(xt!==void 0){if($.currentProgram===xt&&$.lightsStateVersion===ke)return xo(R,Re),xt}else Re.uniforms=ie.getUniforms(R),D!==null&&R.isNodeMaterial&&D.build(R,ne,Re),R.onBeforeCompile(Re,E),xt=ie.acquireProgram(Re,Le),Ze.set(Le,xt),$.uniforms=Re.uniforms;let qe=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(qe.clippingPlanes=re.uniform),xo(R,Re),$.needsLights=gS(R),$.lightsStateVersion=ke,$.needsLights&&(qe.ambientLightColor.value=K.state.ambient,qe.sunLights.value=K.state.sun,qe.sunLightShadows.value=K.state.sunShadow,qe.directionalLights.value=K.state.directional,qe.directionalLightShadows.value=K.state.directionalShadow,qe.spotLights.value=K.state.spot,qe.spotLightShadows.value=K.state.spotShadow,qe.rectAreaLights.value=K.state.rectArea,qe.ltc_1.value=K.state.rectAreaLTC1,qe.ltc_2.value=K.state.rectAreaLTC2,qe.pointLights.value=K.state.point,qe.pointLightShadows.value=K.state.pointShadow,qe.hemisphereLights.value=K.state.hemi,qe.sunShadowMatrix.value=K.state.sunShadowMatrix,qe.sunShadowCascade.value=K.state.sunShadowCascade,qe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,qe.spotLightMatrix.value=K.state.spotLightMatrix,qe.spotLightMap.value=K.state.spotLightMap,qe.pointShadowMatrix.value=K.state.pointShadowMatrix),$.numLightProbeGrids=mt(w.state.lightProbeGridArray),$.currentProgram=xt,$.uniformsList=null,xt}function _n(R,G,ne,$,K){let Ce=Xe.get(R),ke=Ce.currentProgram.id+","+$+","+K,Re=Ce.programVariants.get(ke);return Re===void 0?(Re=ft(R,G,ne),Ce.programVariants.set(ke,Re)):(Ce.currentProgram=Re,Ce.uniformsList=null,Ce.outputColorSpace=$,Ce.toneMapping=K),Re}function In(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=Zo.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function xo(R,G){let ne=Xe.get(R);ne.outputColorSpace=G.outputColorSpace,ne.batching=G.batching,ne.batchingColor=G.batchingColor,ne.instancing=G.instancing,ne.instancingColor=G.instancingColor,ne.instancingMorph=G.instancingMorph,ne.skinning=G.skinning,ne.morphTargets=G.morphTargets,ne.morphNormals=G.morphNormals,ne.morphColors=G.morphColors,ne.morphTargetsCount=G.morphTargetsCount,ne.numClippingPlanes=G.numClippingPlanes,ne.numIntersection=G.numClipIntersection,ne.vertexAlphas=G.vertexAlphas,ne.vertexTangents=G.vertexTangents,ne.toneMapping=G.toneMapping}function pS(R,G,ne,$,K){G.isScene!==!0&&(G=Oe),pe.resetTextureUnits();let Ce=G.fog,ke=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?G.environment:null,Re=Z===null?E.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:_t.workingColorSpace,Le=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ze=P.get($.envMap||ke,Le),tt=$.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,xt=!!ne.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),qe=!!ne.morphAttributes.position,dt=!!ne.morphAttributes.normal,Qt=!!ne.morphAttributes.color,kt=er;$.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(kt=E.toneMapping);let Ot=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Dn=Ot!==void 0?Ot.length:0,Ge=Xe.get($),kn=w.state.lights;if(Ye===!0&&(me===!0||R!==ae)){let Ht=R===ae&&$.id===X;re.setState($,R,Ht)}let Ct=!1,ys=!1;$.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==kn.state.version||K.isBatchedMesh&&Ge.batching===!1||!K.isBatchedMesh&&Ge.batching===!0||K.isBatchedMesh&&Ge.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ge.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ge.instancing===!1||!K.isInstancedMesh&&Ge.instancing===!0||K.isSkinnedMesh&&Ge.skinning===!1||!K.isSkinnedMesh&&Ge.skinning===!0||K.isInstancedMesh&&Ge.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ge.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ge.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ge.instancingMorph===!1&&K.morphTexture!==null||Ge.envMap!==Ze||$.fog===!0&&Ge.fog!==Ce||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==re.numPlanes||Ge.numIntersection!==re.numIntersection)||Ge.vertexAlphas!==tt||Ge.vertexTangents!==xt||Ge.morphTargets!==qe||Ge.morphNormals!==dt||Ge.morphColors!==Qt||Ge.morphTargetsCount!==Dn||Ge.numLightProbeGrids!==mt(w.state.lightProbeGridArray)?Ct=!0:(Ge.outputColorSpace!==Re||Ge.toneMapping!==kt)&&(ys=!0):(Ct=!0,Ge.__version=$.version);let Ln=Ge.currentProgram;(Ct===!0||ys===!0)&&(Ln=ys===!0?_n($,G,K,Re,kt):ft($,G,K),D&&$.isNodeMaterial&&D.onUpdateProgram($,Ln,Ge));let Lc=!1,zr=!1,Ms=!1,Tt=Ln.getUniforms(),vn=Ge.uniforms;if(ye.useProgram(Ln.program)&&(Lc=!0,zr=!0,Ms=!0),$.id!==X&&(X=$.id,zr=!0),Lc||ae!==R){ye.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Tt.setValue(U,"projectionMatrix",R.projectionMatrix),Tt.setValue(U,"viewMatrix",R.matrixWorldInverse);let un=Tt.map.cameraPosition;un!==void 0&&un.setValue(U,Be.setFromMatrixPosition(R.matrixWorld)),lt.logarithmicDepthBuffer&&Tt.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Tt.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),ae!==R&&(ae=R,zr=!0,Ms=!0)}if(Ge.needsLights&&(kn.state.sunShadowMap.length>0&&Tt.setValue(U,"sunShadowMap",kn.state.sunShadowMap,pe),kn.state.directionalShadowMap.length>0&&Tt.setValue(U,"directionalShadowMap",kn.state.directionalShadowMap,pe),kn.state.spotShadowMap.length>0&&Tt.setValue(U,"spotShadowMap",kn.state.spotShadowMap,pe),kn.state.pointShadowMap.length>0&&Tt.setValue(U,"pointShadowMap",kn.state.pointShadowMap,pe)),K.isSkinnedMesh){Tt.setOptional(U,K,"bindMatrix"),Tt.setOptional(U,K,"bindMatrixInverse");let Ht=K.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),Tt.setValue(U,"boneTexture",Ht.boneTexture,pe))}K.isBatchedMesh&&(Tt.setOptional(U,K,"batchingTexture"),Tt.setValue(U,"batchingTexture",K._matricesTexture,pe),Tt.setOptional(U,K,"batchingIdTexture"),Tt.setValue(U,"batchingIdTexture",K._indirectTexture,pe),Tt.setOptional(U,K,"batchingColorTexture"),K._colorsTexture!==null&&Tt.setValue(U,"batchingColorTexture",K._colorsTexture,pe));let Di=ne.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&F.update(K,ne,Ln),(zr||Ge.receiveShadow!==K.receiveShadow)&&(Ge.receiveShadow=K.receiveShadow,Tt.setValue(U,"receiveShadow",K.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&G.environment!==null&&(vn.envMapIntensity.value=G.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=g2()),zr){if(Tt.setValue(U,"toneMappingExposure",E.toneMappingExposure),Ge.needsLights&&mS(vn,Ms),Ce&&$.fog===!0&&_e.refreshFogUniforms(vn,Ce),_e.refreshMaterialUniforms(vn,$,ee,le,w.state.transmissionRenderTarget[R.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let Ht=M,un=0;for(let qi of w.state.lightProbeGridArray)qi.texture!==null&&(Ht.textures[un]=qi.texture,Ht.min[un]=qi.boundingBox.min,Ht.max[un]=qi.boundingBox.max,Ht.resolution[un]=qi.resolution,Ht.intensity[un]=qi.intensity,un++);for(let qi in Ht)Ht[qi].length=un;vn.probesSH.value=Ht.textures,vn.probesMin.value=Ht.min,vn.probesMax.value=Ht.max,vn.probesResolution.value=Ht.resolution,vn.probesIntensity.value=Ht.intensity}Zo.upload(U,In(Ge),vn,pe)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Zo.upload(U,In(Ge),vn,pe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Tt.setValue(U,"center",K.center),Tt.setValue(U,"modelViewMatrix",K.modelViewMatrix),Tt.setValue(U,"normalMatrix",K.normalMatrix),Tt.setValue(U,"modelMatrix",K.matrixWorld),$.uniformsGroups!==void 0){let Ht=$.uniformsGroups;for(let un=0,qi=Ht.length;un<qi;un++){let Ng=Ht[un];Pe.update(Ng,Ln),Pe.bind(Ng,Ln)}}return Ln}function mS(R,G){R.ambientLightColor.needsUpdate=G,R.sunLights.needsUpdate=G,R.sunLightShadows.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function gS(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(R,G,ne){let $=Xe.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Xe.get(R.texture).__webglTexture=G,Xe.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:ne,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){let ne=Xe.get(R);ne.__webglFramebuffer=G,ne.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,ne=0){Z=R,Y=G,z=ne;let $=null,K=!1,Ce=!1;if(R){let Re=Xe.get(R);if(Re.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(U.FRAMEBUFFER,Re.__webglFramebuffer),oe.copy(R.viewport),fe.copy(R.scissor),Se=R.scissorTest,ye.viewport(oe),ye.scissor(fe),ye.setScissorTest(Se),X=-1;return}else if(Re.__webglFramebuffer===void 0)pe.setupRenderTarget(R);else if(Re.__hasExternalTextures)pe.rebindTextures(R,Xe.get(R.texture).__webglTexture,Xe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let tt=R.depthTexture;if(Re.__boundDepthTexture!==tt){if(tt!==null&&Xe.has(tt)&&(R.width!==tt.image.width||R.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(R)}}let Le=R.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Ce=!0);let Ze=Xe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ze[G])?$=Ze[G][ne]:$=Ze[G],K=!0):R.samples>0&&pe.useMultisampledRTT(R)===!1?$=Xe.get(R).__webglMultisampledFramebuffer:Array.isArray(Ze)?$=Ze[ne]:$=Ze,oe.copy(R.viewport),fe.copy(R.scissor),Se=R.scissorTest}else oe.copy(de).multiplyScalar(ee).round(),fe.copy(He).multiplyScalar(ee).round(),Se=Ke;if(ne!==0&&($=C),ye.bindFramebuffer(U.FRAMEBUFFER,$)&&ye.drawBuffers(R,$),ye.viewport(oe),ye.scissor(fe),ye.setScissorTest(Se),K){let Re=Xe.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+G,Re.__webglTexture,ne)}else if(Ce){let Re=G;for(let Le=0;Le<R.textures.length;Le++){let Ze=Xe.get(R.textures[Le]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Le,Ze.__webglTexture,ne,Re)}}else if(R!==null&&ne!==0){let Re=Xe.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Re.__webglTexture,ne)}X=-1};function Lg(R){let G=Xe.get(R);return(G.__readFormat!==R.format||G.__readType!==R.type)&&(G.__readFormat=R.format,G.__readType=R.type,G.__formatReadable=lt.textureFormatReadable(R.format),G.__typeReadable=lt.textureTypeReadable(R.type)),G}this.readRenderTargetPixels=function(R,G,ne,$,K,Ce,ke,Re=0){if(!(R&&R.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Xe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ke!==void 0&&(Le=Le[ke]),Array.isArray(Le)&&(Le=Le[0]),Le){let Ze=ye.getBoundFramebuffer(U.READ_FRAMEBUFFER);ye.bindFramebuffer(U.READ_FRAMEBUFFER,Le);try{let tt=R.textures[Re],xt=tt.format,qe=tt.type;R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Re);let dt=Lg(tt);if(dt.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-$&&ne>=0&&ne<=R.height-K&&U.readPixels(G,ne,$,K,ge.convert(xt),ge.convert(qe),Ce)}finally{ye.bindFramebuffer(U.READ_FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(R,G,ne,$,K,Ce,ke,Re=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Xe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ke!==void 0&&(Le=Le[ke]),Array.isArray(Le)&&(Le=Le[0]),Le)if(G>=0&&G<=R.width-$&&ne>=0&&ne<=R.height-K){let Ze=ye.getBoundFramebuffer(U.READ_FRAMEBUFFER);ye.bindFramebuffer(U.READ_FRAMEBUFFER,Le);let tt=R.textures[Re],xt=tt.format,qe=tt.type;R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Re);let dt=Lg(tt);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Qt),U.bufferData(U.PIXEL_PACK_BUFFER,Ce.byteLength,U.STREAM_READ),U.readPixels(G,ne,$,K,ge.convert(xt),ge.convert(qe),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ye.bindFramebuffer(U.READ_FRAMEBUFFER,Ze);let kt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await jx(U,kt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Qt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ce),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Qt),U.deleteSync(kt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,ne=0){let $=Math.pow(2,-ne),K=Math.floor(R.image.width*$),Ce=Math.floor(R.image.height*$),ke=G!==null?G.x:0,Re=G!==null?G.y:0;pe.setTexture2D(R,0),ye.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,ne,0,0,ke,Re,K,Ce),ye.unbindTexture()},this.copyTextureToTexture=function(R,G,ne=null,$=null,K=0,Ce=0){let ke,Re,Le,Ze,tt,xt,qe,dt,Qt,kt=R.isCompressedTexture?R.mipmaps[Ce]:R.image;if(ne!==null)ke=ne.max.x-ne.min.x,Re=ne.max.y-ne.min.y,Le=ne.isBox3?ne.max.z-ne.min.z:1,Ze=ne.min.x,tt=ne.min.y,xt=ne.isBox3?ne.min.z:0;else{let Tt=Math.pow(2,-K);ke=Math.floor(R.width*Tt),Re=Math.floor(R.height*Tt),R.isDataArrayTexture?Le=kt.depth:R.isData3DTexture?Le=Math.floor(kt.depth*Tt):Le=1,Ze=0,tt=0,xt=0}$!==null?(qe=$.x,dt=$.y,Qt=$.z):(qe=0,dt=0,Qt=0);let Ot=ge.convert(G.format),Dn=ge.convert(G.type),Ge;G.isData3DTexture?(pe.setTexture3D(G,0),Ge=U.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(pe.setTexture2DArray(G,0),Ge=U.TEXTURE_2D_ARRAY):(pe.setTexture2D(G,0),Ge=U.TEXTURE_2D),ye.activeTexture(U.TEXTURE0),ye.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,G.flipY),ye.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ye.pixelStorei(U.UNPACK_ALIGNMENT,G.unpackAlignment);let kn=ye.getParameter(U.UNPACK_ROW_LENGTH),Ct=ye.getParameter(U.UNPACK_IMAGE_HEIGHT),ys=ye.getParameter(U.UNPACK_SKIP_PIXELS),Ln=ye.getParameter(U.UNPACK_SKIP_ROWS),Lc=ye.getParameter(U.UNPACK_SKIP_IMAGES);ye.pixelStorei(U.UNPACK_ROW_LENGTH,kt.width),ye.pixelStorei(U.UNPACK_IMAGE_HEIGHT,kt.height),ye.pixelStorei(U.UNPACK_SKIP_PIXELS,Ze),ye.pixelStorei(U.UNPACK_SKIP_ROWS,tt),ye.pixelStorei(U.UNPACK_SKIP_IMAGES,xt);let zr=R.isDataArrayTexture||R.isData3DTexture,Ms=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){let Tt=Xe.get(R),vn=Xe.get(G),Di=Xe.get(Tt.__renderTarget),Ht=Xe.get(vn.__renderTarget);ye.bindFramebuffer(U.READ_FRAMEBUFFER,Di.__webglFramebuffer),ye.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let un=0;un<Le;un++)zr&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.get(R).__webglTexture,K,xt+un),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.get(G).__webglTexture,Ce,Qt+un)),U.blitFramebuffer(Ze,tt,Ze+ke,tt+Re,qe,dt,qe+ke,dt+Re,U.DEPTH_BUFFER_BIT,U.NEAREST);ye.bindFramebuffer(U.READ_FRAMEBUFFER,null),ye.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||Xe.has(R)){let Tt=Xe.get(R),vn=Xe.get(G);ye.bindFramebuffer(U.READ_FRAMEBUFFER,N),ye.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let Di=0;Di<Le;Di++)zr?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Tt.__webglTexture,K,xt+Di):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Tt.__webglTexture,K),Ms?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,vn.__webglTexture,Ce,Qt+Di):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,vn.__webglTexture,Ce),K!==0?U.blitFramebuffer(Ze,tt,Ze+ke,tt+Re,qe,dt,qe+ke,dt+Re,U.COLOR_BUFFER_BIT,U.NEAREST):Ms?U.copyTexSubImage3D(Ge,Ce,qe,dt,Qt+Di,Ze,tt,ke,Re):U.copyTexSubImage2D(Ge,Ce,qe,dt,Ze,tt,ke,Re);ye.bindFramebuffer(U.READ_FRAMEBUFFER,null),ye.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ms?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(Ge,Ce,qe,dt,Qt,ke,Re,Le,Ot,Dn,kt.data):G.isCompressedArrayTexture?U.compressedTexSubImage3D(Ge,Ce,qe,dt,Qt,kt.width,kt.height,Le,Ot,kt.data):U.texSubImage3D(Ge,Ce,qe,dt,Qt,ke,Re,Le,Ot,Dn,kt):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ce,qe,dt,ke,Re,Ot,Dn,kt.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ce,qe,dt,kt.width,kt.height,Ot,kt.data):U.texSubImage2D(U.TEXTURE_2D,Ce,qe,dt,ke,Re,Ot,Dn,kt);ye.pixelStorei(U.UNPACK_ROW_LENGTH,kn),ye.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ct),ye.pixelStorei(U.UNPACK_SKIP_PIXELS,ys),ye.pixelStorei(U.UNPACK_SKIP_ROWS,Ln),ye.pixelStorei(U.UNPACK_SKIP_IMAGES,Lc),Ce===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&U.generateMipmap(Ge),ye.unbindTexture()},this.initRenderTarget=function(R){Xe.get(R).__webglFramebuffer===void 0&&pe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?pe.setTextureCube(R,0):R.isData3DTexture?pe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?pe.setTexture2DArray(R,0):pe.setTexture2D(R,0),ye.unbindTexture()},this.resetState=function(){Y=0,z=0,Z=null,ye.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};var Bt=!0;st.shadowmap_pars_fragment=`
float sombraAMano(sampler2D m, vec2 t, vec2 uv, float z){
  vec2 p = uv * t, b = floor(p), f = p - b; ivec2 tope = ivec2(t) - 1; float s = 0.0;
  vec3 wx = vec3(0.5 * (1.0 - f.x) * (1.0 - f.x), 0.75 - (f.x - 0.5) * (f.x - 0.5), 0.5 * f.x * f.x), wy = vec3(0.5 * (1.0 - f.y) * (1.0 - f.y), 0.75 - (f.y - 0.5) * (f.y - 0.5), 0.5 * f.y * f.y);
  for (int j = 0; j < 3; j++) for (int i = 0; i < 3; i++) s += wx[i] * wy[j] * step(z, texelFetch(m, clamp(ivec2(b) + ivec2(i, j) - 1, ivec2(0), tope), 0).r);
  return s;
}
`+st.shadowmap_pars_fragment.replace(/float depth = textureLod\( shadowMap, shadowCoord\.xy, 0\.0 \)\.r;[\s\S]*?#endif/,"shadow = sombraAMano( shadowMap, shadowMapSize, shadowCoord.xy, shadowCoord.z );");Bt&&(st.shadowmap_pars_fragment=st.shadowmap_pars_fragment.replace(/shadow = \(\s*texture\( shadowMap[\s\S]*?\) \* 0\.2;/,"shadow = 0.0; for (int i = 0; i < 12; i++) shadow += texture(shadowMap, vec3(shadowCoord.xy + vogelDiskSample(i, 12, phi) * radius, shadowCoord.z)); shadow /= 12.0;"));var x2=n=>{let e=new yt(n);return new q(e.r,e.g,e.b)},Jo=new li(new Uint8Array([255,255,255,255]),1,1);Jo.needsUpdate=!0;var We={uTiempo:{value:0},uBlanco:{value:x2("#ffffff")},uBruma:{value:new Ne(60,190,0,0)},uFoco:{value:new Ne(0,0,40,40)},uFocoF:{value:new Te(0,30)},uSol:{value:new q(-.52,.74,.43).normalize()},uSolC:{value:new q(.6,.565,.51)},uAmbA:{value:new q(.64,.695,.765)},uAmbB:{value:new q(.56,.61,.69)},uAtlas:{value:Jo},uMascara:{value:Jo},uRes:{value:new Te(1,1)},uReflejo:{value:Jo},uReflejoF:{value:0},uPuntero:{value:new Ne(0,0,0,0)},uAuto:{value:[new Ne(0,999,1,0),new Ne(0,999,1,0),new Ne(0,999,1,0),new Ne(0,999,1,0),new Ne(0,999,1,0),new Ne(0,999,1,0)]},uOnda:{value:new Ne(0,0,0,0)},uPlano:{value:Jo},uPlanoR:{value:new Ne(-120,-420,240,520)},uLote:{value:new Ne(0,9999,1,1)},uAltura:{value:0},uLoteF:{value:0},uRed:{value:new Ne(0,0,0,0)},uMar:{value:.34},uReticula:{value:new Ne(0,0,24,1)},uPix:{value:1},uEspejo:{value:0},uOndas:{value:Jo},uOndasR:{value:new Ne(0,0,1,1)},uPaso:{value:1.2},uLoteG:{value:0},uSombraP:{value:new Te(55,95)},uOndasF:{value:0}},fi=(n,e=!0)=>{let t=e?Fh.clone(Ie.lights):{};return Object.assign(t,We,n),t},_2=`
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
`,di=`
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
${Bt?_2:`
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
`,Tr=`
uniform vec4 uReticula; uniform float uPix, uEspejo;
vec3 fondo(vec3 w){
  vec3 dir = normalize(w - cameraPosition);
  vec2 p = (gl_FragCoord.xy - uReticula.xy) / uReticula.z, k = floor(p + 0.5), f = (p - k) * uReticula.z;
  float gr = step(mod(k.x, 6.0) + mod(k.y, 6.0), 0.5), r = mix(1.0, 1.9, gr) * uPix;
  float a = (1.0 - smoothstep(r - 0.6, r + 0.6, length(f))) * mix(0.30, 0.60, gr) * smoothstep(0.0, 0.10, dir.y) * uReticula.w;
  return mix(uBlanco, vec3(0.05, 0.12, 0.24), a);
}
`;var ht={LISO:0,LAMINA:1,PANEL:2,PUNTOS:3,CORTINA:4,CUBIERTA:5,RIESGO:6,VENTANA:7,TRAILER:8,RACK:9,CARTON:10,CALCA:11,ASFALTO:12},B={tinta:"#12243b",tinta2:"#1d3654",noche:"#0b1726",acero:"#8294a8",aceroClaro:"#b9c4d0",blanco:"#f5f8fb",hueso:"#e6ebf1",concreto:"#cdd6e0",amarillo:"#ffc20e",ambar:"#ffb000",luz:"#fff1cf",vidrio:"#9fb6cc",goma:"#16202c",azul:"#1f6fd6",madera:"#d9b27c",naranja:"#ff8a1f"},v2=n=>{let e=parseInt(n.slice(1),16);return[e>>16&255,e>>8&255,e&255]},F_={},Qo=n=>F_[n]||(F_[n]=v2(n));function O_(n,e){if(Bt||!e||n<1.6)return[0,n];let t=[0,.3,.9].filter(a=>a<n/2),i=t[t.length-1],r=n-i,s=Math.max(1,Math.round((r-i)/e)),o=[...t];for(let a=1;a<s;a++)o.push(i+(r-i)*a/s);for(let a=t.length-1;a>=0;a--)o.push(n-t[a]);return o}var At=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.m=[],this.k=[],this.i=[],this.nv=0,this.parte=0,this.pivotes=[],this.T=[1,0,0,0,0,1,0,0,0,0,1,0],this.pila=[],this.voltea=!1}dentro({x:e=0,y:t=0,z:i=0,ry:r=0,rx:s=0,rz:o=0,sx:a=1,sy:l=1,sz:c=1},u){this.pila.push([this.T,this.voltea]);let f=this.T,h=Math.cos(r),d=Math.sin(r),g=Math.cos(s),x=Math.sin(s),p=Math.cos(o),m=Math.sin(o),v=[h*p+d*x*m,-h*m+d*x*p,d*g,g*m,g*p,-x,-d*p+h*x*m,d*m+h*x*p,h*g],S=[v[0]*a,v[1]*l,v[2]*c,e,v[3]*a,v[4]*l,v[5]*c,t,v[6]*a,v[7]*l,v[8]*c,i],M=new Array(12);for(let b=0;b<3;b++)for(let w=0;w<4;w++)M[b*4+w]=f[b*4]*S[w]+f[b*4+1]*S[4+w]+f[b*4+2]*S[8+w]+(w===3?f[b*4+3]:0);return this.T=M,a*l*c<0&&(this.voltea=!this.voltea),u(this),[this.T,this.voltea]=this.pila.pop(),this}pieza(e,t){if(this.parte=e,t){let i=this.T,[r,s,o]=t;this.pivotes[e]=[i[0]*r+i[1]*s+i[2]*o+i[3],i[4]*r+i[5]*s+i[6]*o+i[7],i[8]*r+i[9]*s+i[10]*o+i[11]]}return this}v(e,t,i,r,s,o,a,l,c){let u=this.T,f=c._c;this.p.push(u[0]*e+u[1]*t+u[2]*i+u[3],u[4]*e+u[5]*t+u[6]*i+u[7],u[8]*e+u[9]*t+u[10]*i+u[11]);let h=u[0]*r+u[1]*s+u[2]*o,d=u[4]*r+u[5]*s+u[6]*o,g=u[8]*r+u[9]*s+u[10]*o,x=Math.hypot(h,d,g)||1;return this.n.push(h/x,d/x,g/x),this.u.push(a,l),this.c.push(f[0],f[1],f[2]),this.m.push(c.p||0,Math.round((c.e||0)*255),Math.round((c.g===void 0?.25:c.g)*255),c.q||0),this.k.push(this.parte),this.nv++}tri(e,t,i){this.voltea?this.i.push(e,i,t):this.i.push(e,t,i)}cuad(e,t,i,r,s={}){s._c=Qo(s.c||B.blanco);let o=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],a=[r[0]-e[0],r[1]-e[1],r[2]-e[2]],l=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]],c=Math.hypot(...l)||1;l=l.map(v=>v/c);let u=Math.hypot(...o),f=Math.hypot(...a),h=s.cu||O_(u,s.seg),d=s.cv||O_(f,s.seg),g=s.u0||0,x=s.v0||0,p=this.nv,m=h.length;for(let v of d){let S=v/f;for(let M of h){let b=M/u,w=(1-S)*((1-b)*e[0]+b*t[0])+S*((1-b)*r[0]+b*i[0]),_=(1-S)*((1-b)*e[1]+b*t[1])+S*((1-b)*r[1]+b*i[1]),y=(1-S)*((1-b)*e[2]+b*t[2])+S*((1-b)*r[2]+b*i[2]);this.v(w,_,y,l[0],l[1],l[2],g+(s.ui||this.voltea&&s.p===ht.PUNTOS?u-M:M),x+v,s)}}for(let v=0;v<d.length-1;v++)for(let S=0;S<m-1;S++){let M=p+v*m+S,b=M+1,w=M+m,_=w+1;S+v&1?(this.tri(M,b,w),this.tri(b,_,w)):(this.tri(M,b,_),this.tri(M,_,w))}return this}calca(e,t,i,r,s,o={}){o={g:.2,...o,p:ht.CALCA},o._c=Qo(o.c||B.blanco);let a=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],l=[r[0]-e[0],r[1]-e[1],r[2]-e[2]],c=[a[1]*l[2]-a[2]*l[1],a[2]*l[0]-a[0]*l[2],a[0]*l[1]-a[1]*l[0]],[u,f]=this.voltea?[s[2],s[0]]:[s[0],s[2]],h=this.nv;return this.v(...e,...c,u,s[1],o),this.v(...t,...c,f,s[1],o),this.v(...i,...c,f,s[3],o),this.v(...r,...c,u,s[3],o),this.tri(h,h+1,h+2),this.tri(h,h+2,h+3),this}caja(e,t,i,r,s,o,a={}){r<e&&([e,r]=[r,e]),s<t&&([t,s]=[s,t]),o<i&&([i,o]=[o,i]);let l=a.caras||"xXyYzZ",c=u=>({...a,...a[u]||{}});return l.includes("Z")&&this.cuad([e,t,o],[r,t,o],[r,s,o],[e,s,o],c("Z")),l.includes("z")&&this.cuad([r,t,i],[e,t,i],[e,s,i],[r,s,i],c("z")),l.includes("X")&&this.cuad([r,t,o],[r,t,i],[r,s,i],[r,s,o],c("X")),l.includes("x")&&this.cuad([e,t,i],[e,t,o],[e,s,o],[e,s,i],c("x")),l.includes("Y")&&this.cuad([e,s,o],[r,s,o],[r,s,i],[e,s,i],c("Y")),l.includes("y")&&this.cuad([e,t,i],[r,t,i],[r,t,o],[e,t,o],c("y")),this}viga(e,t,i,r,s={}){let o=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],a=Math.hypot(...o),l=o.map(x=>x/a),c=Math.abs(l[1])>.95?[0,0,1]:[0,1,0],u=[c[1]*l[2]-c[2]*l[1],c[2]*l[0]-c[0]*l[2],c[0]*l[1]-c[1]*l[0]],f=Math.hypot(...u);u=u.map(x=>x/f),c=[l[1]*u[2]-l[2]*u[1],l[2]*u[0]-l[0]*u[2],l[0]*u[1]-l[1]*u[0]];let h=(x,p,m)=>[x[0]+u[0]*p*i/2+c[0]*m*r/2,x[1]+u[1]*p*i/2+c[1]*m*r/2,x[2]+u[2]*p*i/2+c[2]*m*r/2],d=[h(e,-1,-1),h(e,1,-1),h(e,1,1),h(e,-1,1)],g=[h(t,-1,-1),h(t,1,-1),h(t,1,1),h(t,-1,1)];return this.cuad(g[1],d[1],d[2],g[2],s),this.cuad(d[0],g[0],g[3],d[3],s),this.cuad(d[3],g[3],g[2],d[2],s),this.cuad(d[1],g[1],g[0],d[0],s),s.abierta||(this.cuad(g[0],g[1],g[2],g[3],s),this.cuad(d[1],d[0],d[3],d[2],s)),this}cil(e,t,i,r,s,o="y",a=12,l={},c=r){l._c=Qo(l.c||B.blanco);let u=(x,p,m)=>o==="y"?[e+p,t+x,i+m]:o==="x"?[e+x,t+m,i+p]:[e+m,t+p,i+x],f=(x,p)=>o==="y"?[x,0,p]:o==="x"?[0,p,x]:[p,x,0],h=l.cv||[0,s],d=this.nv,g=a+1;for(let x of h)for(let p=0;p<g;p++){let m=p/a*Math.PI*2,v=r+(c-r)*x/s,S=Math.cos(m),M=Math.sin(m);this.v(...u(x,S*v,M*v),...f(S,M),p/a*2*Math.PI*r,x,l)}for(let x=0;x<h.length-1;x++)for(let p=0;p<a;p++){let m=d+x*g+p,v=m+1,S=m+g,M=S+1;this.tri(m,S,v),this.tri(v,S,M)}if(l.tapas!==!1)for(let[x,p,m]of[[0,r,-1],[s,c,1]]){if(p<1e-4)continue;let v={...l,...l.tapa||{}};v._c=Qo(v.c||B.blanco);let S=o==="y"?[0,m,0]:o==="x"?[m,0,0]:[0,0,m],M=this.v(...u(x,0,0),...S,0,0,v),b=this.nv;for(let w=0;w<g;w++){let _=w/a*Math.PI*2;this.v(...u(x,Math.cos(_)*p,Math.sin(_)*p),...S,Math.cos(_)*p,Math.sin(_)*p,v)}for(let w=0;w<a;w++)m>0?this.tri(M,b+w+1,b+w):this.tri(M,b+w,b+w+1)}return this}perfil(e,t,i,r,s={},o=null){let l=yr.area(e.map(f=>new Te(f[0],f[1])))<0,c=(f,h)=>{let[d,g]=e[f],x=o?h*o[f]:h<0?i:r;return t==="zy"?[x,g,d]:[d,g,x]},u=yr.triangulateShape(e.map(f=>new Te(f[0],f[1])),[]);for(let f of[-1,1]){let h={...s,...s.lado||{}};if(h._c=Qo(h.c||B.blanco),h.oculto)continue;let d=t==="zy"?[f,0,0]:[0,0,f],g=this.nv;e.forEach((x,p)=>this.v(...c(p,f),...d,x[0],x[1],h));for(let[x,p,m]of u)(t==="zy"?f<0:f>0)?this.tri(g+x,g+p,g+m):this.tri(g+x,g+m,g+p)}if(s.canto!==!1){let f=e.length,h=[...Array(f).keys()];l&&h.reverse();for(let d=0;d<f;d++){let g=h[d],x=h[(d+1)%f],p={...s,...s.cantos&&s.cantos[l?x:g]||{}};p.oculto||(t==="zy"?this.cuad(c(g,-1),c(g,1),c(x,1),c(x,-1),{...p,seg:s.seg}):this.cuad(c(g,-1),c(x,-1),c(x,1),c(g,1),{...p,seg:s.seg}))}}return this}esfera(e,t,i,r,s={},o=12,a=8,l=0,c=1){s._c=Qo(s.c||B.blanco);let u=this.nv;for(let f=0;f<=a;f++)for(let h=0;h<=o;h++){let d=(l+(c-l)*f/a)*Math.PI,g=h/o*Math.PI*2,x=Math.sin(d)*Math.cos(g),p=Math.cos(d),m=Math.sin(d)*Math.sin(g);this.v(e+x*r,t+p*r,i+m*r,x,p,m,h,f,s)}for(let f=0;f<a;f++)for(let h=0;h<o;h++){let d=u+f*(o+1)+h,g=d+1,x=d+o+1,p=x+1;this.tri(d,g,x),this.tri(g,p,x)}return this}geometria(e=!1,t=null){let i=new wn,r=this.nv;i.setAttribute("position",new Gt(new Float32Array(this.p),3));let s=new Int8Array(r*4);for(let a=0;a<r;a++)for(let l=0;l<3;l++)s[a*4+l]=Math.round(this.n[a*3+l]*127);i.setAttribute("normal",new Gt(s,4,!0)),i.setAttribute("aUv",new Gt(new Float32Array(this.u),2));let o=new Uint8Array(r*4);for(let a=0;a<r;a++)o[a*4]=this.c[a*3],o[a*4+1]=this.c[a*3+1],o[a*4+2]=this.c[a*3+2],o[a*4+3]=t?t[a]:255;return i.setAttribute("aCol",new Gt(o,4,!0)),i.setAttribute("aMat",new Gt(new Uint8Array(this.m),4,!1)),e&&i.setAttribute("aPieza",new Gt(new Float32Array(this.k),1)),i.setIndex(new Gt(r>65535?new Uint32Array(this.i):new Uint16Array(this.i),1)),i.computeBoundingSphere(),i}};var Un=48,An=56,y2=13,Nl=1.25,Mn=14,rn=[12.2,46.6],Fs=[15,19.7,24.4,29.1,33.8,38.5,43.2],Nt={};function U_(n,e,t,{hoja:i=!0,hueco:r=!1}={}){let s={c:B.goma,g:.08,seg:0};n.caja(e-1.95,0,0,e-1.47,3.95,.62,s),n.caja(e+1.47,0,0,e+1.95,3.95,.62,s),n.caja(e-1.95,3.35,0,e+1.95,4.05,.74,s),n.caja(e-1.98,0,.3,e-1.9,3.95,.66,{c:B.amarillo,g:.2}),n.caja(e+1.9,0,.3,e+1.98,3.95,.66,{c:B.amarillo,g:.2}),i&&n.cuad([e-1.47,0,.07],[e+1.47,0,.07],[e+1.47,3.36,.07],[e-1.47,3.36,.07],{c:B.hueso,p:ht.CORTINA,g:.35}),n.caja(e-1.35,-.55,0,e-.95,-.02,.22,{c:B.amarillo}),n.caja(e+.95,-.55,0,e+1.35,-.02,.22,{c:B.amarillo}),r||n.caja(e-.9,-.1,0,e+.9,-.02,.34,{c:B.acero}),n.caja(e-.42,4.72,0,e+.42,4.86,.5,{c:B.tinta}),n.caja(e-.36,4.66,.08,e+.36,4.72,.46,{c:B.luz,e:1}),Nt.num&&(n.caja(e-.46,5.35,0,e+.46,6.27,.05,{c:B.amarillo}),n.calca([e-.46,5.35,.06],[e+.46,5.35,.06],[e+.46,6.27,.06],[e-.46,6.27,.06],Nt.num[t],{c:B.amarillo}))}function B_(n,e=rn[0],t=rn[1],i=null){let r=Mn,s=Nl,o={c:"#e9edf2",p:ht.ASFALTO,g:.1,seg:2.4};n.cuad([e,-s,0],[e,0,r],[t,0,r],[t,-s,0],o),i&&i("fosa",0,[0,0,0]),n.cuad([e,-s,0],[t,-s,0],[t,0,0],[e,0,0],{c:B.concreto,seg:2.4}),n.cuad([e,-s,r],[e,-s,0],[e,0,0],[e,0,r],{c:B.concreto,seg:2.4}),n.cuad([t,-s,0],[t,-s,r],[t,0,r],[t,0,0],{c:B.concreto,seg:2.4}),i&&i("baranda",0,[(e+t)/2,0,r/2]);for(let a of[e-.18,t+.18]){n.caja(a-.18,0,0,a+.18,.42,r+.3,{c:B.amarillo,p:ht.RIESGO,q:12,seg:0,g:.2});for(let l=.6;l<r;l+=2.2)n.caja(a-.04,.42,l-.04,a+.04,1.32,l+.04,{c:B.amarillo});n.caja(a-.04,1.26,.4,a+.04,1.34,r-.4,{c:B.amarillo}),n.caja(a-.03,.84,.4,a+.03,.9,r-.4,{c:B.amarillo})}}function Yn(n,e,t,i,r=0,{casco:s=!0,chaleco:o=!0,sentada:a=!1}={}){n.dentro({x:e,y:t,z:i,ry:r},()=>{let l=a?.45:.86;a||(n.cil(-.1,0,0,.085,.86,"y",6,{c:B.tinta}),n.cil(.1,0,.04,.085,.86,"y",6,{c:B.tinta})),n.cil(0,l,0,.19,.6,"y",8,{c:o?B.amarillo:B.acero},.235),n.cil(-.27,l+.08,0,.06,.5,"y",6,{c:o?B.tinta2:B.acero}),n.cil(.27,l+.08,0,.06,.5,"y",6,{c:o?B.tinta2:B.acero}),n.esfera(0,l+.76,0,.125,{c:"#c99a78"},8,6),s&&(n.esfera(0,l+.79,0,.155,{c:B.blanco,g:.5},8,4,0,.5),n.cil(0,l+.78,.03,.19,.03,"y",8,{c:B.blanco}))})}function z_(n,e,t=null){let i=t||(()=>{}),r=-1.9,s=11,o=1.9,a=-13.6,l=9.8,c=4.7,u={c:B.blanco,g:.3,seg:2.6};i("oficina",.95,[4.5,l,-6]),n.caja(r-.7,l-.62,a-.3,s+.3,l,o+.7,u),n.caja(r-.7,l,a-.3,r-.45,l+.35,o+.7,u),n.caja(r-.45,l,o+.45,s+.3,l+.35,o+.7,u),n.caja(r-.7,l-.74,a-.3,r-.58,l-.62,o+.7,{c:B.amarillo}),n.caja(r-.7,l-.74,o+.58,s+.3,l-.62,o+.7,{c:B.amarillo}),i("oficina",.4,[4.5,c,-6]),n.caja(r-.16,c-.42,a,s,c,o+.16,u),i("oficina",0,[4.5,0,-6]),n.caja(r-.3,0,a,s,.22,o+.3,{c:B.concreto,seg:2.6}),i("oficina",.2,[4.5,0,-6]);let f={c:"#eef2f6",seg:2.6,e:.28},h=l-.62;n.cuad([5.2,.22,a+.1],[5.2,.22,-4.4],[5.2,h,-4.4],[5.2,h,a+.1],{...f,ui:1}),n.cuad([5.2,.22,-4.4],[s-.1,.22,-4.4],[s-.1,h,-4.4],[5.2,h,-4.4],f),n.cuad([r,.22,a+.1],[5.2,.22,a+.1],[5.2,h,a+.1],[r,h,a+.1],f),n.cuad([s-.1,.22,-4.4],[s-.1,.22,o],[s-.1,h,o],[s-.1,h,-4.4],{...f,ui:1});for(let p of[c-.44,h-.02])for(let m=a+1.6;m<o-.6;m+=2.4)n.caja(r+.9,p-.05,m,4.6,p,m+.28,{c:B.luz,e:1,caras:"yxXzZ"});for(let p of[c-.44,h-.02])for(let m=6.4;m<s-.8;m+=2.2)n.caja(m,p-.05,-3.4,m+.28,p,o-.7,{c:B.luz,e:1,caras:"yxXzZ"});i("oficina",.7,[4.5,.2,-6]);let d=(p,m,v,S)=>n.dentro({x:p,y:m,z:v,ry:S},()=>{n.caja(-.8,.7,-.38,.8,.76,.38,{c:B.madera,e:.15}),n.caja(-.74,0,-.34,-.68,.7,.34,{c:B.tinta}),n.caja(.68,0,-.34,.74,.7,.34,{c:B.tinta}),n.caja(-.34,.86,-.2,.34,1.28,-.16,{c:B.tinta}),n.caja(-.3,.9,-.16,.3,1.24,-.15,{c:"#bfe0ff",e:1}),n.caja(-.26,.42,.5,.26,.5,1,{c:B.tinta2}),n.caja(-.26,.5,.94,.26,1.06,1,{c:B.tinta2})});for(let[p,m]of[[c,0],[.22,1]]){for(let v=0;v<4;v++)d(.2+v%2*2.6,p,-11+Math.floor(v/2)*4.2+m,v%2?0:Math.PI);for(let v=0;v<2;v++)d(6.8+v*2.4,p,-1.4,Math.PI/2)}Yn(n,3.6,c,-4.6,1.9,{casco:!1,chaleco:!1}),Yn(n,1.2,c,.7,2.6,{casco:!0}),Yn(n,8.6,c,.5,.3,{casco:!1,chaleco:!1}),Yn(n,4.4,.22,-8.4,-1.2,{casco:!1,chaleco:!1}),i("oficina",.55,[4.5,0,-6]);let g={c:B.noche,g:.4};for(let p=a;p<=o+.01;p+=(o-a)/9)n.caja(r-.07,.22,p-.05,r+.07,h,p+.05,g);for(let p=0;p<=7;p++){let m=r+(s-r)*p/7;n.caja(m-.05,.22,o-.07,m+.05,h,o+.07,g)}for(let p of[2.9,c+2.7])n.caja(r-.05,p,a,r+.05,p+.08,o,g),n.caja(r,p,o-.05,s,p+.08,o+.05,g);n.caja(r-1.9,0,-8.6,r,.12,-3.6,{c:B.concreto});let x=(p,m,v,S)=>{n.caja(r-.75,p,m,r-.05,v,S,{c:B.blanco,g:.3}),n.caja(r-.78,p,m,r-.75,v,S,{c:B.amarillo})};x(.12,-8,3.4,-7.8),x(.12,-4.4,3.4,-4.2),x(3.4,-8,3.62,-4.2),i("oficina",.8,[4.5,0,-6]),e&&(e.cuad([r,.22,a],[r,.22,o],[r,h,o],[r,h,a],{}),e.cuad([r,.22,o],[s,.22,o],[s,h,o],[r,h,o],{}))}var im=[12,14];function M2(n,e=12.25,t=null,i=[[12.6,-9.2],[35,-20.8],[23.8,-40.2],[35,-48]]){i.forEach(([r,s],o)=>{t&&t("equipo",o/3,[r,e,s]),n.caja(r-1.6,e+.3,s-1.1,r+1.6,e+1.9,s+1.1,{c:B.aceroClaro,p:ht.PANEL,q:11,g:.3}),n.cil(r-.7,e+1.9,s,.52,.16,"y",14,{c:B.tinta}),n.cil(r+.7,e+1.9,s,.52,.16,"y",14,{c:B.tinta}),n.caja(r-1.4,e,s-.9,r+1.4,e+.3,s+.9,{c:B.tinta})})}var Jr=Array.from({length:8},(n,e)=>-.6-e*7.8286),Qr=[.6,16.2,31.8,47.4];function Wh(n,e,{reg:t=null,numero:i=0}={}){let r=Un,s=An,o=!!t,a=t||(()=>{}),l=3,c={c:B.tinta2,g:.5,seg:l},u={c:"#eef2f6",g:.15,p:ht.LAMINA,q:10,seg:l},f={c:B.concreto};o&&S2(n,a);for(let _=0;_<6;_++){let y=-14-_*7,A=y-7;a("bulevar",_/5,[0,0,(y+A)/2]),n.caja(-.14,0,A,0,1.2,y,{c:B.concreto,p:ht.PANEL,q:70,seg:l,caras:"xYz"}),n.cuad([0,1.2,A],[0,1.2,y],[0,10.2,y],[0,10.2,A],{...c,p:ht.PUNTOS,u0:A+s}),n.cuad([.12,10.2,A],[.12,10.2,y],[.12,11.45,y],[.12,11.45,A],{c:B.tinta,p:ht.VENTANA,q:16,g:.8,u0:A+s}),o&&(n.cuad([.3,0,y],[.3,0,A],[.3,11.45,A],[.3,11.45,y],{...u,u0:-y}),n.cuad([0,0,y],[.3,0,y],[.3,11.45,y],[0,11.45,y],f),n.cuad([.3,0,A],[0,0,A],[0,11.45,A],[.3,11.45,A],f))}a("bulevar",.05,[0,9.2,-7]),n.cuad([0,9.2,-14],[0,9.2,0],[0,10.2,0],[0,10.2,-14],c),n.cuad([.12,10.2,-14],[.12,10.2,0],[.12,11.45,0],[.12,11.45,-14],{c:B.tinta,p:ht.VENTANA,q:16,g:.8,u0:s-14});let h={c:B.hueso,p:ht.PANEL,q:47,seg:0};[[11,12.65,0],...Fs.map((_,y)=>[_-2.35,_+2.35,y+1]),[45.55,r,0]].forEach(([_,y,A],E)=>{a("frente",E/8,[(_+y)/2,0,0]);let I={...h,u0:_-12.65};if(!A)n.cuad([_,0,0],[y,0,0],[y,5,0],[_,5,0],I),o&&n.cuad([y,0,-.25],[_,0,-.25],[_,5,-.25],[y,5,-.25],u);else{let D=Fs[A-1],C=3.36,N=1.47;n.cuad([_,0,0],[D-N,0,0],[D-N,5,0],[_,5,0],I),n.cuad([D+N,0,0],[y,0,0],[y,5,0],[D+N,5,0],{...I,u0:I.u0+2.35+N}),n.cuad([D-N,C,0],[D+N,C,0],[D+N,5,0],[D-N,5,0],{...I,u0:I.u0+2.35-N,v0:C}),o&&(n.cuad([D-N,0,-.25],[_,0,-.25],[_,5,-.25],[D-N,5,-.25],u),n.cuad([y,0,-.25],[D+N,0,-.25],[D+N,5,-.25],[y,5,-.25],u),n.cuad([D+N,C,-.25],[D-N,C,-.25],[D-N,5,-.25],[D+N,5,-.25],u),n.cuad([D-N,0,0],[D-N,0,-.25],[D-N,C,-.25],[D-N,C,0],{c:B.amarillo}),n.cuad([D+N,0,-.25],[D+N,0,0],[D+N,C,0],[D+N,C,-.25],{c:B.amarillo}),n.cuad([D-N,C,-.25],[D+N,C,-.25],[D+N,C,0],[D-N,C,0],{c:B.tinta}))}});for(let _=0;_<5;_++){let y=11+_*7.4,A=y+7.4;if(a("alto",_/4,[(y+A)/2,5,0]),n.cuad([y,5,0],[A,5,0],[A,10.2,0],[y,10.2,0],{...c,p:ht.LAMINA,u0:_*7.4}),n.cuad([y,10.2,-.12],[A,10.2,-.12],[A,11.45,-.12],[y,11.45,-.12],{c:B.tinta,p:ht.VENTANA,q:16,g:.8,u0:y}),n.caja(y,4.88,0,A,5.02,.16,{c:B.amarillo}),o&&(n.cuad([A,5,-.25],[y,5,-.25],[y,11.45,-.25],[A,11.45,-.25],u),n.cuad([A,5,0],[A,5,-.25],[A,11.45,-.25],[A,11.45,0],f),n.cuad([y,5,-.25],[y,5,0],[y,11.45,0],[y,11.45,-.25],f)),!o&&_===1&&Nt.logoB&&n.calca([19.6,6,.03],[31,6,.03],[31,9.65,.03],[19.6,9.65,.03],Nt.logoB,{c:B.tinta2,g:.4,q:1}),o&&(_===1||_===2)){let E=_===1?0:1;if(Nt.logoB){let I=19.6+E*0,D=Nt.logoB,C=D[0]+(D[2]-D[0])*((25.8-19.6)/11.4);E?n.calca([25.8,6,.03],[31,6,.03],[31,9.65,.03],[25.8,9.65,.03],[C,D[1],D[2],D[3]],{c:B.tinta2,g:.4,q:1}):n.calca([19.6,6,.03],[25.8,6,.03],[25.8,9.65,.03],[19.6,9.65,.03],[D[0],D[1],C,D[3]],{c:B.tinta2,g:.4,q:1})}}}a("alto",0,[5.5,9.2,0]),n.cuad([0,9.2,0],[11,9.2,0],[11,10.2,0],[0,10.2,0],{...c,p:ht.LAMINA}),n.cuad([0,10.2,-.12],[11,10.2,-.12],[11,11.45,-.12],[0,11.45,-.12],{c:B.tinta,p:ht.VENTANA,q:16,g:.8});for(let _=0;_<7;_++){let y=-_*8,A=y-8;a("costado",_/6,[r,0,(y+A)/2]),n.cuad([r,0,y],[r,0,A],[r,11.45,A],[r,11.45,y],{...c,p:ht.LAMINA,u0:-y}),o&&(n.cuad([r-.3,0,A],[r-.3,0,y],[r-.3,11.45,y],[r-.3,11.45,A],u),n.cuad([r-.3,0,y],[r,0,y],[r,11.45,y],[r-.3,11.45,y],f),n.cuad([r,0,A],[r-.3,0,A],[r-.3,11.45,A],[r,11.45,A],f))}for(let _=0;_<6;_++){let y=r-_*8,A=y-8;a("fondo",_/5,[(y+A)/2,0,-s]),n.cuad([y,0,-s],[A,0,-s],[A,11.45,-s],[y,11.45,-s],{...c,p:ht.LAMINA,u0:r-y}),o&&(n.cuad([A,0,-s+.3],[y,0,-s+.3],[y,11.45,-s+.3],[A,11.45,-s+.3],u),n.cuad([y,0,-s+.3],[y,0,-s],[y,11.45,-s],[y,11.45,-s+.3],f),n.cuad([A,0,-s],[A,0,-s+.3],[A,11.45,-s+.3],[A,11.45,-s],f))}let g={c:B.blanco,g:.3,seg:l},x=.42,p=11.45,m=y2;for(let _=0;_<4;_++){let y=x-_*(s+2*x)/4,A=y-(s+2*x)/4;a("remate",_/7,[0,p,(y+A)/2]),n.caja(-x,p,A,.35,m,y,g),n.caja(-x-.05,p+.12,A,-x,p+.3,_?y:y+.05,{c:B.amarillo})}for(let _=0;_<4;_++){let y=.35+_*(r-.7)/4,A=y+(r-.7)/4;a("remate",(_+4)/7,[(y+A)/2,p,0]),n.caja(y,p,-.35,A,m,x,g),n.caja(_?y:-x,p+.12,x,_<3?A:r+x,p+.3,x+.05,{c:B.amarillo})}for(let _=0;_<4;_++){let y=x-_*(s+2*x)/4,A=y-(s+2*x)/4;a("remate",_/7,[r,p,(y+A)/2]),n.caja(r-.35,p,A,r+x,m,y,g)}a("remate",.8,[r/2,p,-s]),n.caja(.35,p,-s-x,r-.35,m,-s+.35,g);let v=Bt&&o,[S,M]=v?im:[6,7],b=47.3/S,w=55.3/M;for(let _=0;_<M;_++)for(let y=0;y<S;y++){let A=.35+y*b,E=-.35-_*w,I=12.25;if(a("cubierta",(y/(S-1)+_/(M-1))/2,[A+b/2,I,E-w/2],{i:y,j:_}),n.cuad([A,I,E],[A+b,I,E],[A+b,I,E-w],[A,I,E-w],{c:"#e9eef3",p:ht.CUBIERTA,seg:3.4,g:.2,u0:y*b,v0:_*w}),o&&(n.cuad([A,I-.14,E-w],[A+b,I-.14,E-w],[A+b,I-.14,E],[A,I-.14,E],v?{c:B.amarillo,e:.35}:{c:"#f3f6f9",e:.25}),n.caja(A,I-.14,E-w,A+b,I,E,{c:B.concreto,caras:"xXzZ"})),v){if(y%(S-1)===0&&_%3===2||_%(M-1)===0&&y%3===2){let D=A+b/2,C=E-w/2;n.caja(D-.85,I,C-1.35,D+.85,I+.34,C+1.35,{c:"#f7fbff",Y:{c:"#cfe3fb",e:.5,g:.8}})}}else if((y===1||y===3||y===5||y===0)&&_%2===0||_%2&&(y===2||y===4)){let D=A+b/2,C=E-w/2;n.caja(D-.8,I,C-2.9,D+.8,I+.3,C+2.9,{c:"#f7fbff",Y:{c:"#dcecff",e:.55,g:.6}})}}M2(n,12.25,t?a:null,v?[[5.6,-5.2],[42.6,-5.2],[5.6,-50.8],[42.6,-50.8]]:void 0),a("oficina",0,[4.5,0,-6]),z_(n,e,t?a:null),a("marquesina",0,[29.5,5,0]),n.caja(12.6,4.98,0,46.4,5.16,2.38,{c:B.blanco,g:.3,seg:l,caras:"xXyYz"}),n.caja(12.6,4.84,2.38,46.4,5.2,2.5,{c:B.tinta});for(let _=12.65;_<47;_+=4.7)n.viga([_,7.2,0],[_,5.16,2.4],.07,.07,{c:B.tinta});Fs.forEach((_,y)=>{a("anden",y/6,[_,0,0]),U_(n,_,y+1,{hoja:!o}),o&&(a("hoja",y/6,[_,3.36,-.1],{n:y+1}),n.caja(_-1.46,0,-.14,_+1.46,3.4,-.08,{c:B.hueso,p:ht.CORTINA,g:.35}))}),a("rampa",0,[0,0,Mn]),B_(n,rn[0],rn[1],t?a:null),Nt.nave&&i&&(a("letrero",0,[40.3,7.9,0]),n.calca([36,6.4,.03],[44.6,6.4,.03],[44.6,9.4,.03],[36,9.4,.03],Nt.nave[i],{c:B.tinta2,g:.4,q:1}))}function S2(n,e){let t=Un,i=An,r={c:B.hueso,g:.4},s={c:B.amarillo,g:.4};for(let o=0;o<4;o++)for(let a=0;a<4;a++){let l=a*t/4,c=-o*i/4;e("losa",(a+o)/6,[l+t/8,0,c-i/8]),n.caja(l+.03,-.3,c-i/4+.03,l+t/4-.03,.02,c-.03,{c:"#f1f4f7",g:.95,seg:3,caras:"xXYzZ"})}Jr.forEach((o,a)=>{Qr.forEach((l,c)=>{e("columna",(a+c*.35)/8.05,[l,0,o]),n.caja(l-.24,.02,o-.24,l+.24,10.3,o+.24,{...r,seg:3}),n.caja(l-.42,.02,o-.42,l+.42,.12,o+.42,{c:B.acero}),n.caja(l-.26,.12,o-.26,l+.26,1.3,o+.26,{c:B.amarillo,p:ht.RIESGO,q:6})});for(let l=0;l<3;l++){let c=Qr[l],u=Qr[l+1],f=10.35,h=11.85,d=6,g={...r,abierta:!0};e("armadura",(a+l*.4)/7.8,[(c+u)/2,f,o]),n.viga([c,h,o],[u,h,o],.2,.16,r),n.viga([c,f,o],[u,f,o],.2,.16,r);for(let x=0;x<d;x++){let p=c+(u-c)*x/d,m=c+(u-c)*(x+1)/d,v=(p+m)/2;n.viga([p,f,o],[v,h,o],.1,.1,g),n.viga([v,h,o],[m,f,o],.1,.1,g)}}});for(let o=0;o<7;o++)for(let a=0;a<3;a++){let l=Jr[o],c=Jr[o+1];e("larguero",(o+a*.3)/6.6,[Qr[a]+7.8,11.98,(l+c)/2],{paso:a===1&&o===4});for(let u=0;u<6;u++){let f=Qr[a]+.2+u*2.6;n.viga([f,12.02,l],[f,12.02,c],.1,.2,{c:B.aceroClaro,abierta:!0})}}for(let o=0;o<7;o++){let a=(Jr[o]+Jr[o+1])/2;e("lampara",o/6,[24,10.2,a]);for(let l of[11.1,17.1,23.1,29.1,35.1,41.1])n.caja(l-.12,9.9,a-1.7,l+.12,9.98,a+1.7,{c:B.luz,e:1}),n.caja(l-.16,9.98,a-1.75,l+.16,10.06,a+1.75,{c:B.hueso})}}function qh(n,e,{numero:t=2}={}){let i=Un,r=An,s=3,o=4,a=r/o,l=9.6,c=13.6,u={c:B.blanco,p:ht.LAMINA,g:.35,seg:s},f=[];for(let h=0;h<o;h++)f.push([-h*a,l],[-h*a,c],[-(h+1)*a,l]);n.caja(-.14,0,-r,0,1.2,-13.6,{c:B.concreto,p:ht.PANEL,seg:s,caras:"xYz"}),n.cuad([0,0,-r],[0,0,-13.6],[0,l,-13.6],[0,l,-r],u),n.cuad([0,9.2,-13.6],[0,9.2,0],[0,l,0],[0,l,-13.6],u),n.cuad([i,0,0],[i,0,-r],[i,l,-r],[i,l,0],u);for(let h=0;h<o;h++){let d=-h*a,g=-(h+1)*a,x=[[g,l],[d,l],[d,c]];n.perfil(x,"zy",0,i,{...u,canto:!1}),n.cuad([.4,l,d],[i-.4,l,d],[i-.4,c-.35,d],[.4,c-.35,d],{c:B.tinta,p:ht.VENTANA,q:16,g:.9}),n.caja(-.3,c-.35,d-.3,i+.3,c+.1,d+.35,{c:B.tinta2,g:.4}),n.caja(-.3,c-.35,d+.35,i+.3,c-.2,d+.4,{c:B.amarillo}),n.cuad([-.3,c+.02,d],[i+.3,c+.02,d],[i+.3,l+.02,g],[-.3,l+.02,g],{c:"#e9eef3",p:ht.CUBIERTA,seg:s,g:.2}),n.caja(-.35,l-.1,g,.05,l+.25,g+.3,{c:B.tinta2})}for(let h=-14;h>=-r;h-=7)n.caja(-.42,0,h-.28,0,l,h+.28,{c:B.hueso,seg:0});for(let h=-14;h>-r+1;h-=7)n.caja(-.08,5.6,h-5.9,0,7.8,h-1.1,{c:B.tinta,p:ht.VENTANA,q:16,g:.8,caras:"xyYzZ"}),n.caja(-.2,7.8,h-6.1,0,7.95,h-.9,{c:B.tinta});n.cuad([11,0,0],[i,0,0],[i,5,0],[11,5,0],{c:B.concreto,p:ht.PANEL,q:47,seg:s}),n.cuad([11,5,0],[i,5,0],[i,l,0],[11,l,0],u),n.cuad([0,9.2,0],[11,9.2,0],[11,l,0],[0,l,0],u),n.cuad([i,0,-r],[0,0,-r],[0,l,-r],[i,l,-r],u),n.caja(11.2,4.88,0,i,5.02,.16,{c:B.amarillo}),z_(n,e),n.caja(12.6,4.98,0,46.4,5.16,2.5,{c:B.tinta2,g:.3,seg:s});for(let h=12.65;h<47;h+=4.7)n.viga([h,7.2,0],[h,5.16,2.4],.07,.07,{c:B.tinta});Fs.forEach((h,d)=>U_(n,h,d+1)),B_(n),Nt.logo&&n.calca([20,5.95,.03],[30.2,5.95,.03],[30.2,9.2,.03],[20,9.2,.03],Nt.logo,{c:B.blanco,g:.3,q:1}),Nt.naveT&&n.calca([36,5.95,.03],[44.6,5.95,.03],[44.6,8.95,.03],[36,8.95,.03],Nt.naveT[t],{c:B.blanco,g:.3,q:1})}var Us=2048,Fl=(n,e,t,i)=>[n/Us,1-(e+i)/Us,(n+t)/Us,1-e/Us],Os={logo:[0,0,1e3,320],logoB:[1024,0,1e3,320],acceso:[720,1850,600,100],andenes:[0,1850,700,100],bienvenido:[1330,1850,700,100]};for(let n in Os)Nt[n]=Fl(...Os[n]);Nt.num=[null];Nt.nave=[null];Nt.naveT=[null];Nt.techo=[];for(let n=1;n<=7;n++)Nt.num[n]=Fl((n-1)*200,340,190,190);var G_=n=>[(n-1)%4*512,560+Math.floor((n-1)/4)*180,500,174];for(let n=1;n<=8;n++){let[e,t,i,r]=G_(n);Nt.nave[n]=Fl(e,t,i,r),Nt.naveT[n]=Fl(e,t+380,i,r)}for(let n=0;n<4;n++)Nt.techo[n]=Fl(n*512,1320,500,500);var V_=(n,e)=>`${n} ${e}px Archivo, system-ui, sans-serif`,k_=n=>new Promise(e=>{let t=new Image;t.crossOrigin="anonymous",t.onload=()=>e(t),t.onerror=()=>e(null),t.src=n});async function H_(n){let e=document.fonts?Promise.race([Promise.all([document.fonts.load("900 100px Archivo","IMAX0123"),document.fonts.load("700 40px Archivo","Nave")]),new Promise(h=>setTimeout(h,1800))]):null,[t,i]=await Promise.all([k_(n+"img/logo.webp"),k_(n+"img/logo-blanco.webp"),e]),r=document.createElement("canvas");r.width=r.height=Us;let s=r.getContext("2d");s.clearRect(0,0,Us,Us),"fontStretch"in s&&(s.fontStretch="expanded"),s.imageSmoothingQuality="high";let o=(h,d,g,x,p,m,v,S)=>{s.fillStyle=S,s.font=V_(m,v),s.textAlign="center",s.textBaseline="middle",s.fillText(h,d+x/2,g+p/2+v*.04,x*.96)},a=(h,[d,g,x,p],m)=>{if(h){let v=Math.min(x/h.width,p/h.height)*.94,S=h.width*v,M=h.height*v;s.drawImage(h,d+(x-S)/2,g+(p-M)/2,S,M)}else o("i-MAX",d,g,x,p,900,p*.6,m)};a(t,Os.logo,"#1457b8"),a(i,Os.logoB,"#ffffff");for(let h=1;h<=7;h++)o(String(h),(h-1)*200,340,190,190,900,150,"#0b1726");for(let h=1;h<=8;h++){let[d,g,x,p]=G_(h),m="N"+String(h).padStart(2,"0");o(m,d,g,x,p,900,170,"#ffffff"),o(m,d,g+380,x,p,900,170,"#12243b")}"IMAX".split("").forEach((h,d)=>o(h,d*512,1320,500,500,900,600,"#12243b")),o("ANDENES",...Os.andenes,800,84,"#12243b"),o("ACCESO",...Os.acceso,800,84,"#12243b"),o("BIENVENIDO",...Os.bienvenido,800,84,"#ffffff");let l=new Bo(r);l.colorSpace=Gn,l.anisotropy=8,l.minFilter=tr,l.magFilter=qt,l.generateMipmaps=!0;let c=document.createElement("canvas");c.width=1050,c.height=225;let u=c.getContext("2d");"fontStretch"in u&&(u.fontStretch="ultra-expanded"),u.fillStyle="#000",u.fillRect(0,0,1050,225),u.fillStyle="#fff",u.textAlign="center",u.textBaseline="alphabetic",u.font=V_(900,236),u.fillText("IMAX",525,196,900);let f=new Bo(c);return f.colorSpace=Bi,f.minFilter=qt,f.generateMipmaps=!1,Bt&&(f.minFilter=tr,f.generateMipmaps=!0,f.anisotropy=8),{atlas:l,mascara:f}}var rm={blending:Zu,blendSrc:yl,blendDst:vl,blendSrcAlpha:vl,blendDstAlpha:yl},ea=1.2,sm=`
uniform vec4 uAuto[6]; uniform vec4 uPuntero, uOnda, uPlanoR; uniform vec4 uLote, uRed; uniform float uMar, uLoteF, uAltura; uniform sampler2D uPlano;
${Bt?`uniform float uPaso, uLoteG;
#define PASO uPaso`:`const float PASO = ${ea.toFixed(3)};`}
${Bt?"uniform sampler2D uOndas; uniform vec4 uOndasR; uniform float uOndasF;":""}
// devuelve: altura del centro, radio, tinte amarillo
vec3 puntoPiso(vec2 c){
  vec4 pl = texture2D(uPlano, (c - uPlanoR.xy) / uPlanoR.zw);
  vec2 k = floor(c / PASO + 0.5);
  float gr = step(0.5, 1.0 - min(1.0, mod(k.x, 6.0) + mod(k.y, 6.0)));
  float r = mix(0.135 * (1.0 - smoothstep(0.25, 0.8, uAltura)), 0.215 + 0.40 * uAltura, gr) * smoothstep(0.35, 0.65, pl.r)${Bt?" * PASO / 1.2":""};
  // el lote se despeja del centro hacia afuera cuando empieza la obra
  vec2 ql = abs(${Bt?"mat2(cos(uLoteG), sin(uLoteG), -sin(uLoteG), cos(uLoteG)) * (c - uLote.xy)":"c - uLote.xy"}) - uLote.zw; float dl = max(ql.x, ql.y), lt = 0.0;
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
${Bt?`  vec2 uo = (c - uOndasR.xy) / uOndasR.zw;
  if (uo.x > 0.0 && uo.x < 1.0 && uo.y > 0.0 && uo.y < 1.0) { float w = textureLod(uOndas, uo, 0.0).r; y = max(y + w * uOndasF, -r * 1.5); am = max(am, smoothstep(0.22, 0.85, w)); }
`:""}${Bt?`  float cre = 1.0 + (PASO / 1.2 - 1.0) * 0.95 * smoothstep(0.25, 0.6, am); y += r * (cre - 1.0); r *= cre;
`:""}  return vec3(y, r, am);
}
`,W_=`
#include <common>
${di}
${Tr}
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
}`,Xh=`
#include <common>
#include <shadowmap_pars_vertex>
${di}
${sm}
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
`,Ol=()=>{let n=new _l;return n.setAttribute("position",new Gt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),n};function Ul(n,e,t,i={}){let r=new wt(n,new Ut({vertexShader:Xh+e,fragmentShader:W_,uniforms:fi(t),lights:!0,defines:i,alphaToCoverage:!0,...rm}));return r.frustumCulled=!1,r.receiveShadow=!0,r}function Bl(n,e,{salto:t=1,hueco:i=[0,0],centro:r=new Te}={}){let s=Ol(),o=n*e,a=new Float32Array(o*2);for(let u=0,f=0;u<e;u++)for(let h=0;h<n;h++)a[f++]=(h-(n>>1))*t,a[f++]=(u-(e>>1))*t;s.setAttribute("aIJ",new Tn(a,2)),s.instanceCount=o;let l={uCentro:{value:r},uHueco:{value:new Te(...i)}},c=Ul(s,`
attribute vec2 aIJ; uniform vec2 uCentro, uHueco;
void main(){
  vec2 k = floor(uCentro / PASO), c = (floor(k / ${t.toFixed(1)}) * ${t.toFixed(1)} + aIJ) * PASO;
  vec3 p = puntoPiso(c); vec3 w = vec3(c.x, p.x, c.y);
  vCol = mix(vec3(0.0085, 0.030, 0.078), vec3(1.0, 0.54, 0.006), ${Bt?"smoothstep(0.43, 0.50, p.z)":"p.z"});
  float f = bruma(w); vS = f > 0.97 ? 1.0 : sombraEn(w);
  if (uHueco.x > 0.0) { vec2 q = abs(c - k * PASO); p.y *= q.x < uHueco.x && q.y < uHueco.y ? 0.0 : smoothstep(0.55, 0.95, uAltura); }
  poner(w, f > 0.985 || p.x < -p.y ? 0.0 : p.y);
}`,l);return c.userData.centro=r,c}function q_(n,{semilla:e=1,reg:t=7,piso:i=null}={}){let r=n.length,s=new Float32Array(r*4),o=new Float32Array(r*4),a=new Float32Array(r*4),l=e,c=()=>(l=l*16807%2147483647)/2147483647;n.forEach((p,m)=>{s.set([p.x,p.y,p.z,p.r],m*4);let[v,S]=i?i(c):[p.x+(c()-.5)*2*t,p.z+3+(c()-.35)*3.2*t],M=Math.round(v/ea)*ea,b=Math.round(S/ea)*ea;o.set([M,b,c(),c()],m*4),a.set([c()-.5,c()-.5,c(),p.tono||0],m*4)});let u=p=>{let m=Ol();return m.setAttribute("aCasa",new Tn(s,4)),m.setAttribute("aPiso",new Tn(o,4)),m.setAttribute("aAzar",new Tn(a,4)),m.instanceCount=r,m},f={uForma:{value:0},uEstalla:{value:0},uTinte:{value:0},uRaton:{value:new Ne(0,0,0,0)},uMueve:{value:new Ne(0,0,0,0)},uSale:{value:new Ne(0,.65,16,26)}},h=`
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
}`,g=Ul(u(),d,f),x=new wt(u(),new Ut({vertexShader:Xh+d,fragmentShader:W_,uniforms:fi(f),lights:!0,defines:{SUAVE:1},transparent:!0,depthWrite:!1}));return x.frustumCulled=!1,x.renderOrder=20,x.receiveShadow=!0,g.castShadow=!0,g.customDepthMaterial=new Ut({uniforms:fi(f,!1),side:2,vertexShader:`#include <common>
${di}
uniform vec4 uAuto[6];
const float PASO = ${ea.toFixed(3)};
varying vec2 vQ;
${h}
void main(){ float r, am; vec3 w = lugar(r, am); vec4 mv = viewMatrix * vec4(w, 1.0); mv.xy += position.xy * r; vQ = position.xy; gl_Position = projectionMatrix * mv; }`,fragmentShader:"varying vec2 vQ; void main(){ if (dot(vQ, vQ) > 1.0) discard; gl_FragColor = vec4(1.0); }"}),{malla:g,suave:x,u:f,n:r}}function Yh(n,e=150){let t=n.length*e,i=new Float32Array(t*4),r=new Float32Array(t*4),s=77,o=()=>(s=s*16807%2147483647)/2147483647,a=0;n.forEach((h,d)=>{for(let g=0;g<e;g++,a++){let x=1-(g+.5)/e*2,p=g*2.399963,m=Math.sqrt(1-x*x),v=h.r*(.62+.42*Math.pow(o(),.45)),S=x<0?x*.62:x*.95;i.set([h.x+Math.cos(p)*m*v,h.h+S*v,h.z+Math.sin(p)*m*v,(.1+.11*o())*(h.r/2.1)],a*4),r.set([o(),o(),d,(x+1)/2],a*4)}});let l=Ol();l.setAttribute("aCasa",new Tn(i,4)),l.setAttribute("aAzar",new Tn(r,4)),l.instanceCount=t;let c={uFlor:{value:0},uFlorC:{value:new Ne(0,0,0,0)}},u=`
attribute vec4 aCasa, aAzar; uniform float uFlor; uniform vec4 uFlorC;
vec3 lugar(out float r, out float fl){
  vec3 p = aCasa.xyz; float t = uTiempo * 0.9 + aCasa.x * 0.13 + aCasa.z * 0.09;
  p += vec3(sin(t + aAzar.x * 6.0) * 0.09, sin(t * 0.8 + aAzar.y * 6.0) * 0.06, cos(t * 0.7) * 0.07);
  float d = distance(aCasa.xz, uFlorC.xy); fl = smoothstep(0.0, 1.0, (uFlorC.z - d) / 14.0 - aAzar.x * 0.7) * uFlor;
  r = aCasa.w * (1.0 + fl * 0.38 + 0.35 * sin(fl * 3.1416));
  return p;
}
`,f=Ul(l,u+`
void main(){
  float r, fl; vec3 w = lugar(r, fl); float f = bruma(w);
  vec3 tinta = mix(vec3(0.010, 0.040, 0.10), vec3(0.055, 0.15, 0.30), aAzar.w * 0.75);
  vCol = mix(tinta, mix(vec3(1.0, 0.44, 0.002), vec3(1.0, 0.66, 0.05), aAzar.y), ${Bt?"smoothstep(-0.05, 0.05, fl - 0.25 - 0.5 * aAzar.y)":"fl"});
  vS = f > 0.97 ? 1.0 : mix(0.35, 1.0, aAzar.w) ; poner(w, f > 0.985 ? 0.0 : r);
}`,c);return f.castShadow=!0,f.customDepthMaterial=new Ut({uniforms:fi(c,!1),side:2,vertexShader:`#include <common>
${di}
varying vec2 vQ;
${u}
void main(){ float r, fl; vec3 w = lugar(r, fl); vec4 mv = viewMatrix * vec4(w, 1.0); mv.xy += position.xy * r * 1.25; vQ = position.xy; gl_Position = projectionMatrix * mv; }`,fragmentShader:"varying vec2 vQ; void main(){ if (dot(vQ, vQ) > 1.0) discard; gl_FragColor = vec4(1.0); }"}),{malla:f,u:c}}var om={value:0};function jh(n){let t=new ko([[-700,-700],[700,-700],[700,700],[-700,700]].map(([s,o])=>({x:s,y:o})));for(let[s,o,a,l]of n){let c=new Cs;c.moveTo(s,-o),c.lineTo(a,-o),c.lineTo(a,-l),c.lineTo(s,-l),c.closePath(),t.holes.push(c)}let i=new pl(t);i.rotateX(-Math.PI/2);let r=new wt(i,new Ut({lights:!0,uniforms:fi({uLoteS:om}),vertexShader:`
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
${di}
${Tr}
${sm}
uniform sampler2D uReflejo; uniform vec2 uRes; uniform float uReflejoF, uLoteS;${Bt?" uniform vec2 uSombraP;":""}
varying vec3 vW;
void main(){
  float b = bruma(vW), d = distance(vW, cameraPosition);
  vec3 V = normalize(cameraPosition - vW);
  vec4 pl = texture2D(uPlano, (vW.xz - uPlanoR.xy) / uPlanoR.zw);
  float sh = getShadowMask(), ao = pl.g * mix(1.0, pl.b, uLoteS);
  // sombra y contacto de los puntos vecinos
  if (b < 0.97 && d < ${Bt?"uSombraP.y":"95.0"}) {
    vec2 g = vW.xz / PASO, k0 = floor(g); float oc = 0.0, so = 0.0, a = fwidth(vW.x) + fwidth(vW.z);
    for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {
      vec2 c = (k0 + vec2(float(i), float(j))) * PASO; vec3 p = puntoPiso(c); if (p.y < 0.01 || p.x < 0.0) continue;
      float dd = dot(vW.xz - c, vW.xz - c) + p.x * p.x; oc += p.y * p.y * p.x / (dd * sqrt(dd));
      vec2 s = c - uSol.xz / uSol.y * p.x - vW.xz; vec2 e = normalize(uSol.xz); vec2 q = vec2(dot(s, e) * uSol.y, dot(s, vec2(-e.y, e.x)));
      so = max(so, 1.0 - smoothstep(p.y * 0.72 - a * 0.5, p.y * (1.15 + p.x * 0.5) + a * 0.5, length(q)));
    }
    float cerca = 1.0 - smoothstep(${Bt?"uSombraP.x, uSombraP.y":"55.0, 95.0"}, d);
    ao *= 1.0 - min(0.6, oc * 0.85) * cerca; sh = min(sh, 1.0 - so * 0.85 * cerca);
  }
  vec3 c = vec3(1.0) * mix(vec3(0.735, 0.800, 0.885), vec3(1.0), sh) * mix(vec3(0.50, 0.60, 0.74), vec3(1.0), ao);
  // reflejo
  float F = 0.10 + 0.75 * pow(1.0 - max(V.y, 0.0), 3.2);
${Bt?`  vec3 r = vec3(0.0); float fi = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2832;       // piso pulido: el reflejo sale un poco difuso
  for (int i = 0; i < 7; i++) { float q = sqrt((float(i) + 0.5) / 7.0), an = float(i) * 2.39996 + fi; r += texture2D(uReflejo, (gl_FragCoord.xy + vec2(cos(an) * 0.0030, sin(an) * 0.0075) * q * uRes.y) / uRes).rgb; } r /= 7.0; c *= mix(vec3(1.0), r, F * uReflejoF);
`:`  vec3 r = texture2D(uReflejo, gl_FragCoord.xy / uRes).rgb; c *= mix(vec3(1.0), r, F * uReflejoF);
`}  c = mix(c, fondo(vW), b);
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`}));return r.receiveShadow=!0,r.frustumCulled=!1,r}function Zh(n,e,t=[],i=.6,r=e){let[s,o,a,l]=We.uPlanoR.value.toArray(),c=Math.round(a/i),u=Math.round(l/i),f=c*u,h=new Float32Array(f).fill(1),d=new Float32Array(f).fill(1),g=new Float32Array(f).fill(1),x=(M,b,w)=>{let _=Math.max(0,Math.floor((M[0]-b-s)/i)),y=Math.min(c-1,Math.ceil((M[2]+b-s)/i)),A=Math.max(0,Math.floor((M[1]-b-o)/i)),E=Math.min(u-1,Math.ceil((M[3]+b-o)/i));for(let I=A;I<=E;I++){let D=o+(I+.5)*i,C=Math.max(M[1]-D,D-M[3]);for(let N=_;N<=y;N++){let H=s+(N+.5)*i,Y=Math.max(M[0]-H,H-M[2]);w(I*c+N,Y>0&&C>0?Math.sqrt(Y*Y+C*C):Math.max(Y,C))}}},p=(M,b)=>1-(M<=0?b:b*(.62*Math.exp(-M/.9)+.38*Math.exp(-M/4.6)));for(let M of n)x(M,14,(b,w)=>{h[b]*=p(w,M[4])});for(let M of t)x(M,14,(b,w)=>{g[b]*=p(w,M[4])});for(let M of e)x(M,1.2,(b,w)=>{d[b]=Math.min(d[b],Math.min(1,Math.max(0,w/1.1+.5)))});let m=new Uint8Array(f).fill(255);for(let M of r)x(M,0,(b,w)=>{w<=0&&(m[b]=0)});let v=new Uint8Array(f*4);for(let M=0;M<f;M++)v[M*4]=d[M]*255,v[M*4+1]=h[M]*255,v[M*4+2]=g[M]*255,v[M*4+3]=Bt?m[M]:255;let S=new li(v,c,u,fn,cn);return S.minFilter=S.magFilter=qt,S.wrapS=S.wrapT=Hn,S.needsUpdate=!0,S}var Et=(n,e=0,t=1)=>n<e?e:n>t?t:n,Ai=(n,e,t)=>{let i=Et((t-n)/(e-n));return i*i*(3-2*i)};var Mt=(n,e,t)=>n+(e-n)*t,X_=(n,e=3)=>1-Math.pow(1-Et(n),e);var zl=n=>(n=Et(n),n*n*n*(n*(n*6-15)+10)),Bs=n=>(n=Et(n),n<=0?0:1+2.1*Math.pow(n-1,3)+1.1*Math.pow(n-1,2)),Y_=n=>{if(n=Et(n),n<.7){let t=n/.7;return 1-t*t}let e=(n-.7)/.3;return .3*e*(1-e)};var Vl={...We,LOTE_S:om},b2=Object.fromEntries(Object.entries(Vl).map(([n,e])=>[n,e.value])),j_=n=>Array.isArray(n)?n.map(j_):n&&n.clone&&!n.isTexture?n.clone():n,Z_=()=>Object.fromEntries(Object.entries(b2).map(([n,e])=>[n,j_(e)]));function ei(n,e){for(let t in Vl)Vl[t].value=n[t];try{return e()}finally{for(let t in Vl)n[t]=Vl[t].value}}var $_=()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}};function w2(n,e){if(e)return!1;let t=new wi(4,4,Qn);t.compareFunction=Rl,t.minFilter=t.magFilter=qt;let i=new jt(4,4,{depthTexture:t}),r=new jt(1,1),s=new Uint8Array(4),o=n.getContext(),a=new Mr,l=new wt(new Sr(2,2),new Ut({uniforms:{s:{value:t}},depthTest:!1,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2DShadow s; void main(){ gl_FragColor = vec4(texture(s, vec3(0.5, 0.5, 0.3)), texture(s, vec3(0.5, 0.5, 0.8)), textureLod(s, vec3(0.5, 0.5, 0.3), 0.0), 1.0); }"}));return l.frustumCulled=!1,a.add(l),n.setRenderTarget(i),o.clearDepth(.5),n.clear(),o.clearDepth(1),n.setRenderTarget(r),n.render(a,new Sn),n.readRenderTargetPixels(r,0,0,1,1,s),n.setRenderTarget(null),i.dispose(),r.dispose(),t.dispose(),l.geometry.dispose(),l.material.dispose(),s[0]>200&&s[1]<60&&s[2]>200}var K_=new wn;K_.setAttribute("position",new Gt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var T2=new br(-1,1,1,-1,0,1);function zs(n,e,t={}){let i=new Ut({vertexShader:"varying vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:n,uniforms:e,defines:t,depthTest:!1,depthWrite:!1}),r=new wt(K_,i),s=new Mr;return r.frustumCulled=!1,s.add(r),{m:i,u:e,ir(o,a){o.setRenderTarget(a),o.render(s,T2)}}}var am=`
uniform sampler2D tProf; uniform vec4 uProy; uniform vec2 uCN;
float zDe(float d){ return uCN.x * uCN.y / (uCN.y - d * (uCN.y - uCN.x)); }
vec3 posDe(vec2 uv, float z){ return vec3((uv * 2.0 - 1.0 + uProy.zw) * z / uProy.xy, -z); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
`,A2=`
varying vec2 vUv; uniform vec2 uTam; uniform vec3 uRadio;
${am}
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
}`,E2=`
varying vec2 vUv; uniform sampler2D tAO; uniform vec2 uDir;
void main(){
  vec4 c = textureLod(tAO, vUv, 0.0); float s = c.r, w = 1.0;
  for (int i = 1; i < 5; i++) for (float g = -1.0; g < 2.0; g += 2.0) { vec4 q = textureLod(tAO, vUv + uDir * float(i) * g, 0.0); float k = exp(-abs(q.g - c.g) / (0.012 * c.g + 0.02)) * (1.0 - float(i) * 0.12); s += q.r * k; w += k; }
  gl_FragColor = vec4(s / w, c.g, 0.0, 1.0);
}`,J_=`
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
`,C2=`
varying vec2 vUv; ${am} ${J_}
void main(){
  // cada pixel chico junta cuatro grandes; pesan m\xE1s los desenfocados para que la orilla de lo n\xEDtido no deje halo
  ivec2 p = ivec2(gl_FragCoord.xy) * 2, t = textureSize(tColor, 0) - 1; vec3 c = vec3(0.0); float w = 0.0, k = 0.0, zz = 0.0, dd = 0.0;
  for (int i = 0; i < 4; i++) { ivec2 q = min(p + ivec2(i & 1, i >> 1), t); float d = texelFetch(tProf, q, 0).r, z = zDe(d), f = cocDe(z, d), m = 0.03 + abs(f); c += texelFetch(tColor, q, 0).rgb * m; w += m; k += f * m; zz += z * m; dd += (d >= 0.99999 ? 1.0 : 0.0) * m; }
  c /= w; gl_FragColor = vec4(conSombra(c, textureLod(tAO, vUv, 0.0).r, dd / w > 0.5 ? 1.0 : nieblaDe(posDe(vUv, zz / w))), k / w);
}`,R2=`
varying vec2 vUv; uniform sampler2D tPrevia; uniform vec2 uTam; uniform float uDisco;
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
void main(){
  vec4 c = textureLod(tPrevia, vUv, 0.0); vec3 s = c.rgb; float w = 1.0, cerca = 0.0, fi = ign(gl_FragCoord.xy) * 6.2831853, c0 = abs(c.a);
  for (int i = 0; i < MUESTRAS; i++) {
    float r = sqrt((float(i) + 0.5) / float(MUESTRAS)) * uDisco, a = float(i) * 2.39996323 + fi; vec4 q = textureLod(tPrevia, vUv + vec2(cos(a), sin(a)) * r / uTam, 0.0);
    float t = abs(q.a); if (q.a > c.a) t = min(t, c0 * 2.0); float m = smoothstep(r - 0.75, r + 0.75, t * uDisco); s += mix(s / w, q.rgb, m); w += 1.0; if (q.a < 0.0) cerca += m;
  }
  gl_FragColor = vec4(s / w, clamp(cerca / float(MUESTRAS) * 2.4, 0.0, 1.0));
}`,P2=`
varying vec2 vUv; uniform sampler2D tLente; uniform vec4 uReticula; uniform float uPix, uReticulaF, uReticulaT; ${am} ${J_}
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
}`,sr=[{dpr:2,ao:1,lente:1},{dpr:1.7,ao:1,lente:1},{dpr:1.4,ao:1,lente:1},{dpr:1.15,ao:1,lente:1},{dpr:1,ao:1,lente:0},{dpr:1,ao:0,lente:0},{dpr:.8,ao:0,lente:0}];function $h({lienzo:n,chico:e,mapa:t=e?2048:4096,sombraAMano:i=!1,reflejo:r=!0,nivel:s=0}){let o=new kh({canvas:n,antialias:!1,alpha:!0,powerPreference:"high-performance",stencil:!1});o.setClearColor(16777215,1),o.shadowMap.enabled=!0;let a=w2(o,i);o.shadowMap.type=a?Ps:cp,o.info.autoReset=!1;let l=new Mr,c=new Sn(30,1,.5,900),u=new xl(16777215,1);u.castShadow=!0,u.shadow.mapSize.set(t,t),u.shadow.bias=-5e-4,u.shadow.normalBias=.05,u.shadow.radius=2.6,l.add(u,u.target);let f=new jt(8,8,{type:hn});We.uReflejo.value=f.texture,We.uReflejoF.value=r?1:0;let h=()=>{let oe=new wi(8,8,Qn);return oe.minFilter=oe.magFilter=vt,oe},d=new jt(8,8,{type:hn,samples:4,depthTexture:h()}),g=(oe={})=>new jt(8,8,{type:hn,depthBuffer:!1,...oe}),x=g({format:hi,minFilter:vt,magFilter:vt}),p=g({format:hi,minFilter:vt,magFilter:vt}),m=g(),v=g(),S={tProf:{value:d.depthTexture},uProy:{value:new Ne},uCN:{value:new Te}},M={tColor:{value:d.texture},tAO:{value:x.texture},uMundo:{value:new Rt},uNiebla:{value:new Ne(1e4,2e4,0,0)},uCampo:{value:new Ne},uCampoF:{value:new Te(0,1)},uFocoZ:{value:new Ne(0,0,1e4,2e4)},uFuerza:{value:new Te(1.35,0)}},b=zs(A2,{...S,uTam:{value:new Te},uRadio:{value:new q(3,56,0)}},{CORTES:e?2:3,PASOS:e?4:5}),w=zs(E2,{tAO:{value:null},uDir:{value:new Te}}),_=zs(C2,{...S,...M}),y=zs(R2,{tPrevia:{value:m.texture},uTam:{value:new Te},uDisco:{value:12}},{MUESTRAS:e?26:44}),A={value:1},E={value:0},I={},D=(oe,fe)=>{var Se;return I[Se=`${oe}${fe}`]||(I[Se]=zs(P2,{...S,...M,tLente:{value:v.texture},uReticula:We.uReticula,uPix:We.uPix,uReticulaF:A,uReticulaT:E},{...oe?{CON_AO:1}:{},...fe?{CON_LENTE:1}:{}}))},C={r:o,escena:l,cam:c,sol:u,espejo:f,rt:d,W:0,H:0,dpr:1,vertical:0,nivel:s,porEquipo:a,pasos:sr.length,ocultos:[],fondoEntero:E,lente:{cerca:[0,0],lejos:[1e4,2e4],disco:.012},contacto:{radio:3,px:56,fuerza:1.35},medir(){let oe=C.W=n.clientWidth||1,fe=C.H=n.clientHeight||1,Se=sr[C.nivel],V=e?19e5:52e5,te=C.dpr=Math.min(devicePixelRatio||1,Se.dpr,Math.sqrt(V/(oe*fe)));o.setPixelRatio(te),o.setSize(oe,fe,!1);let Q=n.width,le=n.height,ee=Math.max(1,Q>>1),he=Math.max(1,le>>1);d.setSize(Q,le),We.uRes.value.set(Q,le);for(let de of[x,p,m,v])de.setSize(ee,he);f.setSize(r?ee:1,r?he:1),b.u.uTam.value.set(ee,he),y.u.uTam.value.set(ee,he),c.aspect=oe/fe;let Ue=Et((c.aspect-.72)/.58);C.vertical=1-Ue*Ue*(3-2*Ue),We.uPix.value=te,We.uReticula.value.z=24*te},apuntar(oe){c.position.set(oe.px,oe.py,oe.pz),c.lookAt(oe.tx,oe.ty,oe.tz),c.fov=oe.fov,oe.near&&(c.near=oe.near,c.far=oe.far),oe.sx||oe.sy?c.setViewOffset(C.W,C.H,-oe.sx*C.W,-oe.sy*C.H,C.W,C.H):c.clearViewOffset(),c.updateProjectionMatrix(),c.updateMatrixWorld(),c.getWorldDirection(H);let fe=We.uReticula.value;fe.x=Math.round(-Math.atan2(H.x,-H.z)*n.height*.9)+n.width/2,fe.y=Math.round(-H.y*n.height*.9)+n.height/2},asolear(oe,fe,Se){let V=2*Se/t,te=u.shadow.camera;u.target.position.set(Math.round(oe/V)*V,0,Math.round(fe/V)*V),u.position.copy(u.target.position).addScaledVector(We.uSol.value,Se*2.1),te.right!==Se&&(te.left=te.bottom=-Se,te.right=te.top=Se,te.near=5,te.far=Se*4.2,te.updateProjectionMatrix())},pintar(oe=null){o.info.reset();let fe=sr[C.nivel];We.uReticula.value.w=0,r?ae():We.uReflejoF.value=0,o.setRenderTarget(d),o.render(l,c),o.shadowMap.autoUpdate=!0;let Se=c.projectionMatrix.elements;S.uProy.value.set(Se[0],Se[5],Se[8],Se[9]),S.uCN.value.set(c.near,c.far),M.uMundo.value.copy(c.matrixWorld),M.uNiebla.value.copy(We.uBruma.value),M.uCampo.value.copy(We.uFoco.value),M.uCampoF.value.copy(We.uFocoF.value);let V=C.lente;if(M.uFocoZ.value.set(V.cerca[0],V.cerca[1],V.lejos[0],V.lejos[1]),M.uFuerza.value.x=C.contacto.fuerza,b.u.uRadio.value.set(C.contacto.radio,C.contacto.px*C.dpr/2,0),fe.ao){b.ir(o,x);for(let te=0;te<2;te++){let[Q,le]=te?[p,x]:[x,p];w.u.tAO.value=Q.texture,w.u.uDir.value.set(te?0:1/x.width,te?1/x.height:0),w.ir(o,le)}}fe.lente&&V.disco>0&&(y.u.uDisco.value=V.disco*v.height,_.ir(o,m),y.ir(o,v)),D(fe.ao,fe.lente&&V.disco>0?1:0).ir(o,oe),o.setRenderTarget(null)},bajar(){if(C.nivel>=sr.length-1)return!1;let oe=C.dpr;do C.nivel++;while(C.nivel<sr.length-1&&sr[C.nivel].ao===sr[C.nivel-1].ao&&sr[C.nivel].lente===sr[C.nivel-1].lente&&Math.min(devicePixelRatio||1,sr[C.nivel].dpr)>=oe);return C.medir(),!0},subir(){return C.nivel<=0?!1:(C.nivel--,C.medir(),!0)},esperar(){let oe=o.getContext(),fe=new Uint8Array(4);oe.readPixels(0,0,1,1,oe.RGBA,oe.UNSIGNED_BYTE,fe)}},N=new Sn,H=new q,Y=new q,z=new q,Z=new q,X=new Rt;function ae(){if(We.uReflejoF.value<.01)return;N.near=c.near,N.far=c.far,N.position.set(c.position.x,-c.position.y,c.position.z),c.matrixWorld.extractBasis(Y,z,Z),Y.y*=-1,z.set(-z.x,z.y,-z.z),Z.y*=-1,X.makeBasis(Y,z,Z),N.quaternion.setFromRotationMatrix(X),N.updateMatrixWorld(),N.projectionMatrix.copy(c.projectionMatrix),N.projectionMatrix.elements[9]*=-1,N.projectionMatrixInverse.copy(N.projectionMatrix).invert();let oe=C.ocultos.map(fe=>fe.visible);We.uEspejo.value=1,C.ocultos.forEach(fe=>{fe.visible=!1}),o.setRenderTarget(f),o.clear(),o.render(l,N),o.shadowMap.autoUpdate=!1,We.uEspejo.value=0,C.ocultos.forEach((fe,Se)=>{fe.visible=oe[Se]})}return C}function Kh(n){let e={x:0,y:0,sx:0,sy:0,dentro:0,f:0,rayo:new q(0,0,-1),ojo:n.position};return e.mover=t=>{let i=1-Math.exp(-t*4.2);e.sx+=(e.x*e.dentro-e.sx)*i,e.sy+=(e.y*e.dentro-e.sy)*i,e.f=Mt(e.dentro,e.f,Math.exp(-t*9))},e.lanzar=()=>e.rayo.set(e.x,e.y,.5).unproject(n).sub(n.position).normalize(),e.toca=(t,i)=>{let r=t===1?e.rayo.y:e.rayo.z,s=t===1?n.position.y:n.position.z,o=(i-s)/r;return o>0&&isFinite(o)?[n.position.x+e.rayo.x*o,n.position.y+e.rayo.y*o,n.position.z+e.rayo.z*o,o]:null},e}var Q_=`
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
`,ev=`
#ifdef USE_INSTANCING
  attribute vec4 aInst; uniform vec2 uCrece;
  float crecer(mat4 M){ float t = clamp((M[3].z - uCrece.x) / uCrece.y - aInst.w * 0.9, 0.0, 1.0); float q = t - 1.0; return t <= 0.0 ? 0.0 : 1.0 + 2.4 * q * q * q + 1.4 * q * q; }
#endif
`,tv=`
#include <common>
#include <shadowmap_pars_vertex>
attribute vec2 aUv; attribute vec4 aCol, aMat;
varying vec2 vU; varying vec4 vC; flat varying vec4 vM; varying vec3 vN, vW; varying float vBrillo;
#ifdef USE_INSTANCING
  flat varying vec4 vInst;
#endif
${Q_}
${ev}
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
}`,I2=`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
${di}
${Tr}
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
${Bt?`    t = mix(t, texture2D(uMascara, vU / vec2(42.0, 9.0)).r, lejos); d = mix(d, mix(0.12, 0.94, t), lejos);   // desde el aire los puntos ya no se distinguen: letra lisa y sin escalones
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
}`,D2=`
#include <common>
${Q_}
${ev}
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
}`,L2="void main(){ gl_FragColor = vec4(1.0); }",nv=new Te(-9999,1);function ta({piezas:n=null,dos:e=!1,crece:t=nv}={}){let i={};return n&&(i.PIEZAS=1),new Ut({vertexShader:tv,fragmentShader:I2,defines:i,lights:!0,side:e?Ti:Qi,uniforms:fi({uPiezas:{value:n},uLuces:{value:1},uOpaco:{value:1},uCrece:{value:t},uLetra:{value:new Ne(0,0,0,0)},uLetraC:{value:new q(.0085,.03,.078)}})})}function na(n=null,e=nv){let t={};return n&&(t.PIEZAS=1),new Ut({vertexShader:D2,fragmentShader:L2,defines:t,uniforms:{uPiezas:{value:n},uCrece:{value:e}}})}function kl(n=null){let e={};return n&&(e.PIEZAS=1),new Ut({vertexShader:tv,defines:e,lights:!0,transparent:!0,depthWrite:!1,uniforms:fi({uPiezas:{value:n}}),fragmentShader:`
#include <common>
${di}
${Tr}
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
}`})}var Jh=class{constructor(e){this.n=e,this.d=new Float32Array(e*16),this.tex=new li(this.d,4,e,fn,yn),this.tex.minFilter=this.tex.magFilter=vt,this.tex.needsUpdate=!0;for(let t=0;t<e;t++)this.pon(t,null)}pon(e,t,i=0,r=0,s=0,o=0,a=0,l=0,c=1,u=1,f=0,h=c){let d=e*16,g=this.d,x=Math.cos(a),p=Math.sin(a),m=Math.cos(o),v=Math.sin(o),S=Math.cos(l),M=Math.sin(l),b=(x*S+p*v*M)*c,w=(-x*M+p*v*S)*h,_=p*m*c,y=m*M*c,A=m*S*h,E=-v*c,I=(-p*S+x*v*M)*c,D=(p*M+x*v*S)*h,C=x*m*c,N=t?t[0]:0,H=t?t[1]:0,Y=t?t[2]:0;g[d]=b,g[d+1]=w,g[d+2]=_,g[d+3]=N+i-(b*N+w*H+_*Y),g[d+4]=y,g[d+5]=A,g[d+6]=E,g[d+7]=H+r-(y*N+A*H+E*Y),g[d+8]=I,g[d+9]=D,g[d+10]=C,g[d+11]=Y+s-(I*N+D*H+C*Y),g[d+12]=u,g[d+13]=f}lista(){this.tex.needsUpdate=!0}};var iv=14.2,es=1.22,ra=iv-1.1;function ia(n,e,t,i,r=.51,s=.56,o=1){n.cil(e-s/2,t,i,r,s,"x",20,{c:B.goma,g:.06});let a=o>0?e+s/2:e-s/2;n.cil(o>0?a:a-.03,t,i,r*.58,.03,"x",16,{c:B.aceroClaro,g:.6}),n.cil(o>0?a:a-.08,t,i,r*.24,.08,"x",10,{c:B.acero,g:.6})}function Qh(n,{puertas:e=!0}={}){let t=iv,i=1.3,r=1.08,s=4.12,o={c:B.blanco,g:.45,seg:2.2};n.cuad([-i,r,0],[-i,r,t],[-i,s,t],[-i,s,0],{...o,p:ht.TRAILER}),n.cuad([i,r,t],[i,r,0],[i,s,0],[i,s,t],{...o,p:ht.TRAILER}),n.cuad([-i,s,0],[-i,s,t],[i,s,t],[i,s,0],{...o,p:ht.TRAILER}),n.cuad([-i,r,t],[i,r,t],[i,s,t],[-i,s,t],o);for(let a of[-1,1])n.caja(a*i,r-.1,0,a*(i+.02),r+.16,t,{c:B.tinta}),n.caja(a*i,s-.12,0,a*(i+.02),s,t,{c:B.aceroClaro}),n.caja(a*i,r+.16,0,a*(i+.015),r+.27,t,{c:B.amarillo}),n.caja(a*(i-.04),r,-.02,a*(i+.03),s,.1,{c:B.aceroClaro}),n.caja(a*(i-.04),r,t-.1,a*(i+.03),s,t+.03,{c:B.aceroClaro}),n.caja(a*(i-.05),.42,4.4,a*i,r-.08,10.6,{c:B.hueso,g:.4,seg:0});if(Nt.logo&&(n.calca([i+.022,1.7,9.6],[i+.022,1.7,4.6],[i+.022,3.3,4.6],[i+.022,3.3,9.6],Nt.logo,{c:B.blanco,g:.4}),n.calca([-i-.022,1.7,4.6],[-i-.022,1.7,9.6],[-i-.022,3.3,9.6],[-i-.022,3.3,4.6],Nt.logo,{c:B.blanco,g:.4})),n.caja(-i,r-.12,0,i,r,t,{c:B.tinta,seg:2.2}),n.cuad([-i+.05,es,0],[i-.05,es,0],[i-.05,es,t-.1],[-i+.05,es,t-.1],{c:B.madera,e:.1}),n.caja(-i,r-.1,-.06,i,es,.06,{c:B.aceroClaro}),n.caja(-i,s-.14,-.05,i,s,.06,{c:B.aceroClaro}),e)for(let a of[-1,1]){n.cuad([a>0?i-.05:-.01,es,-.02],[a>0?.01:-i+.05,es,-.02],[a>0?.01:-i+.05,s-.14,-.02],[a>0?i-.05:-.01,s-.14,-.02],{c:B.blanco,p:ht.TRAILER,g:.4});for(let l of[.32,.88])n.cil(a*l,es,-.07,.022,2.7,"y",6,{c:B.acero})}for(let a of[-1,1])n.caja(a*1.18,r-.34,-.06,a*.92,r-.2,0,{c:"#ff3b2e",e:.7}),n.caja(a*1.25,.45,.05,a*1.12,r-.1,.18,{c:B.acero});n.caja(-1.2,.42,0,1.2,.56,.14,{c:B.amarillo,p:ht.RIESGO,q:6});for(let a of[1.6,2.95])for(let l of[-1,1])ia(n,l*1,.51,a,.51,.58,l);n.caja(-.5,.62,1,.5,r-.1,3.7,{c:B.goma});for(let a of[-1,1])n.caja(a*.86,.12,t-3.5,a*.72,r-.1,t-3.34,{c:B.acero}),n.caja(a*.98,.03,t-3.6,a*.6,.12,t-3.24,{c:B.acero})}function ef(n,{color:e=B.tinta2}={}){let t={c:e,g:.75},i=5.3;n.caja(-.45,.62,-1.35,.45,.95,4.9,{c:B.goma}),n.cil(0,.95,0,.55,.12,"y",16,{c:B.goma});let r=[[1.25,.95],[1.25,3.55],[1.55,3.92],[2.3,3.98],[2.95,3.62],[3.42,2.38],[3.5,2.28],[3.5,.95]];n.perfil(r,"zy",0,0,{...t,cantos:{4:{c:B.noche,g:1}}},[1.22,1.22,1.02,.96,1.02,1.12,1.16,1.2]);let s=[[3.45,.95],[3.45,2.26],[4.3,2.14],[4.98,1.88],[5.2,1.55],[5.24,.8],[3.6,.8]];n.perfil(s,"zy",0,0,t,[1,.98,.9,.8,.78,.82,1]),n.perfil([[1.25,3.5],[1.25,4.06],[1.5,4.06],[2.65,3.86],[2.9,3.6]],"zy",-.98,.98,t);for(let o of[-1,1])n.caja(o*1.24,1,.72,o*1.2,3.9,1.3,t),n.perfil([[2.28,2.3],[2.28,3.22],[2.86,3.22],[3.2,2.38],[3.2,2.3]],"zy",o*1.1,o*1.215,{c:B.noche,g:1,canto:!1}),n.caja(o*1.215,1.2,2.2,o*1.222,3.4,2.23,{c:B.noche}),n.caja(o*1.215,2,2.4,o*1.235,2.05,2.62,{c:B.aceroClaro}),n.caja(o*1.22,1.02,1.3,o*1.235,1.12,3.4,{c:B.amarillo}),n.perfil([[3.38,.82],[3.46,1.2],[3.74,1.5],[4.24,1.55],[4.64,1.36],[4.92,.82],[4.72,.82],[4.56,1.12],[4.2,1.28],[3.82,1.24],[3.62,.82]],"zy",o*.74,o*1.24,t),n.caja(o*1.2,.36,1.1,o*1.12,.98,3.4,t),n.cil(o*.86,.66,1.15,.3,1.5,"z",14,{c:B.aceroClaro,g:.8}),n.caja(o*.86,1.02,4.98,o*.52,1.24,5.27,{c:"#fff7e2",e:1}),n.caja(o*.86,.94,4.96,o*.5,1,5.26,{c:B.naranja,e:.8}),n.caja(o*1.52,2.35,3.12,o*1.34,3.05,3.24,{c:B.noche,g:.8}),n.caja(o*1.4,2.95,3.15,o*1.12,2.99,3.2,{c:B.noche}),n.cil(o*1.08,1,.98,.09,3.2,"y",10,{c:B.aceroClaro,g:.9}),ia(n,o*1.02,.51,4.14,.51,.34,o),ia(n,o*.98,.51,.62,.51,.58,o),ia(n,o*.98,.51,-.72,.51,.58,o),n.perfil([[-1.3,.62],[-1.22,1.1],[.62,1.12],[1.18,1.1],[1.24,.62],[1.16,.98],[-1.14,.98]],"zy",o*.7,o*1.27,{c:B.goma});n.caja(-.5,.92,5.2,.5,1.72,5.27,{c:B.noche});for(let o=1;o<1.7;o+=.13)n.caja(-.47,o,5.27,.47,o+.035,5.29,{c:B.aceroClaro});n.perfil([[4.95,.36],[4.95,.86],[5.3,.86],[5.4,.62],[5.33,.36]],"zy",-1.18,1.18,{c:B.aceroClaro,g:.8}),n.caja(-1.14,.25,4.95,1.14,.36,5.29,{c:B.noche}),n.caja(-.52,.45,5.3,.52,.67,5.408,{c:B.noche});for(let o of[-1,1])n.caja(o*1.02,.5,5.3,o*.74,.64,5.405,{c:"#fff7e2",e:.9});n.caja(-1,3.47,2.98,1,3.6,3.24,t),n.viga([0,3.5,3],[0,2.4,3.42],.05,.05,{c:B.tinta});for(let o of[-1,1])n.viga([o*.12,2.42,3.44],[o*.66,2.86,3.27],.03,.03,{c:B.goma});for(let o of[-.6,-.3,0,.3,.6])n.caja(o-.05,4.05,1.52,o+.05,4.11,1.62,{c:B.naranja,e:1})}function rv(n){n.perfil([[-1.15,.35],[-1.2,1.05],[-.7,1.12],[-.3,.72],[.3,.72],[.55,1.15],[.75,1.15],[.8,.3]],"zy",-.55,.55,{c:B.amarillo,g:.5}),n.caja(-.5,.2,-1.05,.5,.45,.85,{c:B.tinta});for(let e of[-1,1])n.viga([e*.5,1.1,-.72],[e*.46,2.1,-.5],.07,.07,{c:B.tinta}),n.viga([e*.5,1.1,.68],[e*.46,2.1,.32],.07,.07,{c:B.tinta}),ia(n,e*.52,.28,.55,.28,.2,e),ia(n,e*.5,.23,-.72,.23,.18,e),n.caja(e*.36,.1,.84,e*.26,2.5,.98,{c:B.tinta});n.caja(-.5,2.08,-.55,.5,2.14,.4,{c:B.tinta}),n.caja(-.22,.72,-.3,.22,.82,.12,{c:B.tinta}),n.caja(-.22,.82,-.36,.22,1.35,-.26,{c:B.tinta})}function sv(n,e=!0){n.caja(-.45,.1,.98,.45,.6,1.04,{c:B.acero});for(let t of[-1,1])n.caja(t*.3,.06,1,t*.18,.11,2.1,{c:B.acero});e&&tf(n,0,.11,1.62)}function tf(n,e,t,i,{alto:r=1.15,c:s=B.madera}={}){for(let o of[-.5,0,.5])n.caja(e+o-.05,t,i-.5,e+o+.05,t+.1,i+.5,{c:"#b98f5b"});n.caja(e-.6,t+.1,i-.5,e+.6,t+.15,i+.5,{c:"#b98f5b"}),n.caja(e-.55,t+.15,i-.46,e+.55,t+.15+r,i+.46,{c:s,p:ht.CARTON,q:11,g:.1})}var ov=2.28,rf=ra-ov,nf=.1;function sf(n,e,t,i,r,s){let o=[n[0]+Math.sin(e)*r,n[1]+Math.cos(e)*r],a=[t[0]-Math.sin(i)*s,t[1]-Math.cos(i)*s],l=[];for(let c=0;c<=400;c++){let u=c/400,f=1-u;l.push([0,1].map(h=>f*f*f*n[h]+3*f*f*u*o[h]+3*f*u*u*a[h]+u*u*u*t[h]))}return l}function of(n,e){let t=[],i=0,[r,s]=n[0],o=null;for(let a=1;a<n.length;a++){let[l,c]=n[a],u=l-r,f=c-s,h=Math.hypot(u,f);if(h<1e-6)continue;let d=Math.atan2(u,f);if(o!==null)for(;d-o>Math.PI;)d-=2*Math.PI;if(o!==null)for(;d-o<-Math.PI;)d+=2*Math.PI;o=d;for(let g=nf-i;g<=h;g+=nf)t.push({x:r+u*g/h,z:s+f*g/h,h:o,c:e}),e+=nf*Math.sin(o-e)/rf;i=(i+h)%nf,r=l,s=c}return t}function av(n){return(e,t)=>{for(let i of n)if(e>i.x0&&e<i.x1&&t>=i.z-.5&&t<i.z+Mn)return-Nl*(1-Math.max(0,t-i.z)/Mn);return 0}}function sa(n,e,t){let i=Math.sin(e.h),r=Math.cos(e.h),s=t(e.x,e.z),o=t(e.x+i*4.14,e.z+r*4.14);n.tractor.rotation.order=n.caja.rotation.order="YXZ",n.tractor.position.set(e.x,s,e.z),n.tractor.rotation.set(-Math.atan2(o-s,4.14),e.h,0);let a=Math.sin(e.c),l=Math.cos(e.c),c=e.x-a*rf,u=e.z-l*rf,f=t(c,u),h=Math.atan2(s-f,rf);return n.caja.position.set(e.x-a*ra,f-Math.tan(h)*ov,e.z-l*ra),n.caja.rotation.set(-h,e.c,0),[e.x-a*5.6,e.z-l*5.6,a,l]}var cv=`
uniform sampler2D tA, tB; uniform vec4 uPoseA, uPoseB, uCambio, uModo; uniform vec4 uCaja;
vec4 azar(ivec2 k){ vec4 p = fract(vec4(k.xyxy) * vec4(0.1031, 0.1030, 0.0973, 0.1099)); p += dot(p, p.wzxy + 33.33); return fract((p.xxyz + p.yzzw) * p.zywx); }
// cu\xE1ndo cambia de figura: una ola que corre a lo ancho, a lo alto o al azar (uModo: por x de salida, por x de llegada, por altura de llegada, al azar)
float turno(vec4 a, vec4 b, vec4 q){ return clamp(dot(uModo, vec4((a.x - uCaja.x) / uCaja.y, (b.x - uCaja.x) / uCaja.y, b.y / uCaja.z, q.w)) + 0.02, 0.01, 0.96); }
float gordo(vec4 p, vec4 P){ return p.w > 0.0 ? p.w * P.z : -p.w; }        // el radio crece con la figura
vec3 posar(vec4 p, vec4 P){
  if (p.w <= 0.0) return p.xyz;                                          // las que se quedan en el piso no giran con la figura
  vec2 g = p.xz - vec2(0.0, uCaja.w); float c = cos(P.x), s = sin(P.x); vec3 q = vec3(g.x * c + g.y * s, p.y * P.z + P.y, uCaja.w - g.x * s + g.y * c); q.x = q.x * P.z + P.w;
  return q + vec3(0.0, sin(uTiempo * 1.1 + p.x * 0.35) * 0.035, sin(uTiempo * 0.8 + p.x * 0.25 + p.y * 0.4) * 0.07);
}
`,N2=`precision highp float; precision highp int; precision highp sampler2D;
layout(location = 0) out vec4 oD; layout(location = 1) out vec4 oV;
uniform sampler2D tD, tV; uniform float uTiempo, uDt; uniform vec3 uOjo, uRayo, uDedoV; uniform vec4 uTecho, uDedo, uIman, uGolpe; uniform vec2 uGolpeR, uImanR; uniform vec4 uTr[2]; uniform vec2 uTrV[2];
${cv}
void main(){
  ivec2 k = ivec2(gl_FragCoord.xy); vec4 D = texelFetch(tD, k, 0), W = texelFetch(tV, k, 0), a = texelFetch(tA, k, 0), b = texelFetch(tB, k, 0), q = azar(k);
  vec3 d = D.xyz, v = W.xyz; float h = D.w, calor = W.w, tu = turno(a, b, q), s0 = step(tu, uCambio.y), s1 = step(tu, uCambio.x), r = mix(gordo(a, uPoseA), gordo(b, uPoseB), s1), dt = uDt;
  vec3 pa = posar(a, uPoseA), pb = posar(b, uPoseB), o = mix(pa, pb, s1);
  if (s0 != s1) { d += mix(pa, pb, s0) - o; float l = length(d); v += vec3((q.x - 0.5) * 7.0, uCambio.z * (0.55 + q.y) * min(1.0, l * 0.12), uCambio.w * (0.4 + q.z)) ; calor = max(calor, 0.75 * step(q.w, 0.22)); }
  vec3 p = o + d; float ll = length(d), suelto = min(h, 1.0), amarre = (1.0 - suelto) * (1.0 - suelto);

  // resorte a su lugar: fuerte cerca, con tope de lejos, y un remolino mientras viaja
  float kr = mix(38.0, 74.0, q.x); vec3 f = -d * kr / (1.0 + ll * 0.34) * amarre;
  f += vec3(-d.z, 0.0, d.x) * 2.6 / (1.0 + ll * 0.18) * amarre * smoothstep(0.6, 4.0, ll);
  f += vec3(0.0, 1.0, 0.0) * smoothstep(3.0, 14.0, ll) * 26.0 * amarre * step(p.y, 9.0);
  f -= v * mix(mix(5.4, 7.6, q.y), 0.35, suelto); f.y -= 24.0 * suelto;

  // el cursor: aparta las esferas de la l\xEDnea de la mirada y las arrastra un poco
  vec3 w = p - uOjo; float t = dot(w, uRayo); vec3 e = w - uRayo * t; float g = exp(-dot(e, e) / (uDedo.y * uDedo.y)) * uDedo.x * step(1.0, t);
  f += (normalize(e + vec3(0.0, 0.001, 0.0)) * 150.0 - uRayo * 95.0 * (0.4 + q.z) + uDedoV * 7.0) * g; calor = max(calor, smoothstep(0.10, 0.55, g));

  // dejar presionado: las jala y las pone a girar en una bola
  if (uIman.w > 0.0) {
    float l = distance(uIman.xyz, p), m = uIman.w * (1.0 - smoothstep(uImanR.x * 0.55, uImanR.x, l)), z = q.y * 2.0 - 1.0, an = q.z * 6.2831853 + uTiempo * 1.7, ra = sqrt(max(0.0, 1.0 - z * z)); vec3 e2 = vec3(ra * cos(an), z, ra * sin(an)); e2.xy = vec2(e2.x * 0.93 - e2.y * 0.37, e2.x * 0.37 + e2.y * 0.93);
    vec3 c = uIman.xyz + e2 * uImanR.y * pow(q.x, 0.3333) - p; f = mix(f, c * mix(46.0, 78.0, q.w) / (1.0 + length(c) * 0.24) - v * 6.2, m); h = max(h, m * 0.9); calor = max(calor * (1.0 - m * 0.2), m * step(abs(z), 0.15));
  }
  // clic: una onda que empuja al pasar
  if (uGolpe.w > 0.0) { vec3 c = p - uGolpe.xyz; float l = length(c); if (l < uGolpeR.y && l >= uGolpeR.x) { float m = uGolpe.w * exp(-l * 0.13); v += (normalize(c + vec3(0.0, 0.5, 0.55)) * (12.0 + 11.0 * q.x) + vec3(q.y - 0.5, q.z * 0.8, q.w - 0.5) * 9.0) * m; h = max(h, (0.7 + 0.75 * q.z) * min(1.0, m * 1.5)); calor = max(calor, m * step(q.w, 0.45)); } }

  float te = dot(p - uOjo, uTecho.xyz) + 0.35; if (uTecho.w > 0.0 && te > 0.0) { f -= uTecho.xyz * te * 150.0; v -= uTecho.xyz * max(0.0, dot(v, uTecho.xyz)) * min(1.0, dt * 46.0); }
  v += f * dt; float vm = length(v); if (vm > 46.0) v *= 46.0 / vm; d += v * dt; p = o + d;

  // tr\xE1ilers: caja que empuja hacia los lados, hacia arriba y hacia adelante
  for (int i = 0; i < 2; i++) {
    vec4 u = uTr[i]; vec2 c = p.xz - u.xy; float l = c.x * u.z + c.y * u.w, s = -c.x * u.w + c.y * u.z; vec3 m = vec3(uTrV[i].y, 4.35, 1.55) + r; float y = p.y; if (abs(l) < m.x - 1.0 && abs(s) < m.z && y >= m.y - 0.3 && h < 0.2) h = 0.35 + 0.75 * q.y;
    if (abs(l) < m.x && abs(s) < m.z && y < m.y) {
      float ps = m.z - abs(s), pl = m.x - l, py = m.y - y; vec3 lado = vec3(-u.w, 0.0, u.z) * (s < 0.0 ? -1.0 : 1.0), al = vec3(u.z, 0.0, u.w), n = ps < py ? lado : vec3(0.0, 1.0, 0.0); float pe = min(ps, py);
      if (l > m.x - 1.2 && pl < 1.2) { n = normalize(al * 0.8 + lado * 0.7 + vec3(0.0, 0.5, 0.0)); pe = pl; }
      d += n * pe * 0.9; float vn = dot(v, n), em = uTrV[i].x * (0.55 + 0.6 * q.x); v += n * max(0.0, em * 0.62 - vn) + al * uTrV[i].x * 0.28 * q.y + vec3(0.0, em * 0.42 * q.z, 0.0) * step(h, 0.6); h = max(h, 0.75 + 0.7 * q.y); calor = max(calor, step(q.w, 0.35)); p = o + d;
    }
  }
  // piso: rebota y rueda
  if (p.y < r) { d.y += r - p.y; if (v.y < 0.0) v.y *= -mix(0.30, 0.52, q.x); v.xz *= exp(-dt * 2.2); if (abs(v.y) < 0.6) v.y = 0.0; }
  h = max(0.0, h - dt / mix(0.75, 1.5, q.z)); calor = max(0.0, calor - dt * mix(0.55, 1.3, q.x));
  oD = vec4(d, h); oV = vec4(v, calor);
}`,lv=`
uniform sampler2D tD, tV, cA, cB, nA, nB; uniform int uAncho; varying vec4 vNo; varying float vQuieta; varying vec2 vL;
${cv}
vec3 lugar(out float r, out vec3 col, out vec4 no, out float quieta){
  ivec2 k = ivec2(gl_InstanceID % uAncho, gl_InstanceID / uAncho); vec4 D = texelFetch(tD, k, 0), W = texelFetch(tV, k, 0), a = texelFetch(tA, k, 0), b = texelFetch(tB, k, 0), q = azar(k); float tu = turno(a, b, q), s = step(tu, uCambio.x), m = smoothstep(tu, tu + 0.16, uCambio.x);
  r = mix(gordo(a, uPoseA), gordo(b, uPoseB), m); col = mix(texelFetch(cA, k, 0).rgb, texelFetch(cB, k, 0).rgb, m); col = pow(col, vec3(2.2)); col = mix(col, vec3(1.0, 0.50, 0.004), smoothstep(0.20, 0.34, W.w));
  vec4 P = s > 0.5 ? uPoseB : uPoseA; no = s > 0.5 ? texelFetch(nB, k, 0) : texelFetch(nA, k, 0); no.xyz = (no.xyz * 2.0 - 1.0) * 0.75; float c = cos(P.x), z = sin(P.x); no.xz = vec2(no.x * c + no.z * z, -no.x * z + no.z * c); quieta = exp(-length(D.xyz) * 1.6);
  return mix(posar(a, uPoseA), posar(b, uPoseB), s) + D.xyz;
}
`,F2=`
#include <common>
${di}
${Tr}
varying vec2 vQ; varying vec3 vCol, vC; varying float vS, vR, vSuave, vQuieta; varying vec4 vNo; varying vec2 vL; uniform mat4 projectionMatrix; uniform mat4 directionalShadowMatrix[1];
#ifdef SHADOWMAP_TYPE_PCF
  uniform sampler2DShadow directionalShadowMap[1];
#else
  uniform sampler2D directionalShadowMap[1];
#endif
float sombraAqui(vec3 w){
  vec4 s = directionalShadowMatrix[0] * vec4(w, 1.0); s.xyz /= s.w; if (s.x < 0.0 || s.x > 1.0 || s.y < 0.0 || s.y > 1.0 || s.z > 1.0) return 1.0;
  #ifdef SHADOWMAP_TYPE_PCF
    vec2 t = 1.1 / vec2(textureSize(directionalShadowMap[0], 0)); float a = 0.0;
    a += textureLod(directionalShadowMap[0], vec3(s.xy + t * vec2(0.9, 0.4), s.z), 0.0); a += textureLod(directionalShadowMap[0], vec3(s.xy + t * vec2(-0.4, 0.9), s.z), 0.0); a += textureLod(directionalShadowMap[0], vec3(s.xy + t * vec2(-0.9, -0.4), s.z), 0.0); a += textureLod(directionalShadowMap[0], vec3(s.xy + t * vec2(0.4, -0.9), s.z), 0.0); return a * 0.25;
  #else
    return step(s.z, textureLod(directionalShadowMap[0], s.xy, 0.0).r);
  #endif
}
void main(){
  float d = length(vQ), a = fwidth(d), al = 1.0 - smoothstep(1.0 - a * 1.2, 1.0, d); if (al < 0.02) discard;
  float z = sqrt(max(0.0, 1.0 - min(d * d, 0.985))); vec3 X = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), Y = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 V = normalize(cameraPosition - vC), N = normalize(X * vQ.x + Y * vQ.y + V * z), w = vC + N * vR;
  float oc = mix(1.0, clamp(vNo.w + dot(N, vNo.xyz), 0.0, 1.0), vQuieta), piso = smoothstep(0.0, 0.6, w.y + 0.25);
  vec3 c = iluminar(vCol, N, V, (0.66 + 0.34 * smoothstep(-1.0, 0.5, N.y)) * oc * mix(0.7, 1.0, piso), sombraAqui(w + uSol * 0.10 + N * 0.03), 0.92);
  // el amarillo deja pasar algo de luz: as\xED la sombra se queda dorada y no se ve verdosa
  c += vCol * smoothstep(0.15, 0.6, vCol.r - vCol.b) * 0.30 * oc * (0.62 + 0.38 * N.y);
  c = mix(c, fondo(vC), bruma(vC)); gl_FragColor = vec4(c, al);
  vec4 cp = projectionMatrix * viewMatrix * vec4(w, 1.0); gl_FragDepth = cp.z / cp.w * 0.5 + 0.5;
  #include <colorspace_fragment>
}`;function uv(n,{TX:e,TY:t,z:i=48,ancho:r=30,alto:s=10}){let o=()=>new jt(e,t,{count:2,type:hn,format:fn,minFilter:vt,magFilter:vt,depthBuffer:!1}),a=[o(),o()],l=0,c={tA:{value:null},tB:{value:null},uPoseA:{value:new Ne(0,0,1,0)},uPoseB:{value:new Ne(0,0,1,0)},uCambio:{value:new Ne(0,0,0,0)},uModo:{value:new Ne(.7,0,0,.2)},uCaja:{value:new Ne(-r/2,r,s,i)},tD:{value:null},tV:{value:null}},u={...c,uTiempo:{value:0},uDt:{value:0},uOjo:{value:new q},uRayo:{value:new q(0,0,-1)},uDedoV:{value:new q},uTecho:{value:new Ne(0,1,0,0)},uDedo:{value:new Ne(0,1.5,0,0)},uIman:{value:new Ne(0,0,0,0)},uImanR:{value:new Te(8,2.6)},uGolpe:{value:new Ne(0,0,0,0)},uGolpeR:{value:new Te(0,0)},uTr:{value:[new Ne(0,9999,1,0),new Ne(0,9999,1,0)]},uTrV:{value:[new Te,new Te]}},f=new wn;f.setAttribute("position",new Gt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let h=new wt(f,new Ho({glslVersion:Pl,vertexShader:"in vec3 position; void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:N2,uniforms:u,depthTest:!1,depthWrite:!1})),d=new Mr,g=new br(-1,1,1,-1,0,1);h.frustumCulled=!1,d.add(h);let x={...c,cA:{value:null},cB:{value:null},nA:{value:null},nB:{value:null},uAncho:{value:e}},p=Ol();p.instanceCount=e*t;let m=new wt(p,new Ut({lights:!0,uniforms:fi(x),alphaToCoverage:!0,...rm,fragmentShader:F2,vertexShader:Xh+lv+`
void main(){ float r, q; vec3 col; vec4 no; vec3 w = lugar(r, col, no, q); vCol = col; vNo = no; vQuieta = q; vS = 1.0; vL = vec2(0.0); poner(w, r); }`}));m.frustumCulled=!1,m.castShadow=m.receiveShadow=!0,m.customDepthMaterial=new Ut({uniforms:fi(x,!1),side:2,fragmentShader:"varying vec2 vQ; void main(){ if (dot(vQ, vQ) > 1.0) discard; gl_FragColor = vec4(1.0); }",vertexShader:`#include <common>
${di}
varying vec2 vQ;
${lv}
void main(){ float r, q; vec3 col; vec4 no; vec3 w = lugar(r, col, no, q); vec4 mv = viewMatrix * vec4(w, 1.0); mv.xy += position.xy * r; vQ = position.xy; vNo = no; vQuieta = q; vL = vec2(0.0); gl_Position = projectionMatrix * mv; }`});let v={malla:m,u,com:c,actual:null,sig:null,avance:0,dura:1.4,poner(S){v.actual=S,c.tA.value=c.tB.value=S.pos,x.cA.value=x.cB.value=S.col,x.nA.value=x.nB.value=S.nor,c.uCambio.value.set(0,0,0,0),v.sig=null},cambiar(S,{modo:M=[.72,0,0,.2],dura:b=1.4,sube:w=9,frente:_=5}={}){return v.sig?!1:(v.sig=S,v.dura=b,v.avance=0,c.tB.value=S.pos,x.cB.value=S.col,x.nB.value=S.nor,c.uModo.value.set(...M),c.uCambio.value.set(0,0,w,_),!0)},limpiar(){for(let S of a)n.setRenderTarget(S),n.setClearColor(0,0),n.clear();n.setRenderTarget(null),n.setClearColor(16777215,1)},mover(S,M,b){let w=Math.min(4,Math.max(1,Math.ceil(S/.0095))),_=S/w;u.uDt.value=_;for(let y=0;y<w;y++){if(v.sig){let E=c.uCambio.value;E.y=E.x,v.avance=Math.min(1,v.avance+_/v.dura),E.x=v.avance}u.uTiempo.value=M-S+_*(y+1),b?.(_,y,w),c.tD.value=a[l].textures[0],c.tV.value=a[l].textures[1],l^=1;let A=n.autoClear;n.autoClear=!1,n.setRenderTarget(a[l]),n.render(d,g),n.autoClear=A,v.sig&&v.avance>=1&&(c.uPoseA.value.copy(c.uPoseB.value),v.poner(v.sig))}n.setRenderTarget(null),c.tD.value=a[l].textures[0],c.tV.value=a[l].textures[1]},est:a};return v}function af(n,{x0:e,z0:t,ancho:i,largo:r,celda:s=.6,vel:o=11}){let a=Math.round(i/s),l=Math.round(r/s),c=()=>new jt(a,l,{type:hn,format:hi,minFilter:qt,magFilter:qt,wrapS:Hn,wrapT:Hn,depthBuffer:!1}),u=[c(),c()],f=0,h=0,d={tO:{value:null},uDt:{value:1/60},uK:{value:(o/s)**2},uDedo:{value:new Ne(0,0,0,2)},uGota:{value:new Ne(0,0,0,3)},uAuto:We.uAuto,uAutoV:{value:[0,0,0,0,0,0]},uPlano:We.uPlano,uPlanoR:We.uPlanoR,uR:{value:new Ne(e,t,i,r)},uPx:{value:new Te(1/a,1/l)}},g=zs(`
varying vec2 vUv; uniform sampler2D tO, uPlano; uniform vec4 uPlanoR, uR, uDedo, uGota, uAuto[6]; uniform float uAutoV[6]; uniform vec2 uPx; uniform float uDt, uK;
float libre(vec2 w){ return smoothstep(0.3, 0.6, textureLod(uPlano, (w - uPlanoR.xy) / uPlanoR.zw, 0.0).a); }
void main(){
  vec2 w = uR.xy + vUv * uR.zw, c = textureLod(tO, vUv, 0.0).rg; float lap = 0.0;
  for (int i = 0; i < 4; i++) { vec2 o = i == 0 ? vec2(1, 0) : i == 1 ? vec2(-1, 0) : i == 2 ? vec2(0, 1) : vec2(0, -1), q = vUv + o * uPx; lap += (textureLod(tO, q, 0.0).r - c.r) * libre(uR.xy + q * uR.zw); }
  float v = (c.g + (lap * uK - c.r * 1.4) * uDt) * exp(-uDt * 1.15);
  vec2 d = w - uDedo.xy; v += uDedo.z * exp(-dot(d, d) / (uDedo.w * uDedo.w)) * uDt; d = w - uGota.xy; v += uGota.z * exp(-dot(d, d) / (uGota.w * uGota.w));
  for (int i = 0; i < 6; i++) { if (uAutoV[i] == 0.0) continue; vec4 a = uAuto[i]; vec2 e = w - a.xy; e = vec2(e.x * a.z + e.y * a.w, -e.x * a.w + e.y * a.z); float s = exp(-e.y * e.y / 3.2); v += uAutoV[i] * s * (exp(-pow((e.x - 11.0) / 2.2, 2.0)) * 1.1 - exp(-pow((e.x + 8.5) / 3.0, 2.0)) * 0.8) * uDt; }
  vec2 b = min(vUv, 1.0 - vUv); float orilla = smoothstep(0.0, 0.05, min(b.x, b.y)); gl_FragColor = vec4(clamp((c.r + v * uDt) * mix(0.94, 1.0, orilla), -1.5, 1.6), v * mix(0.94, 1.0, orilla), 0.0, 1.0);
}`,d);return We.uOndasR.value.set(e,t,i,r),We.uOndasF.value=1,{u:d,gota(x,p,m=9,v=3){d.uGota.value.set(x,p,m,v)},mover(x){h=Math.min(h+x,.05);let p=0;for(;h>1/130&&p<5;){let m=Math.min(h,.014285714285714285);d.uDt.value=m,h-=m,p++,d.tO.value=u[f].texture,f^=1,g.ir(n,u[f]),d.uGota.value.z=0}n.setRenderTarget(null),We.uOndas.value=u[f].texture},limpiar(){for(let x of u)n.setRenderTarget(x),n.setClearColor(0,0),n.clear();n.setRenderTarget(null),n.setClearColor(16777215,1),We.uOndas.value=u[f].texture}}}var O2=n=>{let e=parseInt(n.slice(1),16);return[e>>16&255,e>>8&255,e&255]},U2=["#12305f","#15408f","#1f66cf","#ffb700","#f39a00","#f6f8fb","#aebccb","#171c24","#e5322d","#cbd5e0"].map(O2),B2=["palabra","trailer","llave","obra"],hv=12,fv={d:[128,64],m:[64,64]};async function dv(n,e){let t=await fetch(`${n}historia/esferas-${e?"m":"d"}.bin?v=4`);if(!t.ok)throw new Error("esferas "+t.status);return new DataView(await t.arrayBuffer())}var Gl=(n,e,t,i)=>{let r=new li(n,e,t,fn,i);return r.minFilter=r.magFilter=vt,r.needsUpdate=!0,r},pv=n=>()=>(n=n*16807%2147483647)/2147483647;function mv(n,e,t,i,{z:r=48}={}){let s=t*i,o=B2.indexOf(e)*s*hv,a=new Float32Array(s*4),l=new Uint8Array(s*4),c=new Uint8Array(s*4),u=pv(5);for(let f=0;f<s;f++){let h=o+f*hv,d=f*4;a[d]=n.getInt16(h,!0)/512,a[d+1]=n.getInt16(h+2,!0)/512,a[d+2]=r+n.getInt16(h+4,!0)/512,a[d+3]=n.getUint8(h+6)/500;let g=U2[n.getUint8(h+7)],x=.9+u()*.2;for(let p=0;p<3;p++)l[d+p]=Math.min(255,g[p]*x);for(let p=0;p<4;p++)c[d+p]=n.getUint8(h+8+p)}return{tipo:e,P:a,pos:Gl(a,t,i,yn),col:Gl(l,t,i,cn),nor:Gl(c,t,i,cn)}}function gv(n,e,t,{z:i=48,ancho:r=21,cerca:s=24,lejos:o=26}={}){let a=e*t,l=new Float32Array(a*4),c=new Uint8Array(a*4),u=pv(11),f=Array.from({length:a},()=>{let h=u()*2-1;return h*(.55+.45*Math.abs(h))}).sort((h,d)=>h-d);for(let h=0;h<a;h++){let d=n.P[h*4+3];l.set([f[h]*r,d+.01,i-o+u()*(o+s),-d],h*4),c.set([128,170,128,190],h*4)}return{tipo:"piso",P:l,pos:Gl(l,e,t,yn),col:n.col,nor:Gl(c,e,t,cn)}}var sn=48;function xv({lienzo:n,chico:e,alto:t,sombraAMano:i,nivel:r=0,esferas:s}){let o=$h({lienzo:n,chico:e,sombraAMano:i,nivel:r,mapa:e?2048:4096}),{escena:a,cam:l,r:c}=o;o.medir();let u=ta(),f=kl(),h=na(),d=(me,be=a,Be=u,je=h)=>{let Oe=new wt(me,Be);return Oe.receiveShadow=!0,je&&(Oe.castShadow=!0,Oe.customDepthMaterial=je),be.add(Oe),Oe},g=[],x=[],p=[],m=-12;for(let me of[1,-1])for(let be of[qh,Wh]){let Be=new At,je=new At;Be.dentro({sx:me},()=>je.dentro({sx:me},()=>be(Be,je))),g.push([Be.geometria(),je.geometria()])}for(let[me,be,Be]of[[t?-8:-15,-1,0],[t?8:15,1,0],[-78,-1,1],[78,1,1]]){let je=g[(be>0?2:0)+Be],Oe=new en;Oe.position.set(me,0,m),Oe.rotation.y=be>0?-Math.PI/2:Math.PI/2,d(je[0],Oe).castShadow=!1;let gt=d(je[1],Oe,f,null);gt.renderOrder=5,a.add(Oe);let nt=Math.min(me,me+be*An),U=Math.max(me,me+be*An);x.push([nt,m-Un,U,m,.5]),p.push([nt-1,m-Un-1,U+1,m+2])}We.uPlanoR.value.set(-210,-120,420,240),We.uPlano.value=Zh(x,p);let v=jh([]);a.add(v);let S=Bl(e?90:132,e?84:96),M=S.userData.centro;a.add(S),M.set(0,40);let b=[];for(let me of[-1,1])for(let be=0;be<6;be++)b.push({x:me*(18+be*13),z:1+be%2*6,h:5+be%3*.5,r:2.3+be%2*.35});let w=new At;for(let me of b)w.cil(me.x,0,me.z,.14,me.h-.6,"y",7,{c:B.tinta},.07);d(w.geometria());let _=Yh(b,e?90:170);a.add(_.malla),o.ocultos.push(v,S);let[y,A]=fv[t?"m":"d"],E=uv(c,{TX:y,TY:A,z:sn,ancho:t?16:28,alto:10});a.add(E.malla);let I=af(c,{x0:-72,z0:10,ancho:144,largo:78,celda:e?.9:.6}),D={},C=me=>D[me]||(D[me]=mv(s,me,y,A,{z:sn})),N=gv(C("palabra"),y,A,{z:sn,ancho:t?11:21});E.limpiar(),I.limpiar(),E.poner(N);let H=new At,Y=new At;ef(H,{color:B.amarillo}),Qh(Y);let z=H.geometria(),Z=Y.geometria(),X={tractor:d(z),caja:d(Z),x:999,v:0,d:1},ae={tractor:d(z),caja:d(Z),x:40},oe=()=>0;X.tractor.visible=X.caja.visible=!1;let fe=(me=1)=>{X.v||(X.d=me,X.x=-me*(t?40:58),X.v=15.5,X.tractor.visible=X.caja.visible=!0)},Se=Kh(l),V={t:0,verbo:null,sig:null,nace:0,listo:!1,pres:0,quieto:0,tope:null,espera:0,lado:1},te=new q,Q=new q,le=new q,ee=new q,he={},Ue=t?{palabra:[0,0,.95,0],trailer:[-.6,0,.74,.5],llave:[0,1.75,.62,.3],obra:[-.62,0,.52,0]}:{palabra:[0,0,1,0],trailer:[-.95,0,1,0],llave:[0,.25,.9,0],obra:[-.12,0,.8,-.4]},de={palabra:{modo:[.55,.15,0,.28],dura:1.5,sube:9,frente:5},trailer:{modo:[0,.72,0,.22],dura:1.45,sube:8,frente:7},llave:{modo:[.3,.3,.1,.28],dura:1.35,sube:11,frente:6},obra:{modo:[0,.1,.7,.18],dura:2.1,sube:5,frente:6}},He={rentar:"trailer",comprar:"llave",construir:"obra"},Ke=(me,be)=>{let Be=Ue[me]||Ue.palabra;be.set(Be[0],Be[1],Be[2],Be[3])};function De(me){if(E.sig){V.sig=me;return}if(E.actual.tipo===me)return;let be=me==="piso"?N:C(me);Ke(me,E.com.uPoseB.value),E.cambiar(be,de[me]||de.palabra),V.desde=V.t}function Ve(me){let be=o.vertical,Be=l.aspect,je=Mt(33.5*Math.max(1,1.52/Be),51.5*Math.max(1,.462/Be),be),Oe=he;return Oe.fov=30,Oe.px=Math.sin(me*.21)*.5,Oe.py=Mt(4.1,6.2,be)+Math.sin(me*.17)*.12,Oe.pz=sn+je,Oe.tx=0,Oe.ty=Mt(4.9,6.6,be),Oe.tz=sn,Oe.sx=0,Oe.sy=Mt(.135,.15,be),Oe.px+=Se.sx*Mt(2.6,1.2,be),Oe.py=Math.max(1.6,Oe.py+Se.sy*.9),Oe}let Ye={M:o,F:E,O:I,P:Se,E:V,pasar:fe,ir:De,figs:D,hacer:C,async preparar(me){for(let be of["trailer","llave","obra"])await me(),C(be)},verbo(me){V.verbo=me,V.espera=0,De(me?He[me]:"palabra")},descanso(){V.espera=2.6},quieta(me){let be=C(me?He[me]:"palabra");E.limpiar(),E.poner(be),Ke(be.tipo,E.com.uPoseA.value),E.com.uPoseB.value.copy(E.com.uPoseA.value),V.t=0,Ye.cuadro(0,2)},limite(me){V.tope=me},nacer(){V.nace=1,De("palabra"),I.gota(0,sn+6,16,5)},toque(){Se.lanzar();let me=Se.toca(2,sn)||Se.toca(1,0);if(!me)return;let be=Se.toca(1,0),Be=me[1]>-.5&&me[1]<13&&Math.abs(me[0])<20?me:be;Be&&(E.u.uGolpe.value.set(Be[0],Math.max(.2,Be[1]),Be[2]===sn?sn-1.2:Be[2],1),V.onda=.01,be&&I.gota(Et(be[0],-60,60),Et(be[2],14,84),20,2.6))},presiona(me){me?V.pres=1:V.pres&&(V.pres=0,V.iman>.5&&(E.u.uGolpe.value.set(E.u.uIman.value.x,E.u.uIman.value.y,sn,1),V.onda=.01,I.gota(E.u.uIman.value.x,sn,26,3)))},cuadro(me,be){V.t=be,We.uTiempo.value=be;let Be=o.vertical;if(Se.mover(me),V.sig&&!E.sig){let pe=V.sig;V.sig=null,De(pe)}let je=Ve(be);o.apuntar(je),Se.lanzar(),V.tope!==null&&(te.set(-1,V.tope,.5).unproject(l).sub(l.position),Q.set(1,V.tope,.5).unproject(l).sub(l.position),te.crossVectors(Q,te).normalize(),te.y<0&&te.negate(),E.u.uTecho.value.set(te.x,te.y,te.z,1)),V.espera>0&&(V.espera-=me)<=0&&!V.verbo&&fe(V.lado=-V.lado);let Oe=E.com.uPoseA.value,gt=E.com.uPoseB.value,nt=(E.sig||E.actual).tipo,U=E.sig?gt:Oe,ot=be-(V.desde||0);if(nt==="llave"&&(U.x=.85*Math.sin(ot*.75-.5)*Math.min(1,ot/1.6),U.y=Ue.llave[1]+.25*Math.sin(be*1.2)),nt==="trailer"&&(U.w=Ue.trailer[3]+.18*Math.sin(ot*.9),U.x=Ue.trailer[0]+.1*Math.sin(ot*.5)+Se.sx*.12),nt==="obra"){U.x=Ue.obra[0]+.12*Math.sin(ot*.6)+Se.sx*.1;let pe=U.z,P=U.x;We.uLote.value.set(U.w-2*pe*Math.cos(P),sn+2*pe*Math.sin(P),10.9*pe,2.8*pe),We.uLoteG.value=P}V.lote=Et((V.lote||0)+(nt==="obra"?me/1.3:-me/.6)),We.uLoteF.value=zl(V.lote),nt==="palabra"&&(U.x=Se.sx*.06);let it=Se.toca(2,sn),lt=Se.toca(1,0),ye=E.u.uDedo.value;ee.copy(le),it&&le.set(it[0],it[1],it[2]);let Pt=Se.nuevo?0:Math.min(40,le.distanceTo(ee)/Math.max(me,.004));Se.nuevo=!Se.dentro,Pt?E.u.uDedoV.value.lerp(le.clone().sub(ee).divideScalar(Math.max(me,.004)).clampLength(0,40),.35):E.u.uDedoV.value.multiplyScalar(.8),ye.x=Se.f*(it&&Math.abs(it[0])<24&&it[1]<13?1:0)*(V.pres&&V.iman>.1?0:1),ye.y=Mt(1.55,1.35,Be),E.u.uOjo.value.copy(l.position),E.u.uRayo.value.copy(Se.rayo),lt&&lt[3]<80?I.u.uDedo.value.set(lt[0],lt[2],Se.f*(2.5+Math.min(14,Pt*.9)),1.9):I.u.uDedo.value.z=0,V.iman=V.pres?Math.min(1,(V.tp=(V.tp||0)+me)<.22?0:(V.tp-.22)/.5):0,V.pres||(V.tp=0);let Xe=E.u.uIman.value;if(V.iman>0&&it?Xe.set(Et(it[0],-14,14),Et(it[1],2.6,9),sn+1.2,V.iman):Xe.w=0,E.u.uImanR.value.set(9+V.iman*9*Math.min(1,(V.tp||0)/1.4),Mt(2.7,2.1,Be)),E.mover(me,be,(pe,P,T)=>{let W=E.u.uGolpe.value,ce=E.u.uGolpeR.value;V.onda&&(ce.x=V.onda-.01,V.onda+=34*pe,ce.y=V.onda-.01,V.onda>26&&(V.onda=0,W.w=0,ce.set(0,0)));let ie=E.u.uTr.value[0];if(X.v){X.x+=X.v*X.d*pe;let _e=X.x-X.d*5.2;ie.set(_e,sn-.2,X.d,0),E.u.uTrV.value[0].set(X.v,10.4)}}),X.v){let pe=X.d>0?Math.PI/2:-Math.PI/2,P=sa(X,{x:X.x,z:sn-.2,h:pe,c:pe},oe);We.uAuto.value[0].set(...P),I.u.uAutoV.value[0]=13,X.x*X.d>(t?46:64)&&(X.v=0,X.tractor.visible=X.caja.visible=!1,We.uAuto.value[0].set(0,9999,1,0),I.u.uAutoV.value[0]=0,E.u.uTr.value[0].set(0,9999,1,0))}ae.x-=7.5*me,ae.x<-(t?60:92)&&(ae.x=t?60:92),We.uAuto.value[1].set(...sa(ae,{x:ae.x,z:17,h:-Math.PI/2,c:-Math.PI/2},oe)),I.mover(me),We.uAltura.value=0,We.uReflejoF.value=.9,We.uMar.value=.16,We.uBruma.value.set(70,210,0,0),o.asolear(0,sn-4,t?24:30),o.lente.cerca=[je.pz-sn-26,je.pz-sn-17],o.lente.lejos=[je.pz-sn+9,je.pz-sn+62],o.lente.disco=.013,o.contacto.radio=1.6,o.contacto.px=48,o.contacto.fuerza=1.25,o.pintar()}};return Ye}function _v(){let n=[],e=new At,t=new At,i=(r,s,o,a)=>{let l=n.length;return n.push({g:r,u:Et(s),id:l,...a}),e.pieza(l,o),t.pieza(l,o),l};z2(e,i),Wh(e,t,{reg:i});for(let r of n)r.piv=e.pivotes[r.id];return{geo:e.geometria(!0),vid:t.geometria(!0),lista:n,malla:e}}function z2(n,e){let t={c:B.amarillo,e:.85},i=.03,r=.06,s=.16,o=Un,a=An,l=(u,f,h,d,g=s)=>{e("trazo",d,[u,0,h]),n.caja(u,i,h-g/2,f,r,h+g/2,t)},c=(u,f,h,d,g=s)=>{e("trazo",d,[u,0,f]),n.caja(u-g/2,i,f,u+g/2,r,h,t)};l(0,o,0,0,.3),c(o,0,-a,.12,.3),l(o,0,-a,.24,.3),c(0,-a,0,.36,.3),Jr.forEach((u,f)=>l(0,o,u,.42+f*.05)),Qr.forEach((u,f)=>c(u,0,-a,.5+f*.07)),c(rn[0],0,Mn,.3,.24),c(rn[1],0,Mn,.34,.24),l(rn[0],rn[1],Mn,.44,.24),l(-1.9,11,1.9,.5,.24),c(-1.9,1.9,-13.6,.56,.24);for(let u of Jr)for(let f of Qr)e("cruz",(-u/56+f/90)/1.55,[f,0,u]),n.caja(f-.75,i,u-.75,f+.75,.3,u+.75,{c:B.concreto,seg:0}),n.caja(f-.42,.3,u-.42,f+.42,.42,u+.42,{c:B.amarillo,p:ht.RIESGO,q:5})}var V2={trazo:[0,.15,.07],cruz:[.07,.17,.05],losa:[.13,.26,.07],rampa:[.14,.24,.1],fosa:[.13,.2,.05],baranda:[.22,.27,.05],columna:[.21,.4,.085],armadura:[.34,.52,.09],larguero:[.44,.58,.07],lampara:[.52,.6,.04],fondo:[.5,.61,.075],costado:[.52,.65,.075],bulevar:[.56,.7,.085],frente:[.6,.72,.06],alto:[.65,.76,.07],cubierta:[.6,.81,.09],oficina:[.68,.86,.075],remate:[.76,.88,.06],hoja:[.8,.88,.04],anden:[.8,.9,.045],marquesina:[.86,.91,.05],equipo:[.87,.95,.05],letrero:[.92,.97,.05]};function vv(n,e,t){for(let i of n.lista){let[r,s,o]=V2[i.g],a=Et((t-(r+i.u*(s-r-o)))/o),l=i.piv,c=i.id;if(a<=0){e.pon(c,l,0,0,0,0,0,0,0,0,0);continue}let u=X_(a,3),f=1-u,h=Y_(a),d=a<1?Ai(.55,.72,a)*(1-Ai(.72,1,a)):0,g=Math.min(1,a*5),x=Ai(.55,1,a);switch(i.g){case"trazo":{let p=1-Ai(.8,.9,t);e.pon(c,l,0,0,0,0,0,0,u*(p>0?1:0),1,0,p);break}case"cruz":e.pon(c,l,0,-.34*Ai(.2,.3,t),0,0,.8*f,0,Bs(a),1,0);break;case"losa":e.pon(c,l,0,-.25*f,0,0,0,0,Bs(a),x,0);break;case"rampa":e.pon(c,l,0,.01*f,0,Math.atan(Nl/Mn)*(1-zl(a)));break;case"fosa":e.pon(c,l);break;case"baranda":e.pon(c,l,0,-.6*f,0,0,0,0,1,1,d,u);break;case"columna":e.pon(c,l,0,26*h,0,.35*f*(i.id%2?1:-1),1.2*f,.5*f,g,x,d);break;case"armadura":e.pon(c,l,0,22*h,0,0,(i.id%2?.9:-.9)*f,.25*f,g,x,d);break;case"larguero":e.pon(c,l,0,9*f*f,-26*f,0,0,0,g,x,d*.7);break;case"lampara":e.pon(c,l,0,3*f,0,0,0,0,Bs(a),1,0);break;case"fondo":e.pon(c,l,0,0,-1.5*f,-Math.PI/2*(1-lf(a)),0,0,g,x,d*.8);break;case"costado":e.pon(c,l,1.5*f,0,0,0,0,-Math.PI/2*(1-lf(a)),g,x,d*.8);break;case"bulevar":e.pon(c,l,-1.5*f,0,0,0,0,Math.PI/2*(1-lf(a)),g,x,d*.8);break;case"frente":e.pon(c,l,0,0,1*f,Math.PI/2*(1-lf(a)),0,0,g,x,d*.8);break;case"alto":e.pon(c,l,0,15*h,5*f,.6*f,0,0,g,x,d);break;case"cubierta":e.pon(c,l,0,16*h,0,-1.5*f,.3*f,.8*f,g,x,d*.9);break;case"oficina":e.pon(c,l,0,9*h*(i.u>.3?1:0),0,0,0,0,Bs(a),x,d*.6);break;case"remate":e.pon(c,l,0,12*h,0,0,.5*f,.3*f,g,x,d);break;case"anden":case"marquesina":e.pon(c,l,0,0,5*f,0,0,0,Bs(a),x,d);break;case"equipo":e.pon(c,l,0,14*h,0,0,1.6*f,0,g,x,d);break;default:e.pon(c,l,0,0,0,0,0,0,Bs(a),x,d)}}e.lista()}var lf=n=>{let e=zl(Et(n/.8));return n>.8?1-.018*Math.sin((n-.8)/.2*Math.PI):e};var k2=[-4.6,-60.5,51.5,17.5];function yv(n){let[e,t,i,r]=k2,s=.03,[o,a]=rn,l=Mn,c={c:"#f7f9fb",seg:0,g:.2},u=(h,d,g,x)=>n.cuad([h,s,x],[g,s,x],[g,s,d],[h,s,d],c);u(e,t,i,-An),u(e,-An,0,0),u(Un,-An,i,0),u(e,0,o,l),u(a,0,i,l),u(e,l,i,r);let f=[[.03,-.45,B.hueso],[-.45,-.72,B.amarillo],[-.72,-1.9,"#c9d4e0"],[-1.9,-3.6,B.tinta2]];for(let[h,d,g]of f)n.caja(e,d,t,i,h,r,{c:g,caras:"xXzZ",seg:0,g:.3});n.caja(e,-3.6,t,i,-3.5,r,{c:B.tinta,caras:"y"});for(let h=0;h<9;h++)n.cil(e-.02,-1.3,t+6+h*8,.34,.12,"x",12,{c:B.tinta});for(let h=0;h<7;h++)n.cil(e+4+h*8,-1.3,r-.1,.34,.14,"z",12,{c:B.tinta});n.caja(e+.3,.03,t+.3,-.9,.14,-15,{c:B.concreto,seg:0}),n.caja(Un+.9,.03,t+.3,i-.3,.14,0,{c:B.concreto,seg:0})}var G2=[14.1,20.1,26.1,32.1,38.1,44.1],Hl=2.8,lm=12,cm=-17.5,Mv=[.02,2.05,3.9,5.75,7.6];function Sv(n,e){let t=new en,i=new bn,r=11,s=()=>(r=r*16807%2147483647)/2147483647,o=new At,a={c:B.tinta2,p:ht.RACK,g:.4},l={c:B.naranja,g:.4};for(let I of[-1.15,-.12,.12,1.15])o.caja(I-.05,0,-.05,I+.05,8.9,.05,a);for(let[I,D]of[[-1.15,-.12],[.12,1.15]])for(let C=.4;C<8.4;C+=1.6)o.viga([I,C,0],[D,C+.8,0],.035,.035,{c:B.tinta2,abierta:!0}),o.viga([D,C+.8,0],[I,C+1.6,0],.035,.035,{c:B.tinta2,abierta:!0});for(let I of Mv.slice(1)){for(let D of[-1.15,-.12,.12,1.15])o.caja(D-.03,I-.13,-Hl+.05,D+.03,I-.01,-.05,l);for(let[D,C]of[[-1.13,-.14],[.14,1.13]])o.caja(D,I-.03,-Hl+.05,C,I-.01,-.05,{c:B.aceroClaro})}o.caja(-1.32,0,-.12,-1.2,.5,.12,{c:B.amarillo}),o.caja(1.2,0,-.12,1.32,.5,.12,{c:B.amarillo});let c=(I,D)=>{let C=new Xr(I,n,D.length),N=new Float32Array(D.length*4);return D.forEach((H,Y)=>{i.position.set(H.x,H.y,H.z),i.rotation.y=H.r||0,i.scale.set(H.a||1,H.h||1,H.f||1),i.updateMatrix(),C.setMatrixAt(Y,i.matrix),N.set([...H.t||[1,1,1],s()],Y*4)}),I.setAttribute("aInst",new Tn(N,4)),C.castShadow=C.receiveShadow=!0,C.customDepthMaterial=e,C.frustumCulled=!1,t.add(C),C},u=[],f=[],h=[[1,1,1],[1,1,1],[1.15,1.15,1.2],[.86,.8,.75],[1.05,.98,.9]],d=[1.12,1.35,1.75],g=[.1,.28,.75];for(let I of G2)for(let D=0;D<=lm;D++)if(u.push({x:I,y:.02,z:cm-D*Hl,h:1}),D<lm)for(let C of[-.64,.64])for(let N of Mv)for(let H of[.74,2.06]){if(s()<.07)continue;let z=s();f.push({x:I+C,y:N,z:cm-D*Hl-H,h:.78+s()*.32,a:.86,t:z<.13?d:z<.19?g:h[Math.floor(s()*5)],r:s()<.5?0:Math.PI})}let x=c(o.geometria(),u.filter(I=>I.z>cm-lm*Hl+.1)),p=new At;tf(p,0,0,0,{alto:1.28});let m=c(p.geometria(),f),v=new At,S={c:B.amarillo,e:.4};for(let I=0;I<7;I++){let D=15+I*4.7;for(let C of[-1.75,1.75])v.caja(D+C-.05,.022,-10.5,D+C+.05,.03,-1,S)}v.caja(9,.022,-14.9,47,.03,-14.75,S),v.caja(9,.022,-11.4,47,.03,-11.25,S),[[15,-4],[15,-5.4],[15,-6.8],[19.1,-4.2],[20.3,-4.2],[19.1,-5.6],[20.3,-5.6],[33.2,-4],[34.4,-4],[33.2,-5.4],[34.4,-5.4],[33.8,-6.8],[38.5,-5],[38.5,-6.4],[43.2,-4.4],[43.2,-5.8],[27.6,-9.2]].forEach(([I,D],C)=>tf(v,I,.02,D,{alto:1+C%3*.28,c:C%5===0?B.hueso:C%5===3?"#9fc0ea":B.madera})),Yn(v,30.9,.02,-7.2,-2.2),Yn(v,22.1,.02,-3.1,.6),Yn(v,36.6,.02,-8.4,2.4),Yn(v,41,.02,-7.6,-.6),Yn(v,17.2,.02,-8.6,1);let b=new wt(v.geometria(),n);b.castShadow=b.receiveShadow=!0,b.customDepthMaterial=e,t.add(b);let w=new At;rv(w),w.dentro({y:.34,z:-.18},()=>Yn(w,0,0,0,0,{sentada:!0}));let _=new At;sv(_);let y=w.geometria(),A=_.geometria(),E=[];for(let I=0;I<3;I++){let D=new en,C=new wt(y,n),N=new wt(A,n);for(let H of[C,N])H.castShadow=H.receiveShadow=!0,H.customDepthMaterial=e;D.add(C,N),D.userData.horquilla=N,t.add(D),E.push(D)}return{grupo:t,rack:x,tar:m,montacargas:E}}function bv(n,e){let[t,i,r]=n.montacargas,s=e*.085%1,o=s<.5?s*2:2-s*2,a=o*o*(3-2*o);t.position.set(35.1,.02,-12.5-28*a),t.rotation.y=(s<.5,Math.PI),t.userData.horquilla.position.y=.05+.5*Math.sin(o*Math.PI);let l=(e*.07+.35)%1,c=l<.5?l*2:2-l*2,u=c*c*(3-2*c);i.position.set(13+29*u,.02,-13.1),i.rotation.y=l<.5?Math.PI/2:-Math.PI/2,i.userData.horquilla.position.y=.1,r.position.set(23.1,.02,-49.5),r.rotation.y=Math.PI/2,r.userData.horquilla.position.y=3.6+2*Math.sin(e*.5)}function wv(n,e){let t=new en,i=34,r=.85,s={c:B.amarillo,g:.4,abierta:!0},o=new At;o.caja(-2,0,-2,2,.7,2,{c:B.concreto});for(let m of[-r,r])for(let v of[-r,r])o.caja(m-.09,.7,v-.09,m+.09,i,v+.09,{c:B.amarillo,g:.4});for(let m=.7;m<i-1;m+=2.2)for(let v of[-1,1]){let S=m+2.2;o.viga([-r,m,v*r],[r,S,v*r],.09,.09,s),o.viga([v*r,m,r],[v*r,S,-r],.09,.09,s),o.viga([-r,S,v*r],[r,S,v*r],.08,.08,s),o.viga([v*r,S,-r],[v*r,S,r],.08,.08,s)}let a=new At;a.caja(-1.1,0,-1.1,1.1,.5,1.1,{c:B.tinta}),a.caja(.4,.5,1,2.2,2.5,2.4,{c:B.blanco}),a.caja(.5,1.1,2.4,2.1,2.3,2.44,{c:B.noche,g:1}),a.caja(2.2,1.1,1.1,2.24,2.3,2.3,{c:B.noche,g:1}),a.viga([0,.5,0],[0,6.6,0],.3,.3,{c:B.amarillo});let l=46;for(let m of[-.6,.6])a.viga([-13,.8,m],[l,.8,m],.16,.16,{c:B.amarillo});a.viga([-1,2.2,0],[l-1,2.2,0],.16,.16,{c:B.amarillo});for(let m=0;m<l-2;m+=2)for(let v of[-.6,.6])a.viga([m,.8,v],[m+1,2.2,0],.07,.07,s),a.viga([m+1,2.2,0],[m+2,.8,v],.07,.07,s);a.viga([0,6.5,0],[l*.66,2.2,0],.05,.05,{c:B.tinta}),a.viga([0,6.5,0],[-12,.9,0],.05,.05,{c:B.tinta}),a.caja(-13,-1.4,-.9,-10.4,.9,.9,{c:B.tinta2});let c=new At;c.caja(-.7,.35,-.75,.7,.75,.75,{c:B.tinta});let u=new At;u.caja(-.03,-1,-.03,.03,0,.03,{c:B.tinta});let f=new At;f.caja(-.3,0,-.2,.3,.8,.2,{c:B.amarillo}),f.caja(-.1,-.5,-.06,.1,0,.06,{c:B.tinta});let h=(m,v)=>{let S=new wt(m.geometria(),n);return S.castShadow=S.receiveShadow=!0,S.customDepthMaterial=e,v.add(S),S};h(o,t);let d=new en;d.position.y=i,t.add(d),h(a,d);let g=new en;d.add(g),h(c,g);let x=h(u,g),p=h(f,g);return{grupo:t,H:i,poner(m,v,S){d.rotation.y=m,g.position.x=v,x.position.y=.35,x.scale.y=S,p.position.y=.35-S-.8}}}var zi=Math.PI,cf=39,um=3.6,[gO,xO]=im,hm=12.25,H2=[1,.5,.004],W2=[.0085,.03,.078];function q2(n){let e={c:B.blanco,g:.55};n.caja(-.92,.28,-2.2,.92,.84,2.2,e),n.perfil([[-1.75,.84],[-1.15,1.42],[.45,1.42],[1.15,.84]],"zy",-.8,.8,{c:B.noche,g:.9}),n.caja(-.74,1.4,-1.12,.74,1.47,.42,e);for(let t of[-.9,.9])for(let i of[-1.35,1.35])n.cil(t-.12,.33,i,.33,.24,"x",10,{c:B.goma,g:.1});n.caja(-.8,.52,2.2,-.45,.68,2.22,{c:B.luz,e:1}),n.caja(.45,.52,2.2,.8,.68,2.22,{c:B.luz,e:1}),n.caja(-.8,.55,-2.22,-.5,.68,-2.2,{c:"#ff3b2e",e:.6}),n.caja(.5,.55,-2.22,.8,.68,-2.2,{c:"#ff3b2e",e:.6})}var fm=class{constructor(e,t){this.t=t,this.h=e.lista.filter(r=>r.g==="cubierta");let i=this.n=this.h.length;this.q=new Float32Array(i*2),this.v=new Float32Array(i*2),this.vivo=!1,this.az=this.h.map((r,s)=>{let o=Math.sin(s*91.7)*43758.5;return o-Math.floor(o)}),this.e=e.lista.filter(r=>r.g==="equipo").map(r=>{let s=0,o=1e9;return this.h.forEach((a,l)=>{let c=Math.hypot(a.piv[0]-r.piv[0],a.piv[2]-r.piv[2]);c<o&&(o=c,s=l)}),[r.id,s]})}mover(e,t,i,r,s){let{q:o,v:a,h:l,n:c,az:u}=this,f=t.r,h=0,d=Math.max(1,Math.ceil(e/.012)),g=e/d;for(let x=0;x<c;x++){let p=l[x].piv,m=x*2,v=p[0]-t.x,S=p[2]-t.z,M=Math.hypot(v,S),b=0,w=0;if(f>.4&&M<f+5){if(M<1.2){let Y=u[x]*6.283;v=v*.5+Math.cos(Y),S=S*.5+Math.sin(Y)}let C=Math.hypot(v,S),N=1-Ai(f-1.5,f+5,M),H=N*Math.max(1.5,f+1.2-M+u[x]*1.6);b=v/C*H,w=S/C*H}for(let C of i){let N=r+p[0]-C.x,H=s+p[2]-C.z,Y=Math.hypot(N,H)||1,z=(Y-C.r)/C.a,Z=z*z<5?Math.exp(-z*z)*C.f:0;Z>.03&&(b+=N/Y*Z,w+=H/Y*Z)}let _=62+u[x]*46,y=11+u[x]*4,A=o[m],E=o[m+1],I=a[m],D=a[m+1];for(let C=0;C<d;C++)I+=((b-A)*_-I*y)*g,D+=((w-E)*_-D*y)*g,A+=I*g,E+=D*g;o[m]=A,o[m+1]=E,a[m]=I,a[m+1]=D,h=Math.max(h,Math.abs(A),Math.abs(E),Math.abs(I)*.1)}if(h<.004&&!this.vivo)return!1;this.vivo=h>=.004;for(let x=0;x<c;x++)this.poner(l[x].id,x);for(let[x,p]of this.e)this.poner(x,p);return this.t.lista(),!0}poner(e,t){let i=this.h[t].piv,r=this.q[t*2],s=this.q[t*2+1],o=Math.hypot(r,s),a=e*16,l=this.t.d,c=1,u=0;o>1e-4&&(c=r/o,u=s/o);let f=Math.min(1,o/3.4),h=1.42*f*f*(3-2*f)+Math.max(0,o-3.4)*.012,d=Math.cos(h),g=Math.sin(h),x=1-d,p=u,m=-c,v=1.95,S=r+c*v*(1-d),M=s+u*v*(1-d),b=v*g+f*.12,w=d+p*p*x,_=-m*g,y=p*m*x,A=m*g,E=-p*g,I=p*g,D=d+m*m*x;l[a]=w,l[a+1]=_,l[a+2]=y,l[a+3]=i[0]+S-(w*i[0]+_*i[1]+y*i[2]),l[a+4]=A,l[a+5]=d,l[a+6]=E,l[a+7]=i[1]+b-(A*i[0]+d*i[1]+E*i[2]),l[a+8]=y,l[a+9]=I,l[a+10]=D,l[a+11]=i[2]+M-(y*i[0]+I*i[1]+D*i[2]),l[a+12]=1,l[a+13]=0}};function Tv({lienzo:n,chico:e,alto:t,sombraAMano:i,nivel:r=0}){let s=$h({lienzo:n,chico:e,sombraAMano:i,nivel:r,reflejo:!1,mapa:e?2048:4096}),{escena:o,cam:a,r:l}=s;s.medir(),s.fondoEntero.value=1,We.uPaso.value=2.4,We.uSombraP.value.set(9e3,9999),We.uSol.value.set(-.6,.7,-.16).normalize();let c=t?[[-38,-54],[26,-54],[-74,50],[-10,50]]:[[-120,0],[-56,0],[8,0],[72,0]],u=t?[-54+cf,50+cf]:[cf],f=t?130:230,h={rentar:1,comprar:2,construir:3},d=ta(),g=kl(),x=na(),p=new bn,m=7,v=()=>(m=m*16807%2147483647)/2147483647,S=(L,k=o,ue=d,ve=x)=>{let Ee=new wt(L,ue);return Ee.receiveShadow=!0,ve&&(Ee.castShadow=!0,Ee.customDepthMaterial=ve),k.add(Ee),Ee},M=(L,k,ue=o)=>{let ve=new Xr(L.clone(),d,k.length),Ee=new Float32Array(k.length*4);return k.forEach(([bt,ct,gn,Lt=0,Vt=0,xn=[1,1,1]],Jn)=>{p.position.set(bt,ct,gn),p.rotation.set(Vt,Lt,0,"YXZ"),p.updateMatrix(),ve.setMatrixAt(Jn,p.matrix),Ee.set([...xn,0],Jn*4)}),ve.geometry.setAttribute("aInst",new Tn(Ee,4)),ve.castShadow=ve.receiveShadow=!0,ve.customDepthMaterial=x,ve.frustumCulled=!1,ue.add(ve),ve},b=_v(),w=b.lista.filter(L=>L.g==="hoja"),_=(()=>{let L=new At;return yv(L),L.geometria()})(),y=(()=>{let L=new At;return Qh(L),L.geometria()})(),A=L=>{let k=new At;return ef(k,{color:L}),k.geometria()},E=A(B.tinta2),I=A(B.amarillo),D=A(B.blanco),C=c.map(([L,k],ue)=>{let ve=new en,Ee=new en;ve.position.set(L+23.5,0,k-21.5),Ee.position.set(-23.5,0,21.5),ve.add(Ee),o.add(ve);let bt=new Jh(b.lista.length),ct=ta({piezas:bt.tex}),gn=S(b.geo,Ee,ct,na(bt.tex));gn.frustumCulled=!1;let Lt=S(b.vid,Ee,kl(bt.tex),null);Lt.renderOrder=5,Lt.frustumCulled=!1;let Vt=Nt.techo[ue];Vt&&ct.uniforms.uLetra.value.set(Vt[0],Vt[1],Vt[2]-Vt[0],1);let xn=S(_,Ee);xn.visible=!1;let Jn={0:[4],1:[3,4],2:[2],3:[3]}[ue],Ii=Fs.map((Je,ut)=>[Je,ut]).filter(([,Je])=>!Jn.includes(Je)&&v()<.62).map(([Je])=>[Je,-1.25,.1,0,.0745]),j=M(y,Ii,Ee);return{i:ue,X:L,Z:k,eje:ve,g:Ee,tabla:bt,m:ct,o:gn,v:Lt,placa:xn,parados:j,techo:new fm(b,bt),foco:{x:24,z:-28,r:0},vr:0,p:0,listo:!1,abre:0,cx:24,cz:-28,cortina:new Float32Array(8),alza:0,va:0,giro:0,color:0,libres:Jn}}),N=[],H=[],Y=[],z=[],Z=[];for(let{X:L,Z:k}of C)N.push([L,k-An,L+Un,k,.5],[L-1.9,k-13.6,L+11,k+1.9,.5]),Y.push([L,k-An,L+Un,k],[L-1.9,k-13.6,L+11,k+1.9]),H.push([L-3,k-An-1,L+Un+1,k+1],[L-4,k-15,L+12,k+4],[L+rn[0]-1,k,L+rn[1]+1,k+Mn+1]),z.push([L+rn[0],k,L+rn[1],k+Mn]),Z.push({x0:L+rn[0],x1:L+rn[1],z:k});for(let L of u)H.push([-700,L-8.6,700,L+8.6]);We.uPlanoR.value.set(-f,-170,f*2,340),We.uPlano.value=Zh(N,H,[],.8,Y),o.add(jh(z));let X=new Sr(rn[1]-rn[0]+.3,Mn+.3);X.rotateX(-zi/2),X.translate((rn[0]+rn[1])/2,.012,Mn/2);let ae=o.children[o.children.length-1].material;for(let L of C)L.tapa=new wt(X,ae),L.tapa.position.set(L.X,0,L.Z),L.tapa.receiveShadow=!0,L.tapa.visible=!1,o.add(L.tapa);let oe=Bl(t?84:176,t?130:104);o.add(oe),oe.userData.centro.set(0,t?6:-6);let fe=new At,Se=[];for(let L of u){fe.caja(-600,.005,L-7.4,600,.03,L+7.4,{c:"#dfe6ee",g:.12,caras:"Y"});for(let k of[-1,1])fe.caja(-600,0,L+k*7.4,600,.16,L+k*8.6,{c:"#f3f6f9",g:.2,caras:"YzZ"}),fe.caja(-600,.03,L+k*7-.09,600,.05,L+k*7+.09,{c:B.blanco,e:.35,caras:"Y"});for(let k=-f;k<=f;k+=2.4)Se.push(k,L,.34,1)}for(let{X:L,Z:k}of C)for(let ue=0;ue<=7;ue++){let ve=L+12.65+ue*4.7;fe.caja(ve-.08,.005,k+Mn+1,ve+.08,.03,k+Mn+11,{c:B.amarillo,e:.25,caras:"Y"})}let V=S(fe.geometria(),o,d,null),te=Bl(1,1).geometry.clone();te.deleteAttribute("aIJ"),te.setAttribute("aP",new Tn(new Float32Array(Se),4)),te.instanceCount=Se.length/4,o.add(Ul(te,"attribute vec4 aP; void main(){ float o = sin(aP.x * 0.10 - uTiempo * 2.2) * 0.5 + 0.5; vec3 w = vec3(aP.x, aP.z + o * o * 0.5, aP.y); vCol = vec3(1.0, 0.54, 0.006); vS = sombraEn(w); poner(w, bruma(w) > 0.985 ? 0.0 : aP.z); }",{}));let Q=[],le=new At,ee=[],he=[[1,1,1],[1,1,1],[.1,.22,.46],[1.05,.62,.02],[.62,.7,.8],[.06,.12,.24]],Ue=new At,de=(L,k,ue)=>Q.push({x:L,z:k,h:5+ue%3*.5,r:2.5+ue*7%4*.22});for(let{X:L,Z:k,i:ue}of C){for(let ve=0;ve<5;ve++)(ve!==2||ue%2)&&de(L-12.2,k-8-ve*10.6,ve+ue);for(let ve=0;ve<6;ve++)v()<.72&&ee.push([L-5.4,0,k-19-ve*3,-zi/2+(v()<.3?zi:0),0,he[Math.floor(v()*6)]]);for(let ve=0;ve<4;ve++)de(L+2+ve*14.6,k-An-8,ve+ue*2);for(let ve=0;ve<3;ve++)Yn(Ue,L+9+ve*13+v()*6,0,k+17+v()*8,v()*6.28);Yn(Ue,L-4.4,0,k-5.2,-1.4,{casco:!1,chaleco:!1}),Yn(Ue,L-5.2,0,k-6.4,1.2,{casco:!1})}for(let L of u)for(let k=0,ue=-f+14;ue<f-10;ue+=12.8,k++)de(ue,L+12.2,k);for(let L of Q)le.cil(L.x,0,L.z,.2,L.h-.6,"y",6,{c:B.tinta},.1);S(le.geometria()),S(Ue.geometria());let He=Yh(Q,e?60:130);o.add(He.malla),He.u.uFlor.value=1;let Ke=(()=>{let L=new At;return q2(L),L.geometria()})();if(M(Ke,ee),!t){let L=new At,k=new At;qh(L,k);let ue=L.geometria(),ve=k.geometria();for(let Ee of[100,164,228]){let bt=new en;bt.position.set(Ee,0,-102),S(ue,bt);let ct=S(ve,bt,g,null);ct.renderOrder=5,o.add(bt)}}let De=Sv(ta(),na()),Ve=[De];De.grupo.traverse(L=>{L.frustumCulled=!1});for(let L=1;L<(e?3:4);L++){let k=new en,ue=[];for(let ve of De.grupo.children){let Ee;if(ve.isInstancedMesh)Ee=new Xr(ve.geometry,ve.material,ve.count),Ee.instanceMatrix=ve.instanceMatrix,Ee.castShadow=Ee.receiveShadow=!0,Ee.customDepthMaterial=ve.customDepthMaterial,Ee.frustumCulled=!1;else if(ve.isGroup){Ee=new en;for(let bt of ve.children){let ct=bt.clone();ct.customDepthMaterial=bt.customDepthMaterial,Ee.add(ct)}Ee.userData.horquilla=Ee.children[1],ue.push(Ee)}else Ee=ve.clone(),Ee.customDepthMaterial=ve.customDepthMaterial;k.add(Ee)}Ve.push({grupo:k,montacargas:ue})}for(let L of Ve)L.grupo.visible=!1,L.nave=-1,o.add(L.grupo);let Ye=wv(d,x),me=C[3];Ye.grupo.position.set(me.X+(t?Un+6:24),0,me.Z-(t?22:66)),o.add(Ye.grupo);let be=[],Be=6.6,je=e?900:1900,Oe=e?.66:.5,gt=t?.72:.6,nt=.47,U=Math.cos(gt),ot=Math.sin(gt);for(let L=0;L<je;L++){let k=(L+.5)/je,ue=L*2.399963,ve=1-2*k,Ee=ve*Be,bt=Math.sqrt(1-ve*ve)*Be,ct=Math.cos(ue),gn=Math.sin(ue);if(ve<-.42){let Lt=(ve+1)/.58,Vt=-.42*Be,xn=Math.sqrt(1-.42*.42)*Be;Ee=-2.25*Be+(Vt+2.25*Be)*Math.pow(Lt,.72),bt=xn*(Ee+2.25*Be)/(Vt+2.25*Be)}ve>=-.42&&(Ee*ot+gn*bt*U)/Be>Math.cos(nt+.05)||be.push({x:ct*bt,y:2.25*Be+Ee,z:gn*bt,r:Oe,tono:1})}let it=(L,k,ue,ve)=>be.push({x:L,y:2.25*Be+ue*ot+k*U,z:ue*U-k*ot,r:Oe,tono:ve}),lt=Be*Math.sin(nt),ye=Math.round(6.2832*lt/(Oe*1.1)),Pt=Math.round(2.6*(lt/Oe)**2);for(let L=0;L<ye;L++)it(lt*Math.cos(L/ye*6.2832),lt*Math.sin(L/ye*6.2832),Be*Math.cos(nt),1);for(let L=0;L<Pt;L++){let k=Math.sqrt((L+.5)/Pt)*(lt-Oe*.5),ue=L*2.399963;it(k*Math.cos(ue),k*Math.sin(ue),Be*Math.cos(nt)-Oe*1.3,0)}let Xe=C[2],pe=Xe.X+23.5,P=Xe.Z-21.5,T=q_(be.map(L=>({...L,x:L.x+pe,z:L.z+P,y:L.y+14.2})),{semilla:9,piso:L=>[pe-34+L()*68,P+34+L()*22]});T.u.uMueve.value.set(pe,P,0,0),T.u.uSale.value.set(0,.1,5,9),o.add(T.malla);let W=av(Z),ce=L=>{let k={tractor:S(L),caja:S(y)};return k.ver=ue=>{k.tractor.visible=k.caja.visible=ue},k},ie=[];u.forEach((L,k)=>{for(let ue=0;ue<(t?2:4);ue++){let ve=ue%2?-1:1,Ee=ce([I,D,E,I][(ue+k)%4]);ie.push({...Ee,d:ve,z:L+ve*um,x:-f+(ue+.5+v()*.4)*(f*2/(t?2:4)),v0:11+v()*2.4,v:11})}});let _e=M(Ke,Array.from({length:t?6:9},(L,k)=>[0,0,0,0,0,he[k%6]])),Me=Array.from({length:_e.count},(L,k)=>{let ue=k%2?1:-1;return{d:ue,z:u[k%u.length]+ue*um,x:-f+v()*f*2,v0:14+v()*4,v:14}}),se=(L,k)=>{let ue=L.X+Fs[k],ve=L.Z,Ee=ve+cf+um,bt=[ue,ve+ra+.12],ct=[ue+13.5,ve+25],gn=1.16,Lt=of(sf(bt,0,ct,gn,10,9),0).reverse(),Vt=of([[ue-95,Ee],...sf([ue-44,Ee],zi/2,ct,gn,30,13)],zi/2),xn=Lt[0].c-Vt[Vt.length-1].c;Vt.forEach((j,Je)=>{let ut=Et((Je/Vt.length-.6)/.4);j.c+=xn*ut*ut});let Jn=of([...sf(bt,0,[ue+34,Ee],zi/2,20,20),[ue+190,Ee]],0),Ii=(j,Je)=>{let ut=Et(Je)*(j.length-1),mt=Math.min(j.length-2,Math.floor(ut)),ft=ut-mt,_n=j[mt],In=j[mt+1];return{x:Mt(_n.x,In.x,ft),z:Mt(_n.z,In.z,ft),h:Mt(_n.h,In.h,ft),c:Mt(_n.c,In.c,ft)}};return{n:L,k,zc:Ee,ent:j=>Ii(Vt,j),rev:j=>Ii(Lt,j),sal:j=>Ii(Jn,j)}},re=[0,1].map(L=>{let k=ce(L?D:I);return k.ver(!1),{...k,slot:L,fase:"fuera",t:0,ruta:null,rapido:1}}),we=(L,k,ue,ve=1)=>L.fase!=="fuera"?!1:(L.ruta=se(C[k],ue),L.fase="entra",L.t=0,L.rapido=ve,L.ver(!0),!0);function ze(L,k){if(L.fase==="fuera")return;L.t+=k*L.rapido;let ue=L.ruta,ve=ue.n,Ee;if(L.fase==="entra"){let ct=Et(L.t/5.2);Ee=ue.ent(1-Math.pow(1-ct,1.7)),ct>=1&&(L.fase="reversa",L.t=0)}else if(L.fase==="reversa"){let ct=Et(L.t/4.4);Ee=ue.rev(ct*ct*(3-2*ct)),ve.cortina[ue.k+1]=Math.max(ve.cortina[ue.k+1],Ai(.6,.95,ct)),ct>=1&&(L.fase="carga",L.t=0,F.gota(Ee.x,Ee.z,10,4))}else if(L.fase==="carga")Ee=ue.rev(1),ve.cortina[ue.k+1]=1,L.t>7&&!(O.verbo==="rentar"&&L.fijo)&&ve.alza<.05&&ve.listo&&(L.fase="sale",L.t=0);else{let ct=Et(L.t/11);if(Ee=ue.sal(ct*ct*(1.6-.6*ct)),ve.cortina[ue.k+1]=1-Ai(0,.12,ct),ct>=1){L.fase="fuera",L.ver(!1),We.uAuto.value[L.slot].set(0,9999,1,0);return}}let bt=sa(L,Ee,W);We.uAuto.value[L.slot].set(...bt),L.x=Ee.x,L.z=Ee.z,L.zc=ue.zc}let F=af(l,{x0:-f+20,z0:t?-140:-96,ancho:(f-20)*2,largo:t?290:176,celda:e?2.2:1.6,vel:30});We.uOndasF.value=1.9;let J=Kh(a),O={t:0,verbo:null,tv:0,nace:-1,pres:0,giro:0,vg:0,desde:0,arr:0,flor:0,fx:0,fz:0,fan:0,obra:1,prox:9,ten:0,frentes:[]},ge={},Ae=new q,Pe=()=>O.frentes.push({x:-1e3,z:90,r:1e3-(t?120:175),v:t?80:105,a:8.5,f:4.6,f0:4.6,fin:1190,plano:!0}),$e=L=>L&&C.find(k=>L[0]>k.X&&L[0]<k.X+Un&&L[2]<k.Z&&L[2]>k.Z-An);function xe(L){let k=t?1:s.vertical,ue=a.aspect,ve=t&&ue>1,Ee=Mt(.5,.34,k)+Math.sin(L*.13)*.018+J.sx*.05+O.giro,bt=Mt(.6,.72,k)+Math.sin(L*.17)*.008-J.sy*.025,ct=18,gn=2*Math.tan(ct*zi/360),Lt=(ve?172:Math.max(Mt(238,131,k)/ue,Mt(142,200,k)))/gn,Vt=Mt(-10,6,k);return ge.fov=ct,ge.tx=0,ge.ty=4,ge.tz=Vt,ge.px=-Math.sin(Ee)*Math.cos(bt)*Lt,ge.py=4+Math.sin(bt)*Lt,ge.pz=Vt+Math.cos(Ee)*Math.cos(bt)*Lt,ge.a=Ee,ge.near=Lt-260,ge.far=Lt+700,ge.sx=ve?.24:Mt(.046,.022,k),ge.sy=ve?.03:Mt(.155,.262,k),ge.D=Lt,ge}let at={M:s,O:F,P:J,E:O,naves:C,llamar:we,mani:re,transito:ie,verbo(L){let k=O.verbo;if(O.verbo=L,O.tv=0,k==="construir"&&L!=="construir"&&(O.obra=Math.max(O.obra,.001)),L==="rentar"){let ue=re[0];ue.fijo=!0,ue.fase!=="fuera"&&ue.ruta.n===C[1]||(ue.fase!=="fuera"&&(ue.fase="fuera"),we(ue,h.rentar,3,1.35))}L==="construir"&&(O.obra=1,O.fase="abre")},nacer(){O.nace=0,F.gota(0,u[0]-16,16,9)},toque(){J.lanzar();let L=$e(J.toca(1,hm));if(L&&L.listo){let ue=J.toca(1,hm);L.abre=L.abre>.5?0:5.5,L.cx=ue[0]-L.X,L.cz=ue[2]-L.Z}let k=J.toca(1,0);k&&(F.gota(k[0],k[2],L?10:62,8),O.brote={x:k[0],z:k[2],r:0},L||O.frentes.push({x:k[0],z:k[2],r:0,v:74,a:7,f:5,f0:5,fin:190}))},presiona(L){L?(O.pres=1,O.x0=J.x,O.g0=O.giro,O.arr=0):(O.pres=0,O.suelto=1.1)},descanso(){O.prox=1.5,Pe()},limite(){},quieta(L){for(let k of C)k.p=1;O.nace=99,O.verbo=L,O.tv=60;for(let k=0;k<260;k++)at.cuadro(1/60,40+k/60,k<259)},cuadro(L,k,ue=!1){O.t=k,O.tv+=L,We.uTiempo.value=k;let ve=s.vertical;if(J.mover(L),O.nace>=0){let j=O.nace;O.nace+=L,j<2.75&&O.nace>=2.75&&j>0&&Pe()}for(let j of O.frentes)j.r+=j.v*L,j.f=j.plano?j.f0:j.f0*(1-j.r/j.fin);if(O.frentes=O.frentes.filter(j=>j.r<j.fin),O.pres){let j=J.x-O.x0;if(Math.abs(j)>.02&&(O.arr=1),O.arr){let Je=Et(O.g0-j*Mt(1,.8,ve),-.85,.75);O.vg=(Je-O.giro)/Math.max(L,.004)*.5,O.giro+=(Je-O.giro)*(1-Math.exp(-L*16))}}else O.suelto=Math.max(0,(O.suelto||0)-L),O.suelto>0?(O.giro+=O.vg*L*.6,O.vg*=Math.exp(-L*3.2),O.giro=Et(O.giro,-.95,.85)):(O.vg+=(-O.giro*7-O.vg*5.2)*L,O.giro+=O.vg*L);O.ten=Et(O.ten+(O.pres&&!O.arr?L/1.3:-L*2.6));let Ee=xe(k);s.apuntar(Ee),J.lanzar();let bt=J.f>.05&&!(O.pres&&O.arr),ct=bt?J.toca(1,hm):null,gn=$e(ct),Lt=J.toca(1,0);O.fan=J.dentro||O.verbo?0:O.fan+L;let Vt=O.verbo?h[O.verbo]:-1;for(let j of C){j.p=O.nace<0?0:j.p,O.nace>=0&&j.p<1&&!(j.i===3&&O.fase)&&(j.p=Et((O.nace-.1-j.i*.16)/2.3)),j.abre>0&&(j.abre-=L);let Je=0,ut=24,mt=-28,ft=j.foco;if(j===gn&&(Je=(9.5+14*O.ten)*J.f,ut=ct[0]-j.X,mt=ct[2]-j.Z),j.abre>0&&(Je=25,ut=j.cx+(24-j.cx)*Math.min(1,(5.5-j.abre)*.8),mt=j.cz+(-28-j.cz)*Math.min(1,(5.5-j.abre)*.8)),j.i===Vt&&O.verbo==="rentar"&&O.tv>.35&&(Je=25,ut=24,mt=-28),!Je&&O.fan>2.6&&j.listo){let _n=(O.fan-2.6)/5.2%4,In=Math.floor(_n),xo=_n-In;In===[0,1,2,3][j.i]&&(Je=9.5*Math.sin(Math.min(1,xo*1.15)*zi),ut=10+28*xo,mt=-28-13*Math.sin(xo*6.283))}if(j.i===2&&j.alza>.02&&(Je=0),j.listo||(Je=0),ft.r<.5)ft.x=ut,ft.z=mt;else{let _n=1-Math.exp(-L*13);ft.x+=(ut-ft.x)*_n,ft.z+=(mt-ft.z)*_n}!Je&&ft.r>.5&&(ft.x+=0),ft.r+=(Je-ft.r)*(1-Math.exp(-L*(Je>ft.r?6.5:5)))}{let j=Xe,Je=O.verbo==="comprar"?1:0;j.va+=((Je-j.alza)*26-j.va*7.4)*L,j.alza+=j.va*L;let ut=Math.max(0,j.alza);j.eje.position.y=ut*7.5,j.giro+=((Je?-.2+.16*Math.sin(O.tv*.7):0)-j.giro)*(1-Math.exp(-L*3)),j.eje.rotation.y=j.giro,j.placa.visible=j.tapa.visible=ut>.004;let mt=T.u;mt.uForma.value=Je?Math.min(1.36,mt.uForma.value+L/1.15):Math.max(0,mt.uForma.value-L/.6),T.malla.visible=mt.uForma.value>.001,mt.uMueve.value.z=-Ee.a+.3*Math.sin(k*1.15),mt.uMueve.value.w=ut*7.5+Math.sin(k*1.7)*.5}{let j=me;O.fase==="abre"?(O.obra-=L/1.15,O.obra<=.02&&(O.obra=.02,O.fase=O.verbo==="construir"?"obra":"cierra"),O.verbo!=="construir"&&(O.fase="cierra")):O.fase==="obra"?(O.obra+=L/8.2,O.verbo!=="construir"&&(O.fase="cierra")):O.fase==="cierra"&&(O.obra+=L/1.4),O.fase&&(O.obra>=1&&(O.obra=1,O.fase=null),j.p=O.obra,j.listo=!1),j.tapa.visible=j.p<.135,j.parados.visible=j.p>.985&&O.nace>2;let Je=O.fase==="obra"?1:0;O.gr=Mt(Je,O.gr||0,Math.exp(-L*2));let ut=t?2.4:-1.9;Ye.poner(ut+Math.sin(k*Mt(.16,.85,O.gr))*Mt(.35,.62,O.gr),Mt(24,27,O.gr)+Math.sin(k*Mt(.2,1.1,O.gr)+1)*Mt(5,11,O.gr),Mt(11,13,O.gr)+Math.sin(k*Mt(.24,2.1,O.gr))*Mt(2,7,O.gr))}for(let j of C){if(!j.listo)vv(b,j.tabla,j.p),j.m.uniforms.uLetra.value.w=Ai(.7,.98,j.p),j.p>=1&&(j.listo=!0,j.techo.vivo=!1,j.techo.q.fill(0),j.techo.v.fill(0)),j.parados.visible=j.p>.985;else{let ut=!1;for(let mt of w){let ft=mt.n,_n=j.cortina[ft],In=j.abre>.6||j.i===Vt&&O.verbo==="rentar"&&O.tv>.5?1:_n;j.hoja||(j.hoja=new Float32Array(8)),Math.abs(j.hoja[ft]-In)>.002&&(j.hoja[ft]+=(In-j.hoja[ft])*(1-Math.exp(-L*4.5)),j.tabla.pon(mt.id,mt.piv,0,3.3*j.hoja[ft]),ut=!0)}!j.techo.mover(L,j.foco,O.frentes,j.X,j.Z)&&ut&&j.tabla.lista()}let Je=j.i===Vt?1:0;j.color+=(Je-j.color)*(1-Math.exp(-L*7)),j.m.uniforms.uLetraC.value.set(...W2.map((ut,mt)=>Mt(ut,H2[mt],j.color)))}for(let j of C){let Je=j.listo&&(j.foco.r>.6||j.techo.vivo),ut=Ve.find(mt=>mt.nave===j.i);if(Je&&!ut){let mt=Ve.find(ft=>ft.nave<0);mt&&(mt.nave=j.i,mt.grupo.visible=!0,mt.grupo.position.set(j.X,0,j.Z))}else!Je&&ut&&(ut.nave=-1,ut.grupo.visible=!1)}for(let j of Ve)j.nave>=0&&bv(j,k+j.nave*7);let xn=[...ie,...Me,...re.filter(j=>j.fase!=="fuera"&&j.x!==void 0&&Math.abs(j.z-j.zc)<5).map(j=>({x:j.x,z:j.zc,d:1,v:6,largo:18}))];for(let j of[...ie,...Me]){let Je=1e9,ut=0;for(let ft of xn)if(ft!==j&&Math.abs(ft.z-j.z)<1.5){let _n=(ft.x-j.x)*j.d;_n<0&&(_n+=f*2);let In=_n-(ft.tractor||ft.largo?18:5);In<Je&&(Je=In,ut=ft.v)}let mt=Je<16?Math.min(j.v0,Math.max(0,ut*.9+(Je-5)*1.2)):j.v0;j.v+=Et(mt-j.v,-16*L,5*L),j.x+=j.v*j.d*L,j.x*j.d>f&&(j.x-=j.d*f*2)}for(let j of ie)sa(j,{x:j.x,z:j.z,h:j.d*zi/2,c:j.d*zi/2},()=>0);Me.forEach((j,Je)=>{p.position.set(j.x,.03,j.z),p.rotation.set(0,j.d*zi/2,0),p.updateMatrix(),_e.setMatrixAt(Je,p.matrix)}),_e.instanceMatrix.needsUpdate=!0;for(let j of re)ze(j,L);if(O.nace>3&&!O.verbo&&(O.prox-=L,O.prox<0)){O.prox=9+v()*4;let j=re.find(mt=>mt.fase==="fuera"),Je=Math.floor(v()*4),ut=C[Je];j&&ut.listo&&(j.fijo=!1,we(j,Je,ut.libres[0],1))}for(let j=0;j<6;j++)F.u.uAutoV.value[j]=j<2&&re[j].fase!=="fuera"&&re[j].fase!=="carga"?14:0;let Jn=F.u.uDedo.value;Lt&&J.f>.05?(Ae.set(Lt[0],0,Lt[2]),Jn.set(Lt[0],Lt[2],gn?0:(30+46*O.ten)*J.f,7.5+7*O.ten),O.flx=Lt[0],O.flz=Lt[2]):Jn.z=0,O.flor=Mt(J.f>.3&&!gn?30:0,O.flor,Math.exp(-L*5));let Ii=He.u.uFlorC.value;O.brote?(O.brote.r+=L*95,Ii.set(O.brote.x,O.brote.z,O.brote.r,0),He.u.uFlor.value=1-Ai(150,330,O.brote.r),O.brote.r>330&&(O.brote=null,O.flor=0)):(He.u.uFlor.value=1,Ii.set(O.flx||0,O.flz||0,O.flor,0)),F.mover(L),We.uAltura.value=0,We.uReflejoF.value=0,We.uMar.value=.12,We.uBruma.value.set(Ee.D+120,Ee.D+420,0,0),We.uFoco.value.set(t?0:14,t?2:-10,t?74:150,t?118:62),We.uFocoF.value.set(1,t?46:60),s.asolear(0,t?0:-6,t?122:150),s.lente.cerca=[Ee.D-120,Ee.D-62],s.lente.lejos=[Ee.D+84,Ee.D+260],s.lente.disco=.01,s.contacto.radio=5,s.contacto.px=44,s.contacto.fuerza=1.35,ue||s.pintar()}};return at}function Ar(n){if(n===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return n}function Nv(n,e){n.prototype=Object.create(e.prototype),n.prototype.constructor=n,n.__proto__=e}var ri={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Zl={duration:.5,overwrite:!1,delay:0},Cm,En,Xt,Ci=1e8,Ft=1/Ci,ym=Math.PI*2,X2=ym/4,Y2=0,Fv=Math.sqrt,j2=Math.cos,Z2=Math.sin,mn=function(e){return typeof e=="string"},tn=function(e){return typeof e=="function"},Cr=function(e){return typeof e=="number"},Mf=function(e){return typeof e>"u"},lr=function(e){return typeof e=="object"},ii=function(e){return e!==!1},Rm=function(){return typeof window<"u"},uf=function(e){return tn(e)||mn(e)},Ov=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},zn=Array.isArray,$2=/random\([^)]+\)/g,K2=/,\s*/g,Av=/(?:-?\.?\d|\.)+/gi,Pm=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Hs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,dm=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Im=/[+-]=-?[.\d]+/,J2=/[^,'"\[\]\s]+/gi,Q2=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,$t,or,Mm,Dm,mi={},pf={},Uv,Bv=function(e){return(pf=aa(e,mi))&&Vn},Sf=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},$l=function(e,t){return!t&&console.warn(e)},zv=function(e,t){return e&&(mi[e]=t)&&pf&&(pf[e]=t)||mi},Kl=function(){return 0},eC={suppressEvents:!0,isStart:!0,kill:!1},hf={suppressEvents:!0,kill:!1},tC={suppressEvents:!0},Lm={},ns=[],Sm={},Vv,ti={},pm={},Ev=30,ff=[],Nm="",Fm=function(e){var t=e[0],i,r;if(lr(t)||tn(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(r=ff.length;r--&&!ff[r].targetTest(t););i=ff[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new zm(e[r],i)))||e.splice(r,1);return e},is=function(e){return e._gsap||Fm(Ri(e))[0]._gsap},Om=function(e,t,i){return(i=e[t])&&tn(i)?e[t]():Mf(i)&&e.getAttribute&&e.getAttribute(t)||i},jn=function(e,t){return(e=e.split(",")).forEach(t)||e},nn=function(e){return Math.round(e*1e5)/1e5||0},Zt=function(e){return Math.round(e*1e7)/1e7||0},Ws=function(e,t){var i=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+r:i==="-"?e-r:i==="*"?e*r:e/r},nC=function(e,t){for(var i=t.length,r=0;e.indexOf(t[r])<0&&++r<i;);return r<i},mf=function(){var e=ns.length,t=ns.slice(0),i,r;for(Sm={},ns.length=0,i=0;i<e;i++)r=t[i],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Um=function(e){return!!(e._initted||e._startAt||e.add)},kv=function(e,t,i,r){ns.length&&!En&&mf(),e.render(t,i,r||!!(En&&t<0&&Um(e))),ns.length&&!En&&mf()},Gv=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(J2).length<2?t:mn(e)?e.trim():e},Hv=function(e){return e},gi=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},iC=function(e){return function(t,i){for(var r in i)r in t||r==="duration"&&e||r==="ease"||(t[r]=i[r])}},aa=function(e,t){for(var i in t)e[i]=t[i];return e},Cv=function n(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=lr(t[i])?n(e[i]||(e[i]={}),t[i]):t[i]);return e},gf=function(e,t){var i={},r;for(r in e)r in t||(i[r]=e[r]);return i},Xl=function(e){var t=e.parent||$t,i=e.keyframes?iC(zn(e.keyframes)):gi;if(ii(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},rC=function(e,t){for(var i=e.length,r=i===t.length;r&&i--&&e[i]===t[i];);return i<0},Wv=function(e,t,i,r,s){i===void 0&&(i="_first"),r===void 0&&(r="_last");var o=e[r],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[r]=t,t._prev=o,t.parent=t._dp=e,t},bf=function(e,t,i,r){i===void 0&&(i="_first"),r===void 0&&(r="_last");var s=t._prev,o=t._next;s?s._next=o:e[i]===t&&(e[i]=o),o?o._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},rs=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Vs=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},sC=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},bm=function(e,t,i,r){return e._startAt&&(En?e._startAt.revert(hf):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},oC=function n(e){return!e||e._ts&&n(e.parent)},Rv=function(e){return e._repeat?la(e._tTime,e=e.duration()+e._rDelay)*e:0},la=function(e,t){var i=Math.floor(e=Zt(e/t));return e&&i===e?i-1:i},xf=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},wf=function(e){return e._end=Zt(e._start+(e._tDur/Math.abs(e._ts||e._rts||Ft)||0))},Tf=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=Zt(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),wf(e),i._dirty||Vs(i,e)),e},qv=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=xf(e.rawTime(),t),(!t._dur||tc(0,t.totalDuration(),i)-t._tTime>Ft)&&t.render(i,!0)),Vs(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-Ft}},ar=function(e,t,i,r){return t.parent&&rs(t),t._start=Zt((Cr(i)?i:!i&&_f(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==$t?Ei(e,i,t):e._time)+t._delay),t._end=Zt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Wv(e,t,"_first","_last",e._sort?"_start":0),_f(t)||(e._recent=t),r||qv(e,t),e._ts<0&&Tf(e,e._tTime),e},Xv=function(e,t){return(mi.ScrollTrigger||Sf("scrollTrigger",t))&&mi.ScrollTrigger.create(t,e)},Yv=function(e,t,i,r,s){if(Gm(e,t,s),!e._initted)return 1;if(!i&&e._pt&&!En&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Vv!==ni.frame)return ns.push(e),e._lazy=[s,r],1},aC=function n(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||n(t))},_f=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},lC=function(e,t,i,r){var s=e.ratio,o=t<0||!t&&(!e._start&&aC(e)&&!(!e._initted&&_f(e))||(e._ts<0||e._dp._ts<0)&&!_f(e))?0:1,a=e._rDelay,l=0,c,u,f;if(a&&e._repeat&&(l=tc(0,e._tDur,t),u=la(l,a),e._yoyo&&u&1&&(o=1-o),u!==la(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||En||r||e._zTime===Ft||!t&&e._zTime){if(!e._initted&&Yv(e,t,r,i,l))return;for(f=e._zTime,e._zTime=t||(i?Ft:0),i||(i=t&&!f),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&bm(e,t,i,!0),e._onUpdate&&!i&&pi(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&pi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&rs(e,1),!i&&!En&&(pi(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},cC=function(e,t,i){var r;if(i>t)for(r=e._first;r&&r._start<=i;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=i;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},ca=function(e,t,i,r){var s=e._repeat,o=Zt(t)||0,a=e._tTime/e._tDur;return a&&!r&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:Zt(o*(s+1)+e._rDelay*s):o,a>0&&!r&&Tf(e,e._tTime=e._tDur*a),e.parent&&wf(e),i||Vs(e.parent,e),e},Pv=function(e){return e instanceof Bn?Vs(e):ca(e,e._dur)},uC={_start:0,endTime:Kl,totalDuration:Kl},Ei=function n(e,t,i){var r=e.labels,s=e._recent||uC,o=e.duration()>=Ci?s.endTime(!1):e._dur,a,l,c;return mn(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:i).totalDuration()/100:1)):a<0?(t in r||(r[t]=o),r[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&i&&(l=l/100*(zn(i)?i[0]:i).totalDuration()),a>1?n(e,t.substr(0,a-1),i)+l:o+l)):t==null?o:+t},Yl=function(e,t,i){var r=Cr(t[1]),s=(r?2:1)+(e<2?0:1),o=t[s],a,l;if(r&&(o.duration=t[1]),o.parent=i,e){for(a=o,l=i;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=ii(l.vars.inherit)&&l.parent;o.immediateRender=ii(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new on(t[0],o,t[s+1])},ss=function(e,t){return e||e===0?t(e):t},tc=function(e,t,i){return i<e?e:i>t?t:i},Cn=function(e,t){return!mn(e)||!(t=Q2.exec(e))?"":t[1]},hC=function(e,t,i){return ss(i,function(r){return tc(e,t,r)})},wm=[].slice,jv=function(e,t){return e&&lr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&lr(e[0]))&&!e.nodeType&&e!==or},fC=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(r){var s;return mn(r)&&!t||jv(r,1)?(s=i).push.apply(s,Ri(r)):i.push(r)})||i},Ri=function(e,t,i){return Xt&&!t&&Xt.selector?Xt.selector(e):mn(e)&&!i&&(Mm||!ua())?wm.call((t||Dm).querySelectorAll(e),0):zn(e)?fC(e,i):jv(e)?wm.call(e,0):e?[e]:[]},Tm=function(e){return e=Ri(e)[0]||$l("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return Ri(t,i.querySelectorAll?i:i===e?$l("Invalid scope")||Dm.createElement("div"):e)}},Zv=function(e){return e.sort(function(){return .5-Math.random()})},$v=function(e){if(tn(e))return e;var t=lr(e)?e:{each:e},i=ks(t.ease),r=t.from||0,s=parseFloat(t.base)||0,o={},a=r>0&&r<1,l=isNaN(r)||a,c=t.axis,u=r,f=r;return mn(r)?u=f={center:.5,edges:.5,end:1}[r]||0:!a&&l&&(u=r[0],f=r[1]),function(h,d,g){var x=(g||t).length,p=o[x],m,v,S,M,b,w,_,y,A;if(!p){if(A=t.grid==="auto"?0:(t.grid||[1,Ci])[1],!A){for(_=-Ci;_<(_=g[A++].getBoundingClientRect().left)&&A<x;);A<x&&A--}for(p=o[x]=[],m=l?Math.min(A,x)*u-.5:r%A,v=A===Ci?0:l?x*f/A-.5:r/A|0,_=0,y=Ci,w=0;w<x;w++)S=w%A-m,M=v-(w/A|0),p[w]=b=c?Math.abs(c==="y"?M:S):Fv(S*S+M*M),b>_&&(_=b),b<y&&(y=b);r==="random"&&Zv(p),p.max=_-y,p.min=y,p.v=x=(parseFloat(t.amount)||parseFloat(t.each)*(A>x?x-1:c?c==="y"?x/A:A:Math.max(A,x/A))||0)*(r==="edges"?-1:1),p.b=x<0?s-x:s,p.u=Cn(t.amount||t.each)||0,i=i&&x<0?TC(i):i}return x=(p[h]-p.min)/p.max||0,Zt(p.b+(i?i(x):x)*p.v)+p.u}},Am=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var r=Zt(Math.round(parseFloat(i)/e)*e*t);return(r-r%1)/t+(Cr(i)?0:Cn(i))}},Kv=function(e,t){var i=zn(e),r,s;return!i&&lr(e)&&(r=i=e.radius||Ci,e.values?(e=Ri(e.values),(s=!Cr(e[0]))&&(r*=r)):e=Am(e.increment)),ss(t,i?tn(e)?function(o){return s=e(o),Math.abs(s-o)<=r?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Ci,u=0,f=e.length,h,d;f--;)s?(h=e[f].x-a,d=e[f].y-l,h=h*h+d*d):h=Math.abs(e[f]-a),h<c&&(c=h,u=f);return u=!r||c<=r?e[u]:o,s||u===o||Cr(o)?u:u+Cn(o)}:Am(e))},Jv=function(e,t,i,r){return ss(zn(e)?!t:i===!0?!!(i=0):!r,function(){return zn(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(r=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*r)/r})},dC=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(r){return t.reduce(function(s,o){return o(s)},r)}},pC=function(e,t){return function(i){return e(parseFloat(i))+(t||Cn(i))}},mC=function(e,t,i){return ey(e,t,0,1,i)},Qv=function(e,t,i){return ss(i,function(r){return e[~~t(r)]})},gC=function n(e,t,i){var r=t-e;return zn(e)?Qv(e,n(0,e.length),t):ss(i,function(s){return(r+(s-e)%r)%r+e})},xC=function n(e,t,i){var r=t-e,s=r*2;return zn(e)?Qv(e,n(0,e.length-1),t):ss(i,function(o){return o=(s+(o-e)%s)%s||0,e+(o>r?s-o:o)})},ha=function(e){return e.replace($2,function(t){var i=t.indexOf("[")+1,r=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(K2);return Jv(i?r:+r[0],i?0:+r[1],+r[2]||1e-5)})},ey=function(e,t,i,r,s){var o=t-e,a=r-i;return ss(s,function(l){return i+((l-e)/o*a||0)})},_C=function n(e,t,i,r){var s=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!s){var o=mn(e),a={},l,c,u,f,h;if(i===!0&&(r=1)&&(i=null),o)e={p:e},t={p:t};else if(zn(e)&&!zn(t)){for(u=[],f=e.length,h=f-2,c=1;c<f;c++)u.push(n(e[c-1],e[c]));f--,s=function(g){g*=f;var x=Math.min(h,~~g);return u[x](g-x)},i=t}else r||(e=aa(zn(e)?[]:{},e));if(!u){for(l in t)Vm.call(a,e,l,"get",t[l]);s=function(g){return qm(g,a)||(o?e.p:e)}}}return ss(i,s)},Iv=function(e,t,i){var r=e.labels,s=Ci,o,a,l;for(o in r)a=r[o]-t,a<0==!!i&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},pi=function(e,t,i){var r=e.vars,s=r[t],o=Xt,a=e._ctx,l,c,u;if(s)return l=r[t+"Params"],c=r.callbackScope||e,i&&ns.length&&mf(),a&&(Xt=a),u=l?s.apply(c,l):s.call(c),Xt=o,u},Wl=function(e){return rs(e),e.scrollTrigger&&e.scrollTrigger.kill(!!En),e.progress()<1&&pi(e,"onInterrupt"),e},oa,ty=[],ny=function(e){if(e)if(e=!e.name&&e.default||e,Rm()||e.headless){var t=e.name,i=tn(e),r=t&&!i&&e.init?function(){this._props=[]}:e,s={init:Kl,render:qm,add:Vm,kill:FC,modifier:NC,rawVars:0},o={targetTest:0,get:0,getSetter:Af,aliases:{},register:0};if(ua(),e!==r){if(ti[t])return;gi(r,gi(gf(e,s),o)),aa(r.prototype,aa(s,gf(e,o))),ti[r.prop=t]=r,e.targetTest&&(ff.push(r),Lm[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}zv(t,r),e.register&&e.register(Vn,r,Zn)}else ty.push(e)},zt=255,ql={aqua:[0,zt,zt],lime:[0,zt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,zt],navy:[0,0,128],white:[zt,zt,zt],olive:[128,128,0],yellow:[zt,zt,0],orange:[zt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[zt,0,0],pink:[zt,192,203],cyan:[0,zt,zt],transparent:[zt,zt,zt,0]},mm=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*zt+.5|0},iy=function(e,t,i){var r=e?Cr(e)?[e>>16,e>>8&zt,e&zt]:0:ql.black,s,o,a,l,c,u,f,h,d,g;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),ql[e])r=ql[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&zt,r&zt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&zt,e&zt]}else if(e.substr(0,3)==="hsl"){if(r=g=e.match(Av),!t)l=+r[0]%360/360,c=+r[1]/100,u=+r[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,r.length>3&&(r[3]*=1),r[0]=mm(l+1/3,s,o),r[1]=mm(l,s,o),r[2]=mm(l-1/3,s,o);else if(~e.indexOf("="))return r=e.match(Pm),i&&r.length<4&&(r[3]=1),r}else r=e.match(Av)||ql.transparent;r=r.map(Number)}return t&&!g&&(s=r[0]/zt,o=r[1]/zt,a=r[2]/zt,f=Math.max(s,o,a),h=Math.min(s,o,a),u=(f+h)/2,f===h?l=c=0:(d=f-h,c=u>.5?d/(2-f-h):d/(f+h),l=f===s?(o-a)/d+(o<a?6:0):f===o?(a-s)/d+2:(s-o)/d+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(u*100+.5)),i&&r.length<4&&(r[3]=1),r},ry=function(e){var t=[],i=[],r=-1;return e.split(Er).forEach(function(s){var o=s.match(Hs)||[];t.push.apply(t,o),i.push(r+=o.length+1)}),t.c=i,t},Dv=function(e,t,i){var r="",s=(e+r).match(Er),o=t?"hsla(":"rgba(",a=0,l,c,u,f;if(!s)return e;if(s=s.map(function(h){return(h=iy(h,t,1))&&o+(t?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),i&&(u=ry(e),l=i.c,l.join(r)!==u.c.join(r)))for(c=e.replace(Er,"1").split(Hs),f=c.length-1;a<f;a++)r+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:i).shift());if(!c)for(c=e.split(Er),f=c.length-1;a<f;a++)r+=c[a]+s[a];return r+c[f]},Er=(function(){var n="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in ql)n+="|"+e+"\\b";return new RegExp(n+")","gi")})(),vC=/hsl[a]?\(/,Bm=function(e){var t=e.join(" "),i;if(Er.lastIndex=0,Er.test(t))return i=vC.test(t),e[1]=Dv(e[1],i),e[0]=Dv(e[0],i,ry(e[1])),!0},Jl,ni=(function(){var n=Date.now,e=500,t=33,i=n(),r=i,s=1e3/240,o=s,a=[],l,c,u,f,h,d,g=function x(p){var m=n()-r,v=p===!0,S,M,b,w;if((m>e||m<0)&&(i+=m-t),r+=m,b=r-i,S=b-o,(S>0||v)&&(w=++f.frame,h=b-f.time*1e3,f.time=b=b/1e3,o+=S+(S>=s?0:s-S),M=1),v||(l=c(x)),M)for(d=0;d<a.length;d++)a[d](b,h,w,p)};return f={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(p){return h/(1e3/(p||60))},wake:function(){Uv&&(!Mm&&Rm()&&(or=Mm=window,Dm=or.document||{},mi.gsap=Vn,(or.gsapVersions||(or.gsapVersions=[])).push(Vn.version),Bv(pf||or.GreenSockGlobals||!or.gsap&&or||{}),ty.forEach(ny)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=u||function(p){return setTimeout(p,o-f.time*1e3+1|0)},Jl=1,g(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Jl=0,c=Kl},lagSmoothing:function(p,m){e=p||1/0,t=Math.min(m||33,e)},fps:function(p){s=1e3/(p||240),o=f.time*1e3+s},add:function(p,m,v){var S=m?function(M,b,w,_){p(M,b,w,_),f.remove(S)}:p;return f.remove(p),a[v?"unshift":"push"](S),ua(),S},remove:function(p,m){~(m=a.indexOf(p))&&a.splice(m,1)&&d>=m&&d--},_listeners:a},f})(),ua=function(){return!Jl&&ni.wake()},St={},yC=/^[\d.\-M][\d.\-,\s]/,MC=/["']/g,SC=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),r=i[0],s=1,o=i.length,a,l,c;s<o;s++)l=i[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[r]=isNaN(c)?c.replace(MC,"").trim():+c,r=l.substr(a+1).trim();return t},bC=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<i?e.indexOf(")",i+1):i)},wC=function(e){var t=(e+"").split("("),i=St[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[SC(t[1])]:bC(e).split(",").map(Gv)):St._CE&&yC.test(e)?St._CE("",e):i},TC=function(e){return function(t){return 1-e(1-t)}},ks=function(e,t){return e&&(tn(e)?e:St[e]||wC(e))||t},qs=function(e,t,i,r){i===void 0&&(i=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:i,easeInOut:r},o;return jn(e,function(a){St[a]=mi[a]=s,St[o=a.toLowerCase()]=i;for(var l in s)St[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=St[a+"."+l]=s[l]}),s},sy=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},gm=function n(e,t,i){var r=t>=1?t:1,s=(i||(e?.3:.45))/(t<1?t:1),o=s/ym*(Math.asin(1/r)||0),a=function(u){return u===1?1:r*Math.pow(2,-10*u)*Z2((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:sy(a);return s=ym/s,l.config=function(c,u){return n(e,c,u)},l},xm=function n(e,t){t===void 0&&(t=1.70158);var i=function(o){return o?--o*o*((t+1)*o+t)+1:0},r=e==="out"?i:e==="in"?function(s){return 1-i(1-s)}:sy(i);return r.config=function(s){return n(e,s)},r};jn("Linear,Quad,Cubic,Quart,Quint,Strong",function(n,e){var t=e<5?e+1:e;qs(n+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});St.Linear.easeNone=St.none=St.Linear.easeIn;qs("Elastic",gm("in"),gm("out"),gm());(function(n,e){var t=1/e,i=2*t,r=2.5*t,s=function(a){return a<t?n*a*a:a<i?n*Math.pow(a-1.5/e,2)+.75:a<r?n*(a-=2.25/e)*a+.9375:n*Math.pow(a-2.625/e,2)+.984375};qs("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);qs("Expo",function(n){return Math.pow(2,10*(n-1))*n+n*n*n*n*n*n*(1-n)});qs("Circ",function(n){return-(Fv(1-n*n)-1)});qs("Sine",function(n){return n===1?1:-j2(n*X2)+1});qs("Back",xm("in"),xm("out"),xm());St.SteppedEase=St.steps=mi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,r=e+(t?0:1),s=t?1:0,o=1-Ft;return function(a){return((r*tc(0,o,a)|0)+s)*i}}};Zl.ease=St["quad.out"];jn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(n){return Nm+=n+","+n+"Params,"});var zm=function(e,t){this.id=Y2++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Om,this.set=t?t.getSetter:Af},Ql=(function(){function n(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,ca(this,+t.duration,1,1),this.data=t.data,Xt&&(this._ctx=Xt,Xt.data.push(this)),Jl||ni.wake()}var e=n.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,ca(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,r){if(ua(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Tf(this,i),!s._dp||s.parent||qv(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&ar(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===Ft||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),kv(this,i,r)),this},e.time=function(i,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+Rv(this))%(this._dur+this._rDelay)||(i?this._dur:0),r):this._time},e.totalProgress=function(i,r){return arguments.length?this.totalTime(this.totalDuration()*i,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+Rv(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*s,r):this._repeat?la(this._tTime,s)+1:1},e.timeScale=function(i,r){if(!arguments.length)return this._rts===-Ft?0:this._rts;if(this._rts===i)return this;var s=this.parent&&this._ts?xf(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-Ft?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(tc(-Math.abs(this._delay),a,s),r!==!1),wf(this),sC(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{ua(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Ft,o;if(s)for(this._tTime-=Ft,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=r+Ft){s=!1;break}o=o._next}this.totalTime(r,s)}return this},e.startTime=function(i){if(arguments.length){this._start=Zt(i);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&ar(r,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(ii(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var r=this.parent||this._dp;return r?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?xf(r.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=tC);var r=En;return En=i,Um(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),En=r,this},e.globalTime=function(i){for(var r=this,s=arguments.length?i:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(i):s},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,Pv(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var r=this._time;return this._rDelay=i,Pv(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,r){return this.totalTime(Ei(this,i),ii(r))},e.restart=function(i,r){return this.play().totalTime(i?-this._delay:0,ii(r)),this._dur||(this._zTime=-Ft),this},e.play=function(i,r){return i!=null&&this.seek(i,r),this.reversed(!1).paused(!1)},e.reverse=function(i,r){return i!=null&&this.seek(i||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(i,r){return i!=null&&this.seek(i,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-Ft:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ft,this},e.isActive=function(){var i=this.parent||this._dp,r=this._start,s;return!!(!i||this._ts&&this._initted&&i.isActive()&&(s=i.rawTime(!0))>=r&&s<this.endTime(!0)-Ft)},e.eventCallback=function(i,r,s){var o=this.vars;return arguments.length>1?(r?(o[i]=r,s&&(o[i+"Params"]=s),i==="onUpdate"&&(this._onUpdate=r)):delete o[i],this):o[i]},e.then=function(i){var r=this,s=r._prom;return new Promise(function(o){var a=tn(i)?i:Hv,l=function(){var u=r.then;r.then=null,s&&s(),tn(a)&&(a=a(r))&&(a.then||a===r)&&(r.then=u),o(a),r.then=u};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},e.kill=function(){Wl(this)},n})();gi(Ql.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ft,_prom:0,_ps:!1,_rts:1});var Bn=(function(n){Nv(e,n);function e(i,r){var s;return i===void 0&&(i={}),s=n.call(this,i)||this,s.labels={},s.smoothChildTiming=!!i.smoothChildTiming,s.autoRemoveChildren=!!i.autoRemoveChildren,s._sort=ii(i.sortChildren),$t&&ar(i.parent||$t,Ar(s),r),i.reversed&&s.reverse(),i.paused&&s.paused(!0),i.scrollTrigger&&Xv(Ar(s),i.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,o){return Yl(0,arguments,this),this},t.from=function(r,s,o){return Yl(1,arguments,this),this},t.fromTo=function(r,s,o,a){return Yl(2,arguments,this),this},t.set=function(r,s,o){return s.duration=0,s.parent=this,Xl(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new on(r,s,Ei(this,o),1),this},t.call=function(r,s,o){return ar(this,on.delayedCall(0,r,s),o)},t.staggerTo=function(r,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new on(r,o,Ei(this,l)),this},t.staggerFrom=function(r,s,o,a,l,c,u){return o.runBackwards=1,Xl(o).immediateRender=ii(o.immediateRender),this.staggerTo(r,s,o,a,l,c,u)},t.staggerFromTo=function(r,s,o,a,l,c,u,f){return a.startAt=o,Xl(a).immediateRender=ii(a.immediateRender),this.staggerTo(r,s,a,l,c,u,f)},t.render=function(r,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=r<=0?0:Zt(r),f=this._zTime<0!=r<0&&(this._initted||!c),h,d,g,x,p,m,v,S,M,b,w,_;if(this!==$t&&u>l&&r>=0&&(u=l),u!==this._tTime||o||f){if(a!==this._time&&c&&(u+=this._time-a,r+=this._time-a),h=u,M=this._start,S=this._ts,m=!S,f&&(c||(a=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(w=this._yoyo,p=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(p*100+r,s,o);if(h=Zt(u%p),u===l?(x=this._repeat,h=c):(b=Zt(u/p),x=~~b,x&&x===b&&(h=c,x--),h>c&&(h=c)),b=la(this._tTime,p),!a&&this._tTime&&b!==x&&this._tTime-b*p-this._dur<=0&&(b=x),w&&x&1&&(h=c-h,_=1),x!==b&&!this._lock){var y=w&&b&1,A=y===(w&&x&1);if(x<b&&(y=!y),a=y?0:u%c?c:u,this._lock=1,this.render(a||(_?0:Zt(x*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&pi(this,"onRepeat"),this.vars.repeatRefresh&&!_&&(this.invalidate()._lock=1,b=x),a&&a!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,A&&(this._lock=2,a=y?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!_&&this.invalidate()),this._lock=0,!this._ts&&!m)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=cC(this,Zt(a),Zt(h)),v&&(u-=h-(h=v._start))),this._tTime=u,this._time=h,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,a=0),!a&&u&&c&&!s&&!b&&(pi(this,"onStart"),this._tTime!==u))return this;if(h>=a&&r>=0)for(d=this._first;d;){if(g=d._next,(d._act||h>=d._start)&&d._ts&&v!==d){if(d.parent!==this)return this.render(r,s,o);if(d.render(d._ts>0?(h-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(h-d._start)*d._ts,s,o),h!==this._time||!this._ts&&!m){v=0,g&&(u+=this._zTime=-Ft);break}}d=g}else{d=this._last;for(var E=r<0?r:h;d;){if(g=d._prev,(d._act||E<=d._end)&&d._ts&&v!==d){if(d.parent!==this)return this.render(r,s,o);if(d.render(d._ts>0?(E-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(E-d._start)*d._ts,s,o||En&&Um(d)),h!==this._time||!this._ts&&!m){v=0,g&&(u+=this._zTime=E?-Ft:Ft);break}}d=g}}if(v&&!s&&(this.pause(),v.render(h>=a?0:-Ft)._zTime=h>=a?1:-1,this._ts))return this._start=M,wf(this),this.render(r,s,o);this._onUpdate&&!s&&pi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(M===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&rs(this,1),!s&&!(r<0&&!a)&&(u||a||!l)&&(pi(this,u===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var o=this;if(Cr(s)||(s=Ei(this,s,r)),!(r instanceof Ql)){if(zn(r))return r.forEach(function(a){return o.add(a,s)}),this;if(mn(r))return this.addLabel(r,s);if(tn(r))r=on.delayedCall(0,r);else return this}return this!==r?ar(this,r,s):this},t.getChildren=function(r,s,o,a){r===void 0&&(r=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Ci);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof on?s&&l.push(c):(o&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===r)return s[o]},t.remove=function(r){return mn(r)?this.removeLabel(r):tn(r)?this.killTweensOf(r):(r.parent===this&&bf(this,r),r===this._recent&&(this._recent=this._last),Vs(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Zt(ni.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),n.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=Ei(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,o){var a=on.delayedCall(0,s||Kl,o);return a.data="isPause",this._hasPause=1,ar(this,a,Ei(this,r))},t.removePause=function(r){var s=this._first;for(r=Ei(this,r);s;)s._start===r&&s.data==="isPause"&&rs(s),s=s._next},t.killTweensOf=function(r,s,o){for(var a=this.getTweensOf(r,o),l=a.length;l--;)ts!==a[l]&&a[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var o=[],a=Ri(r),l=this._first,c=Cr(s),u;l;)l instanceof on?nC(l._targets,a)&&(c?(!ts||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(r,s){s=s||{};var o=this,a=Ei(o,r),l=s,c=l.startAt,u=l.onStart,f=l.onStartParams,h=l.immediateRender,d,g=on.to(o,gi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Ft,onStart:function(){if(o.pause(),!d){var p=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());g._dur!==p&&ca(g,p,0,1).render(g._time,!0,!0),d=1}u&&u.apply(g,f||[])}},s));return h?g.render(0):g},t.tweenFromTo=function(r,s,o){return this.tweenTo(s,gi({startAt:{time:Ei(this,r)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),Iv(this,Ei(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),Iv(this,Ei(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+Ft)},t.shiftChildren=function(r,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(r=Zt(r);a;)a._start>=o&&(a._start+=r,a._end+=r),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=r);return Vs(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return n.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),Vs(this)},t.totalDuration=function(r){var s=0,o=this,a=o._last,l=Ci,c,u,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-r:r));if(o._dirty){for(f=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,ar(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!f&&!o._dp||f&&f.smoothChildTiming)&&(o._start+=Zt(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;ca(o,o===$t&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(r){if($t._ts&&(kv($t,xf(r,$t)),Vv=ni.frame),ni.frame>=Ev){Ev+=ri.autoSleep||120;var s=$t._first;if((!s||!s._ts)&&ri.autoSleep&&ni._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||ni.sleep()}}},e})(Ql);gi(Bn.prototype,{_lock:0,_hasPause:0,_forcing:0});var AC=function(e,t,i,r,s,o,a){var l=new Zn(this._pt,e,t,0,1,Wm,null,s),c=0,u=0,f,h,d,g,x,p,m,v;for(l.b=i,l.e=r,i+="",r+="",(m=~r.indexOf("random("))&&(r=ha(r)),o&&(v=[i,r],o(v,e,t),i=v[0],r=v[1]),h=i.match(dm)||[];f=dm.exec(r);)g=f[0],x=r.substring(c,f.index),d?d=(d+1)%5:x.substr(-5)==="rgba("&&(d=1),g!==h[u++]&&(p=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:x||u===1?x:",",s:p,c:g.charAt(1)==="="?Ws(p,g)-p:parseFloat(g)-p,m:d&&d<4?Math.round:0},c=dm.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=a,(Im.test(r)||m)&&(l.e=0),this._pt=l,l},Vm=function(e,t,i,r,s,o,a,l,c,u){tn(r)&&(r=r(s||0,e,o));var f=e[t],h=i!=="get"?i:tn(f)?c?e[t.indexOf("set")||!tn(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():f,d=tn(f)?c?IC:ay:Hm,g;if(mn(r)&&(~r.indexOf("random(")&&(r=ha(r)),r.charAt(1)==="="&&(g=Ws(h,r)+(Cn(h)||0),(g||g===0)&&(r=g))),!u||h!==r||Em)return!isNaN(h*r)&&r!==""?(g=new Zn(this._pt,e,t,+h||0,r-(h||0),typeof f=="boolean"?LC:ly,0,d),c&&(g.fp=c),a&&g.modifier(a,this,e),this._pt=g):(!f&&!(t in e)&&Sf(t,r),AC.call(this,e,t,h,r,d,l||ri.stringFilter,c))},EC=function(e,t,i,r,s){if(tn(e)&&(e=jl(e,s,t,i,r)),!lr(e)||e.style&&e.nodeType||zn(e)||Ov(e))return mn(e)?jl(e,s,t,i,r):e;var o={},a;for(a in e)o[a]=jl(e[a],s,t,i,r);return o},km=function(e,t,i,r,s,o){var a,l,c,u;if(ti[e]&&(a=new ti[e]).init(s,a.rawVars?t[e]:EC(t[e],r,s,o,i),i,r,o)!==!1&&(i._pt=l=new Zn(i._pt,s,e,0,1,a.render,a,0,a.priority),i!==oa))for(c=i._ptLookup[i._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},ts,Em,Gm=function n(e,t,i){var r=e.vars,s=r.ease,o=r.startAt,a=r.immediateRender,l=r.lazy,c=r.onUpdate,u=r.runBackwards,f=r.yoyoEase,h=r.keyframes,d=r.autoRevert,g=e._dur,x=e._startAt,p=e._targets,m=e.parent,v=m&&m.data==="nested"?m.vars.targets:p,S=e._overwrite==="auto"&&!Cm,M=e.timeline,b=r.easeReverse||f,w,_,y,A,E,I,D,C,N,H,Y,z,Z;if(M&&(!h||!s)&&(s="none"),e._ease=ks(s,Zl.ease),e._rEase=b&&(ks(b)||e._ease),e._from=!M&&!!r.runBackwards,e._from&&(e.ratio=1),!M||h&&!r.stagger){if(C=p[0]?is(p[0]).harness:0,z=C&&r[C.prop],w=gf(r,Lm),x&&(x._zTime<0&&x.progress(1),t<0&&u&&a&&!d?x.render(-1,!0):x.revert(u&&g?hf:eC),x._lazy=0),o){if(rs(e._startAt=on.set(p,gi({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!x&&ii(l),startAt:null,delay:0,onUpdate:c&&function(){return pi(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(En||!a&&!d)&&e._startAt.revert(hf),a&&g&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(u&&g&&!x){if(t&&(a=!1),y=gi({overwrite:!1,data:"isFromStart",lazy:a&&!x&&ii(l),immediateRender:a,stagger:0,parent:m},w),z&&(y[C.prop]=z),rs(e._startAt=on.set(p,y)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(En?e._startAt.revert(hf):e._startAt.render(-1,!0)),e._zTime=t,!a)n(e._startAt,Ft,Ft);else if(!t)return}for(e._pt=e._ptCache=0,l=g&&ii(l)||l&&!g,_=0;_<p.length;_++){if(E=p[_],D=E._gsap||Fm(p)[_]._gsap,e._ptLookup[_]=H={},Sm[D.id]&&ns.length&&mf(),Y=v===p?_:v.indexOf(E),C&&(N=new C).init(E,z||w,e,Y,v)!==!1&&(e._pt=A=new Zn(e._pt,E,N.name,0,1,N.render,N,0,N.priority),N._props.forEach(function(X){H[X]=A}),N.priority&&(I=1)),!C||z)for(y in w)ti[y]&&(N=km(y,w,e,Y,E,v))?N.priority&&(I=1):H[y]=A=Vm.call(e,E,y,"get",w[y],Y,v,0,r.stringFilter);e._op&&e._op[_]&&e.kill(E,e._op[_]),S&&e._pt&&(ts=e,$t.killTweensOf(E,H,e.globalTime(t)),Z=!e.parent,ts=0),e._pt&&l&&(Sm[D.id]=1)}I&&Xm(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!Z,h&&t<=0&&M.render(Ci,!0,!0)},CC=function(e,t,i,r,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,f,h,d;if(!c)for(c=e._ptCache[t]=[],h=e._ptLookup,d=e._targets.length;d--;){if(u=h[d][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Em=1,e.vars[t]="+=0",Gm(e,a),Em=0,l?$l(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(d=c.length;d--;)f=c[d],u=f._pt||f,u.s=(r||r===0)&&!s?r:u.s+(r||0)+o*u.c,u.c=i-u.s,f.e&&(f.e=nn(i)+Cn(f.e)),f.b&&(f.b=u.s+Cn(f.b))},RC=function(e,t){var i=e[0]?is(e[0]).harness:0,r=i&&i.aliases,s,o,a,l;if(!r)return t;s=aa({},t);for(o in r)if(o in s)for(l=r[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},PC=function(e,t,i,r){var s=t.ease||r||"power1.inOut",o,a;if(zn(t))a=i[e]||(i[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=i[o]||(i[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},jl=function(e,t,i,r,s){return tn(e)?e.call(t,i,r,s):mn(e)&&~e.indexOf("random(")?ha(e):e},vf=Nm+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",oy={};jn(vf+",id,stagger,delay,duration,paused,scrollTrigger",function(n){return oy[n]=1});vf=vf.split(",");var on=(function(n){Nv(e,n);function e(i,r,s,o){var a;typeof r=="number"&&(s.duration=r,r=s,s=null),a=n.call(this,o?r:Xl(r))||this;var l=a.vars,c=l.duration,u=l.delay,f=l.immediateRender,h=l.stagger,d=l.overwrite,g=l.keyframes,x=l.defaults,p=l.scrollTrigger,m=r.parent||$t,v=(zn(i)||Ov(i)?Cr(i[0]):"length"in r)?[i]:Ri(i),S,M,b,w,_,y,A,E;if(a._targets=v.length?Fm(v):$l("GSAP target "+i+" not found. https://gsap.com",!ri.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,g||h||uf(c)||uf(u)){r=a.vars;var I=r.easeReverse||r.yoyoEase;if(S=a.timeline=new Bn({data:"nested",defaults:x||{},targets:m&&m.data==="nested"?m.vars.targets:v}),S.kill(),S.parent=S._dp=Ar(a),S._start=0,h||uf(c)||uf(u)){if(w=v.length,A=h&&$v(h),lr(h))for(_ in h)~vf.indexOf(_)&&(E||(E={}),E[_]=h[_]);for(M=0;M<w;M++)b=gf(r,oy),b.stagger=0,I&&(b.easeReverse=I),E&&aa(b,E),y=v[M],b.duration=+jl(c,Ar(a),M,y,v),b.delay=(+jl(u,Ar(a),M,y,v)||0)-a._delay,!h&&w===1&&b.delay&&(a._delay=u=b.delay,a._start+=u,b.delay=0),S.to(y,b,A?A(M,y,v):0),S._ease=St.none;S.duration()?c=u=0:a.timeline=0}else if(g){Xl(gi(S.vars.defaults,{ease:"none"})),S._ease=ks(g.ease||r.ease||"none");var D=0,C,N,H;if(zn(g))g.forEach(function(Y){return S.to(v,Y,">")}),S.duration();else{b={};for(_ in g)_==="ease"||_==="easeEach"||PC(_,g[_],b,g.easeEach);for(_ in b)for(C=b[_].sort(function(Y,z){return Y.t-z.t}),D=0,M=0;M<C.length;M++)N=C[M],H={ease:N.e,duration:(N.t-(M?C[M-1].t:0))/100*c},H[_]=N.v,S.to(v,H,D),D+=H.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||a.duration(c=S.duration())}else a.timeline=0;return d===!0&&!Cm&&(ts=Ar(a),$t.killTweensOf(v),ts=0),ar(m,Ar(a),s),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(f||!c&&!g&&a._start===Zt(m._time)&&ii(f)&&oC(Ar(a))&&m.data!=="nested")&&(a._tTime=-Ft,a.render(Math.max(0,-u)||0)),p&&Xv(Ar(a),p),a}var t=e.prototype;return t.render=function(r,s,o){var a=this._time,l=this._tDur,c=this._dur,u=r<0,f=r>l-Ft&&!u?l:r<Ft?0:r,h,d,g,x,p,m,v,S;if(!c)lC(this,r,s,o);else if(f!==this._tTime||!r||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=f,S=this.timeline,this._repeat){if(x=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(x*100+r,s,o);if(h=Zt(f%x),f===l?(g=this._repeat,h=c):(p=Zt(f/x),g=~~p,g&&g===p?(h=c,g--):h>c&&(h=c)),m=this._yoyo&&g&1,m&&(h=c-h),p=la(this._tTime,x),h===a&&!o&&this._initted&&g===p)return this._tTime=f,this;g!==p&&this.vars.repeatRefresh&&!m&&!this._lock&&h!==x&&this._initted&&(this._lock=o=1,this.render(Zt(x*g),!0).invalidate()._lock=0)}if(!this._initted){if(Yv(this,u?r:h,o,s,f))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==p))return this;if(c!==this._dur)return this.render(r,s,o)}if(this._rEase){var M=h<a;if(M!==this._inv){var b=M?a:c-a;this._inv=M,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=b?(M?-1:1)/b:0,this._invScale=M?-this.ratio:1-this.ratio,this._invEase=M?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(h/c);if(this._from&&(this.ratio=v=1-v),this._tTime=f,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&f&&!s&&!p&&(pi(this,"onStart"),this._tTime!==f))return this;for(d=this._pt;d;)d.r(v,d.d),d=d._next;S&&S.render(r<0?r:S._dur*S._ease(h/this._dur),s,o)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(u&&bm(this,r,s,o),pi(this,"onUpdate")),this._repeat&&g!==p&&this.vars.onRepeat&&!s&&this.parent&&pi(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&bm(this,r,!0,!0),(r||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&rs(this,1),!s&&!(u&&!a)&&(f||a||m)&&(pi(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),n.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,o,a,l){Jl||ni.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Gm(this,c),u=this._ease(c/this._dur),CC(this,r,s,o,a,u,c,l)?this.resetTo(r,s,o,a,1):(Tf(this,0),this.parent||Wv(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Wl(this):this.scrollTrigger&&this.scrollTrigger.kill(!!En),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,ts&&ts.vars.overwrite!==!0)._first||Wl(this),this.parent&&o!==this.timeline.totalDuration()&&ca(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=r?Ri(r):a,c=this._ptLookup,u=this._pt,f,h,d,g,x,p,m;if((!s||s==="all")&&rC(a,l))return s==="all"&&(this._pt=0),Wl(this);for(f=this._op=this._op||[],s!=="all"&&(mn(s)&&(x={},jn(s,function(v){return x[v]=1}),s=x),s=RC(a,s)),m=a.length;m--;)if(~l.indexOf(a[m])){h=c[m],s==="all"?(f[m]=s,g=h,d={}):(d=f[m]=f[m]||{},g=s);for(x in g)p=h&&h[x],p&&((!("kill"in p.d)||p.d.kill(x)===!0)&&bf(this,p,"_pt"),delete h[x]),d!=="all"&&(d[x]=1)}return this._initted&&!this._pt&&u&&Wl(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return Yl(1,arguments)},e.delayedCall=function(r,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(r,s,o){return Yl(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,o){return $t.killTweensOf(r,s,o)},e})(Ql);gi(on.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});jn("staggerTo,staggerFrom,staggerFromTo",function(n){on[n]=function(){var e=new Bn,t=wm.call(arguments,0);return t.splice(n==="staggerFromTo"?5:4,0,0),e[n].apply(e,t)}});var Hm=function(e,t,i){return e[t]=i},ay=function(e,t,i){return e[t](i)},IC=function(e,t,i,r){return e[t](r.fp,i)},DC=function(e,t,i){return e.setAttribute(t,i)},Af=function(e,t){return tn(e[t])?ay:Mf(e[t])&&e.setAttribute?DC:Hm},ly=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},LC=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Wm=function(e,t){var i=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;i;)r=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+r,i=i._next;r+=t.c}t.set(t.t,t.p,r,t)},qm=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},NC=function(e,t,i,r){for(var s=this._pt,o;s;)o=s._next,s.p===r&&s.modifier(e,t,i),s=o},FC=function(e){for(var t=this._pt,i,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?bf(this,t,"_pt"):t.dep||(i=1),t=r;return!i},OC=function(e,t,i,r){r.mSet(e,t,r.m.call(r.tween,i,r.mt),r)},Xm=function(e){for(var t=e._pt,i,r,s,o;t;){for(i=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:o)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:o=t,t=i}e._pt=s},Zn=(function(){function n(t,i,r,s,o,a,l,c,u){this.t=i,this.s=s,this.c=o,this.p=r,this.r=a||ly,this.d=l||this,this.set=c||Hm,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=n.prototype;return e.modifier=function(i,r,s){this.mSet=this.mSet||this.set,this.set=OC,this.m=i,this.mt=s,this.tween=r},n})();jn(Nm+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(n){return Lm[n]=1});mi.TweenMax=mi.TweenLite=on;mi.TimelineLite=mi.TimelineMax=Bn;$t=new Bn({sortChildren:!1,defaults:Zl,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ri.stringFilter=Bm;var Gs=[],df={},UC=[],Lv=0,BC=0,_m=function(e){return(df[e]||UC).map(function(t){return t()})},ec=function(){var e=Date.now(),t=[];e-Lv>2&&(_m("matchMediaInit"),Gs.forEach(function(i){var r=i.queries,s=i.conditions,o,a,l,c;for(a in r)o=or.matchMedia(r[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(i.revert(),l&&t.push(i))}),_m("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(r){return i.add(null,r)})}),Lv=e,_m("matchMedia"))},cy=(function(){function n(t,i){this.selector=i&&Tm(i),this.data=[],this._r=[],this.isReverted=!1,this.id=BC++,t&&this.add(t)}var e=n.prototype;return e.add=function(i,r,s){tn(i)&&(s=r,r=i,i=tn);var o=this,a=function(){var c=Xt,u=o.selector,f;return c&&c!==o&&c.data.push(o),s&&(o.selector=Tm(s)),Xt=o,f=r.apply(o,arguments),tn(f)&&o._r.push(f),Xt=c,o.selector=u,o.isReverted=!1,f};return o.last=a,i===tn?a(o,function(l){return o.add(null,l)}):i?o[i]=a:a},e.ignore=function(i){var r=Xt;Xt=null,i(this),Xt=r},e.getTweens=function(){var i=[];return this.data.forEach(function(r){return r instanceof n?i.push.apply(i,r.getTweens()):r instanceof on&&!(r.parent&&r.parent.data==="nested")&&i.push(r)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,r){var s=this;if(i?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(i)}),l=s.data.length;l--;)c=s.data[l],c instanceof Bn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof on)&&c.revert&&c.revert(i);s._r.forEach(function(u){return u(i,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),r){for(var o=Gs.length;o--;)Gs[o].id===this.id&&Gs.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(ec):a.removeEventListener("change",ec)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},n})(),zC=(function(){function n(t){this.contexts=[],this.scope=t,Xt&&Xt.data.push(this)}var e=n.prototype;return e.add=function(i,r,s){lr(i)||(i={matches:i});var o=new cy(0,s||this.scope),a=o.conditions={},l,c,u;Xt&&!o.selector&&(o.selector=Xt.selector),this.contexts.push(o),r=o.add("onMatch",r),o.queries=i;for(c in i)c==="all"?u=1:(l=or.matchMedia(i[c]),l&&(Gs.indexOf(o)<0&&Gs.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(ec):l.addEventListener("change",ec),(o._mqs||(o._mqs=[])).push(l)));return u&&r(o,function(f){return o.add(null,f)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(r){return r.kill(i,!0)})},n})(),yf={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(r){return ny(r)})},timeline:function(e){return new Bn(e)},getTweensOf:function(e,t){return $t.getTweensOf(e,t)},getProperty:function(e,t,i,r){mn(e)&&(e=Ri(e)[0]);var s=is(e||{}).get,o=i?Hv:Gv;return i==="native"&&(i=""),e&&(t?o((ti[t]&&ti[t].get||s)(e,t,i,r)):function(a,l,c){return o((ti[a]&&ti[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,i){if(e=Ri(e),e.length>1){var r=e.map(function(u){return Vn.quickSetter(u,t,i)}),s=r.length;return function(u){for(var f=s;f--;)r[f](u)}}e=e[0]||{};var o=ti[t],a=is(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var f=new o;oa._pt=0,f.init(e,i?u+i:u,oa,0,[e]),f.render(1,f),oa._pt&&qm(1,oa)}:a.set(e,l);return o?c:function(u){return c(e,l,i?u+i:u,a,1)}},quickTo:function(e,t,i){var r,s=Vn.to(e,gi((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),i||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return $t.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=ks(e.ease,Zl.ease)),Cv(Zl,e||{})},config:function(e){return Cv(ri,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,r=e.plugins,s=e.defaults,o=e.extendTimeline;(r||"").split(",").forEach(function(a){return a&&!ti[a]&&!mi[a]&&$l(t+" effect requires "+a+" plugin.")}),pm[t]=function(a,l,c){return i(Ri(a),gi(l||{},s),c)},o&&(Bn.prototype[t]=function(a,l,c){return this.add(pm[t](a,lr(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){St[e]=ks(t)},parseEase:function(e,t){return arguments.length?ks(e,t):St},getById:function(e){return $t.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new Bn(e),r,s;for(i.smoothChildTiming=ii(e.smoothChildTiming),$t.remove(i),i._dp=0,i._time=i._tTime=$t._time,r=$t._first;r;)s=r._next,(t||!(!r._dur&&r instanceof on&&r.vars.onComplete===r._targets[0]))&&ar(i,r,r._start-r._delay),r=s;return ar($t,i,0),i},context:function(e,t){return e?new cy(e,t):Xt},matchMedia:function(e){return new zC(e)},matchMediaRefresh:function(){return Gs.forEach(function(e){var t=e.conditions,i,r;for(r in t)t[r]&&(t[r]=!1,i=1);i&&e.revert()})||ec()},addEventListener:function(e,t){var i=df[e]||(df[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=df[e],r=i&&i.indexOf(t);r>=0&&i.splice(r,1)},utils:{wrap:gC,wrapYoyo:xC,distribute:$v,random:Jv,snap:Kv,normalize:mC,getUnit:Cn,clamp:hC,splitColor:iy,toArray:Ri,selector:Tm,mapRange:ey,pipe:dC,unitize:pC,interpolate:_C,shuffle:Zv},install:Bv,effects:pm,ticker:ni,updateRoot:Bn.updateRoot,plugins:ti,globalTimeline:$t,core:{PropTween:Zn,globals:zv,Tween:on,Timeline:Bn,Animation:Ql,getCache:is,_removeLinkedListItem:bf,reverting:function(){return En},context:function(e){return e&&Xt&&(Xt.data.push(e),e._ctx=Xt),Xt},suppressOverwrites:function(e){return Cm=e}}};jn("to,from,fromTo,delayedCall,set,killTweensOf",function(n){return yf[n]=on[n]});ni.add(Bn.updateRoot);oa=yf.to({},{duration:0});var VC=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},kC=function(e,t){var i=e._targets,r,s,o;for(r in t)for(s=i.length;s--;)o=e._ptLookup[s][r],o&&(o=o.d)&&(o._pt&&(o=VC(o,r)),o&&o.modifier&&o.modifier(t[r],e,i[s],r))},vm=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,s,o){o._onInit=function(a){var l,c;if(mn(s)&&(l={},jn(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}kC(a,s)}}}},Vn=yf.registerPlugin({name:"attr",init:function(e,t,i,r,s){var o,a,l;this.tween=i;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],r,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var i=t._pt;i;)En?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},vm("roundProps",Am),vm("modifiers"),vm("snap",Kv))||yf;on.version=Bn.version=Vn.version="3.15.1";Uv=1;Rm()&&ua();var GC=St.Power0,HC=St.Power1,WC=St.Power2,qC=St.Power3,XC=St.Power4,YC=St.Linear,jC=St.Quad,ZC=St.Cubic,$C=St.Quart,KC=St.Quint,JC=St.Strong,QC=St.Elastic,e3=St.Back,t3=St.SteppedEase,n3=St.Bounce,i3=St.Sine,r3=St.Expo,s3=St.Circ;var uy,os,da,Jm,Zs,o3,hy,Qm,a3=function(){return typeof window<"u"},Pr={},js=180/Math.PI,pa=Math.PI/180,fa=Math.atan2,fy=1e8,e0=/([A-Z])/g,l3=/(left|right|width|margin|padding|x)/i,c3=/[\s,\(]\S/,cr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},jm=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},u3=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},h3=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},f3=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},d3=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},yy=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},My=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},p3=function(e,t,i){return e.style[t]=i},m3=function(e,t,i){return e.style.setProperty(t,i)},g3=function(e,t,i){return e._gsap[t]=i},x3=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},_3=function(e,t,i,r,s){var o=e._gsap;o.scaleX=o.scaleY=i,o.renderTransform(s,o)},v3=function(e,t,i,r,s){var o=e._gsap;o[t]=i,o.renderTransform(s,o)},Kt="transform",si=Kt+"Origin",y3=function n(e,t){var i=this,r=this.target,s=r.style,o=r._gsap;if(e in Pr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=cr[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return i.tfm[a]=Rr(r,a)}):this.tfm[e]=o.x?o[e]:Rr(r,e),e===si&&(this.tfm.zOrigin=o.zOrigin);else return cr.transform.split(",").forEach(function(a){return n.call(i,a,t)});if(this.props.indexOf(Kt)>=0)return;o.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(si,t,"")),e=Kt}(s||t)&&this.props.push(e,t,s[e])},Sy=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},M3=function(){var e=this.props,t=this.target,i=t.style,r=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?i[e[s]]=e[s+2]:i.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(e0,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)r[o]=this.tfm[o];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=Qm(),(!s||!s.isStart)&&!i[Kt]&&(Sy(i),r.zOrigin&&i[si]&&(i[si]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},by=function(e,t){var i={target:e,props:[],revert:M3,save:y3};return e._gsap||Vn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return i.save(r)}),i},wy,Zm=function(e,t){var i=os.createElementNS?os.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):os.createElement(e);return i&&i.style?i:os.createElement(e)},xi=function n(e,t,i){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(e0,"-$1").toLowerCase())||r.getPropertyValue(t)||!i&&n(e,ma(t)||t,1)||""},dy="O,Moz,ms,Ms,Webkit".split(","),ma=function(e,t,i){var r=t||Zs,s=r.style,o=5;if(e in s&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(dy[o]+e in s););return o<0?null:(o===3?"ms":o>=0?dy[o]:"")+e},$m=function(){a3()&&window.document&&(uy=window,os=uy.document,da=os.documentElement,Zs=Zm("div")||{style:{}},o3=Zm("div"),Kt=ma(Kt),si=Kt+"Origin",Zs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",wy=!!ma("perspective"),Qm=Vn.core.reverting,Jm=1)},py=function(e){var t=e.ownerSVGElement,i=Zm("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),s;r.style.display="block",i.appendChild(r),da.appendChild(i);try{s=r.getBBox()}catch{}return i.removeChild(r),da.removeChild(i),s},my=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},Ty=function(e){var t,i;try{t=e.getBBox()}catch{t=py(e),i=1}return t&&(t.width||t.height)||i||(t=py(e)),t&&!t.width&&!t.x&&!t.y?{x:+my(e,["x","cx","x1"])||0,y:+my(e,["y","cy","y1"])||0,width:0,height:0}:t},Ay=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Ty(e))},ls=function(e,t){if(t){var i=e.style,r;t in Pr&&t!==si&&(t=Kt),i.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(r==="--"?t:t.replace(e0,"-$1").toLowerCase())):i.removeAttribute(t)}},as=function(e,t,i,r,s,o){var a=new Zn(e._pt,t,i,0,1,o?My:yy);return e._pt=a,a.b=r,a.e=s,e._props.push(i),a},gy={deg:1,rad:1,turn:1},S3={grid:1,flex:1},cs=function n(e,t,i,r){var s=parseFloat(i)||0,o=(i+"").trim().substr((s+"").length)||"px",a=Zs.style,l=l3.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),f=100,h=r==="px",d=r==="%",g,x,p,m;if(r===o||!s||gy[r]||gy[o])return s;if(o!=="px"&&!h&&(s=n(e,t,i,"px")),m=e.getCTM&&Ay(e),(d||o==="%")&&(Pr[t]||~t.indexOf("adius")))return g=m?e.getBBox()[l?"width":"height"]:e[u],nn(d?s/g*f:s/100*g);if(a[l?"width":"height"]=f+(h?o:r),x=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!c?e:e.parentNode,m&&(x=(e.ownerSVGElement||{}).parentNode),(!x||x===os||!x.appendChild)&&(x=os.body),p=x._gsap,p&&d&&p.width&&l&&p.time===ni.time&&!p.uncache)return nn(s/p.width*f);if(d&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=f+r,g=e[u],v?e.style[t]=v:ls(e,t)}else(d||o==="%")&&!S3[xi(x,"display")]&&(a.position=xi(e,"position")),x===e&&(a.position="static"),x.appendChild(Zs),g=Zs[u],x.removeChild(Zs),a.position="absolute";return l&&d&&(p=is(x),p.time=ni.time,p.width=x[u]),nn(h?g*s/f:g&&s?f/g*s:0)},Rr=function(e,t,i,r){var s;return Jm||$m(),t in cr&&t!=="transform"&&(t=cr[t],~t.indexOf(",")&&(t=t.split(",")[0])),Pr[t]&&t!=="transform"?(s=rc(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Cf(xi(e,si))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=Ef[t]&&Ef[t](e,t,i)||xi(e,t)||Om(e,t)||(t==="opacity"?1:0))),i&&!~(s+"").trim().indexOf(" ")?cs(e,t,s,i)+i:s},b3=function(e,t,i,r){if(!i||i==="none"){var s=ma(t,e,1),o=s&&xi(e,s,1);o&&o!==i?(t=s,i=o):t==="borderColor"&&(i=xi(e,"borderTopColor"))}var a=new Zn(this._pt,e.style,t,0,1,Wm),l=0,c=0,u,f,h,d,g,x,p,m,v,S,M,b;if(a.b=i,a.e=r,i+="",r+="",r.substring(0,6)==="var(--"&&(r=xi(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(x=e.style[t],e.style[t]=r,r=xi(e,t)||r,x?e.style[t]=x:ls(e,t)),u=[i,r],Bm(u),i=u[0],r=u[1],h=i.match(Hs)||[],b=r.match(Hs)||[],b.length){for(;f=Hs.exec(r);)p=f[0],v=r.substring(l,f.index),g?g=(g+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(g=1),p!==(x=h[c++]||"")&&(d=parseFloat(x)||0,M=x.substr((d+"").length),p.charAt(1)==="="&&(p=Ws(d,p)+M),m=parseFloat(p),S=p.substr((m+"").length),l=Hs.lastIndex-S.length,S||(S=S||ri.units[t]||M,l===r.length&&(r+=S,a.e+=S)),M!==S&&(d=cs(e,t,x,S)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:d,c:m-d,m:g&&g<4||t==="zIndex"?Math.round:0});a.c=l<r.length?r.substring(l,r.length):""}else a.r=t==="display"&&r==="none"?My:yy;return Im.test(r)&&(a.e=0),this._pt=a,a},xy={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},w3=function(e){var t=e.split(" "),i=t[0],r=t[1]||"50%";return(i==="top"||i==="bottom"||r==="left"||r==="right")&&(e=i,i=r,r=e),t[0]=xy[i]||i,t[1]=xy[r]||r,t.join(" ")},T3=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,r=i.style,s=t.u,o=i._gsap,a,l,c;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Pr[a]&&(l=1,a=a==="transformOrigin"?si:Kt),ls(i,a);l&&(ls(i,Kt),o&&(o.svg&&i.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",rc(i,1),o.uncache=1,Sy(r)))}},Ef={clearProps:function(e,t,i,r,s){if(s.data!=="isFromStart"){var o=e._pt=new Zn(e._pt,t,i,0,0,T3);return o.u=r,o.pr=-10,o.tween=s,e._props.push(i),1}}},ic=[1,0,0,1,0,0],Ey={},Cy=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},_y=function(e){var t=xi(e,Kt);return Cy(t)?ic:t.substr(7).match(Pm).map(nn)},t0=function(e,t){var i=e._gsap||is(e),r=e.style,s=_y(e),o,a,l,c;return i.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?ic:s):(s===ic&&!e.offsetParent&&e!==da&&!i.svg&&(l=r.display,r.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,da.appendChild(e)),s=_y(e),l?r.display=l:ls(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):da.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Km=function(e,t,i,r,s,o){var a=e._gsap,l=s||t0(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,f=a.xOffset||0,h=a.yOffset||0,d=l[0],g=l[1],x=l[2],p=l[3],m=l[4],v=l[5],S=t.split(" "),M=parseFloat(S[0])||0,b=parseFloat(S[1])||0,w,_,y,A;i?l!==ic&&(_=d*p-g*x)&&(y=M*(p/_)+b*(-x/_)+(x*v-p*m)/_,A=M*(-g/_)+b*(d/_)-(d*v-g*m)/_,M=y,b=A):(w=Ty(e),M=w.x+(~S[0].indexOf("%")?M/100*w.width:M),b=w.y+(~(S[1]||S[0]).indexOf("%")?b/100*w.height:b)),r||r!==!1&&a.smooth?(m=M-c,v=b-u,a.xOffset=f+(m*d+v*x)-m,a.yOffset=h+(m*g+v*p)-v):a.xOffset=a.yOffset=0,a.xOrigin=M,a.yOrigin=b,a.smooth=!!r,a.origin=t,a.originIsAbsolute=!!i,e.style[si]="0px 0px",o&&(as(o,a,"xOrigin",c,M),as(o,a,"yOrigin",u,b),as(o,a,"xOffset",f,a.xOffset),as(o,a,"yOffset",h,a.yOffset)),e.setAttribute("data-svg-origin",M+" "+b)},rc=function(e,t){var i=e._gsap||new zm(e);if("x"in i&&!t&&!i.uncache)return i;var r=e.style,s=i.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=xi(e,si)||"0",u,f,h,d,g,x,p,m,v,S,M,b,w,_,y,A,E,I,D,C,N,H,Y,z,Z,X,ae,oe,fe,Se,V,te;return u=f=h=x=p=m=v=S=M=0,d=g=1,i.svg=!!(e.getCTM&&Ay(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[Kt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Kt]!=="none"?l[Kt]:"")),r.scale=r.rotate=r.translate="none"),_=t0(e,i.svg),i.svg&&(i.uncache?(Z=e.getBBox(),c=i.xOrigin-Z.x+"px "+(i.yOrigin-Z.y)+"px",z=""):z=!t&&e.getAttribute("data-svg-origin"),Km(e,z||c,!!z||i.originIsAbsolute,i.smooth!==!1,_)),b=i.xOrigin||0,w=i.yOrigin||0,_!==ic&&(I=_[0],D=_[1],C=_[2],N=_[3],u=H=_[4],f=Y=_[5],_.length===6?(d=Math.sqrt(I*I+D*D),g=Math.sqrt(N*N+C*C),x=I||D?fa(D,I)*js:0,v=C||N?fa(C,N)*js+x:0,v&&(g*=Math.abs(Math.cos(v*pa))),i.svg&&(u-=b-(b*I+w*C),f-=w-(b*D+w*N))):(te=_[6],Se=_[7],ae=_[8],oe=_[9],fe=_[10],V=_[11],u=_[12],f=_[13],h=_[14],y=fa(te,fe),p=y*js,y&&(A=Math.cos(-y),E=Math.sin(-y),z=H*A+ae*E,Z=Y*A+oe*E,X=te*A+fe*E,ae=H*-E+ae*A,oe=Y*-E+oe*A,fe=te*-E+fe*A,V=Se*-E+V*A,H=z,Y=Z,te=X),y=fa(-C,fe),m=y*js,y&&(A=Math.cos(-y),E=Math.sin(-y),z=I*A-ae*E,Z=D*A-oe*E,X=C*A-fe*E,V=N*E+V*A,I=z,D=Z,C=X),y=fa(D,I),x=y*js,y&&(A=Math.cos(y),E=Math.sin(y),z=I*A+D*E,Z=H*A+Y*E,D=D*A-I*E,Y=Y*A-H*E,I=z,H=Z),p&&Math.abs(p)+Math.abs(x)>359.9&&(p=x=0,m=180-m),d=nn(Math.sqrt(I*I+D*D+C*C)),g=nn(Math.sqrt(Y*Y+te*te)),y=fa(H,Y),v=Math.abs(y)>2e-4?y*js:0,M=V?1/(V<0?-V:V):0),i.svg&&(z=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!Cy(xi(e,Kt)),z&&e.setAttribute("transform",z))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(d*=-1,v+=x<=0?180:-180,x+=x<=0?180:-180):(g*=-1,v+=v<=0?180:-180)),t=t||i.uncache,i.x=u-((i.xPercent=u&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+o,i.y=f-((i.yPercent=f&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-f)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+o,i.z=h+o,i.scaleX=nn(d),i.scaleY=nn(g),i.rotation=nn(x)+a,i.rotationX=nn(p)+a,i.rotationY=nn(m)+a,i.skewX=v+a,i.skewY=S+a,i.transformPerspective=M+o,(i.zOrigin=parseFloat(c.split(" ")[2])||!t&&i.zOrigin||0)&&(r[si]=Cf(c)),i.xOffset=i.yOffset=0,i.force3D=ri.force3D,i.renderTransform=i.svg?E3:wy?Ry:A3,i.uncache=0,i},Cf=function(e){return(e=e.split(" "))[0]+" "+e[1]},Ym=function(e,t,i){var r=Cn(t);return nn(parseFloat(t)+parseFloat(cs(e,"x",i+"px",r)))+r},A3=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Ry(e,t)},Xs="0deg",nc="0px",Ys=") ",Ry=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.z,c=i.rotation,u=i.rotationY,f=i.rotationX,h=i.skewX,d=i.skewY,g=i.scaleX,x=i.scaleY,p=i.transformPerspective,m=i.force3D,v=i.target,S=i.zOrigin,M="",b=m==="auto"&&e&&e!==1||m===!0;if(S&&(f!==Xs||u!==Xs)){var w=parseFloat(u)*pa,_=Math.sin(w),y=Math.cos(w),A;w=parseFloat(f)*pa,A=Math.cos(w),o=Ym(v,o,_*A*-S),a=Ym(v,a,-Math.sin(w)*-S),l=Ym(v,l,y*A*-S+S)}p!==nc&&(M+="perspective("+p+Ys),(r||s)&&(M+="translate("+r+"%, "+s+"%) "),(b||o!==nc||a!==nc||l!==nc)&&(M+=l!==nc||b?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Ys),c!==Xs&&(M+="rotate("+c+Ys),u!==Xs&&(M+="rotateY("+u+Ys),f!==Xs&&(M+="rotateX("+f+Ys),(h!==Xs||d!==Xs)&&(M+="skew("+h+", "+d+Ys),(g!==1||x!==1)&&(M+="scale("+g+", "+x+Ys),v.style[Kt]=M||"translate(0, 0)"},E3=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.rotation,c=i.skewX,u=i.skewY,f=i.scaleX,h=i.scaleY,d=i.target,g=i.xOrigin,x=i.yOrigin,p=i.xOffset,m=i.yOffset,v=i.forceCSS,S=parseFloat(o),M=parseFloat(a),b,w,_,y,A;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=pa,c*=pa,b=Math.cos(l)*f,w=Math.sin(l)*f,_=Math.sin(l-c)*-h,y=Math.cos(l-c)*h,c&&(u*=pa,A=Math.tan(c-u),A=Math.sqrt(1+A*A),_*=A,y*=A,u&&(A=Math.tan(u),A=Math.sqrt(1+A*A),b*=A,w*=A)),b=nn(b),w=nn(w),_=nn(_),y=nn(y)):(b=f,y=h,w=_=0),(S&&!~(o+"").indexOf("px")||M&&!~(a+"").indexOf("px"))&&(S=cs(d,"x",o,"px"),M=cs(d,"y",a,"px")),(g||x||p||m)&&(S=nn(S+g-(g*b+x*_)+p),M=nn(M+x-(g*w+x*y)+m)),(r||s)&&(A=d.getBBox(),S=nn(S+r/100*A.width),M=nn(M+s/100*A.height)),A="matrix("+b+","+w+","+_+","+y+","+S+","+M+")",d.setAttribute("transform",A),v&&(d.style[Kt]=A)},C3=function(e,t,i,r,s){var o=360,a=mn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?js:1),c=l-r,u=r+c+"deg",f,h;return a&&(f=s.split("_")[1],f==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),f==="cw"&&c<0?c=(c+o*fy)%o-~~(c/o)*o:f==="ccw"&&c>0&&(c=(c-o*fy)%o-~~(c/o)*o)),e._pt=h=new Zn(e._pt,t,i,r,c,u3),h.e=u,h.u="deg",e._props.push(i),h},vy=function(e,t){for(var i in t)e[i]=t[i];return e},R3=function(e,t,i){var r=vy({},i._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=i.style,a,l,c,u,f,h,d,g;r.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),o[Kt]=t,a=rc(i,1),ls(i,Kt),i.setAttribute("transform",c)):(c=getComputedStyle(i)[Kt],o[Kt]=t,a=rc(i,1),o[Kt]=c);for(l in Pr)c=r[l],u=a[l],c!==u&&s.indexOf(l)<0&&(d=Cn(c),g=Cn(u),f=d!==g?cs(i,l,c,g):parseFloat(c),h=parseFloat(u),e._pt=new Zn(e._pt,a,l,f,h-f,jm),e._pt.u=g||0,e._props.push(l));vy(a,r)};jn("padding,margin,Width,Radius",function(n,e){var t="Top",i="Right",r="Bottom",s="Left",o=(e<3?[t,i,r,s]:[t+s,t+i,r+i,r+s]).map(function(a){return e<2?n+a:"border"+a+n});Ef[e>1?"border"+n:n]=function(a,l,c,u,f){var h,d;if(arguments.length<4)return h=o.map(function(g){return Rr(a,g,c)}),d=h.join(" "),d.split(h[0]).length===5?h[0]:d;h=(u+"").split(" "),d={},o.forEach(function(g,x){return d[g]=h[x]=h[x]||h[(x-1)/2|0]}),a.init(l,d,f)}});var n0={name:"css",register:$m,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,r,s){var o=this._props,a=e.style,l=i.vars.startAt,c,u,f,h,d,g,x,p,m,v,S,M,b,w,_,y,A;Jm||$m(),this.styles=this.styles||by(e),y=this.styles.props,this.tween=i;for(x in t)if(x!=="autoRound"&&(u=t[x],!(ti[x]&&km(x,t,i,r,e,s)))){if(d=typeof u,g=Ef[x],d==="function"&&(u=u.call(i,r,e,s),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=ha(u)),g)g(this,e,x,u,i)&&(_=1);else if(x.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(x)+"").trim(),u+="",Er.lastIndex=0,Er.test(c)||(p=Cn(c),m=Cn(u),m?p!==m&&(c=cs(e,x,c,m)+m):p&&(u+=p)),this.add(a,"setProperty",c,u,r,s,0,0,x),o.push(x),y.push(x,0,a[x]);else if(d!=="undefined"){if(l&&x in l?(c=typeof l[x]=="function"?l[x].call(i,r,e,s):l[x],mn(c)&&~c.indexOf("random(")&&(c=ha(c)),Cn(c+"")||c==="auto"||(c+=ri.units[x]||Cn(Rr(e,x))||""),(c+"").charAt(1)==="="&&(c=Rr(e,x))):c=Rr(e,x),h=parseFloat(c),v=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),f=parseFloat(u),x in cr&&(x==="autoAlpha"&&(h===1&&Rr(e,"visibility")==="hidden"&&f&&(h=0),y.push("visibility",0,a.visibility),as(this,a,"visibility",h?"inherit":"hidden",f?"inherit":"hidden",!f)),x!=="scale"&&x!=="transform"&&(x=cr[x],~x.indexOf(",")&&(x=x.split(",")[0]))),S=x in Pr,S){if(this.styles.save(x),A=u,d==="string"&&u.substring(0,6)==="var(--"){if(u=xi(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var E=e.style.perspective;e.style.perspective=u,u=xi(e,"perspective"),E?e.style.perspective=E:ls(e,"perspective")}f=parseFloat(u)}if(M||(b=e._gsap,b.renderTransform&&!t.parseTransform||rc(e,t.parseTransform),w=t.smoothOrigin!==!1&&b.smooth,M=this._pt=new Zn(this._pt,a,Kt,0,1,b.renderTransform,b,0,-1),M.dep=1),x==="scale")this._pt=new Zn(this._pt,b,"scaleY",b.scaleY,(v?Ws(b.scaleY,v+f):f)-b.scaleY||0,jm),this._pt.u=0,o.push("scaleY",x),x+="X";else if(x==="transformOrigin"){y.push(si,0,a[si]),u=w3(u),b.svg?Km(e,u,0,w,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==b.zOrigin&&as(this,b,"zOrigin",b.zOrigin,m),as(this,a,x,Cf(c),Cf(u)));continue}else if(x==="svgOrigin"){Km(e,u,1,w,0,this);continue}else if(x in Ey){C3(this,b,x,h,v?Ws(h,v+u):u);continue}else if(x==="smoothOrigin"){as(this,b,"smooth",b.smooth,u);continue}else if(x==="force3D"){b[x]=u;continue}else if(x==="transform"){R3(this,u,e);continue}}else x in a||(x=ma(x)||x);if(S||(f||f===0)&&(h||h===0)&&!c3.test(u)&&x in a)p=(c+"").substr((h+"").length),f||(f=0),m=Cn(u)||(x in ri.units?ri.units[x]:p),p!==m&&(h=cs(e,x,c,m)),this._pt=new Zn(this._pt,S?b:a,x,h,(v?Ws(h,v+f):f)-h,!S&&(m==="px"||x==="zIndex")&&t.autoRound!==!1?d3:jm),this._pt.u=m||0,S&&A!==u?(this._pt.b=c,this._pt.e=A,this._pt.r=f3):p!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=h3);else if(x in a)b3.call(this,e,x,c,v?v+u:u);else if(x in e)this.add(e,x,c||e[x],v?v+u:u,r,s);else if(x!=="parseTransform"){Sf(x,u);continue}S||(x in a?y.push(x,0,a[x]):typeof e[x]=="function"?y.push(x,2,e[x]()):y.push(x,1,c||e[x])),o.push(x)}}_&&Xm(this)},render:function(e,t){if(t.tween._time||!Qm())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:Rr,aliases:cr,getSetter:function(e,t,i){var r=cr[t];return r&&r.indexOf(",")<0&&(t=r),t in Pr&&t!==si&&(e._gsap.x||Rr(e,"x"))?i&&hy===i?t==="scale"?x3:g3:(hy=i||{})&&(t==="scale"?_3:v3):e.style&&!Mf(e.style[t])?p3:~t.indexOf("-")?m3:Af(e,t)},core:{_removeProperty:ls,_getMatrix:t0}};Vn.utils.checkPrefix=ma;Vn.core.getStyleSaver=by;(function(n,e,t,i){var r=jn(n+","+e+","+t,function(s){Pr[s]=1});jn(e,function(s){ri.units[s]="deg",Ey[s]=1}),cr[r[13]]=n+","+e,jn(i,function(s){var o=s.split(":");cr[o[1]]=r[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");jn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(n){ri.units[n]="px"});Vn.registerPlugin(n0);var ga=Vn.registerPlugin(n0)||Vn,AO=ga.core.Tween;var Rf=class{constructor(e){this.stop=()=>{for(let i of this.animations)i.stop()};let t=new Set;for(let i of e)i&&t.add(i.grouped||i);this.animations=[...t]}get finished(){return Promise.all(this.animations.map(e=>e.finished))}getAll(e){return this.animations[0][e]}attachTimeline(e){let t=this.animations.map(i=>i.attachTimeline(e));return()=>{t.forEach((i,r)=>{i&&i(),this.animations[r].stop()})}}get time(){return this.getAll("time")}set time(e){for(let t of this.animations)t.time=e}get speed(){return this.getAll("speed")}set speed(e){for(let t of this.animations)t.speed=e}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return Py(this.animations,"duration")}get iterationDuration(){return Py(this.animations,"iterationDuration")}play(){for(let e of this.animations)e.play()}pause(){for(let e of this.animations)e.pause()}cancel(){for(let e of this.animations)e.cancel()}complete(){for(let e of this.animations)e.complete()}};function Py(n,e){let t=0;for(let i=0;i<n.length;i++){let r=n[i][e];r!==null&&r>t&&(t=r)}return t}var xa=class extends Rf{then(e,t){return this.finished.finally(e).then(()=>{})}};function i0(n,e){n.indexOf(e)===-1&&n.push(e)}function Ir(n,e){let t=n.indexOf(e);t>-1&&n.splice(t,1)}var _i=(n,e,t)=>t>e?e:t<n?n:t;var Rn={};var sc=n=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(n);var $s=n=>typeof n=="object"&&n!==null;var oc=n=>/^0[^.\s]+$/u.test(n);function r0(n){let e;return()=>(e===void 0&&(e=n()),e)}var Dr=n=>n;var ac=(...n)=>n.reduce((e,t)=>i=>t(e(i)));var Ks=(n,e,t)=>{let i=e-n;return i?(t-n)/i:1};var _a=class{constructor(){this.subscriptions=[]}add(e){return i0(this.subscriptions,e),()=>this.remove(e)}remove(e){Ir(this.subscriptions,e)}notify(e,t,i){let r=this.subscriptions.length;if(r)if(r===1)this.subscriptions[0](e,t,i);else for(let s=0;s<r;s++){let o=this.subscriptions[s];o&&o(e,t,i)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}};var an=n=>n*1e3,vi=n=>n/1e3;var s0=(n,e)=>e?n*(1e3/e):0;var Iy=(n,e,t)=>{let i=e-n;return((t-n)%i+i)%i+n};var o0=(n,e,t)=>n*(3*(1-n)*((1-n)*e+n*t)+n*n);function us(n,e,t,i){return n===e&&t===i?Dr:r=>{let s=0,o=1,a=r;for(let l=0;;l++){a>=s&&a<=o||(a=(s+o)/2);let c=o0(a,n,t)-r;if(c*c<1e-28||l===40)break;c>0?o=a:s=a,a-=c*1e-7/(o0(a+1e-7,n,t)-r-c)}return o0(a,e,i)}}var Pf=n=>e=>e<=.5?n(2*e)/2:(2-n(2*(1-e)))/2;var Js=n=>e=>1-n(1-e);var a0=us(.33,1.53,.69,.99),lc=Js(a0),Dy=Pf(lc);var Ly=n=>n>=1?1:(n*=2)<1?.5*lc(n):.5*(2-Math.pow(2,-10*(n-1)));var If=n=>1-Math.sin(Math.acos(n)),Ny=Js(If),Fy=Pf(If);var l0=us(.42,0,1,1),c0=us(0,0,.58,1),va=us(.42,0,.58,1);var Lr=n=>Array.isArray(n)&&typeof n[0]!="number";function cc(n,e){return Lr(n)?n[Iy(0,n.length,e)]:n}var Qs=n=>Array.isArray(n)&&typeof n[0]=="number";var P3={linear:Dr,easeIn:l0,easeInOut:va,easeOut:c0,circIn:If,circInOut:Fy,circOut:Ny,backIn:lc,backInOut:Dy,backOut:a0,anticipate:Ly},I3=n=>typeof n=="string",Nr=n=>{if(Qs(n)){typeof process<"u";let[e,t,i,r]=n;return us(e,t,i,r)}else if(I3(n))return typeof process<"u",P3[n];return n};var Pn={delta:0,timestamp:0,isProcessing:!1};var Df;function D3(){Df=void 0}var Dt={now:()=>(Df===void 0&&Dt.set(Pn.isProcessing||Rn.useManualTiming?Pn.timestamp:performance.now()),Df),set:n=>{Df=n,queueMicrotask(D3)}};var eo=n=>n.startsWith("--");function to(n,e,t){eo(e)?n.style.setProperty(e,t):n.style[e]=t}var Oy=(n,e,t)=>n.animate(e,t),Uy=(n,e,t)=>new Animation(new KeyframeEffect(n,e,t));function ya(n,{repeat:e,repeatType:t="loop"},i,r=1){let s,o,a=0;for(let u=0;u<n.length;u++){let f=n[u];f!==null&&(a++||(s=f),o=f)}let c=r<0||e&&t!=="loop"&&e%2===1?0:a-1;return!c||i===void 0?c?o:s:i}var no=(n,e,t=10)=>{let i="",r=Math.max(Math.round(e/t),2);for(let s=0;s<r;s++)i+=Math.round(n(s/(r-1))*1e4)/1e4+", ";return`linear(${i.substring(0,i.length-2)})`};function Ma(n,e=50,t=2e4,i){let r=0,s=n.next(r);for(i?.push(s.value);!s.done&&r<t;)r+=e,s=n.next(r),i?.push(s.value);return r>=t?1/0:r}function io(n,e=100,t){let{keyframes:i,velocity:r}=n,s=i&&i[i.length-1]-i[0],o=t({...n,velocity:r&&s?r*e/s:r,keyframes:[0,e]}),a=Math.min(Ma(o),2e4);return{type:"keyframes",ease:l=>o.next(a*l).value/e,duration:vi(a)}}var By=100,zy=10,L3=1,N3=800,Gy=.3,F3=.3,O3=.01,U3=2,B3=.005,z3=.5,V3=.01,k3=10,Vy=.05,Hy=n=>n<0?1/Math.max(1+n,Vy):Math.max(1-n,Vy);function Wy(n,e){if(!(n>1))return 1;let t=Math.sqrt(n*n-1),i=n-t,r=n+t,s=2*t*Math.exp(-e)*(1+e);return qy(o=>r*Math.exp(-i*o)-i*Math.exp(-r*o)-s,o=>Math.exp(-r*o)-Math.exp(-i*o),e)/e}function d0(n,e){return n*Math.sqrt(1-e*e)}var G3=12;function qy(n,e,t){let i=t;for(let r=1;r<G3;r++)i=i-n(i)/e(i);return i}var h0=.001;function H3({duration:n=N3,bounce:e=Gy}){let t,i,r=Hy(e);n=_i(V3,k3,vi(n)),r<1?(t=c=>{let u=c*r,f=u*n,h=d0(c,r),d=Math.exp(-f);return h0-u/h*d},i=c=>{let f=c*r*n,h=r*r*c*c*n,d=Math.exp(-f),g=d0(c*c,r);return(-t(c)+h0>0?-1:1)*-h*d/g}):(t=c=>{let u=Math.exp(-c*n),f=c*n+1;return-h0+u*f},i=c=>{let u=Math.exp(-c*n),f=-c*(n*n);return u*f});let s=5/n,o=qy(t,i,s),a=o*Wy(r,o*n),l=a*a;return{stiffness:l,damping:r*2*Math.sqrt(l),duration:an(n)}}var p0=(n,e)=>(e?n>=0:n>0)&&n<1/0;function f0(n,e){if(p0(n,e))return n}function Xy(n){let e=f0(n.stiffness),t=f0(n.damping,!0),i=f0(n.mass),r={...n,stiffness:e??By,damping:t??zy,mass:i??L3,isResolvedFromDuration:!1,isTimeDefined:(e??t??i)===void 0&&(n.duration!==void 0||n.bounce!==void 0)};if(r.isTimeDefined){if(n.visualDuration){let s=Hy(n.bounce||0),o=2*Math.PI/(n.visualDuration*1.2)*Wy(s,2*Math.PI/1.2);r.stiffness=o*o,r.damping=2*s*Math.sqrt(r.stiffness)}else Object.assign(r,H3(r)),r.isResolvedFromDuration=!0;(!p0(r.stiffness)||!p0(r.damping,!0))&&(r.stiffness=By,r.damping=zy)}return r}function ky(n=F3,e=Gy){let t=typeof n!="object"?{visualDuration:n,keyframes:[0,1],bounce:e}:n,i=t.keyframes[0],r=t.keyframes[t.keyframes.length-1],s={done:!1,value:i},{stiffness:o,damping:a,mass:l,duration:c,isResolvedFromDuration:u,isTimeDefined:f}=Xy(t),h=_=>u?0:-vi(_),d=a/(2*Math.sqrt(o*l)),g=vi(Math.sqrt(o/l)),x=d*g,p={target:r,delta:r-i,velocity:h(t.velocity)||0,restSpeed:0,restDelta:0},m=()=>{let _=Math.abs(p.delta)<5;p.restSpeed=t.restSpeed||(_?O3:U3),p.restDelta=t.restDelta||(_?B3:z3)};m();let v,S,M;if(d<1){let _=d0(g,d),y={A:0,sinC:0,cosC:0,t:-1,env:0,sin:0,cos:0};M=()=>{y.A=(p.velocity+x*p.delta)/_,y.sinC=x*y.A+p.delta*_,y.cosC=x*p.delta-y.A*_};let A=E=>{E!==y.t&&(y.t=E,y.env=Math.exp(-x*E),y.sin=Math.sin(_*E),y.cos=Math.cos(_*E))};v=E=>(A(E),p.target-y.env*(y.A*y.sin+p.delta*y.cos)),S=E=>(A(E),y.env*(y.sinC*y.sin+y.cosC*y.cos))}else if(d===1){let _={C:0};M=()=>{_.C=p.velocity+g*p.delta},v=y=>p.target-Math.exp(-g*y)*(p.delta+_.C*y),S=y=>Math.exp(-g*y)*(g*_.C*y-p.velocity)}else{let _=g*Math.sqrt(d*d-1),y=x-_,A=x+_,E=_<1||f?1/0:300/_,I=(C,N)=>Math.exp(N>E?(x-C)*E-x*N:-C*N),D={S:0,F:0};M=()=>{let C=(p.velocity+x*p.delta)/_;D.S=(p.delta+C)/2,D.F=(p.delta-C)/2},v=C=>p.target-D.S*I(y,C)-D.F*I(A,C),S=C=>y*D.S*I(y,C)+A*D.F*I(A,C)}M();let b=u&&c||null,w={calculatedDuration:b,retarget:(_,y)=>{p.target=_[_.length-1],p.delta=p.target-_[0],p.velocity=h(y),t.restSpeed&&t.restDelta||m(),w.calculatedDuration=b,s.done=!1,M()},velocity:_=>an(S(_)),next:_=>{let y=v(_);if(u)s.done=_>=c;else{let A=an(S(_));s.done=Math.abs(A)<=p.restSpeed&&Math.abs(p.target-y)<=p.restDelta}return s.value=s.done?p.target:y,s},toString:()=>{let _=Math.min(Ma(w),2e4),y=no(A=>w.next(_*A).value,_,30);return _+"ms "+y}};return w}var ur=Object.assign(ky,{applyToOptions:n=>{let e=io(n,100,ky);return n.ease=e.ease,n.duration=an(e.duration),n.type="keyframes",n}});function ro({keyframes:n,velocity:e=0,power:t=.8,timeConstant:i=325,bounceDamping:r=10,bounceStiffness:s=500,modifyTarget:o,min:a,max:l,restDelta:c=.5,restSpeed:u}){let f=n[0],h={done:!1,value:f},d=_=>_<a||_>l,g=_=>a===void 0?l:l===void 0||Math.abs(a-_)<Math.abs(l-_)?a:l,x=t*e,p=f+x,m=o?o(p):p;m!==p&&(x=m-f);let v=_=>-x*Math.exp(-_/i),S=_=>{let y=v(_);h.done=Math.abs(y)<=c,h.value=h.done?m:_?m+y:f},M,b,w=_=>{d(h.value)&&(M=_,b=ur({keyframes:[h.value,g(h.value)],velocity:-v(_)/i*1e3,damping:r,stiffness:s,restDelta:c,restSpeed:u}))};return w(0),{calculatedDuration:null,next:_=>{let y=!1;return!b&&M===void 0&&(y=!0,S(_),w(_)),M!==void 0&&_>=M?b.next(_-M):(!y&&S(_),h)}}}var Lf=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function Yy(n){let e=new Set,t=new Set,i=!1,r=!1,s,o=new Set,a;function l(u){o.has(u)&&(t.add(u),n());try{(s=u)(a)}catch(f){queueMicrotask(()=>{throw f})}}let c={schedule:(u,f=!1,h=!1)=>{let d=h&&i,g=d?e:t;return f&&o.add(u),d&&u!==s&&g.delete(u),g.add(u),u},cancel:u=>{t.delete(u),o.delete(u)},process:u=>{if(a=u,i){r=!0;return}i=!0;let f=e;e=t,t=f,e.forEach(l),e.clear(),s=void 0,i=!1,r&&(r=!1,c.process(u))}};return c}var W3=40;function jy(n,e,t={delta:0,timestamp:0,isProcessing:!1}){let i=!1,r=!0,s=()=>i=!0,o={},a={};for(let S of Lf){let M=o[S]=Yy(s);a[S]=(b,w=!1,_=!1)=>(i||m(),M.schedule(b,w,_))}let{setup:l,read:c,resolveKeyframes:u,preUpdate:f,update:h,preRender:d,render:g,postRender:x}=o,p=()=>{let S=Rn.useManualTiming,M=S?t.timestamp:performance.now();i=!1,S||(t.delta=r?1e3/60:Math.max(Math.min(M-t.timestamp,W3),1)),t.timestamp=M,t.isProcessing=!0,l.process(t),c.process(t),u.process(t),f.process(t),h.process(t),d.process(t),g.process(t),x.process(t),t.isProcessing=!1,i&&e&&(r=!1,n(p))},m=()=>{i=!0,r=!0,t.isProcessing||n(p)};return{schedule:a,cancel:S=>{for(let M=0;M<Lf.length;M++)o[Lf[M]].cancel(S)},state:t,steps:o}}var Zy=jy(typeof requestAnimationFrame<"u"?requestAnimationFrame:Dr,!0,Pn),Jt=Zy.schedule,hs=Zy.cancel;var $y=n=>{let e=({timestamp:t})=>n(t);return{start:(t=!0)=>Jt.update(e,t),stop:()=>hs(e),now:()=>Pn.isProcessing?Pn.timestamp:Dt.now()}};var hr=n=>Math.round(n*1e5)/1e5;var q3=n=>e=>typeof e=="string"&&e.startsWith(n);var X3=q3("var(--"),Sa=n=>X3(n)?Y3.test(n.split("/*")[0].trim()):!1,Y3=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function Nf(n){return typeof n!="string"?!1:n.split("/*")[0].includes("var(--")}var m0=n=>typeof n=="number",Ff={test:m0,parse:parseFloat,transform:n=>n},Fr={test:m0,parse:parseFloat,transform:n=>_i(0,1,n)},uc={test:m0,parse:parseFloat,transform:n=>n,default:1};var Of=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu;var Ky=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu;var ba=(n,e)=>t=>!!(typeof t=="string"&&Ky.test(t)&&t.startsWith(n)||e&&t!=null&&Object.prototype.hasOwnProperty.call(t,e)),Uf=(n,e,t)=>i=>{if(typeof i!="string")return i;let[r,s,o,a]=i.match(Of);return{[n]:parseFloat(r),[e]:parseFloat(s),[t]:parseFloat(o),alpha:a!==void 0?parseFloat(a):1}};var g0={test:n=>typeof n=="number",parse:parseFloat,transform:n=>Math.round(_i(0,255,n))},x0=({red:n,green:e,blue:t,alpha:i=1})=>"rgba("+g0.transform(n)+", "+g0.transform(e)+", "+g0.transform(t)+", "+hr(Fr.transform(i))+")",fs={test:ba("rgb","red"),parse:Uf("red","green","blue"),transform:x0};var Bf=(n,e,t)=>{let i=n.substring(1+e*t,1+(e+1)*t);return t>1?i:i+i};function j3(n){let e=n.length>5?2:1,t=Bf(n,3,e);return{red:parseInt(Bf(n,0,e),16),green:parseInt(Bf(n,1,e),16),blue:parseInt(Bf(n,2,e),16),alpha:t?parseInt(t,16)/255:1}}var hc={test:ba("#"),parse:j3,transform:x0};var fc=n=>({test:e=>typeof e=="string"&&e.endsWith(n)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${n}`}),Vi=fc("deg"),ds=fc("%"),Fe=fc("px"),Jy=fc("vh"),Qy=fc("vw"),_0={...ds,parse:n=>ds.parse(n)/100,transform:n=>ds.transform(n*100)};var ps={test:ba("hsl","hue"),parse:Uf("hue","saturation","lightness"),transform:({hue:n,saturation:e,lightness:t,alpha:i=1})=>"hsla("+Math.round(n)+", "+ds.transform(hr(e))+", "+ds.transform(hr(t))+", "+hr(Fr.transform(i))+")"};var ki={test:n=>fs.test(n)||hc.test(n)||ps.test(n),parse:n=>fs.test(n)?fs.parse(n):ps.test(n)?ps.parse(n):hc.parse(n),transform:n=>typeof n=="string"?n:n.hasOwnProperty("red")?fs.transform(n):ps.transform(n),getAnimatableNone:n=>{let e=ki.parse(n);return e.alpha=0,ki.transform(e)}};var Z3=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/,$3=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i;function K3(n){return isNaN(n)&&typeof n=="string"&&v0(n)}var t1="number",n1="color",J3="var",Q3="var(",e1="${}",eR=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;function v0(n){let e=n.toString();return Z3.test(e)||$3.test(e)}function wa(n){let e=n.toString(),t=[],i={color:[],number:[],var:[]},r=[],s=0,a=e.replace(eR,l=>(ki.test(l)?(i.color.push(s),r.push(n1),t.push(ki.parse(l))):l.startsWith(Q3)?(i.var.push(s),r.push(J3),t.push(l)):(i.number.push(s),r.push(t1),t.push(parseFloat(l))),++s,e1)).split(e1);return{values:t,split:a,indexes:i,types:r}}function tR(n){return wa(n).values}function zf({split:n,types:e}){let t=n.length;return i=>{let r="";for(let s=0;s<t;s++)if(r+=n[s],i[s]!==void 0){let o=e[s];o===t1?r+=hr(i[s]):o===n1?r+=ki.transform(i[s]):r+=i[s]}return r}}function nR(n){return zf(wa(n))}var iR=(n,e)=>typeof n=="number"?e?.trim().endsWith("/")?n:0:ki.test(n)?ki.getAnimatableNone(n):n;function rR(n){let e=wa(n);return zf(e)(e.values.map((i,r)=>iR(i,e.split[r])))}var yi={test:K3,parse:tR,createTransformer:nR,getAnimatableNone:rR};function y0(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*(2/3-t)*6:n}function i1({hue:n,saturation:e,lightness:t,alpha:i}){n/=360,e/=100,t/=100;let r=0,s=0,o=0;if(!e)r=s=o=t;else{let a=t<.5?t*(1+e):t+e-t*e,l=2*t-a;r=y0(l,a,n+1/3),s=y0(l,a,n),o=y0(l,a,n-1/3)}return{red:Math.round(r*255),green:Math.round(s*255),blue:Math.round(o*255),alpha:i}}function Ta(n,e){return t=>t>0?e:n}var Gi=(n,e,t)=>n+(e-n)*t,M0=(n,e)=>t=>Gi(n,e,t);var S0=(n,e,t)=>{let i=n*n,r=t*(e*e-i)+i;return r<0?0:Math.sqrt(r)},sR=[hc,fs,ps],oR=n=>sR.find(e=>e.test(n));function r1(n){let e=oR(n);if(!e)return!1;let t=e.parse(n);return e===ps&&(t=i1(t)),t}var b0=(n,e)=>{let t=r1(n),i=r1(e);if(!t||!i)return Ta(n,e);let r={...t};return s=>(r.red=S0(t.red,i.red,s),r.green=S0(t.green,i.green,s),r.blue=S0(t.blue,i.blue,s),r.alpha=Gi(t.alpha,i.alpha,s),fs.transform(r))};var Vf=new Set(["none","hidden"]);function s1(n,e){return Vf.has(n)?t=>t<=0?n:e:t=>t>=1?e:n}function kf(n){return typeof n=="number"?M0:typeof n=="string"?Sa(n)?Ta:ki.test(n)?b0:cR:Array.isArray(n)?o1:typeof n=="object"?ki.test(n)?b0:aR:Ta}function o1(n,e){let t=[...n],i=t.length,r=n.map((s,o)=>kf(s)(s,e[o]));return s=>{for(let o=0;o<i;o++)t[o]=r[o](s);return t}}function aR(n,e){let t={...n,...e},i={};for(let r in t)n[r]!==void 0&&e[r]!==void 0&&(i[r]=kf(n[r])(n[r],e[r]));return r=>{for(let s in i)t[s]=i[s](r);return t}}function lR(n,e){let t=[],i={color:0,var:0,number:0};for(let r=0;r<e.values.length;r++){let s=e.types[r],o=n.indexes[s][i[s]],a=n.values[o]??0;t[r]=a,i[s]++}return t}var cR=(n,e)=>{let t=wa(n),i=wa(e);return t.indexes.var.length===i.indexes.var.length&&t.indexes.color.length===i.indexes.color.length&&t.indexes.number.length>=i.indexes.number.length?Vf.has(n)&&!i.values.length||Vf.has(e)&&!t.values.length?s1(n,e):ac(o1(lR(t,i),i.values),zf(i)):Ta(n,e)};var a1=/^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;function uR(n,e){let t=a1.exec(n);if(!t)return;let i=a1.exec(e);if(!i||t[2]!==i[2])return;let r=t[2],s=parseFloat(t[1]),o=parseFloat(i[1]);return a=>hr(Gi(s,o,a))+r}function Aa(n,e,t){if(typeof n=="number"&&typeof e=="number"&&typeof t=="number")return Gi(n,e,t);if(typeof n=="string"&&typeof e=="string"){let r=uR(n,e);if(r)return r}return kf(n)(n,e)}function hR(n,e,t){let i=[],r=Rn.mix||Aa,s=n.length-1;for(let o=0;o<s;o++){let a=t?.(n[o],n[o+1])||r(n[o],n[o+1]);if(e){let l=Array.isArray(e)?e[o]||Dr:e;a=ac(l,a)}i.push(a)}return i}function l1(n,e,{clamp:t=!0,ease:i,mixer:r}={}){let s=n.length;if(s===1)return()=>e[0];if(s===2&&e[0]===e[1])return()=>e[1];let o=n[0]===n[1];n[0]>n[s-1]&&(n=[...n].reverse(),e=[...e].reverse());let a=hR(e,i,r),l=a.length,c=u=>{if(o&&u<n[0])return e[0];let f=0;if(l>1)for(;f<n.length-2&&!(u<n[f+1]);f++);let h=Ks(n[f],n[f+1],u);return a[f](h)};return t?u=>c(_i(n[0],n[s-1],u)):c}function so(n){let e=[0],t=n.length-1;for(let i=1;i<=t;i++)e.push(i/t);return e}function c1(n,e){return n.map(t=>t*e)}function fR(n,e){return n.map(()=>e||va).splice(0,n.length-1)}function Pi(n){return dR(n,Aa,l1)}function dR({duration:n=300,keyframes:e,times:t,ease:i="easeInOut",mixer:r},s,o){let a=typeof e[0]=="number"?void 0:r,l=Lr(i)?i.map(Nr):Nr(i)||va,c={done:!1,value:e[0]},u=o?-1:0;if(o&&!a){for(let g=1;g<e.length;g++)if(e[g]!==e[g-1]){if(u>=0){u=-2;break}u=g-1}}let f=t&&t.length===e.length?t:so(e);if(u>=0||!o){let g=f[u]*n,x=f[u+1]*n,p=e[u],m=e[u+1],v=Array.isArray(l)?l[u]:l,S=(Rn.mix||s)(p,m),M=e.length-2;return{calculatedDuration:n,next:b=>(c.value=u&&b<g?S(0):u<M&&(b>=x||!n)?typeof m=="number"?m:S(1):S(v(b>=x||!n?1:b<=g?0:(b-g)/(x-g))),c.done=b>=n,c)}}let h=c1(f,n),d=o(h,e,{ease:Array.isArray(l)?l:fR(e,l),mixer:a});return{calculatedDuration:n,next:g=>(c.value=d(g),c.done=g>=n,c)}}var pR={decay:ro,inertia:ro,spring:ur};function Gf(n,e){let{type:t}=n;typeof t=="string"&&(n.type=t==="tween"||t==="keyframes"?e:pR[t])}function oo(n,e){let{options:t}=n;Gf(t,Pi);let{type:i,repeat:r=0,repeatDelay:s=0,repeatType:o,velocity:a=0}=t,{keyframes:l}=t,c=i||Pi;if(e&&c===Pi&&o!=="mirror"){u1(n,t.duration??300,r,s),n.generator=void 0,n.mixKeyframes=void 0;return}if(n.mixKeyframes=void 0,c!==Pi&&typeof l[0]!="number"){let f=t.mixer?.(l[0],l[1])||Aa(l[0],l[1]);n.mixKeyframes=h=>f(h/100),l=[0,100]}let u=c(l===t.keyframes?t:{...t,keyframes:l});o==="mirror"&&(n.mirroredGenerator=c({...t,keyframes:[...l].reverse(),velocity:-a})),u.calculatedDuration===null&&(u.calculatedDuration=Ma(u)),u1(n,u.calculatedDuration,r,s),n.generator=u}function u1(n,e,t,i){n.calculatedDuration=e,n.resolvedDuration=e+i,n.totalDuration=n.resolvedDuration*(t+1)-i}function w0(n,e,t){let{generator:i,totalDuration:r,mixKeyframes:s,mirroredGenerator:o,resolvedDuration:a}=n,{keyframes:l,repeat:c,repeatType:u,repeatDelay:f}=n.options;if(t){let x=n.delayState||(n.delayState={done:!1,value:void 0});return x.value=l[0],x}let h=e,d=i;if(c){let x=Math.min(e,r)/a,p=Math.floor(x),m=x%1;!m&&x>=1&&(m=1),m===1&&p--,p=Math.min(p,c+1),p%2&&(u==="reverse"?(m=1-m,f&&(m-=f/a)):u==="mirror"&&(d=o)),h=_i(0,1,m)*a}let g=d.next(h);return s&&(g.value=s(g.value)),g}var mR=40,h1=(n,e)=>e-n>mR&&!Rn.useManualTiming?e:n;function gR(n,e){return{kind:n,animation:e,timestamp:Dt.now(),frameTimestamp:Pn.timestamp,frameIsProcessing:Pn.isProcessing}}function f1(n,e,t){let i=globalThis.__MOTION_INSPECT__;if(i)try{i({...gR("animation-start",n),options:t?{...e,...t}:e})}catch{}}var dc=class{constructor(){this.isResolved=!1}get finished(){return this._finished||(this._finished=this.isResolved?Promise.resolve():new Promise(e=>{this._resolve=e}))}updateFinished(){this._finished=this._resolve=void 0,this.isResolved=!1}notifyFinished(){this.isResolved=!0,this._resolve?.()}then(e,t){return this.finished.then(e,t)}};var Ea=new WeakMap,Hf={};var pc=new Set,xR=0,vc=(n,e)=>{e?pc.add(n):pc.delete(n),xR=pc.size},_R=6,mc=new Map,Or=new Map,d1=n=>n.size>=_R,g1=()=>d1(Or)||d1(mc);var qf=new Set,lo=1e3/60,gc=lo,Xf=0,Yf=0,ao=0,xc=0,Wf=0,A0=0,_c=0,T0,vR=()=>xc=performance.now(),E0=4,x1=()=>{let n=performance.now();if(!ao||n-xc>500)return _c=0;A0+=Math.max(n-_c-E0-1,0),_c=n,setTimeout(x1,E0)},jf={computer:2e3,touch:100,max:500},p1,_1=()=>typeof matchMedia<"u"&&(p1||(p1=matchMedia("(pointer:coarse)"))).matches,C0=n=>Math.max(Or.size,mc.size)>n,v1=()=>C0(_1()?jf.touch:jf.computer),m1=n=>gc>lo*n&&Xf>(C0(jf.max)&&_1()?C0(jf.max*2)?1/0:lo:Math.max(lo,Yf)/4),$f=!1,Zf=0,R0=0,P0=30,yR=n=>n.schedule(!0),I0=n=>{$f=n,Zf=12,R0=0,n?(qf.forEach(yR),qf.clear()):pc.forEach(y1)},MR=()=>{let{timestamp:n}=Pn;if(ao&&n-ao<500&&(gc+=(Math.min(n-ao,100)-gc)*.1,Xf+=(Math.max(A0-Wf,0)-Xf)*.1,Yf+=(Wf-Yf)*.1,lo=Math.max(4,Math.min(lo,gc))),ao=n,A0=0,Wf=(xc=performance.now())-n,!T0&&typeof MessageChannel<"u"&&typeof requestAnimationFrame<"u"){let e=new MessageChannel;T0=e.port2,e.port1.onmessage=()=>{Wf+=performance.now()-xc,requestAnimationFrame(vR)}}_c||(_c=xc,setTimeout(x1,E0)),T0?.postMessage(0),!(Zf&&--Zf)&&($f?m1(1.1)?R0=0:++R0>=P0&&(P0*=2,I0(!1)):m1(1.25)?I0(!0):pc.forEach(y1))},yc=n=>!!(Hf.mark=D0)&&g1()&&!$f&&v1()&&!!qf.add(n),y1=n=>n.isScrolling||yc(n)&&n.demote(!0),Ca=n=>qf.delete(n),M1=()=>{mc=Or,Or=new Map,mc.forEach((n,e)=>n?.animation?.state==="running"&&Or.set(e,n)),g1()&&v1()?MR():(I0(!0),$f=!1,Zf=ao=Xf=Yf=0,gc=lo=1e3/60,P0=30),mc.size?Jt.postRender(M1):ao=0},D0=(n,e)=>{if(Or.has(n)){e&&Or.set(n,e);return}Or.size||Jt.postRender(M1),Or.set(n,e)};var Mc=class extends dc{constructor(e,t,i,r,s){super(),this.parent=e,this.options=t,this.value=i,this.plan=r,this.onDone=s,this.name=t.name,this.calculatedDuration=this.resolvedDuration=this.totalDuration=0,this.stop=()=>SR(this)}update(e){this.value.set(e),this.plan.transition.onUpdate?.(e)}init(){this.resolver=void 0,!this.isStopped&&(this.isReady=!0,this.composition&&(this.canAccelerate=this.composition.canAccelerate(this.options)),oo(this,this.canAccelerate),this.parent.onTrackReady(this),this.composition&&this.parent.state==="running"&&b1(this))}at(e){return(this.scrollTimeline&&this.group?.scrollTime(this))??C1(this.parent,this,bR(this.parent,e))}sampleAt(e,t){return this.sampleTime(this.at(e),t)}sampleTime(e,t,i){this.generator||oo(this);let{options:r,totalDuration:s}=this;return e-=r.delay||0,!i&&e>=s&&r.type!==ro?ya(r.keyframes,r,t?void 0:r.finalKeyframe):w0(this,Math.max(e,0),e<0).value}isAccelerated(){let{group:e}=this;return e&&!e.isJS&&this.canAccelerate&&!this.isDone&&e.tracks.has(this)}demote(){let{parent:e}=this;this.native&&(P1(e,this),this.generator||oo(this),e.state==="running"&&e.driver?.start())}schedule(){let{parent:e,pooled:t}=this;if(!(this.native||this.isDone||this.isStopped||e.isStopped||e.isCancelled||e.unfollow||!t))try{let i=T1(this,...t);i.playbackRate=e.playbackSpeed,Sc(e,i)}catch{}}sync(){A1(this,e=>this.sampleAt(e,!0))}get grouped(){return this.parent}liveValue(){return this.native&&!this.isDone||this.isAccelerated()?this.sampleAt(Dt.now()):void 0}get state(){return this.isDone?"finished":this.isStopped?"idle":this.parent.state}get startTime(){return this.parent.startTime}get speed(){return this.parent.playbackSpeed}set speed(e){this.parent.speed=e}complete(){this.isDone||(this.update(this.options.type===ro?this.sampleAt(Dt.now()):N0(this)),L0(this))}};function b1(n){F0(n.parent,Dt.now());let e=n.group=n.composition.join(n);e.isJS||e.schedule(!1)}function L0(n){let{parent:e,group:t}=n;n.isDone||e.numDone++,n.isDone=!0,n.notifyFinished(),n.onDone(),n.pooled&&Ca(n),n.plan.transition.onComplete?.(),t&&!t.isFinishing&&t.release(n),(n.native||t)&&I1(e)}function N0(n){let{options:e}=n;return ya(e.keyframes,e,e.finalKeyframe,n.parent.playbackSpeed)}function SR(n){n.isStopped||(n.parent.state==="idle"||n.options.onStop?.(),n.isStopped=!0,n.resolver?.cancel(),D1(n),TR(n.parent,n))}var Jf={},Ra=class extends dc{constructor(e){super(),this.state="idle",this.playbackSpeed=1,this.tracks=[],this.startTime=this.holdTime=null,this.calculatedDuration=this.totalDuration=this.currentTime=this.numPending=this.numDone=this.numOut=0,this.options={driver:e},this.stop=()=>this.stopAnimation()}updateTime(e){this.currentTime=this.holdTime??Math.round(e-this.startTime)*this.playbackSpeed}add(e,t,i,r){let s=new Mc(this,e,t,i,r);return this.tracks.push(s),this.numPending++,s}onTrackReady(e,t=e){f1(t,e.options),this.numPending--,this.js?.start();let{calculatedDuration:i,totalDuration:r,options:s}=e;i>this.calculatedDuration&&(this.calculatedDuration=i);let o=r+(s.delay||0);o>this.totalDuration&&(this.totalDuration=o)}start(){O0(this),this.options.autoplay===!1?U0(this):Ia(this,!1,!0),ms(this,e=>Sc(this,e))}pool(e,t,i){if(e.name==="transform"&&!i[0].pseudoElement&&(e.pooled=[t,i],yc(e)))return e.init();e.resolver=void 0;let r=wR(e,i),s;r&&Hi?.[0]===this&&Hi[1]===t&&Hi[2]===r?(Hi[4][e.name]=e.options.keyframes,s=Hi[3],Kf.set(s,(Kf.get(s)||1)+1),s.effect.setKeyframes(Hi[4]),fr(e.native=s,e)):(s=T1(e,t,i),r&&s.effect.setKeyframes&&(Hi||queueMicrotask(()=>Hi=void 0),Hi=[this,t,r,s,w1]));let{duration:o,iterations:a}=i[0];e.calculatedDuration=e.resolvedDuration=o,e.totalDuration=o*a,e.isReady=!0,this.onTrackReady(e),Sc(this,s)}get js(){return this.isOffloaded?this.driver:void 0}tick(e){if(this.startTime===null)return;F0(this,e);let{playbackSpeed:t,holdTime:i,totalDuration:r,tracks:s}=this;t&&(this.startTime=Math.min(this.startTime,t>0?e:e-r/t)),this.updateTime(e);let o=this.currentTime,a=t>=0,l=i===null,c=this.state==="finished"&&l,u=this.state==="running"&&l,f=R1(this),h=this.numPending,d=0,g=!1;for(let x=0;x<s.length;x++){let p=s[x];if(p.isDone||p.isStopped||!p.isReady)continue;let{options:m}=p,v=m.delay||0,S=p.totalDuration,M=C1(this,p,o,f)-(a?v:-v),b=a?M<0:M>S,w=c?S:Math.max(M,0);if(g||(g=!0,this.currentTime=w),p.native||!c&&!this.isCancelling&&p.isAccelerated()){h++,d++;continue}if(b&&!c&&p.value.get?.()===m.keyframes[0]&&!p.plan.transition.onUpdate&&!p.value.passiveEffect){h++;continue}p.generator||oo(p);let _=w0(p,w,b),{value:y}=_,A=!b&&(a?p.calculatedDuration<1/0?w>=S:_.done:w<=0),E=c||u&&A;E&&m.type!==ro&&(y=N0(p)),p.update(y),E?L0(p):h++}this.numOut&&(this.tracks=s.filter(x=>!x.isStopped),this.numOut=0),this.isOffloaded=h>0&&h===d,!h&&(u||c)&&this.finish()}finish(){Pa(this,"finished"),I1(this)}stopAnimation(){for(let e of this.tracks)e.isStopped||L1(this,e);this.isStopped=!0,B0(this),this.state!=="idle"&&(Pa(this),Qf(this,"onStop")),z0(this)}};function bR(n,e){return n.holdTime??Math.round((e-n.startTime)*n.playbackSpeed*1e4)/1e4}function Qf(n,e){for(let t of n.tracks)t.isStopped||t.options[e]?.()}var Hi,w1,wR=({name:n,plan:e,options:{delay:t,times:i,keyframes:r}},[s,o])=>n!=="transform"&&n!=="opacity"||s.pseudoElement||o||i?"":[s.duration,s.easing,s.iterations,s.direction,t,r.length,e.base.allowFlatten]+"",Kf=new WeakMap;function T1(n,e,[t,i]){let{name:r,keyframes:s,times:o,delay:a}=n.options,l=w1={[r]:s};o&&(l.offset=o),i&&(l.easing=i);let c=Oy(e,l,{...t,delay:a});return fr(n.native=c,n),c}function Sc(n,e){if(n.isCancelled)return e.cancel();n.startTime!==null&&(n.state==="paused"?(e.pause(),e.currentTime=n.holdTime??0):(e.startTime=F0(n,Dt.now()),n.holdTime===null||(e.currentTime=n.holdTime)))}function F0(n,e){return n.startTime===n.pendingStartTime&&(n.startTime=h1(n.startTime,e)),n.pendingStartTime=void 0,n.startTime}function ms(n,e,t){for(let i of n.tracks){let{native:r}=i;r&&!i.isStopped&&(t||!i.isScrolling)&&e(r,i)}}function A1(n,e){let t=Dt.now(),{state:i,playbackSpeed:r}=n.parent,s=e(t);return n.value.setWithVelocity(i==="running"&&r?e(t-10):s,s,10),s}var E1=(n,e)=>n.sampleTime(n.at(e),!1,!0);function C1(n,{calculatedDuration:e,options:t},i,r=R1(n)){return r?i*(e+(t.delay||0))/r:i}function R1(n){return n.unfollow&&an(n.iterationDuration)}function P1(n,e){let t=e.native,i=e.options.pseudoElement;e.native=void 0,fr(t,e,!1),Hi?.[3]===t&&(Hi=void 0);let r=(Kf.get(t)||1)-1,s=r>0;if(s&&Kf.set(t,r),s&&t.effect.setKeyframes(t.effect.getKeyframes().map(({[e.name]:o,...a})=>a)),!e.isDone&&n.startTime!==null){let o=A1(e,a=>E1(e,a));i||N1(e,o)}i||s||t.cancel()}function I1(n){n.numDone<n.tracks.length-n.numOut||(n.startTime!==null&&(n.currentTime=n.playbackSpeed<0?0:n.totalDuration,Pa(n,"finished")),n.isInterrupted||n.notifyFinished())}function O0(n){let{driver:e=$y,startTime:t}=n.options;n.driver||(n.driver=e(r=>{n.tick(r),n.isOffloaded&&n.driver?.stop()})),Qf(n,"onPlay");let i=n.driver.now();n.state==="finished"?(n.updateFinished(),n.startTime=i+(n.playbackSpeed<0?n.calculatedDuration:0)):n.holdTime!==null?n.startTime=i-n.holdTime/(n.playbackSpeed||1):n.startTime||(n.startTime=t??(n.pendingStartTime=i)),n.holdTime=null,n.state="running",n.driver.start()}function U0(n){n.state="paused",n.updateTime(Dt.now()),n.holdTime=n.currentTime}function Ia(n,e,t){for(let i of n.tracks){let{group:r}=i;!i.composition||!i.isReady||i.isStopped||i.isDone||i.scrollTimeline||(t?b1(i):r&&!r.isJS&&r.schedule(!1,e))}}function D1(n){let{value:e}=n;e.animation===n&&(e.animation=void 0)}function B0(n){n.tracks.forEach(D1)}function z0(n){for(let e of n.tracks)e.group?.release(e)}function Pa(n,e="idle"){n.state=e,n.driver?.stop(),n.driver=void 0,n.startTime=n.holdTime=null}function L1(n,e){if(e.pooled&&Ca(e),e.native)P1(n,e);else if(e.isAccelerated())e.sync();else{let t=Dt.now();e.isReady&&!e.isDone&&n.startTime!==null&&e.value.updatedAt!==t&&(e.value.updatedAt=t,e.update(E1(e,t)))}}function TR(n,e){L1(n,e),e.group?.release(e),e.isReady||n.numPending--,e.isDone&&(e.isDone=!1,n.numDone--),n.isInterrupted=!0,n.numOut++,n.numOut===n.tracks.length&&Pa(n)}function AR(){let n=this.tracks;if(fr(this),!n[0].options.pseudoElement){for(let e of n){let t=N0(e);e.update(t),N1(e,t)}this.cancel()}n.forEach(e=>e.isStopped||L0(e))}var N1=(n,e)=>{let t=n.value.owner.current;t&&to(t,n.name,e)};function fr(n,e,t=!0){let i=n.tracks||[];for(let r of e?[e]:i)r.pooled&&vc(r,!!e&&t);i=e?i.filter(r=>r!==e).concat(t?e:[]):[],n.tracks=i.length?i:void 0,n.onfinish=i.length?AR:null}var F1={};function ed(n,e){let t=r0(n);return()=>F1[e]??t()}var O1=ed(()=>window.ScrollTimeline!==void 0,"scrollTimeline");var co=n=>n*180/Math.PI,V0=n=>{let e=co(Math.atan2(n[1],n[0]));return k0(e)},ER={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scaleZ:()=>1,scale:n=>(Math.abs(n[0])+Math.abs(n[3]))/2,rotate:V0,rotateZ:V0,skewX:n=>co(Math.atan(n[1])),skewY:n=>co(Math.atan(n[2])),skew:n=>(Math.abs(n[1])+Math.abs(n[2]))/2},k0=n=>(n=n%360,n<0&&(n+=360),n),U1=V0,B1=n=>Math.hypot(n[0],n[1]),z1=n=>Math.hypot(n[4],n[5]),CR={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:B1,scaleY:z1,scaleZ:n=>Math.hypot(n[8],n[9],n[10]),scale:n=>(B1(n)+z1(n))/2,rotateX:n=>k0(co(Math.atan2(n[6],n[5]))),rotateY:n=>k0(co(Math.atan2(-n[2],n[0]))),rotateZ:U1,rotate:U1,skewX:n=>co(Math.atan(n[4])),skewY:n=>co(Math.atan(n[1])),skew:n=>(Math.abs(n[1])+Math.abs(n[4]))/2};function td(n){return n.includes("scale")?1:0}function nd(n,e){if(!n||n==="none")return td(e);let t=n.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);if(!t)return td(e);let i=(t[1]?CR:ER)[e],r=t[2].split(",").map(s=>parseFloat(s));return typeof i=="function"?i(r):r[i]}var G0=!1,H0,W0;function V1(n){G0=!0;try{n()}finally{G0=!1,H0=W0=void 0}}var k1=(n,e)=>((!G0||n!==H0)&&(H0=n,W0=getComputedStyle(n).transform||"none"),nd(W0,e));var RR=new Set(["brightness","contrast","saturate","opacity"]);function PR(n){let[e,t]=n.slice(0,-1).split("(");if(e==="drop-shadow")return n;let[i]=t.match(Of)||[];if(!i)return n;let r=t.replace(i,""),s=RR.has(e)?1:0;return i!==t&&(s*=100),e+"("+s+r+")"}var IR=/\b([a-z-]*)\(.*?\)/gu,G1=Object.assign({},yi,{getAnimatableNone:n=>{let e=n.match(IR);return e?e.map(PR).join(" "):n}});var H1=Object.assign({},yi,{getAnimatableNone:n=>{let e=yi.parse(n);return yi.createTransformer(n)(e.map(i=>typeof i=="number"?0:typeof i=="object"?{...i,alpha:1}:i))}});var W1,q1,q0;function id(n,e){return n===W1&&e===q1||(q0=(n==="filter"||n==="WebkitFilter"?G1:n==="mask"||n==="WebkitMask"?H1:yi).getAnimatableNone(e),W1=n,q1=e),q0}function rd(n){for(let e=1;e<n.length;e++)n[e]??(n[e]=n[e-1])}var Mi=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","scaleZ","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],$n=new Set([...Mi,"pathRotation"]);var X0=n=>n===Ff||n===Fe,DR=new Set(["x","y","z"]),LR=Mi.filter(n=>!DR.has(n));function Z1(n){let e=[];return LR.forEach(t=>{let i=n.getValue(t);if(i!==void 0){let r=i.get(),s=td(t);if(r===s)return;e.push([t,r]),i.set(s)}}),e}var $1=new Set(["bottom","right"]);function X1(n,e,t,i,r,s){let o=parseFloat(n);if(!isNaN(o))return o;let{min:a,max:l}=e()[t],c=l-a;return s==="border-box"?c:c-parseFloat(i)-parseFloat(r)}var Y1=({transform:n})=>nd(n,"x"),j1=({transform:n})=>nd(n,"y"),sd={width:({width:n,paddingLeft:e="0",paddingRight:t="0",boxSizing:i},r)=>X1(n,r,"x",e,t,i),height:({height:n,paddingTop:e="0",paddingBottom:t="0",boxSizing:i},r)=>X1(n,r,"y",e,t,i),top:({top:n})=>parseFloat(n),left:({left:n})=>parseFloat(n),bottom:({top:n},e)=>{let{y:t}=e();return parseFloat(n)+(t.max-t.min)},right:({left:n},e)=>{let{x:t}=e();return parseFloat(n)+(t.max-t.min)},x:Y1,y:j1,translateX:Y1,translateY:j1};var uo=new Set,Y0=!1,j0=!1,Z0=!1;function K1(){if(j0){let n=[],e=new Set,t=new Set;uo.forEach(r=>{r.needsMeasurement&&(n.push(r),e.add(r.element),$1.has(r.name)&&t.add(r.element))});let i=new Map;t.forEach(r=>{let s=Z1(r);s.length&&(i.set(r,s),r.render())}),n.forEach(r=>r.measureInitialState()),e.forEach(r=>{r.render();let s=i.get(r);s&&s.forEach(([o,a])=>{r.getValue(o)?.set(a)})}),n.forEach(r=>r.measureEndState()),n.forEach(r=>{r.suspendedScrollY!==void 0&&window.scrollTo(0,r.suspendedScrollY)})}j0=!1,Y0=!1,uo.forEach(n=>n.complete(Z0)),uo.clear()}function J1(){V1(()=>uo.forEach(n=>{n.readKeyframes(),n.needsMeasurement&&(j0=!0)}))}function La(){Z0=!0,J1(),K1(),Z0=!1}function NR(n,e,t){if(typeof n=="string"){if(sc(n)||oc(n))return parseFloat(n);if(!yi.test(n)&&yi.test(t))return id(e,t)}return n??void 0}function FR(n,e,t,i){n.setCurrent(e),i&&t?.latestValues&&(t.latestValues[i]=e)}var Da=class{constructor(e,t,i,r,s,o=!1){this.state="pending",this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=i,this.motionValue=r,this.element=s,this.isAsync=o}scheduleResolve(){this.state="scheduled",this.isAsync?(uo.add(this),Y0||(Y0=!0,Jt.read(J1),Jt.resolveKeyframes(K1))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:e,name:t,element:i,motionValue:r}=this;if(e[0]===null){let s=r?.get(),o=e[e.length-1];if(s!==void 0)e[0]=s;else if(i&&t){let a=NR(i.readValue(t,o),t,o);a!==void 0&&(e[0]=a)}if(e[0]===void 0&&(e[0]=o),r&&s===void 0){let a=e[0];e.some(l=>l!==null&&l!==a)?FR(r,a,i,t):r.set(a)}}rd(e)}measureInitialState(){}measureEndState(){}complete(e=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),uo.delete(this)}cancel(){this.state==="scheduled"&&(uo.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}};function OR(n,e){n.numPending&&La();let t=e.timeline&&O1(),i=!1;for(let r of n.tracks){let{options:s}=r;if(r.isStopped)continue;t&&r.schedule();let{native:o}=r;r.plan.base.allowFlatten&&(o?o.effect?.updateTiming({easing:"linear"}):(s.type="keyframes",s.ease="linear",s.duration=r.plan.base.duration,r.isReady&&oo(r))),o&&t&&(fr(o),r.isScrolling=!0,o.timeline=e.timeline,e.onAttach?.(o)),r.composition&&(t&&r.canAccelerate?r.scrollTimeline=e:r.observe(),r.group?.schedule(!0)),!r.isScrolling&&!r.scrollTimeline&&(i=!0)}return i&&n.follow(e),()=>n.unfollow?.()}var $0=()=>{Jf.attach=OR};var gs=(n,e)=>e&&typeof n=="number"?e.transform(n):n;var K0={test:n=>typeof n=="number",parse:parseFloat,transform:Math.round};var od={rotate:Vi,pathRotation:Vi,rotateX:Vi,rotateY:Vi,rotateZ:Vi,scale:uc,scaleX:uc,scaleY:uc,scaleZ:uc,skew:Vi,skewX:Vi,skewY:Vi,distance:Fe,translateX:Fe,translateY:Fe,translateZ:Fe,x:Fe,y:Fe,z:Fe,perspective:Fe,transformPerspective:Fe,opacity:Fr,originX:_0,originY:_0,originZ:Fe};var dr=Object.assign({borderWidth:Fe,borderTopWidth:Fe,borderRightWidth:Fe,borderBottomWidth:Fe,borderLeftWidth:Fe,borderRadius:Fe,borderTopLeftRadius:Fe,borderTopRightRadius:Fe,borderBottomRightRadius:Fe,borderBottomLeftRadius:Fe,width:Fe,maxWidth:Fe,height:Fe,maxHeight:Fe,top:Fe,right:Fe,bottom:Fe,left:Fe,inset:Fe,insetBlock:Fe,insetBlockStart:Fe,insetBlockEnd:Fe,insetInline:Fe,insetInlineStart:Fe,insetInlineEnd:Fe,padding:Fe,paddingTop:Fe,paddingRight:Fe,paddingBottom:Fe,paddingLeft:Fe,paddingBlock:Fe,paddingBlockStart:Fe,paddingBlockEnd:Fe,paddingInline:Fe,paddingInlineStart:Fe,paddingInlineEnd:Fe,margin:Fe,marginTop:Fe,marginRight:Fe,marginBottom:Fe,marginLeft:Fe,marginBlock:Fe,marginBlockStart:Fe,marginBlockEnd:Fe,marginInline:Fe,marginInlineStart:Fe,marginInlineEnd:Fe,fontSize:Fe,backgroundPositionX:Fe,backgroundPositionY:Fe},od,{zIndex:K0,fillOpacity:Fr,strokeOpacity:Fr,numOctaves:K0});var UR={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},Q1={},ad=(n,e,t=gs(e,od[n]))=>(Q1[n]||(Q1[n]=(UR[n]||n)+"("))+t+")",J0=(n,e)=>(typeof e=="number"?e:parseFloat(e))===(n.startsWith("scale")?1:0);function ld(n,e,t,i=Mi){let r="";for(let o=0;o<i.length;o++){let a=i[o],l=n[a];if(l===void 0)continue;let c=t&&(e[a]=gs(l,dr[a]));J0(a,l)||(r+=(r&&" ")+ad(a,l,c||void 0))}let s=n.pathRotation;return s&&(r+=(r&&" ")+ad("rotate",s)),t?t(e,r):r||"none"}var Ur=([n,e,t,i])=>`cubic-bezier(${n}, ${e}, ${t}, ${i})`;var bc={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Ur([0,.65,.55,1]),circOut:Ur([.55,0,1,.45]),backIn:Ur([.31,.01,.66,-.59]),backOut:Ur([.33,1.53,.69,.99])};var xs=new Set(["opacity","clipPath","filter","transform"]);var BR=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/,eM=n=>n.some(e=>typeof e=="string"&&BR.test(e));var tM=({mixer:n,keyframes:e})=>n&&typeof e[0]!="number"&&e.some((t,i)=>i&&n(e[i-1],t));var zR=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),Q0=()=>!Rn.useManualTiming&&Object.hasOwnProperty.call(Element.prototype,"animate");function eg(n,e){let{onUpdate:t,transformTemplate:i}=n.motionValue.owner.getProps();return!t&&!n.hasOnUpdate&&(!e||!i)&&n.type!=="inertia"&&!tM(n)}function nM(n){let{motionValue:e,name:t,repeatDelay:i,repeatType:r,damping:s,keyframes:o}=n,a=!!(t&&xs.has(t));if(!a&&!(t&&zR.has(t)))return!1;let l=e?.owner?.current;return!(l instanceof HTMLElement)&&!(l instanceof SVGElement)?!1:Q0()&&(a||eM(o))&&!i&&r!=="mirror"&&s!==0&&eg(n,t==="transform")}var Na=ed(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing");var ag={},og=50,tg=new Map,VR=(n,e,t)=>{n=Math.ceil(n);let i=tg.get(n);if(!i){let r=i=new Set;tg.set(n,i),setTimeout(()=>{tg.delete(n),r.forEach(s=>s())},n-e)}return i.add(t),()=>i.delete(t)},iM=16,kR=100,rM=new WeakMap,GR=(n,e)=>{let t=rM.get(n);return t?.[0]!==e&&rM.set(n,t=[e,no(n,e+1,1)]),t[1]},HR=(n,e)=>{if(Qs(n))return Ur(n);let t=typeof n=="string"&&bc[n];return t&&t[0]!=="c"?t:GR(Nr(n),e)},sM=(n,e)=>n-e,oM=n=>n.motionValue.owner,aM=n=>Ea.get(n),ng=({state:n})=>n==="idle"||n==="finished",Wi=n=>!n.scrollTimeline&&(n.parent.holdTime!==null||!n.speed),ig=n=>n.startTime+((n.options.delay||0)+n.totalDuration)/n.speed,ho=(n,e)=>{let t=n.getValue(e);return t?t.get():n.latestValues?.[e]},rg=n=>{let e="";for(let t in n)e+=ad(t,n[t])+" ";return e||"none"},WR={canAccelerate:qR,join:ZR},lM=(n,e,t)=>(n!=="pathRotation"&&$n.has(n)||t&&n!=="transform"&&xs.has(n))&&e.owner?.current instanceof HTMLElement&&Q0()&&Na()?WR:void 0;function qR(n){let e=oM(n);return(ho(e,"transform")||"none")==="none"&&!ho(e,"pathRotation")&&!e.projection?.isProjecting()&&eg(n,!0)}function XR(n,e){let{startTime:t,calculatedDuration:i,resolvedDuration:r,totalDuration:s,options:o}=n,{speed:a}=n,{keyframes:l,repeat:c,repeatType:u,repeatDelay:f,type:h,delay:d}=o,g=_i(2,og,Math.ceil(i/10)),{ease:x,times:p}=o,m=p||so(l),v;if(!(r<1/0)||!a||u==="mirror"||e&&c||m.length!==l.length||m[0]||m[m.length-1]!==1||m.some((A,E)=>E&&A<=m[E-1]))return;if(h===Pi)x??(x="easeInOut"),v=m.slice(1).map((A,E)=>HR(Lr(x)?x[E]||"linear":x,g));else{let A=parseFloat(l[0]),E=parseFloat(l[1])-A;if(!(Math.abs(E)>0))return;m=[0,1],v=[no(I=>(parseFloat(n.sampleTime(d+I*i,!0))-A)/E,g+1,1)]}let S=l,M=t+d/a,b=c?r:s,w=c+1,_=u==="reverse",y=()=>{m.unshift(0),S=[S[0],...S],v.unshift("linear")};if(e){if(d){let A=s/(d+s);m=m.map(E=>1-A+E*A),y()}M=b=0,w=a=1}else if(c&&f){let A=i/r,E=_?(1-A)/2:0;m=[...m.map(I=>E+I*A),1],S=[...S,S[S.length-1]],v.push("linear"),_&&(y(),M-=E*r/a),w-=1-A-E}return[M,b,w,c&&_?"alternate":"normal",a,m,S,v]}var Fa,YR=(n,e)=>n.length===e.length&&n.every((t,i)=>t===e[i]),wc,sg=100,jR=n=>{wc||queueMicrotask(()=>{let e=wc;wc=void 0,e.forEach(t=>t())}),(wc||(wc=[])).push(n)};function ZR(n){let e=oM(n.options),t=aM(e.current)||$R(e);return t.tracks.add(n),t}function $R(n){let e=n.current,t=new Set,i={},r=[],s=[],o=new Set,a=new Map,l,c=()=>Se(!0),u=Q=>{clearTimeout(l),Q===void 0||(l=setTimeout(c,Q))},f,h,d,g=0,x=0,p=!1,m=!1,v,S=!1,M=!1,b=!1,w=!1,_=!1,y=-1/0,A=Q=>{for(let le of t)if(le.name===Q)return!0},E=()=>{let Q={},le;for(let ee of Mi){let he=ho(n,ee);he!==void 0&&(le=Q[ee]=he)}o.forEach(ee=>{let he=ho(n,ee);he!==void 0&&to(e,ee,he)}),le!==void 0&&to(e,"transform",ld(Q,{}))},I=(Q=!0)=>{Q&&E(),clearTimeout(l),v?.(),f=void 0,h&&(h.onfinish=h.oncancel=null,h.cancel(),h=d=void 0,te.isScrolling=!1,vc(te,!1))},D=Q=>{let le={};i={},s=[];for(let ee of t){let{name:he}=ee;le[he]=ee,$n.has(he)||(s.push(he),o.add(he),Wi(ee)&&(i[he]=ee.sampleAt(Q)))}return r=Mi.filter(ee=>{let he=le[ee];if(he&&!Wi(he))return!0;let Ue=i[ee]=he?he.sampleAt(Q):ho(n,ee);return Ue!==void 0&&!J0(ee,Ue)}),le},C=()=>{let Q=r.length?{transform:[]}:{};for(let le of s)Q[le]=[];return Q},N=(Q,le)=>{let ee=Uy(e,Q,le);return ee.oncancel=()=>h===ee&&V(),h||vc(te,!0),h=ee},H=(Q,le)=>{let ee={},he,Ue=!1,de=[],He=r.concat(s),Ke={};for(let pe of He){let P=Q[pe];if(!P||Wi(P))continue;let T=XR(P,le);if(!T)return;ee[pe]=T;let{curve:W}=P.options;W&&!(Ke[W]?.[1]>=T[1])&&(Ke[W]=T)}for(let pe in ee){let P=ee[pe],T=Ke[Q[pe].options.curve];if(T&&(P[1]=T[1],P[7]=T[7]),he){if(P[2]!==he[2]||P[3]!==he[3]||P[4]!==he[4])return;Ue||(Ue=Math.abs(P[0]-he[0])>1||Math.abs(P[1]-he[1])>1)}he||(he=P)}if(!he)return null;let{0:De,1:Ve,2:Ye,3:me,4:be}=he,Be=Object.values(ee);if(Ue){if(Ye!==1||!(be>0))return;De=Math.min(...Be.map(P=>P[0])),Ve=Math.max(...Be.map(([P,T])=>(P-De)*be+T));let pe=De;for(let[P,T]of[...Be].sort((W,ce)=>W[0]-ce[0])){if(P>pe+1)return;pe=Math.max(pe,P+T/be)}for(let P of Be){let T=(P[0]-De)*be;P[5]=P[5].map(W=>(T+W*P[1])/Ve)}}for(let pe of Be)for(let P of pe[5])de.includes(P)||de.push(P);if(de.sort(sM),Be.every(pe=>pe[5].length===de.length)){let pe=[],P=C(),T=!0;for(let W=0;W<de.length;W++){let ce={},ie;for(let _e of He){let Me=ee[_e],se=Me?Me[6][W]:i[_e];Me&&se!==Me[6][W+1]&&(ie&&ie!==Me[7][W]&&(T=!1),ie=Me[7][W]),P[_e]?P[_e].push(se):ce[_e]=se}P.transform?.push(rg(ce)),W<de.length-1&&pe.push(ie||"linear")}if(T)return[De,Ve,Ye,me,be,de,P,pe]}let je=Ye===1&&!le,Oe=pe=>De+pe*Ve/be,gt=(pe,P)=>{let T=pe.length-1,W=pe.indexOf(P);return W>=0||P>pe[T]?W>=0?W:T:pe.findIndex(ce=>ce>P)-1},nt=(pe,P)=>P>=0&&P<pe.length-1&&pe[P]!==pe[P+1],U=de.slice(1).map((pe,P)=>{let T="linear",W,ce=!0;for(let ie in ee){let{5:_e,6:Me,7:se}=ee[ie],re=gt(_e,de[P]);if(!nt(Me,re))continue;let we=se[re];((_e[re]!==de[P]||_e[re+1]!==pe)&&(le||we!=="linear")||W&&W!==we)&&(ce=!1),T=W=we}if(ce)return T}),ot=0;if(U.forEach((pe,P)=>pe===void 0&&(ot+=de[P+1]-de[P])),ot&&!je)return;let it=Math.max(2*iM*be/Ve,2*ot/og),lt=[],ye=[],Pt=C(),Xe=(pe,P,T)=>{let W={};for(let ce of He){let ie=i[ce];if(ee[ce]){let{5:_e,6:Me}=ee[ce],se=gt(_e,de[P]);if(ie=Me[Math.max(se,0)],nt(Me,se)&&(T||_e[se]!==pe)){let re=ie;if(ie=Q[ce].sampleAt(Oe(pe)),typeof ie!=typeof re)return!0}}Pt[ce]?Pt[ce].push(ie):W[ce]=ie}Pt.transform?.push(rg(W)),lt.push(pe)};for(let pe=0;pe<de.length;pe++){if(Xe(de[pe],pe))return;if(pe<U.length){let P=U[pe];if(P===void 0){for(let T=de[pe]+it;T<de[pe+1]-it/2;T+=it)if(ye.push("linear"),Xe(T,pe,!0))return}ye.push(P||"linear")}}return S=Ue,[De,Ve,Ye,me,be,lt,Pt,ye]},Y=(Q,le)=>{let ee=[le,r+"",s+""];for(let de of r.concat(s)){let He=Q[de];if(He&&!Wi(He)){let{delay:Ke,velocity:De,times:Ve,keyframes:Ye}=He.options;ee.push(He.plan,He.startTime,He.speed,Ke,De,Ve+"",Ye.length,...Ye)}else ee.push(i[de])}let he;if(Fa&&YR(Fa[0],ee))[,he,S]=Fa;else{if(he=H(Q),!he)return he;Fa||Jt.postRender(()=>Fa=void 0),Fa=[ee,he,S]}let Ue=[...he];return Ue[6]={...he[6]},Ue},z=(Q,le)=>{let ee=1/0,he=[],Ue=[];for(let Ve of t){if(Ve.speed<0)return;Wi(Ve)||(Ue.push(Ve),ee=Math.min(ee,ig(Ve)))}if(!(ee<1/0))return;let de=ee-le,He=Math.max(iM,de/og);for(let Ve=le;Ve<ee;Ve+=He)he.push(Ve);he.push(ee);for(let Ve of Ue){let{startTime:Ye,speed:me,resolvedDuration:be,options:Be}=Ve,{delay:je,repeat:Oe,repeatType:gt}=Be;if(!Oe||gt!=="loop")continue;let nt=Ye+je/me,U=be/me;for(let ot=nt+U*Math.ceil((le-nt)/U);ot<ee;ot+=U)ot>le&&he.push(ot,ot+.01)}he.sort(sM);let Ke=(Ve,Ye)=>{let me=Q[Ve];return me&&!Wi(me)?me.sampleAt(Ye):i[Ve]},De=C();for(let Ve of he){let Ye={};for(let me of r)Ye[me]=Ke(me,Ve);De.transform?.push(rg(Ye));for(let me of s)De[me].push(Ke(me,Ve))}return[le,de,1,"normal",1,he.map(Ve=>(Ve-le)/de),De]},Z=Q=>{b=!1,a.clear();for(let Oe of t)a.set(Oe,[Oe.at(Q),Oe.speed,Wi(Oe)]);let le=D(Q);S=!1;let ee=Y(le,Q);if(ee===void 0&&(ee=z(le,Q)),I(!1),ee===null)return E(),!0;if(!ee)return;let[he,Ue,de,He,Ke,De,Ve,Ye]=ee,me=0;if(de===1&&Ke>0){let Oe=Object.values(Ve),gt=ot=>Oe.map(it=>it[ot])+"",nt=0,U=De.length-1;for(;nt<U&&gt(nt+1)===gt(nt);)nt++;for(;U>nt&&gt(U-1)===gt(U);)U--;if(nt<U){let ot=De[nt],it=De[U]-ot;he+=ot*Ue/Ke,me=(1-De[U])*Ue,Ue*=it,De=De.slice(nt,U+1).map(ye=>(ye-ot)/it);for(let ye in Ve)Ve[ye]=Ve[ye].slice(nt,U+1);Ye&&(Ye=Ye.slice(nt,U));let lt=Math.floor((he-sg)/sg)*sg-Q;if(lt>0)return t.forEach(ye=>ye.sync()),u(f=lt),!0}}let be=null,Be=!1;for(let Oe in Ve){let gt=Ve[Oe];gt.some(nt=>nt!==gt[0])?(be||(be={}))[Oe]=gt:Be=!0}Be&&E(),be&&De.length>2&&(be.offset=De,Ye?.some(Oe=>Oe!=="linear")&&(be.easing=Ye)),g=he-Q,x=Ue*de+me;let je=N(be,{duration:Ue,iterations:de,direction:He,endDelay:me,easing:De.length>2?"linear":Ye?.[0]||"linear",fill:"both"});return Ke!==1&&(je.playbackRate=Ke),je.startTime=Dt.now()+g,de<1/0&&(je.onfinish=c),!0},X=Q=>{a.clear();let le=H(D(Dt.now()),!0);if(I(!1),!le)return le===null?E():V(!0);let ee=le[6];ee.offset=le[5],ee.easing=le[7];let he=N(ee,{duration:1e3,fill:"both"});he.timeline=Q.timeline,Q.onAttach?Q.onAttach(he):he.play(),d=he,te.isScrolling=!0,Ca(te)},ae=()=>t.size?!1:(w=!0,Ca(te),aM(e)===te&&Ea.delete(e),te.isJS||I(),!0),oe=()=>{let Q=Dt.now();if(te.isJS||(te.isFinishing=!0,t.forEach(de=>{if(de.state!=="running"||de.scrollTimeline)return;let{speed:He}=de;(He>0?ig(de)<=Q+1:He<0&&de.at(Q)<=1)&&(de.complete(),i[de.name]=ho(n,de.name),a.has(de)||(p=!0))}),te.isFinishing=!1),m=!1,w||(t.forEach(de=>ng(de)&&t.delete(de)),ae()))return;let le=!1;for(let de of t){let{scrollTimeline:He}=de;if(!de.canAccelerate||le!==!1&&He!==le)return V(!0);le=He}if(!le&&yc(te))return V(!0);te.isJS&&(te.isJS=!1,p=!0);let ee=p,he=_,Ue=M&&h;if(p=_=M=!1,le)return X(le);if(b||(b=!!Ue),!Ue&&(ee||b||!ag.retime?.(t,a,h,f,g,x,u,Q,he))){if(he){if(Q-y<kR)return V();y=Q}if(!Z(Q))return V(!0)}else if(f!==void 0&&!he)return;fe(Q),t.forEach(de=>Wi(de)&&de.sync())},fe=Q=>{if(v?.(),!h||!S)return;let le=1/0,ee=0;for(let he of t){if(Wi(he)||he.speed<=0)continue;let Ue=ig(he);Ue>Q+1&&(le=Math.min(le,Ue)),ee=Math.max(ee,Ue)}le<ee-1&&(v=VR(le,Q,()=>{let he=m;Se(!1),M=!he}))},Se=(Q,le)=>{w||(M=!1,p||(p=Q),_||(_=!!le),m||(m=!0,Pn.isProcessing?Jt.render(oe,!1,!0):jR(oe)))},V=Q=>{if(!(te.isJS||w))return t.forEach(le=>{le.isAccelerated()&&le.sync(),Q||(le.canAccelerate=!1)}),te.isJS=!0,a.clear(),I(),t.forEach(le=>ng(le)||le.parent.js?.start()),t.forEach(le=>le.scrollTimeline&&le.observe()),!0},te={tracks:t,isJS:!1,isFinishing:!1,schedule:Se,demote:V,scrollTime(Q){let le=!te.isJS&&d?.effect?.getComputedTiming().progress;return typeof le=="number"?le*Q.iterationDuration*1e3:void 0},release(Q){ng(Q)&&t.delete(Q),ae()||Se(!0)},check(){if(!te.isJS){for(let Q in i)if(ho(n,Q)!==i[Q]&&!A(Q))return Se(!0,!0)}}};return Ea.set(e,te),te}var cM=(n,e,t,i,r,s,o,a,l)=>{let c,u=0,f;for(let d of n){f=d;let g=e.get(d);if(!g)return!1;let[x,p,m]=g,v=d.at(a),S=Wi(d);if(m){if(S&&(v===x||!t))continue;return!1}let M=(v-x)/p,b=S?0:d.speed/p;if(c===void 0)c=M,u=b;else if(Math.abs(M-c)>1||b!==u)return!1}if(i!==void 0){if(c===void 0||l&&u)return!1;if(o(),u<0)o(f.at(a)/-f.speed+16);else if(u){let d=(i-c)/u;if(d<1)return!1;o(d)}return!0}if(c===void 0||!t)return!0;let h=c-r;return h<0&&(l||r<=0)||h>=s?!1:(u?t.updatePlaybackRate&&t.playState==="running"&&Math.abs(Number(t.currentTime)-h)<20?t.playbackRate!==u&&t.updatePlaybackRate(u):(t.playbackRate!==u&&(t.playbackRate=u),t.startTime=a-h/u):(t.startTime=null,t.currentTime=h),!0)};function dM(n){for(let e of n.tracks)e.isDone&&(e.isDone=!1,n.numDone--,e.updateFinished())}function uM(n,e,t){dM(n),n.state==="finished"&&n.updateFinished(),n.currentTime=e;let{driver:i,playbackSpeed:r}=n;i?(n.startTime===null||n.holdTime!==null||!r?n.holdTime=e:n.startTime=i.now()-e/r,i.start(!1)):(n.startTime=0,n.state="paused",n.holdTime=e,n.tick(e)),ms(n,(s,o)=>{fr(s,o),s.currentTime=e,n.holdTime===null&&s.play()}),t&&Ia(n,!0)}var KR={get duration(){return this.numPending&&La(),vi(this.calculatedDuration)},get iterationDuration(){this.numPending&&La();let n=0;for(let{calculatedDuration:e,options:t}of this.tracks)n=Math.max(n,e+(t.delay||0));return vi(n)},play(){this.isStopped||(this.state==="finished"&&dM(this),this.isCancelled=!1,O0(this),ms(this,(n,e)=>{fr(n,e),n.play()}),Ia(this,!1,!0))},pause(){U0(this),ms(this,n=>Sc(this,n)),Ia(this)},complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null,this.js?.start(),ms(this,n=>n.finish())},cancel(){this.isCancelling=this.isCancelled=!0,this.holdTime=null,this.startTime=0,this.tick(0),Pa(this),Qf(this,"onCancel"),B0(this),this.isCancelling=!1,ms(this,n=>{fr(n),n.cancel()},!0),z0(this)},get time(){return this.isOffloaded&&this.tick(Dt.now()),vi(this.currentTime)},set time(n){uM(this,an(n),!0)},get speed(){return this.playbackSpeed},set speed(n){let e=this.playbackSpeed!==n&&this.driver;e&&this.updateTime(Dt.now()),this.playbackSpeed=n,e&&uM(this,this.currentTime),ms(this,t=>t.playbackRate=n),Ia(this)},attachTimeline(n){return Jf.attach(this,n)},follow(n){this.unfollow||(this.unfollow=(this.driver?.stop(),n.observe(this)))}},JR={observe(){let n=this.scrollTimeline;this.scrollTimeline=void 0,this.canAccelerate=!1,n&&this.parent.follow(n)},get duration(){return this.isReady||La(),vi(this.calculatedDuration)},get iterationDuration(){return this.duration+vi(this.options.delay||0)},get time(){return this.parent.time},set time(n){this.parent.time=n},play(){this.parent.play()},pause(){this.parent.pause()},cancel(){this.parent.cancel()},attachTimeline(n){return this.parent.attachTimeline(n)}},hM=(n,e)=>{let t=Object.getOwnPropertyDescriptors(e);for(let i in t)t[i].enumerable=!1;Object.defineProperties(n,t)},fM,fo=()=>{fM||(fM=!0,hM(Ra.prototype,KR),hM(Mc.prototype,JR),ag.retime=cM)};function lg(n,e){if(n)return typeof n=="function"?Na()?no(n,e):"ease-out":Qs(n)?Ur(n):Array.isArray(n)?n.map(t=>lg(t,e)||bc.easeOut):bc[n]}function po(n){return typeof n=="function"&&"applyToOptions"in n}var pM=30,mM=n=>!isNaN(parseFloat(n)),gM={current:void 0},cd=class{constructor(e,t={}){this.canTrackVelocity=null,this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=Dt.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=mM(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,t){var i;return e==="change"?(this.addChangeSubscriber(t),()=>this.removeChangeSubscriber(t)):((i=this.events||(this.events={}))[e]||(i[e]=new _a)).add(t)}addChangeSubscriber(e){var t;if(!this.events?.change&&!this.changeSubscriber)this.changeSubscriber=e;else{let r=(t=this.events||(this.events={})).change||(t.change=new _a);this.changeSubscriber&&(r.add(this.changeSubscriber),this.changeSubscriber=void 0),r.add(e)}}removeChangeSubscriber(e){this.changeSubscriber===e?this.changeSubscriber=void 0:this.events?.change?.remove(e),this.stopIfUnobserved()}stopIfUnobserved(){Jt.read(()=>{!this.changeSubscriber&&!this.events?.change?.getSize()&&this.stop()})}clearListeners(){this.changeSubscriber=void 0;for(let e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e){this.passiveEffect?this.passiveEffect(e,this.boundUpdateAndNotify||(this.boundUpdateAndNotify=t=>this.updateAndNotify(t))):this.updateAndNotify(e)}setWithVelocity(e,t,i){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-i}jump(e,t=!0){t&&(this.updatedAt=Dt.now(),this.stop()),this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,this.stopPassiveEffect?.()}dirty(){let{current:e,changeSubscriber:t}=this;t?t(e):this.events?.change?.notify(e)}addDependent(e){(this.dependents||(this.dependents=new Set)).add(e)}removeDependent(e){this.dependents?.delete(e)}updateAndNotify(e){let t=Dt.now(),i=this.prev=this.current;if(this.updatedAt!==t&&(this.prevFrameValue=i,this.prevUpdatedAt=this.updatedAt),this.current=e,this.updatedAt=t,this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=mM(e)),e!==i&&(this.dirty(),this.dependents))for(let r of this.dependents)r.dirty()}get(){gM.current?.push(this);let e=this.animation?.liveValue?.();return e===void 0?this.current:e}getCurrent(){return this.current}getPrevious(){return this.prev}getVelocity(){let e=Dt.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>pM)return 0;let t=Math.min(this.updatedAt-this.prevUpdatedAt,pM),{current:i,prevFrameValue:r}=this;return s0(typeof i=="number"&&typeof r=="number"?i-r:parseFloat(i)-parseFloat(r),t)}start(e){return new Promise(t=>this.run(e,t))}run(e,t){this.stop(),this.hasAnimated=!0;let i=!1,r;r=e(()=>{i=!0,this.events?.animationComplete?.notify(),this.animation===r&&(this.animation=void 0),t?.()}),i||(this.animation=r),this.events?.animationStart?.notify()}stop(){this.animation&&(this.animation.stop(),this.events?.animationCancel?.notify()),this.animation=void 0}isAnimating(){return!!this.animation}destroy(){this.dependents?.clear(),this.events?.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect?.()}};function Br(n,e){return new cd(n,e)}var cg=(n,e)=>e==="zIndex"?!1:!!(typeof n=="number"||Array.isArray(n)||typeof n=="string"&&(yi.test(n)||n==="0")&&!n.startsWith("url("));function QR(n){let e=n[0];if(n.length===1)return!0;for(let t=0;t<n.length;t++)if(n[t]!==e)return!0}function xM(n,e,t,i){let r=n[0];if(r===null)return!1;if(e==="display"||e==="visibility")return!0;let s=n[n.length-1],o=cg(r,e),a=cg(s,e);return!o||!a?!1:QR(n)||(t==="spring"||po(t))&&i}var eP={type:"spring",stiffness:500,damping:25,restSpeed:10},tP=n=>({type:"spring",stiffness:550,damping:n===0?2*Math.sqrt(550):30,restSpeed:10}),nP={type:"keyframes",duration:.8},iP={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},_M=(n,{keyframes:e})=>e.length>2?nP:$n.has(n)?n.startsWith("scale")?tP(e[1]):eP:iP;function vM(n,e){if(n?.inherit&&e){let{inherit:t,...i}=n;return{...e,...i}}return n}function yM(n,e){let t=n?.[e]??n?.default??n;return t!==n?vM(t,n):t}var rP=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed","out","mixer"]);function MM(n){for(let e in n)if(!rP.has(e))return!0;return!1}function ug(n){n.duration=0,n.type="keyframes"}function SM(n){n.autoplay??(n.autoplay=!0),n.delay??(n.delay=0),n.type??(n.type="keyframes"),n.repeat??(n.repeat=0),n.repeatDelay??(n.repeatDelay=0),n.repeatType??(n.repeatType="loop")}function sP(n,e){if(n===e)return!0;let t=0;for(let i in n){if(i!=="delay"&&i!=="times"&&!oP(n[i],e[i]))return!1;t++}for(let i in e)t--;return t===0}var oP=(n,e)=>n===e||Array.isArray(n)&&Array.isArray(e)&&n.length===e.length&&n.every((t,i)=>t===e[i]);function aP(n,e,t,i){let r={ease:"easeOut",...e,name:n,element:i,hasOnUpdate:!!e.onUpdate};r.onUpdate=r.onComplete=r.velocity=void 0,MM(e)||Object.assign(r,_M(n,{keyframes:t})),r.duration&&(r.duration=an(r.duration)),r.repeatDelay&&(r.repeatDelay=an(r.repeatDelay));let s=r.type===!1||r.duration===0&&!r.repeatDelay,o=!!(Rn.instantAnimations||Rn.skipAnimations||i?.shouldSkipAnimations||e.skipAnimations);return(s||o)&&ug(r),r.allowFlatten=!e.type&&!e.ease,SM(r),{transition:e,base:r,isInstant:s,isSkipped:o,isLong:t.length>2,target:t[1]}}function lP(n){if(!("ease"in n)){let{ease:e}=n.base;n.ease=Lr(e)?e:Nr(e)}return n.ease}function cP(n,e,t,i,r){let s=n.plans||(n.plans={}),o=s[e];return(!o||!sP(o.transition,t)||o.isLong!==i.length>2||o.target!==i[1]&&(o.target===0||i[1]===0)||o.base.element?.shouldSkipAnimations!==r?.shouldSkipAnimations)&&(o=s[e]=aP(e,t,i,r)),o}function bM(n,e){let{type:t,repeat:i=0,repeatType:r,pseudoElement:s}=n,{duration:o=300}=n;if(po(t))Na()&&({duration:o,ease:e}=t.applyToOptions({...n}));else if(t!==Pi)return!1;let a=lg(e==="anticipate"||e==="backInOut"||e==="circInOut"?Nr(e):e,o),l=Array.isArray(a);return[{duration:o,easing:l?"linear":a,fill:"both",iterations:i+1,direction:r==="reverse"?"alternate":"normal",pseudoElement:s},l?a:void 0]}function uP(n,e){let t=[...n];if(t[0]===null){let i=e.get();t[0]=i??t[t.length-1],i===void 0&&e.set(t[0])}return rd(t),t}function hP(n,e){let{keyframes:t}=n,i=Math.abs(parseFloat(t[1])-parseFloat(t[0]))||100,r=[n.stiffness,n.damping,n.mass,n.duration,n.bounce,n.visualDuration,n.restDelta,n.restSpeed]+"",s=r+i;if(!e[s]){let o=io(n,i,ur);e[s]={ease:o.ease,duration:an(o.duration),type:Pi,curve:r}}Object.assign(n,e[s])}function fP(n,e,t,i,r){let{options:s}=n,o=(l,c)=>{let{name:u,type:f,velocity:h,delay:d}=s,g=xM(l,u,f,h);if(g||((Rn.instantAnimations||!d)&&n.update(ya(l,s,c)),l[0]=l[l.length-1],ug(s),s.repeat=0),s.finalKeyframe=c,s.keyframes=l,r&&g&&hP(s,r),g&&!n.composition&&nM(s)){Gf(s,Pi);let{plan:x}=n,p=s.type===Pi?x.waapi??(x.waapi=bM(s,x.base.ease)):bM(s,x.base.ease);if(n.isStopped||e.isStopped)return;if(p)try{return e.pool(n,t.owner.current,p)}catch{}}n.init()},a=i&&(i.KeyframeResolver||Da);if(a){let l=new a(s.keyframes,o,s.name,t,i);n.resolver=l,l.scheduleResolve()}else o(uP(s.keyframes,t))}var ud=(n,e,t,i,r={},s,o,a,l)=>c=>{let u=n||{},f=yM(r,e)||{},h=Array.isArray(i)?i:[null,i],d=cP(u,e,f,h,o),{base:g}=d,x=d.isSkipped?0:-((r.elapsed||0)-an(f.delay||r.delay||0));if(g.from!==void 0&&(h[0]=g.from),(d.isSkipped||d.isInstant&&!x)&&!l&&t.get()!==void 0){let A=ya(h,f);if(A!==void 0){Jt.update(()=>{t.set(A),f.onUpdate?.(A),c(),f.onComplete?.()});return}}let p="velocity"in f?f.velocity:t.getVelocity(),m=s?.(e,t,a),v=u.animation||(u.animation=new Ra(g.driver)),S=v.options;g.autoplay===!1&&(S.autoplay=!1),S.startTime??(S.startTime=g.startTime);let M=l||g.isSync?void 0:o,b={...g,element:M,ease:m?g.ease:lP(d),keyframes:h,times:f.times,delay:x,velocity:p,motionValue:t},{type:w}=b,_=m&&(w==="spring"||w===ur)&&!p&&(u.springs||(u.springs={})),y=v.add(b,t,d,c);return y.composition=m,fP(y,v,t,M,_),n||v.start(),y};var dP=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function pP(n){let e=dP.exec(n);if(!e)return[,];let[,t,i,r]=e;return[`--${t??i}`,r]}function hg(n,e,t=1){let[i,r]=pP(n);if(!i)return;let s=window.getComputedStyle(e).getPropertyValue(i);if(s){let o=s.trim();return sc(o)?parseFloat(o):o}return Sa(r)?hg(r,e,t+1):r}var hd=new Set(["width","height","top","left","right","bottom",...Mi]);var mo=n=>!!(n&&n.getVelocity);var wM={test:n=>n==="auto",parse:n=>n};var TM=n=>e=>e.test(n);var mP=[Ff,Fe,ds,Vi,Qy,Jy,wM],fg=n=>mP.find(TM(n));function AM(n){return typeof n=="number"?n===0:n!==null?n==="none"||n==="0"||oc(n):!0}var gP=new Set(["auto","none","0"]);function EM(n,e,t){let i=0,r;for(;i<n.length&&!r;){let s=n[i];typeof s=="string"&&!gP.has(s)&&v0(s)&&(r=n[i]),i++}if(r&&t)for(let s of e)n[s]!==r&&(n[s]=id(t,r))}var fd=class extends Da{constructor(e,t,i,r,s){super(e,t,i,r,s,!0)}scheduleResolve(){if(this.canReadNow()&&(this.readKeyframes(),!this.needsMeasurement))return this.complete();super.scheduleResolve()}canReadNow(){let{unresolvedKeyframes:e,element:t,motionValue:i}=this,r=e[0]??i?.get();if(!t?.current||r===void 0)return!1;for(let s=0;s<e.length;s++)if(Nf(s?e[s]:r))return!1;return!0}readKeyframes(){let{unresolvedKeyframes:e,element:t,name:i}=this;if(!t?.current)return;super.readKeyframes();for(let u=0;u<e.length;u++){let f=e[u];if(typeof f=="string"&&(f=f.trim(),Sa(f))){let h=hg(f,t.current);h!==void 0&&(e[u]=h),u===e.length-1&&(this.finalKeyframe=f)}}if(this.resolveNoneKeyframes(),!hd.has(i)||e.length!==2)return;let[r,s]=e;if(typeof r=="number"&&typeof s=="number")return;let o=fg(r),a=fg(s),l=Nf(r),c=Nf(s);if(l!==c&&sd[i]){this.needsMeasurement=!0;return}if(o!==a)if(X0(o)&&X0(a))for(let u=0;u<e.length;u++){let f=e[u];typeof f=="string"&&(e[u]=parseFloat(f))}else sd[i]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){let{unresolvedKeyframes:e,name:t}=this,i=[];for(let r=0;r<e.length;r++)(e[r]===null||AM(e[r]))&&i.push(r);i.length&&EM(e,i,t)}measure(){let{element:e,name:t}=this;return sd[t](window.getComputedStyle(e.current),()=>e.measureViewportBox())}measureInitialState(){let{element:e,unresolvedKeyframes:t,name:i}=this;if(!e?.current)return;i==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=this.measure(),t[0]=this.measuredOrigin;let r=t[t.length-1];r!==void 0&&this.motionValue?.jump(r,!1)}measureEndState(){let{element:e,unresolvedKeyframes:t}=this;if(!e?.current)return;this.motionValue?.jump(this.measuredOrigin,!1);let i=t.length-1,r=t[i];t[i]=this.measure(),r!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=r),this.resolveNoneKeyframes()}};function dg(n,e){let t=n[n.length-1];for(let i=1;i<=e;i++){let r=Ks(0,e,i);n.push(Gi(t,1,r))}}var pg=[];function mg(n){dd(n),pg.unshift(n)}function dd(n){Ir(pg,n)}function gg(n){return pg.find(e=>e.test(n))}function pd(n,e,t={},i,r){fo();let s=[],{velocity:o,path:a}=t,l=r||{},c=t.reduceMotion??i?.shouldReduceMotion;a?.animateValues&&i&&(e={...e},a.animateValues(n,e,t,0,s));let u=!1,f=i?.current instanceof HTMLElement;if(f)for(let d in e)u||(u=$n.has(d));for(let d in e){if(d==="transition"||d==="transitionEnd")continue;let g=e[d];if(g===void 0)continue;let x=n(d),p=x.get();if(p!==void 0&&!x.isAnimating()&&!Array.isArray(g)&&g===p&&!o){Jt.update(()=>x.set(g));continue}x.run(ud(l,d,x,g,c&&hd.has(d)?{type:!1}:t,lM,i,u)),x.animation&&s.push(x.animation),f&&!($n.has(d)||xs.has(d)||d.startsWith("origin")||d.startsWith("transition"))&&D0(i.current,x)}r||l.animation?.start();let{transitionEnd:h}=e;if(h){let d=()=>Jt.update(()=>{for(let g in h)n(g).set(h[g])});s.length?Promise.all(s).then(d):d()}return s}function CM(n,e,t,i,r){return pd(s=>{let o=n.getValue(s);if(!o){let a=e[s],l=xP(a)??n.readValue(s,a);o=n.getValue(s,l)}return o},e,t,i,r)}var xg=(n,e,t,i,r,s)=>CM(n.node(e),t,i,r,s);function xP(n){let e=Array.isArray(n)?n[0]:void 0;return e===null?void 0:e}var Oa=new WeakMap;function md(n){return $s(n)&&"offsetHeight"in n&&!("ownerSVGElement"in n)}function Tc(n){return $s(n)&&"ownerSVGElement"in n}var Kn={};function _g(n){return Kn.current?.add(n),n}var Ac=n=>Kn.current?Kn.current.bind(n):n;function Ec(n,e,t){if(n==null)return[];if(n instanceof EventTarget)return[n];if(typeof n=="string"){let i=e?e.current:Kn.current?.root||document,r=t?.[n]??i.querySelectorAll(n);return r?Array.from(r):[]}return Array.from(n).filter(i=>i!=null)}var RM=()=>({min:0,max:0}),PM=()=>({x:RM(),y:RM()});var _P={},IM=new Map;function vP(n){let e=IM.get(n);if(!e){let t={nodes:[],flush:()=>{let{nodes:i}=t;t.nodes=[];for(let r=0;r<i.length;r++)i[r].flush();t.nodes.length&&n(t.flush)}};IM.set(n,e=t)}return e}var gd=class{constructor(e=Jt.render,t){this.step=e,this.isSync=t,this.current=null,this.latestValues={},this.values=new Map,this.bindings={},this.pending=[],this.numPending=0,this.batch=vP(e)}set(e,t,i){this.unbind(e);let{latestValues:r,isSync:s,onChange:o}=this,a={render:i,value:t,onChange:void 0};if(this.bindings[e]=a,t){this.values.set(e,t);let l=t.get();l!==void 0&&(r[e]=l,i&&!this.isSilent&&this.schedule(i)),t.addChangeSubscriber(a.onChange=c=>{s&&Pn.isProcessing?i?.(c):(r[e]=c,o?.call(this,e),i&&this.schedule(i))})}else i&&this.schedule(i);return()=>{this.bindings[e]===a&&(this.unbind(e),this.values.delete(e))}}unbind(e){let t=this.bindings[e];if(!t)return;let{render:i}=t;if(this.stop(t),i)if(i.shared)this.schedule(i);else{let{pending:r}=this;for(let s=0;s<this.numPending;s++)r[s]===i&&(r[s]=r[--this.numPending])}this.bindings[e]=void 0}stop({value:e,onChange:t,stop:i}){t&&e.removeChangeSubscriber(t),i?.()}bindValue(e,t){this.bind?this.bind(this.current,this,e,t):this.set(e,t)}addValue(e,t){if(t===this.values.get(e))return;if(this.current)return this.bindValue(e,t);this.unbind(e),this.values.set(e,t);let i=t.get();i!==void 0&&(this.latestValues[e]=i)}removeValue(e){this.unbind(e),this.values.delete(e),delete this.latestValues[e]}getValue(e,t){let i=this.values.get(e);return!i&&t!==void 0&&(i=Br(t??this.getDefaultValue?.(e),{owner:this}),this.addValue(e,i)),i}readValue(e,t){return this.latestValues[e]??(this.current&&this.read?.(this.current,e,t))}queue(e){let{pending:t,numPending:i}=this;for(let r=0;r<i;r++)if(t[r]===e)return;t[this.numPending++]=e}requestFlush(){if(this.isScheduled)return;this.isScheduled=!0;let{batch:e}=this;e.nodes.length||this.step(e.flush,!1,!0),e.nodes.push(this)}schedule(e){this.requestFlush(),this.queue(e)}flush(){this.isScheduled=!1,this.isAllPending&&(this.isAllPending=!1,this.queueAll());let{pending:e,numPending:t}=this;this.numPending=0;for(let i=0;i<t;i++)e[i]()}queueAll(e){let{bindings:t,latestValues:i}=this;for(let r in t){let s=t[r]?.render;s&&i[r]!==void 0&&(!e||e(r))&&this.queue(s)}}render(){this.current&&(this.isAllPending=!0,this.flush())}measureViewportBox(){return PM()}getProps(){return _P}};function Ua(n,{step:e,sync:t,nodes:i,...r}={}){let s=new WeakMap,o=c=>{let u=i?.get(c);return u?.bind===n?u:s.get(c)},a=c=>{let u=o(c);return u||(u=new gd(e,t),u.current=c,u.bind=n,u.read=r.read,(i&&!i.has(c)?i:s).set(c,u)),u};return Object.assign((c,u)=>{let f=a(c),h=[];for(let d in u)h.push(n(c,f,d,u[d]));return()=>{for(let d of h)d()}},r,{get:(c,u)=>o(c)?.getValue(u),flush:c=>o(c)?.flush(),state:o,node:a})}var _d=(n,e,t)=>{let i=n.shared||(n.shared={});return i[e]||(i[e]=Object.assign(t(),{shared:!0}))},yP=/^(c[xy]|r[xy]?)$/,xd=(n,e)=>gs(n.latestValues[e],dr[e]||(yP.test(e)?Fe:void 0)),MP={},SP=(n,e,t)=>{let i=_d(e,"transform",()=>{let o=[],a=h=>e.values?.get(h)?.isAnimating(),l=e.scheduleRender?void 0:o,{style:c}=n,u=n.ownerSVGElement!==void 0&&n.tagName!=="svg",f=()=>{Ea.get(n)?.check();let{latestValues:h}=e;if(h.transform)return;let{transformTemplate:d}=e.getProps(),g=ld(h,d?{}:MP,d,l),x=g==="none"&&c.transform&&c.transform!=="none"&&o.some(a);c.transform=x?"translateX(0px)":g,x&&e.schedule?.(f),u&&(c.transformOrigin||(c.transformOrigin="50% 50%"),c.transformBox||(c.transformBox=h.transformBox||e.getProps().style?.transformBox||"fill-box"))};return Object.assign(f,{keys:o})}),{keys:r}=i,s=t?Mi.indexOf(t):-1;if(s>=0&&!r.includes(t)){let o=r.length;for(;o&&Mi.indexOf(r[o-1])>s;)o--;r.splice(o,0,t)}return i},vg=(n,e,t)=>$n.has(t)?SP(n,e,t):t.startsWith("origin")?_d(e,"origin",()=>()=>{n.style.transformOrigin=`${xd(e,"originX")??"50%"} ${xd(e,"originY")??"50%"} ${xd(e,"originZ")??0}`}):bP(n,e,t),bP=(n,e,t)=>{let i=xs.has(t);return()=>{if(!i){let r=e.values?.get(t);r?.isAnimating()&&Hf.mark?.(n,r)}to(n,t,xd(e,t))}},wP=(n,e,t,i)=>e.set(t,i,vg(n,e,t)),DM=n=>md(n)||Tc(n),vd=(n,e)=>{if($n.has(e))return k1(n,e);let t=getComputedStyle(n),i=eo(e)?t.getPropertyValue(e):t[e];return typeof i=="string"&&i.trim()||0},yg=Ua(wP,{nodes:Oa});function Cc(n){return n.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}var LM=["transform","opacity","clipPath","filter","offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function TP(n,e){if(!(e in n))return!1;let t=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(n),e)||Object.getOwnPropertyDescriptor(n,e);return t&&typeof t.set=="function"}var Mg=(n,{latestValues:e},t,i=t)=>{let r=TP(n,i);!r&&(i.startsWith("data")||i.startsWith("aria"))&&(i=Cc(i));let s=dr[t]||dr[i];return r?()=>{n[i]=gs(e[t],dr[t])}:()=>{let o=gs(e[t],s);o==null?n.removeAttribute(i):n.setAttribute(i,String(o))}};var AP=n=>$n.has(n)||n.startsWith("origin")||eo(n),EP=(n,e,t)=>{let{latestValues:i}=e;return t.startsWith("path")&&!$n.has(t)?t==="pathOffset"?()=>{n.setAttribute("pathLength","1"),n.setAttribute("stroke-dashoffset",`${-i.pathOffset}`)}:_d(e,"dash",()=>()=>{let{pathLength:r=1,pathSpacing:s}=i;n.setAttribute("pathLength","1"),n.setAttribute("stroke-dasharray",`${r} ${s??1-Number(r)}`)}):t.startsWith("attr")?Mg(n,e,t,FM(t)):t==="d"?()=>{let r=i.d?.replace(/path\(|["')]/g,"");r===void 0?n.removeAttribute(t):n.setAttribute(t,r)}:(AP(t)||t in n.style&&!(t==="offset"&&n.tagName==="stop")?vg:Mg)(n,e,t)},CP=(n,e,t,i)=>e.set(t,i,EP(n,e,t)),NM=(n,e)=>$n.has(e)?dr[e]?.default||0:eo(e)||LM.includes(e)?vd(n,e)||n.getAttribute(Cc(e))||0:(e=FM(e),n.getAttribute(Cc(e))??n.getAttribute(e)??void 0),Sg=Ua(CP,{nodes:Oa});function FM(n){return n.replace(/^attr([A-Z])/,(e,t)=>t.toLowerCase())}function OM({top:n,left:e,right:t,bottom:i}){return{x:{min:e,max:t},y:{min:n,max:i}}}function UM(n,e){if(!e)return n;let t=e({x:n.left,y:n.top}),i=e({x:n.right,y:n.bottom});return{top:t.y,left:t.x,bottom:i.y,right:i.x}}function BM(n,e){return OM(UM(n.getBoundingClientRect(),e))}var RP=()=>(Object.assign(yg,{test:DM,read:vd}),Object.assign(Sg,{test:Tc,read:NM}),[yg,Sg]),PP=RP();function IP(){return BM(this.current)}function zM(n){let e=PP[Tc(n)?1:0],t=Oa.get(n)||e.node(n);return t.KeyframeResolver||(t.KeyframeResolver=fd,t.measureViewportBox=IP,t.read||(t.read=e.read)),t}function bg(n,e,t,i=zM(n),r){return Kn.current?.track(n),pd(s=>i.getValue(s,null),e,t,i,r)}var wg=Ua((n,e,t,i)=>e.set(t,i,(r=i.get())=>{n[t]=r}),{test:n=>$s(n),read:(n,e)=>{let t=n[e];return typeof t=="string"||typeof t=="number"?t:void 0},sync:!0});var yd=n=>n.pointerType==="mouse"?typeof n.button!="number"||n.button<=0:n.isPrimary!==!1;var VM={x:!1,y:!1};function Ba(){return VM.x||VM.y}function Md(n,e){let t=Ec(n),i=new AbortController,r={passive:!0,...e,signal:i.signal},s=_g(()=>i.abort());return[t,r,s]}function DP(n){return!(n.pointerType==="touch"||Ba())}function Tg(n,e,t={}){e=Ac(e);let[i,r,s]=Md(n,t);return i.forEach(o=>{let a=!1,l=!1,c,u=()=>{o.removeEventListener("pointerleave",g)},f=p=>{c&&(c(p),c=void 0),u()},h=p=>{a=!1,window.removeEventListener("pointerup",h),window.removeEventListener("pointercancel",h),l&&(l=!1,f(p))},d=()=>{a=!0,window.addEventListener("pointerup",h,r),window.addEventListener("pointercancel",h,r)},g=p=>{if(p.pointerType!=="touch"){if(a){l=!0;return}f(p)}},x=p=>{if(!DP(p))return;l=!1;let m=e(o,p);typeof m=="function"&&(c=m,o.addEventListener("pointerleave",g,r))};o.addEventListener("pointerenter",x,r),o.addEventListener("pointerdown",d,r)}),s}var Ag=(n,e)=>e?n===e?!0:Ag(n,e.parentElement):!1;var LP=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function kM(n){return LP.has(n.tagName)||n.isContentEditable===!0}var Rc=new WeakSet;function GM(n){return e=>{e.key==="Enter"&&n(e)}}function Eg(n,e){n.dispatchEvent(new PointerEvent("pointer"+e,{isPrimary:!0,bubbles:!0}))}var HM=(n,e)=>{let t=!1,i=GM(()=>{t||Rc.has(n)||(t=!0,Eg(n,"down"))}),r=GM(()=>{t&&(t=!1,Eg(n,"up"))});n.addEventListener("keydown",i,e),n.addEventListener("keyup",r,e),n.addEventListener("blur",()=>{n.removeEventListener("keydown",i),n.removeEventListener("keyup",r),t&&Eg(n,"cancel")},{...e,once:!0})};function NP(n){return yd(n)&&!Ba()}var WM=new WeakSet,FP=100,OP=8,qM=(n,e,t)=>Math.hypot(n.clientX-e.clientX,n.clientY-e.clientY)>t,XM=n=>n.preventDefault();function Sd(n,e,t={}){e=Ac(e);let[i,r,s]=Md(n,t),o=new WeakMap,a=l=>{let c=l.currentTarget;if(!NP(l)||WM.has(l))return;t.stopPropagation&&WM.add(l);let{count:u=1,countTimeout:f=.3,hold:h=0,repeat:d}=t,g=Dt.now(),x=an(h),p=an(f),m=o.get(c);m?.expire(qM(m.event,l,FP))?m=void 0:m&&(hs(m.expire),o.delete(c));let v=m?m.count+1:1,S=v>=u,M=S&&(h||d),b=!h,w=0,_;if(Rc.add(c),m)_=m.handlers;else{let Z=e(c,l);_=typeof Z=="function"?{onComplete:Z}:Z||{}}S&&b&&_.onActive?.();let y=an(d),A=x||y,E=g+A,I=!0,D=()=>{if(r.signal.aborted)return hs(D);let Z=Math.min(1-(E-Dt.now())/A,1);I&&Z<1&&(Z=0),I=!1,_.onHold?.(Z),!(Z<1)&&(b?_.onRepeat?.(++w):(b=!0,_.onActive?.()),d?(I=!0,E+=A=y):hs(D))},C={...r,capture:!0},N=(Z,X)=>{if(yd(Z))if(window.removeEventListener("pointerup",H,C),window.removeEventListener("pointercancel",Y,C),window.removeEventListener("pointermove",z,C),c.removeEventListener("contextmenu",XM),hs(D),Rc.delete(c),Ba()&&(X=!1),X&&!S){let ae=Dt.now(),oe=fe=>{let Se=r.signal.aborted;if(Se||fe===!0||Dt.now()-ae>p)return hs(oe),o.delete(c),Se||_.onComplete?.(Z,{success:!1}),!0};o.set(c,{count:v,event:l,handlers:_,expire:oe}),Jt.update(oe,!0)}else _.onComplete?.(Z,{success:X&&b})},H=Z=>{N(Z,c===window||c===document||t.useGlobalTarget||Ag(c,Z.target))},Y=Z=>{N(Z,!1)},z=Z=>{yd(Z)&&((d||!b)&&qM(l,Z,OP)||u>1&&Ba())&&Y(Z)};window.addEventListener("pointerup",H,C),window.addEventListener("pointercancel",Y,C),(M||u>1)&&window.addEventListener("pointermove",z,C),M&&(Jt.update(D,!0),c.addEventListener("contextmenu",XM,{...r,passive:!1}))};return i.forEach(l=>{(t.useGlobalTarget?window:l).addEventListener("pointerdown",a,r),md(l)&&(l.addEventListener("focus",()=>HM(l,r),r),!kM(l)&&!l.hasAttribute("tabindex")&&(l.tabIndex=0))}),s}function Pc(n,e,t){fo();let i=mo(n)?n:Br(n);return i.run(ud(void 0,"",i,e,t)),i.animation}function Ic(n){return typeof n=="object"&&!Array.isArray(n)}function bd(n,e,t,i){return n==null?[]:typeof n=="string"&&Ic(e)?Ec(n,t,i):n instanceof NodeList?Array.from(n):Array.isArray(n)?n.filter(r=>r!=null):[n]}function YM(n,e,t){return n*(e+1)+t*e}function Cg(n,e){if(e.has(n))return e.get(n);let[,t,i]=n.match(/^(.+?)([+-][\d.]+)$/)||[];return e.has(t)?Math.max(0,e.get(t)+parseFloat(i)):void 0}function jM(n,e,t,i){return typeof e=="number"?e:e.startsWith("-")||e.startsWith("+")?Math.max(0,n+parseFloat(e)):e==="<"?t:e.startsWith("<")?Math.max(0,t+parseFloat(e.slice(1))):Cg(e,i)??n}function UP(n,e,t){for(let i=0;i<n.length;i++){let r=n[i];r.at>e&&r.at<t&&(Ir(n,r),i--)}}function $M(n,e,t,i,r,s){let o=ZM.get(n);if(o===void 0){o=-1/0;for(let{at:a}of n)a>o&&(o=a)}o>r&&UP(n,r,s);for(let a=0;a<e.length;a++){let l=Gi(r,s,i[a]);l>o&&(o=l),n.push({value:e[a],at:l,easing:cc(t,a)})}ZM.set(n,o)}var ZM=new WeakMap;function KM(n,e,t=0){let i=e+1+e*t;for(let r=0;r<n.length;r++)n[r]=n[r]/i}function JM(n,e){return n.at===e.at?n.value===null?1:e.value===null?-1:0:n.at-e.at}var BP="easeInOut",zP=20;function tS(n,{defaultTransition:e={},...t}={},i,r,s){let o=e.duration||.3,a=new Map,l=new Map,c={},u=new Map,f=0,h=0,d=0,g=(m,v)=>{let S=v,M=b=>typeof b=="number"?v+b:jM(h,b,f,u);for(let b=0;b<m.length;b++){let w=m[b];if(typeof w=="string"){u.set(w,h);continue}else if(!Array.isArray(w)){let D=w.at===void 0?h:M(w.at);"sequence"in w?(f=h=D,h=g(w.sequence,D),f=D,S=Math.max(S,h)):u.set(w.name,D);continue}let[_,y,A={}]=w;A.at!==void 0&&(h=M(A.at));let E=0,I=(D,C,N,H=0,Y=0)=>{let z=VP(D),{delay:Z=0,times:X=so(z),type:ae=e.type||"keyframes",repeat:oe,repeatType:fe,repeatDelay:Se=0,...V}=C,{ease:te=e.ease||"easeOut",duration:Q}=C;N.mixer||(N.mixer=C.mixer);let le=typeof Z=="function"?Z(H,Y):Z,ee=z.length,he=po(ae)?ae:r?.[ae||"keyframes"];if(ee<=2&&he){let Ke=100;if(ee===2&&HP(z)){let Ye=z[1]-z[0];Ke=Math.abs(Ye)}let De={...e,...V};Q!==void 0&&(De.duration=an(Q));let Ve=io(De,Ke,he);te=Ve.ease,Q=Ve.duration}Q??(Q=o);let Ue=h+le;X.length===1&&X[0]===0&&(X[1]=1);let de=X.length-z.length;if(de>0&&dg(X,de),z.length===1&&z.unshift(null),oe&&typeof process<"u",oe&&oe<zP){let Ke=Q>0?Se/Q:0;Q=YM(Q,oe,Se);let De=[...z],Ve=[...X];te=Array.isArray(te)?[...te]:[te];let Ye=[...te],me=fe==="reverse"||fe==="mirror",be=De,Be=Ye;me&&(be=[...De].reverse(),fe==="reverse"&&(Be=[...Ye].reverse().map(je=>typeof je=="function"?Js(je):je)));for(let je=0;je<oe;je++){let Oe=me&&je%2===0,gt=Oe?be:De,nt=Oe?Be:Ye,U=(je+1)*(1+Ke);Ke>0&&(z.push(z[z.length-1]),X.push(U),te.push("linear")),z.push(...gt);for(let ot=0;ot<gt.length;ot++)X.push(Ve[ot]+U),te.push(ot===0?"linear":cc(nt,ot-1))}KM(X,oe,Ke)}let He=Ue+Q;$M(N,z,te,X,Ue,He),E=Math.max(le+Q,E),d=Math.max(He,d)};if(mo(_)){let D=QM(_,l);I(y,A,eS("default",D))}else{let D=bd(_,y,i,c),C=D.length;for(let N=0;N<C;N++){y=y,A=A;let H=D[N],Y=QM(H,l);for(let z in y)I(y[z],kP(A,z),eS(z,Y),N,C)}}f=h,h+=E,S=Math.max(S,h)}return S};g(n,0),s&&(s.duration=d,s.labels=u);let{type:x,...p}=e;return l.forEach((m,v)=>{for(let S in m){let M=m[S];M.sort(JM);let b=[],w=[],_=[];for(let A=0;A<M.length;A++){let{at:E,value:I,easing:D}=M[A];b.push(I),w.push(Ks(0,d,E)),_.push(D||"easeOut")}w[0]!==0&&(w.unshift(0),b.unshift(b[0]),_.unshift(BP)),w[w.length-1]!==1&&(w.push(1),b.push(null)),a.has(v)||a.set(v,{keyframes:{},transition:{}});let y=a.get(v);y.keyframes[S]=b,y.transition[S]={...p,duration:d,ease:_,times:w,mixer:M.mixer||e.mixer,...t}}}),a}function QM(n,e){return!e.has(n)&&e.set(n,{}),e.get(n)}function eS(n,e){return e[n]||(e[n]=[]),e[n]}function VP(n){return Array.isArray(n)?n:[n]}function kP(n,e){return n&&n[e]?{...n,...n[e]}:{...n}}var GP=n=>typeof n=="number",HP=n=>n.every(GP);function WP(n,e){return mo(n)||typeof n=="number"||typeof n=="string"&&!Ic(e)}function wd(n,e,t,i,r){let s=[];if(WP(n,e))s.push(Pc(n,Ic(e)&&e.default||e,t&&(t.default||t)));else{if(n==null)return s;let o=bd(n,e,i),a=o.length,l=r||{};for(let c=0;c<a;c++){let u=o[c],f=typeof t?.delay=="function"?{...t,delay:t.delay(c,a)}:t;u instanceof Element?s.push(...bg(u,e,f,void 0,l)):s.push(...xg(gg(u)??wg,u,e,f,void 0,l))}r||l.animation?.start()}return s}function nS(n,e,t,i){let r=[],s=n.map(c=>{if(Array.isArray(c)&&typeof c[0]=="function"){let u=c[0],f=Br(0);return f.on("change",u),c.length===1?[f,[0,1]]:c.length===2?[f,[0,1],c[1]]:[f,c[1],c[2]]}return c}),o=tS(s,e,t,{spring:ur},i),a=e?.reduceMotion??e?.defaultTransition?.reduceMotion,l={};return o.forEach(({keyframes:c,transition:u},f)=>{r.push(...wd(f,c,{...u,reduceMotion:a},void 0,l))}),l.animation?.start(),r}var iS=0;function za({repeat:n=0,repeatDelay:e=0,repeatType:t="loop",delay:i=0},r,s,o){let a=r+e,l=o===void 0;if(l){let c=Math.max(0,s-i);o=a&&c>0?Math.min(n,Math.ceil(c/a-1e-9)-1):0,s=Math.min(c-o*a,r)}return t!=="loop"&&o%2&&(s=r-s),[o,l?s:i+o*a+s]}function qP(n,e){let t=[...n],i=typeof t[0]=="function"?Math.max(1,t.length-1):2;return t[i]={...t[i],at:e},t}var rS=(n,e)=>e===void 0?n:{name:n,at:e};function sS(n){n.pause(),n.time=0,n.stop()}var Dc=class n{constructor(e=[],t={},i){this.options=t,this.entries=[],this.repeatIndex=0,this.prevTime=0,this.markers=[],this.labels=new Map,this.totalDuration=0,this.isDirty=!1,this.isDone=!1,this.isRebuilding=!1,this.playbackSpeed=1,this.motionScope=Kn.current,this.isKilled=!1,this.isWrapped=!1,this.stop=()=>{this.flush(),this.group?.stop()},fo(),this.isPaused=t.autoplay===!1,this.newFinished(),e.forEach(r=>this.add(r)),i?(this.isDirty=!1,this.isWrapped=!0,this.group=new xa(i),this.watch()):(this.invalidate(),this.flush())}add(e,t){return e instanceof n&&e.adopt(this),this.push({item:e,at:t})}call(e,t){return this.push({item:e,at:t,marker:{name:"_m"+iS++,time:0,callback:e}})}addPause(e,t){return this.push({item:t||{},at:e,marker:{name:"_m"+iS++,time:0,callback:t,pause:!0}})}move(e,t){return this.entries.forEach(i=>{i.item===e&&(i.at=t)}),this.invalidate()}remove(e){return e instanceof n&&(e.parent=void 0),this.entries=this.entries.filter(t=>t.item!==e),this.invalidate()}clear(){return this.entries=[],this.invalidate()}getLabelTime(e){return this.flush(),this.labels.get(e)}seek(e){return this.time=this.resolve(e),this}playTo(e){let t=this.resolve(e),i=this.iterationDuration,r=this.time,[s]=za(this.options,i,r),o=za(this.options,i,t,s)[1],a=Math.abs(this.speed);return this.speed=o<r?-a:a,this.stopAt=t,this.clock||this.invalidate(),this.play(),this}reverse(){return this.speed=-this.speed,this.play(),this}get progress(){return this.duration?this.time/this.duration:0}set progress(e){this.time=e*this.duration}get time(){return this.active()?.time??0}set time(e){this.flush(),this.prevTime=e,this.group&&(this.group.time=e),this.repeatIndex=this.currentRepeat()}get speed(){return this.playbackSpeed}set speed(e){this.playbackSpeed=e,this.group&&(this.group.speed=e)}get duration(){return this.flush(),this.isWrapped?this.group.duration:this.totalDuration}get iterationDuration(){return this.flush(),this.isWrapped?this.group.iterationDuration:this.totalDuration}get state(){return this.active()?.state??"idle"}get startTime(){return this.active()?.startTime??null}play(){this.flush(),this.isPaused=!1,this.group?.play(),this.isDone&&(this.newFinished(),this.watch())}pause(){this.flush(),this.isPaused=!0,this.group?.pause()}cancel(){this.flush(),this.group?.cancel()}complete(){this.flush(),this.group?.complete()}attachTimeline(e){return $0(),this.flush(),this.scrollTimeline=e,this.detachScroll=this.group?.attachTimeline(e),()=>{this.scrollTimeline=void 0,this.detachScroll?.()}}then(e,t){return this.finished.then(e,t)}active(){return this.flush(),this.group?.animations.length?this.group:void 0}push(e){return this.entries.push(e),this.invalidate()}invalidate(){return this.parent?this.parent.invalidate():this.isDirty||(this.isDirty=!0,queueMicrotask(()=>this.flush())),this}flush(){this.isDirty&&!this.parent&&!this.isKilled&&this.build()}adopt(e){this.group&&(sS(this.group),this.group=void 0),this.isDirty=!1,this.parent=e}build(){let e=this.isWrapped?this.group.iterationDuration:this.totalDuration;this.isDirty=!1,this.isWrapped=!1;let t=this.group,i=0;t&&(this.isRebuilding=!0,this.scrollTimeline?(this.detachScroll?.(),t.cancel()):(i=t.animations.length?t.time:0,sS(t)),this.isRebuilding=!1);let{defaultTransition:r,onComplete:s,onUpdate:o,onRepeat:a,onReverseComplete:l,autoplay:c,scope:u,...f}=this.options,h={};u?.reduceMotion!==void 0&&(h.reduceMotion=u.reduceMotion),u?.skipAnimations!==void 0&&(h.skipAnimations=u.skipAnimations),Object.assign(h,f);let d=new Map,g={},x=Kn.current;Kn.current=this.motionScope;let p;try{p=nS(this.toSequence(d),{defaultTransition:r,...h},u,g)}finally{Kn.current=x}let m=g.labels,v=h.duration??g.duration,S=g.duration?v/g.duration:1;if(m.forEach((E,I)=>m.set(I,E*S)),this.markers=[],d.forEach((E,I)=>{E.time=m.get(I),m.delete(I),v=Math.max(v,E.time),this.markers.push(E)}),this.markers.sort((E,I)=>E.time-I.time),this.labels=m,this.totalDuration=v,this.clock=this.clockAnimation=void 0,this.markers.length||this.stopAt!==void 0||o||a){let E=this.clock=Br(0);E.on("change",I=>E===this.clock&&this.onClock(I)),p.unshift(this.clockAnimation=Pc(E,[0,v],{...h,duration:v,ease:"linear"}))}let M=this.group=new xa(p),{delay:b=0,repeat:w=0,repeatDelay:_=0}=this.options,[y,A]=za(this.options,e,i);i>b&&(i=za(this.options,v,Math.min(A,v),y)[1]),this.isDone&&i<b+(w+1)*(v+_)-_&&this.newFinished(),this.scrollTimeline?this.detachScroll=M.attachTimeline(this.scrollTimeline):(M.speed=this.playbackSpeed,this.isPaused&&M.pause(),i&&(M.time=i)),this.repeatIndex=this.currentRepeat(),this.prevTime=i||-1,this.watch()}toSequence(e){return this.entries.map(({item:t,at:i,marker:r})=>r?(e.set(r.name,r),rS(r.name,i)):t instanceof n?{sequence:t.toSequence(e),at:i}:typeof t=="string"?rS(t,i):i===void 0?t:Array.isArray(t)?qP(t,i):{...t,at:i})}resolve(e){return this.flush(),typeof e=="number"?e:Cg(e,this.labels)??this.time}currentRepeat(){return za(this.options,this.totalDuration,this.clockAnimation?.time??0)[0]}onClock(e){let t=this.prevTime;if(this.prevTime=e,this.isRebuilding)return;let{onUpdate:i,onRepeat:r,repeatType:s="loop"}=this.options;i?.(e);let o=this.currentRepeat(),a=o>this.repeatIndex?1:-1;for(;o!==this.repeatIndex;){let l=this.speed>0==(s==="loop"||!(this.repeatIndex%2)),c=l?this.totalDuration:0;if(this.cross(t,c))return;this.repeatIndex+=a,r?.(),t=s==="loop"?l?-1:1/0:c}this.cross(t,e)}cross(e,t){if(e===t)return;let i=t>e,r=o=>i?o>e&&o<=t:o<e&&o>=t;this.stopAt!==void 0&&r(this.stopAt)&&(t=this.stopAt);let s=i?this.markers:[...this.markers].reverse();for(let o of s)if(r(o.time)&&(o.callback?.(i?1:-1),o.pause))return this.pauseAt(o.time);if(this.stopAt!==void 0&&r(this.stopAt))return this.pauseAt(this.stopAt),this.stopAt=void 0,!0}pauseAt(e){return this.pause(),this.time=za(this.options,this.totalDuration,e,this.repeatIndex)[1],!0}watch(){let e=this.group;e.finished.then(()=>{if(e!==this.group||this.isDone)return;this.isDone=!0;let{onComplete:t,onReverseComplete:i}=this.options,r=this.speed<0&&i||t,s=this.resolveFinished;r?.(),s()})}newFinished(){this.isDone=!1,this.finished=new Promise(i=>{this.resolveFinished=i});let{scope:e}=this.options,t=this.motionScope?.add(()=>{this.isKilled=!0,this.stop()});e?.animations.push(this),this.finished.then(()=>{t?.(),e&&Ir(e.animations,this)})}};function XP(n){return Array.isArray(n)&&n.some(e=>Array.isArray(e)||e?.sequence)}function oS(n={}){let{scope:e,reduceMotion:t,skipAnimations:i}=n;function r(s,o,a){let l=Kn.current?.transition,c={};t!==void 0&&(c.reduceMotion=t),i!==void 0&&(c.skipAnimations=i);let u;if(XP(s)){let f={...c,...o,scope:e};l&&(f.defaultTransition={...l,...f.defaultTransition}),f.reduceMotion=o?.reduceMotion??f.defaultTransition?.reduceMotion??t,u=new Dc(s,f)}else{let{onComplete:f,...h}=a||{},d={...c,...l,...h},{onUpdate:g}=h,x=typeof s=="number"||typeof s=="string"&&(typeof o=="string"||Array.isArray(o))?[g||(()=>{}),Array.isArray(o)?o:[s,o],{...d,onUpdate:void 0}]:[s,o,d];u=new Dc([x],{...c,onComplete:f,scope:e},wd(s,o,d,e))}return u}return r}var _s=Object.assign(oS(),{addEffect:mg,removeEffect:dd});var YP=-.08,aS=1.5,Rg=["rentar","comprar","construir",null],jP={rentar:7.5,comprar:6.5,construir:9,null:11};function ZP(n){let e=n.textContent.trim().replace(/\s+/g," "),t=[];n.setAttribute("aria-label",e);for(let i of[...n.childNodes]){if(i.nodeType===1){i.classList.add("pal"),t.push(i);continue}let r=document.createDocumentFragment();for(let s of i.textContent.split(/(\s+)/)){if(!s)continue;if(/^\s+$/.test(s)){r.append(" ");continue}let o=document.createElement("span");o.className="pal",o.setAttribute("aria-hidden","true"),o.textContent=s,r.append(o),t.push(o)}i.replaceWith(r)}return t}function lS(n,e,{poco:t=!1,fijo:i=!1}={}){let r=n.querySelector(".viva__texto h1, .viva__texto h2"),s=n.querySelector(".viva__texto p"),o=ZP(r),a=[...n.querySelectorAll("[data-verbo]")],l={verbo:null,i:-1,resta:5.5,manda:0,listo:!1,sobre:null},c=()=>{for(let p of o)p.classList.toggle("llena",+ga.getProperty(p,"--r")>aS-.01)};t||i||performance.now()>2500?o.forEach(p=>p.classList.add("llena")):(ga.fromTo(o,{"--r":YP,y:18},{"--r":aS,y:0,duration:.95,ease:"power1.inOut",stagger:{amount:.55},delay:.1,onUpdate:c,onComplete:()=>{c(),ga.set(o,{clearProps:"transform"})}}),ga.fromTo(s,{autoAlpha:0,y:14},{autoAlpha:1,y:0,duration:.8,ease:"power2.out",delay:.75}));function u(p){if(p!==l.verbo){l.verbo=p;for(let m of a){let v=m.dataset.verbo===p;m.classList.toggle("activo",v),m.setAttribute("aria-pressed",v)}e.con(m=>t?m.quieta(p):m.verbo(p))}}let f=(p,m)=>{l.manda=1,l.i=Rg.indexOf(p),l.resta=m,u(p)};for(let p of a)p.addEventListener("click",()=>f(p.dataset.verbo,11)),p.addEventListener("pointerenter",m=>{m.pointerType==="mouse"&&(l.sobre=p,clearTimeout(p._t),p._t=setTimeout(()=>l.sobre===p&&f(p.dataset.verbo,9),90))}),p.addEventListener("pointerleave",()=>{l.sobre===p&&(l.sobre=null)}),t||Sd(p,()=>(_s(p,{scale:.96},{type:"spring",stiffness:700,damping:30}),()=>_s(p,{scale:1},{type:"spring",stiffness:420,damping:18})));n.querySelectorAll(".viva__btn").forEach(p=>{t||(Tg(p,()=>(_s(p,{scale:1.045},{type:"spring",stiffness:420,damping:18}),()=>_s(p,{scale:1},{type:"spring",stiffness:420,damping:22}))),Sd(p,()=>(_s(p,{scale:.96},{type:"spring",stiffness:700,damping:30}),()=>_s(p,{scale:1},{type:"spring",stiffness:420,damping:18}))))});let h=p=>p.target.closest?.("a, button"),d=null,g=p=>{let m=n.getBoundingClientRect();return[Et((p.clientX-m.left)/m.width)*2-1,1-Et((p.clientY-m.top)/m.height)*2]},x=(p,m=1)=>{let[v,S]=g(p);if(e.esc){let M=e.esc.P;M.dentro||(M.nuevo=!0),M.x=v,M.y=S,M.dentro=m}};if(!t){n.addEventListener("pointermove",m=>{(m.pointerType==="mouse"||d)&&x(m,h(m)?0:1),l.toco=performance.now()},{passive:!0}),n.addEventListener("pointerdown",m=>{h(m)||m.pointerType==="mouse"&&m.button||(d={t:performance.now(),x:m.clientX,y:m.clientY},x(m),e.con(v=>v.presiona(!0)))});let p=(m,v)=>{if(!d)return;let S=performance.now()-d.t<260&&Math.hypot(m.clientX-d.x,m.clientY-d.y)<14;d=null,v||x(m),e.con(M=>{M.presiona(!1,v),S&&!v&&M.toque()}),m.pointerType!=="mouse"&&e.esc&&setTimeout(()=>{d||(e.esc.P.dentro=0)},60)};addEventListener("pointerup",m=>p(m,!1)),addEventListener("pointercancel",m=>p(m,!0)),n.addEventListener("pointerleave",()=>{e.esc&&!d&&(e.esc.P.dentro=0)}),n.addEventListener("contextmenu",m=>{d&&!h(m)&&m.preventDefault()})}return{est:l,poner:u,mandar:f,limite(){let p=n.getBoundingClientRect(),m=s.getBoundingClientRect();e.con(v=>v.limite?.(1-2*(m.bottom-p.top+10)/p.height))},lista(){l.listo=!0,l.resta=e.raiz.dataset.opcion==="b"?6.5:6},reloj(p,m){if(!l.listo||i||l.sobre||d||(l.resta-=m,l.resta>0))return;l.manda=0,l.i=(l.i+1)%Rg.length;let v=Rg[l.i];l.resta=jP[v],u(v),v===null&&e.con(S=>S.descanso?.())}}}var vs=new URLSearchParams(location.search),$P=matchMedia("(max-width: 860px), (pointer: coarse)").matches,cS=matchMedia("(prefers-reduced-motion: reduce)").matches&&!vs.has("fijo"),Pg=()=>new Promise(n=>window.requestIdleCallback?requestIdleCallback(()=>n(),{timeout:400}):setTimeout(n,60)),KP=n=>n.raiz.classList.add("viva--fija"),Ig=n=>(n.lienzo.clientWidth||innerWidth)<(n.lienzo.clientHeight||innerHeight)*1.01,Dg=null,go=[],uS=$_();async function hS(n){if(n.estado)return;n.estado="armando";let e=n.lienzo;try{let t=document.querySelector('link[rel="stylesheet"][href*="viva.css"]');t&&!t.sheet&&await new Promise(c=>{t.addEventListener("load",c),t.addEventListener("error",c),setTimeout(c,4e3)}),n.alto=Ig(n);let i=n.raiz.dataset.base||"",r=n.raiz.dataset.opcion==="b";Dg||(Dg=H_(i));let[s,o]=await Promise.all([Dg,r?dv(i,n.alto):null]);if(await Pg(),n.U=Z_(),n.U.uAtlas=s.atlas,n.U.uMascara=s.mascara,n.lienzo!==e)return;let a={lienzo:e,chico:$P,alto:n.alto,sombraAMano:vs.get("sombra")==="mano",nivel:+(vs.get("nivel")||0),esferas:o},l=performance.now();if(n.esc=ei(n.U,()=>r?xv(a):Tv(a)),n.tArmar=Math.round(performance.now()-l),n.ro=new ResizeObserver(()=>{if(!n.esc||n.lienzo!==e)return;Ig(n)!==n.alto&&(clearTimeout(n.gira),n.gira=setTimeout(()=>n.esc&&Ig(n)!==n.alto&&JP(n),260));let c=n.esc.M;(n.lienzo.clientWidth!==c.W||n.lienzo.clientHeight!==c.H)&&(ei(n.U,()=>c.medir()),n.ui?.limite(),n.fijo&&ei(n.U,()=>n.esc.cuadro(0,n.t)))}),n.ro.observe(e),ei(n.U,()=>{n.esc.cuadro(.016,.5),n.esc.M.esperar()}),!vs.has("nivel")&&!vs.has("fijo")&&ei(n.U,()=>{for(let c=0;c<5;c++){let u=performance.now();for(let h=0;h<2;h++)n.esc.cuadro(.016,.52+h*.016);if(n.esc.M.esperar(),(performance.now()-u)/2<13||!n.esc.M.bajar())break}}),n.t=0,n.estado="lista",n.ui?.lista(),n.ui?.limite(),document.fonts?.ready.then(()=>n.ui?.limite()),n.raiz.classList.add("viva--lista"),cS){ei(n.U,()=>n.esc.quieta?.()),n.fijo=!0;return}vs.has("fijo")&&(n.fijo=!0,KP(n)),ei(n.U,()=>n.esc.nacer()),n.esc.preparar?.(async()=>(await Pg(),await Pg(),null),c=>ei(n.U,c))}catch(t){console.error(t),window.__error=String(t.stack||t),n.estado="falla",n.raiz.classList.add("viva--sin3d")}}function JP(n){let e=n.esc.M.r,t=n.lienzo.cloneNode(!1);n.ui?.poner(null),n.ro.disconnect(),n.raiz.classList.remove("viva--lista"),n.esc=null,n.estado=null,n.fijo=!1,n.ant=0,n.media=14,n.cuenta=-40,n.lienzo.replaceWith(t),n.lienzo=t,fS(n),e.dispose(),e.forceContextLoss(),n.visto&&hS(n)}function fS(n){let e=n.lienzo;e.addEventListener("webglcontextlost",t=>{e===n.lienzo&&(t.preventDefault(),n.raiz.classList.remove("viva--lista"))}),e.addEventListener("webglcontextrestored",()=>e===n.lienzo&&n.raiz.classList.add("viva--lista"))}for(let n of document.querySelectorAll(".viva")){let e={raiz:n,lienzo:n.querySelector(".viva__lienzo"),visto:0,estado:null,t:0,ant:0,media:14,cuenta:-40};if(go.push(e),e.con=t=>e.esc?ei(e.U,()=>t(e.esc)):null,e.ui=lS(n,e,{poco:cS,fijo:vs.has("fijo")}),!uS){n.classList.add("viva--sin3d");continue}new IntersectionObserver(t=>{for(let i of t)e.visto=i.isIntersecting?i.intersectionRatio*i.boundingClientRect.height+.01:0;e.visto&&hS(e)},{threshold:[0,.1,.25,.5,.75,1],rootMargin:"60px"}).observe(n),fS(e)}function dS(n){requestAnimationFrame(dS);let e=null;for(let r of go)r.estado==="lista"&&!r.fijo&&r.visto&&(!e||r.visto>e.visto)&&(e=r);for(let r of go)r!==e&&(r.ant=0);if(!e)return;let t=e.ant?n-e.ant:16;e.ant=n;let i=Math.min(.05,t/1e3);e.t+=i,e.ui?.reloj(e.t,i),ei(e.U,()=>e.esc.cuadro(i,e.t)),t<120&&++e.cuenta>0&&!vs.has("nivel")&&(e.media+=(t-e.media)*.05,e.cuenta>50&&e.media>21.5?(e.cuenta=-30,e.media=15,ei(e.U,()=>e.esc.M.bajar()),e.bajas=(e.bajas||0)+1):e.bajas&&e.cuenta>420&&e.media<17.4&&(e.subidas||0)<2&&(e.subidas=(e.subidas||0)+1,e.bajas--,e.cuenta=-30,ei(e.U,()=>e.esc.M.subir())))}uS&&requestAnimationFrame(dS);window.__viva={secciones:go,U:We,VIVA:Bt,fijar(n,e=0){let t=go[n];t.fijo=!0,t.raiz.classList.add("viva--fija"),e&&window.__viva.avanzar(n,e)},avanzar(n,e,t=1/60){let i=go[n];ei(i.U,()=>{let r=Math.round(e/t),s=i.esc.M,o=s.pintar;for(let a=0;a<r;a++)s.pintar=a===r-1?o:()=>{},i.t+=t,i.esc.cuadro(t,i.t);s.pintar=o})},info:n=>{let e=go[n],t=e.esc.M;return{estado:e.estado,armar:e.tArmar,nivel:t.nivel,dpr:t.dpr,W:t.W,H:t.H,tri:t.r.info.render.triangles,llamadas:t.r.info.render.calls,ms:+e.media.toFixed(1),sombra:t.porEquipo?"equipo":"mano"}}};
