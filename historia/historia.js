/* Portada IMAX. Usa three.js (MIT), GSAP (gsap.com/standard-license) y Motion (MIT). Se genera con tools/build-historia.mjs */
var Hv=0,r0=1,Wv=2;var s0=0,Ro=1,Xv=2,Ka=3,Gr=0,si=1,tr=2,Po=0,$a=1,o0=2,a0=3,l0=4,If=5;var Io=100,qv=101,Yv=102,jv=103,Zv=104,Oc=200,Fc=201,Kv=202,$v=203,c0=204,u0=205,Jv=206,Qv=207,ey=208,ty=209,ny=210,iy=211,ry=212,sy=213,oy=214,Wh=0,Xh=1,qh=2,Ba=3,Yh=4,jh=5,Zh=6,Kh=7,h0=0,ay=1,ly=2,Hr=0,f0=1,d0=2,p0=3,m0=4,g0=5,_0=6,x0=7;var v0=300,ds=301,Ws=302,Uc=303,Bc=304,$h=1e3,Qi=1001,Jh=1002,kt=1003,Df=1004;var y0=1005;var nn=1006,cy=1007;var ps=1008;var Wn=1009,S0=1010,M0=1011,Ja=1012,Lf=1013,Li=1014,oi=1015,Ni=1016,Nf=1017,Of=1018,Do=1020,b0=35902,w0=35899,T0=1021,A0=1022,ai=1023,Br=1026,Wr=1027,Ff=1028,Uf=1029,Xs=1030,Bf=1031;var zf=1033,zc=33776,kc=33777,Vc=33778,Gc=33779,kf=35840,Vf=35841,Gf=35842,Hf=35843,Wf=36196,Xf=37492,qf=37496,Yf=37488,jf=37489,Hc=37490,Zf=37491,Kf=37808,$f=37809,Jf=37810,Qf=37811,ed=37812,td=37813,nd=37814,id=37815,rd=37816,sd=37817,od=37818,ad=37819,ld=37820,cd=37821,ud=36492,hd=36494,fd=36495,dd=36283,pd=36284,Wc=36285,md=36286;var uc=2300,Qh=2301,Gh=2302,jm=2303,Zm=2400,Km=2401,$m=2402;var uy=3200;var E0=0,hy=1,xr="",ni="srgb",hc="srgb-linear",fc="linear",At="srgb";var Hh=7680;var fy=519,dy=512,py=513,my=514,Xc=515,gy=516,_y=517,C0=518,R0=519,xy=35044;var P0="300 es",er=2e3,za=2001;function DT(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var LT={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(LT.Float16Array=Float16Array);function NT(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function dc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vy(){let n=dc("canvas");return n.style.display="block",n}var lv={},ka=null;function I0(...n){let e="THREE."+n.shift();ka?ka("log",e,...n):console.log(e,...n)}function yy(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function et(...n){n=yy(n);let e="THREE."+n.shift();if(ka)ka("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Qe(...n){n=yy(n);let e="THREE."+n.shift();if(ka)ka("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ur(...n){let e=n.join(" ");e in lv||(lv[e]=!0,et(...n))}function Sy(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var My={[Wh]:Wh,[qh]:Zh,[Yh]:Yh,[Ba]:jh,[Xh]:Xh,[Zh]:qh,[Kh]:Kh,[jh]:Ba},zr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sm=Math.PI/180,ef=180/Math.PI;function Qa(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]).toLowerCase()}function gt(n,e,t){return Math.max(e,Math.min(t,n))}function OT(n,e){return(n%e+e)%e}function Mm(n,e,t){return(1-t)*n+t*e}function gd(n){return Math.pow(2,Math.floor(Math.log2(n)))}function D0(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function FT(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=D0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function UT(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=D0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var B0=class B0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};B0.prototype.isVector2=!0;var Oe=B0,kr=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],h=s[o+0],d=s[o+1],p=s[o+2],_=s[o+3];if(f!==_||l!==h||c!==d||u!==p){let m=l*h+c*d+u*p+f*_;m<0&&(h=-h,d=-d,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),y=Math.sin(v);g=Math.sin(g*v)/y,a=Math.sin(a*v)/y,l=l*g+h*a,c=c*g+d*a,u=u*g+p*a,f=f*g+_*a}else{l=l*g+h*a,c=c*g+d*a,u=u*g+p*a,f=f*g+_*a;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],h=s[o+1],d=s[o+2],p=s[o+3];return e[t]=a*p+u*f+l*d-c*h,e[t+1]=l*p+u*h+c*f-a*d,e[t+2]=c*p+u*d+a*h-l*f,e[t+3]=u*p-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),h=l(i/2),d=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z0=class z0{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cv.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cv.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return bm.copy(this).projectOnVector(e),this.sub(bm)}reflect(e){return this.sub(bm.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};z0.prototype.isVector3=!0;var j=z0,bm=new j,cv=new kr,k0=class k0{constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],p=i[8],_=r[0],m=r[3],g=r[6],v=r[1],y=r[4],S=r[7],b=r[2],w=r[5],x=r[8];return s[0]=o*_+a*v+l*b,s[3]=o*m+a*y+l*w,s[6]=o*g+a*S+l*x,s[1]=c*_+u*v+f*b,s[4]=c*m+u*y+f*w,s[7]=c*g+u*S+f*x,s[2]=h*_+d*v+p*b,s[5]=h*m+d*y+p*w,s[8]=h*g+d*S+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*s,d=c*s-o*l,p=t*f+i*h+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=f*_,e[1]=(r*c-u*i)*_,e[2]=(a*i-r*o)*_,e[3]=h*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=d*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ur("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wm.makeScale(e,t)),this}rotate(e){return Ur("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wm.makeRotation(-e)),this}translate(e,t){return Ur("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wm.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};k0.prototype.isMatrix3=!0;var rt=k0,wm=new rt,uv=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hv=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function BT(){let n={enabled:!0,workingColorSpace:hc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===At&&(r.r=us(r.r),r.g=us(r.g),r.b=us(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(r.r=Ua(r.r),r.g=Ua(r.g),r.b=Ua(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===xr?fc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[hc]:{primaries:e,whitePoint:i,transfer:fc,toXYZ:uv,fromXYZ:hv,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:e,whitePoint:i,transfer:At,toXYZ:uv,fromXYZ:hv,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),n}var xt=BT();function us(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ua(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ba,tf=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ba===void 0&&(ba=dc("canvas")),ba.width=e.width,ba.height=e.height;let r=ba.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ba}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=dc("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=us(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(us(t[i]/255)*255):t[i]=us(t[i]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zT=0,Va=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zT++}),this.uuid=Qa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Tm(r[o].image)):s.push(Tm(r[o]))}else s=Tm(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Tm(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?tf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var kT=0,Am=new j,ri=class n extends zr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Qi,r=Qi,s=nn,o=ps,a=ai,l=Wn,c=n.DEFAULT_ANISOTROPY,u=xr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kT++}),this.uuid=Qa(),this.name="",this.source=new Va(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Am).x}get height(){return this.source.getSize(Am).y}get depth(){return this.source.getSize(Am).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==v0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $h:e.x=e.x-Math.floor(e.x);break;case Qi:e.x=e.x<0?0:1;break;case Jh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $h:e.y=e.y-Math.floor(e.y);break;case Qi:e.y=e.y<0?0:1;break;case Jh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ri.DEFAULT_IMAGE=null;ri.DEFAULT_MAPPING=v0;ri.DEFAULT_ANISOTROPY=1;var V0=class V0{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=gt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,S=(d+1)/2,b=(g+1)/2,w=(u+h)/4,x=(f+_)/4,M=(p+m)/4;return y>S&&y>b?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=w/i,s=x/i):S>b?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=w/r,s=M/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=x/s,r=M/s),this.set(i,r,s,t),this}let v=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-_)/v,this.z=(h-u)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};V0.prototype.isVector4=!0;var nt=V0,nf=class extends zr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new ri({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Va(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends nf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},pc=class extends ri{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var rf=class extends ri{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Pf=class Pf{constructor(e,t,i,r,s,o,a,l,c,u,f,h,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,f,h,d,p,_,m)}set(e,t,i,r,s,o,a,l,c,u,f,h,d,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pf().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/wa.setFromMatrixColumn(e,0).length(),s=1/wa.setFromMatrixColumn(e,1).length(),o=1/wa.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=o*u,d=o*f,p=a*u,_=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=h-_*c,t[9]=-a*l,t[2]=_-h*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,p=c*u,_=c*f;t[0]=h+_*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=_+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,p=c*u,_=c*f;t[0]=h-_*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,p=a*u,_=a*f;t[0]=l*u,t[4]=p*c-d,t[8]=h*c+_,t[1]=l*f,t[5]=_*c+h,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=_-h*f,t[8]=p*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-_*f}else if(e.order==="XZY"){let h=o*l,d=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+_,t[5]=o*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*u,t[10]=_*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(VT,e,GT)}lookAt(e,t,i){let r=this.elements;return Ri.subVectors(e,t),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),Ns.crossVectors(i,Ri),Ns.lengthSq()===0&&(Math.abs(i.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),Ns.crossVectors(i,Ri)),Ns.normalize(),ph.crossVectors(Ri,Ns),r[0]=Ns.x,r[4]=ph.x,r[8]=Ri.x,r[1]=Ns.y,r[5]=ph.y,r[9]=Ri.y,r[2]=Ns.z,r[6]=ph.z,r[10]=Ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],p=i[2],_=i[6],m=i[10],g=i[14],v=i[3],y=i[7],S=i[11],b=i[15],w=r[0],x=r[4],M=r[8],E=r[12],A=r[1],I=r[5],L=r[9],D=r[13],F=r[2],G=r[6],W=r[10],B=r[14],V=r[3],N=r[7],P=r[11],re=r[15];return s[0]=o*w+a*A+l*F+c*V,s[4]=o*x+a*I+l*G+c*N,s[8]=o*M+a*L+l*W+c*P,s[12]=o*E+a*D+l*B+c*re,s[1]=u*w+f*A+h*F+d*V,s[5]=u*x+f*I+h*G+d*N,s[9]=u*M+f*L+h*W+d*P,s[13]=u*E+f*D+h*B+d*re,s[2]=p*w+_*A+m*F+g*V,s[6]=p*x+_*I+m*G+g*N,s[10]=p*M+_*L+m*W+g*P,s[14]=p*E+_*D+m*B+g*re,s[3]=v*w+y*A+S*F+b*V,s[7]=v*x+y*I+S*G+b*N,s[11]=v*M+y*L+S*W+b*P,s[15]=v*E+y*D+S*B+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],_=e[7],m=e[11],g=e[15],v=l*d-c*h,y=a*d-c*f,S=a*h-l*f,b=o*d-c*u,w=o*h-l*u,x=o*f-a*u;return t*(_*v-m*y+g*S)-i*(p*v-m*b+g*w)+r*(p*y-_*b+g*x)-s*(p*S-_*w+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],_=e[13],m=e[14],g=e[15],v=t*a-i*o,y=t*l-r*o,S=t*c-s*o,b=i*l-r*a,w=i*c-s*a,x=r*c-s*l,M=u*_-f*p,E=u*m-h*p,A=u*g-d*p,I=f*m-h*_,L=f*g-d*_,D=h*g-d*m,F=v*D-y*L+S*I+b*A-w*E+x*M;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/F;return e[0]=(a*D-l*L+c*I)*G,e[1]=(r*L-i*D-s*I)*G,e[2]=(_*x-m*w+g*b)*G,e[3]=(h*w-f*x-d*b)*G,e[4]=(l*A-o*D-c*E)*G,e[5]=(t*D-r*A+s*E)*G,e[6]=(m*S-p*x-g*y)*G,e[7]=(u*x-h*S+d*y)*G,e[8]=(o*L-a*A+c*M)*G,e[9]=(i*A-t*L-s*M)*G,e[10]=(p*w-_*S+g*v)*G,e[11]=(f*S-u*w-d*v)*G,e[12]=(a*E-o*I-l*M)*G,e[13]=(t*I-i*E+r*M)*G,e[14]=(_*y-p*b-m*v)*G,e[15]=(u*b-f*y+h*v)*G,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,h=s*c,d=s*u,p=s*f,_=o*u,m=o*f,g=a*f,v=l*c,y=l*u,S=l*f,b=i.x,w=i.y,x=i.z;return r[0]=(1-(_+g))*b,r[1]=(d+S)*b,r[2]=(p-y)*b,r[3]=0,r[4]=(d-S)*w,r[5]=(1-(h+g))*w,r[6]=(m+v)*w,r[7]=0,r[8]=(p+y)*x,r[9]=(m-v)*x,r[10]=(1-(h+_))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=wa.set(r[0],r[1],r[2]).length(),a=wa.set(r[4],r[5],r[6]).length(),l=wa.set(r[8],r[9],r[10]).length();s<0&&(o=-o),hr.copy(this);let c=1/o,u=1/a,f=1/l;return hr.elements[0]*=c,hr.elements[1]*=c,hr.elements[2]*=c,hr.elements[4]*=u,hr.elements[5]*=u,hr.elements[6]*=u,hr.elements[8]*=f,hr.elements[9]*=f,hr.elements[10]*=f,t.setFromRotationMatrix(hr),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=er,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(i-r),h=(t+e)/(t-e),d=(i+r)/(i-r),p,_;if(l)p=s/(o-s),_=o*s/(o-s);else if(a===er)p=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===za)p=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=er,l=!1){let c=this.elements,u=2/(t-e),f=2/(i-r),h=-(t+e)/(t-e),d=-(i+r)/(i-r),p,_;if(l)p=1/(o-s),_=o/(o-s);else if(a===er)p=-2/(o-s),_=-(o+s)/(o-s);else if(a===za)p=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Pf.prototype.isMatrix4=!0;var Et=Pf,wa=new j,hr=new Et,VT=new j(0,0,0),GT=new j(1,1,1),Ns=new j,ph=new j,Ri=new j,fv=new Et,dv=new kr,Bs=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-gt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return fv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fv,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dv.setFromEuler(this),this.setFromQuaternion(dv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bs.DEFAULT_ORDER="XYZ";var mc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},HT=0,pv=new j,Ta=new kr,ss=new Et,mh=new j,tc=new j,WT=new j,XT=new kr,mv=new j(1,0,0),gv=new j(0,1,0),_v=new j(0,0,1),xv={type:"added"},qT={type:"removed"},Aa={type:"childadded",child:null},Em={type:"childremoved",child:null},Cm=!0,Rm=!0,In=class n extends zr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:HT++}),this.uuid=Qa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new j,t=new Bs,i=new kr,r=new j(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Et},normalMatrix:{value:new rt}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=Cm,this.matrixWorldAutoUpdate=Rm,this.matrixWorldNeedsUpdate=!1,this.layers=new mc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ta.setFromAxisAngle(e,t),this.quaternion.multiply(Ta),this}rotateOnWorldAxis(e,t){return Ta.setFromAxisAngle(e,t),this.quaternion.premultiply(Ta),this}rotateX(e){return this.rotateOnAxis(mv,e)}rotateY(e){return this.rotateOnAxis(gv,e)}rotateZ(e){return this.rotateOnAxis(_v,e)}translateOnAxis(e,t){return pv.copy(e).applyQuaternion(this.quaternion),this.position.add(pv.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mv,e)}translateY(e){return this.translateOnAxis(gv,e)}translateZ(e){return this.translateOnAxis(_v,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?mh.copy(e):mh.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),tc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(tc,mh,this.up):ss.lookAt(mh,tc,this.up),this.quaternion.setFromRotationMatrix(ss),r&&(ss.extractRotation(r.matrixWorld),Ta.setFromRotationMatrix(ss),this.quaternion.premultiply(Ta.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xv),Aa.child=e,this.dispatchEvent(Aa),Aa.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qT),Em.child=e,this.dispatchEvent(Em),Em.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xv),Aa.child=e,this.dispatchEvent(Aa),Aa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tc,e,WT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tc,XT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ur('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cm}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ur('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cm=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ur('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rm}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ur('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rm=e}};In.DEFAULT_UP=new j(0,1,0);var En=class extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}},YT={type:"move"},Ga=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(YT)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new En;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},by={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fr={h:0,s:0,l:0},yo={h:0,s:0,l:0};function Pm(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var vt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=xt.workingColorSpace){return this.r=e,this.g=t,this.b=i,xt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=xt.workingColorSpace){if(e=OT(e,1),t=gt(t,0,1),i=gt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Pm(o,s,e+1/3),this.g=Pm(o,s,e),this.b=Pm(o,s,e-1/3)}return xt.colorSpaceToWorking(this,r),this}setStyle(e,t=ni){function i(s){s!==void 0&&parseFloat(s)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ni){let i=by[e.toLowerCase()];return i!==void 0?this.setHex(i,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}copyLinearToSRGB(e){return this.r=Ua(e.r),this.g=Ua(e.g),this.b=Ua(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ni){return xt.workingToColorSpace(Vn.copy(this),e),Math.round(gt(Vn.r*255,0,255))*65536+Math.round(gt(Vn.g*255,0,255))*256+Math.round(gt(Vn.b*255,0,255))}getHexString(e=ni){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(Vn.copy(this),t);let i=Vn.r,r=Vn.g,s=Vn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(Vn.copy(this),t),e.r=Vn.r,e.g=Vn.g,e.b=Vn.b,e}getStyle(e=ni){xt.workingToColorSpace(Vn.copy(this),e);let t=Vn.r,i=Vn.g,r=Vn.b;return e!==ni?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(fr),this.setHSL(fr.h+e,fr.s+t,fr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(fr),e.getHSL(yo),fr.s===0&&(fr.h=yo.h),yo.s===0&&(yo.h=fr.h);let i=Mm(fr.h,yo.h,t),r=Mm(fr.s,yo.s,t),s=Mm(fr.l,yo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new vt;vt.NAMES=by;var Ha=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bs,this.environmentIntensity=1,this.environmentRotation=new Bs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},dr=new j,os=new j,Im=new j,as=new j,Ea=new j,Ca=new j,vv=new j,Dm=new j,Lm=new j,Nm=new j,Om=new nt,Fm=new nt,Um=new nt,gc=class n{constructor(e=new j,t=new j,i=new j){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),dr.subVectors(e,t),r.cross(dr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){dr.subVectors(r,t),os.subVectors(i,t),Im.subVectors(e,t);let o=dr.dot(dr),a=dr.dot(os),l=dr.dot(Im),c=os.dot(os),u=os.dot(Im),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,p=(o*u-a*l)*h;return s.set(1-d-p,p,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,as)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,as.x),l.addScaledVector(o,as.y),l.addScaledVector(a,as.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Om.setScalar(0),Fm.setScalar(0),Um.setScalar(0),Om.fromBufferAttribute(e,t),Fm.fromBufferAttribute(e,i),Um.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Om,s.x),o.addScaledVector(Fm,s.y),o.addScaledVector(Um,s.z),o}static isFrontFacing(e,t,i,r){return dr.subVectors(i,t),os.subVectors(e,t),dr.cross(os).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dr.subVectors(this.c,this.b),os.subVectors(this.a,this.b),dr.cross(os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Ea.subVectors(r,i),Ca.subVectors(s,i),Dm.subVectors(e,i);let l=Ea.dot(Dm),c=Ca.dot(Dm);if(l<=0&&c<=0)return t.copy(i);Lm.subVectors(e,r);let u=Ea.dot(Lm),f=Ca.dot(Lm);if(u>=0&&f<=u)return t.copy(r);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(Ea,o);Nm.subVectors(e,s);let d=Ea.dot(Nm),p=Ca.dot(Nm);if(p>=0&&d<=p)return t.copy(s);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(Ca,a);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return vv.subVectors(s,r),a=(f-u)/(f-u+(d-p)),t.copy(r).addScaledVector(vv,a);let g=1/(m+_+h);return o=_*g,a=h*g,t.copy(i).addScaledVector(Ea,o).addScaledVector(Ca,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vr=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=pr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pr):pr.fromBufferAttribute(s,o),pr.applyMatrix4(e.matrixWorld),this.expandByPoint(pr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gh.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),gh.copy(i.boundingBox)),gh.applyMatrix4(e.matrixWorld),this.union(gh)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,pr),pr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(nc),_h.subVectors(this.max,nc),Ra.subVectors(e.a,nc),Pa.subVectors(e.b,nc),Ia.subVectors(e.c,nc),!Bm(jT,Ra,Pa,Ia,_h)))return!1;Os.subVectors(Pa,Ra),Fs.subVectors(Ia,Pa),So.subVectors(Ra,Ia);let t=[0,-Os.z,Os.y,0,-Fs.z,Fs.y,0,-So.z,So.y,Os.z,0,-Os.x,Fs.z,0,-Fs.x,So.z,0,-So.x,-Os.y,Os.x,0,-Fs.y,Fs.x,0,-So.y,So.x,0];return Bm(t,Ra,Pa,Ia,_h)?(xh.crossVectors(Os,Fs),t=[xh.x,xh.y,xh.z],Bm(t,Ra,Pa,Ia,_h)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ls),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ls=[new j,new j,new j,new j,new j,new j,new j,new j],pr=new j,gh=new Vr,Ra=new j,Pa=new j,Ia=new j,Os=new j,Fs=new j,So=new j,nc=new j,_h=new j,xh=new j,Mo=new j,jT=[1,0,0,0,1,0,0,0,1];function Bm(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Mo.fromArray(n,s);let a=r.x*Math.abs(Mo.x)+r.y*Math.abs(Mo.y)+r.z*Math.abs(Mo.z),l=e.dot(Mo),c=t.dot(Mo),u=i.dot(Mo);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var mn=new j,vh=new Oe,ZT=0,jt=class extends zr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ZT++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=xy,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=e!==void 0?D0(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)vh.fromBufferAttribute(this,t),vh.applyMatrix3(e),this.setXY(t,vh.x,vh.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):FT(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):UT(e,this.array)}};var _c=class extends jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var xc=class extends jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ii=class extends jt{constructor(e,t,i){super(new Float32Array(e),t,i)}},KT=new Vr,ic=new j,zm=new j,zs=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):KT.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ic.subVectors(e,this.center);let t=ic.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ic,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zm.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ic.copy(e.center).add(zm)),this.expandByPoint(ic.copy(e.center).sub(zm))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$T=0,Ji=new Et,km=new In,Da=new j,Pi=new Vr,rc=new Vr,Or=new j,yh=new j,Sh=new j,xi=class n extends zr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$T++}),this.uuid=Qa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(DT(e)?xc:_c)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new rt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ji.makeRotationFromQuaternion(e),this.applyMatrix4(Ji),this}rotateX(e){return Ji.makeRotationX(e),this.applyMatrix4(Ji),this}rotateY(e){return Ji.makeRotationY(e),this.applyMatrix4(Ji),this}rotateZ(e){return Ji.makeRotationZ(e),this.applyMatrix4(Ji),this}translate(e,t,i){return Ji.makeTranslation(e,t,i),this.applyMatrix4(Ji),this}scale(e,t,i){return Ji.makeScale(e,t,i),this.applyMatrix4(Ji),this}lookAt(e){return km.lookAt(e),km.updateMatrix(),this.applyMatrix4(km.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Da).negate(),this.translate(Da.x,Da.y,Da.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ii(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Pi.setFromBufferAttribute(s),this.morphTargetsRelative?(yh.addVectors(this.boundingBox.min,Pi.min),Sh.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(yh),this.boundingBox.expandByPoint(Sh)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let i=this.boundingSphere.center;if(Pi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];rc.setFromBufferAttribute(a),this.morphTargetsRelative?(yh.addVectors(Pi.min,rc.min),Sh.addVectors(Pi.max,rc.max),Pi.expandByPoint(yh),Pi.expandByPoint(Sh)):(Pi.expandByPoint(rc.min),Pi.expandByPoint(rc.max))}Pi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Or.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Or));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Or.fromBufferAttribute(a,c),l&&(Da.fromBufferAttribute(e,c),Or.add(Da)),r=Math.max(r,i.distanceToSquared(Or))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new jt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let E=0;E<i.count;E++)a[E]=new j,l[E]=new j;let u=new j,f=new j,h=new j,d=new Oe,p=new Oe,_=new Oe,m=new j,g=new j;function v(E,A,I){c[E]=c[A]=c[I]=1,u.fromBufferAttribute(i,E),f.fromBufferAttribute(i,A),h.fromBufferAttribute(i,I),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,A),_.fromBufferAttribute(s,I),f.sub(u),h.sub(u),p.sub(d),_.sub(d);let L=1/(p.x*_.y-_.x*p.y);isFinite(L)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(L),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(L),a[E].add(m),a[A].add(m),a[I].add(m),l[E].add(g),l[A].add(g),l[I].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let E=0,A=y.length;E<A;++E){let I=y[E],L=I.start,D=I.count;for(let F=L,G=Math.min(e.count,L+D);F<G;F+=3)v(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let S=new j,b=new j,w=new j,x=new j;function M(E){w.fromBufferAttribute(r,E),x.copy(w);let A=a[E];S.copy(A),S.sub(w.multiplyScalar(w.dot(A))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),b.crossVectors(x,A);let L=b.dot(l[E])<0?-1:1;o.setXYZW(E,S.x,S.y,S.z,L)}for(let E=0,A=i.count;E<A;++E)c[E]&&M(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let r=new j,s=new j,o=new j,a=new j,l=new j,c=new j,u=new j,f=new j;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Or.fromBufferAttribute(e,t),Or.normalize(),e.setXYZ(t,Or.x,Or.y,Or.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let g=0;g<u;g++)h[p++]=c[d++]}return new jt(h,u,f)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vm=new j,JT=new j,QT=new rt,mr=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Vm.subVectors(i,t).cross(JT.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Vm),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||QT.getNormalMatrix(e),r=this.coplanarPoint(Vm).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},eA=0,To=class extends zr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eA++}),this.uuid=Qa(),this.name="",this.type="Material",this.blending=$a,this.side=Gr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=c0,this.blendDst=u0,this.blendEquation=Io,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=Ba,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fy,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hh,this.stencilZFail=Hh,this.stencilZPass=Hh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new vt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new mr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Oe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var cs=new j,Gm=new j,Mh=new j,bh=new j,sf=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cs.copy(this.origin).addScaledVector(this.direction,t),cs.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Gm.copy(e).add(t).multiplyScalar(.5),Mh.copy(t).sub(e).normalize(),bh.copy(this.origin).sub(Gm);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Mh),a=bh.dot(this.direction),l=-bh.dot(Mh),c=bh.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*l-a,h=o*a-l,p=s*u,f>=0)if(h>=-p)if(h<=p){let _=1/u;f*=_,h*=_,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+h*(h+2*l)+c);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Gm).addScaledVector(Mh,h),d}intersectSphere(e,t){if(e.radius<0)return null;cs.subVectors(e.center,this.origin);let i=cs.dot(this.direction),r=cs.dot(cs)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,cs)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,g=i.x-o.x,v=i.y-o.y,y=i.z-o.z,S=Math.abs(l),b=Math.abs(c),w=Math.abs(u),x,M,E,A,I,L,D,F,G,W,B,V;if(S>=b&&S>=w?(E=l,L=f,G=p,V=g,l>=0?(x=c,M=u,A=h,I=d,D=_,F=m,W=v,B=y):(x=u,M=c,A=d,I=h,D=m,F=_,W=y,B=v)):b>=w?(E=c,L=h,G=_,V=v,c>=0?(x=u,M=l,A=d,I=f,D=m,F=p,W=y,B=g):(x=l,M=u,A=f,I=d,D=p,F=m,W=g,B=y)):(E=u,L=d,G=m,V=y,u>=0?(x=l,M=c,A=f,I=h,D=p,F=_,W=g,B=v):(x=c,M=l,A=h,I=f,D=_,F=p,W=v,B=g)),E===0)return null;let N=x/E,P=M/E,re=1/E,ge=A-N*L,Te=I-P*L,Z=D-N*G,ae=F-P*G,J=W-N*V,ne=B-P*V,te=J*ae-ne*Z,le=ge*ne-Te*J,Ge=Z*Te-ae*ge;if(r){if(te<0||le<0||Ge<0)return null}else if((te<0||le<0||Ge<0)&&(te>0||le>0||Ge>0))return null;let he=te+le+Ge;if(he===0)return null;let Le=re*(te*L+le*G+Ge*V);return(he>0?Le<0:Le>0)?null:this.at(Le/he,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},of=class extends To{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bs,this.combine=h0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yv=new Et,bo=new sf,wh=new zs,Sv=new j,Th=new j,Ah=new j,Eh=new j,Mv=new j,bv=new j,wv=new j,Ch=new Oe,Rh=new Oe,Ph=new Oe,Hm=new nt,Ih=new nt,Tv=new j,Dh=new j,Rt=class extends In{constructor(e=new xi,t=new of){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],a=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(o&&l){Ih.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(Hm.fromBufferAttribute(o[c],t),a?Ih.addScaledVector(Hm,f):Ih.addScaledVector(Hm.sub(i),f))}i.add(Ih)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wh.copy(i.boundingSphere),wh.applyMatrix4(s),bo.copy(e.ray).recast(e.near),!(wh.containsPoint(bo.origin)===!1&&(bo.intersectSphere(wh,Sv)===null||bo.origin.distanceToSquared(Sv)>(e.far-e.near)**2))&&(yv.copy(s).invert(),bo.copy(e.ray).applyMatrix4(yv),!(i.boundingBox!==null&&bo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,bo)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let S=v,b=y;S<b;S+=3){let w=a.getX(S),x=a.getX(S+1),M=a.getX(S+2);r=Lh(this,g,e,i,c,u,f,w,x,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let v=a.getX(m),y=a.getX(m+1),S=a.getX(m+2);r=Lh(this,o,e,i,c,u,f,v,y,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=v,b=y;S<b;S+=3){let w=S,x=S+1,M=S+2;r=Lh(this,g,e,i,c,u,f,w,x,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let v=m,y=m+1,S=m+2;r=Lh(this,o,e,i,c,u,f,v,y,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function tA(n,e,t,i,r,s,o,a){let l;if(e.side===si?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Gr,a),l===null)return null;Dh.copy(a),Dh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Dh);return c<t.near||c>t.far?null:{distance:c,point:Dh.clone(),object:n}}function Lh(n,e,t,i,r,s,o,a,l,c){n.getVertexAttribute("position",a,Th),n.getVertexAttribute("position",l,Ah),n.getVertexAttribute("position",c,Eh);let u=tA(n,e,t,i,Th,Ah,Eh,Tv);if(u){let f=new j;gc.getBarycoord(Tv,Th,Ah,Eh,f),r&&(n.getVertexAttribute("uv",a,Ch),n.getVertexAttribute("uv",l,Rh),n.getVertexAttribute("uv",c,Ph),u.uv=new Oe().addScaledVector(Ch,f.x).addScaledVector(Rh,f.y).addScaledVector(Ph,f.z)),s&&(n.getVertexAttribute("uv1",a,Ch),n.getVertexAttribute("uv1",l,Rh),n.getVertexAttribute("uv1",c,Ph),u.uv1=new Oe().addScaledVector(Ch,f.x).addScaledVector(Rh,f.y).addScaledVector(Ph,f.z)),o&&(n.getVertexAttribute("normal",a,Mv),n.getVertexAttribute("normal",l,bv),n.getVertexAttribute("normal",c,wv),u.normal=new j().addScaledVector(Mv,f.x).addScaledVector(bv,f.y).addScaledVector(wv,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new j,materialIndex:0};gc.getNormal(Th,Ah,Eh,h.normal),u.face=h,u.barycoord=f}return u}var gr=class extends ri{constructor(e=null,t=1,i=1,r,s,o,a,l,c=kt,u=kt,f,h){super(null,o,a,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class extends jt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},La=new Et,Av=new Et,Nh=[],Ev=new Vr,nA=new Et,sc=new Rt,oc=new zs,Ao=class extends Rt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,nA)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,La),Ev.copy(e.boundingBox).applyMatrix4(La),this.boundingBox.union(Ev)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,La),oc.copy(e.boundingSphere).applyMatrix4(La),this.boundingSphere.union(oc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(sc.geometry=this.geometry,sc.material=this.material,sc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oc.copy(this.boundingSphere),oc.applyMatrix4(i),e.ray.intersectsSphere(oc)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,La),Av.multiplyMatrices(i,La),sc.matrixWorld=Av,sc.raycast(e,Nh);for(let o=0,a=Nh.length;o<a;o++){let l=Nh[o];l.instanceId=s,l.object=this,t.push(l)}Nh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Hn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new gr(new Float32Array(r*this.count),r,this.count,Ff,oi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},wo=new zs,iA=new Oe(.5,.5),Oh=new j,ks=class{constructor(e=new mr,t=new mr,i=new mr,r=new mr,s=new mr,o=new mr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=er,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],d=s[7],p=s[8],_=s[9],m=s[10],g=s[11],v=s[12],y=s[13],S=s[14],b=s[15];if(r[0].setComponents(c-o,d-u,g-p,b-v).normalize(),r[1].setComponents(c+o,d+u,g+p,b+v).normalize(),r[2].setComponents(c+a,d+f,g+_,b+y).normalize(),r[3].setComponents(c-a,d-f,g-_,b-y).normalize(),i)r[4].setComponents(l,h,m,S).normalize(),r[5].setComponents(c-l,d-h,g-m,b-S).normalize();else if(r[4].setComponents(c-l,d-h,g-m,b-S).normalize(),t===er)r[5].setComponents(c+l,d+h,g+m,b+S).normalize();else if(t===za)r[5].setComponents(l,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wo)}intersectsSprite(e){wo.center.set(0,0,0);let t=iA.distanceTo(e.center);return wo.radius=.7071067811865476+t,wo.applyMatrix4(e.matrixWorld),this.intersectsSphere(wo)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Oh.x=r.normal.x>0?e.max.x:e.min.x,Oh.y=r.normal.y>0?e.max.y:e.min.y,Oh.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Oh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cv=new Et,af=class n{constructor(){this.coordinateSystem=er,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Cv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new ks),i[r].setFromProjectionMatrix(Cv,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ks),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var vc=class extends ri{constructor(e=[],t=ds,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wa=class extends ri{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _r=class extends ri{constructor(e,t,i=Li,r,s,o,a=kt,l=kt,c,u=Br,f=1){if(u!==Br&&u!==Wr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Va(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},yc=class extends _r{constructor(e,t=Li,i=ds,r,s,o=kt,a=kt,l,c=Br){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sc=class extends ri{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xa=class n extends xi{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,i,t,e,o,s,0),p("z","y","x",1,-1,i,t,-e,o,s,1),p("x","z","y",1,1,e,i,t,r,o,2),p("x","z","y",1,-1,e,i,-t,r,o,3),p("x","y","z",1,-1,e,t,i,r,s,4),p("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ii(c,3)),this.setAttribute("normal",new ii(u,3)),this.setAttribute("uv",new ii(f,2));function p(_,m,g,v,y,S,b,w,x,M,E){let A=S/x,I=b/M,L=S/2,D=b/2,F=w/2,G=x+1,W=M+1,B=0,V=0,N=new j;for(let P=0;P<W;P++){let re=P*I-D;for(let ge=0;ge<G;ge++){let Te=ge*A-L;N[_]=Te*v,N[m]=re*y,N[g]=F,c.push(N.x,N.y,N.z),N[_]=0,N[m]=0,N[g]=w>0?1:-1,u.push(N.x,N.y,N.z),f.push(ge/x),f.push(1-P/M),B+=1}}for(let P=0;P<M;P++)for(let re=0;re<x;re++){let ge=h+re+G*P,Te=h+re+G*(P+1),Z=h+(re+1)+G*(P+1),ae=h+(re+1)+G*P;l.push(ge,Te,ae),l.push(Te,Z,ae),V+=6}a.addGroup(d,V,E),d+=V,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let u=i[r],h=i[r+1]-u,d=(o-u)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Oe:new j);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new j,r=[],s=[],o=[],a=new j,l=new Et;for(let d=0;d<=e;d++){let p=d/e;r[d]=this.getTangentAt(p,new j)}s[0]=new j,o[0]=new j;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(gt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(gt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],d*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},qa=class extends Ii{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Oe){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},lf=class extends qa{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function L0(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,r(o,a,h,d)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var Rv=new j,Pv=new j,Wm=new L0,Xm=new L0,qm=new L0,cf=class extends Ii{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new j){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Pv.subVectors(r[0],r[1]).add(r[0]),c=Pv);let f=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Rv.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Rv),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Wm.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,_,m),Xm.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,_,m),qm.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(Wm.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Xm.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),qm.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(Wm.calc(l),Xm.calc(l),qm.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new j().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Iv(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function rA(n,e){let t=1-n;return t*t*e}function sA(n,e){return 2*(1-n)*n*e}function oA(n,e){return n*n*e}function lc(n,e,t,i){return rA(n,e)+sA(n,t)+oA(n,i)}function aA(n,e){let t=1-n;return t*t*t*e}function lA(n,e){let t=1-n;return 3*t*t*n*e}function cA(n,e){return 3*(1-n)*n*n*e}function uA(n,e){return n*n*n*e}function cc(n,e,t,i,r){return aA(n,e)+lA(n,t)+cA(n,i)+uA(n,r)}var Mc=class extends Ii{constructor(e=new Oe,t=new Oe,i=new Oe,r=new Oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Oe){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(cc(e,r.x,s.x,o.x,a.x),cc(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uf=class extends Ii{constructor(e=new j,t=new j,i=new j,r=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new j){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(cc(e,r.x,s.x,o.x,a.x),cc(e,r.y,s.y,o.y,a.y),cc(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bc=class extends Ii{constructor(e=new Oe,t=new Oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Oe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hf=class extends Ii{constructor(e=new j,t=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new j){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wc=class extends Ii{constructor(e=new Oe,t=new Oe,i=new Oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Oe){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(lc(e,r.x,s.x,o.x),lc(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ff=class extends Ii{constructor(e=new j,t=new j,i=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new j){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(lc(e,r.x,s.x,o.x),lc(e,r.y,s.y,o.y),lc(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tc=class extends Ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Oe){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(Iv(a,l.x,c.x,u.x,f.x),Iv(a,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Oe().fromArray(r))}return this}},Dv=Object.freeze({__proto__:null,ArcCurve:lf,CatmullRomCurve3:cf,CubicBezierCurve:Mc,CubicBezierCurve3:uf,EllipseCurve:qa,LineCurve:bc,LineCurve3:hf,QuadraticBezierCurve:wc,QuadraticBezierCurve3:ff,SplineCurve:Tc}),df=class extends Ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dv[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Dv[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Eo=class extends df{constructor(e){super(),this.type="Path",this.currentPoint=new Oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new bc(this.currentPoint.clone(),new Oe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new wc(this.currentPoint.clone(),new Oe(e,t),new Oe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new Mc(this.currentPoint.clone(),new Oe(e,t),new Oe(i,r),new Oe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Tc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){let c=new qa(e,t,i,r,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ya=class extends Eo{constructor(e){super(e),this.uuid=Qa(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Eo().fromJSON(r))}return this}};function hA(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=wy(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=gA(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let u=a,f=l;for(let h=t;h<r;h+=t){let d=n[h],p=n[h+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>f&&(f=p)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return Ac(s,o,t,a,l,c,0),o}function wy(n,e,t,i,r){let s;if(r===EA(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Lv(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Lv(o/i|0,n[o],n[o+1],s);return s&&ja(s,s.next)&&(Cc(s),s=s.next),s}function Co(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ja(t,t.next)||Yt(t.prev,t,t.next)===0)){if(Cc(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ac(n,e,t,i,r,s,o){if(!n)return;!o&&s&&SA(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?dA(n,i,r,s):fA(n)){e.push(l.i,n.i,c.i),Cc(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=pA(Co(n),e),Ac(n,e,t,i,r,s,2)):o===2&&mA(n,e,t,i,r,s):Ac(Co(n),e,t,i,r,s,1);break}}}function fA(n){let e=n.prev,t=n,i=n.next;if(Yt(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),f=Math.min(a,l,c),h=Math.max(r,s,o),d=Math.max(a,l,c),p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&ac(r,a,s,l,o,c,p.x,p.y)&&Yt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function dA(n,e,t,i){let r=n.prev,s=n,o=n.next;if(Yt(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,f=s.y,h=o.y,d=Math.min(a,l,c),p=Math.min(u,f,h),_=Math.max(a,l,c),m=Math.max(u,f,h),g=Jm(d,p,e,t,i),v=Jm(_,m,e,t,i),y=n.prevZ,S=n.nextZ;for(;y&&y.z>=g&&S&&S.z<=v;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=m&&y!==r&&y!==o&&ac(a,u,l,f,c,h,y.x,y.y)&&Yt(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=d&&S.x<=_&&S.y>=p&&S.y<=m&&S!==r&&S!==o&&ac(a,u,l,f,c,h,S.x,S.y)&&Yt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=g;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=m&&y!==r&&y!==o&&ac(a,u,l,f,c,h,y.x,y.y)&&Yt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=v;){if(S.x>=d&&S.x<=_&&S.y>=p&&S.y<=m&&S!==r&&S!==o&&ac(a,u,l,f,c,h,S.x,S.y)&&Yt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function pA(n,e){let t=n;do{let i=t.prev,r=t.next.next;!ja(i,r)&&Ay(i,t,t.next,r)&&Ec(i,r)&&Ec(r,i)&&(e.push(i.i,t.i,r.i),Cc(t),Cc(t.next),t=n=r),t=t.next}while(t!==n);return Co(t)}function mA(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&wA(o,a)){let l=Ey(o,a);o=Co(o,o.next),l=Co(l,l.next),Ac(o,e,t,i,r,s,0),Ac(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function gA(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=wy(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(bA(c))}r.sort(_A);for(let s=0;s<r.length;s++)t=xA(r[s],t);return t}function _A(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function xA(n,e){let t=vA(n,e);if(!t)return e;let i=Ey(t,n);return Co(i,i.next),Co(t,t.next)}function vA(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(ja(n,t))return t;do{if(ja(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Ty(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let f=Math.abs(r-t.y)/(i-t.x);Ec(t,n)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&yA(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function yA(n,e){return Yt(n.prev,n,e.prev)<0&&Yt(e.next,n,n.next)<0}function SA(n,e,t,i){let r=n;do r.z===0&&(r.z=Jm(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,MA(r)}function MA(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Jm(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function bA(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ty(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function ac(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Ty(n,e,t,i,r,s,o,a)}function wA(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!TA(n,e)&&(Ec(n,e)&&Ec(e,n)&&AA(n,e)&&(Yt(n.prev,n,e.prev)||Yt(n,e.prev,e))||ja(n,e)&&Yt(n.prev,n,n.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ja(n,e){return n.x===e.x&&n.y===e.y}function Ay(n,e,t,i){let r=Uh(Yt(n,e,t)),s=Uh(Yt(n,e,i)),o=Uh(Yt(t,i,n)),a=Uh(Yt(t,i,e));return!!(r!==s&&o!==a||r===0&&Fh(n,t,e)||s===0&&Fh(n,i,e)||o===0&&Fh(t,n,i)||a===0&&Fh(t,e,i))}function Fh(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Uh(n){return n>0?1:n<0?-1:0}function TA(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ay(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ec(n,e){return Yt(n.prev,n,n.next)<0?Yt(n,e,n.next)>=0&&Yt(n,n.prev,e)>=0:Yt(n,e,n.prev)<0||Yt(n,n.next,e)<0}function AA(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Ey(n,e){let t=Qm(n.i,n.x,n.y),i=Qm(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Lv(n,e,t,i){let r=Qm(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Cc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Qm(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function EA(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var e0=class{static triangulate(e,t,i=2){return hA(e,t,i)}},hs=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Nv(e),Ov(i,e);let o=e.length;t.forEach(Nv);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Ov(i,t[l]);let a=e0.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Nv(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ov(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var fs=class n extends xi{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,h=t/l,d=[],p=[],_=[],m=[];for(let g=0;g<u;g++){let v=g*h-o;for(let y=0;y<c;y++){let S=y*f-s;p.push(S,-v,0),_.push(0,0,1),m.push(y/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let y=v+c*g,S=v+c*(g+1),b=v+1+c*(g+1),w=v+1+c*g;d.push(y,S,w),d.push(S,b,w)}this.setIndex(d),this.setAttribute("position",new ii(p,3)),this.setAttribute("normal",new ii(_,3)),this.setAttribute("uv",new ii(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Rc=class n extends xi{constructor(e=new Ya([new Oe(0,.5),new Oe(-.5,-.5),new Oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ii(r,3)),this.setAttribute("normal",new ii(s,3)),this.setAttribute("uv",new ii(o,2));function c(u){let f=r.length/3,h=u.extractPoints(t),d=h.shape,p=h.holes;hs.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];hs.isClockWise(v)===!0&&(p[m]=v.reverse())}let _=hs.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];d=d.concat(v)}for(let m=0,g=d.length;m<g;m++){let v=d[m];r.push(v.x,v.y,0),s.push(0,0,1),o.push(v.x,v.y)}for(let m=0,g=_.length;m<g;m++){let v=_[m],y=v[0]+f,S=v[1]+f,b=v[2]+f;i.push(y,S,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return CA(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];i.push(o)}return new n(i,e.curveSegments)}};function CA(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}function Lo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Fv(r))r.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Fv(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Xn(n){let e={};for(let t=0;t<n.length;t++){let i=Lo(n[t]);for(let r in i)e[r]=i[r]}return e}function Fv(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function RA(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function N0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var _d={clone:Lo,merge:Xn},PA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,IA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wt=class extends To{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=PA,this.fragmentShader=IA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Lo(e.uniforms),this.uniformsGroups=RA(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new vt().setHex(r.value);break;case"v2":this.uniforms[i].value=new Oe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new j().fromArray(r.value);break;case"v4":this.uniforms[i].value=new nt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new rt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Et().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pf=class extends Wt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var mf=class extends To{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gf=class extends To{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Na(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Bh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Vs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_f=class extends Vs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zm,endingEnd:Zm}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Km:s=e,a=2*t-i;break;case $m:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Km:o=e,l=2*i-t;break;case $m:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-t)/(r-t),_=p*p,m=_*p,g=-h*m+2*h*_-h*p,v=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*p+1,y=(-1-d)*m+(1.5+d)*_+.5*p,S=d*m-d*_;for(let b=0;b!==a;++b)s[b]=g*o[u+b]+v*o[c+b]+y*o[l+b]+S*o[f+b];return s}},xf=class extends Vs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),f=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*f+o[l+h]*u;return s}},vf=class extends Vs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yf=class extends Vs{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(i-t)/(r-t),_=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*_+o[l+m]*p;return s}let h=a*2,d=e-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=d*h+p*2,v=f[g],y=f[g+1],S=e*h+p*2,b=u[S],w=u[S+1],x=LA(i,t,v,b,r);s[p]=Cy(x,_,y,w,m)}return s}};function Cy(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function DA(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function LA(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=Cy(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let l=DA(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var Di=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Na(t,this.TimeBufferType),this.values=Na(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Na(e.times,Array),values:Na(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Bh(e.settings)&&(i.settings={inTangents:Na(e.settings.inTangents,Array),outTangents:Na(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new vf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _f(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case uc:t=this.InterpolantFactoryMethodDiscrete;break;case Qh:t=this.InterpolantFactoryMethodLinear;break;case Gh:t=this.InterpolantFactoryMethodSmooth;break;case jm:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return et("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uc;case this.InterpolantFactoryMethodLinear:return Qh;case this.InterpolantFactoryMethodSmooth:return Gh;case this.InterpolantFactoryMethodBezier:return jm}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Bh(this.settings)&&(Uv(this.settings.inTangents,e),Uv(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Bh(this.settings)&&(Bv(this.settings.inTangents,e),Bv(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Qe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&NT(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Gh,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*i,h=f-i,d=f+i;for(let p=0;p!==i;++p){let _=t[f+p];if(_!==t[h+p]||_!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,h=o*i;for(let d=0;d!==i;++d)t[h+d]=t[f+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Bh(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Uv(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Bv(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Di.prototype.ValueTypeName="";Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=Qh;var Gs=class extends Di{constructor(e,t,i){super(e,t,i)}};Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=uc;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Sf=class extends Di{constructor(e,t,i,r){super(e,t,i,r)}};Sf.prototype.ValueTypeName="color";var Mf=class extends Di{constructor(e,t,i,r){super(e,t,i,r)}};Mf.prototype.ValueTypeName="number";var bf=class extends Vs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)kr.slerpFlat(s,0,o,c-a,o,c,l);return s}},Pc=class extends Di{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new bf(this.times,this.values,this.getValueSize(),e)}};Pc.prototype.ValueTypeName="quaternion";Pc.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends Di{constructor(e,t,i){super(e,t,i)}};Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=uc;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var wf=class extends Di{constructor(e,t,i,r){super(e,t,i,r)}};wf.prototype.ValueTypeName="vector";var Tf=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ry=new Tf,Af=class{constructor(e){this.manager=e!==void 0?e:Ry,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Af.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ef=class extends In{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Ym=new Et,zv=new j,kv=new j,Cf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;zv.setFromMatrixPosition(e.matrixWorld),t.position.copy(zv),kv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Ym.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ym,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===za||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Ym)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},zh=new j,kh=new kr,Fr=new j,Ic=class extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=er,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(zh,kh,Fr),Fr.x===1&&Fr.y===1&&Fr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zh,kh,Fr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(zh,kh,Fr),Fr.x===1&&Fr.y===1&&Fr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zh,kh,Fr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Us=new j,Vv=new Oe,Gv=new Oe,Gn=class extends Ic{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ef*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sm*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ef*2*Math.atan(Math.tan(Sm*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Us.x,Us.y).multiplyScalar(-e/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Us.x,Us.y).multiplyScalar(-e/Us.z)}getViewSize(e,t){return this.getViewBounds(e,Vv,Gv),t.subVectors(Gv,Vv)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sm*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Dc=class extends Ic{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},t0=class extends Cf{constructor(){super(new Dc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Lc=class extends Ef{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new t0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Nc=class extends xi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Oa=-90,Fa=1,Za=class extends In{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Gn(Oa,Fa,e,t);r.layers=this.layers,this.add(r);let s=new Gn(Oa,Fa,e,t);s.layers=this.layers,this.add(s);let o=new Gn(Oa,Fa,e,t);o.layers=this.layers,this.add(o);let a=new Gn(Oa,Fa,e,t);a.layers=this.layers,this.add(a);let l=new Gn(Oa,Fa,e,t);l.layers=this.layers,this.add(l);let c=new Gn(Oa,Fa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===er)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===za)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Rf=class extends Gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var O0="\\[\\]\\.:\\/",NA=new RegExp("["+O0+"]","g"),F0="[^"+O0+"]",OA="[^"+O0.replace("\\.","")+"]",FA=/((?:WC+[\/:])*)/.source.replace("WC",F0),UA=/(WCOD+)?/.source.replace("WCOD",OA),BA=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",F0),zA=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",F0),kA=new RegExp("^"+FA+UA+BA+zA+"$"),VA=["material","materials","bones","map"],Vh=["__proto__","constructor","prototype"],n0=class{constructor(e,t,i){let r=i||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},zt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(NA,"")}static parseTrackName(e){let t=kA.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);VA.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vh.includes(i)||Vh.includes(t.objectIndex)||Vh.includes(r)||Vh.includes(s)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=n0;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wN=new Float32Array(1);var G0=class G0{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};G0.prototype.isMatrix2=!0;var i0=G0;function U0(n,e,t,i){let r=GA(i);switch(t){case T0:return n*e;case Ff:return n*e/r.components*r.byteLength;case Uf:return n*e/r.components*r.byteLength;case Xs:return n*e*2/r.components*r.byteLength;case Bf:return n*e*2/r.components*r.byteLength;case A0:return n*e*3/r.components*r.byteLength;case ai:return n*e*4/r.components*r.byteLength;case zf:return n*e*4/r.components*r.byteLength;case zc:case kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vc:case Gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vf:case Hf:return Math.max(n,16)*Math.max(e,8)/4;case kf:case Gf:return Math.max(n,8)*Math.max(e,8)/2;case Wf:case Xf:case Yf:case jf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qf:case Hc:case Zf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $f:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Jf:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Qf:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ed:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case td:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case nd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case id:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case rd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case sd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case od:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ad:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ld:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case cd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ud:case hd:case fd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case dd:case pd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Wc:case md:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function GA(n){switch(n){case Wn:case S0:return{byteLength:1,components:1};case Ja:case M0:case Ni:return{byteLength:2,components:1};case Nf:case Of:return{byteLength:2,components:4};case Li:case Lf:case oi:return{byteLength:4,components:1};case b0:case w0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function $y(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function WA(n){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let f=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,f);else{h.sort(r);let d=0;for(let p=1;p<h.length;p++){let _=h[d],m=h[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,_=h.length;p<_;p++){let m=h[p];n.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:s,remove:o,update:a}}var XA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qA=`#ifdef USE_ALPHAHASH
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
#endif`,YA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ZA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,KA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$A=`#ifdef USE_AOMAP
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
#endif`,JA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,QA=`#ifdef USE_BATCHING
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
#endif`,eE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,iE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rE=`#ifdef USE_IRIDESCENCE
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
#endif`,sE=`#ifdef USE_BUMPMAP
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
#endif`,oE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,aE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pE=`#define PI 3.141592653589793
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
} // validated`,mE=`vec3 transformedNormal = objectNormal;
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
#endif`,gE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_E=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yE="gl_FragColor = linearToOutputTexel( gl_FragColor );",SE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ME=`#ifdef USE_ENVMAP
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
#endif`,bE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wE=`#ifdef USE_ENVMAP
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
#endif`,TE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,AE=`#ifdef USE_ENVMAP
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
#endif`,EE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,CE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,RE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,PE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,IE=`#ifdef USE_GRADIENTMAP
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
}`,DE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,LE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,NE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,OE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,FE=`#ifdef USE_ANISOTROPY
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
#endif`,UE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,BE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,VE=`PhysicalMaterial material;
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
#endif`,GE=`uniform sampler2D dfgLUT;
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
}`,HE=`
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
#endif`,WE=`#if defined( RE_IndirectDiffuse )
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
#endif`,XE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,YE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ZE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,KE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$E=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,JE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,QE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e2=`#if defined( USE_POINTS_UV )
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
#endif`,t2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r2=`#if defined( USE_MORPHCOLORS )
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
#endif`,s2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o2=`#ifdef USE_MORPHTARGETS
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
#endif`,a2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,c2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,d2=`#ifdef USE_NORMALMAP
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
#endif`,p2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R2=`float getShadowMask() {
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
}`,P2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I2=`#ifdef USE_SKINNING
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
#endif`,D2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L2=`#ifdef USE_SKINNING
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
#endif`,N2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,B2=`#ifdef USE_TRANSMISSION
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
#endif`,z2=`#ifdef USE_TRANSMISSION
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
#endif`,k2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,W2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X2=`uniform sampler2D t2D;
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
}`,q2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y2=`uniform float backgroundBlurriness;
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
}`,j2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K2=`#include <common>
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
}`,$2=`#if DEPTH_PACKING == 3200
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
}`,J2=`#define DISTANCE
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
}`,Q2=`#define DISTANCE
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
}`,eC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tC=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nC=`uniform float scale;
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
}`,iC=`uniform vec3 diffuse;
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
}`,rC=`#include <common>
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
}`,sC=`uniform vec3 diffuse;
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
}`,oC=`#define LAMBERT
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
}`,aC=`#define LAMBERT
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
}`,lC=`#define MATCAP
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
}`,cC=`#define MATCAP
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
}`,uC=`#define NORMAL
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
}`,hC=`#define NORMAL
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
}`,fC=`#define PHONG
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
}`,dC=`#define PHONG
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
}`,pC=`#define STANDARD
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
}`,mC=`#define STANDARD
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
}`,gC=`#define TOON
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
}`,_C=`#define TOON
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
}`,xC=`uniform float size;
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
}`,vC=`uniform vec3 diffuse;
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
}`,yC=`#include <common>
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
}`,SC=`uniform vec3 color;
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
}`,MC=`uniform float rotation;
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
}`,bC=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:XA,alphahash_pars_fragment:qA,alphamap_fragment:YA,alphamap_pars_fragment:jA,alphatest_fragment:ZA,alphatest_pars_fragment:KA,aomap_fragment:$A,aomap_pars_fragment:JA,batching_pars_vertex:QA,batching_vertex:eE,begin_vertex:tE,beginnormal_vertex:nE,bsdfs:iE,iridescence_fragment:rE,bumpmap_pars_fragment:sE,clipping_planes_fragment:oE,clipping_planes_pars_fragment:aE,clipping_planes_pars_vertex:lE,clipping_planes_vertex:cE,color_fragment:uE,color_pars_fragment:hE,color_pars_vertex:fE,color_vertex:dE,common:pE,defaultnormal_vertex:mE,displacementmap_pars_vertex:gE,displacementmap_vertex:_E,emissivemap_fragment:xE,emissivemap_pars_fragment:vE,colorspace_fragment:yE,colorspace_pars_fragment:SE,envmap_fragment:ME,envmap_common_pars_fragment:bE,envmap_pars_fragment:wE,envmap_pars_vertex:TE,envmap_physical_pars_fragment:FE,envmap_vertex:AE,fog_vertex:EE,fog_pars_vertex:CE,fog_fragment:RE,fog_pars_fragment:PE,gradientmap_pars_fragment:IE,lightmap_pars_fragment:DE,lights_lambert_fragment:LE,lights_lambert_pars_fragment:NE,lights_pars_begin:OE,lights_toon_fragment:UE,lights_toon_pars_fragment:BE,lights_phong_fragment:zE,lights_phong_pars_fragment:kE,lights_physical_fragment:VE,lights_physical_pars_fragment:GE,lights_fragment_begin:HE,lights_fragment_maps:WE,lights_fragment_end:XE,lightprobes_pars_fragment:qE,logdepthbuf_fragment:YE,logdepthbuf_pars_fragment:jE,logdepthbuf_pars_vertex:ZE,logdepthbuf_vertex:KE,map_fragment:$E,map_pars_fragment:JE,map_particle_fragment:QE,map_particle_pars_fragment:e2,metalnessmap_fragment:t2,metalnessmap_pars_fragment:n2,morphinstance_vertex:i2,morphcolor_vertex:r2,morphnormal_vertex:s2,morphtarget_pars_vertex:o2,morphtarget_vertex:a2,normal_fragment_begin:l2,normal_fragment_maps:c2,normal_pars_fragment:u2,normal_pars_vertex:h2,normal_vertex:f2,normalmap_pars_fragment:d2,clearcoat_normal_fragment_begin:p2,clearcoat_normal_fragment_maps:m2,clearcoat_pars_fragment:g2,iridescence_pars_fragment:_2,opaque_fragment:x2,packing:v2,premultiplied_alpha_fragment:y2,project_vertex:S2,dithering_fragment:M2,dithering_pars_fragment:b2,roughnessmap_fragment:w2,roughnessmap_pars_fragment:T2,shadowmap_pars_fragment:A2,shadowmap_pars_vertex:E2,shadowmap_vertex:C2,shadowmask_pars_fragment:R2,skinbase_vertex:P2,skinning_pars_vertex:I2,skinning_vertex:D2,skinnormal_vertex:L2,specularmap_fragment:N2,specularmap_pars_fragment:O2,tonemapping_fragment:F2,tonemapping_pars_fragment:U2,transmission_fragment:B2,transmission_pars_fragment:z2,uv_pars_fragment:k2,uv_pars_vertex:V2,uv_vertex:G2,worldpos_vertex:H2,background_vert:W2,background_frag:X2,backgroundCube_vert:q2,backgroundCube_frag:Y2,cube_vert:j2,cube_frag:Z2,depth_vert:K2,depth_frag:$2,distance_vert:J2,distance_frag:Q2,equirect_vert:eC,equirect_frag:tC,linedashed_vert:nC,linedashed_frag:iC,meshbasic_vert:rC,meshbasic_frag:sC,meshlambert_vert:oC,meshlambert_frag:aC,meshmatcap_vert:lC,meshmatcap_frag:cC,meshnormal_vert:uC,meshnormal_frag:hC,meshphong_vert:fC,meshphong_frag:dC,meshphysical_vert:pC,meshphysical_frag:mC,meshtoon_vert:gC,meshtoon_frag:_C,points_vert:xC,points_frag:vC,shadow_vert:yC,shadow_frag:SC,sprite_vert:MC,sprite_frag:bC},jc=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new vc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Xa(5,5,5),s=new Wt({name:"CubemapFromEquirect",uniforms:Lo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:si,blending:Po});s.uniforms.tEquirect.value=t;let o=new Rt(r,s),a=t.minFilter;return t.minFilter===ps&&(t.minFilter=nn),new Za(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},yd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Za(1,10,null),this._boxMesh=new Rt(new Xa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ds||e.mapping===Ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=Iy(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Py(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Iy(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Py(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Sd(n,e,t){return new jc(n,{minFilter:ps,generateMipmaps:e,type:Ni,colorSpace:hc,depthBuffer:t})}function tl(n,e,t){return new Wt({name:n,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:si,blending:Po,depthTest:!1,depthWrite:!1})}function Py(n){return tl(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Iy(n){return tl(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wC=256,Dy=256,TC=512,X0=class{constructor(e){this._cubeMapGenerator=new yd(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(gd(6/s),16),wC),a=Math.min(2*o,Dy),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Sd(o,!1,!1),i.texture.minFilter=nn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=AC());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===ds||e.mapping===Ws?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(gd(r),Dy),TC);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Sd(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function AC(){return tl("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Fe={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},qr={basic:{uniforms:Xn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Xn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new vt(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Xn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Xn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Xn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new vt(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Xn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Xn([Fe.points,Fe.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Xn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Xn([Fe.common,Fe.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Xn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Xn([Fe.sprite,Fe.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Xn([Fe.common,Fe.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Xn([Fe.lights,Fe.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};qr.physical={uniforms:Xn([qr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var xd={r:0,b:0,g:0},EC=new Et,Jy=new rt;Jy.set(-1,0,0,0,1,0,0,0,1);function CC(n,e,t,i,r,s){let o=new vt(0),a=r===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function _(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){let x=w.mapping;(x===ds||x===Ws||x===Uc||x===Bc)&&b.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(b):w=e.get(w)}return w}function m(b){let w=b.background,x=d.get(b);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(b,x));let M=b.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==M){let E=w.image;if(!(E&&(w.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;p===null&&(p=new X0(n)),x.renderTarget=p.fromTexture(w,M,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function g(b){let w=!1,x=_(b);x===null?y(o,a):x&&x.isColor&&(y(x,1),w=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(b,w){let x=_(w);x&&x.isCubeTexture?(c===void 0&&(c=new Rt(new Xa(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:Lo(qr.backgroundCube.uniforms),vertexShader:qr.backgroundCube.vertexShader,fragmentShader:qr.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(EC.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jy),c.material.toneMapped=xt.getTransfer(x.colorSpace)!==At,(u!==x||f!==x.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,h=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Rt(new fs(2,2),new Wt({name:"BackgroundMaterial",uniforms:Lo(qr.background.uniforms),vertexShader:qr.background.vertexShader,fragmentShader:qr.background.fragmentShader,side:Gr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=xt.getTransfer(x.colorSpace)!==At,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,h=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function y(b,w){b.getRGB(xd,N0(n)),t.buffers.color.setClear(xd.r,xd.g,xd.b,w,s)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(b,w=1){o.set(b),a=w,y(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,y(o,a)},render:g,addToRenderList:v,dispose:S}}function RC(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,o=!1;function a(I,L,D,F,G){let W=!1,B=f(I,F,D,L);s!==B&&(s=B,c(s.object)),W=d(I,F,D,G),W&&p(I,F,D,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,S(I,L,D,F),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function f(I,L,D,F){let G=F.wireframe===!0,W=i[L.id];W===void 0&&(W={},i[L.id]=W);let B=I.isInstancedMesh===!0?I.id:0,V=W[B];V===void 0&&(V={},W[B]=V);let N=V[D.id];N===void 0&&(N={},V[D.id]=N);let P=N[G];return P===void 0&&(P=h(l()),N[G]=P),P}function h(I){let L=[],D=[],F=[];for(let G=0;G<t;G++)L[G]=0,D[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:F,object:I,attributes:{},index:null}}function d(I,L,D,F){let G=s.attributes,W=L.attributes,B=0,V=D.getAttributes();for(let N in V)if(V[N].location>=0){let re=G[N],ge=W[N];if(ge===void 0&&(N==="instanceMatrix"&&I.instanceMatrix&&(ge=I.instanceMatrix),N==="instanceColor"&&I.instanceColor&&(ge=I.instanceColor)),re===void 0||re.attribute!==ge||ge&&re.data!==ge.data)return!0;B++}return s.attributesNum!==B||s.index!==F}function p(I,L,D,F){let G={},W=L.attributes,B=0,V=D.getAttributes();for(let N in V)if(V[N].location>=0){let re=W[N];re===void 0&&(N==="instanceMatrix"&&I.instanceMatrix&&(re=I.instanceMatrix),N==="instanceColor"&&I.instanceColor&&(re=I.instanceColor));let ge={};ge.attribute=re,re&&re.data&&(ge.data=re.data),G[N]=ge,B++}s.attributes=G,s.attributesNum=B,s.index=F}function _(){let I=s.newAttributes;for(let L=0,D=I.length;L<D;L++)I[L]=0}function m(I){g(I,0)}function g(I,L){let D=s.newAttributes,F=s.enabledAttributes,G=s.attributeDivisors;D[I]=1,F[I]===0&&(n.enableVertexAttribArray(I),F[I]=1),G[I]!==L&&(n.vertexAttribDivisor(I,L),G[I]=L)}function v(){let I=s.newAttributes,L=s.enabledAttributes;for(let D=0,F=L.length;D<F;D++)L[D]!==I[D]&&(n.disableVertexAttribArray(D),L[D]=0)}function y(I,L,D,F,G,W,B){B===!0?n.vertexAttribIPointer(I,L,D,G,W):n.vertexAttribPointer(I,L,D,F,G,W)}function S(I,L,D,F){_();let G=F.attributes,W=D.getAttributes(),B=L.defaultAttributeValues;for(let V in W){let N=W[V];if(N.location>=0){let P=G[V];if(P===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(P=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(P=I.instanceColor)),P!==void 0){let re=P.normalized,ge=P.itemSize,Te=e.get(P);if(Te===void 0)continue;let Z=Te.buffer,ae=Te.type,J=Te.bytesPerElement,ne=ae===n.INT||ae===n.UNSIGNED_INT||P.gpuType===Lf;if(P.isInterleavedBufferAttribute){let te=P.data,le=te.isInterleavedBuffer===!0?te.stride:te.itemSize,Ge=P.offset;if(te.isInstancedInterleavedBuffer||te.isInstancedBufferAttribute){for(let he=0;he<N.locationSize;he++)g(N.location+he,te.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let he=0;he<N.locationSize;he++)m(N.location+he);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let he=0;he<N.locationSize;he++)y(N.location+he,ge/N.locationSize,ae,re,le*J,(Ge+ge/N.locationSize*he)*J,ne)}else{if(P.isInstancedBufferAttribute){for(let te=0;te<N.locationSize;te++)g(N.location+te,P.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let te=0;te<N.locationSize;te++)m(N.location+te);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let te=0;te<N.locationSize;te++)y(N.location+te,ge/N.locationSize,ae,re,ge*J,ge/N.locationSize*te*J,ne)}}else if(B!==void 0){let re=B[V];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(N.location,re);break;case 3:n.vertexAttrib3fv(N.location,re);break;case 4:n.vertexAttrib4fv(N.location,re);break;default:n.vertexAttrib1fv(N.location,re)}}}}v()}function b(){E();for(let I in i){let L=i[I];for(let D in L){let F=L[D];for(let G in F){let W=F[G];for(let B in W)u(W[B].object),delete W[B];delete F[G]}}delete i[I]}}function w(I){if(i[I.id]===void 0)return;let L=i[I.id];for(let D in L){let F=L[D];for(let G in F){let W=F[G];for(let B in W)u(W[B].object),delete W[B];delete F[G]}}delete i[I.id]}function x(I){for(let L in i){let D=i[L];for(let F in D){let G=D[F];if(G[I.id]===void 0)continue;let W=G[I.id];for(let B in W)u(W[B].object),delete W[B];delete G[I.id]}}}function M(I){for(let L in i){let D=i[L],F=I.isInstancedMesh===!0?I.id:0,G=D[F];if(G!==void 0){for(let W in G){let B=G[W];for(let V in B)u(B[V].object),delete B[V];delete G[W]}delete D[F],Object.keys(D).length===0&&delete i[L]}}}function E(){A(),o=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function PC(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function IC(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==ai&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let M=x===Ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Wn&&x!==oi&&!M&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(et("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:S,maxSamples:b,samples:w}}function DC(n){let e=this,t=null,i=0,r=!1,s=!1,o=new mr,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||r;return r=h,i=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!r||p===null||p.length===0||s&&!m)s?u(null):c();else{let v=s?0:i,y=v*4,S=g.clippingState||null;l.value=S,S=u(p,h,y,d);for(let b=0;b!==y;++b)S[b]=t[b];g.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,d,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=d+_*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,S=d;y!==_;++y,S+=4)o.copy(f[y]).applyMatrix4(v,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Ly=256,LC=3,NC=20,Qy=256,e1=16,OC=3,FC=new j,UC=new vt,Md=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yd(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=FC}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(UC));let m=new Za(i,r,u);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ly,gd(e))}_fromTexture(e,t){e.mapping===ds||e.mapping===Ws?this._setSize(e.image.length===0?Ly:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Sd(e,!1,!1),i=Math.log2(e)-LC;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Sd(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=BC(),this._integrationMaterial=zC());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/e1);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-OC)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Qy*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=kC());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function BC(){return tl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function zC(){return tl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:e1}},`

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
	`)}function kC(){return tl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${NC}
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
	`)}function VC(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,d=!1){return h==null?null:d?o(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===Uc||d===Bc)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let _=new jc(p.height);return _.fromEquirectangularTexture(n,h),e.set(h,_),h.addEventListener("dispose",c),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===Uc||d===Bc,_=d===ds||d===Ws;if(p||_){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new Md(n)),m=p?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return p&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new Md(n)),m=p?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,d){return d===Uc?h.mapping=ds:d===Bc&&(h.mapping=Ws),h}function l(h){let d=0,p=6;for(let _=0;_<p;_++)h[_]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function GC(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Ur("WebGLRenderer: "+i+" extension not supported."),r}}}function HC(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(p=>delete r[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete r[p.id],o.unregister(p);let _=s.get(p);_&&(e.remove(_),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return r[_.id]!==void 0||(_.addEventListener("dispose",a),r[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)e.update(_[m],n.ARRAY_BUFFER)}function f(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,y=m.count>=65535?xc:_c,S=new y(Math.ceil(v/3)*6,1),b=S.array;if(_!==null){let x=_.array;g=_.version;for(let M=0,E=0;M<v;M+=3){let A=x[M+0],I=x[M+1],L=x[M+2];b[E++]=A,b[E++]=I,b[E++]=I,b[E++]=L,b[E++]=L,b[E++]=A}}else{g=m.version;for(let x=0,M=0;x<v;x+=3){let E=x+0,A=x+1,I=x+2;b[M++]=E,b[M++]=A,b[M++]=A,b[M++]=I,b[M++]=I,b[M++]=E}}S.version=g;let w=s.get(p);w&&e.remove(w),s.set(p,S)}function h(p){let _=s.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&f(p)}else f(p);return s.get(p)}function d(){for(let p in r){let _=r[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function WC(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,h){n.drawElements(i,h,s,f*o),t.update(h,i,1)}function c(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,s,f*o,d),t.update(h,i,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,d);let _=0;for(let m=0;m<d;m++)_+=h[m];t.update(_,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function XC(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function qC(n,e,t){let i=new WeakMap,r=new nt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==f){let E=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),_===!0&&(y=3);let S=a.attributes.position.count*y,b=1;S>e.maxTextureSize&&(b=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let w=new Float32Array(S*b*4*f),x=new pc(w,S,b,f);x.type=oi,x.needsUpdate=!0;let M=y*4;for(let A=0;A<f;A++){let I=m[A],L=g[A],D=v[A],F=S*b*4*A;for(let G=0;G<I.count;G++){let W=G*M;d===!0&&(r.fromBufferAttribute(I,G),w[F+W+0]=r.x,w[F+W+1]=r.y,w[F+W+2]=r.z,w[F+W+3]=0),p===!0&&(r.fromBufferAttribute(L,G),w[F+W+4]=r.x,w[F+W+5]=r.y,w[F+W+6]=r.z,w[F+W+7]=0),_===!0&&(r.fromBufferAttribute(D,G),w[F+W+8]=r.x,w[F+W+9]=r.y,w[F+W+10]=r.z,w[F+W+11]=D.itemSize===4?r.w:1)}}h={count:f,texture:x,size:new Oe(S,b)},i.set(a,h),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function YC(n,e,t,i,r){let s=new WeakMap;function o(c){let u=r.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var jC={[f0]:"LINEAR_TONE_MAPPING",[d0]:"REINHARD_TONE_MAPPING",[p0]:"CINEON_TONE_MAPPING",[m0]:"ACES_FILMIC_TONE_MAPPING",[_0]:"AGX_TONE_MAPPING",[x0]:"NEUTRAL_TONE_MAPPING",[g0]:"CUSTOM_TONE_MAPPING"};function ZC(n,e,t,i,r,s){let o=new Pn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new xi;u.setAttribute("position",new ii([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ii([0,2,0,0,2,0],2));let f=new pf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Rt(u,f),d=new Dc(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,v=null,y=[],S=!1,b=performance.now();this.setSize=function(w,x){o.setSize(w,x),a!==null&&a.setSize(w,x),l!==null&&l.setSize(w,x);for(let M=0;M<y.length;M++){let E=y[M];E.setSize&&E.setSize(w,x)}},this.setEffects=function(w){y=w,S=y.length>0&&y[0].isRenderPass===!0;let x=o.width,M=o.height;y.length>0&&a===null&&(a=new Pn(x,M,{type:Ni,depthBuffer:!1,stencilBuffer:!1}),l=new Pn(x,M,{type:Ni,depthBuffer:!1,stencilBuffer:!1}));let E=r===!0&&y.some(A=>A.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new _r(x,M),s===!0&&(c.format=Wr,c.type=Do)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let A=0;A<y.length;A++){let I=y[A];I.setSize&&I.setSize(x,M),E&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(w,x){if(m||w.toneMapping===Hr&&y.length===0)return!1;if(v=x,x!==null){let M=x.width,E=x.height;(o.width!==M||o.height!==E)&&this.setSize(M,E)}return S===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=Hr,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=g,m=!0;let x=performance.now(),M=(x-b)/1e3;b=x;let E=o,A=a;for(let I=0;I<y.length;I++){let L=y[I];L.enabled!==!1&&(L.render(w,A,E,M),L.needsSwap!==!1&&(E=A,A=A===a?l:a))}if(p!==w.outputColorSpace||_!==w.toneMapping){p=w.outputColorSpace,_=w.toneMapping,f.defines={},xt.getTransfer(p)===At&&(f.defines.SRGB_TRANSFER="");let I=jC[_];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=E.texture,w.setRenderTarget(v),w.render(h,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var t1=new ri,n1=new _r(1,1),i1=new yc(1),r1=new pc,s1=new rf,o1=new vc,Ny=[],Oy=[],Fy=new Float32Array(16),Uy=new Float32Array(9),By=new Float32Array(4);function nl(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Ny[r];if(s===void 0&&(s=new Float32Array(r),Ny[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function bn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function wd(n,e){let t=Oy[e];t===void 0&&(t=new Int32Array(e),Oy[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function KC(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function $C(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2fv(this.addr,e),bn(t,e)}}function JC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;n.uniform3fv(this.addr,e),bn(t,e)}}function QC(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4fv(this.addr,e),bn(t,e)}}function eR(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),bn(t,e)}else{if(Mn(t,i))return;By.set(i),n.uniformMatrix2fv(this.addr,!1,By),bn(t,i)}}function tR(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),bn(t,e)}else{if(Mn(t,i))return;Uy.set(i),n.uniformMatrix3fv(this.addr,!1,Uy),bn(t,i)}}function nR(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),bn(t,e)}else{if(Mn(t,i))return;Fy.set(i),n.uniformMatrix4fv(this.addr,!1,Fy),bn(t,i)}}function iR(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function rR(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2iv(this.addr,e),bn(t,e)}}function sR(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3iv(this.addr,e),bn(t,e)}}function oR(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4iv(this.addr,e),bn(t,e)}}function aR(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function lR(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2uiv(this.addr,e),bn(t,e)}}function cR(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3uiv(this.addr,e),bn(t,e)}}function uR(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4uiv(this.addr,e),bn(t,e)}}function Td(n){return n.version===0&&(n.compareFunction=R0,n.needsUpdate=!0),n}function hR(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Td(n1):s=t1,t.setTexture2D(e||s,r)}function fR(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||s1,r)}function dR(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Td(i1):s=o1,t.setTextureCube(e||s,r)}function pR(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||r1,r)}function mR(n){switch(n){case 5126:return KC;case 35664:return $C;case 35665:return JC;case 35666:return QC;case 35674:return eR;case 35675:return tR;case 35676:return nR;case 5124:case 35670:return iR;case 35667:case 35671:return rR;case 35668:case 35672:return sR;case 35669:case 35673:return oR;case 5125:return aR;case 36294:return lR;case 36295:return cR;case 36296:return uR;case 35678:case 36198:case 36298:case 36306:case 35682:return hR;case 35679:case 36299:case 36307:return fR;case 35680:case 36300:case 36308:case 36293:return dR;case 36289:case 36303:case 36311:case 36292:return pR}}function gR(n,e){n.uniform1fv(this.addr,e)}function _R(n,e){let t=nl(e,this.size,2);n.uniform2fv(this.addr,t)}function xR(n,e){let t=nl(e,this.size,3);n.uniform3fv(this.addr,t)}function vR(n,e){let t=nl(e,this.size,4);n.uniform4fv(this.addr,t)}function yR(n,e){let t=nl(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function SR(n,e){let t=nl(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function MR(n,e){let t=nl(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function bR(n,e){n.uniform1iv(this.addr,e)}function wR(n,e){n.uniform2iv(this.addr,e)}function TR(n,e){n.uniform3iv(this.addr,e)}function AR(n,e){n.uniform4iv(this.addr,e)}function ER(n,e){n.uniform1uiv(this.addr,e)}function CR(n,e){n.uniform2uiv(this.addr,e)}function RR(n,e){n.uniform3uiv(this.addr,e)}function PR(n,e){n.uniform4uiv(this.addr,e)}function IR(n,e,t){let i=this.cache,r=e.length,s=wd(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),bn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Td(n1):o=t1;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function DR(n,e,t){let i=this.cache,r=e.length,s=wd(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),bn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||s1,s[o])}function LR(n,e,t){let i=this.cache,r=e.length,s=wd(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),bn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Td(i1):o=o1;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function NR(n,e,t){let i=this.cache,r=e.length,s=wd(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),bn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||r1,s[o])}function OR(n){switch(n){case 5126:return gR;case 35664:return _R;case 35665:return xR;case 35666:return vR;case 35674:return yR;case 35675:return SR;case 35676:return MR;case 5124:case 35670:return bR;case 35667:case 35671:return wR;case 35668:case 35672:return TR;case 35669:case 35673:return AR;case 5125:return ER;case 36294:return CR;case 36295:return RR;case 36296:return PR;case 35678:case 36198:case 36298:case 36306:case 35682:return IR;case 35679:case 36299:case 36307:return DR;case 35680:case 36300:case 36308:case 36293:return LR;case 36289:case 36303:case 36311:case 36292:return NR}}var q0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=mR(t.type)}},Y0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=OR(t.type)}},j0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},H0=/(\w+)(\])?(\[|\.)?/g;function zy(n,e){n.seq.push(e),n.map[e.id]=e}function FR(n,e,t){let i=n.name,r=i.length;for(H0.lastIndex=0;;){let s=H0.exec(i),o=H0.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){zy(t,c===void 0?new q0(a,n,e):new Y0(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new j0(a),zy(t,f)),t=f}}}var el=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);FR(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function ky(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var UR=37297,BR=0;function zR(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Vy=new rt;function kR(n){xt._getMatrix(Vy,xt.workingColorSpace,n);let e=`mat3( ${Vy.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(n)){case fc:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Gy(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+zR(n.getShaderSource(e),a)}else return s}function VR(n,e){let t=kR(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var GR={[f0]:"Linear",[d0]:"Reinhard",[p0]:"Cineon",[m0]:"ACESFilmic",[_0]:"AgX",[x0]:"Neutral",[g0]:"Custom"};function HR(n,e){let t=GR[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vd=new j;function WR(){xt.getLuminanceCoefficients(vd);let n=vd.x.toFixed(4),e=vd.y.toFixed(4),t=vd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function XR(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yc).join(`
`)}function qR(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function YR(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Yc(n){return n!==""}function Hy(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wy(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var jR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Z0(n){return n.replace(jR,ZR)}function ZR(n,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Z0(t)}var KR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xy(n){return n.replace(KR,$R)}function $R(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function qy(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var JR={[Ro]:"SHADOWMAP_TYPE_PCF",[Ka]:"SHADOWMAP_TYPE_VSM"};function QR(n){return JR[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var e3={[Ws]:"ENVMAP_MODE_REFRACTION"};function t3(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":e3[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var n3={[h0]:"ENVMAP_BLENDING_MULTIPLY",[ay]:"ENVMAP_BLENDING_MIX",[ly]:"ENVMAP_BLENDING_ADD"};function i3(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":n3[n.combine]||"ENVMAP_BLENDING_NONE"}function r3(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=QR(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=t3(t),f=i3(t),h=XR(t),d=qR(s),p=r.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Yc).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Yc).join(`
`),m.length>0&&(m+=`
`)):(_=[qy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yc).join(`
`),m=[qy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hr?"#define TONE_MAPPING":"",t.toneMapping!==Hr?ot.tonemapping_pars_fragment:"",t.toneMapping!==Hr?HR("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,VR("linearToOutputTexel",t.outputColorSpace),WR(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yc).join(`
`)),o=Z0(o),o=Hy(o,t),o=Wy(o,t),a=Z0(a),a=Hy(a,t),a=Wy(a,t),o=Xy(o),a=Xy(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===P0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===P0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+o,y=g+m+a,S=ky(r,r.VERTEX_SHADER,v),b=ky(r,r.FRAGMENT_SHADER,y);r.attachShader(p,S),r.attachShader(p,b),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function w(A){if(n.debug.checkShaderErrors){let I=r.getProgramInfoLog(p)||"",L=r.getShaderInfoLog(S)||"",D=r.getShaderInfoLog(b)||"",F=I.trim(),G=L.trim(),W=D.trim(),B=!0,V=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,S,b);else{let N=Gy(r,S,"vertex"),P=Gy(r,b,"fragment");Qe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+N+`
`+P)}else F!==""?et("WebGLProgram: Program Info Log:",F):(G===""||W==="")&&(V=!1);V&&(A.diagnostics={runnable:B,programLog:F,vertexShader:{log:G,prefix:_},fragmentShader:{log:W,prefix:m}})}r.deleteShader(S),r.deleteShader(b),x=new el(r,p),M=YR(r,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(p,UR)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=BR++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=b,this}var s3=0,K0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new $0(e),t.set(e,i)),i}},$0=class{constructor(e){this.id=s3++,this.code=e,this.usedTimes=0}};function o3(n){return n===Xs||n===Hc||n===Wc}function a3(n,e,t,i,r,s){let o=new mc,a=new K0,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,M,E,A,I,L){let D=A.fog,F=I.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||G,W),V=h[x.type],N=i.precision;x.precision!==null&&(N=i.getMaxPrecision(x.precision),N!==x.precision&&et("WebGLProgram.getParameters:",x.precision,"not supported, using",N,"instead."));let P=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,re=P!==void 0?P.length:0,ge=0;F.morphAttributes.position!==void 0&&(ge=1),F.morphAttributes.normal!==void 0&&(ge=2),F.morphAttributes.color!==void 0&&(ge=3);let Te,Z,ae,J;if(V){let ue=qr[V];Te=ue.vertexShader,Z=ue.fragmentShader}else{Te=x.vertexShader,Z=x.fragmentShader;let ue=a.getVertexShaderStage(x),Ce=a.getFragmentShaderStage(x);a.update(x,ue,Ce),ae=ue.id,J=Ce.id}let ne=n.getRenderTarget(),te=n.state.buffers.depth.getReversed(),le=I.isInstancedMesh===!0,Ge=I.isBatchedMesh===!0,he=!!x.map,Le=!!x.matcap,Ae=!!B,we=Ae&&B.isPMREMTexture===!0,Ne=!!x.aoMap,_e=!!x.lightMap,Y=!!x.bumpMap&&x.wireframe===!1,Be=!!x.normalMap,st=!!x.displacementMap,$e=!!x.emissiveMap,Re=!!x.metalnessMap,Ye=!!x.roughnessMap,Je=x.anisotropy>0,z=x.clearcoat>0,ke=x.diffuseRoughness>0,Ze=x.dispersion>0,Ve=x.retroreflectivity>0,pe=x.iridescence>0,ct=x.sheen>0,We=x.transmission>0,Se=Je&&!!x.anisotropyMap,R=z&&!!x.clearcoatMap,T=z&&!!x.clearcoatNormalMap,O=z&&!!x.clearcoatRoughnessMap,$=ke&&!!x.diffuseRoughnessMap,X=pe&&!!x.iridescenceMap,oe=pe&&!!x.iridescenceThicknessMap,fe=ct&&!!x.sheenColorMap,q=ct&&!!x.sheenRoughnessMap,Q=!!x.specularMap,ve=!!x.specularColorMap,Pe=!!x.specularIntensityMap,U=We&&!!x.transmissionMap,se=We&&!!x.thicknessMap,xe=!!x.gradientMap,Me=!!x.alphaMap,Ee=x.alphaTest>0,de=!!x.alphaHash,be=!!x.extensions,ce=Hr;x.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(ce=n.toneMapping);let me=we?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,ye={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:Te,fragmentShader:Z,defines:x.defines,customVertexShaderID:ae,customFragmentShaderID:J,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:N,batching:Ge,batchingColor:Ge&&I._colorsTexture!==null,instancing:le,instancingColor:le&&I.instanceColor!==null,instancingMorph:le&&I.morphTexture!==null,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:he,matcap:Le,envMap:Ae,envMapMode:Ae&&B.mapping,envMapPMREM:we,envMapMaxLod:we?me.length-1:null,envMapSize:we?me[0].width:null,aoMap:Ne,lightMap:_e,bumpMap:Y,normalMap:Be,displacementMap:st,emissiveMap:$e,normalMapObjectSpace:Be&&x.normalMapType===hy,normalMapTangentSpace:Be&&x.normalMapType===E0,packedNormalMap:Be&&x.normalMapType===E0&&o3(x.normalMap.format),metalnessMap:Re,roughnessMap:Ye,anisotropy:Je,anisotropyMap:Se,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:O,diffuseRoughness:ke,diffuseRoughnessMap:$,dispersion:Ze,retroreflection:Ve,iridescence:pe,iridescenceMap:X,iridescenceThicknessMap:oe,sheen:ct,sheenColorMap:fe,sheenRoughnessMap:q,specularMap:Q,specularColorMap:ve,specularIntensityMap:Pe,transmission:We,transmissionMap:U,thicknessMap:se,gradientMap:xe,opaque:x.transparent===!1&&x.blending===$a&&x.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ee,alphaHash:de,combine:x.combine,mapUv:he&&d(x.map.channel),aoMapUv:Ne&&d(x.aoMap.channel),lightMapUv:_e&&d(x.lightMap.channel),bumpMapUv:Y&&d(x.bumpMap.channel),normalMapUv:Be&&d(x.normalMap.channel),displacementMapUv:st&&d(x.displacementMap.channel),emissiveMapUv:$e&&d(x.emissiveMap.channel),metalnessMapUv:Re&&d(x.metalnessMap.channel),roughnessMapUv:Ye&&d(x.roughnessMap.channel),anisotropyMapUv:Se&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:X&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:q&&d(x.sheenRoughnessMap.channel),specularMapUv:Q&&d(x.specularMap.channel),specularColorMapUv:ve&&d(x.specularColorMap.channel),specularIntensityMapUv:Pe&&d(x.specularIntensityMap.channel),transmissionMapUv:U&&d(x.transmissionMap.channel),thicknessMapUv:se&&d(x.thicknessMap.channel),alphaMapUv:Me&&d(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Be||Je),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(he||Me),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&Be===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:te,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ge,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(ue=>ue.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:he&&x.map.isVideoTexture===!0&&xt.getTransfer(x.map.colorSpace)===At,decodeVideoTextureEmissive:$e&&x.emissiveMap.isVideoTexture===!0&&xt.getTransfer(x.emissiveMap.colorSpace)===At,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===tr,flipSided:x.side===si,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:be&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&x.extensions.multiDraw===!0||Ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function _(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let E in x.defines)M.push(E),M.push(x.defines[E]);return x.isRawShaderMaterial===!1&&(m(M,x),g(M,x)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let M=h[x.type],E;if(M){let A=qr[M];E=_d.clone(A.uniforms)}else E=x.uniforms;return E}function y(x,M){let E=u.get(M);return E!==void 0?++E.usedTimes:(E=new r3(n,M,x,r),c.push(E),u.set(M,E)),E}function S(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:y,releaseProgram:S,releaseShaderCache:b,programs:c,dispose:w}}function l3(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function c3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Yy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function jy(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,_,m,g){let v=n[e];return v===void 0?(v={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:g},n[e]=v):(v.id=h.id,v.object=h,v.geometry=d,v.material=p,v.materialVariant=o(h),v.groupOrder=_,v.renderOrder=h.renderOrder,v.z=m,v.group=g),e++,v}function l(h,d,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);let y=a(h,d,p,_,m,g);p.transmission>0?i.push(y):p.transparent===!0?r.push(y):t.push(y)}function c(h,d,p,_,m,g){let v=a(h,d,p,_,m,g);p.transmission>0?i.unshift(v):p.transparent===!0?r.unshift(v):t.unshift(v)}function u(h,d){t.length>1&&t.sort(h||c3),i.length>1&&i.sort(d||Yy),r.length>1&&r.sort(d||Yy)}function f(){for(let h=e,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function u3(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new jy,n.set(i,[o])):r>=s.length?(o=new jy,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function h3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new j,color:new vt};break;case"SpotLight":t={position:new j,direction:new j,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":t={color:new vt,position:new j,halfWidth:new j,halfHeight:new j};break}return n[e.id]=t,t}}}function f3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var d3=0;function p3(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function m3(n){let e=new h3,t=f3(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new j,s=new Et,o=new Et;function a(c){let u=0,f=0,h=0,d=0,p=0,_=0,m=0,g=0,v=0,y=0,S=0,b=0,w=0,x=0,M=0,E=0;c.sort(p3);for(let I=0,L=c.length;I<L;I++){let D=c[I],F=D.color,G=D.intensity,W=D.distance,B=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Xs?B=D.shadow.map.texture:B=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=F.r*G,f+=F.g*G,h+=F.b*G;else if(D.isSunLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let N=D.shadow,P=t.get(D);P.shadowIntensity=N.intensity,P.shadowBias=N.bias,P.shadowNormalBias=N.normalBias,P.shadowRadius=N.radius,P.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),i.sunShadow[p]=P,i.sunShadowMap[p]=B;let re=N.getViewportCount();for(let ge=0;ge<re;ge++)i.sunShadowMatrix[_+ge]=N.getMatrix(ge),i.sunShadowCascade[_+ge]=N._cascadeData[ge];_+=re,p++}i.sun[d]=V,d++}else if(D.isDirectionalLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let N=D.shadow,P=t.get(D);P.shadowIntensity=N.intensity,P.shadowBias=N.bias,P.shadowNormalBias=N.normalBias,P.shadowRadius=N.radius,P.shadowMapSize=N.mapSize,i.directionalShadow[m]=P,i.directionalShadowMap[m]=B,i.directionalShadowMatrix[m]=D.shadow.matrix,b++}i.directional[m]=V,m++}else if(D.isSpotLight){let V=e.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(F).multiplyScalar(G),V.distance=W,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,i.spot[v]=V;let N=D.shadow;if(D.map&&(i.spotLightMap[M]=D.map,M++,N.updateMatrices(D),D.castShadow&&E++),i.spotLightMatrix[v]=N.matrix,D.castShadow){let P=t.get(D);P.shadowIntensity=N.intensity,P.shadowBias=N.bias,P.shadowNormalBias=N.normalBias,P.shadowRadius=N.radius,P.shadowMapSize=N.mapSize,i.spotShadow[v]=P,i.spotShadowMap[v]=B,x++}v++}else if(D.isRectAreaLight){let V=e.get(D);V.color.copy(F).multiplyScalar(G),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),i.rectArea[y]=V,y++}else if(D.isPointLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){let N=D.shadow,P=t.get(D);P.shadowIntensity=N.intensity,P.shadowBias=N.bias,P.shadowNormalBias=N.normalBias,P.shadowRadius=N.radius,P.shadowMapSize=N.mapSize,P.shadowCameraNear=N.camera.near,P.shadowCameraFar=N.camera.far,i.pointShadow[g]=P,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=D.shadow.matrix,w++}i.point[g]=V,g++}else if(D.isHemisphereLight){let V=e.get(D);V.skyColor.copy(D.color).multiplyScalar(G),V.groundColor.copy(D.groundColor).multiplyScalar(G),i.hemi[S]=V,S++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let A=i.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==y||A.hemiLength!==S||A.numSunShadows!==p||A.numDirectionalShadows!==b||A.numPointShadows!==w||A.numSpotShadows!==x||A.numSpotMaps!==M)&&(i.sun.length=d,i.directional.length=m,i.spot.length=v,i.rectArea.length=y,i.point.length=g,i.hemi.length=S,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-E,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=E,A.sunLength=d,A.directionalLength=m,A.pointLength=g,A.spotLength=v,A.rectAreaLength=y,A.hemiLength=S,A.numSunShadows=p,A.numDirectionalShadows=b,A.numPointShadows=w,A.numSpotShadows=x,A.numSpotMaps=M,i.version=d3++)}function l(c,u){let f=0,h=0,d=0,p=0,_=0,m=0,g=u.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let S=c[v];if(S.isSunLight){let b=i.sun[f];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(g),f++}else if(S.isDirectionalLight){let b=i.directional[h];b.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),h++}else if(S.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let b=i.rectArea[_];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),o.identity(),s.copy(S.matrixWorld),s.premultiply(g),o.extractRotation(s),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let b=i.hemi[m];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function Zy(n){let e=new m3(n),t=[],i=[],r=[];function s(f){u.camera=f,t.length=0,i.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):t.push(f)}function a(f){i.push(f)}function l(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function g3(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Zy(n),e.set(r,[a])):s>=o.length?(a=new Zy(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var _3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x3=`uniform sampler2D shadow_pass;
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
}`,v3=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],y3=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],Ky=new Et,qc=new j,W0=new j;function S3(n,e,t){let i=new ks,r=new Oe,s=new Oe,o=new nt,a=new mf,l=new gf,c={},u=t.maxTextureSize,f={[Gr]:si,[si]:Gr,[tr]:tr},h=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:_3,fragmentShader:x3}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new xi;p.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Rt(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ro;let g=this.type;this.render=function(w,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Xv&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ro);let E=n.getRenderTarget(),A=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Po),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=g!==this.type;D&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(G=>G.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,G=w.length;F<G;F++){let W=w[F],B=W.shadow;if(B===void 0){et("WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let V=B.getFrameExtents();r.multiply(V),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/V.x),r.x=s.x*V.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/V.y),r.y=s.y*V.y,B.mapSize.y=s.y));let N=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=N,B.map===null||D===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ka){if(W.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Pn(r.x,r.y,{format:Xs,type:Ni,minFilter:nn,magFilter:nn,generateMipmaps:!1}),B.map.texture.name=W.name+".shadowMap",B.map.depthTexture=new _r(r.x,r.y,oi),B.map.depthTexture.name=W.name+".shadowMapDepth",B.map.depthTexture.format=Br,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=kt,B.map.depthTexture.magFilter=kt}else W.isPointLight?(B.map=new jc(r.x),B.map.depthTexture=new yc(r.x,Li)):(B.map=new Pn(r.x,r.y),B.map.depthTexture=new _r(r.x,r.y,Li)),B.map.depthTexture.name=W.name+".shadowMap",B.map.depthTexture.format=Br,this.type===Ro?(B.map.depthTexture.compareFunction=N?C0:Xc,B.map.depthTexture.minFilter=nn,B.map.depthTexture.magFilter=nn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=kt,B.map.depthTexture.magFilter=kt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);let P=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();W.isPointLight!==!0&&B.updateMatrices(W,M);let re=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let ge=0;ge<P;ge++){let Te=B.getCamera(ge);if(W.isPointLight){let Z=B.camera,ae=B.matrix,J=W.distance||Z.far;J!==Z.far&&(Z.far=J,Z.updateProjectionMatrix()),qc.setFromMatrixPosition(W.matrixWorld),Z.position.copy(qc),W0.copy(Z.position),W0.add(v3[ge]),Z.up.copy(y3[ge]),Z.lookAt(W0),Z.updateMatrixWorld(),ae.makeTranslation(-qc.x,-qc.y,-qc.z),Ky.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Ky,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,ge),n.clear();else{ge===0&&(n.setRenderTarget(B.map),n.clear());let Z=B.getViewport(ge);o.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),L.viewport(o)}i=B.getFrustum(ge),S(x,M,Te,W,re,this.type)}B.isPointLightShadow!==!0&&this.type===Ka&&v(B,M),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(E,A,I)};function v(w,x){let M=e.update(_);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Pn(r.x,r.y,{format:Xs,type:Ni}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(x,null,M,h,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(x,null,M,d,_,null)}function y(w,x,M,E){let A=null,I=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)A=I;else if(A=M.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=A.uuid,D=x.uuid,F=c[L];F===void 0&&(F={},c[L]=F);let G=F[D];G===void 0&&(G=A.clone(),F[D]=G,x.addEventListener("dispose",b)),A=G}if(A.visible=x.visible,A.wireframe=x.wireframe,E===Ka?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:f[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let L=n.properties.get(A);L.light=M}return A}function S(w,x,M,E,A,I){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===Ka)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let F=e.update(w),G=w.material;if(Array.isArray(G)){let W=F.groups;for(let B=0,V=W.length;B<V;B++){let N=W[B],P=G[N.materialIndex];if(P&&P.visible){let re=y(w,P,E,I);w.onBeforeShadow(n,w,x,M,F,re,N),n.renderBufferDirect(M,null,F,re,w,N),w.onAfterShadow(n,w,x,M,F,re,N)}}}else if(G.visible){let W=y(w,G,E,I);w.onBeforeShadow(n,w,x,M,F,W,null),n.renderBufferDirect(M,null,F,W,w,null),w.onAfterShadow(n,w,x,M,F,W,null)}}let D=w.children;for(let F=0,G=D.length;F<G;F++)S(D[F],x,M,E,A,I)}function b(w){w.target.removeEventListener("dispose",b);for(let M in c){let E=c[M],A=w.target.uuid;A in E&&(E[A].dispose(),delete E[A])}}}function M3(n,e){function t(){let U=!1,se=new nt,xe=null,Me=new nt(0,0,0,0);return{setMask:function(Ee){xe!==Ee&&!U&&(n.colorMask(Ee,Ee,Ee,Ee),xe=Ee)},setLocked:function(Ee){U=Ee},setClear:function(Ee,de,be,ce,me){me===!0&&(Ee*=ce,de*=ce,be*=ce),se.set(Ee,de,be,ce),Me.equals(se)===!1&&(n.clearColor(Ee,de,be,ce),Me.copy(se))},reset:function(){U=!1,xe=null,Me.set(-1,0,0,0)}}}function i(){let U=!1,se=!1,xe=null,Me=null,Ee=null;return{setReversed:function(de){if(se!==de){let be=e.get("EXT_clip_control");de?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),se=de;let ce=Ee;Ee=null,this.setClear(ce)}},getReversed:function(){return se},setTest:function(de){de?te(n.DEPTH_TEST):le(n.DEPTH_TEST)},setMask:function(de){xe!==de&&!U&&(n.depthMask(de),xe=de)},setFunc:function(de){if(se&&(de=My[de]),Me!==de){switch(de){case Wh:n.depthFunc(n.NEVER);break;case Xh:n.depthFunc(n.ALWAYS);break;case qh:n.depthFunc(n.LESS);break;case Ba:n.depthFunc(n.LEQUAL);break;case Yh:n.depthFunc(n.EQUAL);break;case jh:n.depthFunc(n.GEQUAL);break;case Zh:n.depthFunc(n.GREATER);break;case Kh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=de}},setLocked:function(de){U=de},setClear:function(de){Ee!==de&&(Ee=de,se&&(de=1-de),n.clearDepth(de))},reset:function(){U=!1,xe=null,Me=null,Ee=null,se=!1}}}function r(){let U=!1,se=null,xe=null,Me=null,Ee=null,de=null,be=null,ce=null,me=null;return{setTest:function(ye){U||(ye?te(n.STENCIL_TEST):le(n.STENCIL_TEST))},setMask:function(ye){se!==ye&&!U&&(n.stencilMask(ye),se=ye)},setFunc:function(ye,ue,Ce){(xe!==ye||Me!==ue||Ee!==Ce)&&(n.stencilFunc(ye,ue,Ce),xe=ye,Me=ue,Ee=Ce)},setOp:function(ye,ue,Ce){(de!==ye||be!==ue||ce!==Ce)&&(n.stencilOp(ye,ue,Ce),de=ye,be=ue,ce=Ce)},setLocked:function(ye){U=ye},setClear:function(ye){me!==ye&&(n.clearStencil(ye),me=ye)},reset:function(){U=!1,se=null,xe=null,Me=null,Ee=null,de=null,be=null,ce=null,me=null}}}let s=new t,o=new i,a=new r,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,y=null,S=null,b=null,w=null,x=null,M=new vt(0,0,0),E=0,A=!1,I=null,L=null,D=null,F=null,G=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,V=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(N)[1]),B=V>=1):N.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),B=V>=2);let P=null,re={},ge=n.getParameter(n.SCISSOR_BOX),Te=n.getParameter(n.VIEWPORT),Z=new nt().fromArray(ge),ae=new nt().fromArray(Te);function J(U,se,xe,Me){let Ee=new Uint8Array(4),de=n.createTexture();n.bindTexture(U,de),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let be=0;be<xe;be++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(se+be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return de}let ne={};ne[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),ne[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ne[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(n.DEPTH_TEST),o.setFunc(Ba),Be(!1),st(r0),te(n.CULL_FACE),_e(Po);function te(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function le(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function Ge(U,se){return U===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===se&&h[n.READ_FRAMEBUFFER]===se?!1:(n.bindFramebuffer(n.FRAMEBUFFER,se),h[n.DRAW_FRAMEBUFFER]=se,h[n.READ_FRAMEBUFFER]=se,!0):h[U]===se?!1:(n.bindFramebuffer(U,se),h[U]=se,!0)}function he(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),h[U]||null}function Le(U,se){let xe=p,Me=!1;if(U){xe=d.get(se),xe===void 0&&(xe=[],d.set(se,xe));let Ee=U.textures;if(xe.length!==Ee.length||xe[0]!==n.COLOR_ATTACHMENT0){for(let de=0,be=Ee.length;de<be;de++)xe[de]=n.COLOR_ATTACHMENT0+de;xe.length=Ee.length,Me=!0}}else xe[0]!==n.BACK&&(xe[0]=n.BACK,Me=!0);Me&&n.drawBuffers(xe)}function Ae(U){return _!==U?(n.useProgram(U),_=U,!0):!1}let we={[Io]:n.FUNC_ADD,[qv]:n.FUNC_SUBTRACT,[Yv]:n.FUNC_REVERSE_SUBTRACT};we[jv]=n.MIN,we[Zv]=n.MAX;let Ne={[Oc]:n.ZERO,[Fc]:n.ONE,[Kv]:n.SRC_COLOR,[c0]:n.SRC_ALPHA,[ny]:n.SRC_ALPHA_SATURATE,[ey]:n.DST_COLOR,[Jv]:n.DST_ALPHA,[$v]:n.ONE_MINUS_SRC_COLOR,[u0]:n.ONE_MINUS_SRC_ALPHA,[ty]:n.ONE_MINUS_DST_COLOR,[Qv]:n.ONE_MINUS_DST_ALPHA,[iy]:n.CONSTANT_COLOR,[ry]:n.ONE_MINUS_CONSTANT_COLOR,[sy]:n.CONSTANT_ALPHA,[oy]:n.ONE_MINUS_CONSTANT_ALPHA};function _e(U,se,xe,Me,Ee,de,be,ce,me,ye){if(U===Po){m===!0&&(le(n.BLEND),m=!1);return}if(m===!1&&(te(n.BLEND),m=!0),U!==If){if(U!==g||ye!==A){if((v!==Io||b!==Io)&&(n.blendEquation(n.FUNC_ADD),v=Io,b=Io),ye)switch(U){case $a:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case o0:n.blendFunc(n.ONE,n.ONE);break;case a0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case l0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",U);break}else switch(U){case $a:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case o0:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case a0:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case l0:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",U);break}y=null,S=null,w=null,x=null,M.set(0,0,0),E=0,g=U,A=ye}return}Ee=Ee||se,de=de||xe,be=be||Me,(se!==v||Ee!==b)&&(n.blendEquationSeparate(we[se],we[Ee]),v=se,b=Ee),(xe!==y||Me!==S||de!==w||be!==x)&&(n.blendFuncSeparate(Ne[xe],Ne[Me],Ne[de],Ne[be]),y=xe,S=Me,w=de,x=be),(ce.equals(M)===!1||me!==E)&&(n.blendColor(ce.r,ce.g,ce.b,me),M.copy(ce),E=me),g=U,A=!1}function Y(U,se){U.side===tr?le(n.CULL_FACE):te(n.CULL_FACE);let xe=U.side===si;se&&(xe=!xe),Be(xe),U.blending===$a&&U.transparent===!1?_e(Po):_e(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);let Me=U.stencilWrite;a.setTest(Me),Me&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Re(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):le(n.SAMPLE_ALPHA_TO_COVERAGE)}function Be(U){I!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),I=U)}function st(U){U!==Hv?(te(n.CULL_FACE),U!==L&&(U===r0?n.cullFace(n.BACK):U===Wv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):le(n.CULL_FACE),L=U}function $e(U){U!==D&&(B&&n.lineWidth(U),D=U)}function Re(U,se,xe){U?(te(n.POLYGON_OFFSET_FILL),(F!==se||G!==xe)&&(F=se,G=xe,o.getReversed()&&(se=-se,xe=-xe),n.polygonOffset(se,xe))):le(n.POLYGON_OFFSET_FILL)}function Ye(U){U?te(n.SCISSOR_TEST):le(n.SCISSOR_TEST)}function Je(U){U===void 0&&(U=n.TEXTURE0+W-1),P!==U&&(n.activeTexture(U),P=U)}function z(U,se,xe){xe===void 0&&(P===null?xe=n.TEXTURE0+W-1:xe=P);let Me=re[xe];Me===void 0&&(Me={type:void 0,texture:void 0},re[xe]=Me),(Me.type!==U||Me.texture!==se)&&(P!==xe&&(n.activeTexture(xe),P=xe),n.bindTexture(U,se||ne[U]),Me.type=U,Me.texture=se)}function ke(){let U=re[P];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ze(){try{n.compressedTexImage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function Ve(){try{n.compressedTexImage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function pe(){try{n.texSubImage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function ct(){try{n.texSubImage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function We(){try{n.compressedTexSubImage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function Se(){try{n.compressedTexSubImage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function R(){try{n.texStorage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function T(){try{n.texStorage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function O(){try{n.texImage2D(...arguments)}catch(U){Qe("WebGLState:",U)}}function $(){try{n.texImage3D(...arguments)}catch(U){Qe("WebGLState:",U)}}function X(U){return f[U]!==void 0?f[U]:n.getParameter(U)}function oe(U,se){f[U]!==se&&(n.pixelStorei(U,se),f[U]=se)}function fe(U){Z.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Z.copy(U))}function q(U){ae.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),ae.copy(U))}function Q(U,se){let xe=c.get(se);xe===void 0&&(xe=new WeakMap,c.set(se,xe));let Me=xe.get(U);Me===void 0&&(Me=n.getUniformBlockIndex(se,U.name),n.uniformBlockBinding(se,Me,Me),xe.set(U,Me))}function ve(U,se,xe){let Ee=c.get(se).get(U);l[Ee]!==xe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ee,xe),l[Ee]=xe)}function Pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},P=null,re={},h={},l={},d=new WeakMap,p=[],_=null,m=!1,g=null,v=null,y=null,S=null,b=null,w=null,x=null,M=new vt(0,0,0),E=0,A=!1,I=null,L=null,D=null,F=null,G=null,Z.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:te,disable:le,bindFramebuffer:Ge,getBoundFramebuffer:he,drawBuffers:Le,useProgram:Ae,setBlending:_e,setMaterial:Y,setFlipSided:Be,setCullFace:st,setLineWidth:$e,setPolygonOffset:Re,setScissorTest:Ye,activeTexture:Je,bindTexture:z,unbindTexture:ke,compressedTexImage2D:Ze,compressedTexImage3D:Ve,texImage2D:O,texImage3D:$,pixelStorei:oe,getParameter:X,updateUBOMapping:Q,uniformBlockBinding:ve,texStorage2D:R,texStorage3D:T,texSubImage2D:pe,texSubImage3D:ct,compressedTexSubImage2D:We,compressedTexSubImage3D:Se,scissor:fe,viewport:q,reset:Pe}}function b3(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,_=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return m?new OffscreenCanvas(R,T):dc("canvas")}function v(R,T,O){let $=1,X=Se(R);if((X.width>O||X.height>O)&&($=O/Math.max(X.width,X.height)),$<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let oe=Math.floor($*X.width),fe=Math.floor($*X.height);h===void 0&&(h=g(oe,fe));let q=T?g(oe,fe):h;return q.width=oe,q.height=fe,q.getContext("2d").drawImage(R,0,0,oe,fe),et("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+oe+"x"+fe+")."),q}else return"data"in R&&et("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),R;return R}function y(R){return R.type===oi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){n.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(R,T,O,$,X,oe=!1){if(R!==null){if(n[R]!==void 0)return n[R];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let fe;$&&(fe=e.get("EXT_texture_norm16"),fe||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=T;if(T===n.RED&&(O===n.FLOAT&&(q=n.R32F),O===n.HALF_FLOAT&&(q=n.R16F),O===n.UNSIGNED_BYTE&&(q=n.R8),O===n.UNSIGNED_SHORT&&fe&&(q=fe.R16_EXT),O===n.SHORT&&fe&&(q=fe.R16_SNORM_EXT)),T===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.R8UI),O===n.UNSIGNED_SHORT&&(q=n.R16UI),O===n.UNSIGNED_INT&&(q=n.R32UI),O===n.BYTE&&(q=n.R8I),O===n.SHORT&&(q=n.R16I),O===n.INT&&(q=n.R32I)),T===n.RG&&(O===n.FLOAT&&(q=n.RG32F),O===n.HALF_FLOAT&&(q=n.RG16F),O===n.UNSIGNED_BYTE&&(q=n.RG8),O===n.UNSIGNED_SHORT&&fe&&(q=fe.RG16_EXT),O===n.SHORT&&fe&&(q=fe.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RG8UI),O===n.UNSIGNED_SHORT&&(q=n.RG16UI),O===n.UNSIGNED_INT&&(q=n.RG32UI),O===n.BYTE&&(q=n.RG8I),O===n.SHORT&&(q=n.RG16I),O===n.INT&&(q=n.RG32I)),T===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RGB8UI),O===n.UNSIGNED_SHORT&&(q=n.RGB16UI),O===n.UNSIGNED_INT&&(q=n.RGB32UI),O===n.BYTE&&(q=n.RGB8I),O===n.SHORT&&(q=n.RGB16I),O===n.INT&&(q=n.RGB32I)),T===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),O===n.UNSIGNED_INT&&(q=n.RGBA32UI),O===n.BYTE&&(q=n.RGBA8I),O===n.SHORT&&(q=n.RGBA16I),O===n.INT&&(q=n.RGBA32I)),T===n.RGB&&(O===n.UNSIGNED_SHORT&&fe&&(q=fe.RGB16_EXT),O===n.SHORT&&fe&&(q=fe.RGB16_SNORM_EXT),O===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),T===n.RGBA){let Q=oe?fc:xt.getTransfer(X);O===n.FLOAT&&(q=n.RGBA32F),O===n.HALF_FLOAT&&(q=n.RGBA16F),O===n.UNSIGNED_BYTE&&(q=Q===At?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT&&fe&&(q=fe.RGBA16_EXT),O===n.SHORT&&fe&&(q=fe.RGBA16_SNORM_EXT),O===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function x(R,T){let O;return R?T===null||T===Li||T===Do?O=n.DEPTH24_STENCIL8:T===oi?O=n.DEPTH32F_STENCIL8:T===Ja&&(O=n.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Li||T===Do?O=n.DEPTH_COMPONENT24:T===oi?O=n.DEPTH_COMPONENT32F:T===Ja&&(O=n.DEPTH_COMPONENT16),O}function M(R,T){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==kt&&R.minFilter!==nn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function E(R){let T=new WeakRef(R);i.get(R).__ref=T,p.add(T),_.register(R,T,T)}function A(R){let T=i.get(R).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function I(R){D(R.target)}function L(R){F(R.target)}function D(R){R.removeEventListener("dispose",I),A(R),W(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&f.delete(R)}function F(R){R.removeEventListener("dispose",L),A(R),V(R)}function G(){for(let R of p){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):D(T))}p.clear(),f.clear()}function W(R){let T=i.get(R);if(T.__webglInit===void 0)return;let O=R.source,$=d.get(O);if($){let X=$[T.__cacheKey];X.usedTimes--,X.usedTimes===0&&B(R),Object.keys($).length===0&&d.delete(O)}i.remove(R)}function B(R){let T=i.get(R);n.deleteTexture(T.__webglTexture);let O=R.source,$=d.get(O);delete $[T.__cacheKey],o.memory.textures--}function V(R){let T=i.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let O=R.depthTexture;if(O&&O.renderTarget===R&&D(O),R.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(T.__webglFramebuffer[X]))for(let oe=0;oe<T.__webglFramebuffer[X].length;oe++)n.deleteFramebuffer(T.__webglFramebuffer[X][oe]);else n.deleteFramebuffer(T.__webglFramebuffer[X]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[X])}else{if(Array.isArray(T.__webglFramebuffer))for(let X=0;X<T.__webglFramebuffer.length;X++)n.deleteFramebuffer(T.__webglFramebuffer[X]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let X=0;X<T.__webglColorRenderbuffer.length;X++)T.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[X]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let $=R.textures;for(let X=0,oe=$.length;X<oe;X++){let fe=i.get($[X]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),o.memory.textures--),i.remove($[X])}i.remove(R)}let N=0;function P(){N=0}function re(){return N}function ge(R){N=R}function Te(){let R=N;return R>=r.maxTextures&&et("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),N+=1,R}function Z(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function ae(R,T){let O=i.get(R);if(R.isVideoTexture&&ct(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&O.__version!==R.version){let $=R.image;if($===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(O,R,T);return}}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+T)}function J(R,T){let O=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){_e(O,R,T);return}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+T)}function ne(R,T){let O=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){_e(O,R,T);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+T)}function te(R,T){let O=i.get(R);if(R.version>0&&O.__version!==R.version){Y(O,R,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+T)}let le={[$h]:n.REPEAT,[Qi]:n.CLAMP_TO_EDGE,[Jh]:n.MIRRORED_REPEAT},Ge={[kt]:n.NEAREST,[Df]:n.NEAREST_MIPMAP_NEAREST,[y0]:n.NEAREST_MIPMAP_LINEAR,[nn]:n.LINEAR,[cy]:n.LINEAR_MIPMAP_NEAREST,[ps]:n.LINEAR_MIPMAP_LINEAR},he={[dy]:n.NEVER,[R0]:n.ALWAYS,[py]:n.LESS,[Xc]:n.LEQUAL,[my]:n.EQUAL,[C0]:n.GEQUAL,[gy]:n.GREATER,[_y]:n.NOTEQUAL};function Le(R,T){let O=T.magFilter,$=T.minFilter;if(T.type===oi&&T.format!==Br&&T.format!==Wr&&e.has("OES_texture_float_linear")===!1&&((O!==kt||$!==kt&&$!==Df)&&Ur("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=kt,$=$!==kt&&$!==nn&&T.mipmaps.length>0?Df:kt),n.texParameteri(R,n.TEXTURE_WRAP_S,le[T.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,le[T.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,le[T.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Ge[O]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Ge[$]),T.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,he[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===kt||T.minFilter!==y0&&T.minFilter!==ps||T.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ae(R,T){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",I),E(T));let $=T.source,X=d.get($);X===void 0&&(X={},d.set($,X));let oe=Z(T);if(oe!==R.__cacheKey){X[oe]===void 0&&(X[oe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),X[oe].usedTimes++;let fe=X[R.__cacheKey];fe!==void 0&&(X[R.__cacheKey].usedTimes--,fe.usedTimes===0&&B(T)),R.__cacheKey=oe,R.__webglTexture=X[oe].texture}return O}function we(R,T,O){return Math.floor(Math.floor(R/O)/T)}function Ne(R,T,O,$){let oe=R.updateRanges;if(oe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,O,$,T.data);else{oe.sort((Pe,U)=>Pe.start-U.start);let fe=0;for(let Pe=1;Pe<oe.length;Pe++){let U=oe[fe],se=oe[Pe],xe=U.start+U.count,Me=we(se.start,T.width,4),Ee=we(U.start,T.width,4);se.start<=xe+1&&Me===Ee&&we(se.start+se.count-1,T.width,4)===Me?U.count=Math.max(U.count,se.start+se.count-U.start):(++fe,oe[fe]=se)}oe.length=fe+1;let q=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),ve=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Pe=0,U=oe.length;Pe<U;Pe++){let se=oe[Pe],xe=Math.floor(se.start/4),Me=Math.ceil(se.count/4),Ee=xe%T.width,de=Math.floor(xe/T.width),be=Me,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,de),t.texSubImage2D(n.TEXTURE_2D,0,Ee,de,be,ce,O,$,T.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,ve)}}function _e(R,T,O){let $=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&($=n.TEXTURE_3D);let X=Ae(R,T),oe=T.source;t.bindTexture($,R.__webglTexture,n.TEXTURE0+O);let fe=i.get(oe);if(oe.version!==fe.__version||X===!0){if(t.activeTexture(n.TEXTURE0+O),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ce=xt.getPrimaries(xt.workingColorSpace),me=T.colorSpace===xr?null:xt.getPrimaries(T.colorSpace),ye=T.colorSpace===xr||ce===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let Q=v(T.image,!1,r.maxTextureSize);Q=We(T,Q);let ve=s.convert(T.format,T.colorSpace),Pe=s.convert(T.type),U=w(T.internalFormat,ve,Pe,T.normalized,T.colorSpace,T.isVideoTexture);Le($,T);let se,xe=T.mipmaps,Me=T.isVideoTexture!==!0,Ee=fe.__version===void 0||X===!0,de=oe.dataReady,be=M(T,Q);if(T.isDepthTexture)U=x(T.format===Wr,T.type),Ee&&(Me?t.texStorage2D(n.TEXTURE_2D,1,U,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,U,Q.width,Q.height,0,ve,Pe,null));else if(T.isDataTexture)if(xe.length>0){Me&&Ee&&t.texStorage2D(n.TEXTURE_2D,be,U,xe[0].width,xe[0].height);for(let ce=0,me=xe.length;ce<me;ce++)se=xe[ce],Me?de&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,se.width,se.height,ve,Pe,se.data):t.texImage2D(n.TEXTURE_2D,ce,U,se.width,se.height,0,ve,Pe,se.data);T.generateMipmaps=!1}else Me?(Ee&&t.texStorage2D(n.TEXTURE_2D,be,U,Q.width,Q.height),de&&Ne(T,Q,ve,Pe)):t.texImage2D(n.TEXTURE_2D,0,U,Q.width,Q.height,0,ve,Pe,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Me&&Ee&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,U,xe[0].width,xe[0].height,Q.depth);for(let ce=0,me=xe.length;ce<me;ce++)if(se=xe[ce],T.format!==ai)if(ve!==null)if(Me){if(de)if(T.layerUpdates.size>0){let ye=U0(se.width,se.height,T.format,T.type);for(let ue of T.layerUpdates){let Ce=se.data.subarray(ue*ye/se.data.BYTES_PER_ELEMENT,(ue+1)*ye/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,ue,se.width,se.height,1,ve,Ce)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,se.width,se.height,Q.depth,ve,se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,U,se.width,se.height,Q.depth,0,se.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?de&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,se.width,se.height,Q.depth,ve,Pe,se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,U,se.width,se.height,Q.depth,0,ve,Pe,se.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Me&&Ee&&t.texStorage2D(n.TEXTURE_2D,be,U,xe[0].width,xe[0].height);for(let ce=0,me=xe.length;ce<me;ce++)se=xe[ce],T.format!==ai?ve!==null?Me?de&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,se.width,se.height,ve,se.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,U,se.width,se.height,0,se.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?de&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,se.width,se.height,ve,Pe,se.data):t.texImage2D(n.TEXTURE_2D,ce,U,se.width,se.height,0,ve,Pe,se.data)}else if(T.isDataArrayTexture)if(Me){if(Ee&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,U,Q.width,Q.height,Q.depth),de)if(T.layerUpdates.size>0){let ce=U0(Q.width,Q.height,T.format,T.type);for(let me of T.layerUpdates){let ye=Q.data.subarray(me*ce/Q.data.BYTES_PER_ELEMENT,(me+1)*ce/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,me,Q.width,Q.height,1,ve,Pe,ye)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ve,Pe,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,U,Q.width,Q.height,Q.depth,0,ve,Pe,Q.data);else if(T.isData3DTexture)Me?(Ee&&t.texStorage3D(n.TEXTURE_3D,be,U,Q.width,Q.height,Q.depth),de&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ve,Pe,Q.data)):t.texImage3D(n.TEXTURE_3D,0,U,Q.width,Q.height,Q.depth,0,ve,Pe,Q.data);else if(T.isFramebufferTexture){if(Ee)if(Me)t.texStorage2D(n.TEXTURE_2D,be,U,Q.width,Q.height);else{let ce=Q.width,me=Q.height;for(let ye=0;ye<be;ye++)t.texImage2D(n.TEXTURE_2D,ye,U,ce,me,0,ve,Pe,null),ce>>=1,me>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ce=n.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ce){ce.appendChild(Q),f.add(T),ce.onpaint=Ce=>{let ht=Ce.changedElements;for(let it of f)ht.includes(it.image)&&(it.needsUpdate=!0)},ce.requestPaint();return}let me;try{me=ce.getElementImageDefaultSize(Q)}catch(Ce){if(Ce.name!=="InvalidStateError")throw Ce;ce.requestPaint();return}let ye=Math.ceil(me.width),ue=Math.ceil(me.height);if(ye===0||ue===0)return;(Ee||R.__width!==ye||R.__height!==ue)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ye,ue,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=ye,R.__height=ue),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:ye,height:ue}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xe.length>0){if(Me&&Ee){let ce=Se(xe[0]);t.texStorage2D(n.TEXTURE_2D,be,U,ce.width,ce.height)}for(let ce=0,me=xe.length;ce<me;ce++)se=xe[ce],Me?de&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ve,Pe,se):t.texImage2D(n.TEXTURE_2D,ce,U,ve,Pe,se);T.generateMipmaps=!1}else if(Me){if(Ee){let ce=Se(Q);t.texStorage2D(n.TEXTURE_2D,be,U,ce.width,ce.height)}de&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,Pe,Q)}else t.texImage2D(n.TEXTURE_2D,0,U,ve,Pe,Q);y(T)&&T.mipmapsAutoUpdate===!0&&S($),fe.__version=oe.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Y(R,T,O){if(T.image.length!==6)return;let $=Ae(R,T),X=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+O);let oe=i.get(X);if(X.version!==oe.__version||$===!0){t.activeTexture(n.TEXTURE0+O);let fe=xt.getPrimaries(xt.workingColorSpace),q=T.colorSpace===xr?null:xt.getPrimaries(T.colorSpace),Q=T.colorSpace===xr||fe===q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ve=T.isCompressedTexture||T.image[0].isCompressedTexture,Pe=T.image[0]&&T.image[0].isDataTexture,U=[];for(let ue=0;ue<6;ue++)!ve&&!Pe?U[ue]=v(T.image[ue],!0,r.maxCubemapSize):U[ue]=Pe?T.image[ue].image:T.image[ue],U[ue]=We(T,U[ue]);let se=U[0],xe=s.convert(T.format,T.colorSpace),Me=s.convert(T.type),Ee=w(T.internalFormat,xe,Me,T.normalized,T.colorSpace),de=T.isVideoTexture!==!0,be=oe.__version===void 0||$===!0,ce=X.dataReady,me=M(T,se);Le(n.TEXTURE_CUBE_MAP,T);let ye;if(T.isDepthTexture){if(Ee=x(T.format===Wr,T.type),be)if(de)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ee,se.width,se.height);else for(let ue=0;ue<6;ue++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ee,se.width,se.height,0,xe,Me,null)}else if(ve){de&&be&&t.texStorage2D(n.TEXTURE_CUBE_MAP,me,Ee,se.width,se.height);for(let ue=0;ue<6;ue++){ye=U[ue].mipmaps;for(let Ce=0;Ce<ye.length;Ce++){let ht=ye[Ce];T.format!==ai?xe!==null?de?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce,0,0,ht.width,ht.height,xe,ht.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce,Ee,ht.width,ht.height,0,ht.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce,0,0,ht.width,ht.height,xe,Me,ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce,Ee,ht.width,ht.height,0,xe,Me,ht.data)}}}else{if(ye=T.mipmaps,de&&be){ye.length>0&&me++;let ue=Se(U[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,me,Ee,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(Pe){de?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,U[ue].width,U[ue].height,xe,Me,U[ue].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ee,U[ue].width,U[ue].height,0,xe,Me,U[ue].data);for(let Ce=0;Ce<ye.length;Ce++){let it=ye[Ce].image[ue].image;de?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce+1,0,0,it.width,it.height,xe,Me,it.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce+1,Ee,it.width,it.height,0,xe,Me,it.data)}}else{de?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,xe,Me,U[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ee,xe,Me,U[ue]);for(let Ce=0;Ce<ye.length;Ce++){let ht=ye[Ce];de?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce+1,0,0,xe,Me,ht.image[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce+1,Ee,xe,Me,ht.image[ue])}}}y(T)&&T.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),oe.__version=X.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Be(R,T,O,$,X,oe){let fe=s.convert(O.format,O.colorSpace),q=s.convert(O.type),Q=w(O.internalFormat,fe,q,O.normalized,O.colorSpace),ve=i.get(T),Pe=i.get(O);if(Pe.__renderTarget=T,!ve.__hasExternalTextures){let U=Math.max(1,T.width>>oe),se=Math.max(1,T.height>>oe);X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?t.texImage3D(X,oe,Q,U,se,T.depth,0,fe,q,null):t.texImage2D(X,oe,Q,U,se,0,fe,q,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),pe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,X,Pe.__webglTexture,0,Ve(T)):(X===n.TEXTURE_2D||X>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,X,Pe.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function st(R,T,O){if(n.bindRenderbuffer(n.RENDERBUFFER,R),T.depthBuffer){let $=T.depthTexture,X=$&&$.isDepthTexture?$.type:null,oe=x(T.stencilBuffer,X),fe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pe(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve(T),oe,T.width,T.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve(T),oe,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,oe,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,R)}else{let $=T.textures;for(let X=0;X<$.length;X++){let oe=$[X],fe=s.convert(oe.format,oe.colorSpace),q=s.convert(oe.type),Q=w(oe.internalFormat,fe,q,oe.normalized,oe.colorSpace);pe(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve(T),Q,T.width,T.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve(T),Q,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Q,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $e(R,T,O){let $=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let X=i.get(T.depthTexture);X.__renderTarget=T;let oe=$?T.depthTexture.image[0]:T.depthTexture.image;(!X.__webglTexture||oe.width!==T.width||oe.height!==T.height)&&(oe.width=T.width,oe.height=T.height,T.depthTexture.needsUpdate=!0),$?te(T.depthTexture,0):ae(T.depthTexture,0);let fe=X.__webglTexture,q=Ve(T),Q=$?n.TEXTURE_CUBE_MAP_POSITIVE_X+O:n.TEXTURE_2D,ve=T.depthTexture.format===Wr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Br)pe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,Q,fe,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,ve,Q,fe,0);else if(T.depthTexture.format===Wr)pe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,Q,fe,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,ve,Q,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Re(R){let T=i.get(R),O=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let $=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),$){let X=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,$.removeEventListener("dispose",X)};$.addEventListener("dispose",X),T.__depthDisposeCallback=X}T.__boundDepthTexture=$}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(O)for(let $=0;$<6;$++)$e(T.__webglFramebuffer[$],R,$);else R.texture.mipmaps.length>0?$e(T.__webglFramebuffer[0],R,0):$e(T.__webglFramebuffer,R,0);else if(O){T.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[$]),T.__webglDepthbuffer[$]===void 0)T.__webglDepthbuffer[$]=n.createRenderbuffer(),st(T.__webglDepthbuffer[$],R,!1);else{let X=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=T.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,oe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),st(T.__webglDepthbuffer,R,!1);else{let X=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(R,T,O){let $=i.get(R);T!==void 0&&Be($.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Re(R)}function Je(R){let T=R.texture,O=i.get(R),$=i.get(T);R.addEventListener("dispose",L),E(R);let X=R.textures,oe=R.isWebGLCubeRenderTarget===!0,fe=X.length>1;if(fe||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=T.version,o.memory.textures++),oe){O.__webglFramebuffer=[];for(let q=0;q<6;q++)if(T.mipmaps.length>0){O.__webglFramebuffer[q]=[];for(let Q=0;Q<T.mipmaps.length;Q++)O.__webglFramebuffer[q][Q]=n.createFramebuffer()}else O.__webglFramebuffer[q]=n.createFramebuffer()}else{if(T.mipmaps.length>0){O.__webglFramebuffer=[];for(let q=0;q<T.mipmaps.length;q++)O.__webglFramebuffer[q]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(fe)for(let q=0,Q=X.length;q<Q;q++){let ve=i.get(X[q]);ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&pe(R)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let q=0;q<X.length;q++){let Q=X[q];O.__webglColorRenderbuffer[q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[q]);let ve=s.convert(Q.format,Q.colorSpace),Pe=s.convert(Q.type),U=w(Q.internalFormat,ve,Pe,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),se=Ve(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,se,U,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.RENDERBUFFER,O.__webglColorRenderbuffer[q])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),st(O.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),Le(n.TEXTURE_CUBE_MAP,T);for(let q=0;q<6;q++)if(T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)Be(O.__webglFramebuffer[q][Q],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,Q);else Be(O.__webglFramebuffer[q],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);y(T)?S(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let q=0,Q=X.length;q<Q;q++){let ve=X[q],Pe=i.get(ve),U=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(U=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(U,Pe.__webglTexture),Le(U,ve),Be(O.__webglFramebuffer,R,ve,n.COLOR_ATTACHMENT0+q,U,0),y(ve)&&S(U)}t.unbindTexture()}else{let q=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(q=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(q,$.__webglTexture),Le(q,T),T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)Be(O.__webglFramebuffer[Q],R,T,n.COLOR_ATTACHMENT0,q,Q);else Be(O.__webglFramebuffer,R,T,n.COLOR_ATTACHMENT0,q,0);y(T)?S(q):T.mipmaps.length>0&&n.texParameteri(q,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Re(R)}function z(R){let T=R.textures;for(let O=0,$=T.length;O<$;O++){let X=T[O];if(y(X)&&X.mipmapsAutoUpdate===!0){let oe=b(R),fe=i.get(X).__webglTexture;t.bindTexture(oe,fe),S(oe),t.unbindTexture()}}}let ke=[];function Ze(R){if(R.samples>0){if(pe(R)===!1){let T=R.textures,O=R.width,$=R.height,X=n.COLOR_BUFFER_BIT,oe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(R),q=T.length>1;if(q)for(let ve=0;ve<T.length;ve++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ve=0;ve<T.length;ve++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(X|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(X|=n.STENCIL_BUFFER_BIT)),q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[ve]);let Pe=i.get(T[ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Pe,0)}n.blitFramebuffer(0,0,O,$,0,0,O,$,X,n.NEAREST),l===!0&&(ke.length=0,ke.push(n.COLOR_ATTACHMENT0+ve),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ke.push(oe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ke))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),q)for(let ve=0;ve<T.length;ve++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,fe.__webglColorRenderbuffer[ve]);let Pe=i.get(T[ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,Pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let T=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Ve(R){return Math.min(r.maxSamples,R.samples)}function pe(R){let T=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ct(R){let T=o.render.frame;u.get(R)!==T&&(u.set(R,T),R.update())}function We(R,T){let O=R.colorSpace,$=R.format,X=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==hc&&O!==xr&&(xt.getTransfer(O)===At?($!==ai||X!==Wn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",O)),T}function Se(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Te,this.resetTextureUnits=P,this.getTextureUnits=re,this.setTextureUnits=ge,this.setTexture2D=ae,this.setTexture2DArray=J,this.setTexture3D=ne,this.setTextureCube=te,this.rebindTextures=Ye,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=pe,this.dispose=G}function w3(n,e){function t(i,r=xr){let s,o=xt.getTransfer(r);if(i===Wn)return n.UNSIGNED_BYTE;if(i===Nf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Of)return n.UNSIGNED_SHORT_5_5_5_1;if(i===b0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===w0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===S0)return n.BYTE;if(i===M0)return n.SHORT;if(i===Ja)return n.UNSIGNED_SHORT;if(i===Lf)return n.INT;if(i===Li)return n.UNSIGNED_INT;if(i===oi)return n.FLOAT;if(i===Ni)return n.HALF_FLOAT;if(i===T0)return n.ALPHA;if(i===A0)return n.RGB;if(i===ai)return n.RGBA;if(i===Br)return n.DEPTH_COMPONENT;if(i===Wr)return n.DEPTH_STENCIL;if(i===Ff)return n.RED;if(i===Uf)return n.RED_INTEGER;if(i===Xs)return n.RG;if(i===Bf)return n.RG_INTEGER;if(i===zf)return n.RGBA_INTEGER;if(i===zc||i===kc||i===Vc||i===Gc)if(o===At)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===zc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===kc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Gc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===zc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===kc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Gc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kf||i===Vf||i===Gf||i===Hf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===kf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Hf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wf||i===Xf||i===qf||i===Yf||i===jf||i===Hc||i===Zf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Wf||i===Xf)return o===At?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===qf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Yf)return s.COMPRESSED_R11_EAC;if(i===jf)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Hc)return s.COMPRESSED_RG11_EAC;if(i===Zf)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Kf||i===$f||i===Jf||i===Qf||i===ed||i===td||i===nd||i===id||i===rd||i===sd||i===od||i===ad||i===ld||i===cd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Kf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$f)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ed)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===td)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nd)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===id)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rd)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sd)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===od)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ad)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ld)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cd)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ud||i===hd||i===fd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ud)return o===At?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dd||i===pd||i===Wc||i===md)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===dd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===pd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===md)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Do?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var T3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A3=`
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

}`,J0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Sc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Wt({vertexShader:T3,fragmentShader:A3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new fs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Q0=class extends zr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new J0,g={},v=t.getContextAttributes(),y=null,S=null,b=[],w=[],x=new Oe,M=null,E=null,A=new Gn;A.viewport=new nt;let I=new Gn;I.viewport=new nt;let L=[A,I],D=new Rf,F=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ae=b[Z];return ae===void 0&&(ae=new Ga,b[Z]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(Z){let ae=b[Z];return ae===void 0&&(ae=new Ga,b[Z]=ae),ae.getGripSpace()},this.getHand=function(Z){let ae=b[Z];return ae===void 0&&(ae=new Ga,b[Z]=ae),ae.getHandSpace()};function W(Z){let ae=w.indexOf(Z.inputSource);if(ae===-1)return;let J=b[ae];J!==void 0&&(J.update(Z.inputSource,Z.frame,c||o),J.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",V);for(let Z=0;Z<b.length;Z++){let ae=w[Z];ae!==null&&(w[Z]=null,b[Z].disconnect(ae))}F=null,G=null,m.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(y),d=null,h=null,f=null,r=null,S=null,Te.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),E!==null){let Z=E.camera;Z.fov=E.fov,Z.zoom=E.zoom,Z.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",B),r.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,ne=null,te=null;v.depth&&(te=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=v.stencil?Wr:Br,ne=v.stencil?Do:Li);let le={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(le),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Pn(h.textureWidth,h.textureHeight,{format:ai,type:Wn,depthTexture:new _r(h.textureWidth,h.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let J={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,J),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Pn(d.framebufferWidth,d.framebufferHeight,{format:ai,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Te.setContext(r),Te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(Z){for(let ae=0;ae<Z.removed.length;ae++){let J=Z.removed[ae],ne=w.indexOf(J);ne>=0&&(w[ne]=null,b[ne].disconnect(J))}for(let ae=0;ae<Z.added.length;ae++){let J=Z.added[ae],ne=w.indexOf(J);if(ne===-1){for(let le=0;le<b.length;le++)if(le>=w.length){w.push(J),ne=le;break}else if(w[le]===null){w[le]=J,ne=le;break}if(ne===-1)break}let te=b[ne];te&&te.connect(J)}}function N(Z,ae){ae===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ae.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let ae=Z.near,J=Z.far;m.texture!==null&&(m.depthNear>0&&(ae=m.depthNear),m.depthFar>0&&(J=m.depthFar)),D.near=I.near=A.near=ae,D.far=I.far=A.far=J,(F!==D.near||G!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,G=D.far),D.layers.mask=Z.layers.mask|6,A.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let ne=Z.parent,te=D.cameras;N(D,ne);for(let le=0;le<te.length;le++)N(te[le],ne);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),E===null&&Z.isPerspectiveCamera&&(E={camera:Z,fov:Z.fov,zoom:Z.zoom}),P(Z,D,ne)};function P(Z,ae,J){J===null?Z.matrix.copy(ae.matrixWorld):(Z.matrix.copy(J.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ae.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ae.projectionMatrix),Z.projectionMatrixInverse.copy(ae.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ef*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Z){return g[Z]};let re=null;function ge(Z,ae){if(u=ae.getViewerPose(c||o),p=ae,u!==null){let J=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let ne=!1;J.length!==D.cameras.length&&(D.cameras.length=0,ne=!0);for(let he=0;he<J.length;he++){let Le=J[he],Ae=null;if(d!==null)Ae=d.getViewport(Le);else{let Ne=f.getViewSubImage(h,Le);Ae=Ne.viewport,he===0&&(e.setRenderTargetTextures(S,Ne.colorTexture,Ne.depthStencilTexture),e.setRenderTarget(S))}let we=L[he];we===void 0&&(we=new Gn,we.layers.enable(he),we.viewport=new nt,L[he]=we),we.matrix.fromArray(Le.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(Le.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),he===0&&(D.matrix.copy(we.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ne===!0&&D.cameras.push(we)}let te=r.enabledFeatures;if(te&&te.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let he=f.getDepthInformation(J[0]);he&&he.isValid&&he.texture&&m.init(he,r.renderState)}if(te&&te.includes("camera-access")&&_){e.state.unbindTexture(),f=i.getBinding();for(let he=0;he<J.length;he++){let Le=J[he].camera;if(Le){let Ae=g[Le];Ae||(Ae=new Sc,g[Le]=Ae);let we=f.getCameraImage(Le);Ae.sourceTexture=we}}}}for(let J=0;J<b.length;J++){let ne=w[J],te=b[J];ne!==null&&te!==void 0&&te.update(ne,ae,c||o)}re&&re(Z,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),p=null}let Te=new $y;Te.setAnimationLoop(ge),this.setAnimationLoop=function(Z){re=Z},this.dispose=function(){}}},E3=new Et,a1=new rt;a1.set(-1,0,0,0,1,0,0,0,1);function C3(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,N0(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,v,y,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),f(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,S)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),_(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===si&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===si&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),y=v.envMap,S=v.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(E3.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(a1),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=y*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===si&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function R3(n,e,t,i){let r={},s={};function o(v,y){let S=y.program;i.uniformBlockBinding(v,S,r[v.id])}function a(v,y){let S=r[v.id];S===void 0&&(p(v),S=l(v),r[v.id]=S,v.addEventListener("dispose",m));let b=y.program;i.updateUBOMapping(v,b);let w=e.render.frame;s[v.id]!==w&&(c(v),s[v.id]=w)}function l(v){let y=n.createBuffer(),S=v.__size,b=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,b),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(v){let y=r[v.id],S=v.uniforms,b=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,x=S.length;w<x;w++){let M=S[w];if(Array.isArray(M))for(let E=0,A=M.length;E<A;E++)u(M[E],w,E,b);else u(M,w,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,y,S,b){if(h(v,y,S,b)===!0){let w=v.__offset,x=v.value;if(Array.isArray(x)){let M=0;for(let E=0;E<x.length;E++){let A=x[E],I=_(A,!0);f(A,v.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,v.__data)}}function f(v,y,S){typeof v=="number"||typeof v=="boolean"?y[S]=v:v.isMatrix3?(y[S]=v.elements[0],y[S+1]=v.elements[1],y[S+2]=v.elements[2],y[S+3]=0,y[S+4]=v.elements[3],y[S+5]=v.elements[4],y[S+6]=v.elements[5],y[S+7]=0,y[S+8]=v.elements[6],y[S+9]=v.elements[7],y[S+10]=v.elements[8],y[S+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-S),S):v.toArray(y,S)}function h(v,y,S,b){let w=v.value,x=y+"_"+S;if(Array.isArray(w)){b[x]===void 0&&(b[x]=[]);let M=b[x],E=!1;for(let A=0;A<w.length;A++)d(w[A],M,A)===!0&&(E=!0);return E}return d(w,b,x)}function d(v,y,S){if(y[S]===void 0)return typeof v=="number"||typeof v=="boolean"?y[S]=v:ArrayBuffer.isView(v)?y[S]=v.slice():y[S]=v.clone(),!0;{let b=y[S];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return y[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function p(v){let y=v.uniforms,S=0,b=16;for(let x=0,M=y.length;x<M;x++){let E=Array.isArray(y[x])?y[x]:[y[x]];for(let A=0,I=E.length;A<I;A++){let L=E[A],D=Array.isArray(L.value)?L.value:[L.value],F=Array.isArray(y[x])||Array.isArray(L.value),G=S;for(let B=0,V=D.length;B<V;B++){let N=D[B],P=_(N,F),re=S%b,ge=re%P.boundary,Te=re+ge;S+=ge,Te!==0&&b-Te<P.storage&&(S+=b-Te),B===0&&(G=S),S+=P.storage}let W=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new W((S-G)/Float32Array.BYTES_PER_ELEMENT),L.__offset=G}}let w=S%b;return w>0&&(S+=b-w),v.__size=S,v.__cache={},this}function _(v,y){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):et("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(v){let y=v.target;y.removeEventListener("dispose",m),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function g(){for(let v in r)n.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:g}}var P3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xr=null;function I3(){return Xr===null&&(Xr=new gr(P3,16,16,Xs,Ni),Xr.name="DFG_LUT",Xr.minFilter=nn,Xr.magFilter=nn,Xr.wrapS=Qi,Xr.wrapT=Qi,Xr.generateMipmaps=!1,Xr.needsUpdate=!0),Xr}var bd=class{constructor(e={}){let{canvas:t=vy(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Wn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let _=d,m=new Set([zf,Bf,Uf]),g=new Set([Wn,Li,Ja,Do,Nf,Of]),v=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,w=null,x=[],M=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,L=null,D=null,F=null,G=null;this._outputColorSpace=ni;let W=0,B=0,V=null,N=-1,P=null,re=new nt,ge=new nt,Te=null,Z=new vt(0),ae=0,J=t.width,ne=t.height,te=1,le=null,Ge=null,he=new nt(0,0,J,ne),Le=new nt(0,0,J,ne),Ae=!1,we=new ks,Ne=new af,_e=!1,Y=!1,Be=new Et,st=new j,$e=new nt,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function Je(){return V===null?te:1}let z=i;function ke(C,H){return t.getContext(C,H)}let Ze,Ve,pe,ct,We,Se,R,T,O,$,X,oe,fe,q,Q,ve,Pe,U,se,xe,Me,Ee,de;try{let C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",ue,!1),z===null){let H="webgl2";if(z=ke(H,C),z===null)throw ke(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}be()}catch(C){throw t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Qe("WebGLRenderer: "+C.message),C}function be(){Ze=new GC(z),Ze.init(),Me=new w3(z,Ze),Ve=new IC(z,Ze,e,Me),pe=new M3(z,Ze),Ve.reversedDepthBuffer&&h&&pe.buffers.depth.setReversed(!0),D=z.createFramebuffer(),F=z.createFramebuffer(),G=z.createFramebuffer(),ct=new XC(z),We=new l3,Se=new b3(z,Ze,pe,We,Ve,Me,ct),R=new VC(A),T=new WA(z),Ee=new RC(z,T),O=new HC(z,T,ct,Ee),$=new YC(z,O,T,Ee,ct),U=new qC(z,Ve,Se),Q=new DC(We),X=new a3(A,R,Ze,Ve,Ee,Q),oe=new C3(A,We),fe=new u3,q=new g3(Ze),Pe=new CC(A,R,pe,$,p,l),ve=new S3(A,$,Ve),de=new R3(z,ct,Ve,pe),se=new PC(z,Ze,ct),xe=new WC(z,Ze,ct),ct.programs=X.programs,A.capabilities=Ve,A.extensions=Ze,A.properties=We,A.renderLists=fe,A.shadowMap=ve,A.state=pe,A.info=ct}_!==Wn&&(E=new ZC(_,t.width,t.height,a,r,s));let ce=new Q0(A,z);this.xr=ce,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let C=Ze.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ze.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(C){C===void 0||C===te||(te=C,this.setSize(J,ne,!1))},this.getSize=function(C){return C.set(J,ne)},this.setSize=function(C,H,ie=!0){if(ce.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}J=C,ne=H,t.width=Math.floor(C*te),t.height=Math.floor(H*te),ie===!0&&(t.style.width=C+"px",t.style.height=H+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(J*te,ne*te).floor()},this.setDrawingBufferSize=function(C,H,ie){J=C,ne=H,te=ie,t.width=Math.floor(C*ie),t.height=Math.floor(H*ie),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,C,H)},this.setEffects=function(C){if(_===Wn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let H=0;H<C.length;H++)if(C[H].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(re)},this.getViewport=function(C){return C.copy(he)},this.setViewport=function(C,H,ie,K){C.isVector4?he.set(C.x,C.y,C.z,C.w):he.set(C,H,ie,K),pe.viewport(re.copy(he).multiplyScalar(Je()).round())},this.getScissor=function(C){return C.copy(Le)},this.setScissor=function(C,H,ie,K){C.isVector4?Le.set(C.x,C.y,C.z,C.w):Le.set(C,H,ie,K),pe.scissor(ge.copy(Le).multiplyScalar(Je()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(C){pe.setScissorTest(Ae=C)},this.setOpaqueSort=function(C){le=C},this.setTransparentSort=function(C){Ge=C},this.getClearColor=function(C){return C.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,ie=!0){let K=0;if(C){let ee=!1;if(V!==null){let Ie=V.texture.format;ee=m.has(Ie)}if(ee){let Ie=V.texture.type,Xe=g.has(Ie),De=Pe.getClearColor(),Ue=Pe.getClearAlpha(),Ke=De.r,tt=De.g,_t=De.b;Xe?(v[0]=Ke,v[1]=tt,v[2]=_t,v[3]=Ue,z.clearBufferuiv(z.COLOR,0,v)):(y[0]=Ke,y[1]=tt,y[2]=_t,y[3]=Ue,z.clearBufferiv(z.COLOR,0,y))}else K|=z.COLOR_BUFFER_BIT}H&&(K|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(K|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&z.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),L=C},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),E!==null&&E.dispose(),Pe.dispose(),fe.dispose(),q.dispose(),Se.dispose(),We.dispose(),R.dispose(),$.dispose(),O.dispose(),Ee.dispose(),de.dispose(),X.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Dt),ce.removeEventListener("sessionend",Tt),xn.stop()};function me(C){C.preventDefault(),I0("WebGLRenderer: Context Lost."),I=!0}function ye(){I0("WebGLRenderer: Context Restored."),I=!1;let C=ct.autoReset,H=ve.enabled,ie=ve.autoUpdate,K=ve.needsUpdate,ee=ve.type;be(),ct.autoReset=C,ve.enabled=H,ve.autoUpdate=ie,ve.needsUpdate=K,ve.type=ee}function ue(C){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ce(C){let H=C.target;H.removeEventListener("dispose",Ce),ht(H)}function ht(C){it(C),We.remove(C)}function it(C){let H=We.get(C).programs;H!==void 0&&(H.forEach(function(ie){X.releaseProgram(ie)}),(C.isShaderMaterial||C.isNodeMaterial)&&X.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,ie,K,ee,Ie){H===null&&(H=Re);let Xe=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,De=$i(C,H,ie,K,ee);pe.setMaterial(K,Xe);let Ue=ie.index,Ke=1;if(K.wireframe===!0){if(Ue=O.getWireframeAttribute(ie),Ue===void 0)return;Ke=2}let tt=ie.drawRange,_t=ie.attributes.position,je=tt.start*Ke,mt=(tt.start+tt.count)*Ke;Ie!==null&&(je=Math.max(je,Ie.start*Ke),mt=Math.min(mt,(Ie.start+Ie.count)*Ke)),Ue!==null?(je=Math.max(je,0),mt=Math.min(mt,Ue.count)):_t!=null&&(je=Math.max(je,0),mt=Math.min(mt,_t.count));let tn=mt-je;if(tn<0||tn===1/0)return;Ee.setup(ee,K,De,ie,Ue);let Ft,Nt=se;if(Ue!==null&&(Ft=T.get(Ue),Nt=xe,Nt.setIndex(Ft)),ee.isMesh)K.wireframe===!0?(pe.setLineWidth(K.wireframeLinewidth*Je()),Nt.setMode(z.LINES)):Nt.setMode(z.TRIANGLES);else if(ee.isLine){let Bn=K.linewidth;Bn===void 0&&(Bn=1),pe.setLineWidth(Bn*Je()),ee.isLineSegments?Nt.setMode(z.LINES):ee.isLineLoop?Nt.setMode(z.LINE_LOOP):Nt.setMode(z.LINE_STRIP)}else ee.isPoints?Nt.setMode(z.POINTS):ee.isSprite&&Nt.setMode(z.TRIANGLES);if(ee.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))Nt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Bn=ee._multiDrawStarts,qe=ee._multiDrawCounts,ti=ee._multiDrawCount,wt=Ue?T.get(Ue).bytesPerElement:1,xo=We.get(K).currentProgram.getUniforms();for(let zn=0;zn<ti;zn++)xo.setValue(z,"_gl_DrawID",zn),Nt.render(Bn[zn]/wt,qe[zn])}else if(ee.isInstancedMesh)Nt.renderInstances(je,tn,ee.count);else if(ie.isInstancedBufferGeometry){let Bn=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,qe=Math.min(ie.instanceCount,Bn);Nt.renderInstances(je,tn,qe)}else Nt.render(je,tn)};function Gt(C,H,ie,K){L!==null&&C.isNodeMaterial&&L.setObject(K,C),_e===!0&&Q.setState(C,ie,!1),C.transparent===!0&&C.side===tr&&C.forceSinglePass===!1?(C.side=si,C.needsUpdate=!0,Ci(C,H,K),C.side=Gr,C.needsUpdate=!0,Ci(C,H,K),C.side=tr):Ci(C,H,K)}this.compile=function(C,H,ie=null){ie===null&&(ie=C),L!==null&&L.renderStart(C,H,ie),w=q.get(ie),w.init(H),M.push(w),ie.traverseVisible(function(ee){ee.isLight&&ee.layers.test(H.layers)&&(w.pushLight(ee),ee.castShadow&&w.pushShadow(ee))}),C!==ie&&C.traverseVisible(function(ee){ee.isLight&&ee.layers.test(H.layers)&&(w.pushLight(ee),ee.castShadow&&w.pushShadow(ee))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),Y=this.localClippingEnabled,_e=Q.init(this.clippingPlanes,Y),_e===!0&&Q.setGlobalState(this.clippingPlanes,H),L!==null&&ve.render(w.state.shadowsArray,ie,H);let K=new Set;return C.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Ie=ee.material;if(Ie)if(Array.isArray(Ie))for(let Xe=0;Xe<Ie.length;Xe++){let De=Ie[Xe];Gt(De,ie,H,ee),K.add(De)}else Gt(Ie,ie,H,ee),K.add(Ie)}),w=M.pop(),L!==null&&L.renderEnd(),K},this.compileAsync=function(C,H,ie=null){let K=this.compile(C,H,ie);return new Promise(ee=>{function Ie(){if(K.forEach(function(Xe){let Ue=We.get(Xe).currentProgram;(Ue===void 0||Ue.isReady())&&K.delete(Xe)}),K.size===0){ee(C);return}setTimeout(Ie,10)}Ze.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let dn=null;function Ht(C){dn&&dn(C)}function Dt(){xn.stop()}function Tt(){xn.start()}let xn=new $y;xn.setAnimationLoop(Ht),typeof self<"u"&&xn.setContext(self),this.setAnimationLoop=function(C){dn=C,ce.setAnimationLoop(C),C===null?xn.stop():xn.start()},ce.addEventListener("sessionstart",Dt),ce.addEventListener("sessionend",Tt),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(C,H);let ie=ce.enabled===!0&&ce.isPresenting===!0,K=E!==null&&(V===null||ie)&&E.begin(A,V);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(H),H=ce.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,H,V),w=q.get(C,M.length),w.init(H),w.state.textureUnits=Se.getTextureUnits(),M.push(w),Be.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Ne.setFromArrayCamera(H):we.setFromProjectionMatrix(Be,er,H.reversedDepth),Y=this.localClippingEnabled,_e=Q.init(this.clippingPlanes,Y),b=fe.get(C,x.length),b.init(),x.push(b),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Xe=A.xr.getDepthSensingMesh();Xe!==null&&Lt(Xe,H,-1/0,A.sortObjects)}Lt(C,H,0,A.sortObjects),b.finish(),L!==null&&L.updateLights(w.state.lightsArray),A.sortObjects===!0&&b.sort(le,Ge),Ye=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Ye&&Pe.addToRenderList(b,C),this.info.autoReset===!0&&this.info.reset(),_e===!0&&Q.beginShadows();let ee=w.state.shadowsArray;if(ve.render(ee,C,H),_e===!0&&Q.endShadows(),(K&&E.hasRenderPass())===!1){let Xe=b.opaque,De=b.transmissive;if(w.setupLights(),H.isArrayCamera){let Ue=H.cameras;if(De.length>0)for(let Ke=0,tt=Ue.length;Ke<tt;Ke++){let _t=Ue[Ke];Ei(Xe,De,C,_t)}Ye&&Pe.render(C);for(let Ke=0,tt=Ue.length;Ke<tt;Ke++){let _t=Ue[Ke];Un(b,C,_t,_t.viewport)}}else De.length>0&&Ei(Xe,De,C,H),Ye&&Pe.render(C),Un(b,C,H)}V!==null&&B===0&&(Se.updateMultisampleRenderTarget(V),Se.updateRenderTargetMipmap(V)),K&&E.end(A),C.isScene===!0&&C.onAfterRender(A,C,H),Ee.resetDefaultState(),N=-1,P=null,M.pop(),M.length>0?(w=M[M.length-1],Se.setTextureUnits(w.state.textureUnits),_e===!0&&Q.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,L!==null&&L.renderEnd()};function Lt(C,H,ie,K){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)ie=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){let Xe=H.isArrayCamera?Ne:we;if(!C.frustumCulled||C.intersectsFrustum(Xe)){K&&$e.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Be);let De=$.update(C),Ue=C.material;Ue.visible&&b.push(C,De,Ue,ie,$e.z,null,H)}}else if(C.isMesh||C.isLine||C.isPoints){let Xe=H.isArrayCamera?Ne:we;if(!C.frustumCulled||C.intersectsFrustum(Xe)){let De=$.update(C),Ue=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),$e.copy(C.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),$e.copy(De.boundingSphere.center)),$e.applyMatrix4(C.matrixWorld).applyMatrix4(Be)),Array.isArray(Ue)){let Ke=De.groups;for(let tt=0,_t=Ke.length;tt<_t;tt++){let je=Ke[tt],mt=Ue[je.materialIndex];mt&&mt.visible&&b.push(C,De,mt,ie,$e.z,je,H)}}else Ue.visible&&b.push(C,De,Ue,ie,$e.z,null,H)}}}let Ie=C.children;for(let Xe=0,De=Ie.length;Xe<De;Xe++)Lt(Ie[Xe],H,ie,K)}function Un(C,H,ie,K){let{opaque:ee,transmissive:Ie,transparent:Xe}=C;w.setupLightsView(ie),_e===!0&&Q.setGlobalState(A.clippingPlanes,ie),K&&pe.viewport(re.copy(K)),ee.length>0&&Qt(ee,H,ie),Ie.length>0&&Qt(Ie,H,ie),Xe.length>0&&Qt(Xe,H,ie),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Ei(C,H,ie,K){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[K.id]===void 0){let je=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[K.id]=new Pn(1,1,{generateMipmaps:!0,type:je?Ni:Wn,minFilter:ps,samples:Math.max(4,Ve.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let Ie=w.state.transmissionRenderTarget[K.id],Xe=K.viewport||re;Ie.setSize(Xe.z*A.transmissionResolutionScale,Xe.w*A.transmissionResolutionScale);let De=A.getRenderTarget(),Ue=A.getActiveCubeFace(),Ke=A.getActiveMipmapLevel();A.setRenderTarget(Ie),A.getClearColor(Z),ae=A.getClearAlpha(),ae<1&&A.setClearColor(16777215,.5),A.clear(),Ye&&Pe.render(ie);let tt=A.toneMapping;A.toneMapping=Hr;let _t=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),w.setupLightsView(K),_e===!0&&Q.setGlobalState(A.clippingPlanes,K),Qt(C,ie,K),Se.updateMultisampleRenderTarget(Ie),Se.updateRenderTargetMipmap(Ie),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let mt=0,tn=H.length;mt<tn;mt++){let Ft=H[mt],{object:Nt,geometry:Bn,material:qe,group:ti}=Ft;if(qe.side===tr&&Nt.layers.test(K.layers)){let wt=qe.side;qe.side=si,qe.needsUpdate=!0,pn(Nt,ie,K,Bn,qe,ti),qe.side=wt,qe.needsUpdate=!0,je=!0}}je===!0&&(Se.updateMultisampleRenderTarget(Ie),Se.updateRenderTargetMipmap(Ie))}A.setRenderTarget(De,Ue,Ke),A.setClearColor(Z,ae),_t!==void 0&&(K.viewport=_t),A.toneMapping=tt}function Qt(C,H,ie){let K=H.isScene===!0?H.overrideMaterial:null;for(let ee=0,Ie=C.length;ee<Ie;ee++){let Xe=C[ee],{object:De,geometry:Ue,group:Ke}=Xe,tt=Xe.material;tt.allowOverride===!0&&K!==null&&(tt=K),De.layers.test(ie.layers)&&pn(De,H,ie,Ue,tt,Ke)}}function pn(C,H,ie,K,ee,Ie){L!==null&&ee.isNodeMaterial&&L.setObject(C,ee),C.onBeforeRender(A,H,ie,K,ee,Ie),C.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ee.onBeforeRender(A,H,ie,K,C,Ie),ee.transparent===!0&&ee.side===tr&&ee.forceSinglePass===!1?(ee.side=si,ee.needsUpdate=!0,A.renderBufferDirect(ie,H,K,ee,C,Ie),ee.side=Gr,ee.needsUpdate=!0,A.renderBufferDirect(ie,H,K,ee,C,Ie),ee.side=tr):A.renderBufferDirect(ie,H,K,ee,C,Ie),C.onAfterRender(A,H,ie,K,ee,Ie)}function vn(C){let H=0;for(let ie of C)ie.texture!==null&&H++;return H}function Ci(C,H,ie){H.isScene!==!0&&(H=Re);let K=We.get(C),ee=w.state.lights,Ie=w.state.shadowsArray,Xe=ee.state.version,De=X.getParameters(C,ee.state,Ie,H,ie,w.state.lightProbeGridArray),Ue=X.getProgramCacheKey(De),Ke=K.programs;K.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?H.environment:null,K.fog=H.fog;let tt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;K.envMap=R.get(C.envMap||K.environment,tt),K.envMapRotation=K.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,Ke===void 0&&(C.addEventListener("dispose",Ce),Ke=new Map,K.programs=Ke,K.programVariants=new Map);let _t=Ke.get(Ue);if(_t!==void 0){if(K.currentProgram===_t&&K.lightsStateVersion===Xe)return en(C,De),_t}else De.uniforms=X.getUniforms(C),L!==null&&C.isNodeMaterial&&L.build(C,ie,De),C.onBeforeCompile(De,A),_t=X.acquireProgram(De,Ue),Ke.set(Ue,_t),K.uniforms=De.uniforms;let je=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(je.clippingPlanes=Q.uniform),en(C,De),K.needsLights=fh(C),K.lightsStateVersion=Xe,K.needsLights&&(je.ambientLightColor.value=ee.state.ambient,je.sunLights.value=ee.state.sun,je.sunLightShadows.value=ee.state.sunShadow,je.directionalLights.value=ee.state.directional,je.directionalLightShadows.value=ee.state.directionalShadow,je.spotLights.value=ee.state.spot,je.spotLightShadows.value=ee.state.spotShadow,je.rectAreaLights.value=ee.state.rectArea,je.ltc_1.value=ee.state.rectAreaLTC1,je.ltc_2.value=ee.state.rectAreaLTC2,je.pointLights.value=ee.state.point,je.pointLightShadows.value=ee.state.pointShadow,je.hemisphereLights.value=ee.state.hemi,je.sunShadowMatrix.value=ee.state.sunShadowMatrix,je.sunShadowCascade.value=ee.state.sunShadowCascade,je.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,je.spotLightMatrix.value=ee.state.spotLightMatrix,je.spotLightMap.value=ee.state.spotLightMap,je.pointShadowMatrix.value=ee.state.pointShadowMatrix),K.numLightProbeGrids=vn(w.state.lightProbeGridArray),K.currentProgram=_t,K.uniformsList=null,_t}function Ma(C,H,ie,K,ee){let Ie=We.get(C),Xe=Ie.currentProgram.id+","+K+","+ee,De=Ie.programVariants.get(Xe);return De===void 0?(De=Ci(C,H,ie),Ie.programVariants.set(Xe,De)):(Ie.currentProgram=De,Ie.uniformsList=null,Ie.outputColorSpace=K,Ie.toneMapping=ee),De}function yn(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=el.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function en(C,H){let ie=We.get(C);ie.outputColorSpace=H.outputColorSpace,ie.batching=H.batching,ie.batchingColor=H.batchingColor,ie.instancing=H.instancing,ie.instancingColor=H.instancingColor,ie.instancingMorph=H.instancingMorph,ie.skinning=H.skinning,ie.morphTargets=H.morphTargets,ie.morphNormals=H.morphNormals,ie.morphColors=H.morphColors,ie.morphTargetsCount=H.morphTargetsCount,ie.numClippingPlanes=H.numClippingPlanes,ie.numIntersection=H.numClipIntersection,ie.vertexAlphas=H.vertexAlphas,ie.vertexTangents=H.vertexTangents,ie.toneMapping=H.toneMapping}function $i(C,H,ie,K,ee){H.isScene!==!0&&(H=Re),Se.resetTextureUnits();let Ie=H.fog,Xe=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?H.environment:null,De=V===null?A.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:xt.workingColorSpace,Ue=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Ke=R.get(K.envMap||Xe,Ue),tt=K.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,_t=!!ie.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),je=!!ie.morphAttributes.position,mt=!!ie.morphAttributes.normal,tn=!!ie.morphAttributes.color,Ft=Hr;K.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ft=A.toneMapping);let Nt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Bn=Nt!==void 0?Nt.length:0,qe=We.get(K),ti=w.state.lights;if(_e===!0&&(Y===!0||C!==P)){let Bt=C===P&&K.id===N;Q.setState(K,C,Bt)}let wt=!1,xo=!1;K.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==ti.state.version||ee.isBatchedMesh&&qe.batching===!1||!ee.isBatchedMesh&&qe.batching===!0||ee.isBatchedMesh&&qe.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&qe.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&qe.instancing===!1||!ee.isInstancedMesh&&qe.instancing===!0||ee.isSkinnedMesh&&qe.skinning===!1||!ee.isSkinnedMesh&&qe.skinning===!0||ee.isInstancedMesh&&qe.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&qe.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&qe.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&qe.instancingMorph===!1&&ee.morphTexture!==null||qe.envMap!==Ke||K.fog===!0&&qe.fog!==Ie||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Q.numPlanes||qe.numIntersection!==Q.numIntersection)||qe.vertexAlphas!==tt||qe.vertexTangents!==_t||qe.morphTargets!==je||qe.morphNormals!==mt||qe.morphColors!==tn||qe.morphTargetsCount!==Bn||qe.numLightProbeGrids!==vn(w.state.lightProbeGridArray)?wt=!0:(qe.outputColorSpace!==De||qe.toneMapping!==Ft)&&(xo=!0):(wt=!0,qe.__version=K.version);let zn=qe.currentProgram;(wt===!0||xo===!0)&&(zn=xo===!0?Ma(K,H,ee,De,Ft):Ci(K,H,ee),L&&K.isNodeMaterial&&L.onUpdateProgram(K,zn,qe));let dh=!1,Ls=!1,vo=!1,St=zn.getUniforms(),An=qe.uniforms;if(pe.useProgram(zn.program)&&(dh=!0,Ls=!0,vo=!0),K.id!==N&&(N=K.id,Ls=!0),dh||P!==C){pe.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),St.setValue(z,"projectionMatrix",C.projectionMatrix),St.setValue(z,"viewMatrix",C.matrixWorldInverse);let Sn=St.map.cameraPosition;Sn!==void 0&&Sn.setValue(z,st.setFromMatrixPosition(C.matrixWorld)),Ve.logarithmicDepthBuffer&&St.setValue(z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&St.setValue(z,"isOrthographic",C.isOrthographicCamera===!0),P!==C&&(P=C,Ls=!0,vo=!0)}if(qe.needsLights&&(ti.state.sunShadowMap.length>0&&St.setValue(z,"sunShadowMap",ti.state.sunShadowMap,Se),ti.state.directionalShadowMap.length>0&&St.setValue(z,"directionalShadowMap",ti.state.directionalShadowMap,Se),ti.state.spotShadowMap.length>0&&St.setValue(z,"spotShadowMap",ti.state.spotShadowMap,Se),ti.state.pointShadowMap.length>0&&St.setValue(z,"pointShadowMap",ti.state.pointShadowMap,Se)),ee.isSkinnedMesh){St.setOptional(z,ee,"bindMatrix"),St.setOptional(z,ee,"bindMatrixInverse");let Bt=ee.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),St.setValue(z,"boneTexture",Bt.boneTexture,Se))}ee.isBatchedMesh&&(St.setOptional(z,ee,"batchingTexture"),St.setValue(z,"batchingTexture",ee._matricesTexture,Se),St.setOptional(z,ee,"batchingIdTexture"),St.setValue(z,"batchingIdTexture",ee._indirectTexture,Se),St.setOptional(z,ee,"batchingColorTexture"),ee._colorsTexture!==null&&St.setValue(z,"batchingColorTexture",ee._colorsTexture,Se));let ur=ie.morphAttributes;if((ur.position!==void 0||ur.normal!==void 0||ur.color!==void 0)&&U.update(ee,ie,zn),(Ls||qe.receiveShadow!==ee.receiveShadow)&&(qe.receiveShadow=ee.receiveShadow,St.setValue(z,"receiveShadow",ee.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&H.environment!==null&&(An.envMapIntensity.value=H.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=I3()),Ls){if(St.setValue(z,"toneMappingExposure",A.toneMappingExposure),qe.needsLights&&ec(An,vo),Ie&&K.fog===!0&&oe.refreshFogUniforms(An,Ie),oe.refreshMaterialUniforms(An,K,te,ne,w.state.transmissionRenderTarget[C.id]),qe.needsLights&&qe.numLightProbeGrids>0){let Bt=S,Sn=0;for(let Nr of w.state.lightProbeGridArray)Nr.texture!==null&&(Bt.textures[Sn]=Nr.texture,Bt.min[Sn]=Nr.boundingBox.min,Bt.max[Sn]=Nr.boundingBox.max,Bt.resolution[Sn]=Nr.resolution,Bt.intensity[Sn]=Nr.intensity,Sn++);for(let Nr in Bt)Bt[Nr].length=Sn;An.probesSH.value=Bt.textures,An.probesMin.value=Bt.min,An.probesMax.value=Bt.max,An.probesResolution.value=Bt.resolution,An.probesIntensity.value=Bt.intensity}el.upload(z,yn(qe),An,Se)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(el.upload(z,yn(qe),An,Se),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&St.setValue(z,"center",ee.center),St.setValue(z,"modelViewMatrix",ee.modelViewMatrix),St.setValue(z,"normalMatrix",ee.normalMatrix),St.setValue(z,"modelMatrix",ee.matrixWorld),K.uniformsGroups!==void 0){let Bt=K.uniformsGroups;for(let Sn=0,Nr=Bt.length;Sn<Nr;Sn++){let av=Bt[Sn];de.update(av,zn),de.bind(av,zn)}}return zn}function ec(C,H){C.ambientLightColor.needsUpdate=H,C.sunLights.needsUpdate=H,C.sunLightShadows.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function fh(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(C,H,ie){let K=We.get(C);K.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),We.get(C.texture).__webglTexture=H,We.get(C.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ie,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){let ie=We.get(C);ie.__webglFramebuffer=H,ie.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(C,H=0,ie=0){V=C,W=H,B=ie;let K=null,ee=!1,Ie=!1;if(C){let De=We.get(C);if(De.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(z.FRAMEBUFFER,De.__webglFramebuffer),re.copy(C.viewport),ge.copy(C.scissor),Te=C.scissorTest,pe.viewport(re),pe.scissor(ge),pe.setScissorTest(Te),N=-1;return}else if(De.__webglFramebuffer===void 0)Se.setupRenderTarget(C);else if(De.__hasExternalTextures)Se.rebindTextures(C,We.get(C.texture).__webglTexture,We.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let tt=C.depthTexture;if(De.__boundDepthTexture!==tt){if(tt!==null&&We.has(tt)&&(C.width!==tt.image.width||C.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(C)}}let Ue=C.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ie=!0);let Ke=We.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ke[H])?K=Ke[H][ie]:K=Ke[H],ee=!0):C.samples>0&&Se.useMultisampledRTT(C)===!1?K=We.get(C).__webglMultisampledFramebuffer:Array.isArray(Ke)?K=Ke[ie]:K=Ke,re.copy(C.viewport),ge.copy(C.scissor),Te=C.scissorTest}else re.copy(he).multiplyScalar(te).round(),ge.copy(Le).multiplyScalar(te).round(),Te=Ae;if(ie!==0&&(K=D),pe.bindFramebuffer(z.FRAMEBUFFER,K)&&pe.drawBuffers(C,K),pe.viewport(re),pe.scissor(ge),pe.setScissorTest(Te),ee){let De=We.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+H,De.__webglTexture,ie)}else if(Ie){let De=H;for(let Ue=0;Ue<C.textures.length;Ue++){let Ke=We.get(C.textures[Ue]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ue,Ke.__webglTexture,ie,De)}}else if(C!==null&&ie!==0){let De=We.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,De.__webglTexture,ie)}N=-1};function Ds(C){let H=We.get(C);return(H.__readFormat!==C.format||H.__readType!==C.type)&&(H.__readFormat=C.format,H.__readType=C.type,H.__formatReadable=Ve.textureFormatReadable(C.format),H.__typeReadable=Ve.textureTypeReadable(C.type)),H}this.readRenderTargetPixels=function(C,H,ie,K,ee,Ie,Xe,De=0){if(!(C&&C.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=We.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ue=Ue[Xe]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue){let Ke=pe.getBoundFramebuffer(z.READ_FRAMEBUFFER);pe.bindFramebuffer(z.READ_FRAMEBUFFER,Ue);try{let tt=C.textures[De],_t=tt.format,je=tt.type;C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+De);let mt=Ds(tt);if(mt.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-K&&ie>=0&&ie<=C.height-ee&&z.readPixels(H,ie,K,ee,Me.convert(_t),Me.convert(je),Ie)}finally{pe.bindFramebuffer(z.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(C,H,ie,K,ee,Ie,Xe,De=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=We.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ue=Ue[Xe]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue)if(H>=0&&H<=C.width-K&&ie>=0&&ie<=C.height-ee){let Ke=pe.getBoundFramebuffer(z.READ_FRAMEBUFFER);pe.bindFramebuffer(z.READ_FRAMEBUFFER,Ue);let tt=C.textures[De],_t=tt.format,je=tt.type;C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+De);let mt=Ds(tt);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tn=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,tn),z.bufferData(z.PIXEL_PACK_BUFFER,Ie.byteLength,z.STREAM_READ),z.readPixels(H,ie,K,ee,Me.convert(_t),Me.convert(je),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(z.READ_FRAMEBUFFER,Ke);let Ft=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Sy(z,Ft,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,tn),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ie),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(tn),z.deleteSync(Ft),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,ie=0){let K=Math.pow(2,-ie),ee=Math.floor(C.image.width*K),Ie=Math.floor(C.image.height*K),Xe=H!==null?H.x:0,De=H!==null?H.y:0;Se.setTexture2D(C,0),pe.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,ie,0,0,Xe,De,ee,Ie),pe.unbindTexture()},this.copyTextureToTexture=function(C,H,ie=null,K=null,ee=0,Ie=0){let Xe,De,Ue,Ke,tt,_t,je,mt,tn,Ft=C.isCompressedTexture?C.mipmaps[Ie]:C.image;if(ie!==null)Xe=ie.max.x-ie.min.x,De=ie.max.y-ie.min.y,Ue=ie.isBox3?ie.max.z-ie.min.z:1,Ke=ie.min.x,tt=ie.min.y,_t=ie.isBox3?ie.min.z:0;else{let St=Math.pow(2,-ee);Xe=Math.floor(C.width*St),De=Math.floor(C.height*St),C.isDataArrayTexture?Ue=Ft.depth:C.isData3DTexture?Ue=Math.floor(Ft.depth*St):Ue=1,Ke=0,tt=0,_t=0}K!==null?(je=K.x,mt=K.y,tn=K.z):(je=0,mt=0,tn=0);let Nt=Me.convert(H.format),Bn=Me.convert(H.type),qe;H.isData3DTexture?(Se.setTexture3D(H,0),qe=z.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Se.setTexture2DArray(H,0),qe=z.TEXTURE_2D_ARRAY):(Se.setTexture2D(H,0),qe=z.TEXTURE_2D),pe.activeTexture(z.TEXTURE0),pe.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,H.flipY),pe.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),pe.pixelStorei(z.UNPACK_ALIGNMENT,H.unpackAlignment);let ti=pe.getParameter(z.UNPACK_ROW_LENGTH),wt=pe.getParameter(z.UNPACK_IMAGE_HEIGHT),xo=pe.getParameter(z.UNPACK_SKIP_PIXELS),zn=pe.getParameter(z.UNPACK_SKIP_ROWS),dh=pe.getParameter(z.UNPACK_SKIP_IMAGES);pe.pixelStorei(z.UNPACK_ROW_LENGTH,Ft.width),pe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ft.height),pe.pixelStorei(z.UNPACK_SKIP_PIXELS,Ke),pe.pixelStorei(z.UNPACK_SKIP_ROWS,tt),pe.pixelStorei(z.UNPACK_SKIP_IMAGES,_t);let Ls=C.isDataArrayTexture||C.isData3DTexture,vo=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){let St=We.get(C),An=We.get(H),ur=We.get(St.__renderTarget),Bt=We.get(An.__renderTarget);pe.bindFramebuffer(z.READ_FRAMEBUFFER,ur.__webglFramebuffer),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Sn=0;Sn<Ue;Sn++)Ls&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,We.get(C).__webglTexture,ee,_t+Sn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,We.get(H).__webglTexture,Ie,tn+Sn)),z.blitFramebuffer(Ke,tt,Ke+Xe,tt+De,je,mt,je+Xe,mt+De,z.DEPTH_BUFFER_BIT,z.NEAREST);pe.bindFramebuffer(z.READ_FRAMEBUFFER,null),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(ee!==0||C.isRenderTargetTexture||We.has(C)){let St=We.get(C),An=We.get(H);pe.bindFramebuffer(z.READ_FRAMEBUFFER,F),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,G);for(let ur=0;ur<Ue;ur++)Ls?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,St.__webglTexture,ee,_t+ur):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,St.__webglTexture,ee),vo?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,An.__webglTexture,Ie,tn+ur):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,An.__webglTexture,Ie),ee!==0?z.blitFramebuffer(Ke,tt,Ke+Xe,tt+De,je,mt,je+Xe,mt+De,z.COLOR_BUFFER_BIT,z.NEAREST):vo?z.copyTexSubImage3D(qe,Ie,je,mt,tn+ur,Ke,tt,Xe,De):z.copyTexSubImage2D(qe,Ie,je,mt,Ke,tt,Xe,De);pe.bindFramebuffer(z.READ_FRAMEBUFFER,null),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else vo?C.isDataTexture||C.isData3DTexture?z.texSubImage3D(qe,Ie,je,mt,tn,Xe,De,Ue,Nt,Bn,Ft.data):H.isCompressedArrayTexture?z.compressedTexSubImage3D(qe,Ie,je,mt,tn,Ft.width,Ft.height,Ue,Nt,Ft.data):z.texSubImage3D(qe,Ie,je,mt,tn,Xe,De,Ue,Nt,Bn,Ft):C.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ie,je,mt,Xe,De,Nt,Bn,Ft.data):C.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ie,je,mt,Ft.width,Ft.height,Nt,Ft.data):z.texSubImage2D(z.TEXTURE_2D,Ie,je,mt,Xe,De,Nt,Bn,Ft);pe.pixelStorei(z.UNPACK_ROW_LENGTH,ti),pe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,wt),pe.pixelStorei(z.UNPACK_SKIP_PIXELS,xo),pe.pixelStorei(z.UNPACK_SKIP_ROWS,zn),pe.pixelStorei(z.UNPACK_SKIP_IMAGES,dh),Ie===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&z.generateMipmap(qe),pe.unbindTexture()},this.initRenderTarget=function(C){We.get(C).__webglFramebuffer===void 0&&Se.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Se.setTextureCube(C,0):C.isData3DTexture?Se.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Se.setTexture2DArray(C,0):Se.setTexture2D(C,0),pe.unbindTexture()},this.resetState=function(){W=0,B=0,V=null,pe.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return er}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};ot.shadowmap_pars_fragment=`
float sombraAMano(sampler2D m, vec2 t, vec2 uv, float z){
  vec2 p = uv * t, b = floor(p), f = p - b; ivec2 tope = ivec2(t) - 1; float s = 0.0;
  vec3 wx = vec3(0.5 * (1.0 - f.x) * (1.0 - f.x), 0.75 - (f.x - 0.5) * (f.x - 0.5), 0.5 * f.x * f.x), wy = vec3(0.5 * (1.0 - f.y) * (1.0 - f.y), 0.75 - (f.y - 0.5) * (f.y - 0.5), 0.5 * f.y * f.y);
  for (int j = 0; j < 3; j++) for (int i = 0; i < 3; i++) s += wx[i] * wy[j] * step(z, texelFetch(m, clamp(ivec2(b) + ivec2(i, j) - 1, ivec2(0), tope), 0).r);
  return s;
}
`+ot.shadowmap_pars_fragment.replace(/float depth = textureLod\( shadowMap, shadowCoord\.xy, 0\.0 \)\.r;[\s\S]*?#endif/,"shadow = sombraAMano( shadowMap, shadowMapSize, shadowCoord.xy, shadowCoord.z );");var D3=n=>{let e=new vt(n);return new j(e.r,e.g,e.b)},Zc=new gr(new Uint8Array([255,255,255,255]),1,1);Zc.needsUpdate=!0;var lt={uTiempo:{value:0},uBlanco:{value:D3("#ffffff")},uBruma:{value:new nt(60,190,0,0)},uFoco:{value:new nt(0,0,40,40)},uFocoF:{value:new Oe(0,30)},uSol:{value:new j(-.52,.74,.43).normalize()},uSolC:{value:new j(.6,.565,.51)},uAmbA:{value:new j(.64,.695,.765)},uAmbB:{value:new j(.56,.61,.69)},uAtlas:{value:Zc},uMascara:{value:Zc},uRes:{value:new Oe(1,1)},uReflejo:{value:Zc},uReflejoF:{value:0},uPuntero:{value:new nt(0,0,0,0)},uAuto:{value:[new nt(0,999,1,0),new nt(0,999,1,0),new nt(0,999,1,0),new nt(0,999,1,0),new nt(0,999,1,0),new nt(0,999,1,0)]},uOnda:{value:new nt(0,0,0,0)},uPlano:{value:Zc},uPlanoR:{value:new nt(-120,-420,240,520)},uLote:{value:new nt(0,9999,1,1)},uAltura:{value:0},uLoteF:{value:0},uRed:{value:new nt(0,0,0,0)},uMar:{value:.34},uReticula:{value:new nt(0,0,24,1)},uPix:{value:1},uEspejo:{value:0}},vr=(n,e=!0)=>{let t=e?_d.clone(Fe.lights):{};return Object.assign(t,lt,n),t},yr=`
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
`;var at={LISO:0,LAMINA:1,PANEL:2,PUNTOS:3,CORTINA:4,CUBIERTA:5,RIESGO:6,VENTANA:7,TRAILER:8,RACK:9,CARTON:10,CALCA:11,ASFALTO:12},k={tinta:"#12243b",tinta2:"#1d3654",noche:"#0b1726",acero:"#8294a8",aceroClaro:"#b9c4d0",blanco:"#f5f8fb",hueso:"#e6ebf1",concreto:"#cdd6e0",amarillo:"#ffc20e",ambar:"#ffb000",luz:"#fff1cf",vidrio:"#9fb6cc",goma:"#16202c",azul:"#1f6fd6",madera:"#d9b27c",naranja:"#ff8a1f"},L3=n=>{let e=parseInt(n.slice(1),16);return[e>>16&255,e>>8&255,e&255]},l1={},il=n=>l1[n]||(l1[n]=L3(n));function c1(n,e){if(!e||n<1.6)return[0,n];let t=[0,.3,.9].filter(a=>a<n/2),i=t[t.length-1],r=n-i,s=Math.max(1,Math.round((r-i)/e)),o=[...t];for(let a=1;a<s;a++)o.push(i+(r-i)*a/s);for(let a=t.length-1;a>=0;a--)o.push(n-t[a]);return o}var rn=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.m=[],this.k=[],this.i=[],this.nv=0,this.parte=0,this.pivotes=[],this.T=[1,0,0,0,0,1,0,0,0,0,1,0],this.pila=[],this.voltea=!1}dentro({x:e=0,y:t=0,z:i=0,ry:r=0,rx:s=0,rz:o=0,sx:a=1,sy:l=1,sz:c=1},u){this.pila.push([this.T,this.voltea]);let f=this.T,h=Math.cos(r),d=Math.sin(r),p=Math.cos(s),_=Math.sin(s),m=Math.cos(o),g=Math.sin(o),v=[h*m+d*_*g,-h*g+d*_*m,d*p,p*g,p*m,-_,-d*m+h*_*g,d*g+h*_*m,h*p],y=[v[0]*a,v[1]*l,v[2]*c,e,v[3]*a,v[4]*l,v[5]*c,t,v[6]*a,v[7]*l,v[8]*c,i],S=new Array(12);for(let b=0;b<3;b++)for(let w=0;w<4;w++)S[b*4+w]=f[b*4]*y[w]+f[b*4+1]*y[4+w]+f[b*4+2]*y[8+w]+(w===3?f[b*4+3]:0);return this.T=S,a*l*c<0&&(this.voltea=!this.voltea),u(this),[this.T,this.voltea]=this.pila.pop(),this}pieza(e,t){if(this.parte=e,t){let i=this.T,[r,s,o]=t;this.pivotes[e]=[i[0]*r+i[1]*s+i[2]*o+i[3],i[4]*r+i[5]*s+i[6]*o+i[7],i[8]*r+i[9]*s+i[10]*o+i[11]]}return this}v(e,t,i,r,s,o,a,l,c){let u=this.T,f=c._c;this.p.push(u[0]*e+u[1]*t+u[2]*i+u[3],u[4]*e+u[5]*t+u[6]*i+u[7],u[8]*e+u[9]*t+u[10]*i+u[11]);let h=u[0]*r+u[1]*s+u[2]*o,d=u[4]*r+u[5]*s+u[6]*o,p=u[8]*r+u[9]*s+u[10]*o,_=Math.hypot(h,d,p)||1;return this.n.push(h/_,d/_,p/_),this.u.push(a,l),this.c.push(f[0],f[1],f[2]),this.m.push(c.p||0,Math.round((c.e||0)*255),Math.round((c.g===void 0?.25:c.g)*255),c.q||0),this.k.push(this.parte),this.nv++}tri(e,t,i){this.voltea?this.i.push(e,i,t):this.i.push(e,t,i)}cuad(e,t,i,r,s={}){s._c=il(s.c||k.blanco);let o=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],a=[r[0]-e[0],r[1]-e[1],r[2]-e[2]],l=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]],c=Math.hypot(...l)||1;l=l.map(v=>v/c);let u=Math.hypot(...o),f=Math.hypot(...a),h=s.cu||c1(u,s.seg),d=s.cv||c1(f,s.seg),p=s.u0||0,_=s.v0||0,m=this.nv,g=h.length;for(let v of d){let y=v/f;for(let S of h){let b=S/u,w=(1-y)*((1-b)*e[0]+b*t[0])+y*((1-b)*r[0]+b*i[0]),x=(1-y)*((1-b)*e[1]+b*t[1])+y*((1-b)*r[1]+b*i[1]),M=(1-y)*((1-b)*e[2]+b*t[2])+y*((1-b)*r[2]+b*i[2]);this.v(w,x,M,l[0],l[1],l[2],p+(s.ui||this.voltea&&s.p===at.PUNTOS?u-S:S),_+v,s)}}for(let v=0;v<d.length-1;v++)for(let y=0;y<g-1;y++){let S=m+v*g+y,b=S+1,w=S+g,x=w+1;y+v&1?(this.tri(S,b,w),this.tri(b,x,w)):(this.tri(S,b,x),this.tri(S,x,w))}return this}calca(e,t,i,r,s,o={}){o={g:.2,...o,p:at.CALCA},o._c=il(o.c||k.blanco);let a=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],l=[r[0]-e[0],r[1]-e[1],r[2]-e[2]],c=[a[1]*l[2]-a[2]*l[1],a[2]*l[0]-a[0]*l[2],a[0]*l[1]-a[1]*l[0]],[u,f]=this.voltea?[s[2],s[0]]:[s[0],s[2]],h=this.nv;return this.v(...e,...c,u,s[1],o),this.v(...t,...c,f,s[1],o),this.v(...i,...c,f,s[3],o),this.v(...r,...c,u,s[3],o),this.tri(h,h+1,h+2),this.tri(h,h+2,h+3),this}caja(e,t,i,r,s,o,a={}){r<e&&([e,r]=[r,e]),s<t&&([t,s]=[s,t]),o<i&&([i,o]=[o,i]);let l=a.caras||"xXyYzZ",c=u=>({...a,...a[u]||{}});return l.includes("Z")&&this.cuad([e,t,o],[r,t,o],[r,s,o],[e,s,o],c("Z")),l.includes("z")&&this.cuad([r,t,i],[e,t,i],[e,s,i],[r,s,i],c("z")),l.includes("X")&&this.cuad([r,t,o],[r,t,i],[r,s,i],[r,s,o],c("X")),l.includes("x")&&this.cuad([e,t,i],[e,t,o],[e,s,o],[e,s,i],c("x")),l.includes("Y")&&this.cuad([e,s,o],[r,s,o],[r,s,i],[e,s,i],c("Y")),l.includes("y")&&this.cuad([e,t,i],[r,t,i],[r,t,o],[e,t,o],c("y")),this}viga(e,t,i,r,s={}){let o=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],a=Math.hypot(...o),l=o.map(_=>_/a),c=Math.abs(l[1])>.95?[0,0,1]:[0,1,0],u=[c[1]*l[2]-c[2]*l[1],c[2]*l[0]-c[0]*l[2],c[0]*l[1]-c[1]*l[0]],f=Math.hypot(...u);u=u.map(_=>_/f),c=[l[1]*u[2]-l[2]*u[1],l[2]*u[0]-l[0]*u[2],l[0]*u[1]-l[1]*u[0]];let h=(_,m,g)=>[_[0]+u[0]*m*i/2+c[0]*g*r/2,_[1]+u[1]*m*i/2+c[1]*g*r/2,_[2]+u[2]*m*i/2+c[2]*g*r/2],d=[h(e,-1,-1),h(e,1,-1),h(e,1,1),h(e,-1,1)],p=[h(t,-1,-1),h(t,1,-1),h(t,1,1),h(t,-1,1)];return this.cuad(p[1],d[1],d[2],p[2],s),this.cuad(d[0],p[0],p[3],d[3],s),this.cuad(d[3],p[3],p[2],d[2],s),this.cuad(d[1],p[1],p[0],d[0],s),s.abierta||(this.cuad(p[0],p[1],p[2],p[3],s),this.cuad(d[1],d[0],d[3],d[2],s)),this}cil(e,t,i,r,s,o="y",a=12,l={},c=r){l._c=il(l.c||k.blanco);let u=(_,m,g)=>o==="y"?[e+m,t+_,i+g]:o==="x"?[e+_,t+g,i+m]:[e+g,t+m,i+_],f=(_,m)=>o==="y"?[_,0,m]:o==="x"?[0,m,_]:[m,_,0],h=l.cv||[0,s],d=this.nv,p=a+1;for(let _ of h)for(let m=0;m<p;m++){let g=m/a*Math.PI*2,v=r+(c-r)*_/s,y=Math.cos(g),S=Math.sin(g);this.v(...u(_,y*v,S*v),...f(y,S),m/a*2*Math.PI*r,_,l)}for(let _=0;_<h.length-1;_++)for(let m=0;m<a;m++){let g=d+_*p+m,v=g+1,y=g+p,S=y+1;this.tri(g,y,v),this.tri(v,y,S)}if(l.tapas!==!1)for(let[_,m,g]of[[0,r,-1],[s,c,1]]){if(m<1e-4)continue;let v={...l,...l.tapa||{}};v._c=il(v.c||k.blanco);let y=o==="y"?[0,g,0]:o==="x"?[g,0,0]:[0,0,g],S=this.v(...u(_,0,0),...y,0,0,v),b=this.nv;for(let w=0;w<p;w++){let x=w/a*Math.PI*2;this.v(...u(_,Math.cos(x)*m,Math.sin(x)*m),...y,Math.cos(x)*m,Math.sin(x)*m,v)}for(let w=0;w<a;w++)g>0?this.tri(S,b+w+1,b+w):this.tri(S,b+w,b+w+1)}return this}perfil(e,t,i,r,s={},o=null){let l=hs.area(e.map(f=>new Oe(f[0],f[1])))<0,c=(f,h)=>{let[d,p]=e[f],_=o?h*o[f]:h<0?i:r;return t==="zy"?[_,p,d]:[d,p,_]},u=hs.triangulateShape(e.map(f=>new Oe(f[0],f[1])),[]);for(let f of[-1,1]){let h={...s,...s.lado||{}};if(h._c=il(h.c||k.blanco),h.oculto)continue;let d=t==="zy"?[f,0,0]:[0,0,f],p=this.nv;e.forEach((_,m)=>this.v(...c(m,f),...d,_[0],_[1],h));for(let[_,m,g]of u)(t==="zy"?f<0:f>0)?this.tri(p+_,p+m,p+g):this.tri(p+_,p+g,p+m)}if(s.canto!==!1){let f=e.length,h=[...Array(f).keys()];l&&h.reverse();for(let d=0;d<f;d++){let p=h[d],_=h[(d+1)%f],m={...s,...s.cantos&&s.cantos[l?_:p]||{}};m.oculto||(t==="zy"?this.cuad(c(p,-1),c(p,1),c(_,1),c(_,-1),{...m,seg:s.seg}):this.cuad(c(p,-1),c(_,-1),c(_,1),c(p,1),{...m,seg:s.seg}))}}return this}esfera(e,t,i,r,s={},o=12,a=8,l=0,c=1){s._c=il(s.c||k.blanco);let u=this.nv;for(let f=0;f<=a;f++)for(let h=0;h<=o;h++){let d=(l+(c-l)*f/a)*Math.PI,p=h/o*Math.PI*2,_=Math.sin(d)*Math.cos(p),m=Math.cos(d),g=Math.sin(d)*Math.sin(p);this.v(e+_*r,t+m*r,i+g*r,_,m,g,h,f,s)}for(let f=0;f<a;f++)for(let h=0;h<o;h++){let d=u+f*(o+1)+h,p=d+1,_=d+o+1,m=_+1;this.tri(d,p,_),this.tri(p,m,_)}return this}geometria(e=!1,t=null){let i=new xi,r=this.nv;i.setAttribute("position",new jt(new Float32Array(this.p),3));let s=new Int8Array(r*4);for(let a=0;a<r;a++)for(let l=0;l<3;l++)s[a*4+l]=Math.round(this.n[a*3+l]*127);i.setAttribute("normal",new jt(s,4,!0)),i.setAttribute("aUv",new jt(new Float32Array(this.u),2));let o=new Uint8Array(r*4);for(let a=0;a<r;a++)o[a*4]=this.c[a*3],o[a*4+1]=this.c[a*3+1],o[a*4+2]=this.c[a*3+2],o[a*4+3]=t?t[a]:255;return i.setAttribute("aCol",new jt(o,4,!0)),i.setAttribute("aMat",new jt(new Uint8Array(this.m),4,!1)),e&&i.setAttribute("aPieza",new jt(new Float32Array(this.k),1)),i.setIndex(new jt(r>65535?new Uint32Array(this.i):new Uint16Array(this.i),1)),i.computeBoundingSphere(),i}};var Fi=48,Ui=56,eg=13,Kc=1.25,qn=14,cn=[12.2,46.6],Sr=[15,19.7,24.4,29.1,33.8,38.5,43.2],Mt={};function u1(n,e,t,{hoja:i=!0,hueco:r=!1}={}){let s={c:k.goma,g:.08,seg:0};n.caja(e-1.95,0,0,e-1.47,3.95,.62,s),n.caja(e+1.47,0,0,e+1.95,3.95,.62,s),n.caja(e-1.95,3.35,0,e+1.95,4.05,.74,s),n.caja(e-1.98,0,.3,e-1.9,3.95,.66,{c:k.amarillo,g:.2}),n.caja(e+1.9,0,.3,e+1.98,3.95,.66,{c:k.amarillo,g:.2}),i&&n.cuad([e-1.47,0,.07],[e+1.47,0,.07],[e+1.47,3.36,.07],[e-1.47,3.36,.07],{c:k.hueso,p:at.CORTINA,g:.35}),n.caja(e-1.35,-.55,0,e-.95,-.02,.22,{c:k.amarillo}),n.caja(e+.95,-.55,0,e+1.35,-.02,.22,{c:k.amarillo}),r||n.caja(e-.9,-.1,0,e+.9,-.02,.34,{c:k.acero}),n.caja(e-.42,4.72,0,e+.42,4.86,.5,{c:k.tinta}),n.caja(e-.36,4.66,.08,e+.36,4.72,.46,{c:k.luz,e:1}),Mt.num&&(n.caja(e-.46,5.35,0,e+.46,6.27,.05,{c:k.amarillo}),n.calca([e-.46,5.35,.06],[e+.46,5.35,.06],[e+.46,6.27,.06],[e-.46,6.27,.06],Mt.num[t],{c:k.amarillo}))}function h1(n,e=cn[0],t=cn[1],i=null){let r=qn,s=Kc,o={c:"#e9edf2",p:at.ASFALTO,g:.1,seg:2.4};n.cuad([e,-s,0],[e,0,r],[t,0,r],[t,-s,0],o),i&&i("fosa",0,[0,0,0]),n.cuad([e,-s,0],[t,-s,0],[t,0,0],[e,0,0],{c:k.concreto,seg:2.4}),n.cuad([e,-s,r],[e,-s,0],[e,0,0],[e,0,r],{c:k.concreto,seg:2.4}),n.cuad([t,-s,0],[t,-s,r],[t,0,r],[t,0,0],{c:k.concreto,seg:2.4}),i&&i("baranda",0,[(e+t)/2,0,r/2]);for(let a of[e-.18,t+.18]){n.caja(a-.18,0,0,a+.18,.42,r+.3,{c:k.amarillo,p:at.RIESGO,q:12,seg:0,g:.2});for(let l=.6;l<r;l+=2.2)n.caja(a-.04,.42,l-.04,a+.04,1.32,l+.04,{c:k.amarillo});n.caja(a-.04,1.26,.4,a+.04,1.34,r-.4,{c:k.amarillo}),n.caja(a-.03,.84,.4,a+.03,.9,r-.4,{c:k.amarillo})}}function Oi(n,e,t,i,r=0,{casco:s=!0,chaleco:o=!0,sentada:a=!1}={}){n.dentro({x:e,y:t,z:i,ry:r},()=>{let l=a?.45:.86;a||(n.cil(-.1,0,0,.085,.86,"y",6,{c:k.tinta}),n.cil(.1,0,.04,.085,.86,"y",6,{c:k.tinta})),n.cil(0,l,0,.19,.6,"y",8,{c:o?k.amarillo:k.acero},.235),n.cil(-.27,l+.08,0,.06,.5,"y",6,{c:o?k.tinta2:k.acero}),n.cil(.27,l+.08,0,.06,.5,"y",6,{c:o?k.tinta2:k.acero}),n.esfera(0,l+.76,0,.125,{c:"#c99a78"},8,6),s&&(n.esfera(0,l+.79,0,.155,{c:k.blanco,g:.5},8,4,0,.5),n.cil(0,l+.78,.03,.19,.03,"y",8,{c:k.blanco}))})}function f1(n,e,t=null){let i=t||(()=>{}),r=-1.9,s=11,o=1.9,a=-13.6,l=9.8,c=4.7,u={c:k.blanco,g:.3,seg:2.6};i("oficina",.95,[4.5,l,-6]),n.caja(r-.7,l-.62,a-.3,s+.3,l,o+.7,u),n.caja(r-.7,l,a-.3,r-.45,l+.35,o+.7,u),n.caja(r-.45,l,o+.45,s+.3,l+.35,o+.7,u),n.caja(r-.7,l-.74,a-.3,r-.58,l-.62,o+.7,{c:k.amarillo}),n.caja(r-.7,l-.74,o+.58,s+.3,l-.62,o+.7,{c:k.amarillo}),i("oficina",.4,[4.5,c,-6]),n.caja(r-.16,c-.42,a,s,c,o+.16,u),i("oficina",0,[4.5,0,-6]),n.caja(r-.3,0,a,s,.22,o+.3,{c:k.concreto,seg:2.6}),i("oficina",.2,[4.5,0,-6]);let f={c:"#eef2f6",seg:2.6,e:.28},h=l-.62;n.cuad([5.2,.22,a+.1],[5.2,.22,-4.4],[5.2,h,-4.4],[5.2,h,a+.1],{...f,ui:1}),n.cuad([5.2,.22,-4.4],[s-.1,.22,-4.4],[s-.1,h,-4.4],[5.2,h,-4.4],f),n.cuad([r,.22,a+.1],[5.2,.22,a+.1],[5.2,h,a+.1],[r,h,a+.1],f),n.cuad([s-.1,.22,-4.4],[s-.1,.22,o],[s-.1,h,o],[s-.1,h,-4.4],{...f,ui:1});for(let m of[c-.44,h-.02])for(let g=a+1.6;g<o-.6;g+=2.4)n.caja(r+.9,m-.05,g,4.6,m,g+.28,{c:k.luz,e:1,caras:"yxXzZ"});for(let m of[c-.44,h-.02])for(let g=6.4;g<s-.8;g+=2.2)n.caja(g,m-.05,-3.4,g+.28,m,o-.7,{c:k.luz,e:1,caras:"yxXzZ"});i("oficina",.7,[4.5,.2,-6]);let d=(m,g,v,y)=>n.dentro({x:m,y:g,z:v,ry:y},()=>{n.caja(-.8,.7,-.38,.8,.76,.38,{c:k.madera,e:.15}),n.caja(-.74,0,-.34,-.68,.7,.34,{c:k.tinta}),n.caja(.68,0,-.34,.74,.7,.34,{c:k.tinta}),n.caja(-.34,.86,-.2,.34,1.28,-.16,{c:k.tinta}),n.caja(-.3,.9,-.16,.3,1.24,-.15,{c:"#bfe0ff",e:1}),n.caja(-.26,.42,.5,.26,.5,1,{c:k.tinta2}),n.caja(-.26,.5,.94,.26,1.06,1,{c:k.tinta2})});for(let[m,g]of[[c,0],[.22,1]]){for(let v=0;v<4;v++)d(.2+v%2*2.6,m,-11+Math.floor(v/2)*4.2+g,v%2?0:Math.PI);for(let v=0;v<2;v++)d(6.8+v*2.4,m,-1.4,Math.PI/2)}Oi(n,3.6,c,-4.6,1.9,{casco:!1,chaleco:!1}),Oi(n,1.2,c,.7,2.6,{casco:!0}),Oi(n,8.6,c,.5,.3,{casco:!1,chaleco:!1}),Oi(n,4.4,.22,-8.4,-1.2,{casco:!1,chaleco:!1}),i("oficina",.55,[4.5,0,-6]);let p={c:k.noche,g:.4};for(let m=a;m<=o+.01;m+=(o-a)/9)n.caja(r-.07,.22,m-.05,r+.07,h,m+.05,p);for(let m=0;m<=7;m++){let g=r+(s-r)*m/7;n.caja(g-.05,.22,o-.07,g+.05,h,o+.07,p)}for(let m of[2.9,c+2.7])n.caja(r-.05,m,a,r+.05,m+.08,o,p),n.caja(r,m,o-.05,s,m+.08,o+.05,p);n.caja(r-1.9,0,-8.6,r,.12,-3.6,{c:k.concreto});let _=(m,g,v,y)=>{n.caja(r-.75,m,g,r-.05,v,y,{c:k.blanco,g:.3}),n.caja(r-.78,m,g,r-.75,v,y,{c:k.amarillo})};_(.12,-8,3.4,-7.8),_(.12,-4.4,3.4,-4.2),_(3.4,-8,3.62,-4.2),i("oficina",.8,[4.5,0,-6]),e&&(e.cuad([r,.22,a],[r,.22,o],[r,h,o],[r,h,a],{}),e.cuad([r,.22,o],[s,.22,o],[s,h,o],[r,h,o],{}))}function N3(n,e=12.25,t=null){[[12.6,-9.2],[35,-20.8],[23.8,-40.2],[35,-48]].forEach(([i,r],s)=>{t&&t("equipo",s/3,[i,e,r]),n.caja(i-1.6,e+.3,r-1.1,i+1.6,e+1.9,r+1.1,{c:k.aceroClaro,p:at.PANEL,q:11,g:.3}),n.cil(i-.7,e+1.9,r,.52,.16,"y",14,{c:k.tinta}),n.cil(i+.7,e+1.9,r,.52,.16,"y",14,{c:k.tinta}),n.caja(i-1.4,e,r-.9,i+1.4,e+.3,r+.9,{c:k.tinta})})}var Ys=Array.from({length:8},(n,e)=>-.6-e*7.8286),js=[.6,16.2,31.8,47.4];function Ad(n,e,{reg:t=null,numero:i=0}={}){let r=Fi,s=Ui,o=!!t,a=t||(()=>{}),l=3,c={c:k.tinta2,g:.5,seg:l},u={c:"#eef2f6",g:.15,p:at.LAMINA,q:10,seg:l},f={c:k.concreto};o&&O3(n,a);for(let v=0;v<6;v++){let y=-14-v*7,S=y-7;a("bulevar",v/5,[0,0,(y+S)/2]),n.caja(-.14,0,S,0,1.2,y,{c:k.concreto,p:at.PANEL,q:70,seg:l,caras:"xYz"}),n.cuad([0,1.2,S],[0,1.2,y],[0,10.2,y],[0,10.2,S],{...c,p:at.PUNTOS,u0:S+s}),n.cuad([.12,10.2,S],[.12,10.2,y],[.12,11.45,y],[.12,11.45,S],{c:k.tinta,p:at.VENTANA,q:16,g:.8,u0:S+s}),o&&(n.cuad([.3,0,y],[.3,0,S],[.3,11.45,S],[.3,11.45,y],{...u,u0:-y}),n.cuad([0,0,y],[.3,0,y],[.3,11.45,y],[0,11.45,y],f),n.cuad([.3,0,S],[0,0,S],[0,11.45,S],[.3,11.45,S],f))}a("bulevar",.05,[0,9.2,-7]),n.cuad([0,9.2,-14],[0,9.2,0],[0,10.2,0],[0,10.2,-14],c),n.cuad([.12,10.2,-14],[.12,10.2,0],[.12,11.45,0],[.12,11.45,-14],{c:k.tinta,p:at.VENTANA,q:16,g:.8,u0:s-14});let h={c:k.hueso,p:at.PANEL,q:47,seg:0};[[11,12.65,0],...Sr.map((v,y)=>[v-2.35,v+2.35,y+1]),[45.55,r,0]].forEach(([v,y,S],b)=>{a("frente",b/8,[(v+y)/2,0,0]);let w={...h,u0:v-12.65};if(!S)n.cuad([v,0,0],[y,0,0],[y,5,0],[v,5,0],w),o&&n.cuad([y,0,-.25],[v,0,-.25],[v,5,-.25],[y,5,-.25],u);else{let x=Sr[S-1],M=3.36,E=1.47;n.cuad([v,0,0],[x-E,0,0],[x-E,5,0],[v,5,0],w),n.cuad([x+E,0,0],[y,0,0],[y,5,0],[x+E,5,0],{...w,u0:w.u0+2.35+E}),n.cuad([x-E,M,0],[x+E,M,0],[x+E,5,0],[x-E,5,0],{...w,u0:w.u0+2.35-E,v0:M}),o&&(n.cuad([x-E,0,-.25],[v,0,-.25],[v,5,-.25],[x-E,5,-.25],u),n.cuad([y,0,-.25],[x+E,0,-.25],[x+E,5,-.25],[y,5,-.25],u),n.cuad([x+E,M,-.25],[x-E,M,-.25],[x-E,5,-.25],[x+E,5,-.25],u),n.cuad([x-E,0,0],[x-E,0,-.25],[x-E,M,-.25],[x-E,M,0],{c:k.amarillo}),n.cuad([x+E,0,-.25],[x+E,0,0],[x+E,M,0],[x+E,M,-.25],{c:k.amarillo}),n.cuad([x-E,M,-.25],[x+E,M,-.25],[x+E,M,0],[x-E,M,0],{c:k.tinta}))}});for(let v=0;v<5;v++){let y=11+v*7.4,S=y+7.4;if(a("alto",v/4,[(y+S)/2,5,0]),n.cuad([y,5,0],[S,5,0],[S,10.2,0],[y,10.2,0],{...c,p:at.LAMINA,u0:v*7.4}),n.cuad([y,10.2,-.12],[S,10.2,-.12],[S,11.45,-.12],[y,11.45,-.12],{c:k.tinta,p:at.VENTANA,q:16,g:.8,u0:y}),n.caja(y,4.88,0,S,5.02,.16,{c:k.amarillo}),o&&(n.cuad([S,5,-.25],[y,5,-.25],[y,11.45,-.25],[S,11.45,-.25],u),n.cuad([S,5,0],[S,5,-.25],[S,11.45,-.25],[S,11.45,0],f),n.cuad([y,5,-.25],[y,5,0],[y,11.45,0],[y,11.45,-.25],f)),!o&&v===1&&Mt.logoB&&n.calca([19.6,6,.03],[31,6,.03],[31,9.65,.03],[19.6,9.65,.03],Mt.logoB,{c:k.tinta2,g:.4,q:1}),o&&(v===1||v===2)){let b=v===1?0:1;if(Mt.logoB){let w=19.6+b*0,x=Mt.logoB,M=x[0]+(x[2]-x[0])*((25.8-19.6)/11.4);b?n.calca([25.8,6,.03],[31,6,.03],[31,9.65,.03],[25.8,9.65,.03],[M,x[1],x[2],x[3]],{c:k.tinta2,g:.4,q:1}):n.calca([19.6,6,.03],[25.8,6,.03],[25.8,9.65,.03],[19.6,9.65,.03],[x[0],x[1],M,x[3]],{c:k.tinta2,g:.4,q:1})}}}a("alto",0,[5.5,9.2,0]),n.cuad([0,9.2,0],[11,9.2,0],[11,10.2,0],[0,10.2,0],{...c,p:at.LAMINA}),n.cuad([0,10.2,-.12],[11,10.2,-.12],[11,11.45,-.12],[0,11.45,-.12],{c:k.tinta,p:at.VENTANA,q:16,g:.8});for(let v=0;v<7;v++){let y=-v*8,S=y-8;a("costado",v/6,[r,0,(y+S)/2]),n.cuad([r,0,y],[r,0,S],[r,11.45,S],[r,11.45,y],{...c,p:at.LAMINA,u0:-y}),o&&(n.cuad([r-.3,0,S],[r-.3,0,y],[r-.3,11.45,y],[r-.3,11.45,S],u),n.cuad([r-.3,0,y],[r,0,y],[r,11.45,y],[r-.3,11.45,y],f),n.cuad([r,0,S],[r-.3,0,S],[r-.3,11.45,S],[r,11.45,S],f))}for(let v=0;v<6;v++){let y=r-v*8,S=y-8;a("fondo",v/5,[(y+S)/2,0,-s]),n.cuad([y,0,-s],[S,0,-s],[S,11.45,-s],[y,11.45,-s],{...c,p:at.LAMINA,u0:r-y}),o&&(n.cuad([S,0,-s+.3],[y,0,-s+.3],[y,11.45,-s+.3],[S,11.45,-s+.3],u),n.cuad([y,0,-s+.3],[y,0,-s],[y,11.45,-s],[y,11.45,-s+.3],f),n.cuad([S,0,-s],[S,0,-s+.3],[S,11.45,-s+.3],[S,11.45,-s],f))}let p={c:k.blanco,g:.3,seg:l},_=.42,m=11.45,g=eg;for(let v=0;v<4;v++){let y=_-v*(s+2*_)/4,S=y-(s+2*_)/4;a("remate",v/7,[0,m,(y+S)/2]),n.caja(-_,m,S,.35,g,y,p),n.caja(-_-.05,m+.12,S,-_,m+.3,v?y:y+.05,{c:k.amarillo})}for(let v=0;v<4;v++){let y=.35+v*(r-.7)/4,S=y+(r-.7)/4;a("remate",(v+4)/7,[(y+S)/2,m,0]),n.caja(y,m,-.35,S,g,_,p),n.caja(v?y:-_,m+.12,_,v<3?S:r+_,m+.3,_+.05,{c:k.amarillo})}for(let v=0;v<4;v++){let y=_-v*(s+2*_)/4,S=y-(s+2*_)/4;a("remate",v/7,[r,m,(y+S)/2]),n.caja(r-.35,m,S,r+_,g,y,p)}a("remate",.8,[r/2,m,-s]),n.caja(.35,m,-s-_,r-.35,g,-s+.35,p);for(let v=0;v<7;v++)for(let y=0;y<6;y++){let S=.35+y*7.883,b=-.35-v*7.9,w=7.883,x=7.9,M=12.25;if(a("cubierta",(y/5+v/6)/2,[S+w/2,M,b-x/2],{i:y,j:v}),n.cuad([S,M,b],[S+w,M,b],[S+w,M,b-x],[S,M,b-x],{c:"#e9eef3",p:at.CUBIERTA,seg:3.4,g:.2,u0:y*w,v0:v*x}),o&&(n.cuad([S,M-.14,b-x],[S+w,M-.14,b-x],[S+w,M-.14,b],[S,M-.14,b],{c:"#f3f6f9",e:.25}),n.caja(S,M-.14,b-x,S+w,M,b,{c:k.concreto,caras:"xXzZ"})),(y===1||y===3||y===5||y===0)&&v%2===0||v%2&&(y===2||y===4)){let E=S+w/2,A=b-x/2;n.caja(E-.8,M,A-2.9,E+.8,M+.3,A+2.9,{c:"#f7fbff",Y:{c:"#dcecff",e:.55,g:.6}})}}N3(n,12.25,t?a:null),a("oficina",0,[4.5,0,-6]),f1(n,e,t?a:null),a("marquesina",0,[29.5,5,0]),n.caja(12.6,4.98,0,46.4,5.16,2.38,{c:k.blanco,g:.3,seg:l,caras:"xXyYz"}),n.caja(12.6,4.84,2.38,46.4,5.2,2.5,{c:k.tinta});for(let v=12.65;v<47;v+=4.7)n.viga([v,7.2,0],[v,5.16,2.4],.07,.07,{c:k.tinta});Sr.forEach((v,y)=>{a("anden",y/6,[v,0,0]),u1(n,v,y+1,{hoja:!o}),o&&(a("hoja",y/6,[v,3.36,-.1],{n:y+1}),n.caja(v-1.46,0,-.14,v+1.46,3.4,-.08,{c:k.hueso,p:at.CORTINA,g:.35}))}),a("rampa",0,[0,0,qn]),h1(n,cn[0],cn[1],t?a:null),Mt.nave&&i&&(a("letrero",0,[40.3,7.9,0]),n.calca([36,6.4,.03],[44.6,6.4,.03],[44.6,9.4,.03],[36,9.4,.03],Mt.nave[i],{c:k.tinta2,g:.4,q:1}))}function O3(n,e){let t=Fi,i=Ui,r={c:k.hueso,g:.4},s={c:k.amarillo,g:.4};for(let o=0;o<4;o++)for(let a=0;a<4;a++){let l=a*t/4,c=-o*i/4;e("losa",(a+o)/6,[l+t/8,0,c-i/8]),n.caja(l+.03,-.3,c-i/4+.03,l+t/4-.03,.02,c-.03,{c:"#f1f4f7",g:.95,seg:3,caras:"xXYzZ"})}Ys.forEach((o,a)=>{js.forEach((l,c)=>{e("columna",(a+c*.35)/8.05,[l,0,o]),n.caja(l-.24,.02,o-.24,l+.24,10.3,o+.24,{...r,seg:3}),n.caja(l-.42,.02,o-.42,l+.42,.12,o+.42,{c:k.acero}),n.caja(l-.26,.12,o-.26,l+.26,1.3,o+.26,{c:k.amarillo,p:at.RIESGO,q:6})});for(let l=0;l<3;l++){let c=js[l],u=js[l+1],f=10.35,h=11.85,d=6,p={...r,abierta:!0};e("armadura",(a+l*.4)/7.8,[(c+u)/2,f,o]),n.viga([c,h,o],[u,h,o],.2,.16,r),n.viga([c,f,o],[u,f,o],.2,.16,r);for(let _=0;_<d;_++){let m=c+(u-c)*_/d,g=c+(u-c)*(_+1)/d,v=(m+g)/2;n.viga([m,f,o],[v,h,o],.1,.1,p),n.viga([v,h,o],[g,f,o],.1,.1,p)}}});for(let o=0;o<7;o++)for(let a=0;a<3;a++){let l=Ys[o],c=Ys[o+1];e("larguero",(o+a*.3)/6.6,[js[a]+7.8,11.98,(l+c)/2],{paso:a===1&&o===4});for(let u=0;u<6;u++){let f=js[a]+.2+u*2.6;n.viga([f,12.02,l],[f,12.02,c],.1,.2,{c:k.aceroClaro,abierta:!0})}}for(let o=0;o<7;o++){let a=(Ys[o]+Ys[o+1])/2;e("lampara",o/6,[24,10.2,a]);for(let l of[11.1,17.1,23.1,29.1,35.1,41.1])n.caja(l-.12,9.9,a-1.7,l+.12,9.98,a+1.7,{c:k.luz,e:1}),n.caja(l-.16,9.98,a-1.75,l+.16,10.06,a+1.75,{c:k.hueso})}}function d1(n,e,{numero:t=2}={}){let i=Fi,r=Ui,s=3,o=4,a=r/o,l=9.6,c=13.6,u={c:k.blanco,p:at.LAMINA,g:.35,seg:s},f=[];for(let h=0;h<o;h++)f.push([-h*a,l],[-h*a,c],[-(h+1)*a,l]);n.caja(-.14,0,-r,0,1.2,-13.6,{c:k.concreto,p:at.PANEL,seg:s,caras:"xYz"}),n.cuad([0,0,-r],[0,0,-13.6],[0,l,-13.6],[0,l,-r],u),n.cuad([0,9.2,-13.6],[0,9.2,0],[0,l,0],[0,l,-13.6],u),n.cuad([i,0,0],[i,0,-r],[i,l,-r],[i,l,0],u);for(let h=0;h<o;h++){let d=-h*a,p=-(h+1)*a,_=[[p,l],[d,l],[d,c]];n.perfil(_,"zy",0,i,{...u,canto:!1}),n.cuad([.4,l,d],[i-.4,l,d],[i-.4,c-.35,d],[.4,c-.35,d],{c:k.tinta,p:at.VENTANA,q:16,g:.9}),n.caja(-.3,c-.35,d-.3,i+.3,c+.1,d+.35,{c:k.tinta2,g:.4}),n.caja(-.3,c-.35,d+.35,i+.3,c-.2,d+.4,{c:k.amarillo}),n.cuad([-.3,c+.02,d],[i+.3,c+.02,d],[i+.3,l+.02,p],[-.3,l+.02,p],{c:"#e9eef3",p:at.CUBIERTA,seg:s,g:.2}),n.caja(-.35,l-.1,p,.05,l+.25,p+.3,{c:k.tinta2})}for(let h=-14;h>=-r;h-=7)n.caja(-.42,0,h-.28,0,l,h+.28,{c:k.hueso,seg:0});for(let h=-14;h>-r+1;h-=7)n.caja(-.08,5.6,h-5.9,0,7.8,h-1.1,{c:k.tinta,p:at.VENTANA,q:16,g:.8,caras:"xyYzZ"}),n.caja(-.2,7.8,h-6.1,0,7.95,h-.9,{c:k.tinta});n.cuad([11,0,0],[i,0,0],[i,5,0],[11,5,0],{c:k.concreto,p:at.PANEL,q:47,seg:s}),n.cuad([11,5,0],[i,5,0],[i,l,0],[11,l,0],u),n.cuad([0,9.2,0],[11,9.2,0],[11,l,0],[0,l,0],u),n.cuad([i,0,-r],[0,0,-r],[0,l,-r],[i,l,-r],u),n.caja(11.2,4.88,0,i,5.02,.16,{c:k.amarillo}),f1(n,e),n.caja(12.6,4.98,0,46.4,5.16,2.5,{c:k.tinta2,g:.3,seg:s});for(let h=12.65;h<47;h+=4.7)n.viga([h,7.2,0],[h,5.16,2.4],.07,.07,{c:k.tinta});Sr.forEach((h,d)=>u1(n,h,d+1)),h1(n),Mt.logo&&n.calca([20,5.95,.03],[30.2,5.95,.03],[30.2,9.2,.03],[20,9.2,.03],Mt.logo,{c:k.blanco,g:.3,q:1}),Mt.naveT&&n.calca([36,5.95,.03],[44.6,5.95,.03],[44.6,8.95,.03],[36,8.95,.03],Mt.naveT[t],{c:k.blanco,g:.3,q:1})}var Oo=2048,$c=(n,e,t,i)=>[n/Oo,1-(e+i)/Oo,(n+t)/Oo,1-e/Oo],No={logo:[0,0,1e3,320],logoB:[1024,0,1e3,320],acceso:[720,1850,600,100],andenes:[0,1850,700,100],bienvenido:[1330,1850,700,100]};for(let n in No)Mt[n]=$c(...No[n]);Mt.num=[null];Mt.nave=[null];Mt.naveT=[null];Mt.techo=[];for(let n=1;n<=7;n++)Mt.num[n]=$c((n-1)*200,340,190,190);var m1=n=>[(n-1)%4*512,560+Math.floor((n-1)/4)*180,500,174];for(let n=1;n<=8;n++){let[e,t,i,r]=m1(n);Mt.nave[n]=$c(e,t,i,r),Mt.naveT[n]=$c(e,t+380,i,r)}for(let n=0;n<4;n++)Mt.techo[n]=$c(n*512,1320,500,500);var tg=(n,e)=>`${n} ${e}px Archivo, system-ui, sans-serif`,p1=n=>new Promise(e=>{let t=new Image;t.crossOrigin="anonymous",t.onload=()=>e(t),t.onerror=()=>e(null),t.src=n});async function g1(n){let e=document.fonts?Promise.race([Promise.all([document.fonts.load("900 100px Archivo","IMAX0123"),document.fonts.load("700 40px Archivo","Nave")]),new Promise(h=>setTimeout(h,1800))]):null,[t,i]=await Promise.all([p1(n+"img/logo.webp"),p1(n+"img/logo-blanco.webp"),e]),r=document.createElement("canvas");r.width=r.height=Oo;let s=r.getContext("2d");s.clearRect(0,0,Oo,Oo),"fontStretch"in s&&(s.fontStretch="expanded"),s.imageSmoothingQuality="high";let o=(h,d,p,_,m,g,v,y)=>{s.fillStyle=y,s.font=tg(g,v),s.textAlign="center",s.textBaseline="middle",s.fillText(h,d+_/2,p+m/2+v*.04,_*.96)},a=(h,[d,p,_,m],g)=>{if(h){let v=Math.min(_/h.width,m/h.height)*.94,y=h.width*v,S=h.height*v;s.drawImage(h,d+(_-y)/2,p+(m-S)/2,y,S)}else o("i-MAX",d,p,_,m,900,m*.6,g)};a(t,No.logo,"#1457b8"),a(i,No.logoB,"#ffffff");for(let h=1;h<=7;h++)o(String(h),(h-1)*200,340,190,190,900,150,"#0b1726");for(let h=1;h<=8;h++){let[d,p,_,m]=m1(h),g="N"+String(h).padStart(2,"0");o(g,d,p,_,m,900,170,"#ffffff"),o(g,d,p+380,_,m,900,170,"#12243b")}"IMAX".split("").forEach((h,d)=>o(h,d*512,1320,500,500,900,600,"#12243b")),o("ANDENES",...No.andenes,800,84,"#12243b"),o("ACCESO",...No.acceso,800,84,"#12243b"),o("BIENVENIDO",...No.bienvenido,800,84,"#ffffff");let l=new Wa(r);l.colorSpace=ni,l.anisotropy=8,l.minFilter=ps,l.magFilter=nn,l.generateMipmaps=!0;let c=document.createElement("canvas");c.width=1050,c.height=225;let u=c.getContext("2d");"fontStretch"in u&&(u.fontStretch="ultra-expanded"),u.fillStyle="#000",u.fillRect(0,0,1050,225),u.fillStyle="#fff",u.textAlign="center",u.textBaseline="alphabetic",u.font=tg(900,236),u.fillText("IMAX",525,196,900);let f=new Wa(c);return f.colorSpace=xr,f.minFilter=nn,f.generateMipmaps=!1,{atlas:l,mascara:f}}function ng(n,e,{ancho:t=1,espacio:i=.04,peso:r=900,umbral:s=.35,corrido:o=!0}={}){let l=e*12,c=document.createElement("canvas"),u=c.getContext("2d",{willReadFrequently:!0}),f=()=>{"fontStretch"in u&&(u.fontStretch="ultra-expanded"),u.font=tg(r,l*1.43),"letterSpacing"in u&&(u.letterSpacing=`${l*i}px`),u.textBaseline="alphabetic"};f();let h=Math.ceil(u.measureText(n).width*t);c.width=h+24,c.height=l,f(),u.fillStyle="#000",u.fillRect(0,0,c.width,l),u.fillStyle="#fff",u.save(),u.translate(12,0),u.scale(t,1),u.fillText(n,0,l*.985),u.restore();let d=u.getImageData(0,0,c.width,l).data,p=[],_=Math.floor(c.width/12);for(let m=0;m<e;m++)for(let g=0;g<_;g++){let v=0;for(let y=0;y<12;y+=2)for(let S=0;S<12;S+=2)v+=d[((m*12+y)*c.width+g*12+S)*4];v/=255*(12/2)*(12/2),v>s&&p.push([(g+.5-_/2)/e,1-(m+.5)/e,v])}return p}var _1=`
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
}`,F3=`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
${yr}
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
}`,U3=`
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
}`,B3="void main(){ gl_FragColor = vec4(1.0); }",y1=new Oe(-9999,1);function Cd({piezas:n=null,dos:e=!1,crece:t=y1}={}){let i={};return n&&(i.PIEZAS=1),new Wt({vertexShader:v1,fragmentShader:F3,defines:i,lights:!0,side:e?tr:Gr,uniforms:vr({uPiezas:{value:n},uLuces:{value:1},uOpaco:{value:1},uCrece:{value:t},uLetra:{value:new nt(0,0,0,0)}})})}function Rd(n=null,e=y1){let t={};return n&&(t.PIEZAS=1),new Wt({vertexShader:U3,fragmentShader:B3,defines:t,uniforms:{uPiezas:{value:n},uCrece:{value:e}}})}function ig(n=null){let e={};return n&&(e.PIEZAS=1),new Wt({vertexShader:v1,defines:e,lights:!0,transparent:!0,depthWrite:!1,uniforms:vr({uPiezas:{value:n}}),fragmentShader:`
#include <common>
${yr}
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
}`})}var Ed=class{constructor(e){this.n=e,this.d=new Float32Array(e*16),this.tex=new gr(this.d,4,e,ai,oi),this.tex.minFilter=this.tex.magFilter=kt,this.tex.needsUpdate=!0;for(let t=0;t<e;t++)this.pon(t,null)}pon(e,t,i=0,r=0,s=0,o=0,a=0,l=0,c=1,u=1,f=0,h=c){let d=e*16,p=this.d,_=Math.cos(a),m=Math.sin(a),g=Math.cos(o),v=Math.sin(o),y=Math.cos(l),S=Math.sin(l),b=(_*y+m*v*S)*c,w=(-_*S+m*v*y)*h,x=m*g*c,M=g*S*c,E=g*y*h,A=-v*c,I=(-m*y+_*v*S)*c,L=(m*S+_*v*y)*h,D=_*g*c,F=t?t[0]:0,G=t?t[1]:0,W=t?t[2]:0;p[d]=b,p[d+1]=w,p[d+2]=x,p[d+3]=F+i-(b*F+w*G+x*W),p[d+4]=M,p[d+5]=E,p[d+6]=A,p[d+7]=G+r-(M*F+E*G+A*W),p[d+8]=I,p[d+9]=L,p[d+10]=D,p[d+11]=W+s-(I*F+L*G+D*W),p[d+12]=u,p[d+13]=f}lista(){this.tex.needsUpdate=!0}};var Xt=(n,e=0,t=1)=>n<e?e:n>t?t:n,un=(n,e,t)=>{let i=Xt((t-n)/(e-n));return i*i*(3-2*i)},Ut=(n,e,t)=>Xt((t-n)/(e-n)),Mr=(n,e,t)=>n+(e-n)*t,S1=(n,e=3)=>1-Math.pow(1-Xt(n),e);var Yn=n=>(n=Xt(n),n*n*n*(n*(n*6-15)+10)),Fo=n=>(n=Xt(n),n<=0?0:1+2.1*Math.pow(n-1,3)+1.1*Math.pow(n-1,2)),M1=n=>{if(n=Xt(n),n<.7){let t=n/.7;return 1-t*t}let e=(n-.7)/.3;return .3*e*(1-e)};function Jc(n){let e={};for(let[i,r]of n)for(let s in r)(e[s]=e[s]||[]).push([i,r[s]]);let t={};for(let i in e){let r=e[i],s=r.length,o=[],a=new Array(s).fill(0);for(let l=0;l<s-1;l++)o[l]=(r[l+1][1]-r[l][1])/(r[l+1][0]-r[l][0]);for(let l=1;l<s-1;l++)if(o[l-1]*o[l]<=0)a[l]=0;else{let c=r[l][0]-r[l-1][0],u=r[l+1][0]-r[l][0],f=2*u+c,h=u+2*c;a[l]=(f+h)/(f/o[l-1]+h/o[l])}t[i]=l=>{if(l<=r[0][0])return r[0][1];if(l>=r[s-1][0])return r[s-1][1];let c=0;for(;l>r[c+1][0];)c++;let u=r[c+1][0]-r[c][0],f=(l-r[c][0])/u,h=f*f,d=h*f;return(2*d-3*h+1)*r[c][1]+(d-2*h+f)*u*a[c]+(-2*d+3*h)*r[c+1][1]+(d-h)*u*a[c+1]}}return(i,r={})=>{for(let s in t)r[s]=t[s](i);return r}}function b1(){let n=[],e=new rn,t=new rn,i=(r,s,o,a)=>{let l=n.length;return n.push({g:r,u:Xt(s),id:l,...a}),e.pieza(l,o),t.pieza(l,o),l};z3(e,i),Ad(e,t,{reg:i});for(let r of n)r.piv=e.pivotes[r.id];return{geo:e.geometria(!0),vid:t.geometria(!0),lista:n,malla:e}}function z3(n,e){let t={c:k.amarillo,e:.85},i=.03,r=.06,s=.16,o=Fi,a=Ui,l=(u,f,h,d,p=s)=>{e("trazo",d,[u,0,h]),n.caja(u,i,h-p/2,f,r,h+p/2,t)},c=(u,f,h,d,p=s)=>{e("trazo",d,[u,0,f]),n.caja(u-p/2,i,f,u+p/2,r,h,t)};l(0,o,0,0,.3),c(o,0,-a,.12,.3),l(o,0,-a,.24,.3),c(0,-a,0,.36,.3),Ys.forEach((u,f)=>l(0,o,u,.42+f*.05)),js.forEach((u,f)=>c(u,0,-a,.5+f*.07)),c(cn[0],0,qn,.3,.24),c(cn[1],0,qn,.34,.24),l(cn[0],cn[1],qn,.44,.24),l(-1.9,11,1.9,.5,.24),c(-1.9,1.9,-13.6,.56,.24);for(let u of Ys)for(let f of js)e("cruz",(-u/56+f/90)/1.55,[f,0,u]),n.caja(f-.75,i,u-.75,f+.75,.3,u+.75,{c:k.concreto,seg:0}),n.caja(f-.42,.3,u-.42,f+.42,.42,u+.42,{c:k.amarillo,p:at.RIESGO,q:5})}var w1={trazo:[0,.15,.07],cruz:[.07,.17,.05],losa:[.13,.26,.07],rampa:[.14,.24,.1],fosa:[.13,.2,.05],baranda:[.22,.27,.05],columna:[.21,.4,.085],armadura:[.34,.52,.09],larguero:[.44,.58,.07],lampara:[.52,.6,.04],fondo:[.5,.61,.075],costado:[.52,.65,.075],bulevar:[.56,.7,.085],frente:[.6,.72,.06],alto:[.65,.76,.07],cubierta:[.6,.81,.09],oficina:[.68,.86,.075],remate:[.76,.88,.06],hoja:[.8,.88,.04],anden:[.8,.9,.045],marquesina:[.86,.91,.05],equipo:[.87,.95,.05],letrero:[.92,.97,.05]},T1=w1;function A1(n,e,t){for(let i of n.lista){let[r,s,o]=w1[i.g],a=Xt((t-(r+i.u*(s-r-o)))/o),l=i.piv,c=i.id;if(a<=0){e.pon(c,l,0,0,0,0,0,0,0,0,0);continue}let u=S1(a,3),f=1-u,h=M1(a),d=a<1?un(.55,.72,a)*(1-un(.72,1,a)):0,p=Math.min(1,a*5),_=un(.55,1,a);switch(i.g){case"trazo":{let m=1-un(.8,.9,t);e.pon(c,l,0,0,0,0,0,0,u*(m>0?1:0),1,0,m);break}case"cruz":e.pon(c,l,0,-.34*un(.2,.3,t),0,0,.8*f,0,Fo(a),1,0);break;case"losa":e.pon(c,l,0,-.25*f,0,0,0,0,Fo(a),_,0);break;case"rampa":e.pon(c,l,0,.01*f,0,Math.atan(Kc/qn)*(1-Yn(a)));break;case"fosa":e.pon(c,l);break;case"baranda":e.pon(c,l,0,-.6*f,0,0,0,0,1,1,d,u);break;case"columna":e.pon(c,l,0,26*h,0,.35*f*(i.id%2?1:-1),1.2*f,.5*f,p,_,d);break;case"armadura":e.pon(c,l,0,22*h,0,0,(i.id%2?.9:-.9)*f,.25*f,p,_,d);break;case"larguero":e.pon(c,l,0,9*f*f,-26*f,0,0,0,p,_,d*.7);break;case"lampara":e.pon(c,l,0,3*f,0,0,0,0,Fo(a),1,0);break;case"fondo":e.pon(c,l,0,0,-1.5*f,-Math.PI/2*(1-Pd(a)),0,0,p,_,d*.8);break;case"costado":e.pon(c,l,1.5*f,0,0,0,0,-Math.PI/2*(1-Pd(a)),p,_,d*.8);break;case"bulevar":e.pon(c,l,-1.5*f,0,0,0,0,Math.PI/2*(1-Pd(a)),p,_,d*.8);break;case"frente":e.pon(c,l,0,0,1*f,Math.PI/2*(1-Pd(a)),0,0,p,_,d*.8);break;case"alto":e.pon(c,l,0,15*h,5*f,.6*f,0,0,p,_,d);break;case"cubierta":e.pon(c,l,0,16*h,0,-1.5*f,.3*f,.8*f,p,_,d*.9);break;case"oficina":e.pon(c,l,0,9*h*(i.u>.3?1:0),0,0,0,0,Fo(a),_,d*.6);break;case"remate":e.pon(c,l,0,12*h,0,0,.5*f,.3*f,p,_,d);break;case"anden":case"marquesina":e.pon(c,l,0,0,5*f,0,0,0,Fo(a),_,d);break;case"equipo":e.pon(c,l,0,14*h,0,0,1.6*f,0,p,_,d);break;default:e.pon(c,l,0,0,0,0,0,0,Fo(a),_,d)}}e.lista()}var Pd=n=>{let e=Yn(Xt(n/.8));return n>.8?1-.018*Math.sin((n-.8)/.2*Math.PI):e};function E1(n,e,t,i){for(let r of n.lista){let s=r.piv;if(r.g==="trazo"||r.g==="cruz")e.pon(r.id,s,0,0,0,0,0,0,0);else if(r.g==="hoja")e.pon(r.id,s,0,3.34*(t[r.n]||0));else if(r.g==="cubierta"||r.g==="equipo"||r.paso&&i){let o=i?i(r):0;if(o>=1)e.pon(r.id,s,0,0,0,0,0,0,0);else{let a=o*o*(3-2*o),l=un(0,.12,o)*(1-un(.2,.5,o));e.pon(r.id,s,0,15*a,0,2.6*a,.5*a,-1.1*a,1-un(.45,1,o),1-a,l*.7)}}else e.pon(r.id,s)}e.lista()}var Yr=[-4.6,-60.5,51.5,17.5];function C1(n){let[e,t,i,r]=Yr,s=.03,[o,a]=cn,l=qn,c={c:"#f7f9fb",seg:0,g:.2},u=(h,d,p,_)=>n.cuad([h,s,_],[p,s,_],[p,s,d],[h,s,d],c);u(e,t,i,-Ui),u(e,-Ui,0,0),u(Fi,-Ui,i,0),u(e,0,o,l),u(a,0,i,l),u(e,l,i,r);let f=[[.03,-.45,k.hueso],[-.45,-.72,k.amarillo],[-.72,-1.9,"#c9d4e0"],[-1.9,-3.6,k.tinta2]];for(let[h,d,p]of f)n.caja(e,d,t,i,h,r,{c:p,caras:"xXzZ",seg:0,g:.3});n.caja(e,-3.6,t,i,-3.5,r,{c:k.tinta,caras:"y"});for(let h=0;h<9;h++)n.cil(e-.02,-1.3,t+6+h*8,.34,.12,"x",12,{c:k.tinta});for(let h=0;h<7;h++)n.cil(e+4+h*8,-1.3,r-.1,.34,.14,"z",12,{c:k.tinta});n.caja(e+.3,.03,t+.3,-.9,.14,-15,{c:k.concreto,seg:0}),n.caja(Fi+.9,.03,t+.3,i-.3,.14,0,{c:k.concreto,seg:0})}var R1=14.2,Zs=1.22,Qc=R1-1.1;function rl(n,e,t,i,r=.51,s=.56,o=1){n.cil(e-s/2,t,i,r,s,"x",20,{c:k.goma,g:.06});let a=o>0?e+s/2:e-s/2;n.cil(o>0?a:a-.03,t,i,r*.58,.03,"x",16,{c:k.aceroClaro,g:.6}),n.cil(o>0?a:a-.08,t,i,r*.24,.08,"x",10,{c:k.acero,g:.6})}function P1(n,{puertas:e=!0}={}){let t=R1,i=1.3,r=1.08,s=4.12,o={c:k.blanco,g:.45,seg:2.2};n.cuad([-i,r,0],[-i,r,t],[-i,s,t],[-i,s,0],{...o,p:at.TRAILER}),n.cuad([i,r,t],[i,r,0],[i,s,0],[i,s,t],{...o,p:at.TRAILER}),n.cuad([-i,s,0],[-i,s,t],[i,s,t],[i,s,0],{...o,p:at.TRAILER}),n.cuad([-i,r,t],[i,r,t],[i,s,t],[-i,s,t],o);for(let a of[-1,1])n.caja(a*i,r-.1,0,a*(i+.02),r+.16,t,{c:k.tinta}),n.caja(a*i,s-.12,0,a*(i+.02),s,t,{c:k.aceroClaro}),n.caja(a*i,r+.16,0,a*(i+.015),r+.27,t,{c:k.amarillo}),n.caja(a*(i-.04),r,-.02,a*(i+.03),s,.1,{c:k.aceroClaro}),n.caja(a*(i-.04),r,t-.1,a*(i+.03),s,t+.03,{c:k.aceroClaro}),n.caja(a*(i-.05),.42,4.4,a*i,r-.08,10.6,{c:k.hueso,g:.4,seg:0});if(Mt.logo&&(n.calca([i+.022,1.7,9.6],[i+.022,1.7,4.6],[i+.022,3.3,4.6],[i+.022,3.3,9.6],Mt.logo,{c:k.blanco,g:.4}),n.calca([-i-.022,1.7,4.6],[-i-.022,1.7,9.6],[-i-.022,3.3,9.6],[-i-.022,3.3,4.6],Mt.logo,{c:k.blanco,g:.4})),n.caja(-i,r-.12,0,i,r,t,{c:k.tinta,seg:2.2}),n.cuad([-i+.05,Zs,0],[i-.05,Zs,0],[i-.05,Zs,t-.1],[-i+.05,Zs,t-.1],{c:k.madera,e:.1}),n.caja(-i,r-.1,-.06,i,Zs,.06,{c:k.aceroClaro}),n.caja(-i,s-.14,-.05,i,s,.06,{c:k.aceroClaro}),e)for(let a of[-1,1]){n.cuad([a>0?i-.05:-.01,Zs,-.02],[a>0?.01:-i+.05,Zs,-.02],[a>0?.01:-i+.05,s-.14,-.02],[a>0?i-.05:-.01,s-.14,-.02],{c:k.blanco,p:at.TRAILER,g:.4});for(let l of[.32,.88])n.cil(a*l,Zs,-.07,.022,2.7,"y",6,{c:k.acero})}for(let a of[-1,1])n.caja(a*1.18,r-.34,-.06,a*.92,r-.2,0,{c:"#ff3b2e",e:.7}),n.caja(a*1.25,.45,.05,a*1.12,r-.1,.18,{c:k.acero});n.caja(-1.2,.42,0,1.2,.56,.14,{c:k.amarillo,p:at.RIESGO,q:6});for(let a of[1.6,2.95])for(let l of[-1,1])rl(n,l*1,.51,a,.51,.58,l);n.caja(-.5,.62,1,.5,r-.1,3.7,{c:k.goma});for(let a of[-1,1])n.caja(a*.86,.12,t-3.5,a*.72,r-.1,t-3.34,{c:k.acero}),n.caja(a*.98,.03,t-3.6,a*.6,.12,t-3.24,{c:k.acero})}function rg(n,{color:e=k.tinta2}={}){let t={c:e,g:.75},i=5.3;n.caja(-.45,.62,-1.35,.45,.95,4.9,{c:k.goma}),n.cil(0,.95,0,.55,.12,"y",16,{c:k.goma});let r=[[1.25,.95],[1.25,3.55],[1.55,3.92],[2.3,3.98],[2.95,3.62],[3.42,2.38],[3.5,2.28],[3.5,.95]];n.perfil(r,"zy",0,0,{...t,cantos:{4:{c:k.noche,g:1}}},[1.22,1.22,1.02,.96,1.02,1.12,1.16,1.2]);let s=[[3.45,.95],[3.45,2.26],[4.3,2.14],[4.98,1.88],[5.2,1.55],[5.24,.8],[3.6,.8]];n.perfil(s,"zy",0,0,t,[1,.98,.9,.8,.78,.82,1]),n.perfil([[1.25,3.5],[1.25,4.06],[1.5,4.06],[2.65,3.86],[2.9,3.6]],"zy",-.98,.98,t);for(let o of[-1,1])n.caja(o*1.24,1,.72,o*1.2,3.9,1.3,t),n.perfil([[2.28,2.3],[2.28,3.22],[2.86,3.22],[3.2,2.38],[3.2,2.3]],"zy",o*1.1,o*1.215,{c:k.noche,g:1,canto:!1}),n.caja(o*1.215,1.2,2.2,o*1.222,3.4,2.23,{c:k.noche}),n.caja(o*1.215,2,2.4,o*1.235,2.05,2.62,{c:k.aceroClaro}),n.caja(o*1.22,1.02,1.3,o*1.235,1.12,3.4,{c:k.amarillo}),n.perfil([[3.38,.82],[3.46,1.2],[3.74,1.5],[4.24,1.55],[4.64,1.36],[4.92,.82],[4.72,.82],[4.56,1.12],[4.2,1.28],[3.82,1.24],[3.62,.82]],"zy",o*.74,o*1.24,t),n.caja(o*1.2,.36,1.1,o*1.12,.98,3.4,t),n.cil(o*.86,.66,1.15,.3,1.5,"z",14,{c:k.aceroClaro,g:.8}),n.caja(o*.86,1.02,4.98,o*.52,1.24,5.27,{c:"#fff7e2",e:1}),n.caja(o*.86,.94,4.96,o*.5,1,5.26,{c:k.naranja,e:.8}),n.caja(o*1.52,2.35,3.12,o*1.34,3.05,3.24,{c:k.noche,g:.8}),n.caja(o*1.4,2.95,3.15,o*1.12,2.99,3.2,{c:k.noche}),n.cil(o*1.08,1,.98,.09,3.2,"y",10,{c:k.aceroClaro,g:.9}),rl(n,o*1.02,.51,4.14,.51,.34,o),rl(n,o*.98,.51,.62,.51,.58,o),rl(n,o*.98,.51,-.72,.51,.58,o),n.perfil([[-1.3,.62],[-1.22,1.1],[.62,1.12],[1.18,1.1],[1.24,.62],[1.16,.98],[-1.14,.98]],"zy",o*.7,o*1.27,{c:k.goma});n.caja(-.5,.92,5.2,.5,1.72,5.27,{c:k.noche});for(let o=1;o<1.7;o+=.13)n.caja(-.47,o,5.27,.47,o+.035,5.29,{c:k.aceroClaro});n.perfil([[4.95,.36],[4.95,.86],[5.3,.86],[5.4,.62],[5.33,.36]],"zy",-1.18,1.18,{c:k.aceroClaro,g:.8}),n.caja(-1.14,.25,4.95,1.14,.36,5.29,{c:k.noche}),n.caja(-.52,.45,5.3,.52,.67,5.408,{c:k.noche});for(let o of[-1,1])n.caja(o*1.02,.5,5.3,o*.74,.64,5.405,{c:"#fff7e2",e:.9});n.caja(-1,3.47,2.98,1,3.6,3.24,t),n.viga([0,3.5,3],[0,2.4,3.42],.05,.05,{c:k.tinta});for(let o of[-1,1])n.viga([o*.12,2.42,3.44],[o*.66,2.86,3.27],.03,.03,{c:k.goma});for(let o of[-.6,-.3,0,.3,.6])n.caja(o-.05,4.05,1.52,o+.05,4.11,1.62,{c:k.naranja,e:1})}function I1(n){n.perfil([[-1.15,.35],[-1.2,1.05],[-.7,1.12],[-.3,.72],[.3,.72],[.55,1.15],[.75,1.15],[.8,.3]],"zy",-.55,.55,{c:k.amarillo,g:.5}),n.caja(-.5,.2,-1.05,.5,.45,.85,{c:k.tinta});for(let e of[-1,1])n.viga([e*.5,1.1,-.72],[e*.46,2.1,-.5],.07,.07,{c:k.tinta}),n.viga([e*.5,1.1,.68],[e*.46,2.1,.32],.07,.07,{c:k.tinta}),rl(n,e*.52,.28,.55,.28,.2,e),rl(n,e*.5,.23,-.72,.23,.18,e),n.caja(e*.36,.1,.84,e*.26,2.5,.98,{c:k.tinta});n.caja(-.5,2.08,-.55,.5,2.14,.4,{c:k.tinta}),n.caja(-.22,.72,-.3,.22,.82,.12,{c:k.tinta}),n.caja(-.22,.82,-.36,.22,1.35,-.26,{c:k.tinta})}function D1(n,e=!0){n.caja(-.45,.1,.98,.45,.6,1.04,{c:k.acero});for(let t of[-1,1])n.caja(t*.3,.06,1,t*.18,.11,2.1,{c:k.acero});e&&Id(n,0,.11,1.62)}function Id(n,e,t,i,{alto:r=1.15,c:s=k.madera}={}){for(let o of[-.5,0,.5])n.caja(e+o-.05,t,i-.5,e+o+.05,t+.1,i+.5,{c:"#b98f5b"});n.caja(e-.6,t+.1,i-.5,e+.6,t+.15,i+.5,{c:"#b98f5b"}),n.caja(e-.55,t+.15,i-.46,e+.55,t+.15+r,i+.46,{c:s,p:at.CARTON,q:11,g:.1})}var k3=[14.1,20.1,26.1,32.1,38.1,44.1],eu=2.8,sg=12,og=-17.5,L1=[.02,2.05,3.9,5.75,7.6];function N1(n,e){let t=new En,i=new In,r=11,s=()=>(r=r*16807%2147483647)/2147483647,o=new rn,a={c:k.tinta2,p:at.RACK,g:.4},l={c:k.naranja,g:.4};for(let I of[-1.15,-.12,.12,1.15])o.caja(I-.05,0,-.05,I+.05,8.9,.05,a);for(let[I,L]of[[-1.15,-.12],[.12,1.15]])for(let D=.4;D<8.4;D+=1.6)o.viga([I,D,0],[L,D+.8,0],.035,.035,{c:k.tinta2,abierta:!0}),o.viga([L,D+.8,0],[I,D+1.6,0],.035,.035,{c:k.tinta2,abierta:!0});for(let I of L1.slice(1)){for(let L of[-1.15,-.12,.12,1.15])o.caja(L-.03,I-.13,-eu+.05,L+.03,I-.01,-.05,l);for(let[L,D]of[[-1.13,-.14],[.14,1.13]])o.caja(L,I-.03,-eu+.05,D,I-.01,-.05,{c:k.aceroClaro})}o.caja(-1.32,0,-.12,-1.2,.5,.12,{c:k.amarillo}),o.caja(1.2,0,-.12,1.32,.5,.12,{c:k.amarillo});let c=(I,L)=>{let D=new Ao(I,n,L.length),F=new Float32Array(L.length*4);return L.forEach((G,W)=>{i.position.set(G.x,G.y,G.z),i.rotation.y=G.r||0,i.scale.set(G.a||1,G.h||1,G.f||1),i.updateMatrix(),D.setMatrixAt(W,i.matrix),F.set([...G.t||[1,1,1],s()],W*4)}),I.setAttribute("aInst",new Hn(F,4)),D.castShadow=D.receiveShadow=!0,D.customDepthMaterial=e,D.frustumCulled=!1,t.add(D),D},u=[],f=[],h=[[1,1,1],[1,1,1],[1.15,1.15,1.2],[.86,.8,.75],[1.05,.98,.9]],d=[1.12,1.35,1.75],p=[.1,.28,.75];for(let I of k3)for(let L=0;L<=sg;L++)if(u.push({x:I,y:.02,z:og-L*eu,h:1}),L<sg)for(let D of[-.64,.64])for(let F of L1)for(let G of[.74,2.06]){if(s()<.07)continue;let B=s();f.push({x:I+D,y:F,z:og-L*eu-G,h:.78+s()*.32,a:.86,t:B<.13?d:B<.19?p:h[Math.floor(s()*5)],r:s()<.5?0:Math.PI})}let _=c(o.geometria(),u.filter(I=>I.z>og-sg*eu+.1)),m=new rn;Id(m,0,0,0,{alto:1.28});let g=c(m.geometria(),f),v=new rn,y={c:k.amarillo,e:.4};for(let I=0;I<7;I++){let L=15+I*4.7;for(let D of[-1.75,1.75])v.caja(L+D-.05,.022,-10.5,L+D+.05,.03,-1,y)}v.caja(9,.022,-14.9,47,.03,-14.75,y),v.caja(9,.022,-11.4,47,.03,-11.25,y),[[15,-4],[15,-5.4],[15,-6.8],[19.1,-4.2],[20.3,-4.2],[19.1,-5.6],[20.3,-5.6],[33.2,-4],[34.4,-4],[33.2,-5.4],[34.4,-5.4],[33.8,-6.8],[38.5,-5],[38.5,-6.4],[43.2,-4.4],[43.2,-5.8],[27.6,-9.2]].forEach(([I,L],D)=>Id(v,I,.02,L,{alto:1+D%3*.28,c:D%5===0?k.hueso:D%5===3?"#9fc0ea":k.madera})),Oi(v,30.9,.02,-7.2,-2.2),Oi(v,22.1,.02,-3.1,.6),Oi(v,36.6,.02,-8.4,2.4),Oi(v,41,.02,-7.6,-.6),Oi(v,17.2,.02,-8.6,1);let b=new Rt(v.geometria(),n);b.castShadow=b.receiveShadow=!0,b.customDepthMaterial=e,t.add(b);let w=new rn;I1(w),w.dentro({y:.34,z:-.18},()=>Oi(w,0,0,0,0,{sentada:!0}));let x=new rn;D1(x);let M=w.geometria(),E=x.geometria(),A=[];for(let I=0;I<3;I++){let L=new En,D=new Rt(M,n),F=new Rt(E,n);for(let G of[D,F])G.castShadow=G.receiveShadow=!0,G.customDepthMaterial=e;L.add(D,F),L.userData.horquilla=F,t.add(L),A.push(L)}return{grupo:t,rack:_,tar:g,montacargas:A}}function O1(n,e){let[t,i,r]=n.montacargas,s=e*.085%1,o=s<.5?s*2:2-s*2,a=o*o*(3-2*o);t.position.set(35.1,.02,-12.5-28*a),t.rotation.y=(s<.5,Math.PI),t.userData.horquilla.position.y=.05+.5*Math.sin(o*Math.PI);let l=(e*.07+.35)%1,c=l<.5?l*2:2-l*2,u=c*c*(3-2*c);i.position.set(13+29*u,.02,-13.1),i.rotation.y=l<.5?Math.PI/2:-Math.PI/2,i.userData.horquilla.position.y=.1,r.position.set(23.1,.02,-49.5),r.rotation.y=Math.PI/2,r.userData.horquilla.position.y=3.6+2*Math.sin(e*.5)}function F1(n,e){let t=new En,i=34,r=.85,s={c:k.amarillo,g:.4,abierta:!0},o=new rn;o.caja(-2,0,-2,2,.7,2,{c:k.concreto});for(let g of[-r,r])for(let v of[-r,r])o.caja(g-.09,.7,v-.09,g+.09,i,v+.09,{c:k.amarillo,g:.4});for(let g=.7;g<i-1;g+=2.2)for(let v of[-1,1]){let y=g+2.2;o.viga([-r,g,v*r],[r,y,v*r],.09,.09,s),o.viga([v*r,g,r],[v*r,y,-r],.09,.09,s),o.viga([-r,y,v*r],[r,y,v*r],.08,.08,s),o.viga([v*r,y,-r],[v*r,y,r],.08,.08,s)}let a=new rn;a.caja(-1.1,0,-1.1,1.1,.5,1.1,{c:k.tinta}),a.caja(.4,.5,1,2.2,2.5,2.4,{c:k.blanco}),a.caja(.5,1.1,2.4,2.1,2.3,2.44,{c:k.noche,g:1}),a.caja(2.2,1.1,1.1,2.24,2.3,2.3,{c:k.noche,g:1}),a.viga([0,.5,0],[0,6.6,0],.3,.3,{c:k.amarillo});let l=46;for(let g of[-.6,.6])a.viga([-13,.8,g],[l,.8,g],.16,.16,{c:k.amarillo});a.viga([-1,2.2,0],[l-1,2.2,0],.16,.16,{c:k.amarillo});for(let g=0;g<l-2;g+=2)for(let v of[-.6,.6])a.viga([g,.8,v],[g+1,2.2,0],.07,.07,s),a.viga([g+1,2.2,0],[g+2,.8,v],.07,.07,s);a.viga([0,6.5,0],[l*.66,2.2,0],.05,.05,{c:k.tinta}),a.viga([0,6.5,0],[-12,.9,0],.05,.05,{c:k.tinta}),a.caja(-13,-1.4,-.9,-10.4,.9,.9,{c:k.tinta2});let c=new rn;c.caja(-.7,.35,-.75,.7,.75,.75,{c:k.tinta});let u=new rn;u.caja(-.03,-1,-.03,.03,0,.03,{c:k.tinta});let f=new rn;f.caja(-.3,0,-.2,.3,.8,.2,{c:k.amarillo}),f.caja(-.1,-.5,-.06,.1,0,.06,{c:k.tinta});let h=(g,v)=>{let y=new Rt(g.geometria(),n);return y.castShadow=y.receiveShadow=!0,y.customDepthMaterial=e,v.add(y),y};h(o,t);let d=new En;d.position.y=i,t.add(d),h(a,d);let p=new En;d.add(p),h(c,p);let _=h(u,p),m=h(f,p);return{grupo:t,H:i,poner(g,v,y){d.rotation.y=g,p.position.x=v,_.position.y=.35,_.scale.y=y,m.position.y=.35-y-.8}}}var ag=[[-1.75,1.08,.9,-1],[1.75,1.08,.9,1]];function U1(n,e){let r={c:k.tinta2,g:.55,seg:2.4};for(let s of[-1,1])n.caja(s*19.5,0,-1.7,s*(19.5-1.5),8.2,1.7,{...r,p:at.PANEL,q:60}),n.caja(s*(19.5+.05),0,1.7,s*(19.5-1.55),8.2,1.78,{c:k.amarillo});n.caja(-19.5,8.2,-2.6,19.5,8.2+1.9,2.6,{c:k.blanco,g:.35,seg:2.4}),n.caja(-19.5-.02,8.2+.18,-2.62,19.5+.02,8.2+.36,2.64,{c:k.amarillo}),n.caja(-19.5+.4,8.2-.08,-2.2,19.5-.4,8.2,2.2,{c:k.tinta});for(let s=-16.5;s<=16.6;s+=3)n.caja(s-1,8.2-.12,-.14,s+1,8.2-.07,.14,{c:k.luz,e:1});Mt.logo&&n.calca([-3.1,8.2+.42,2.63],[3.1,8.2+.42,2.63],[3.1,8.2+1.88,2.63],[-3.1,8.2+1.88,2.63],Mt.logo,{c:k.blanco}),n.caja(-7.5,8.2-2.25,1.75,7.5,8.2-.2,2.15,{c:k.noche,g:.7}),n.caja(-7.6,8.2-2.35,1.7,7.6,8.2-2.25,2.22,{c:k.amarillo});for(let s of[-5,5])n.caja(s-.1,8.2-.2,1.85,s+.1,8.2,2.05,{c:k.tinta});n.caja(-1.6,0,-5.4,1.6,.18,4.2,{c:k.concreto,seg:0}),n.caja(-1.62,0,4.2,1.62,.7,4.6,{c:k.amarillo,p:at.RIESGO,q:7}),n.caja(-1.15,.18,-2.4,1.15,1.12,1,{c:k.tinta2,g:.5}),n.caja(-1.45,3,-2.8,1.45,3.24,1.5,{c:k.blanco}),n.caja(-1.46,2.94,-2.82,1.46,3,1.52,{c:k.amarillo});for(let s of[-1.12,1.12])for(let o of[-2.36,-.7,.96])n.caja(s-.04,1.12,o-.04,s+.04,3,o+.04,{c:k.noche});n.caja(-.9,2.9,-2,.9,2.94,.6,{c:k.luz,e:1}),n.caja(-.5,1.12,.5,.5,1.18,.9,{c:k.madera}),n.caja(-.25,1.2,.72,.25,1.52,.76,{c:k.noche}),Oi(n,.1,.35,-.2,0,{casco:!1,sentada:!1}),e&&e.caja(-1.13,1.12,-2.38,1.13,3,.98,{caras:"xXzZ"});for(let[s,,o]of ag)n.caja(s-.24,0,o-.24,s+.24,1.2,o+.24,{c:k.amarillo,g:.4}),n.caja(s-.26,1.2,o-.26,s+.26,1.28,o+.26,{c:k.tinta});for(let s of[-1,1])n.caja(s*9.1,0,.75,s*9.3,1,1.05,{c:k.tinta}),n.caja(s*9,1,.72,s*9.4,1.08,1.08,{c:k.amarillo});for(let s of[-1,1])n.caja(s*9.1,8.2-.5,1.9,s*9.4,8.2-.12,2,{c:k.noche}),n.caja(s*9.05,8.2-.62,1.9,s*9.45,8.2-.42,2.7,{c:k.hueso})}function B1(n,e){n.caja(0,-.07,-.05,e*7,.07,.05,{c:k.amarillo,p:at.RIESGO,q:14,g:.3}),n.caja(-e*.1,-.13,-.09,e*.55,.13,.09,{c:k.tinta}),n.caja(e*3.55,-.2,.05,e*4.05,.2,.08,{c:"#ff3b2e",e:.25})}var V3={blending:If,blendSrc:Fc,blendDst:Oc,blendSrcAlpha:Oc,blendDstAlpha:Fc},sl=1.2,lg=`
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
${yr}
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
${yr}
${lg}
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
`,cg=()=>{let n=new Nc;return n.setAttribute("position",new jt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),n};function ug(n,e,t,i={}){let r=new Rt(n,new Wt({vertexShader:k1+e,fragmentShader:z1,uniforms:vr(t),lights:!0,defines:i,alphaToCoverage:!0,...V3}));return r.frustumCulled=!1,r.receiveShadow=!0,r}function hg(n,e,{salto:t=1,hueco:i=[0,0],centro:r=new Oe}={}){let s=cg(),o=n*e,a=new Float32Array(o*2);for(let u=0,f=0;u<e;u++)for(let h=0;h<n;h++)a[f++]=(h-(n>>1))*t,a[f++]=(u-(e>>1))*t;s.setAttribute("aIJ",new Hn(a,2)),s.instanceCount=o;let l={uCentro:{value:r},uHueco:{value:new Oe(...i)}},c=ug(s,`
attribute vec2 aIJ; uniform vec2 uCentro, uHueco;
void main(){
  vec2 k = floor(uCentro / PASO), c = (floor(k / ${t.toFixed(1)}) * ${t.toFixed(1)} + aIJ) * PASO;
  vec3 p = puntoPiso(c); vec3 w = vec3(c.x, p.x, c.y);
  vCol = mix(vec3(0.0085, 0.030, 0.078), vec3(1.0, 0.54, 0.006), p.z);
  float f = bruma(w); vS = f > 0.97 ? 1.0 : sombraEn(w);
  if (uHueco.x > 0.0) { vec2 q = abs(c - k * PASO); p.y *= q.x < uHueco.x && q.y < uHueco.y ? 0.0 : smoothstep(0.55, 0.95, uAltura); }
  poner(w, f > 0.985 || p.x < -p.y ? 0.0 : p.y);
}`,l);return c.userData.centro=r,c}function Dd(n,{semilla:e=1,reg:t=7,piso:i=null}={}){let r=n.length,s=new Float32Array(r*4),o=new Float32Array(r*4),a=new Float32Array(r*4),l=e,c=()=>(l=l*16807%2147483647)/2147483647;n.forEach((m,g)=>{s.set([m.x,m.y,m.z,m.r],g*4);let[v,y]=i?i(c):[m.x+(c()-.5)*2*t,m.z+3+(c()-.35)*3.2*t],S=Math.round(v/sl)*sl,b=Math.round(y/sl)*sl;o.set([S,b,c(),c()],g*4),a.set([c()-.5,c()-.5,c(),m.tono||0],g*4)});let u=m=>{let g=cg();return g.setAttribute("aCasa",new Hn(s,4)),g.setAttribute("aPiso",new Hn(o,4)),g.setAttribute("aAzar",new Hn(a,4)),g.instanceCount=r,g},f={uForma:{value:0},uEstalla:{value:0},uTinte:{value:0},uRaton:{value:new nt(0,0,0,0)},uMueve:{value:new nt(0,0,0,0)},uSale:{value:new nt(0,.65,16,26)}},h=`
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
}`,p=ug(u(),d,f),_=new Rt(u(),new Wt({vertexShader:k1+d,fragmentShader:z1,uniforms:vr(f),lights:!0,defines:{SUAVE:1},transparent:!0,depthWrite:!1}));return _.frustumCulled=!1,_.renderOrder=20,_.receiveShadow=!0,p.castShadow=!0,p.customDepthMaterial=new Wt({uniforms:vr(f,!1),side:2,vertexShader:`#include <common>
${yr}
uniform vec4 uAuto[6];
const float PASO = ${sl.toFixed(3)};
varying vec2 vQ;
${h}
void main(){ float r, am; vec3 w = lugar(r, am); vec4 mv = viewMatrix * vec4(w, 1.0); mv.xy += position.xy * r; vQ = position.xy; gl_Position = projectionMatrix * mv; }`,fragmentShader:"varying vec2 vQ; void main(){ if (dot(vQ, vQ) > 1.0) discard; gl_FragColor = vec4(1.0); }"}),{malla:p,suave:_,u:f,n:r}}function V1(n,e=150){let t=n.length*e,i=new Float32Array(t*4),r=new Float32Array(t*4),s=77,o=()=>(s=s*16807%2147483647)/2147483647,a=0;n.forEach((h,d)=>{for(let p=0;p<e;p++,a++){let _=1-(p+.5)/e*2,m=p*2.399963,g=Math.sqrt(1-_*_),v=h.r*(.62+.42*Math.pow(o(),.45)),y=_<0?_*.62:_*.95;i.set([h.x+Math.cos(m)*g*v,h.h+y*v,h.z+Math.sin(m)*g*v,(.1+.11*o())*(h.r/2.1)],a*4),r.set([o(),o(),d,(_+1)/2],a*4)}});let l=cg();l.setAttribute("aCasa",new Hn(i,4)),l.setAttribute("aAzar",new Hn(r,4)),l.instanceCount=t;let c={uFlor:{value:0},uFlorC:{value:new nt(0,0,0,0)}},u=`
attribute vec4 aCasa, aAzar; uniform float uFlor; uniform vec4 uFlorC;
vec3 lugar(out float r, out float fl){
  vec3 p = aCasa.xyz; float t = uTiempo * 0.9 + aCasa.x * 0.13 + aCasa.z * 0.09;
  p += vec3(sin(t + aAzar.x * 6.0) * 0.09, sin(t * 0.8 + aAzar.y * 6.0) * 0.06, cos(t * 0.7) * 0.07);
  float d = distance(aCasa.xz, uFlorC.xy); fl = smoothstep(0.0, 1.0, (uFlorC.z - d) / 14.0 - aAzar.x * 0.7) * uFlor;
  r = aCasa.w * (1.0 + fl * 0.38 + 0.35 * sin(fl * 3.1416));
  return p;
}
`,f=ug(l,u+`
void main(){
  float r, fl; vec3 w = lugar(r, fl); float f = bruma(w);
  vec3 tinta = mix(vec3(0.010, 0.040, 0.10), vec3(0.055, 0.15, 0.30), aAzar.w * 0.75);
  vCol = mix(tinta, mix(vec3(1.0, 0.44, 0.002), vec3(1.0, 0.66, 0.05), aAzar.y), fl);
  vS = f > 0.97 ? 1.0 : mix(0.35, 1.0, aAzar.w) ; poner(w, f > 0.985 ? 0.0 : r);
}`,c);return f.castShadow=!0,f.customDepthMaterial=new Wt({uniforms:vr(c,!1),side:2,vertexShader:`#include <common>
${yr}
varying vec2 vQ;
${u}
void main(){ float r, fl; vec3 w = lugar(r, fl); vec4 mv = viewMatrix * vec4(w, 1.0); mv.xy += position.xy * r * 1.25; vQ = position.xy; gl_Position = projectionMatrix * mv; }`,fragmentShader:"varying vec2 vQ; void main(){ if (dot(vQ, vQ) > 1.0) discard; gl_FragColor = vec4(1.0); }"}),{malla:f,u:c}}var fg={value:0};function G1(n){let t=new Ya([[-700,-700],[700,-700],[700,700],[-700,700]].map(([s,o])=>({x:s,y:o})));for(let[s,o,a,l]of n){let c=new Eo;c.moveTo(s,-o),c.lineTo(a,-o),c.lineTo(a,-l),c.lineTo(s,-l),c.closePath(),t.holes.push(c)}let i=new Rc(t);i.rotateX(-Math.PI/2);let r=new Rt(i,new Wt({lights:!0,uniforms:vr({uLoteS:fg}),vertexShader:`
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
${yr}
${qs}
${lg}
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
}`}));return r.receiveShadow=!0,r.frustumCulled=!1,r}function H1(n,e,t=[],i=.6){let[r,s,o,a]=lt.uPlanoR.value.toArray(),l=Math.round(o/i),c=Math.round(a/i),u=l*c,f=new Float32Array(u).fill(1),h=new Float32Array(u).fill(1),d=new Float32Array(u).fill(1),p=(v,y,S)=>{let b=Math.max(0,Math.floor((v[0]-y-r)/i)),w=Math.min(l-1,Math.ceil((v[2]+y-r)/i)),x=Math.max(0,Math.floor((v[1]-y-s)/i)),M=Math.min(c-1,Math.ceil((v[3]+y-s)/i));for(let E=x;E<=M;E++){let A=s+(E+.5)*i,I=Math.max(v[1]-A,A-v[3]);for(let L=b;L<=w;L++){let D=r+(L+.5)*i,F=Math.max(v[0]-D,D-v[2]);S(E*l+L,F>0&&I>0?Math.sqrt(F*F+I*I):Math.max(F,I))}}},_=(v,y)=>1-(v<=0?y:y*(.62*Math.exp(-v/.9)+.38*Math.exp(-v/4.6)));for(let v of n)p(v,14,(y,S)=>{f[y]*=_(S,v[4])});for(let v of t)p(v,14,(y,S)=>{d[y]*=_(S,v[4])});for(let v of e)p(v,1.2,(y,S)=>{h[y]=Math.min(h[y],Math.min(1,Math.max(0,S/1.1+.5)))});let m=new Uint8Array(u*4);for(let v=0;v<u;v++)m[v*4]=h[v]*255,m[v*4+1]=f[v]*255,m[v*4+2]=d[v]*255,m[v*4+3]=255;let g=new gr(m,l,c,ai,Wn);return g.minFilter=g.magFilter=nn,g.wrapS=g.wrapT=Qi,g.needsUpdate=!0,g}function W1(){let n=new xi;n.setAttribute("position",new jt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let e=new Rt(n,new Wt({depthTest:!1,depthWrite:!1,uniforms:vr({},!1),vertexShader:"varying vec3 vD; void main(){ vec4 a = inverse(projectionMatrix) * vec4(position.xy, 1.0, 1.0); vD = transpose(mat3(viewMatrix)) * (a.xyz / a.w); gl_Position = vec4(position.xy, 1.0, 1.0); }",fragmentShader:`#include <common>
${yr}
${qs}
varying vec3 vD; void main(){ gl_FragColor = vec4(fondo(cameraPosition + vD), 1.0);
#include <colorspace_fragment>
}`}));return e.frustumCulled=!1,e.renderOrder=-100,e}var q1=2.28,Ld=Qc-q1,tu=.1;function dg(n,e,t,i,r,s){let o=[n[0]+Math.sin(e)*r,n[1]+Math.cos(e)*r],a=[t[0]-Math.sin(i)*s,t[1]-Math.cos(i)*s],l=[];for(let c=0;c<=400;c++){let u=c/400,f=1-u;l.push([0,1].map(h=>f*f*f*n[h]+3*f*f*u*o[h]+3*f*u*u*a[h]+u*u*u*t[h]))}return l}function X1(n,e){let t=[],i=0,[r,s]=n[0],o=null;for(let a=1;a<n.length;a++){let[l,c]=n[a],u=l-r,f=c-s,h=Math.hypot(u,f);if(h<1e-6)continue;let d=Math.atan2(u,f);if(o!==null)for(;d-o>Math.PI;)d-=2*Math.PI;if(o!==null)for(;d-o<-Math.PI;)d+=2*Math.PI;o=d;for(let p=tu-i;p<=h;p+=tu)t.push({x:r+u*p/h,z:s+f*p/h,h:o,c:e}),e+=tu*Math.sin(o-e)/Ld;i=(i+h)%tu,r=l,s=c}return t}function Y1({xd:n,zd:e,x0:t=5.2,z0:i=6}){let r=Math.PI,s=[n,e+Qc+.12],o=[n+13.5,e+26.5],a=1.12,c=X1([...dg(s,0,o,a,10,9)],0).reverse(),u=X1([[t,i],...dg([t,e+38],r,[n-26,e+20.5],r/2,9,11),...dg([n-26,e+20.5],r/2,o,a,14,9)],r),f=c[0].c-u[u.length-1].c;u.forEach((d,p)=>{let _=Xt((p/u.length-.6)/.4);d.c+=f*_*_});let h=(d,p)=>{let _=Xt(p)*(d.length-1),m=Math.min(d.length-2,Math.floor(_)),g=_-m,v=d[m],y=d[m+1];return{x:Mr(v.x,y.x,g),z:Mr(v.z,y.z,g),h:Mr(v.h,y.h,g),c:Mr(v.c,y.c,g)}};return{entrada:d=>h(u,d),reversa:d=>h(c,d),largo:u.length*tu}}function j1(n){return(e,t)=>{for(let i of n)if(e>i.x0&&e<i.x1&&t>=i.z-.5&&t<i.z+qn)return-Kc*(1-Math.max(0,t-i.z)/qn);return 0}}function pg(n,e,t){let i=Math.sin(e.h),r=Math.cos(e.h),s=t(e.x,e.z),o=t(e.x+i*4.14,e.z+r*4.14);n.tractor.rotation.order=n.caja.rotation.order="YXZ",n.tractor.position.set(e.x,s,e.z),n.tractor.rotation.set(-Math.atan2(o-s,4.14),e.h,0);let a=Math.sin(e.c),l=Math.cos(e.c),c=e.x-a*Ld,u=e.z-l*Ld,f=t(c,u),h=Math.atan2(s-f,Ld);return n.caja.position.set(e.x-a*Qc,f-Math.tan(h)*q1,e.z-l*Qc),n.caja.rotation.set(-h,e.c,0),[e.x-a*5.6,e.z-l*5.6,a,l]}var Zt=20,G3=96,Bi=n=>30-G3*n,sn=-20,gg=50,mg=5,ol=1,jr=2,H3={D:["A","K","K","B","A"],I:["A","A","B","A","B"]};function Z1(n,{fino:e=!0}={}){let t=Cd(),i=ig(),r=Rd(),s=(T,O=t,$=n,X=r)=>{let oe=new Rt(T,O);return oe.receiveShadow=!0,X&&(oe.castShadow=!0,oe.customDepthMaterial=X),$.add(oe),oe},o=(T,O,$)=>{let X=s(T,O,$,null);return X.renderOrder=5,X},a=T=>{let O=new rn,$=new rn;return T(O,$),[O.geometria(),$.nv?$.geometria():null]},l=b1(),c={},u={},f={},h=(T,O)=>u[T+O]||(u[T+O]=a(($,X)=>{let oe=T==="B"?d1:Ad,fe=O==="I"?-1:1;$.dentro({sx:fe},()=>X.dentro({sx:fe},()=>oe($,X)))})),d={I1:0,D1:1,I0:2,D0:3};for(let T of["D","I"])H3[T].forEach((O,$)=>{let X=new En;X.position.set(T==="D"?Zt:-Zt,0,Bi($)),n.add(X);let oe;if(O==="K"){let q=new Ed(l.lista.length),Q=Cd({piezas:q.tex});oe=s(l.geo,Q,X,Rd(q.tex)),o(l.vid,ig(q.tex),X),c[$]=q,oe.frustumCulled=!1}else{let[q,Q]=h(O,T);oe=s(q,t,X),Q&&o(Q,i,X)}let fe=d[T+$];if(fe!==void 0&&Mt.techo){let q=Mt.techo[fe];X.userData.letra=[q[0],q[1],(q[2]-q[0])*(T==="I"?-1:1),0]}oe.onBeforeRender=()=>{let q=X.userData.letra,Q=oe.material.uniforms.uLetra.value;q?Q.fromArray(q):Q.set(0,0,0,0),oe.material.uniformsNeedUpdate=!0},f[T+$]=X});let p=Bi(jr),_=new En,m=[Zt+23.5,p-21.5];_.position.set(m[0],0,m[1]),n.add(_),f["D"+jr].position.set(Zt-m[0],0,p-m[1]),_.add(f["D"+jr]);let g=new rn;C1(g);let v=s(g.geometria(),t,f["D"+jr]);n.add(W1());let y=[],S=[],b=[],w=[],x=[];for(let T of["D","I"])for(let O=0;O<mg;O++){let $=T==="D",X=Bi(O),oe=(q,Q,ve,Pe)=>$?[Zt+q,Q,Zt+ve,Pe]:[-Zt-ve,Q,-Zt-q,Pe],fe=$&&O===jr;y.push(oe(cn[0],X,cn[1],X+qn)),$&&x.push({x0:Zt+cn[0],x1:Zt+cn[1],z:X}),(fe?b:S).push([...oe(0,X-Ui,Fi,X),.55],[...oe(-1.9,X-13.6,11,X+1.9),.6]),fe||w.push(oe(-.6,X-Ui-.6,Fi+.6,X+.6),oe(-3,X-14,11.6,X+2.6),oe(cn[0]-1,X,cn[1]+1,X+qn+.6))}S.push([-1.6,sn-5.4,1.6,sn+4.6,.5],[-19.5,sn-1.7,-18,sn+1.7,.55],[18,sn-1.7,19.5,sn+1.7,.55]),w.push([-2,sn-5.8,2,sn+5],[-20,sn-2.2,-17.6,sn+2.2],[17.6,sn-2.2,20,sn+2.2]),lt.uPlano.value=H1(S,w,b),lt.uLote.value.set(Zt+(Yr[0]+Yr[2])/2,p+(Yr[1]+Yr[3])/2,(Yr[2]-Yr[0])/2+.6,(Yr[3]-Yr[1])/2+.6);let M=G1(y);n.add(M);let E=new fs(cn[1]-cn[0]+.2,qn+.2);E.rotateX(-Math.PI/2),E.translate(Zt+(cn[0]+cn[1])/2,.006,p+qn/2);let A=new Rt(E,M.material);A.receiveShadow=!0,n.add(A);let I=e?150:96,L=e?170:116,D=hg(I,L),F=hg(84,84,{salto:6,hueco:[(I/2-1)*1.2,(L/2-1)*1.2],centro:D.userData.centro});n.add(D,F);let G=22,W=5.9,B=4,V=W/G,N=[];for(let[T,O,$]of ng("IMAX",G,{espacio:.045,ancho:.94}))for(let X=0;X<B;X++)N.push({x:T*W,y:O*W+.55,z:gg-X*V,r:V*.53*(.55+.45*Math.min(1,$)),tono:0});let P=Dd(N);P.u.uSale.value.x=1,n.add(P.malla,P.suave);let re=ng("BIENVENIDO",9,{espacio:.16,umbral:.42,peso:800}).map(([T,O,$])=>({x:T*1.28,y:O*1.28+6.32,z:sn+2.23,r:.078*(.7+.3*$),tono:1})),ge=Dd(re,{semilla:5});n.add(ge.malla,ge.suave);let Te=[],Z=6.4,ae=e?1900:1e3,J=Zt+24,ne=p-26,te=15.5;for(let T=0;T<ae;T++){let O=(T+.5)/ae,$=T*2.399963,X=1-2*O,oe=X*Z,fe=Math.sqrt(1-X*X)*Z,q=Math.cos($),Q=Math.sin($);if(X<-.42){let Pe=(X+1)/.58,U=-.42*Z,se=Math.sqrt(1-.42*.42)*Z;oe=-2.25*Z+(U+2.25*Z)*Math.pow(Pe,.72),fe=se*(oe+2.25*Z)/(U+2.25*Z)}let ve=Math.abs(Q*fe)/Z>.55&&Math.hypot(q*fe,oe)<Z*.46;Te.push({x:J+q*fe,y:te+2.25*Z+oe,z:ne+Q*fe,r:.52,tono:ve?0:1})}let le=Dd(Te,{semilla:9,piso:T=>{let O=T()<.6?0:1,$=T();return O?[J-34-T()*14,ne-34+$*84]:[J-40+$*70,ne+48+T()*16]}});le.u.uMueve.value.set(J,ne,0,0),le.u.uSale.value.set(0,.1,5,9),n.add(le.malla,le.suave);let[Ge,he]=a((T,O)=>U1(T,O)),Le=new En;Le.position.z=sn,n.add(Le),s(Ge,t,Le),o(he,i,Le);let Ae=ag.map(([T,O,$,X])=>{let[oe]=a(q=>B1(q,X)),fe=s(oe,t,Le);return fe.position.set(T,O,$),fe.userData.s=X,fe}),we=[],Ne=new rn;for(let T of[-1,1])for(let O=0;O<mg;O++)for(let $=0;$<5;$++){let X=Bi(O)-19-$*8.4,oe=T*14.4;Math.abs(X-sn)<7||we.push({x:oe,z:X,h:4.7+$%3*.35,r:2.05+($*7+O*3)%4*.16})}for(let T of we)Ne.cil(T.x,0,T.z,.13,T.h-.6,"y",7,{c:k.tinta},.07),Ne.viga([T.x,T.h-1.9,T.z],[T.x+.8,T.h-.3,T.z+.4],.07,.07,{c:k.tinta}),Ne.viga([T.x,T.h-1.6,T.z],[T.x-.7,T.h-.1,T.z-.5],.07,.07,{c:k.tinta});s(Ne.geometria());let _e=V1(we,e?170:90);n.add(_e.malla);let[Y]=a(T=>rg(T)),[Be]=a(T=>P1(T)),[st]=a(T=>rg(T,{color:k.amarillo})),$e=j1(x),Re=[],Ye=(T=!1)=>{let O={tractor:s(T?st:Y),caja:s(Be),i:Re.length};return Re.push(O),O.ver=$=>{O.tractor.visible=O.caja.visible=$,$||lt.uAuto.value[O.i]?.set(0,9999,1,0)},O},Je=[],z=new In,ke=5,Ze=()=>(ke=ke*16807%2147483647)/2147483647;for(let T of["D","I"])for(let O=0;O<mg;O++)Sr.forEach(($,X)=>{T==="D"&&(O===jr||O===ol&&(X===2||X===3))||Ze()<.45&&Je.push([(T==="D"?1:-1)*(Zt+$),Bi(O)+.1])});let pe=((T,O,$)=>{let X=new Ao(T.clone(),t,O.length),oe=new Float32Array(O.length*4).fill(1);return O.forEach(([fe,q],Q)=>{z.position.set(fe,0,q),z.rotation.set(.0745,0,0),z.position.y=-1.25,z.updateMatrix(),X.setMatrixAt(Q,z.matrix),oe[Q*4+3]=0}),X.geometry.setAttribute("aInst",new Hn(oe,4)),X.castShadow=X.receiveShadow=!0,X.customDepthMaterial=r,X.frustumCulled=!1,n.add(X),X})(Be,Je),ct=new Oe(0,9),We=Cd({crece:ct}),Se=N1(We,Rd(null,ct));Se.grupo.position.set(Zt,0,Bi(ol)),n.add(Se.grupo),Se.crece=ct;let R=F1(t,r);return R.grupo.position.set(Zt+Fi+9,0,p-26),n.add(R.grupo),{mat:t,kit:l,tablas:c,naves:f,hero:_,placa:v,tapa:A,suelo:M,puntos:D,lejanos:F,letras:P,aviso:ge,senal:le,caseta:Le,plumas:Ae,verde:_e,camion:Ye,camiones:Re,parados:pe,arb:we,interior:Se,grua:R,alto:$e}}var Uo=100,W3=Zt+Sr[1],K1=Zt+Sr[2],al=Zt+23.1,br=Bi(ol),h4=Bi(jr),$1=[[0,{px:0,py:3.9,pz:92,tx:0,ty:7.4,tz:40,fov:36,sx:0,sy:.03}],[6,{px:0,py:3.6,pz:82,tx:0,ty:6.4,tz:30,fov:36,sx:0,sy:.03}],[10,{px:0,py:4,pz:62,tx:0,ty:5.8,tz:10,fov:38,sx:0,sy:0}],[13.5,{px:0,py:4.6,pz:30,tx:0,ty:5.4,tz:-20,fov:40,sx:0,sy:0}],[17,{px:1.6,py:4.9,pz:8,tx:2,ty:4.6,tz:-30,fov:40,sx:0,sy:0}],[21,{px:4.6,py:4.3,pz:-20,tx:15,ty:3.6,tz:-56,fov:44,sx:0,sy:0}],[25,{px:13,py:9.4,pz:-27,tx:45,ty:1.6,tz:-57,fov:47,sx:.17,sy:0}],[28.5,{px:23,py:7.4,pz:-29,tx:43,ty:2.2,tz:-64,fov:46,sx:.18,sy:0}],[31.2,{px:41,py:3.8,pz:-40,tx:44,ty:2.2,tz:-68,fov:46,sx:.03,sy:0}],[33.5,{px:K1,py:1.75,pz:br+2,tx:K1-.2,ty:2.4,tz:br-24,fov:52,sx:0,sy:0}],[36.5,{px:al+.3,py:2.2,pz:br-13,tx:al,ty:3.6,tz:br-40,fov:54,sx:0,sy:0}],[39.5,{px:al,py:5.4,pz:br-29,tx:al,ty:5.2,tz:br-60,fov:52,sx:0,sy:0}],[42.3,{px:al,py:22,pz:br-38,tx:al,ty:0,tz:br-82,fov:46,sx:0,sy:0}],[46,{px:22,py:34,pz:-112,tx:40,ty:0,tz:-178,fov:42,sx:.08,sy:0}],[51,{px:-16,py:27,pz:-112,tx:42,ty:3,tz:-184,fov:40,sx:.15,sy:0}],[58,{px:-40,py:19,pz:-122,tx:42,ty:5,tz:-186,fov:40,sx:.15,sy:0}],[64,{px:-48,py:12,pz:-134,tx:42,ty:5,tz:-186,fov:40,sx:.15,sy:0}],[69,{px:-58,py:20,pz:-122,tx:44,ty:13,tz:-184,fov:40,sx:-.13,sy:0}],[77,{px:-66,py:26,pz:-108,tx:44,ty:13,tz:-184,fov:40,sx:-.13,sy:0}],[81,{px:-56,py:48,pz:-78,tx:30,ty:0,tz:-168,fov:40,sx:-.04,sy:0}],[90,{px:0,py:140,pz:166,tx:0,ty:0,tz:-44,fov:38,sx:0,sy:.15}],[100,{px:0,py:151,pz:177,tx:0,ty:0,tz:-40,fov:38,sx:0,sy:.15}]],X3=[[0,{b0:56,b1:128,fx:44,fz:-100,fw:400,fl:400,ff:0,fs:30,ox:0,oz:26,os:78}],[8,{b0:56,b1:132,ox:0,oz:10,os:72,ff:0}],[13,{b0:60,b1:160,ox:0,oz:-26,os:66,ff:0}],[23,{b0:60,b1:150,ox:34,oz:-52,os:58,ff:0}],[33,{b0:60,b1:150,ox:44,oz:-92,os:50,ff:0}],[42,{b0:60,b1:150,fx:44,fz:-140,fw:40,fl:70,ff:0,fs:40,ox:44,oz:-110,os:74}],[47,{b0:110,b1:250,fx:44,fz:-184,fw:34,fl:44,ff:.86,fs:34,ox:44,oz:-178,os:66}],[66,{b0:120,b1:260,fx:44,fz:-184,fw:34,fl:44,ff:.86,fs:34,ox:44,oz:-178,os:66}],[70,{b0:125,b1:270,fx:44,fz:-184,fw:40,fl:46,ff:1,fs:30,ox:44,oz:-178,os:70}],[79,{b0:130,b1:300,fx:44,fz:-184,fw:40,fl:46,ff:1,fs:30,ox:40,oz:-176,os:78}],[89,{b0:262,b1:405,fx:0,fz:-70,fw:100,fl:180,ff:1,fs:110,ox:0,oz:-60,os:160}],[100,{b0:276,b1:422,fx:0,fz:-70,fw:100,fl:180,ff:1,fs:110,ox:0,oz:-60,os:160}]],q3={0:{py:4.6,pz:120,ty:9.6,tz:40,fov:41,sy:.11},6:{py:4.2,pz:108,ty:8.4,tz:30,fov:42,sy:.09},10:{pz:80,ty:6.6,fov:45,sy:.03},13.5:{px:.8,pz:48,tx:.8,ty:5.6,fov:48},17:{px:2,pz:25,tx:2,ty:5.2,fov:50},21:{px:4.4,py:5.2,pz:-21,tx:17,tz:-58,fov:62},25:{px:-13,py:22,pz:-29,tx:46,ty:2,tz:-62,fov:60,sy:.19},28.5:{px:3,py:15,pz:-30,tx:48,ty:2,tz:-62,fov:60,sy:.19},31.2:{fov:58,sy:.05},33.5:{fov:64},36.5:{fov:66},39.5:{fov:64},42.3:{fov:58},46:{px:-14,py:74,pz:-84,tx:42,tz:-182,fov:54,sy:.18},51:{px:-58,py:66,pz:-76,tx:43,tz:-184,fov:54,sy:.18},58:{px:-86,py:50,pz:-82,tx:43,tz:-184,fov:54,sy:.18},64:{px:-98,py:38,pz:-92,tx:43,tz:-184,fov:54,sy:.18},69:{px:-108,py:44,pz:-72,tx:44,ty:15,tz:-184,fov:54,sy:.2},77:{px:-114,py:50,pz:-58,tx:44,ty:15,tz:-184,fov:54,sy:.2},81:{px:-80,py:100,pz:-10,tz:-160,fov:54,sy:.14},90:{py:266,pz:176,tz:-46,fov:52,sy:.15},100:{py:280,pz:186,tz:-44,fov:52,sy:.15}},Y3=Jc($1),j3=Jc($1.map(([n,e])=>[n,{...e,sx:0,...q3[n]}])),Z3=Jc(X3);function J1(n){let e=Y1({xd:W3,zd:br,z0:14}),t=n.camion(),i=[n.camion(!0),n.camion(),n.camion(!0)],r=Jc([[11.5,{s:0}],[15.2,{s:26.4}],[17,{s:26.4}],[24.2,{s:e.largo}]]),s={},o={},a={},l={},c=-1,u="",f=null,h=lt.uAuto.value;function d(p,_,m=0){Y3(p,s);let g=1;if(m>0){j3(p,o);let V=N=>Math.hypot(N.px-N.tx,N.py-N.ty,N.pz-N.tz);g=V(s);for(let N in o)s[N]=Mr(s[N],o[N],m);g=Mr(1.25,Xt(V(s)/g,1,2.2),un(5,11,p))}Z3(p,a),r(p,l),lt.uTiempo.value=_,a.b0*=g,a.b1*=g,lt.uBruma.value.set(a.b0,a.b1,0,0),lt.uFoco.value.set(a.fx,a.fz,a.fw,a.fl),lt.uFocoF.value.set(a.ff,a.fs),n.letras.u.uEstalla.value=Ut(6.4,13.4,p),n.letras.malla.visible=n.letras.suave.visible=p<13.6,n.letras.malla.castShadow=p<13.6,n.aviso.u.uForma.value=Ut(10.5,14.6,p),n.aviso.u.uEstalla.value=Ut(18.8+.8*m,22.4+.5*m,p),n.aviso.malla.visible=n.aviso.suave.visible=p>10.4&&p<23;let v=Yn(Ut(15.4,17,p))*1.3;n.plumas.forEach(V=>{V.rotation.z=v*V.userData.s});let y=p<24.6?e.entrada(l.s/e.largo):e.reversa(Yn(Ut(24.8,30,p)));t.ver(p>9&&p<50),p>9&&p<50&&h[t.i].set(...pg(t,y,n.alto));let S=Xt(_-(f??_),0,.1);f=_;let b=p>79.5,w=0;i.forEach((V,N)=>{b!==V.fin&&(V.fin=b,V.z=b?[70,-60,-230][N]:null,V.sig=_+[3.2,13,23][N]);let P=b&&N===1?-1:1,re=P>0?-5.2:5.2,ge=P>0?-300:95;if(V.z===null)if(p<7.5&&_>V.sig&&N<2)V.z=-72;else{V.ver(!1);return}if(V.z+=P*(b?13:10.5)*S,(P>0?V.z>125:V.z<-300)&&(V.z=b?ge:null,V.sig=_+9,V.z===null)){V.ver(!1);return}if(!b&&p>24){V.z=null,V.ver(!1);return}V.ver(!0),h[V.i].set(...pg(V,{x:re,z:V.z,h:P<0?Math.PI:0,c:P<0?Math.PI:0},n.alto)),P>0&&(w=Math.max(w,un(sn-26,sn-9,V.z)*(1-un(sn+17,sn+24,V.z))))}),n.plumas[0].rotation.z=-Math.max(v,w*1.3);let x={2:Yn(Ut(29.6,31.2,p)),3:Yn(Ut(27.6,30.6,p))},M=p<47.5?p:0,E=[x[2],x[3],p>36&&p<47.5?p:0].map(V=>V.toFixed(4)).join();E!==u&&(u=E,E1(n.kit,n.tablas[ol],x,M>36?V=>{let N=Math.abs(V.piv[0]-23)/30,P=Math.abs(V.piv[2]+38)/40;return Xt((M-36.6-(N*.8+P*1.5))/2.6)}:null)),n.interior.grupo.visible=p>27&&p<50,n.interior.crece.set(Mr(br-4,br-84,Ut(31,38.6,p)),9),n.interior.grupo.visible&&O1(n.interior,_);let A=Ut(44,64,p);lt.uLoteF.value=Ut(41.6,45.6,p),fg.value=un(.5,.75,A)*(1-un(66.5,68.5,p)*(1-un(78.6,80.2,p))),Math.abs(A-c)>1e-5&&(c=A,A1(n.kit,n.tablas[jr],A)),n.placa.visible=p>45.6,n.naves["D"+jr].visible=p>43.9;let I=n.grua,L=Yn(Ut(43,47,p))*(1-Yn(Ut(63.5,66,p)));I.grupo.visible=L>.001,I.grupo.scale.set(1,Math.max(.001,L),1),I.poner(Math.PI-.55+1.15*Math.sin((p-46.5)*.62),22+12*Math.sin(p*.9),13+7*Math.sin(p*1.7));let D=Yn(Ut(66,69.5,p))*(1-Math.pow(Ut(77.6,80,p),2.2)),F=Yn(Ut(67,78.4,p));n.hero.position.y=D*13,n.hero.rotation.y=.62*Yn(Ut(66.5,71,p))-1.12*Yn(Ut(70.6,75.4,p))+.5*Yn(Ut(75,78.6,p)),n.tapa.visible=A<=T1.rampa[0]||D>.001;let G=n.senal;G.u.uForma.value=Ut(68.4,72.6,p),G.u.uEstalla.value=Ut(76.8,80.4,p),G.malla.visible=G.suave.visible=p>68.3&&p<80.6,G.u.uMueve.value.z=Math.atan2(s.px-44,s.pz+184)+.32*Math.sin(_*.9)+(1-Yn(Ut(68.4,73.4,p)))*5,G.u.uMueve.value.w=D*13+Math.sin(_*1.4)*.5;for(let V of["I1","I2","I3"])n.naves[V].visible=p<45||p>79.6;n.naves["D"+ol].visible=p<50.5||p>79.6;let W=Ut(79.9,91,p);lt.uOnda.value.set(44,-184,W*260,W>0&&W<1?Math.pow(1-W,.8):0),lt.uRed.value.set(un(82,86,p),30+Ut(82,92,p)*280,0,0),n.verde.u.uFlor.value=p>79?1:0,n.verde.u.uFlorC.value.set(44,-184,Ut(80.5,92,p)*300,0);let B=Ut(85,94,p);for(let V in n.naves){let N=n.naves[V].userData.letra;N&&(N[3]=Xt(B*1.6-(+V[1]?0:.3)-(V[0]==="D"?.15:0)))}return lt.uAltura.value=un(24,80,s.py),lt.uReflejoF.value=1-un(9,34,s.py),{c:s,a}}return{aplicar:d,viaje:e}}function ms(n){if(n===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return n}function aS(n,e){n.prototype=Object.create(e.prototype),n.prototype.constructor=n,n.__proto__=e}var Mi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},au={duration:.5,overwrite:!1,delay:0},Dg,Dn,qt,ir=1e8,It=1/ir,wg=Math.PI*2,K3=wg/4,$3=0,lS=Math.sqrt,J3=Math.cos,Q3=Math.sin,wn=function(e){return typeof e=="string"},on=function(e){return typeof e=="function"},_s=function(e){return typeof e=="number"},Xd=function(e){return typeof e>"u"},$r=function(e){return typeof e=="object"},Si=function(e){return e!==!1},Lg=function(){return typeof window<"u"},Nd=function(e){return on(e)||wn(e)},cS=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Zn=Array.isArray,eP=/random\([^)]+\)/g,tP=/,\s*/g,Q1=/(?:-?\.?\d|\.)+/gi,Ng=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Vo=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,_g=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Og=/[+-]=-?[.\d]+/,nP=/[^,'"\[\]\s]+/gi,iP=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,$t,Zr,Tg,Fg,ki={},Bd={},uS,hS=function(e){return(Bd=cl(e,ki))&&Kn},qd=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},lu=function(e,t){return!t&&console.warn(e)},fS=function(e,t){return e&&(ki[e]=t)&&Bd&&(Bd[e]=t)||ki},cu=function(){return 0},rP={suppressEvents:!0,isStart:!0,kill:!1},Od={suppressEvents:!0,kill:!1},sP={suppressEvents:!0},Ug={},$s=[],Ag={},dS,vi={},xg={},eS=30,Fd=[],Bg="",zg=function(e){var t=e[0],i,r;if($r(t)||on(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(r=Fd.length;r--&&!Fd[r].targetTest(t););i=Fd[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new Hg(e[r],i)))||e.splice(r,1);return e},Js=function(e){return e._gsap||zg(rr(e))[0]._gsap},kg=function(e,t,i){return(i=e[t])&&on(i)?e[t]():Xd(i)&&e.getAttribute&&e.getAttribute(t)||i},li=function(e,t){return(e=e.split(",")).forEach(t)||e},an=function(e){return Math.round(e*1e5)/1e5||0},Kt=function(e){return Math.round(e*1e7)/1e7||0},Go=function(e,t){var i=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+r:i==="-"?e-r:i==="*"?e*r:e/r},oP=function(e,t){for(var i=t.length,r=0;e.indexOf(t[r])<0&&++r<i;);return r<i},zd=function(){var e=$s.length,t=$s.slice(0),i,r;for(Ag={},$s.length=0,i=0;i<e;i++)r=t[i],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Vg=function(e){return!!(e._initted||e._startAt||e.add)},pS=function(e,t,i,r){$s.length&&!Dn&&zd(),e.render(t,i,r||!!(Dn&&t<0&&Vg(e))),$s.length&&!Dn&&zd()},mS=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(nP).length<2?t:wn(e)?e.trim():e},gS=function(e){return e},Vi=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},aP=function(e){return function(t,i){for(var r in i)r in t||r==="duration"&&e||r==="ease"||(t[r]=i[r])}},cl=function(e,t){for(var i in t)e[i]=t[i];return e},tS=function n(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=$r(t[i])?n(e[i]||(e[i]={}),t[i]):t[i]);return e},kd=function(e,t){var i={},r;for(r in e)r in t||(i[r]=e[r]);return i},ru=function(e){var t=e.parent||$t,i=e.keyframes?aP(Zn(e.keyframes)):Vi;if(Si(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},lP=function(e,t){for(var i=e.length,r=i===t.length;r&&i--&&e[i]===t[i];);return i<0},_S=function(e,t,i,r,s){i===void 0&&(i="_first"),r===void 0&&(r="_last");var o=e[r],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[r]=t,t._prev=o,t.parent=t._dp=e,t},Yd=function(e,t,i,r){i===void 0&&(i="_first"),r===void 0&&(r="_last");var s=t._prev,o=t._next;s?s._next=o:e[i]===t&&(e[i]=o),o?o._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},Qs=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Bo=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},cP=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Eg=function(e,t,i,r){return e._startAt&&(Dn?e._startAt.revert(Od):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},uP=function n(e){return!e||e._ts&&n(e.parent)},nS=function(e){return e._repeat?ul(e._tTime,e=e.duration()+e._rDelay)*e:0},ul=function(e,t){var i=Math.floor(e=Kt(e/t));return e&&i===e?i-1:i},Vd=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},jd=function(e){return e._end=Kt(e._start+(e._tDur/Math.abs(e._ts||e._rts||It)||0))},Zd=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=Kt(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),jd(e),i._dirty||Bo(i,e)),e},xS=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=Vd(e.rawTime(),t),(!t._dur||du(0,t.totalDuration(),i)-t._tTime>It)&&t.render(i,!0)),Bo(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-It}},Kr=function(e,t,i,r){return t.parent&&Qs(t),t._start=Kt((_s(i)?i:!i&&Gd(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==$t?nr(e,i,t):e._time)+t._delay),t._end=Kt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),_S(e,t,"_first","_last",e._sort?"_start":0),Gd(t)||(e._recent=t),r||xS(e,t),e._ts<0&&Zd(e,e._tTime),e},vS=function(e,t){return(ki.ScrollTrigger||qd("scrollTrigger",t))&&ki.ScrollTrigger.create(t,e)},yS=function(e,t,i,r,s){if(qg(e,t,s),!e._initted)return 1;if(!i&&e._pt&&!Dn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&dS!==yi.frame)return $s.push(e),e._lazy=[s,r],1},hP=function n(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||n(t))},Gd=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},fP=function(e,t,i,r){var s=e.ratio,o=t<0||!t&&(!e._start&&hP(e)&&!(!e._initted&&Gd(e))||(e._ts<0||e._dp._ts<0)&&!Gd(e))?0:1,a=e._rDelay,l=0,c,u,f;if(a&&e._repeat&&(l=du(0,e._tDur,t),u=ul(l,a),e._yoyo&&u&1&&(o=1-o),u!==ul(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||Dn||r||e._zTime===It||!t&&e._zTime){if(!e._initted&&yS(e,t,r,i,l))return;for(f=e._zTime,e._zTime=t||(i?It:0),i||(i=t&&!f),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&Eg(e,t,i,!0),e._onUpdate&&!i&&zi(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&zi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Qs(e,1),!i&&!Dn&&(zi(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},dP=function(e,t,i){var r;if(i>t)for(r=e._first;r&&r._start<=i;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=i;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},hl=function(e,t,i,r){var s=e._repeat,o=Kt(t)||0,a=e._tTime/e._tDur;return a&&!r&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:Kt(o*(s+1)+e._rDelay*s):o,a>0&&!r&&Zd(e,e._tTime=e._tDur*a),e.parent&&jd(e),i||Bo(e.parent,e),e},iS=function(e){return e instanceof jn?Bo(e):hl(e,e._dur)},pP={_start:0,endTime:cu,totalDuration:cu},nr=function n(e,t,i){var r=e.labels,s=e._recent||pP,o=e.duration()>=ir?s.endTime(!1):e._dur,a,l,c;return wn(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:i).totalDuration()/100:1)):a<0?(t in r||(r[t]=o),r[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&i&&(l=l/100*(Zn(i)?i[0]:i).totalDuration()),a>1?n(e,t.substr(0,a-1),i)+l:o+l)):t==null?o:+t},su=function(e,t,i){var r=_s(t[1]),s=(r?2:1)+(e<2?0:1),o=t[s],a,l;if(r&&(o.duration=t[1]),o.parent=i,e){for(a=o,l=i;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Si(l.vars.inherit)&&l.parent;o.immediateRender=Si(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new hn(t[0],o,t[s+1])},eo=function(e,t){return e||e===0?t(e):t},du=function(e,t,i){return i<e?e:i>t?t:i},Ln=function(e,t){return!wn(e)||!(t=iP.exec(e))?"":t[1]},mP=function(e,t,i){return eo(i,function(r){return du(e,t,r)})},Cg=[].slice,SS=function(e,t){return e&&$r(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&$r(e[0]))&&!e.nodeType&&e!==Zr},gP=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(r){var s;return wn(r)&&!t||SS(r,1)?(s=i).push.apply(s,rr(r)):i.push(r)})||i},rr=function(e,t,i){return qt&&!t&&qt.selector?qt.selector(e):wn(e)&&!i&&(Tg||!fl())?Cg.call((t||Fg).querySelectorAll(e),0):Zn(e)?gP(e,i):SS(e)?Cg.call(e,0):e?[e]:[]},Rg=function(e){return e=rr(e)[0]||lu("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return rr(t,i.querySelectorAll?i:i===e?lu("Invalid scope")||Fg.createElement("div"):e)}},MS=function(e){return e.sort(function(){return .5-Math.random()})},bS=function(e){if(on(e))return e;var t=$r(e)?e:{each:e},i=zo(t.ease),r=t.from||0,s=parseFloat(t.base)||0,o={},a=r>0&&r<1,l=isNaN(r)||a,c=t.axis,u=r,f=r;return wn(r)?u=f={center:.5,edges:.5,end:1}[r]||0:!a&&l&&(u=r[0],f=r[1]),function(h,d,p){var _=(p||t).length,m=o[_],g,v,y,S,b,w,x,M,E;if(!m){if(E=t.grid==="auto"?0:(t.grid||[1,ir])[1],!E){for(x=-ir;x<(x=p[E++].getBoundingClientRect().left)&&E<_;);E<_&&E--}for(m=o[_]=[],g=l?Math.min(E,_)*u-.5:r%E,v=E===ir?0:l?_*f/E-.5:r/E|0,x=0,M=ir,w=0;w<_;w++)y=w%E-g,S=v-(w/E|0),m[w]=b=c?Math.abs(c==="y"?S:y):lS(y*y+S*S),b>x&&(x=b),b<M&&(M=b);r==="random"&&MS(m),m.max=x-M,m.min=M,m.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(E>_?_-1:c?c==="y"?_/E:E:Math.max(E,_/E))||0)*(r==="edges"?-1:1),m.b=_<0?s-_:s,m.u=Ln(t.amount||t.each)||0,i=i&&_<0?RP(i):i}return _=(m[h]-m.min)/m.max||0,Kt(m.b+(i?i(_):_)*m.v)+m.u}},Pg=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var r=Kt(Math.round(parseFloat(i)/e)*e*t);return(r-r%1)/t+(_s(i)?0:Ln(i))}},wS=function(e,t){var i=Zn(e),r,s;return!i&&$r(e)&&(r=i=e.radius||ir,e.values?(e=rr(e.values),(s=!_s(e[0]))&&(r*=r)):e=Pg(e.increment)),eo(t,i?on(e)?function(o){return s=e(o),Math.abs(s-o)<=r?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=ir,u=0,f=e.length,h,d;f--;)s?(h=e[f].x-a,d=e[f].y-l,h=h*h+d*d):h=Math.abs(e[f]-a),h<c&&(c=h,u=f);return u=!r||c<=r?e[u]:o,s||u===o||_s(o)?u:u+Ln(o)}:Pg(e))},TS=function(e,t,i,r){return eo(Zn(e)?!t:i===!0?!!(i=0):!r,function(){return Zn(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(r=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*r)/r})},_P=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(r){return t.reduce(function(s,o){return o(s)},r)}},xP=function(e,t){return function(i){return e(parseFloat(i))+(t||Ln(i))}},vP=function(e,t,i){return ES(e,t,0,1,i)},AS=function(e,t,i){return eo(i,function(r){return e[~~t(r)]})},yP=function n(e,t,i){var r=t-e;return Zn(e)?AS(e,n(0,e.length),t):eo(i,function(s){return(r+(s-e)%r)%r+e})},SP=function n(e,t,i){var r=t-e,s=r*2;return Zn(e)?AS(e,n(0,e.length-1),t):eo(i,function(o){return o=(s+(o-e)%s)%s||0,e+(o>r?s-o:o)})},dl=function(e){return e.replace(eP,function(t){var i=t.indexOf("[")+1,r=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(tP);return TS(i?r:+r[0],i?0:+r[1],+r[2]||1e-5)})},ES=function(e,t,i,r,s){var o=t-e,a=r-i;return eo(s,function(l){return i+((l-e)/o*a||0)})},MP=function n(e,t,i,r){var s=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!s){var o=wn(e),a={},l,c,u,f,h;if(i===!0&&(r=1)&&(i=null),o)e={p:e},t={p:t};else if(Zn(e)&&!Zn(t)){for(u=[],f=e.length,h=f-2,c=1;c<f;c++)u.push(n(e[c-1],e[c]));f--,s=function(p){p*=f;var _=Math.min(h,~~p);return u[_](p-_)},i=t}else r||(e=cl(Zn(e)?[]:{},e));if(!u){for(l in t)Wg.call(a,e,l,"get",t[l]);s=function(p){return Zg(p,a)||(o?e.p:e)}}}return eo(i,s)},rS=function(e,t,i){var r=e.labels,s=ir,o,a,l;for(o in r)a=r[o]-t,a<0==!!i&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},zi=function(e,t,i){var r=e.vars,s=r[t],o=qt,a=e._ctx,l,c,u;if(s)return l=r[t+"Params"],c=r.callbackScope||e,i&&$s.length&&zd(),a&&(qt=a),u=l?s.apply(c,l):s.call(c),qt=o,u},nu=function(e){return Qs(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Dn),e.progress()<1&&zi(e,"onInterrupt"),e},ll,CS=[],RS=function(e){if(e)if(e=!e.name&&e.default||e,Lg()||e.headless){var t=e.name,i=on(e),r=t&&!i&&e.init?function(){this._props=[]}:e,s={init:cu,render:Zg,add:Wg,kill:zP,modifier:BP,rawVars:0},o={targetTest:0,get:0,getSetter:Kd,aliases:{},register:0};if(fl(),e!==r){if(vi[t])return;Vi(r,Vi(kd(e,s),o)),cl(r.prototype,cl(s,kd(e,o))),vi[r.prop=t]=r,e.targetTest&&(Fd.push(r),Ug[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}fS(t,r),e.register&&e.register(Kn,r,ci)}else CS.push(e)},Ot=255,iu={aqua:[0,Ot,Ot],lime:[0,Ot,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ot],navy:[0,0,128],white:[Ot,Ot,Ot],olive:[128,128,0],yellow:[Ot,Ot,0],orange:[Ot,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ot,0,0],pink:[Ot,192,203],cyan:[0,Ot,Ot],transparent:[Ot,Ot,Ot,0]},vg=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*Ot+.5|0},PS=function(e,t,i){var r=e?_s(e)?[e>>16,e>>8&Ot,e&Ot]:0:iu.black,s,o,a,l,c,u,f,h,d,p;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),iu[e])r=iu[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Ot,r&Ot,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Ot,e&Ot]}else if(e.substr(0,3)==="hsl"){if(r=p=e.match(Q1),!t)l=+r[0]%360/360,c=+r[1]/100,u=+r[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,r.length>3&&(r[3]*=1),r[0]=vg(l+1/3,s,o),r[1]=vg(l,s,o),r[2]=vg(l-1/3,s,o);else if(~e.indexOf("="))return r=e.match(Ng),i&&r.length<4&&(r[3]=1),r}else r=e.match(Q1)||iu.transparent;r=r.map(Number)}return t&&!p&&(s=r[0]/Ot,o=r[1]/Ot,a=r[2]/Ot,f=Math.max(s,o,a),h=Math.min(s,o,a),u=(f+h)/2,f===h?l=c=0:(d=f-h,c=u>.5?d/(2-f-h):d/(f+h),l=f===s?(o-a)/d+(o<a?6:0):f===o?(a-s)/d+2:(s-o)/d+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(u*100+.5)),i&&r.length<4&&(r[3]=1),r},IS=function(e){var t=[],i=[],r=-1;return e.split(gs).forEach(function(s){var o=s.match(Vo)||[];t.push.apply(t,o),i.push(r+=o.length+1)}),t.c=i,t},sS=function(e,t,i){var r="",s=(e+r).match(gs),o=t?"hsla(":"rgba(",a=0,l,c,u,f;if(!s)return e;if(s=s.map(function(h){return(h=PS(h,t,1))&&o+(t?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),i&&(u=IS(e),l=i.c,l.join(r)!==u.c.join(r)))for(c=e.replace(gs,"1").split(Vo),f=c.length-1;a<f;a++)r+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:i).shift());if(!c)for(c=e.split(gs),f=c.length-1;a<f;a++)r+=c[a]+s[a];return r+c[f]},gs=(function(){var n="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in iu)n+="|"+e+"\\b";return new RegExp(n+")","gi")})(),bP=/hsl[a]?\(/,Gg=function(e){var t=e.join(" "),i;if(gs.lastIndex=0,gs.test(t))return i=bP.test(t),e[1]=sS(e[1],i),e[0]=sS(e[0],i,IS(e[1])),!0},uu,yi=(function(){var n=Date.now,e=500,t=33,i=n(),r=i,s=1e3/240,o=s,a=[],l,c,u,f,h,d,p=function _(m){var g=n()-r,v=m===!0,y,S,b,w;if((g>e||g<0)&&(i+=g-t),r+=g,b=r-i,y=b-o,(y>0||v)&&(w=++f.frame,h=b-f.time*1e3,f.time=b=b/1e3,o+=y+(y>=s?0:s-y),S=1),v||(l=c(_)),S)for(d=0;d<a.length;d++)a[d](b,h,w,m)};return f={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return h/(1e3/(m||60))},wake:function(){uS&&(!Tg&&Lg()&&(Zr=Tg=window,Fg=Zr.document||{},ki.gsap=Kn,(Zr.gsapVersions||(Zr.gsapVersions=[])).push(Kn.version),hS(Bd||Zr.GreenSockGlobals||!Zr.gsap&&Zr||{}),CS.forEach(RS)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=u||function(m){return setTimeout(m,o-f.time*1e3+1|0)},uu=1,p(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),uu=0,c=cu},lagSmoothing:function(m,g){e=m||1/0,t=Math.min(g||33,e)},fps:function(m){s=1e3/(m||240),o=f.time*1e3+s},add:function(m,g,v){var y=g?function(S,b,w,x){m(S,b,w,x),f.remove(y)}:m;return f.remove(m),a[v?"unshift":"push"](y),fl(),y},remove:function(m,g){~(g=a.indexOf(m))&&a.splice(g,1)&&d>=g&&d--},_listeners:a},f})(),fl=function(){return!uu&&yi.wake()},yt={},wP=/^[\d.\-M][\d.\-,\s]/,TP=/["']/g,AP=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),r=i[0],s=1,o=i.length,a,l,c;s<o;s++)l=i[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[r]=isNaN(c)?c.replace(TP,"").trim():+c,r=l.substr(a+1).trim();return t},EP=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<i?e.indexOf(")",i+1):i)},CP=function(e){var t=(e+"").split("("),i=yt[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[AP(t[1])]:EP(e).split(",").map(mS)):yt._CE&&wP.test(e)?yt._CE("",e):i},RP=function(e){return function(t){return 1-e(1-t)}},zo=function(e,t){return e&&(on(e)?e:yt[e]||CP(e))||t},Ho=function(e,t,i,r){i===void 0&&(i=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:i,easeInOut:r},o;return li(e,function(a){yt[a]=ki[a]=s,yt[o=a.toLowerCase()]=i;for(var l in s)yt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=yt[a+"."+l]=s[l]}),s},DS=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},yg=function n(e,t,i){var r=t>=1?t:1,s=(i||(e?.3:.45))/(t<1?t:1),o=s/wg*(Math.asin(1/r)||0),a=function(u){return u===1?1:r*Math.pow(2,-10*u)*Q3((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:DS(a);return s=wg/s,l.config=function(c,u){return n(e,c,u)},l},Sg=function n(e,t){t===void 0&&(t=1.70158);var i=function(o){return o?--o*o*((t+1)*o+t)+1:0},r=e==="out"?i:e==="in"?function(s){return 1-i(1-s)}:DS(i);return r.config=function(s){return n(e,s)},r};li("Linear,Quad,Cubic,Quart,Quint,Strong",function(n,e){var t=e<5?e+1:e;Ho(n+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});yt.Linear.easeNone=yt.none=yt.Linear.easeIn;Ho("Elastic",yg("in"),yg("out"),yg());(function(n,e){var t=1/e,i=2*t,r=2.5*t,s=function(a){return a<t?n*a*a:a<i?n*Math.pow(a-1.5/e,2)+.75:a<r?n*(a-=2.25/e)*a+.9375:n*Math.pow(a-2.625/e,2)+.984375};Ho("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Ho("Expo",function(n){return Math.pow(2,10*(n-1))*n+n*n*n*n*n*n*(1-n)});Ho("Circ",function(n){return-(lS(1-n*n)-1)});Ho("Sine",function(n){return n===1?1:-J3(n*K3)+1});Ho("Back",Sg("in"),Sg("out"),Sg());yt.SteppedEase=yt.steps=ki.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,r=e+(t?0:1),s=t?1:0,o=1-It;return function(a){return((r*du(0,o,a)|0)+s)*i}}};au.ease=yt["quad.out"];li("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(n){return Bg+=n+","+n+"Params,"});var Hg=function(e,t){this.id=$3++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:kg,this.set=t?t.getSetter:Kd},hu=(function(){function n(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,hl(this,+t.duration,1,1),this.data=t.data,qt&&(this._ctx=qt,qt.data.push(this)),uu||yi.wake()}var e=n.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,hl(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,r){if(fl(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Zd(this,i),!s._dp||s.parent||xS(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&Kr(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===It||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),pS(this,i,r)),this},e.time=function(i,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+nS(this))%(this._dur+this._rDelay)||(i?this._dur:0),r):this._time},e.totalProgress=function(i,r){return arguments.length?this.totalTime(this.totalDuration()*i,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+nS(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*s,r):this._repeat?ul(this._tTime,s)+1:1},e.timeScale=function(i,r){if(!arguments.length)return this._rts===-It?0:this._rts;if(this._rts===i)return this;var s=this.parent&&this._ts?Vd(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-It?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(du(-Math.abs(this._delay),a,s),r!==!1),jd(this),cP(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{fl(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==It,o;if(s)for(this._tTime-=It,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=r+It){s=!1;break}o=o._next}this.totalTime(r,s)}return this},e.startTime=function(i){if(arguments.length){this._start=Kt(i);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&Kr(r,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(Si(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var r=this.parent||this._dp;return r?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Vd(r.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=sP);var r=Dn;return Dn=i,Vg(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),Dn=r,this},e.globalTime=function(i){for(var r=this,s=arguments.length?i:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(i):s},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,iS(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var r=this._time;return this._rDelay=i,iS(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,r){return this.totalTime(nr(this,i),Si(r))},e.restart=function(i,r){return this.play().totalTime(i?-this._delay:0,Si(r)),this._dur||(this._zTime=-It),this},e.play=function(i,r){return i!=null&&this.seek(i,r),this.reversed(!1).paused(!1)},e.reverse=function(i,r){return i!=null&&this.seek(i||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(i,r){return i!=null&&this.seek(i,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-It:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-It,this},e.isActive=function(){var i=this.parent||this._dp,r=this._start,s;return!!(!i||this._ts&&this._initted&&i.isActive()&&(s=i.rawTime(!0))>=r&&s<this.endTime(!0)-It)},e.eventCallback=function(i,r,s){var o=this.vars;return arguments.length>1?(r?(o[i]=r,s&&(o[i+"Params"]=s),i==="onUpdate"&&(this._onUpdate=r)):delete o[i],this):o[i]},e.then=function(i){var r=this,s=r._prom;return new Promise(function(o){var a=on(i)?i:gS,l=function(){var u=r.then;r.then=null,s&&s(),on(a)&&(a=a(r))&&(a.then||a===r)&&(r.then=u),o(a),r.then=u};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},e.kill=function(){nu(this)},n})();Vi(hu.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-It,_prom:0,_ps:!1,_rts:1});var jn=(function(n){aS(e,n);function e(i,r){var s;return i===void 0&&(i={}),s=n.call(this,i)||this,s.labels={},s.smoothChildTiming=!!i.smoothChildTiming,s.autoRemoveChildren=!!i.autoRemoveChildren,s._sort=Si(i.sortChildren),$t&&Kr(i.parent||$t,ms(s),r),i.reversed&&s.reverse(),i.paused&&s.paused(!0),i.scrollTrigger&&vS(ms(s),i.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,o){return su(0,arguments,this),this},t.from=function(r,s,o){return su(1,arguments,this),this},t.fromTo=function(r,s,o,a){return su(2,arguments,this),this},t.set=function(r,s,o){return s.duration=0,s.parent=this,ru(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new hn(r,s,nr(this,o),1),this},t.call=function(r,s,o){return Kr(this,hn.delayedCall(0,r,s),o)},t.staggerTo=function(r,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new hn(r,o,nr(this,l)),this},t.staggerFrom=function(r,s,o,a,l,c,u){return o.runBackwards=1,ru(o).immediateRender=Si(o.immediateRender),this.staggerTo(r,s,o,a,l,c,u)},t.staggerFromTo=function(r,s,o,a,l,c,u,f){return a.startAt=o,ru(a).immediateRender=Si(a.immediateRender),this.staggerTo(r,s,a,l,c,u,f)},t.render=function(r,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=r<=0?0:Kt(r),f=this._zTime<0!=r<0&&(this._initted||!c),h,d,p,_,m,g,v,y,S,b,w,x;if(this!==$t&&u>l&&r>=0&&(u=l),u!==this._tTime||o||f){if(a!==this._time&&c&&(u+=this._time-a,r+=this._time-a),h=u,S=this._start,y=this._ts,g=!y,f&&(c||(a=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(w=this._yoyo,m=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(m*100+r,s,o);if(h=Kt(u%m),u===l?(_=this._repeat,h=c):(b=Kt(u/m),_=~~b,_&&_===b&&(h=c,_--),h>c&&(h=c)),b=ul(this._tTime,m),!a&&this._tTime&&b!==_&&this._tTime-b*m-this._dur<=0&&(b=_),w&&_&1&&(h=c-h,x=1),_!==b&&!this._lock){var M=w&&b&1,E=M===(w&&_&1);if(_<b&&(M=!M),a=M?0:u%c?c:u,this._lock=1,this.render(a||(x?0:Kt(_*m)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&zi(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,b=_),a&&a!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,E&&(this._lock=2,a=M?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=dP(this,Kt(a),Kt(h)),v&&(u-=h-(h=v._start))),this._tTime=u,this._time=h,this._act=!!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,a=0),!a&&u&&c&&!s&&!b&&(zi(this,"onStart"),this._tTime!==u))return this;if(h>=a&&r>=0)for(d=this._first;d;){if(p=d._next,(d._act||h>=d._start)&&d._ts&&v!==d){if(d.parent!==this)return this.render(r,s,o);if(d.render(d._ts>0?(h-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(h-d._start)*d._ts,s,o),h!==this._time||!this._ts&&!g){v=0,p&&(u+=this._zTime=-It);break}}d=p}else{d=this._last;for(var A=r<0?r:h;d;){if(p=d._prev,(d._act||A<=d._end)&&d._ts&&v!==d){if(d.parent!==this)return this.render(r,s,o);if(d.render(d._ts>0?(A-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(A-d._start)*d._ts,s,o||Dn&&Vg(d)),h!==this._time||!this._ts&&!g){v=0,p&&(u+=this._zTime=A?-It:It);break}}d=p}}if(v&&!s&&(this.pause(),v.render(h>=a?0:-It)._zTime=h>=a?1:-1,this._ts))return this._start=S,jd(this),this.render(r,s,o);this._onUpdate&&!s&&zi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(S===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Qs(this,1),!s&&!(r<0&&!a)&&(u||a||!l)&&(zi(this,u===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var o=this;if(_s(s)||(s=nr(this,s,r)),!(r instanceof hu)){if(Zn(r))return r.forEach(function(a){return o.add(a,s)}),this;if(wn(r))return this.addLabel(r,s);if(on(r))r=hn.delayedCall(0,r);else return this}return this!==r?Kr(this,r,s):this},t.getChildren=function(r,s,o,a){r===void 0&&(r=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-ir);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof hn?s&&l.push(c):(o&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===r)return s[o]},t.remove=function(r){return wn(r)?this.removeLabel(r):on(r)?this.killTweensOf(r):(r.parent===this&&Yd(this,r),r===this._recent&&(this._recent=this._last),Bo(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Kt(yi.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),n.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=nr(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,o){var a=hn.delayedCall(0,s||cu,o);return a.data="isPause",this._hasPause=1,Kr(this,a,nr(this,r))},t.removePause=function(r){var s=this._first;for(r=nr(this,r);s;)s._start===r&&s.data==="isPause"&&Qs(s),s=s._next},t.killTweensOf=function(r,s,o){for(var a=this.getTweensOf(r,o),l=a.length;l--;)Ks!==a[l]&&a[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var o=[],a=rr(r),l=this._first,c=_s(s),u;l;)l instanceof hn?oP(l._targets,a)&&(c?(!Ks||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(r,s){s=s||{};var o=this,a=nr(o,r),l=s,c=l.startAt,u=l.onStart,f=l.onStartParams,h=l.immediateRender,d,p=hn.to(o,Vi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||It,onStart:function(){if(o.pause(),!d){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==m&&hl(p,m,0,1).render(p._time,!0,!0),d=1}u&&u.apply(p,f||[])}},s));return h?p.render(0):p},t.tweenFromTo=function(r,s,o){return this.tweenTo(s,Vi({startAt:{time:nr(this,r)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),rS(this,nr(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),rS(this,nr(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+It)},t.shiftChildren=function(r,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(r=Kt(r);a;)a._start>=o&&(a._start+=r,a._end+=r),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=r);return Bo(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return n.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),Bo(this)},t.totalDuration=function(r){var s=0,o=this,a=o._last,l=ir,c,u,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-r:r));if(o._dirty){for(f=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Kr(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!f&&!o._dp||f&&f.smoothChildTiming)&&(o._start+=Kt(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;hl(o,o===$t&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(r){if($t._ts&&(pS($t,Vd(r,$t)),dS=yi.frame),yi.frame>=eS){eS+=Mi.autoSleep||120;var s=$t._first;if((!s||!s._ts)&&Mi.autoSleep&&yi._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||yi.sleep()}}},e})(hu);Vi(jn.prototype,{_lock:0,_hasPause:0,_forcing:0});var PP=function(e,t,i,r,s,o,a){var l=new ci(this._pt,e,t,0,1,jg,null,s),c=0,u=0,f,h,d,p,_,m,g,v;for(l.b=i,l.e=r,i+="",r+="",(g=~r.indexOf("random("))&&(r=dl(r)),o&&(v=[i,r],o(v,e,t),i=v[0],r=v[1]),h=i.match(_g)||[];f=_g.exec(r);)p=f[0],_=r.substring(c,f.index),d?d=(d+1)%5:_.substr(-5)==="rgba("&&(d=1),p!==h[u++]&&(m=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:m,c:p.charAt(1)==="="?Go(m,p)-m:parseFloat(p)-m,m:d&&d<4?Math.round:0},c=_g.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=a,(Og.test(r)||g)&&(l.e=0),this._pt=l,l},Wg=function(e,t,i,r,s,o,a,l,c,u){on(r)&&(r=r(s||0,e,o));var f=e[t],h=i!=="get"?i:on(f)?c?e[t.indexOf("set")||!on(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():f,d=on(f)?c?OP:NS:Yg,p;if(wn(r)&&(~r.indexOf("random(")&&(r=dl(r)),r.charAt(1)==="="&&(p=Go(h,r)+(Ln(h)||0),(p||p===0)&&(r=p))),!u||h!==r||Ig)return!isNaN(h*r)&&r!==""?(p=new ci(this._pt,e,t,+h||0,r-(h||0),typeof f=="boolean"?UP:OS,0,d),c&&(p.fp=c),a&&p.modifier(a,this,e),this._pt=p):(!f&&!(t in e)&&qd(t,r),PP.call(this,e,t,h,r,d,l||Mi.stringFilter,c))},IP=function(e,t,i,r,s){if(on(e)&&(e=ou(e,s,t,i,r)),!$r(e)||e.style&&e.nodeType||Zn(e)||cS(e))return wn(e)?ou(e,s,t,i,r):e;var o={},a;for(a in e)o[a]=ou(e[a],s,t,i,r);return o},Xg=function(e,t,i,r,s,o){var a,l,c,u;if(vi[e]&&(a=new vi[e]).init(s,a.rawVars?t[e]:IP(t[e],r,s,o,i),i,r,o)!==!1&&(i._pt=l=new ci(i._pt,s,e,0,1,a.render,a,0,a.priority),i!==ll))for(c=i._ptLookup[i._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},Ks,Ig,qg=function n(e,t,i){var r=e.vars,s=r.ease,o=r.startAt,a=r.immediateRender,l=r.lazy,c=r.onUpdate,u=r.runBackwards,f=r.yoyoEase,h=r.keyframes,d=r.autoRevert,p=e._dur,_=e._startAt,m=e._targets,g=e.parent,v=g&&g.data==="nested"?g.vars.targets:m,y=e._overwrite==="auto"&&!Dg,S=e.timeline,b=r.easeReverse||f,w,x,M,E,A,I,L,D,F,G,W,B,V;if(S&&(!h||!s)&&(s="none"),e._ease=zo(s,au.ease),e._rEase=b&&(zo(b)||e._ease),e._from=!S&&!!r.runBackwards,e._from&&(e.ratio=1),!S||h&&!r.stagger){if(D=m[0]?Js(m[0]).harness:0,B=D&&r[D.prop],w=kd(r,Ug),_&&(_._zTime<0&&_.progress(1),t<0&&u&&a&&!d?_.render(-1,!0):_.revert(u&&p?Od:rP),_._lazy=0),o){if(Qs(e._startAt=hn.set(m,Vi({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!_&&Si(l),startAt:null,delay:0,onUpdate:c&&function(){return zi(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Dn||!a&&!d)&&e._startAt.revert(Od),a&&p&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(u&&p&&!_){if(t&&(a=!1),M=Vi({overwrite:!1,data:"isFromStart",lazy:a&&!_&&Si(l),immediateRender:a,stagger:0,parent:g},w),B&&(M[D.prop]=B),Qs(e._startAt=hn.set(m,M)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Dn?e._startAt.revert(Od):e._startAt.render(-1,!0)),e._zTime=t,!a)n(e._startAt,It,It);else if(!t)return}for(e._pt=e._ptCache=0,l=p&&Si(l)||l&&!p,x=0;x<m.length;x++){if(A=m[x],L=A._gsap||zg(m)[x]._gsap,e._ptLookup[x]=G={},Ag[L.id]&&$s.length&&zd(),W=v===m?x:v.indexOf(A),D&&(F=new D).init(A,B||w,e,W,v)!==!1&&(e._pt=E=new ci(e._pt,A,F.name,0,1,F.render,F,0,F.priority),F._props.forEach(function(N){G[N]=E}),F.priority&&(I=1)),!D||B)for(M in w)vi[M]&&(F=Xg(M,w,e,W,A,v))?F.priority&&(I=1):G[M]=E=Wg.call(e,A,M,"get",w[M],W,v,0,r.stringFilter);e._op&&e._op[x]&&e.kill(A,e._op[x]),y&&e._pt&&(Ks=e,$t.killTweensOf(A,G,e.globalTime(t)),V=!e.parent,Ks=0),e._pt&&l&&(Ag[L.id]=1)}I&&Kg(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!V,h&&t<=0&&S.render(ir,!0,!0)},DP=function(e,t,i,r,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,f,h,d;if(!c)for(c=e._ptCache[t]=[],h=e._ptLookup,d=e._targets.length;d--;){if(u=h[d][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Ig=1,e.vars[t]="+=0",qg(e,a),Ig=0,l?lu(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(d=c.length;d--;)f=c[d],u=f._pt||f,u.s=(r||r===0)&&!s?r:u.s+(r||0)+o*u.c,u.c=i-u.s,f.e&&(f.e=an(i)+Ln(f.e)),f.b&&(f.b=u.s+Ln(f.b))},LP=function(e,t){var i=e[0]?Js(e[0]).harness:0,r=i&&i.aliases,s,o,a,l;if(!r)return t;s=cl({},t);for(o in r)if(o in s)for(l=r[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},NP=function(e,t,i,r){var s=t.ease||r||"power1.inOut",o,a;if(Zn(t))a=i[e]||(i[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=i[o]||(i[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},ou=function(e,t,i,r,s){return on(e)?e.call(t,i,r,s):wn(e)&&~e.indexOf("random(")?dl(e):e},Hd=Bg+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",LS={};li(Hd+",id,stagger,delay,duration,paused,scrollTrigger",function(n){return LS[n]=1});Hd=Hd.split(",");var hn=(function(n){aS(e,n);function e(i,r,s,o){var a;typeof r=="number"&&(s.duration=r,r=s,s=null),a=n.call(this,o?r:ru(r))||this;var l=a.vars,c=l.duration,u=l.delay,f=l.immediateRender,h=l.stagger,d=l.overwrite,p=l.keyframes,_=l.defaults,m=l.scrollTrigger,g=r.parent||$t,v=(Zn(i)||cS(i)?_s(i[0]):"length"in r)?[i]:rr(i),y,S,b,w,x,M,E,A;if(a._targets=v.length?zg(v):lu("GSAP target "+i+" not found. https://gsap.com",!Mi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,p||h||Nd(c)||Nd(u)){r=a.vars;var I=r.easeReverse||r.yoyoEase;if(y=a.timeline=new jn({data:"nested",defaults:_||{},targets:g&&g.data==="nested"?g.vars.targets:v}),y.kill(),y.parent=y._dp=ms(a),y._start=0,h||Nd(c)||Nd(u)){if(w=v.length,E=h&&bS(h),$r(h))for(x in h)~Hd.indexOf(x)&&(A||(A={}),A[x]=h[x]);for(S=0;S<w;S++)b=kd(r,LS),b.stagger=0,I&&(b.easeReverse=I),A&&cl(b,A),M=v[S],b.duration=+ou(c,ms(a),S,M,v),b.delay=(+ou(u,ms(a),S,M,v)||0)-a._delay,!h&&w===1&&b.delay&&(a._delay=u=b.delay,a._start+=u,b.delay=0),y.to(M,b,E?E(S,M,v):0),y._ease=yt.none;y.duration()?c=u=0:a.timeline=0}else if(p){ru(Vi(y.vars.defaults,{ease:"none"})),y._ease=zo(p.ease||r.ease||"none");var L=0,D,F,G;if(Zn(p))p.forEach(function(W){return y.to(v,W,">")}),y.duration();else{b={};for(x in p)x==="ease"||x==="easeEach"||NP(x,p[x],b,p.easeEach);for(x in b)for(D=b[x].sort(function(W,B){return W.t-B.t}),L=0,S=0;S<D.length;S++)F=D[S],G={ease:F.e,duration:(F.t-(S?D[S-1].t:0))/100*c},G[x]=F.v,y.to(v,G,L),L+=G.duration;y.duration()<c&&y.to({},{duration:c-y.duration()})}}c||a.duration(c=y.duration())}else a.timeline=0;return d===!0&&!Dg&&(Ks=ms(a),$t.killTweensOf(v),Ks=0),Kr(g,ms(a),s),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(f||!c&&!p&&a._start===Kt(g._time)&&Si(f)&&uP(ms(a))&&g.data!=="nested")&&(a._tTime=-It,a.render(Math.max(0,-u)||0)),m&&vS(ms(a),m),a}var t=e.prototype;return t.render=function(r,s,o){var a=this._time,l=this._tDur,c=this._dur,u=r<0,f=r>l-It&&!u?l:r<It?0:r,h,d,p,_,m,g,v,y;if(!c)fP(this,r,s,o);else if(f!==this._tTime||!r||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=f,y=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+r,s,o);if(h=Kt(f%_),f===l?(p=this._repeat,h=c):(m=Kt(f/_),p=~~m,p&&p===m?(h=c,p--):h>c&&(h=c)),g=this._yoyo&&p&1,g&&(h=c-h),m=ul(this._tTime,_),h===a&&!o&&this._initted&&p===m)return this._tTime=f,this;p!==m&&this.vars.repeatRefresh&&!g&&!this._lock&&h!==_&&this._initted&&(this._lock=o=1,this.render(Kt(_*p),!0).invalidate()._lock=0)}if(!this._initted){if(yS(this,u?r:h,o,s,f))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(r,s,o)}if(this._rEase){var S=h<a;if(S!==this._inv){var b=S?a:c-a;this._inv=S,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=b?(S?-1:1)/b:0,this._invScale=S?-this.ratio:1-this.ratio,this._invEase=S?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(h/c);if(this._from&&(this.ratio=v=1-v),this._tTime=f,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&f&&!s&&!m&&(zi(this,"onStart"),this._tTime!==f))return this;for(d=this._pt;d;)d.r(v,d.d),d=d._next;y&&y.render(r<0?r:y._dur*y._ease(h/this._dur),s,o)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(u&&Eg(this,r,s,o),zi(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!s&&this.parent&&zi(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&Eg(this,r,!0,!0),(r||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&Qs(this,1),!s&&!(u&&!a)&&(f||a||g)&&(zi(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),n.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,o,a,l){uu||yi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||qg(this,c),u=this._ease(c/this._dur),DP(this,r,s,o,a,u,c,l)?this.resetTo(r,s,o,a,1):(Zd(this,0),this.parent||_S(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?nu(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Dn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,Ks&&Ks.vars.overwrite!==!0)._first||nu(this),this.parent&&o!==this.timeline.totalDuration()&&hl(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=r?rr(r):a,c=this._ptLookup,u=this._pt,f,h,d,p,_,m,g;if((!s||s==="all")&&lP(a,l))return s==="all"&&(this._pt=0),nu(this);for(f=this._op=this._op||[],s!=="all"&&(wn(s)&&(_={},li(s,function(v){return _[v]=1}),s=_),s=LP(a,s)),g=a.length;g--;)if(~l.indexOf(a[g])){h=c[g],s==="all"?(f[g]=s,p=h,d={}):(d=f[g]=f[g]||{},p=s);for(_ in p)m=h&&h[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&Yd(this,m,"_pt"),delete h[_]),d!=="all"&&(d[_]=1)}return this._initted&&!this._pt&&u&&nu(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return su(1,arguments)},e.delayedCall=function(r,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(r,s,o){return su(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,o){return $t.killTweensOf(r,s,o)},e})(hu);Vi(hn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});li("staggerTo,staggerFrom,staggerFromTo",function(n){hn[n]=function(){var e=new jn,t=Cg.call(arguments,0);return t.splice(n==="staggerFromTo"?5:4,0,0),e[n].apply(e,t)}});var Yg=function(e,t,i){return e[t]=i},NS=function(e,t,i){return e[t](i)},OP=function(e,t,i,r){return e[t](r.fp,i)},FP=function(e,t,i){return e.setAttribute(t,i)},Kd=function(e,t){return on(e[t])?NS:Xd(e[t])&&e.setAttribute?FP:Yg},OS=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},UP=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},jg=function(e,t){var i=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;i;)r=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+r,i=i._next;r+=t.c}t.set(t.t,t.p,r,t)},Zg=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},BP=function(e,t,i,r){for(var s=this._pt,o;s;)o=s._next,s.p===r&&s.modifier(e,t,i),s=o},zP=function(e){for(var t=this._pt,i,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Yd(this,t,"_pt"):t.dep||(i=1),t=r;return!i},kP=function(e,t,i,r){r.mSet(e,t,r.m.call(r.tween,i,r.mt),r)},Kg=function(e){for(var t=e._pt,i,r,s,o;t;){for(i=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:o)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:o=t,t=i}e._pt=s},ci=(function(){function n(t,i,r,s,o,a,l,c,u){this.t=i,this.s=s,this.c=o,this.p=r,this.r=a||OS,this.d=l||this,this.set=c||Yg,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=n.prototype;return e.modifier=function(i,r,s){this.mSet=this.mSet||this.set,this.set=kP,this.m=i,this.mt=s,this.tween=r},n})();li(Bg+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(n){return Ug[n]=1});ki.TweenMax=ki.TweenLite=hn;ki.TimelineLite=ki.TimelineMax=jn;$t=new jn({sortChildren:!1,defaults:au,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Mi.stringFilter=Gg;var ko=[],Ud={},VP=[],oS=0,GP=0,Mg=function(e){return(Ud[e]||VP).map(function(t){return t()})},fu=function(){var e=Date.now(),t=[];e-oS>2&&(Mg("matchMediaInit"),ko.forEach(function(i){var r=i.queries,s=i.conditions,o,a,l,c;for(a in r)o=Zr.matchMedia(r[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(i.revert(),l&&t.push(i))}),Mg("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(r){return i.add(null,r)})}),oS=e,Mg("matchMedia"))},FS=(function(){function n(t,i){this.selector=i&&Rg(i),this.data=[],this._r=[],this.isReverted=!1,this.id=GP++,t&&this.add(t)}var e=n.prototype;return e.add=function(i,r,s){on(i)&&(s=r,r=i,i=on);var o=this,a=function(){var c=qt,u=o.selector,f;return c&&c!==o&&c.data.push(o),s&&(o.selector=Rg(s)),qt=o,f=r.apply(o,arguments),on(f)&&o._r.push(f),qt=c,o.selector=u,o.isReverted=!1,f};return o.last=a,i===on?a(o,function(l){return o.add(null,l)}):i?o[i]=a:a},e.ignore=function(i){var r=qt;qt=null,i(this),qt=r},e.getTweens=function(){var i=[];return this.data.forEach(function(r){return r instanceof n?i.push.apply(i,r.getTweens()):r instanceof hn&&!(r.parent&&r.parent.data==="nested")&&i.push(r)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,r){var s=this;if(i?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(i)}),l=s.data.length;l--;)c=s.data[l],c instanceof jn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof hn)&&c.revert&&c.revert(i);s._r.forEach(function(u){return u(i,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),r){for(var o=ko.length;o--;)ko[o].id===this.id&&ko.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(fu):a.removeEventListener("change",fu)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},n})(),HP=(function(){function n(t){this.contexts=[],this.scope=t,qt&&qt.data.push(this)}var e=n.prototype;return e.add=function(i,r,s){$r(i)||(i={matches:i});var o=new FS(0,s||this.scope),a=o.conditions={},l,c,u;qt&&!o.selector&&(o.selector=qt.selector),this.contexts.push(o),r=o.add("onMatch",r),o.queries=i;for(c in i)c==="all"?u=1:(l=Zr.matchMedia(i[c]),l&&(ko.indexOf(o)<0&&ko.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(fu):l.addEventListener("change",fu),(o._mqs||(o._mqs=[])).push(l)));return u&&r(o,function(f){return o.add(null,f)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(r){return r.kill(i,!0)})},n})(),Wd={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(r){return RS(r)})},timeline:function(e){return new jn(e)},getTweensOf:function(e,t){return $t.getTweensOf(e,t)},getProperty:function(e,t,i,r){wn(e)&&(e=rr(e)[0]);var s=Js(e||{}).get,o=i?gS:mS;return i==="native"&&(i=""),e&&(t?o((vi[t]&&vi[t].get||s)(e,t,i,r)):function(a,l,c){return o((vi[a]&&vi[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,i){if(e=rr(e),e.length>1){var r=e.map(function(u){return Kn.quickSetter(u,t,i)}),s=r.length;return function(u){for(var f=s;f--;)r[f](u)}}e=e[0]||{};var o=vi[t],a=Js(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var f=new o;ll._pt=0,f.init(e,i?u+i:u,ll,0,[e]),f.render(1,f),ll._pt&&Zg(1,ll)}:a.set(e,l);return o?c:function(u){return c(e,l,i?u+i:u,a,1)}},quickTo:function(e,t,i){var r,s=Kn.to(e,Vi((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),i||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return $t.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=zo(e.ease,au.ease)),tS(au,e||{})},config:function(e){return tS(Mi,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,r=e.plugins,s=e.defaults,o=e.extendTimeline;(r||"").split(",").forEach(function(a){return a&&!vi[a]&&!ki[a]&&lu(t+" effect requires "+a+" plugin.")}),xg[t]=function(a,l,c){return i(rr(a),Vi(l||{},s),c)},o&&(jn.prototype[t]=function(a,l,c){return this.add(xg[t](a,$r(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){yt[e]=zo(t)},parseEase:function(e,t){return arguments.length?zo(e,t):yt},getById:function(e){return $t.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new jn(e),r,s;for(i.smoothChildTiming=Si(e.smoothChildTiming),$t.remove(i),i._dp=0,i._time=i._tTime=$t._time,r=$t._first;r;)s=r._next,(t||!(!r._dur&&r instanceof hn&&r.vars.onComplete===r._targets[0]))&&Kr(i,r,r._start-r._delay),r=s;return Kr($t,i,0),i},context:function(e,t){return e?new FS(e,t):qt},matchMedia:function(e){return new HP(e)},matchMediaRefresh:function(){return ko.forEach(function(e){var t=e.conditions,i,r;for(r in t)t[r]&&(t[r]=!1,i=1);i&&e.revert()})||fu()},addEventListener:function(e,t){var i=Ud[e]||(Ud[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=Ud[e],r=i&&i.indexOf(t);r>=0&&i.splice(r,1)},utils:{wrap:yP,wrapYoyo:SP,distribute:bS,random:TS,snap:wS,normalize:vP,getUnit:Ln,clamp:mP,splitColor:PS,toArray:rr,selector:Rg,mapRange:ES,pipe:_P,unitize:xP,interpolate:MP,shuffle:MS},install:hS,effects:xg,ticker:yi,updateRoot:jn.updateRoot,plugins:vi,globalTimeline:$t,core:{PropTween:ci,globals:fS,Tween:hn,Timeline:jn,Animation:hu,getCache:Js,_removeLinkedListItem:Yd,reverting:function(){return Dn},context:function(e){return e&&qt&&(qt.data.push(e),e._ctx=qt),qt},suppressOverwrites:function(e){return Dg=e}}};li("to,from,fromTo,delayedCall,set,killTweensOf",function(n){return Wd[n]=hn[n]});yi.add(jn.updateRoot);ll=Wd.to({},{duration:0});var WP=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},XP=function(e,t){var i=e._targets,r,s,o;for(r in t)for(s=i.length;s--;)o=e._ptLookup[s][r],o&&(o=o.d)&&(o._pt&&(o=WP(o,r)),o&&o.modifier&&o.modifier(t[r],e,i[s],r))},bg=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,s,o){o._onInit=function(a){var l,c;if(wn(s)&&(l={},li(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}XP(a,s)}}}},Kn=Wd.registerPlugin({name:"attr",init:function(e,t,i,r,s){var o,a,l;this.tween=i;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],r,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var i=t._pt;i;)Dn?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},bg("roundProps",Pg),bg("modifiers"),bg("snap",wS))||Wd;hn.version=jn.version=Kn.version="3.15.1";uS=1;Lg()&&fl();var qP=yt.Power0,YP=yt.Power1,jP=yt.Power2,ZP=yt.Power3,KP=yt.Power4,$P=yt.Linear,JP=yt.Quad,QP=yt.Cubic,eI=yt.Quart,tI=yt.Quint,nI=yt.Strong,iI=yt.Elastic,rI=yt.Back,sI=yt.SteppedEase,oI=yt.Bounce,aI=yt.Sine,lI=yt.Expo,cI=yt.Circ;var US,to,ml,n_,Yo,uI,BS,i_,hI=function(){return typeof window<"u"},vs={},qo=180/Math.PI,gl=Math.PI/180,pl=Math.atan2,zS=1e8,r_=/([A-Z])/g,fI=/(left|right|width|margin|padding|x)/i,dI=/[\s,\(]\S/,Jr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Jg=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},pI=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},mI=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},gI=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},_I=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},YS=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},jS=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},xI=function(e,t,i){return e.style[t]=i},vI=function(e,t,i){return e.style.setProperty(t,i)},yI=function(e,t,i){return e._gsap[t]=i},SI=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},MI=function(e,t,i,r,s){var o=e._gsap;o.scaleX=o.scaleY=i,o.renderTransform(s,o)},bI=function(e,t,i,r,s){var o=e._gsap;o[t]=i,o.renderTransform(s,o)},Jt="transform",bi=Jt+"Origin",wI=function n(e,t){var i=this,r=this.target,s=r.style,o=r._gsap;if(e in vs&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Jr[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return i.tfm[a]=xs(r,a)}):this.tfm[e]=o.x?o[e]:xs(r,e),e===bi&&(this.tfm.zOrigin=o.zOrigin);else return Jr.transform.split(",").forEach(function(a){return n.call(i,a,t)});if(this.props.indexOf(Jt)>=0)return;o.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(bi,t,"")),e=Jt}(s||t)&&this.props.push(e,t,s[e])},ZS=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},TI=function(){var e=this.props,t=this.target,i=t.style,r=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?i[e[s]]=e[s+2]:i.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(r_,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)r[o]=this.tfm[o];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=i_(),(!s||!s.isStart)&&!i[Jt]&&(ZS(i),r.zOrigin&&i[bi]&&(i[bi]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},KS=function(e,t){var i={target:e,props:[],revert:TI,save:wI};return e._gsap||Kn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return i.save(r)}),i},$S,Qg=function(e,t){var i=to.createElementNS?to.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):to.createElement(e);return i&&i.style?i:to.createElement(e)},Gi=function n(e,t,i){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(r_,"-$1").toLowerCase())||r.getPropertyValue(t)||!i&&n(e,_l(t)||t,1)||""},kS="O,Moz,ms,Ms,Webkit".split(","),_l=function(e,t,i){var r=t||Yo,s=r.style,o=5;if(e in s&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(kS[o]+e in s););return o<0?null:(o===3?"ms":o>=0?kS[o]:"")+e},e_=function(){hI()&&window.document&&(US=window,to=US.document,ml=to.documentElement,Yo=Qg("div")||{style:{}},uI=Qg("div"),Jt=_l(Jt),bi=Jt+"Origin",Yo.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",$S=!!_l("perspective"),i_=Kn.core.reverting,n_=1)},VS=function(e){var t=e.ownerSVGElement,i=Qg("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),s;r.style.display="block",i.appendChild(r),ml.appendChild(i);try{s=r.getBBox()}catch{}return i.removeChild(r),ml.removeChild(i),s},GS=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},JS=function(e){var t,i;try{t=e.getBBox()}catch{t=VS(e),i=1}return t&&(t.width||t.height)||i||(t=VS(e)),t&&!t.width&&!t.x&&!t.y?{x:+GS(e,["x","cx","x1"])||0,y:+GS(e,["y","cy","y1"])||0,width:0,height:0}:t},QS=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&JS(e))},io=function(e,t){if(t){var i=e.style,r;t in vs&&t!==bi&&(t=Jt),i.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(r==="--"?t:t.replace(r_,"-$1").toLowerCase())):i.removeAttribute(t)}},no=function(e,t,i,r,s,o){var a=new ci(e._pt,t,i,0,1,o?jS:YS);return e._pt=a,a.b=r,a.e=s,e._props.push(i),a},HS={deg:1,rad:1,turn:1},AI={grid:1,flex:1},ro=function n(e,t,i,r){var s=parseFloat(i)||0,o=(i+"").trim().substr((s+"").length)||"px",a=Yo.style,l=fI.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),f=100,h=r==="px",d=r==="%",p,_,m,g;if(r===o||!s||HS[r]||HS[o])return s;if(o!=="px"&&!h&&(s=n(e,t,i,"px")),g=e.getCTM&&QS(e),(d||o==="%")&&(vs[t]||~t.indexOf("adius")))return p=g?e.getBBox()[l?"width":"height"]:e[u],an(d?s/p*f:s/100*p);if(a[l?"width":"height"]=f+(h?o:r),_=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!c?e:e.parentNode,g&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===to||!_.appendChild)&&(_=to.body),m=_._gsap,m&&d&&m.width&&l&&m.time===yi.time&&!m.uncache)return an(s/m.width*f);if(d&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=f+r,p=e[u],v?e.style[t]=v:io(e,t)}else(d||o==="%")&&!AI[Gi(_,"display")]&&(a.position=Gi(e,"position")),_===e&&(a.position="static"),_.appendChild(Yo),p=Yo[u],_.removeChild(Yo),a.position="absolute";return l&&d&&(m=Js(_),m.time=yi.time,m.width=_[u]),an(h?p*s/f:p&&s?f/p*s:0)},xs=function(e,t,i,r){var s;return n_||e_(),t in Jr&&t!=="transform"&&(t=Jr[t],~t.indexOf(",")&&(t=t.split(",")[0])),vs[t]&&t!=="transform"?(s=gu(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Jd(Gi(e,bi))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=$d[t]&&$d[t](e,t,i)||Gi(e,t)||kg(e,t)||(t==="opacity"?1:0))),i&&!~(s+"").trim().indexOf(" ")?ro(e,t,s,i)+i:s},EI=function(e,t,i,r){if(!i||i==="none"){var s=_l(t,e,1),o=s&&Gi(e,s,1);o&&o!==i?(t=s,i=o):t==="borderColor"&&(i=Gi(e,"borderTopColor"))}var a=new ci(this._pt,e.style,t,0,1,jg),l=0,c=0,u,f,h,d,p,_,m,g,v,y,S,b;if(a.b=i,a.e=r,i+="",r+="",r.substring(0,6)==="var(--"&&(r=Gi(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(_=e.style[t],e.style[t]=r,r=Gi(e,t)||r,_?e.style[t]=_:io(e,t)),u=[i,r],Gg(u),i=u[0],r=u[1],h=i.match(Vo)||[],b=r.match(Vo)||[],b.length){for(;f=Vo.exec(r);)m=f[0],v=r.substring(l,f.index),p?p=(p+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(p=1),m!==(_=h[c++]||"")&&(d=parseFloat(_)||0,S=_.substr((d+"").length),m.charAt(1)==="="&&(m=Go(d,m)+S),g=parseFloat(m),y=m.substr((g+"").length),l=Vo.lastIndex-y.length,y||(y=y||Mi.units[t]||S,l===r.length&&(r+=y,a.e+=y)),S!==y&&(d=ro(e,t,_,y)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:d,c:g-d,m:p&&p<4||t==="zIndex"?Math.round:0});a.c=l<r.length?r.substring(l,r.length):""}else a.r=t==="display"&&r==="none"?jS:YS;return Og.test(r)&&(a.e=0),this._pt=a,a},WS={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},CI=function(e){var t=e.split(" "),i=t[0],r=t[1]||"50%";return(i==="top"||i==="bottom"||r==="left"||r==="right")&&(e=i,i=r,r=e),t[0]=WS[i]||i,t[1]=WS[r]||r,t.join(" ")},RI=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,r=i.style,s=t.u,o=i._gsap,a,l,c;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],vs[a]&&(l=1,a=a==="transformOrigin"?bi:Jt),io(i,a);l&&(io(i,Jt),o&&(o.svg&&i.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",gu(i,1),o.uncache=1,ZS(r)))}},$d={clearProps:function(e,t,i,r,s){if(s.data!=="isFromStart"){var o=e._pt=new ci(e._pt,t,i,0,0,RI);return o.u=r,o.pr=-10,o.tween=s,e._props.push(i),1}}},mu=[1,0,0,1,0,0],eM={},tM=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},XS=function(e){var t=Gi(e,Jt);return tM(t)?mu:t.substr(7).match(Ng).map(an)},s_=function(e,t){var i=e._gsap||Js(e),r=e.style,s=XS(e),o,a,l,c;return i.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?mu:s):(s===mu&&!e.offsetParent&&e!==ml&&!i.svg&&(l=r.display,r.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,ml.appendChild(e)),s=XS(e),l?r.display=l:io(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):ml.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},t_=function(e,t,i,r,s,o){var a=e._gsap,l=s||s_(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,f=a.xOffset||0,h=a.yOffset||0,d=l[0],p=l[1],_=l[2],m=l[3],g=l[4],v=l[5],y=t.split(" "),S=parseFloat(y[0])||0,b=parseFloat(y[1])||0,w,x,M,E;i?l!==mu&&(x=d*m-p*_)&&(M=S*(m/x)+b*(-_/x)+(_*v-m*g)/x,E=S*(-p/x)+b*(d/x)-(d*v-p*g)/x,S=M,b=E):(w=JS(e),S=w.x+(~y[0].indexOf("%")?S/100*w.width:S),b=w.y+(~(y[1]||y[0]).indexOf("%")?b/100*w.height:b)),r||r!==!1&&a.smooth?(g=S-c,v=b-u,a.xOffset=f+(g*d+v*_)-g,a.yOffset=h+(g*p+v*m)-v):a.xOffset=a.yOffset=0,a.xOrigin=S,a.yOrigin=b,a.smooth=!!r,a.origin=t,a.originIsAbsolute=!!i,e.style[bi]="0px 0px",o&&(no(o,a,"xOrigin",c,S),no(o,a,"yOrigin",u,b),no(o,a,"xOffset",f,a.xOffset),no(o,a,"yOffset",h,a.yOffset)),e.setAttribute("data-svg-origin",S+" "+b)},gu=function(e,t){var i=e._gsap||new Hg(e);if("x"in i&&!t&&!i.uncache)return i;var r=e.style,s=i.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=Gi(e,bi)||"0",u,f,h,d,p,_,m,g,v,y,S,b,w,x,M,E,A,I,L,D,F,G,W,B,V,N,P,re,ge,Te,Z,ae;return u=f=h=_=m=g=v=y=S=0,d=p=1,i.svg=!!(e.getCTM&&QS(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[Jt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Jt]!=="none"?l[Jt]:"")),r.scale=r.rotate=r.translate="none"),x=s_(e,i.svg),i.svg&&(i.uncache?(V=e.getBBox(),c=i.xOrigin-V.x+"px "+(i.yOrigin-V.y)+"px",B=""):B=!t&&e.getAttribute("data-svg-origin"),t_(e,B||c,!!B||i.originIsAbsolute,i.smooth!==!1,x)),b=i.xOrigin||0,w=i.yOrigin||0,x!==mu&&(I=x[0],L=x[1],D=x[2],F=x[3],u=G=x[4],f=W=x[5],x.length===6?(d=Math.sqrt(I*I+L*L),p=Math.sqrt(F*F+D*D),_=I||L?pl(L,I)*qo:0,v=D||F?pl(D,F)*qo+_:0,v&&(p*=Math.abs(Math.cos(v*gl))),i.svg&&(u-=b-(b*I+w*D),f-=w-(b*L+w*F))):(ae=x[6],Te=x[7],P=x[8],re=x[9],ge=x[10],Z=x[11],u=x[12],f=x[13],h=x[14],M=pl(ae,ge),m=M*qo,M&&(E=Math.cos(-M),A=Math.sin(-M),B=G*E+P*A,V=W*E+re*A,N=ae*E+ge*A,P=G*-A+P*E,re=W*-A+re*E,ge=ae*-A+ge*E,Z=Te*-A+Z*E,G=B,W=V,ae=N),M=pl(-D,ge),g=M*qo,M&&(E=Math.cos(-M),A=Math.sin(-M),B=I*E-P*A,V=L*E-re*A,N=D*E-ge*A,Z=F*A+Z*E,I=B,L=V,D=N),M=pl(L,I),_=M*qo,M&&(E=Math.cos(M),A=Math.sin(M),B=I*E+L*A,V=G*E+W*A,L=L*E-I*A,W=W*E-G*A,I=B,G=V),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,g=180-g),d=an(Math.sqrt(I*I+L*L+D*D)),p=an(Math.sqrt(W*W+ae*ae)),M=pl(G,W),v=Math.abs(M)>2e-4?M*qo:0,S=Z?1/(Z<0?-Z:Z):0),i.svg&&(B=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!tM(Gi(e,Jt)),B&&e.setAttribute("transform",B))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(d*=-1,v+=_<=0?180:-180,_+=_<=0?180:-180):(p*=-1,v+=v<=0?180:-180)),t=t||i.uncache,i.x=u-((i.xPercent=u&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+o,i.y=f-((i.yPercent=f&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-f)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+o,i.z=h+o,i.scaleX=an(d),i.scaleY=an(p),i.rotation=an(_)+a,i.rotationX=an(m)+a,i.rotationY=an(g)+a,i.skewX=v+a,i.skewY=y+a,i.transformPerspective=S+o,(i.zOrigin=parseFloat(c.split(" ")[2])||!t&&i.zOrigin||0)&&(r[bi]=Jd(c)),i.xOffset=i.yOffset=0,i.force3D=Mi.force3D,i.renderTransform=i.svg?II:$S?nM:PI,i.uncache=0,i},Jd=function(e){return(e=e.split(" "))[0]+" "+e[1]},$g=function(e,t,i){var r=Ln(t);return an(parseFloat(t)+parseFloat(ro(e,"x",i+"px",r)))+r},PI=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,nM(e,t)},Wo="0deg",pu="0px",Xo=") ",nM=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.z,c=i.rotation,u=i.rotationY,f=i.rotationX,h=i.skewX,d=i.skewY,p=i.scaleX,_=i.scaleY,m=i.transformPerspective,g=i.force3D,v=i.target,y=i.zOrigin,S="",b=g==="auto"&&e&&e!==1||g===!0;if(y&&(f!==Wo||u!==Wo)){var w=parseFloat(u)*gl,x=Math.sin(w),M=Math.cos(w),E;w=parseFloat(f)*gl,E=Math.cos(w),o=$g(v,o,x*E*-y),a=$g(v,a,-Math.sin(w)*-y),l=$g(v,l,M*E*-y+y)}m!==pu&&(S+="perspective("+m+Xo),(r||s)&&(S+="translate("+r+"%, "+s+"%) "),(b||o!==pu||a!==pu||l!==pu)&&(S+=l!==pu||b?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Xo),c!==Wo&&(S+="rotate("+c+Xo),u!==Wo&&(S+="rotateY("+u+Xo),f!==Wo&&(S+="rotateX("+f+Xo),(h!==Wo||d!==Wo)&&(S+="skew("+h+", "+d+Xo),(p!==1||_!==1)&&(S+="scale("+p+", "+_+Xo),v.style[Jt]=S||"translate(0, 0)"},II=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.rotation,c=i.skewX,u=i.skewY,f=i.scaleX,h=i.scaleY,d=i.target,p=i.xOrigin,_=i.yOrigin,m=i.xOffset,g=i.yOffset,v=i.forceCSS,y=parseFloat(o),S=parseFloat(a),b,w,x,M,E;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=gl,c*=gl,b=Math.cos(l)*f,w=Math.sin(l)*f,x=Math.sin(l-c)*-h,M=Math.cos(l-c)*h,c&&(u*=gl,E=Math.tan(c-u),E=Math.sqrt(1+E*E),x*=E,M*=E,u&&(E=Math.tan(u),E=Math.sqrt(1+E*E),b*=E,w*=E)),b=an(b),w=an(w),x=an(x),M=an(M)):(b=f,M=h,w=x=0),(y&&!~(o+"").indexOf("px")||S&&!~(a+"").indexOf("px"))&&(y=ro(d,"x",o,"px"),S=ro(d,"y",a,"px")),(p||_||m||g)&&(y=an(y+p-(p*b+_*x)+m),S=an(S+_-(p*w+_*M)+g)),(r||s)&&(E=d.getBBox(),y=an(y+r/100*E.width),S=an(S+s/100*E.height)),E="matrix("+b+","+w+","+x+","+M+","+y+","+S+")",d.setAttribute("transform",E),v&&(d.style[Jt]=E)},DI=function(e,t,i,r,s){var o=360,a=wn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?qo:1),c=l-r,u=r+c+"deg",f,h;return a&&(f=s.split("_")[1],f==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),f==="cw"&&c<0?c=(c+o*zS)%o-~~(c/o)*o:f==="ccw"&&c>0&&(c=(c-o*zS)%o-~~(c/o)*o)),e._pt=h=new ci(e._pt,t,i,r,c,pI),h.e=u,h.u="deg",e._props.push(i),h},qS=function(e,t){for(var i in t)e[i]=t[i];return e},LI=function(e,t,i){var r=qS({},i._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=i.style,a,l,c,u,f,h,d,p;r.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),o[Jt]=t,a=gu(i,1),io(i,Jt),i.setAttribute("transform",c)):(c=getComputedStyle(i)[Jt],o[Jt]=t,a=gu(i,1),o[Jt]=c);for(l in vs)c=r[l],u=a[l],c!==u&&s.indexOf(l)<0&&(d=Ln(c),p=Ln(u),f=d!==p?ro(i,l,c,p):parseFloat(c),h=parseFloat(u),e._pt=new ci(e._pt,a,l,f,h-f,Jg),e._pt.u=p||0,e._props.push(l));qS(a,r)};li("padding,margin,Width,Radius",function(n,e){var t="Top",i="Right",r="Bottom",s="Left",o=(e<3?[t,i,r,s]:[t+s,t+i,r+i,r+s]).map(function(a){return e<2?n+a:"border"+a+n});$d[e>1?"border"+n:n]=function(a,l,c,u,f){var h,d;if(arguments.length<4)return h=o.map(function(p){return xs(a,p,c)}),d=h.join(" "),d.split(h[0]).length===5?h[0]:d;h=(u+"").split(" "),d={},o.forEach(function(p,_){return d[p]=h[_]=h[_]||h[(_-1)/2|0]}),a.init(l,d,f)}});var o_={name:"css",register:e_,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,r,s){var o=this._props,a=e.style,l=i.vars.startAt,c,u,f,h,d,p,_,m,g,v,y,S,b,w,x,M,E;n_||e_(),this.styles=this.styles||KS(e),M=this.styles.props,this.tween=i;for(_ in t)if(_!=="autoRound"&&(u=t[_],!(vi[_]&&Xg(_,t,i,r,e,s)))){if(d=typeof u,p=$d[_],d==="function"&&(u=u.call(i,r,e,s),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=dl(u)),p)p(this,e,_,u,i)&&(x=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),u+="",gs.lastIndex=0,gs.test(c)||(m=Ln(c),g=Ln(u),g?m!==g&&(c=ro(e,_,c,g)+g):m&&(u+=m)),this.add(a,"setProperty",c,u,r,s,0,0,_),o.push(_),M.push(_,0,a[_]);else if(d!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(i,r,e,s):l[_],wn(c)&&~c.indexOf("random(")&&(c=dl(c)),Ln(c+"")||c==="auto"||(c+=Mi.units[_]||Ln(xs(e,_))||""),(c+"").charAt(1)==="="&&(c=xs(e,_))):c=xs(e,_),h=parseFloat(c),v=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),f=parseFloat(u),_ in Jr&&(_==="autoAlpha"&&(h===1&&xs(e,"visibility")==="hidden"&&f&&(h=0),M.push("visibility",0,a.visibility),no(this,a,"visibility",h?"inherit":"hidden",f?"inherit":"hidden",!f)),_!=="scale"&&_!=="transform"&&(_=Jr[_],~_.indexOf(",")&&(_=_.split(",")[0]))),y=_ in vs,y){if(this.styles.save(_),E=u,d==="string"&&u.substring(0,6)==="var(--"){if(u=Gi(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var A=e.style.perspective;e.style.perspective=u,u=Gi(e,"perspective"),A?e.style.perspective=A:io(e,"perspective")}f=parseFloat(u)}if(S||(b=e._gsap,b.renderTransform&&!t.parseTransform||gu(e,t.parseTransform),w=t.smoothOrigin!==!1&&b.smooth,S=this._pt=new ci(this._pt,a,Jt,0,1,b.renderTransform,b,0,-1),S.dep=1),_==="scale")this._pt=new ci(this._pt,b,"scaleY",b.scaleY,(v?Go(b.scaleY,v+f):f)-b.scaleY||0,Jg),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){M.push(bi,0,a[bi]),u=CI(u),b.svg?t_(e,u,0,w,0,this):(g=parseFloat(u.split(" ")[2])||0,g!==b.zOrigin&&no(this,b,"zOrigin",b.zOrigin,g),no(this,a,_,Jd(c),Jd(u)));continue}else if(_==="svgOrigin"){t_(e,u,1,w,0,this);continue}else if(_ in eM){DI(this,b,_,h,v?Go(h,v+u):u);continue}else if(_==="smoothOrigin"){no(this,b,"smooth",b.smooth,u);continue}else if(_==="force3D"){b[_]=u;continue}else if(_==="transform"){LI(this,u,e);continue}}else _ in a||(_=_l(_)||_);if(y||(f||f===0)&&(h||h===0)&&!dI.test(u)&&_ in a)m=(c+"").substr((h+"").length),f||(f=0),g=Ln(u)||(_ in Mi.units?Mi.units[_]:m),m!==g&&(h=ro(e,_,c,g)),this._pt=new ci(this._pt,y?b:a,_,h,(v?Go(h,v+f):f)-h,!y&&(g==="px"||_==="zIndex")&&t.autoRound!==!1?_I:Jg),this._pt.u=g||0,y&&E!==u?(this._pt.b=c,this._pt.e=E,this._pt.r=gI):m!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=mI);else if(_ in a)EI.call(this,e,_,c,v?v+u:u);else if(_ in e)this.add(e,_,c||e[_],v?v+u:u,r,s);else if(_!=="parseTransform"){qd(_,u);continue}y||(_ in a?M.push(_,0,a[_]):typeof e[_]=="function"?M.push(_,2,e[_]()):M.push(_,1,c||e[_])),o.push(_)}}x&&Kg(this)},render:function(e,t){if(t.tween._time||!i_())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:xs,aliases:Jr,getSetter:function(e,t,i){var r=Jr[t];return r&&r.indexOf(",")<0&&(t=r),t in vs&&t!==bi&&(e._gsap.x||xs(e,"x"))?i&&BS===i?t==="scale"?SI:yI:(BS=i||{})&&(t==="scale"?MI:bI):e.style&&!Xd(e.style[t])?xI:~t.indexOf("-")?vI:Kd(e,t)},core:{_removeProperty:io,_getMatrix:s_}};Kn.utils.checkPrefix=_l;Kn.core.getStyleSaver=KS;(function(n,e,t,i){var r=li(n+","+e+","+t,function(s){vs[s]=1});li(e,function(s){Mi.units[s]="deg",eM[s]=1}),Jr[r[13]]=n+","+e,li(i,function(s){var o=s.split(":");Jr[o[1]]=r[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");li("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(n){Mi.units[n]="px"});Kn.registerPlugin(o_);var wr=Kn.registerPlugin(o_)||Kn,y4=wr.core.Tween;function iM(n,e){for(var t=0;t<e.length;t++){var i=e[t];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(n,i.key,i)}}function NI(n,e,t){return e&&iM(n.prototype,e),t&&iM(n,t),n}var Nn,tp,OI,wi,so,oo,vl,sM,jo,yl,oM,ys,Tr,aM,lM=function(){return Nn||typeof window<"u"&&(Nn=window.gsap)&&Nn.registerPlugin&&Nn},cM=1,xl=[],ut=[],Ar=[],xu=Date.now,a_=function(e,t){return t},FI=function(){var e=yl.core,t=e.bridge||{},i=e._scrollers,r=e._proxies;i.push.apply(i,ut),r.push.apply(r,Ar),ut=i,Ar=r,a_=function(o,a){return t[o](a)}},Ms=function(e,t){return~Ar.indexOf(e)&&Ar[Ar.indexOf(e)+1][t]},vu=function(e){return!!~oM.indexOf(e)},hi=function(e,t,i,r,s){return e.addEventListener(t,i,{passive:r!==!1,capture:!!s})},ui=function(e,t,i,r){return e.removeEventListener(t,i,!!r)},Qd="scrollLeft",ep="scrollTop",l_=function(){return ys&&ys.isPressed||ut.cache++},np=function(e,t){var i=function r(s){if(s||s===0){cM&&wi.history.scrollRestoration!=="manual"&&(wi.history.scrollRestoration="manual");var o=ys&&ys.isPressed;s=r.v=Math.round(s)||(ys&&ys.iOS?1:0),e(s),r.cacheID=ut.cache,o&&a_("ss",s)}else(t||ut.cache!==r.cacheID||a_("ref"))&&(r.cacheID=ut.cache,r.v=e());return r.v+r.offset};return i.offset=0,e&&i},$n={s:Qd,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:np(function(n){return arguments.length?wi.scrollTo(n,gn.sc()):wi.pageXOffset||so[Qd]||oo[Qd]||vl[Qd]||0})},gn={s:ep,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:$n,sc:np(function(n){return arguments.length?wi.scrollTo($n.sc(),n):wi.pageYOffset||so[ep]||oo[ep]||vl[ep]||0})},fi=function(e,t){return(t&&t._ctx&&t._ctx.selector||Nn.utils.toArray)(e)[0]||(typeof e=="string"&&Nn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},UI=function(e,t){for(var i=t.length;i--;)if(t[i]===e||t[i].contains(e))return!0;return!1},Ss=function(e,t){var i=t.s,r=t.sc;vu(e)&&(e=so.scrollingElement||oo);var s=ut.indexOf(e),o=r===gn.sc?1:2;!~s&&(s=ut.push(e)-1),ut[s+o]||hi(e,"scroll",l_);var a=ut[s+o],l=a||(ut[s+o]=np(Ms(e,i),!0)||(vu(e)?r:np(function(c){return arguments.length?e[i]=c:e[i]})));return l.target=e,a||(l.smooth=Nn.getProperty(e,"scrollBehavior")==="smooth"),l},ip=function(e,t,i){var r=e,s=e,o=xu(),a=o,l=t||50,c=Math.max(500,l*3),u=function(p,_){var m=xu();_||m-o>l?(s=r,r=p,a=o,o=m):i?r+=p:r=s+(p-s)/(m-a)*(o-a)},f=function(){s=r=i?0:r,a=o=0},h=function(p){var _=a,m=s,g=xu();return(p||p===0)&&p!==r&&u(p),o===a||g-a>c?0:(r+(i?m:-m))/((i?g:o)-_)*1e3};return{update:u,reset:f,getVelocity:h}},_u=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},rM=function(e){var t=Math.max.apply(Math,e),i=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(i)?t:i},uM=function(){yl=Nn.core.globals().ScrollTrigger,yl&&yl.core&&FI()},hM=function(e){return Nn=e||lM(),!tp&&Nn&&typeof document<"u"&&document.body&&(wi=window,so=document,oo=so.documentElement,vl=so.body,oM=[wi,so,oo,vl],OI=Nn.utils.clamp,aM=Nn.core.context||function(){},jo="onpointerenter"in vl?"pointer":"mouse",sM=ln.isTouch=wi.matchMedia&&wi.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in wi||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Tr=ln.eventTypes=("ontouchstart"in oo?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in oo?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return cM=0},500),tp=1),yl||uM(),tp};$n.op=gn;ut.cache=0;var ln=(function(){function n(t){this.init(t)}var e=n.prototype;return e.init=function(i){tp||hM(Nn)||console.warn("Please gsap.registerPlugin(Observer)"),yl||uM();var r=i.tolerance,s=i.dragMinimum,o=i.type,a=i.target,l=i.lineHeight,c=i.debounce,u=i.preventDefault,f=i.onStop,h=i.onStopDelay,d=i.ignore,p=i.wheelSpeed,_=i.event,m=i.onDragStart,g=i.onDragEnd,v=i.onDrag,y=i.onPress,S=i.onRelease,b=i.onRight,w=i.onLeft,x=i.onUp,M=i.onDown,E=i.onChangeX,A=i.onChangeY,I=i.onChange,L=i.onToggleX,D=i.onToggleY,F=i.onHover,G=i.onHoverEnd,W=i.onMove,B=i.ignoreCheck,V=i.isNormalizer,N=i.onGestureStart,P=i.onGestureEnd,re=i.onWheel,ge=i.onEnable,Te=i.onDisable,Z=i.onClick,ae=i.scrollSpeed,J=i.capture,ne=i.allowClicks,te=i.lockAxis,le=i.onLockAxis;this.target=a=fi(a)||oo,this.vars=i,d&&(d=Nn.utils.toArray(d)),r=r||1e-9,s=s||0,p=p||1,ae=ae||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(wi.getComputedStyle(vl).lineHeight)||22);var Ge,he,Le,Ae,we,Ne,_e,Y=this,Be=0,st=0,$e=i.passive||!u&&i.passive!==!1,Re=Ss(a,$n),Ye=Ss(a,gn),Je=Re(),z=Ye(),ke=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Tr[0]==="pointerdown",Ze=vu(a),Ve=a.ownerDocument||so,pe=[0,0,0],ct=[0,0,0],We=0,Se=function(){return We=xu()},R=function(be,ce){return(Y.event=be)&&d&&UI(be.target,d)||ce&&ke&&be.pointerType!=="touch"||B&&B(be,ce)},T=function(){Y._vx.reset(),Y._vy.reset(),he.pause(),f&&f(Y)},O=function(){var be=Y.deltaX=rM(pe),ce=Y.deltaY=rM(ct),me=Math.abs(be)>=r,ye=Math.abs(ce)>=r;I&&(me||ye)&&I(Y,be,ce,pe,ct),me&&(b&&Y.deltaX>0&&b(Y),w&&Y.deltaX<0&&w(Y),E&&E(Y),L&&Y.deltaX<0!=Be<0&&L(Y),Be=Y.deltaX,pe[0]=pe[1]=pe[2]=0),ye&&(M&&Y.deltaY>0&&M(Y),x&&Y.deltaY<0&&x(Y),A&&A(Y),D&&Y.deltaY<0!=st<0&&D(Y),st=Y.deltaY,ct[0]=ct[1]=ct[2]=0),(Ae||Le)&&(W&&W(Y),Le&&(m&&Le===1&&m(Y),v&&v(Y),Le=0),Ae=!1),Ne&&!(Ne=!1)&&le&&le(Y),we&&(re(Y),we=!1),Ge=0},$=function(be,ce,me){pe[me]+=be,ct[me]+=ce,Y._vx.update(be),Y._vy.update(ce),c?Ge||(Ge=requestAnimationFrame(O)):O()},X=function(be,ce){te&&!_e&&(Y.axis=_e=Math.abs(be)>Math.abs(ce)?"x":"y",Ne=!0),_e!=="y"&&(pe[2]+=be,Y._vx.update(be,!0)),_e!=="x"&&(ct[2]+=ce,Y._vy.update(ce,!0)),c?Ge||(Ge=requestAnimationFrame(O)):O()},oe=function(be){if(!R(be,1)){be=_u(be,u);var ce=be.clientX,me=be.clientY,ye=ce-Y.x,ue=me-Y.y,Ce=Y.isDragging;Y.x=ce,Y.y=me,(Ce||(ye||ue)&&(Math.abs(Y.startX-ce)>=s||Math.abs(Y.startY-me)>=s))&&(Le||(Le=Ce?2:1),Ce||(Y.isDragging=!0),X(ye,ue))}},fe=Y.onPress=function(de){R(de,1)||de&&de.button||(Y.axis=_e=null,he.pause(),Y.isPressed=!0,de=_u(de),Be=st=0,Y.startX=Y.x=de.clientX,Y.startY=Y.y=de.clientY,Y._vx.reset(),Y._vy.reset(),hi(V?a:Ve,Tr[1],oe,$e,!0),Y.deltaX=Y.deltaY=0,y&&y(Y))},q=Y.onRelease=function(de){if(!R(de,1)){ui(V?a:Ve,Tr[1],oe,!0);var be=!isNaN(Y.y-Y.startY),ce=Y.isDragging,me=ce&&(Math.abs(Y.x-Y.startX)>3||Math.abs(Y.y-Y.startY)>3),ye=_u(de);!me&&be&&(Y._vx.reset(),Y._vy.reset(),u&&ne&&Nn.delayedCall(.08,function(){if(xu()-We>300&&!de.defaultPrevented){if(de.target.click)de.target.click();else if(Ve.createEvent){var ue=Ve.createEvent("MouseEvents");ue.initMouseEvent("click",!0,!0,wi,1,ye.screenX,ye.screenY,ye.clientX,ye.clientY,!1,!1,!1,!1,0,null),de.target.dispatchEvent(ue)}}})),Y.isDragging=Y.isGesturing=Y.isPressed=!1,f&&ce&&!V&&he.restart(!0),Le&&O(),g&&ce&&g(Y),S&&S(Y,me)}},Q=function(be){return be.touches&&be.touches.length>1&&(Y.isGesturing=!0)&&N(be,Y.isDragging)},ve=function(){return(Y.isGesturing=!1)||P(Y)},Pe=function(be){if(!R(be)){var ce=Re(),me=Ye();$((ce-Je)*ae,(me-z)*ae,1),Je=ce,z=me,f&&he.restart(!0)}},U=function(be){if(!R(be)){be=_u(be,u),re&&(we=!0);var ce=(be.deltaMode===1?l:be.deltaMode===2?wi.innerHeight:1)*p;$(be.deltaX*ce,be.deltaY*ce,0),f&&!V&&he.restart(!0)}},se=function(be){if(!R(be)){var ce=be.clientX,me=be.clientY,ye=ce-Y.x,ue=me-Y.y;Y.x=ce,Y.y=me,Ae=!0,f&&he.restart(!0),(ye||ue)&&X(ye,ue)}},xe=function(be){Y.event=be,F(Y)},Me=function(be){Y.event=be,G(Y)},Ee=function(be){return R(be)||_u(be,u)&&Z(Y)};he=Y._dc=Nn.delayedCall(h||.25,T).pause(),Y.deltaX=Y.deltaY=0,Y._vx=ip(0,50,!0),Y._vy=ip(0,50,!0),Y.scrollX=Re,Y.scrollY=Ye,Y.isDragging=Y.isGesturing=Y.isPressed=!1,aM(this),Y.enable=function(de){return Y.isEnabled||(hi(Ze?Ve:a,"scroll",l_),o.indexOf("scroll")>=0&&hi(Ze?Ve:a,"scroll",Pe,$e,J),o.indexOf("wheel")>=0&&hi(a,"wheel",U,$e,J),(o.indexOf("touch")>=0&&sM||o.indexOf("pointer")>=0)&&(hi(a,Tr[0],fe,$e,J),hi(Ve,Tr[2],q),hi(Ve,Tr[3],q),ne&&hi(a,"click",Se,!0,!0),Z&&hi(a,"click",Ee),N&&hi(Ve,"gesturestart",Q),P&&hi(Ve,"gestureend",ve),F&&hi(a,jo+"enter",xe),G&&hi(a,jo+"leave",Me),W&&hi(a,jo+"move",se)),Y.isEnabled=!0,Y.isDragging=Y.isGesturing=Y.isPressed=Ae=Le=!1,Y._vx.reset(),Y._vy.reset(),Je=Re(),z=Ye(),de&&de.type&&fe(de),ge&&ge(Y)),Y},Y.disable=function(){Y.isEnabled&&(xl.filter(function(de){return de!==Y&&vu(de.target)}).length||ui(Ze?Ve:a,"scroll",l_),Y.isPressed&&(Y._vx.reset(),Y._vy.reset(),ui(V?a:Ve,Tr[1],oe,!0)),ui(Ze?Ve:a,"scroll",Pe,J),ui(a,"wheel",U,J),ui(a,Tr[0],fe,J),ui(Ve,Tr[2],q),ui(Ve,Tr[3],q),ui(a,"click",Se,!0),ui(a,"click",Ee),ui(Ve,"gesturestart",Q),ui(Ve,"gestureend",ve),ui(a,jo+"enter",xe),ui(a,jo+"leave",Me),ui(a,jo+"move",se),Y.isEnabled=Y.isPressed=Y.isDragging=!1,Te&&Te(Y))},Y.kill=Y.revert=function(){Y.disable();var de=xl.indexOf(Y);de>=0&&xl.splice(de,1),ys===Y&&(ys=0)},xl.push(Y),V&&vu(a)&&(ys=Y),Y.enable(_)},NI(n,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),n})();ln.version="3.15.1";ln.create=function(n){return new ln(n)};ln.register=hM;ln.getAll=function(){return xl.slice()};ln.getById=function(n){return xl.filter(function(e){return e.vars.id===n})[0]};lM()&&Nn.registerPlugin(ln);var He,wl,dt,Pt,Xi,Ct,M_,vp,Du,Au,Su,rp,Jn,Mp,m_,pi,fM,dM,Tl,RM,c_,PM,di,g_,IM,DM,ao,__,b_,Al,w_,lo,x_,u_,sp=1,Qn=Date.now,h_=Qn(),ar=0,Mu=0,pM=function(e,t,i){var r=Wi(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return i["_"+t+"Clamp"]=r,r?e.substr(6,e.length-7):e},mM=function(e,t){return t&&(!Wi(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},BI=function n(){return Mu&&requestAnimationFrame(n)},gM=function(){return Mp=1},_M=function(){return Mp=0},Qr=function(e){return e},bu=function(e){return Math.round(e*1e5)/1e5||0},LM=function(){return typeof window<"u"},NM=function(){return He||LM()&&(He=window.gsap)&&He.registerPlugin&&He},ea=function(e){return!!~M_.indexOf(e)},OM=function(e){return(e==="Height"?w_:dt["inner"+e])||Xi["client"+e]||Ct["client"+e]},FM=function(e){return Ms(e,"getBoundingClientRect")||(ea(e)?function(){return xp.width=dt.innerWidth,xp.height=w_,xp}:function(){return bs(e)})},zI=function(e,t,i){var r=i.d,s=i.d2,o=i.a;return(o=Ms(e,"getBoundingClientRect"))?function(){return o()[r]}:function(){return(t?OM(s):e["client"+s])||0}},kI=function(e,t){return!t||~Ar.indexOf(e)?FM(e):function(){return xp}},es=function(e,t){var i=t.s,r=t.d2,s=t.d,o=t.a;return Math.max(0,(i="scroll"+r)&&(o=Ms(e,i))?o()-FM(e)()[s]:ea(e)?(Xi[i]||Ct[i])-OM(r):e[i]-e["offset"+r])},op=function(e,t){for(var i=0;i<Tl.length;i+=3)(!t||~t.indexOf(Tl[i+1]))&&e(Tl[i],Tl[i+1],Tl[i+2])},Wi=function(e){return typeof e=="string"},ei=function(e){return typeof e=="function"},wu=function(e){return typeof e=="number"},Zo=function(e){return typeof e=="object"},yu=function(e,t,i){return e&&e.progress(t?0:1)&&i&&e.pause()},Sl=function(e,t,i){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,i)}):t(e,i);r&&r.totalTime&&(e.callbackAnimation=r)}},Ml=Math.abs,UM="left",BM="top",T_="right",A_="bottom",$o="width",Jo="height",Eu="Right",Cu="Left",Ru="Top",Pu="Bottom",_n="padding",sr="margin",Cl="Width",E_="Height",Tn="px",or=function(e){return dt.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},VI=function(e){var t=or(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},xM=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},bs=function(e,t){var i=t&&or(e)[m_]!=="matrix(1, 0, 0, 1, 0, 0)"&&He.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return i&&i.progress(0).kill(),r},yp=function(e,t){var i=t.d2;return e["offset"+i]||e["client"+i]||0},zM=function(e){var t=[],i=e.labels,r=e.duration(),s;for(s in i)t.push(i[s]/r);return t},GI=function(e){return function(t){return He.utils.snap(zM(e),t)}},C_=function(e){var t=He.utils.snap(e),i=Array.isArray(e)&&e.slice(0).sort(function(r,s){return r-s});return i?function(r,s,o){o===void 0&&(o=.001);var a;if(!s)return t(r);if(s>0){for(r-=o,a=0;a<i.length;a++)if(i[a]>=r)return i[a];return i[a-1]}else for(a=i.length,r+=o;a--;)if(i[a]<=r)return i[a];return i[0]}:function(r,s,o){o===void 0&&(o=.001);var a=t(r);return!s||Math.abs(a-r)<o||a-r<0==s<0?a:t(s<0?r-e:r+e)}},HI=function(e){return function(t,i){return C_(zM(e))(t,i.direction)}},ap=function(e,t,i,r){return i.split(",").forEach(function(s){return e(t,s,r)})},Rn=function(e,t,i,r,s){return e.addEventListener(t,i,{passive:!r,capture:!!s})},Cn=function(e,t,i,r){return e.removeEventListener(t,i,!!r)},lp=function(e,t,i){i=i&&i.wheelHandler,i&&(e(t,"wheel",i),e(t,"touchmove",i))},vM={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},cp={toggleActions:"play",anticipatePin:0},Sp={top:0,left:0,center:.5,bottom:1,right:1},pp=function(e,t){if(Wi(e)){var i=e.indexOf("="),r=~i?+(e.charAt(i-1)+1)*parseFloat(e.substr(i+1)):0;~i&&(e.indexOf("%")>i&&(r*=t/100),e=e.substr(0,i-1)),e=r+(e in Sp?Sp[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},up=function(e,t,i,r,s,o,a,l){var c=s.startColor,u=s.endColor,f=s.fontSize,h=s.indent,d=s.fontWeight,p=Pt.createElement("div"),_=ea(i)||Ms(i,"pinType")==="fixed",m=e.indexOf("scroller")!==-1,g=_?Ct:i.tagName==="IFRAME"?i.contentDocument.body:i,v=e.indexOf("start")!==-1,y=v?c:u,S="border-color:"+y+";font-size:"+f+";color:"+y+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return S+="position:"+((m||l)&&_?"fixed;":"absolute;"),(m||l||!_)&&(S+=(r===gn?T_:A_)+":"+(o+parseFloat(h))+"px;"),a&&(S+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=v,p.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),p.style.cssText=S,p.innerText=t||t===0?e+"-"+t:e,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p["offset"+r.op.d2],mp(p,0,r,v),p},mp=function(e,t,i,r){var s={display:"block"},o=i[r?"os2":"p2"],a=i[r?"p2":"os2"];e._isFlipped=r,s[i.a+"Percent"]=r?-100:0,s[i.a]=r?"1px":0,s["border"+o+Cl]=1,s["border"+a+Cl]=0,s[i.p]=t+"px",He.set(e,s)},ft=[],v_={},Lu,yM=function(){return Qn()-ar>34&&(Lu||(Lu=requestAnimationFrame(ws)))},bl=function(){(!di||!di.isPressed||di.startX>Ct.clientWidth)&&(ut.cache++,di?Lu||(Lu=requestAnimationFrame(ws)):ws(),ar||na("scrollStart"),ar=Qn())},f_=function(){DM=dt.innerWidth,IM=dt.innerHeight},Tu=function(e){ut.cache++,(e===!0||!Jn&&!PM&&!Pt.fullscreenElement&&!Pt.webkitFullscreenElement&&(!g_||DM!==dt.innerWidth||Math.abs(dt.innerHeight-IM)>dt.innerHeight*.25))&&vp.restart(!0)},ta={},WI=[],kM=function n(){return Cn(pt,"scrollEnd",n)||Ko(!0)},na=function(e){return ta[e]&&ta[e].map(function(t){return t()})||WI},Hi=[],VM=function(e){for(var t=0;t<Hi.length;t+=5)(!e||Hi[t+4]&&Hi[t+4].query===e)&&(Hi[t].style.cssText=Hi[t+1],Hi[t].getBBox&&Hi[t].setAttribute("transform",Hi[t+2]||""),Hi[t+3].uncache=1)},GM=function(){ut.cache++,ut.forEach(function(e){return ei(e)&&(e.rec=e())})},R_=function(e,t){var i;for(pi=0;pi<ft.length;pi++)i=ft[pi],i&&(!t||i._ctx===t)&&(e?i.kill(1):i.revert(!0,!0));lo=!0,t&&VM(t),t||na("revert")},HM=function(e,t){ut.cache++,(t||!mi)&&ut.forEach(function(i){return ei(i)&&i.cacheID++&&(i.rec=0)}),Wi(e)&&(b_=e,dt.history.scrollRestoration!==e&&(dt.history.scrollRestoration=e))},mi,Qo=0,SM,XI=function(){if(SM!==Qo){var e=SM=Qo;requestAnimationFrame(function(){return e===Qo&&Ko(!0)})}},WM=function(){Ct.appendChild(Al),w_=!di&&Al.offsetHeight||dt.innerHeight,Ct.removeChild(Al)},MM=function(e){return Du(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},Ko=function(e,t){if(Xi=Pt.documentElement,Ct=Pt.body,M_=[dt,Pt,Xi,Ct],ar&&!e&&!lo){Rn(pt,"scrollEnd",kM);return}WM(),mi=pt.isRefreshing=!0,lo||GM();var i=na("refreshInit");RM&&pt.sort(),t||R_(),ut.forEach(function(r){ei(r)&&(r.smooth&&(r.target.style.scrollBehavior="auto"),r(0))}),ft.slice(0).forEach(function(r){return r.refresh()}),lo=!1,ft.forEach(function(r){if(r._subPinOffset&&r.pin){var s=r.vars.horizontal?"offsetWidth":"offsetHeight",o=r.pin[s];r.revert(!0,1),r.adjustPinSpacing(r.pin[s]-o),r.refresh()}}),x_=1,MM(!0),ft.forEach(function(r){var s=es(r.scroller,r._dir),o=r.vars.end==="max"||r._endClamp&&r.end>s,a=r._startClamp&&r.start>=s;(o||a)&&r.setPositions(a?s-1:r.start,o?Math.max(a?s:r.start+1,s):r.end,!0)}),MM(!1),x_=0,i.forEach(function(r){return r&&r.render&&r.render(-1)}),ut.forEach(function(r){ei(r)&&(r.smooth&&requestAnimationFrame(function(){return r.target.style.scrollBehavior="smooth"}),r.rec&&r(r.rec))}),HM(b_,1),vp.pause(),Qo++,mi=2,ws(2),ft.forEach(function(r){return ei(r.vars.onRefresh)&&r.vars.onRefresh(r)}),mi=pt.isRefreshing=!1,na("refresh")},y_=0,gp=1,Iu,ws=function(e){if(e===2||!mi&&!lo){pt.isUpdating=!0,Iu&&Iu.update(0);var t=ft.length,i=Qn(),r=i-h_>=50,s=t&&ft[0].scroll();if(gp=y_>s?-1:1,mi||(y_=s),r&&(ar&&!Mp&&i-ar>200&&(ar=0,na("scrollEnd")),Su=h_,h_=i),gp<0){for(pi=t;pi-- >0;)ft[pi]&&ft[pi].update(0,r);gp=1}else for(pi=0;pi<t;pi++)ft[pi]&&ft[pi].update(0,r);pt.isUpdating=!1}Lu=0},S_=[UM,BM,A_,T_,sr+Pu,sr+Eu,sr+Ru,sr+Cu,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],_p=S_.concat([$o,Jo,"boxSizing","max"+Cl,"max"+E_,"position",sr,_n,_n+Ru,_n+Eu,_n+Pu,_n+Cu]),qI=function(e,t,i){El(i);var r=e._gsap;if(r.spacerIsNative)El(r.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},d_=function(e,t,i,r){if(!e._gsap.swappedIn){for(var s=S_.length,o=t.style,a=e.style,l;s--;)l=S_[s],o[l]=i[l];o.position=i.position==="absolute"?"absolute":"relative",i.display==="inline"&&(o.display="inline-block"),a[A_]=a[T_]="auto",o.flexBasis=i.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[$o]=yp(e,$n)+Tn,o[Jo]=yp(e,gn)+Tn,o[_n]=a[sr]=a[BM]=a[UM]="0",El(r),a[$o]=a["max"+Cl]=i[$o],a[Jo]=a["max"+E_]=i[Jo],a[_n]=i[_n],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},YI=/([A-Z])/g,El=function(e){if(e){var t=e.t.style,i=e.length,r=0,s,o;for((e.t._gsap||He.core.getCache(e.t)).uncache=1;r<i;r+=2)o=e[r+1],s=e[r],o?t[s]=o:t[s]&&t.removeProperty(s.replace(YI,"-$1").toLowerCase())}},hp=function(e){for(var t=_p.length,i=e.style,r=[],s=0;s<t;s++)r.push(_p[s],i[_p[s]]);return r.t=e,r},jI=function(e,t,i){for(var r=[],s=e.length,o=i?8:0,a;o<s;o+=2)a=e[o],r.push(a,a in t?t[a]:e[o+1]);return r.t=e.t,r},xp={left:0,top:0},bM=function(e,t,i,r,s,o,a,l,c,u,f,h,d,p){ei(e)&&(e=e(l)),Wi(e)&&e.substr(0,3)==="max"&&(e=h+(e.charAt(4)==="="?pp("0"+e.substr(3),i):0));var _=d?d.time():0,m,g,v;if(d&&d.seek(0),isNaN(e)||(e=+e),wu(e))d&&(e=He.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,h,e)),a&&mp(a,i,r,!0);else{ei(t)&&(t=t(l));var y=(e||"0").split(" "),S,b,w,x;v=fi(t,l)||Ct,S=bs(v)||{},(!S||!S.left&&!S.top)&&or(v).display==="none"&&(x=v.style.display,v.style.display="block",S=bs(v),x?v.style.display=x:v.style.removeProperty("display")),b=pp(y[0],S[r.d]),w=pp(y[1]||"0",i),e=S[r.p]-c[r.p]-u+b+s-w,a&&mp(a,w,r,i-w<20||a._isStart&&w>20),i-=i-w}if(p&&(l[p]=e||-.001,e<0&&(e=0)),o){var M=e+i,E=o._isStart;m="scroll"+r.d2,mp(o,M,r,E&&M>20||!E&&(f?Math.max(Ct[m],Xi[m]):o.parentNode[m])<=M+1),f&&(c=bs(a),f&&(o.style[r.op.p]=c[r.op.p]-r.op.m-o._offset+Tn))}return d&&v&&(m=bs(v),d.seek(h),g=bs(v),d._caScrollDist=m[r.p]-g[r.p],e=e/d._caScrollDist*h),d&&d.seek(_),d?e:Math.round(e)},ZI=/(webkit|moz|length|cssText|inset)/i,wM=function(e,t,i,r){if(e.parentNode!==t){var s=e.style,o,a;if(t===Ct){e._stOrig=s.cssText,a=or(e);for(o in a)!+o&&!ZI.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=i,s.left=r}else s.cssText=e._stOrig;He.core.getCache(e).uncache=1,t.appendChild(e)}},XM=function(e,t,i){var r=t,s=r;return function(o){var a=Math.round(e());return a!==r&&a!==s&&Math.abs(a-r)>3&&Math.abs(a-s)>3&&(o=a,i&&i()),s=r,r=Math.round(o),r}},fp=function(e,t,i){var r={};r[t.p]="+="+i,He.set(e,r)},TM=function(e,t){var i=Ss(e,t),r="_scroll"+t.p2,s=function o(a,l,c,u,f){var h=o.tween,d=l.onComplete,p={};c=c||i();var _=XM(i,c,function(){h.kill(),o.tween=0});return f=u&&f||0,u=u||a-c,h&&h.kill(),l[r]=a,l.inherit=!1,l.modifiers=p,p[r]=function(){return _(c+u*h.ratio+f*h.ratio*h.ratio)},l.onUpdate=function(){ut.cache++,o.tween&&ws()},l.onComplete=function(){o.tween=0,d&&d.call(h)},h=o.tween=He.to(e,l),h};return e[r]=i,i.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},Rn(e,"wheel",i.wheelHandler),pt.isTouch&&Rn(e,"touchmove",i.wheelHandler),s},pt=(function(){function n(t,i){wl||n.register(He)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),__(this),this.init(t,i)}var e=n.prototype;return e.init=function(i,r){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Mu){this.update=this.refresh=this.kill=Qr;return}i=xM(Wi(i)||wu(i)||i.nodeType?{trigger:i}:i,cp);var s=i,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,f=s.scrub,h=s.trigger,d=s.pin,p=s.pinSpacing,_=s.invalidateOnRefresh,m=s.anticipatePin,g=s.onScrubComplete,v=s.onSnapComplete,y=s.once,S=s.snap,b=s.pinReparent,w=s.pinSpacer,x=s.containerAnimation,M=s.fastScrollEnd,E=s.preventOverlaps,A=i.horizontal||i.containerAnimation&&i.horizontal!==!1?$n:gn,I=!f&&f!==0,L=fi(i.scroller||dt),D=He.core.getCache(L),F=ea(L),G=("pinType"in i?i.pinType:Ms(L,"pinType")||F&&"fixed")==="fixed",W=[i.onEnter,i.onLeave,i.onEnterBack,i.onLeaveBack],B=I&&i.toggleActions.split(" "),V="markers"in i?i.markers:cp.markers,N=F?0:parseFloat(or(L)["border"+A.p2+Cl])||0,P=this,re=i.onRefreshInit&&function(){return i.onRefreshInit(P)},ge=zI(L,F,A),Te=kI(L,F),Z=0,ae=0,J=0,ne=Ss(L,A),te,le,Ge,he,Le,Ae,we,Ne,_e,Y,Be,st,$e,Re,Ye,Je,z,ke,Ze,Ve,pe,ct,We,Se,R,T,O,$,X,oe,fe,q,Q,ve,Pe,U,se,xe,Me;if(P._startClamp=P._endClamp=!1,P._dir=A,m*=45,P.scroller=L,P.scroll=x?x.time.bind(x):ne,he=ne(),lo&&ne.rec==null&&(ne.rec=he),P.vars=i,r=r||i.animation,"refreshPriority"in i&&(RM=1,i.refreshPriority===-9999&&(Iu=P)),D.tweenScroll=D.tweenScroll||{top:TM(L,gn),left:TM(L,$n)},P.tweenTo=te=D.tweenScroll[A.p],P.scrubDuration=function(me){Q=wu(me)&&me,Q?q?q.duration(me):q=He.to(r,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Q,paused:!0,onComplete:function(){return g&&g(P)}}):(q&&q.progress(1).kill(),q=0)},r&&(r.vars.lazy=!1,r._initted&&!P.isReverted||r.vars.immediateRender!==!1&&i.immediateRender!==!1&&r.duration()&&r.render(0,!0,!0),P.animation=r.pause(),r.scrollTrigger=P,P.scrubDuration(f),oe=0,l||(l=r.vars.id)),S&&((!Zo(S)||S.push)&&(S={snapTo:S}),"scrollBehavior"in Ct.style&&He.set(F?[Ct,Xi]:L,{scrollBehavior:"auto"}),ut.forEach(function(me){return ei(me)&&me.target===(F?Pt.scrollingElement||Xi:L)&&(me.smooth=!1)}),Ge=ei(S.snapTo)?S.snapTo:S.snapTo==="labels"?GI(r):S.snapTo==="labelsDirectional"?HI(r):S.directional!==!1?function(me,ye){return C_(S.snapTo)(me,Qn()-ae<500?0:ye.direction)}:He.utils.snap(S.snapTo),ve=S.duration||{min:.1,max:2},ve=Zo(ve)?Au(ve.min,ve.max):Au(ve,ve),Pe=He.delayedCall(S.delay||Q/2||.1,function(){var me=ne(),ye=Qn()-ae<500,ue=te.tween;if((ye||Math.abs(P.getVelocity())<10)&&!ue&&!Mp&&Z!==me){var Ce=(me-Ae)/Re,ht=r&&!I?r.totalProgress():Ce,it=ye?0:(ht-fe)/(Qn()-Su)*1e3||0,Gt=He.utils.clamp(-Ce,1-Ce,Ml(it/2)*it/.185),dn=Ce+(S.inertia===!1?0:Gt),Ht,Dt,Tt=S,xn=Tt.onStart,Lt=Tt.onInterrupt,Un=Tt.onComplete;if(Ht=Ge(dn,P),wu(Ht)||(Ht=dn),Dt=Math.max(0,Math.round(Ae+Ht*Re)),me<=we&&me>=Ae&&Dt!==me){if(ue&&!ue._initted&&ue.data<=Ml(Dt-me))return;S.inertia===!1&&(Gt=Ht-Ce),te(Dt,{duration:ve(Ml(Math.max(Ml(dn-ht),Ml(Ht-ht))*.185/it/.05||0)),ease:S.ease||"power3",data:Ml(Dt-me),onInterrupt:function(){return Pe.restart(!0)&&Lt&&Sl(P,Lt)},onComplete:function(){P.update(),Z=ne(),r&&!I&&(q?q.resetTo("totalProgress",Ht,r._tTime/r._tDur):r.progress(Ht)),oe=fe=r&&!I?r.totalProgress():P.progress,v&&v(P),Un&&Sl(P,Un)}},me,Gt*Re,Dt-me-Gt*Re),xn&&Sl(P,xn,te.tween)}}else P.isActive&&Z!==me&&Pe.restart(!0)}).pause()),l&&(v_[l]=P),h=P.trigger=fi(h||d!==!0&&d),Me=h&&h._gsap&&h._gsap.stRevert,Me&&(Me=Me(P)),d=d===!0?h:fi(d),Wi(a)&&(a={targets:h,className:a}),d&&(p===!1||p===sr||(p=!p&&d.parentNode&&d.parentNode.style&&or(d.parentNode).display==="flex"?!1:_n),P.pin=d,le=He.core.getCache(d),le.spacer?Ye=le.pinState:(w&&(w=fi(w),w&&!w.nodeType&&(w=w.current||w.nativeElement),le.spacerIsNative=!!w,w&&(le.spacerState=hp(w))),le.spacer=ke=w||Pt.createElement("div"),ke.classList.add("pin-spacer"),l&&ke.classList.add("pin-spacer-"+l),le.pinState=Ye=hp(d)),i.force3D!==!1&&He.set(d,{force3D:!0}),P.spacer=ke=le.spacer,X=or(d),Se=X[p+A.os2],Ve=He.getProperty(d),pe=He.quickSetter(d,A.a,Tn),d_(d,ke,X),z=hp(d)),V){st=Zo(V)?xM(V,vM):vM,Y=up("scroller-start",l,L,A,st,0),Be=up("scroller-end",l,L,A,st,0,Y),Ze=Y["offset"+A.op.d2];var Ee=fi(Ms(L,"content")||L);Ne=this.markerStart=up("start",l,Ee,A,st,Ze,0,x),_e=this.markerEnd=up("end",l,Ee,A,st,Ze,0,x),x&&(xe=He.quickSetter([Ne,_e],A.a,Tn)),!G&&!(Ar.length&&Ms(L,"fixedMarkers")===!0)&&(VI(F?Ct:L),He.set([Y,Be],{force3D:!0}),T=He.quickSetter(Y,A.a,Tn),$=He.quickSetter(Be,A.a,Tn))}if(x){var de=x.vars.onUpdate,be=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){P.update(0,0,1),de&&de.apply(x,be||[])})}if(P.previous=function(){return ft[ft.indexOf(P)-1]},P.next=function(){return ft[ft.indexOf(P)+1]},P.revert=function(me,ye){if(!ye)return P.kill(!0);var ue=me!==!1||!P.enabled,Ce=Jn;ue!==P.isReverted&&(ue&&(U=Math.max(ne(),P.scroll.rec||0),J=P.progress,se=r&&r.progress()),Ne&&[Ne,_e,Y,Be].forEach(function(ht){return ht.style.display=ue?"none":"block"}),ue&&(Jn=P,P.update(ue)),d&&(!b||!P.isActive)&&(ue?qI(d,ke,Ye):d_(d,ke,or(d),R)),ue||P.update(ue),Jn=Ce,P.isReverted=ue)},P.refresh=function(me,ye,ue,Ce){if(!((Jn||!P.enabled)&&!ye)){if(d&&me&&ar){Rn(n,"scrollEnd",kM);return}!mi&&re&&re(P),Jn=P,te.tween&&!ue&&(te.tween.kill(),te.tween=0),q&&q.pause(),_&&r&&(r.revert({kill:!1}).invalidate(),r.getChildren?r.getChildren(!0,!0,!1).forEach(function(K){return K.vars.immediateRender&&K.render(0,!0,!0)}):r.vars.immediateRender&&r.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var ht=ge(),it=Te(),Gt=x?x.duration():es(L,A),dn=Re<=.01||!Re,Ht=0,Dt=Ce||0,Tt=Zo(ue)?ue.end:i.end,xn=i.endTrigger||h,Lt=Zo(ue)?ue.start:i.start||(i.start===0||!h?0:d?"0 0":"0 100%"),Un=P.pinnedContainer=i.pinnedContainer&&fi(i.pinnedContainer,P),Ei=h&&Math.max(0,ft.indexOf(P))||0,Qt=Ei,pn,vn,Ci,Ma,yn,en,$i,ec,fh,Ds,C,H,ie;for(V&&Zo(ue)&&(H=He.getProperty(Y,A.p),ie=He.getProperty(Be,A.p));Qt-- >0;)en=ft[Qt],en.end||en.refresh(0,1)||(Jn=P),$i=en.pin,$i&&($i===h||$i===d||$i===Un)&&!en.isReverted&&(Ds||(Ds=[]),Ds.unshift(en),en.revert(!0,!0)),en!==ft[Qt]&&(Ei--,Qt--);for(ei(Lt)&&(Lt=Lt(P)),Lt=pM(Lt,"start",P),Ae=bM(Lt,h,ht,A,ne(),Ne,Y,P,it,N,G,Gt,x,P._startClamp&&"_startClamp")||(d?-.001:0),ei(Tt)&&(Tt=Tt(P)),Wi(Tt)&&!Tt.indexOf("+=")&&(~Tt.indexOf(" ")?Tt=(Wi(Lt)?Lt.split(" ")[0]:"")+Tt:(Ht=pp(Tt.substr(2),ht),Tt=Wi(Lt)?Lt:(x?He.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,Ae):Ae)+Ht,xn=h)),Tt=pM(Tt,"end",P),we=Math.max(Ae,bM(Tt||(xn?"100% 0":Gt),xn,ht,A,ne()+Ht,_e,Be,P,it,N,G,Gt,x,P._endClamp&&"_endClamp"))||-.001,Ht=0,Qt=Ei;Qt--;)en=ft[Qt]||{},$i=en.pin,$i&&en.start-en._pinPush<=Ae&&!x&&en.end>0&&(pn=en.end-(P._startClamp?Math.max(0,en.start):en.start),($i===h&&en.start-en._pinPush<Ae||$i===Un)&&isNaN(Lt)&&(Ht+=pn*(1-en.progress)),$i===d&&(Dt+=pn));if(Ae+=Ht,we+=Ht,P._startClamp&&(P._startClamp+=Ht),P._endClamp&&!mi&&(P._endClamp=we||-.001,we=Math.min(we,es(L,A))),Re=we-Ae||(Ae-=.01)&&.001,dn&&(J=He.utils.clamp(0,1,He.utils.normalize(Ae,we,U))),P._pinPush=Dt,Ne&&Ht&&(pn={},pn[A.a]="+="+Ht,Un&&(pn[A.p]="-="+ne()),He.set([Ne,_e],pn)),d&&!(x_&&P.end>=es(L,A)))pn=or(d),Ma=A===gn,Ci=ne(),ct=parseFloat(Ve(A.a))+Dt,!Gt&&we>1&&(C=(F?Pt.scrollingElement||Xi:L).style,C={style:C,value:C["overflow"+A.a.toUpperCase()]},F&&or(Ct)["overflow"+A.a.toUpperCase()]!=="scroll"&&(C.style["overflow"+A.a.toUpperCase()]="scroll")),d_(d,ke,pn),z=hp(d),vn=bs(d,!0),ec=G&&Ss(L,Ma?$n:gn)(),p?(R=[p+A.os2,Re+Dt+Tn],R.t=ke,Qt=p===_n?yp(d,A)+Re+Dt:0,Qt&&(R.push(A.d,Qt+Tn),ke.style.flexBasis!=="auto"&&(ke.style.flexBasis=Qt+Tn)),El(R),Un&&ft.forEach(function(K){K.pin===Un&&K.vars.pinSpacing!==!1&&(K._subPinOffset=!0)}),G&&ne(U)):(Qt=yp(d,A),Qt&&ke.style.flexBasis!=="auto"&&(ke.style.flexBasis=Qt+Tn)),G&&(yn={top:vn.top+(Ma?Ci-Ae:ec)+Tn,left:vn.left+(Ma?ec:Ci-Ae)+Tn,boxSizing:"border-box",position:"fixed"},yn[$o]=yn["max"+Cl]=Math.ceil(vn.width)+Tn,yn[Jo]=yn["max"+E_]=Math.ceil(vn.height)+Tn,yn[sr]=yn[sr+Ru]=yn[sr+Eu]=yn[sr+Pu]=yn[sr+Cu]="0",yn[_n]=pn[_n],yn[_n+Ru]=pn[_n+Ru],yn[_n+Eu]=pn[_n+Eu],yn[_n+Pu]=pn[_n+Pu],yn[_n+Cu]=pn[_n+Cu],Je=jI(Ye,yn,b),mi&&ne(0)),r?(fh=r._initted,c_(1),r.render(r.duration(),!0,!0),We=Ve(A.a)-ct+Re+Dt,O=Math.abs(Re-We)>1,G&&O&&Je.splice(Je.length-2,2),r.render(0,!0,!0),fh||r.invalidate(!0),r.parent||r.totalTime(r.totalTime()),c_(0)):We=Re,C&&(C.value?C.style["overflow"+A.a.toUpperCase()]=C.value:C.style.removeProperty("overflow-"+A.a));else if(h&&ne()&&!x)for(vn=h.parentNode;vn&&vn!==Ct;)vn._pinOffset&&(Ae-=vn._pinOffset,we-=vn._pinOffset),vn=vn.parentNode;Ds&&Ds.forEach(function(K){return K.revert(!1,!0)}),P.start=Ae,P.end=we,he=Le=mi?U:ne(),!x&&!mi&&!lo&&(he<U&&ne(U),P.scroll.rec=0),P.revert(!1,!0),ae=Qn(),Pe&&(Z=-1,Pe.restart(!0)),Jn=0,r&&I&&(r._initted||se)&&r.progress()!==se&&r.progress(se||0,!0).render(r.time(),!0,!0),(dn||J!==P.progress||x||_||r&&!r._initted)&&(r&&!I&&(r._initted||J||r.vars.immediateRender!==!1)&&r.totalProgress(x&&Ae<-.001&&!J?He.utils.normalize(Ae,we,0):J,!0),P.progress=dn||(he-Ae)/Re===J?0:J),d&&p&&(ke._pinOffset=Math.round(P.progress*We)),q&&q.invalidate(),isNaN(H)||(H-=He.getProperty(Y,A.p),ie-=He.getProperty(Be,A.p),fp(Y,A,H),fp(Ne,A,H-(Ce||0)),fp(Be,A,ie),fp(_e,A,ie-(Ce||0))),dn&&!mi&&P.update(),u&&!mi&&!$e&&($e=!0,u(P),$e=!1)}},P.getVelocity=function(){return(ne()-Le)/(Qn()-Su)*1e3||0},P.endAnimation=function(){yu(P.callbackAnimation),r&&(q?q.progress(1):r.paused()?I||yu(r,P.direction<0,1):yu(r,r.reversed()))},P.labelToScroll=function(me){return r&&r.labels&&(Ae||P.refresh()||Ae)+r.labels[me]/r.duration()*Re||0},P.getTrailing=function(me){var ye=ft.indexOf(P),ue=P.direction>0?ft.slice(0,ye).reverse():ft.slice(ye+1);return(Wi(me)?ue.filter(function(Ce){return Ce.vars.preventOverlaps===me}):ue).filter(function(Ce){return P.direction>0?Ce.end<=Ae:Ce.start>=we})},P.update=function(me,ye,ue){if(!(x&&!ue&&!me)){var Ce=mi===!0?U:P.scroll(),ht=me?0:(Ce-Ae)/Re,it=ht<0?0:ht>1?1:ht||0,Gt=P.progress,dn,Ht,Dt,Tt,xn,Lt,Un,Ei;if(ye&&(Le=he,he=x?ne():Ce,S&&(fe=oe,oe=r&&!I?r.totalProgress():it)),m&&d&&!Jn&&!sp&&ar&&(!it&&Ae<Ce+(Ce-Le)/(Qn()-Su)*m?it=1e-4:it===1&&we>Ce+(Ce-Le)/(Qn()-Su)*m&&(it=.9999)),it!==Gt&&P.enabled){if(dn=P.isActive=!!it&&it<1,Ht=!!Gt&&Gt<1,Lt=dn!==Ht,xn=Lt||!!it!=!!Gt,P.direction=it>Gt?1:-1,P.progress=it,xn&&!Jn&&(Dt=it&&!Gt?0:it===1?1:Gt===1?2:3,I&&(Tt=!Lt&&B[Dt+1]!=="none"&&B[Dt+1]||B[Dt],Ei=r&&(Tt==="complete"||Tt==="reset"||Tt in r))),E&&(Lt||Ei)&&(Ei||f||!r)&&(ei(E)?E(P):P.getTrailing(E).forEach(function(Ci){return Ci.endAnimation()})),I||(q&&!Jn&&!sp?(q._dp._time-q._start!==q._time&&q.render(q._dp._time-q._start),q.resetTo?q.resetTo("totalProgress",it,r._tTime/r._tDur):(q.vars.totalProgress=it,q.invalidate().restart())):r&&r.totalProgress(it,!!(Jn&&(ae||me)))),d){if(me&&p&&(ke.style[p+A.os2]=Se),!G)pe(bu(ct+We*it));else if(xn){if(Un=!me&&it>Gt&&we+1>Ce&&Ce+1>=es(L,A),b)if(!me&&(dn||Un)){var Qt=bs(d,!0),pn=Ce-Ae;wM(d,Ct,Qt.top+(A===gn?pn:0)+Tn,Qt.left+(A===gn?0:pn)+Tn)}else wM(d,ke);El(dn||Un?Je:z),O&&it<1&&dn||pe(ct+(it===1&&!Un?We:0))}}S&&!te.tween&&!Jn&&!sp&&Pe.restart(!0),a&&(Lt||y&&it&&(it<1||!u_))&&Du(a.targets).forEach(function(Ci){return Ci.classList[dn||y?"add":"remove"](a.className)}),o&&!I&&!me&&o(P),xn&&!Jn?(I&&(Ei&&(Tt==="complete"?r.pause().totalProgress(1):Tt==="reset"?r.restart(!0).pause():Tt==="restart"?r.restart(!0):r[Tt]()),o&&o(P)),(Lt||!u_)&&(c&&Lt&&Sl(P,c),W[Dt]&&Sl(P,W[Dt]),y&&(it===1?P.kill(!1,1):W[Dt]=0),Lt||(Dt=it===1?1:3,W[Dt]&&Sl(P,W[Dt]))),M&&!dn&&Math.abs(P.getVelocity())>(wu(M)?M:2500)&&(yu(P.callbackAnimation),q?q.progress(1):yu(r,Tt==="reverse"?1:!it,1))):I&&o&&!Jn&&o(P)}if($){var vn=x?Ce/x.duration()*(x._caScrollDist||0):Ce;T(vn+(Y._isFlipped?1:0)),$(vn)}xe&&xe(-Ce/x.duration()*(x._caScrollDist||0))}},P.enable=function(me,ye){P.enabled||(P.enabled=!0,Rn(L,"resize",Tu),F||Rn(L,"scroll",bl),re&&Rn(n,"refreshInit",re),me!==!1&&(P.progress=J=0,he=Le=Z=ne()),ye!==!1&&P.refresh())},P.getTween=function(me){return me&&te?te.tween:q},P.setPositions=function(me,ye,ue,Ce){if(x){var ht=x.scrollTrigger,it=x.duration(),Gt=ht.end-ht.start;me=ht.start+Gt*me/it,ye=ht.start+Gt*ye/it}P.refresh(!1,!1,{start:mM(me,ue&&!!P._startClamp),end:mM(ye,ue&&!!P._endClamp)},Ce),P.update()},P.adjustPinSpacing=function(me){if(R&&me){var ye=R.indexOf(A.d)+1;R[ye]=parseFloat(R[ye])+me+Tn,R[1]=parseFloat(R[1])+me+Tn,El(R)}},P.disable=function(me,ye){if(me!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,ye||q&&q.pause(),U=0,le&&(le.uncache=1),re&&Cn(n,"refreshInit",re),Pe&&(Pe.pause(),te.tween&&te.tween.kill()&&(te.tween=0)),!F)){for(var ue=ft.length;ue--;)if(ft[ue].scroller===L&&ft[ue]!==P)return;Cn(L,"resize",Tu),F||Cn(L,"scroll",bl)}},P.kill=function(me,ye){P.disable(me,ye),q&&!ye&&q.kill(),l&&delete v_[l];var ue=ft.indexOf(P);ue>=0&&ft.splice(ue,1),ue===pi&&gp>0&&pi--,ue=0,ft.forEach(function(Ce){return Ce.scroller===P.scroller&&(ue=1)}),ue||mi||lo||(P.scroll.rec=0),r&&(r.scrollTrigger=null,me&&r.revert({kill:!1}),ye||r.kill()),Ne&&[Ne,_e,Y,Be].forEach(function(Ce){return Ce.parentNode&&Ce.parentNode.removeChild(Ce)}),Iu===P&&(Iu=0),d&&(le&&(le.uncache=1),ue=0,ft.forEach(function(Ce){return Ce.pin===d&&ue++}),ue||(le.spacer=0)),i.onKill&&i.onKill(P)},ft.push(P),P.enable(!1,!1),Me&&Me(P),r&&r.add&&!Re){var ce=P.update;P.update=function(){P.update=ce,ut.cache++,Ae||we||P.refresh()},He.delayedCall(.01,P.update),Re=.01,Ae=we=0}else P.refresh();d&&XI()},n.register=function(i){return wl||(He=i||NM(),LM()&&window.document&&n.enable(),wl=Mu),wl},n.defaults=function(i){if(i)for(var r in i)cp[r]=i[r];return cp},n.disable=function(i,r){Mu=0,ft.forEach(function(o){return o[r?"kill":"disable"](i)}),Cn(dt,"wheel",bl),Cn(Pt,"scroll",bl),clearInterval(rp),Cn(Pt,"touchcancel",Qr),Cn(Ct,"touchstart",Qr),ap(Cn,Pt,"pointerdown,touchstart,mousedown",gM),ap(Cn,Pt,"pointerup,touchend,mouseup",_M),vp.kill(),op(Cn);for(var s=0;s<ut.length;s+=3)lp(Cn,ut[s],ut[s+1]),lp(Cn,ut[s],ut[s+2])},n.enable=function(){if(dt=window,Pt=document,Xi=Pt.documentElement,Ct=Pt.body,He){if(Du=He.utils.toArray,Au=He.utils.clamp,__=He.core.context||Qr,c_=He.core.suppressOverwrites||Qr,b_=dt.history.scrollRestoration||"auto",y_=dt.pageYOffset||0,He.core.globals("ScrollTrigger",n),Ct){Mu=1,Al=document.createElement("div"),Al.style.height="100vh",Al.style.position="absolute",WM(),BI(),ln.register(He),n.isTouch=ln.isTouch,ao=ln.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),g_=ln.isTouch===1,Rn(dt,"wheel",bl),M_=[dt,Pt,Xi,Ct],He.matchMedia?(n.matchMedia=function(u){var f=He.matchMedia(),h;for(h in u)f.add(h,u[h]);return f},He.addEventListener("matchMediaInit",function(){GM(),R_()}),He.addEventListener("matchMediaRevert",function(){return VM()}),He.addEventListener("matchMedia",function(){Ko(0,1),na("matchMedia")}),He.matchMedia().add("(orientation: portrait)",function(){return f_(),f_})):console.warn("Requires GSAP 3.11.0 or later"),f_(),Rn(Pt,"scroll",bl);var i=Ct.hasAttribute("style"),r=Ct.style,s=r.borderTopStyle,o=He.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),r.borderTopStyle="solid",a=bs(Ct),gn.m=Math.round(a.top+gn.sc())||0,$n.m=Math.round(a.left+$n.sc())||0,s?r.borderTopStyle=s:r.removeProperty("border-top-style"),i||(Ct.setAttribute("style",""),Ct.removeAttribute("style")),rp=setInterval(yM,250),He.delayedCall(.5,function(){return sp=0}),Rn(Pt,"touchcancel",Qr),Rn(Ct,"touchstart",Qr),ap(Rn,Pt,"pointerdown,touchstart,mousedown",gM),ap(Rn,Pt,"pointerup,touchend,mouseup",_M),m_=He.utils.checkPrefix("transform"),_p.push(m_),wl=Qn(),vp=He.delayedCall(.2,Ko).pause(),Tl=[Pt,"visibilitychange",function(){var u=dt.innerWidth,f=dt.innerHeight;Pt.hidden?(fM=u,dM=f):(fM!==u||dM!==f)&&Tu()},Pt,"DOMContentLoaded",Ko,dt,"load",Ko,dt,"resize",Tu],op(Rn),ft.forEach(function(u){return u.enable(0,1)}),l=0;l<ut.length;l+=3)lp(Cn,ut[l],ut[l+1]),lp(Cn,ut[l],ut[l+2])}else if(Pt){var c=function u(){n.enable(),Pt.removeEventListener("DOMContentLoaded",u)};Pt.addEventListener("DOMContentLoaded",c)}}},n.config=function(i){"limitCallbacks"in i&&(u_=!!i.limitCallbacks);var r=i.syncInterval;r&&clearInterval(rp)||(rp=r)&&setInterval(yM,r),"ignoreMobileResize"in i&&(g_=n.isTouch===1&&i.ignoreMobileResize),"autoRefreshEvents"in i&&(op(Cn)||op(Rn,i.autoRefreshEvents||"none"),PM=(i.autoRefreshEvents+"").indexOf("resize")===-1)},n.scrollerProxy=function(i,r){var s=fi(i),o=ut.indexOf(s),a=ea(s);~o&&ut.splice(o,a?6:2),r&&(a?Ar.unshift(dt,r,Ct,r,Xi,r):Ar.unshift(s,r))},n.clearMatchMedia=function(i){ft.forEach(function(r){return r._ctx&&r._ctx.query===i&&r._ctx.kill(!0,!0)})},n.isInViewport=function(i,r,s){var o=(Wi(i)?fi(i):i).getBoundingClientRect(),a=o[s?$o:Jo]*r||0;return s?o.right-a>0&&o.left+a<dt.innerWidth:o.bottom-a>0&&o.top+a<dt.innerHeight},n.positionInViewport=function(i,r,s){Wi(i)&&(i=fi(i));var o=i.getBoundingClientRect(),a=o[s?$o:Jo],l=r==null?a/2:r in Sp?Sp[r]*a:~r.indexOf("%")?parseFloat(r)*a/100:parseFloat(r)||0;return s?(o.left+l)/dt.innerWidth:(o.top+l)/dt.innerHeight},n.killAll=function(i){if(ft.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),i!==!0){var r=ta.killAll||[];ta={},r.forEach(function(s){return s()})}},n})();pt.version="3.15.1";pt.saveStyles=function(n){return n?Du(n).forEach(function(e){if(e&&e.style){var t=Hi.indexOf(e);t>=0&&Hi.splice(t,5),Hi.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),He.core.getCache(e),__())}}):Hi};pt.revert=function(n,e){return R_(!n,e)};pt.create=function(n,e){return new pt(n,e)};pt.refresh=function(n){return n?Tu(!0):(wl||pt.register())&&Ko(!0)};pt.update=function(n){return++ut.cache&&ws(n===!0?2:0)};pt.clearScrollMemory=HM;pt.maxScroll=function(n,e){return es(n,e?$n:gn)};pt.getScrollFunc=function(n,e){return Ss(fi(n),e?$n:gn)};pt.getById=function(n){return v_[n]};pt.getAll=function(){return ft.filter(function(n){return n.vars.id!=="ScrollSmoother"})};pt.isScrolling=function(){return!!ar};pt.snapDirectional=C_;pt.addEventListener=function(n,e){var t=ta[n]||(ta[n]=[]);~t.indexOf(e)||t.push(e)};pt.removeEventListener=function(n,e){var t=ta[n],i=t&&t.indexOf(e);i>=0&&t.splice(i,1)};pt.batch=function(n,e){var t=[],i={},r=e.interval||.016,s=e.batchMax||1e9,o=function(c,u){var f=[],h=[],d=He.delayedCall(r,function(){u(f,h),f=[],h=[]}).pause();return function(p){f.length||d.restart(!0),f.push(p.trigger),h.push(p),s<=f.length&&d.progress(1)}},a;for(a in e)i[a]=a.substr(0,2)==="on"&&ei(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return ei(s)&&(s=s(),Rn(pt,"refresh",function(){return s=e.batchMax()})),Du(n).forEach(function(l){var c={};for(a in i)c[a]=i[a];c.trigger=l,t.push(pt.create(c))}),t};var AM=function(e,t,i,r){return t>r?e(r):t<0&&e(0),i>r?(r-t)/(i-t):i<0?t/(t-i):1},p_=function n(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(ln.isTouch?" pinch-zoom":""):"none",e===Xi&&n(Ct,t)},dp={auto:1,scroll:1},KI=function(e){var t=e.event,i=e.target,r=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||He.core.getCache(s),a=Qn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Ct&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(dp[(l=or(s)).overflowY]||dp[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==i&&!ea(s)&&(dp[(l=or(s)).overflowY]||dp[l.overflowX]),o._isScrollT=a}(o._isScroll||r==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},qM=function(e,t,i,r){return ln.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r=r&&KI,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return i&&Rn(Pt,ln.eventTypes[0],CM,!1,!0)},onDisable:function(){return Cn(Pt,ln.eventTypes[0],CM,!0)}})},$I=/(input|label|select|textarea)/i,EM,CM=function(e){var t=$I.test(e.target.tagName);(t||EM)&&(e._gsapAllow=!0,EM=t)},JI=function(e){Zo(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,i=t.normalizeScrollX,r=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,c=fi(e.target)||Xi,u=He.core.globals().ScrollSmoother,f=u&&u.get(),h=ao&&(e.content&&fi(e.content)||f&&e.content!==!1&&!f.smooth()&&f.content()),d=Ss(c,gn),p=Ss(c,$n),_=1,m=(ln.isTouch&&dt.visualViewport?dt.visualViewport.scale*dt.visualViewport.width:dt.outerWidth)/dt.innerWidth,g=0,v=ei(r)?function(){return r(a)}:function(){return r||2.8},y,S,b=qM(c,e.type,!0,s),w=function(){return S=!1},x=Qr,M=Qr,E=function(){l=es(c,gn),M=Au(ao?1:0,l),i&&(x=Au(0,es(c,$n))),y=Qo},A=function(){h._gsap.y=bu(parseFloat(h._gsap.y)+d.offset)+"px",h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(h._gsap.y)+", 0, 1)",d.offset=d.cacheID=0},I=function(){if(S){requestAnimationFrame(w);var V=bu(a.deltaY/2),N=M(d.v-V);if(h&&N!==d.v+d.offset){d.offset=N-d.v;var P=bu((parseFloat(h&&h._gsap.y)||0)-d.offset);h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+P+", 0, 1)",h._gsap.y=P+"px",d.cacheID=ut.cache,ws()}return!0}d.offset&&A(),S=!0},L,D,F,G,W=function(){E(),L.isActive()&&L.vars.scrollY>l&&(d()>l?L.progress(1)&&d(l):L.resetTo("scrollY",l))};return h&&He.set(h,{y:"+=0"}),e.ignoreCheck=function(B){return ao&&B.type==="touchmove"&&I(B)||_>1.05&&B.type!=="touchstart"||a.isGesturing||B.touches&&B.touches.length>1},e.onPress=function(){S=!1;var B=_;_=bu((dt.visualViewport&&dt.visualViewport.scale||1)/m),L.pause(),B!==_&&p_(c,_>1.01?!0:i?!1:"x"),D=p(),F=d(),E(),y=Qo},e.onRelease=e.onGestureStart=function(B,V){if(d.offset&&A(),!V)G.restart(!0);else{ut.cache++;var N=v(),P,re;i&&(P=p(),re=P+N*.05*-B.velocityX/.227,N*=AM(p,P,re,es(c,$n)),L.vars.scrollX=x(re)),P=d(),re=P+N*.05*-B.velocityY/.227,N*=AM(d,P,re,es(c,gn)),L.vars.scrollY=M(re),L.invalidate().duration(N).play(.01),(ao&&L.vars.scrollY>=l||P>=l-1)&&He.to({},{onUpdate:W,duration:N})}o&&o(B)},e.onWheel=function(){L._ts&&L.pause(),Qn()-g>1e3&&(y=0,g=Qn())},e.onChange=function(B,V,N,P,re){if(Qo!==y&&E(),V&&i&&p(x(P[2]===V?D+(B.startX-B.x):p()+V-P[1])),N){d.offset&&A();var ge=re[2]===N,Te=ge?F+B.startY-B.y:d()+N-re[1],Z=M(Te);ge&&Te!==Z&&(F+=Z-Te),d(Z)}(N||V)&&ws()},e.onEnable=function(){p_(c,i?!1:"x"),pt.addEventListener("refresh",W),Rn(dt,"resize",W),d.smooth&&(d.target.style.scrollBehavior="auto",d.smooth=p.smooth=!1),b.enable()},e.onDisable=function(){p_(c,!0),Cn(dt,"resize",W),pt.removeEventListener("refresh",W),b.kill()},e.lockAxis=e.lockAxis!==!1,a=new ln(e),a.iOS=ao,ao&&!d()&&d(1),ao&&He.ticker.add(Qr),G=a._dc,L=He.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:i?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:XM(d,d(),function(){return L.pause()})},onUpdate:ws,onComplete:G.vars.onComplete}),a};pt.sort=function(n){if(ei(n))return ft.sort(n);var e=dt.pageYOffset||0;return pt.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+dt.innerHeight}),ft.sort(n||function(t,i){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((i.vars.containerAnimation?1e6:i._sortY)+(i.vars.refreshPriority||0)*-1e6)})};pt.observe=function(n){return new ln(n)};pt.normalizeScroll=function(n){if(typeof n>"u")return di;if(n===!0&&di)return di.enable();if(n===!1){di&&di.kill(),di=n;return}var e=n instanceof ln?n:JI(n);return di&&di.target===e.target&&di.kill(),ea(e.target)&&(di=e),e};pt.core={_getVelocityProp:ip,_inputObserver:qM,_scrollers:ut,_proxies:Ar,bridge:{ss:function(){ar||na("scrollStart"),ar=Qn()},ref:function(){return Jn}}};NM()&&He.registerPlugin(pt);var bp=class{constructor(e){this.stop=()=>{for(let i of this.animations)i.stop()};let t=new Set;for(let i of e)i&&t.add(i.grouped||i);this.animations=[...t]}get finished(){return Promise.all(this.animations.map(e=>e.finished))}getAll(e){return this.animations[0][e]}attachTimeline(e){let t=this.animations.map(i=>i.attachTimeline(e));return()=>{t.forEach((i,r)=>{i&&i(),this.animations[r].stop()})}}get time(){return this.getAll("time")}set time(e){for(let t of this.animations)t.time=e}get speed(){return this.getAll("speed")}set speed(e){for(let t of this.animations)t.speed=e}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return YM(this.animations,"duration")}get iterationDuration(){return YM(this.animations,"iterationDuration")}play(){for(let e of this.animations)e.play()}pause(){for(let e of this.animations)e.pause()}cancel(){for(let e of this.animations)e.cancel()}complete(){for(let e of this.animations)e.complete()}};function YM(n,e){let t=0;for(let i=0;i<n.length;i++){let r=n[i][e];r!==null&&r>t&&(t=r)}return t}var Rl=class extends bp{then(e,t){return this.finished.finally(e).then(()=>{})}};function P_(n,e){n.indexOf(e)===-1&&n.push(e)}function Ts(n,e){let t=n.indexOf(e);t>-1&&n.splice(t,1)}var qi=(n,e,t)=>t>e?e:t<n?n:t;var On={};var Nu=n=>/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(n);var ia=n=>typeof n=="object"&&n!==null;var Ou=n=>/^0[^.\s]+$/u.test(n);function I_(n){let e;return()=>(e===void 0&&(e=n()),e)}var As=n=>n;var Fu=(...n)=>n.reduce((e,t)=>i=>t(e(i)));var ra=(n,e,t)=>{let i=e-n;return i?(t-n)/i:1};var Pl=class{constructor(){this.subscriptions=[]}add(e){return P_(this.subscriptions,e),()=>this.remove(e)}remove(e){Ts(this.subscriptions,e)}notify(e,t,i){let r=this.subscriptions.length;if(r)if(r===1)this.subscriptions[0](e,t,i);else for(let s=0;s<r;s++){let o=this.subscriptions[s];o&&o(e,t,i)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}};var fn=n=>n*1e3,Yi=n=>n/1e3;var Uu=(n,e)=>e?n*(1e3/e):0;var jM=(n,e,t)=>{let i=e-n;return((t-n)%i+i)%i+n};var D_=(n,e,t)=>n*(3*(1-n)*((1-n)*e+n*t)+n*n);function co(n,e,t,i){return n===e&&t===i?As:r=>{let s=0,o=1,a=r;for(let l=0;;l++){a>=s&&a<=o||(a=(s+o)/2);let c=D_(a,n,t)-r;if(c*c<1e-28||l===40)break;c>0?o=a:s=a,a-=c*1e-7/(D_(a+1e-7,n,t)-r-c)}return D_(a,e,i)}}var wp=n=>e=>e<=.5?n(2*e)/2:(2-n(2*(1-e)))/2;var sa=n=>e=>1-n(1-e);var L_=co(.33,1.53,.69,.99),Bu=sa(L_),ZM=wp(Bu);var KM=n=>n>=1?1:(n*=2)<1?.5*Bu(n):.5*(2-Math.pow(2,-10*(n-1)));var Tp=n=>1-Math.sin(Math.acos(n)),$M=sa(Tp),JM=wp(Tp);var N_=co(.42,0,1,1),O_=co(0,0,.58,1),Il=co(.42,0,.58,1);var Es=n=>Array.isArray(n)&&typeof n[0]!="number";function zu(n,e){return Es(n)?n[jM(0,n.length,e)]:n}var oa=n=>Array.isArray(n)&&typeof n[0]=="number";var QI={linear:As,easeIn:N_,easeInOut:Il,easeOut:O_,circIn:Tp,circInOut:JM,circOut:$M,backIn:Bu,backInOut:ZM,backOut:L_,anticipate:KM},eD=n=>typeof n=="string",Cs=n=>{if(oa(n)){typeof process<"u";let[e,t,i,r]=n;return co(e,t,i,r)}else if(eD(n))return typeof process<"u",QI[n];return n};var Fn={delta:0,timestamp:0,isProcessing:!1};var Ap;function tD(){Ap=void 0}var bt={now:()=>(Ap===void 0&&bt.set(Fn.isProcessing||On.useManualTiming?Fn.timestamp:performance.now()),Ap),set:n=>{Ap=n,queueMicrotask(tD)}};var nD=5;function iD(n,e,t){let i=Math.max(e-nD,0);return Uu(t-n(i),e-i)}function QM(n,e,t=0){return e<=0?t:n.velocity?n.velocity(e):iD(i=>n.next(i).value,e,n.next(e).value)}var aa=n=>n.startsWith("--");function la(n,e,t){aa(e)?n.style.setProperty(e,t):n.style[e]=t}var eb=(n,e,t)=>n.animate(e,t),tb=(n,e,t)=>new Animation(new KeyframeEffect(n,e,t));function Dl(n,{repeat:e,repeatType:t="loop"},i,r=1){let s,o,a=0;for(let u=0;u<n.length;u++){let f=n[u];f!==null&&(a++||(s=f),o=f)}let c=r<0||e&&t!=="loop"&&e%2===1?0:a-1;return!c||i===void 0?c?o:s:i}var ca=(n,e,t=10)=>{let i="",r=Math.max(Math.round(e/t),2);for(let s=0;s<r;s++)i+=Math.round(n(s/(r-1))*1e4)/1e4+", ";return`linear(${i.substring(0,i.length-2)})`};function Ll(n,e=50,t=2e4,i){let r=0,s=n.next(r);for(i?.push(s.value);!s.done&&r<t;)r+=e,s=n.next(r),i?.push(s.value);return r>=t?1/0:r}function ua(n,e=100,t){let{keyframes:i,velocity:r}=n,s=i&&i[i.length-1]-i[0],o=t({...n,velocity:r&&s?r*e/s:r,keyframes:[0,e]}),a=Math.min(Ll(o),2e4);return{type:"keyframes",ease:l=>o.next(a*l).value/e,duration:Yi(a)}}var nb=100,ib=10,rD=1,sD=800,ob=.3,oD=.3,aD=.01,lD=2,cD=.005,uD=.5,hD=.01,fD=10,rb=.05,ab=n=>n<0?1/Math.max(1+n,rb):Math.max(1-n,rb);function lb(n,e){if(!(n>1))return 1;let t=Math.sqrt(n*n-1),i=n-t,r=n+t,s=2*t*Math.exp(-e)*(1+e);return cb(o=>r*Math.exp(-i*o)-i*Math.exp(-r*o)-s,o=>Math.exp(-r*o)-Math.exp(-i*o),e)/e}function z_(n,e){return n*Math.sqrt(1-e*e)}var dD=12;function cb(n,e,t){let i=t;for(let r=1;r<dD;r++)i=i-n(i)/e(i);return i}var U_=.001;function pD({duration:n=sD,bounce:e=ob}){let t,i,r=ab(e);n=qi(hD,fD,Yi(n)),r<1?(t=c=>{let u=c*r,f=u*n,h=z_(c,r),d=Math.exp(-f);return U_-u/h*d},i=c=>{let f=c*r*n,h=r*r*c*c*n,d=Math.exp(-f),p=z_(c*c,r);return(-t(c)+U_>0?-1:1)*-h*d/p}):(t=c=>{let u=Math.exp(-c*n),f=c*n+1;return-U_+u*f},i=c=>{let u=Math.exp(-c*n),f=-c*(n*n);return u*f});let s=5/n,o=cb(t,i,s),a=o*lb(r,o*n),l=a*a;return{stiffness:l,damping:r*2*Math.sqrt(l),duration:fn(n)}}var k_=(n,e)=>(e?n>=0:n>0)&&n<1/0;function B_(n,e){if(k_(n,e))return n}function ub(n){let e=B_(n.stiffness),t=B_(n.damping,!0),i=B_(n.mass),r={...n,stiffness:e??nb,damping:t??ib,mass:i??rD,isResolvedFromDuration:!1,isTimeDefined:(e??t??i)===void 0&&(n.duration!==void 0||n.bounce!==void 0)};if(r.isTimeDefined){if(n.visualDuration){let s=ab(n.bounce||0),o=2*Math.PI/(n.visualDuration*1.2)*lb(s,2*Math.PI/1.2);r.stiffness=o*o,r.damping=2*s*Math.sqrt(r.stiffness)}else Object.assign(r,pD(r)),r.isResolvedFromDuration=!0;(!k_(r.stiffness)||!k_(r.damping,!0))&&(r.stiffness=nb,r.damping=ib)}return r}function sb(n=oD,e=ob){let t=typeof n!="object"?{visualDuration:n,keyframes:[0,1],bounce:e}:n,i=t.keyframes[0],r=t.keyframes[t.keyframes.length-1],s={done:!1,value:i},{stiffness:o,damping:a,mass:l,duration:c,isResolvedFromDuration:u,isTimeDefined:f}=ub(t),h=x=>u?0:-Yi(x),d=a/(2*Math.sqrt(o*l)),p=Yi(Math.sqrt(o/l)),_=d*p,m={target:r,delta:r-i,velocity:h(t.velocity)||0,restSpeed:0,restDelta:0},g=()=>{let x=Math.abs(m.delta)<5;m.restSpeed=t.restSpeed||(x?aD:lD),m.restDelta=t.restDelta||(x?cD:uD)};g();let v,y,S;if(d<1){let x=z_(p,d),M={A:0,sinC:0,cosC:0,t:-1,env:0,sin:0,cos:0};S=()=>{M.A=(m.velocity+_*m.delta)/x,M.sinC=_*M.A+m.delta*x,M.cosC=_*m.delta-M.A*x};let E=A=>{A!==M.t&&(M.t=A,M.env=Math.exp(-_*A),M.sin=Math.sin(x*A),M.cos=Math.cos(x*A))};v=A=>(E(A),m.target-M.env*(M.A*M.sin+m.delta*M.cos)),y=A=>(E(A),M.env*(M.sinC*M.sin+M.cosC*M.cos))}else if(d===1){let x={C:0};S=()=>{x.C=m.velocity+p*m.delta},v=M=>m.target-Math.exp(-p*M)*(m.delta+x.C*M),y=M=>Math.exp(-p*M)*(p*x.C*M-m.velocity)}else{let x=p*Math.sqrt(d*d-1),M=_-x,E=_+x,A=x<1||f?1/0:300/x,I=(D,F)=>Math.exp(F>A?(_-D)*A-_*F:-D*F),L={S:0,F:0};S=()=>{let D=(m.velocity+_*m.delta)/x;L.S=(m.delta+D)/2,L.F=(m.delta-D)/2},v=D=>m.target-L.S*I(M,D)-L.F*I(E,D),y=D=>M*L.S*I(M,D)+E*L.F*I(E,D)}S();let b=u&&c||null,w={calculatedDuration:b,retarget:(x,M)=>{m.target=x[x.length-1],m.delta=m.target-x[0],m.velocity=h(M),t.restSpeed&&t.restDelta||g(),w.calculatedDuration=b,s.done=!1,S()},velocity:x=>fn(y(x)),next:x=>{let M=v(x);if(u)s.done=x>=c;else{let E=fn(y(x));s.done=Math.abs(E)<=m.restSpeed&&Math.abs(m.target-M)<=m.restDelta}return s.value=s.done?m.target:M,s},toString:()=>{let x=Math.min(Ll(w),2e4),M=ca(E=>w.next(x*E).value,x,30);return x+"ms "+M}};return w}var lr=Object.assign(sb,{applyToOptions:n=>{let e=ua(n,100,sb);return n.ease=e.ease,n.duration=fn(e.duration),n.type="keyframes",n}});function ha({keyframes:n,velocity:e=0,power:t=.8,timeConstant:i=325,bounceDamping:r=10,bounceStiffness:s=500,modifyTarget:o,min:a,max:l,restDelta:c=.5,restSpeed:u}){let f=n[0],h={done:!1,value:f},d=x=>x<a||x>l,p=x=>a===void 0?l:l===void 0||Math.abs(a-x)<Math.abs(l-x)?a:l,_=t*e,m=f+_,g=o?o(m):m;g!==m&&(_=g-f);let v=x=>-_*Math.exp(-x/i),y=x=>{let M=v(x);h.done=Math.abs(M)<=c,h.value=h.done?g:x?g+M:f},S,b,w=x=>{d(h.value)&&(S=x,b=lr({keyframes:[h.value,p(h.value)],velocity:-v(x)/i*1e3,damping:r,stiffness:s,restDelta:c,restSpeed:u}))};return w(0),{calculatedDuration:null,next:x=>{let M=!1;return!b&&S===void 0&&(M=!0,y(x),w(x)),S!==void 0&&x>=S?b.next(x-S):(!M&&y(x),h)}}}var Ep=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function hb(n){let e=new Set,t=new Set,i=!1,r=!1,s,o=new Set,a;function l(u){o.has(u)&&(t.add(u),n());try{(s=u)(a)}catch(f){queueMicrotask(()=>{throw f})}}let c={schedule:(u,f=!1,h=!1)=>{let d=h&&i,p=d?e:t;return f&&o.add(u),d&&u!==s&&p.delete(u),p.add(u),u},cancel:u=>{t.delete(u),o.delete(u)},process:u=>{if(a=u,i){r=!0;return}i=!0;let f=e;e=t,t=f,e.forEach(l),e.clear(),s=void 0,i=!1,r&&(r=!1,c.process(u))}};return c}var mD=40;function fb(n,e,t={delta:0,timestamp:0,isProcessing:!1}){let i=!1,r=!0,s=()=>i=!0,o={},a={};for(let y of Ep){let S=o[y]=hb(s);a[y]=(b,w=!1,x=!1)=>(i||g(),S.schedule(b,w,x))}let{setup:l,read:c,resolveKeyframes:u,preUpdate:f,update:h,preRender:d,render:p,postRender:_}=o,m=()=>{let y=On.useManualTiming,S=y?t.timestamp:performance.now();i=!1,y||(t.delta=r?1e3/60:Math.max(Math.min(S-t.timestamp,mD),1)),t.timestamp=S,t.isProcessing=!0,l.process(t),c.process(t),u.process(t),f.process(t),h.process(t),d.process(t),p.process(t),_.process(t),t.isProcessing=!1,i&&e&&(r=!1,n(m))},g=()=>{i=!0,r=!0,t.isProcessing||n(m)};return{schedule:a,cancel:y=>{for(let S=0;S<Ep.length;S++)o[Ep[S]].cancel(y)},state:t,steps:o}}var db=fb(typeof requestAnimationFrame<"u"?requestAnimationFrame:As,!0,Fn),Vt=db.schedule,ts=db.cancel;var pb=n=>{let e=({timestamp:t})=>n(t);return{start:(t=!0)=>Vt.update(e,t),stop:()=>ts(e),now:()=>Fn.isProcessing?Fn.timestamp:bt.now()}};var ns=n=>Math.round(n*1e5)/1e5;var gD=n=>e=>typeof e=="string"&&e.startsWith(n);var _D=gD("var(--"),Nl=n=>_D(n)?xD.test(n.split("/*")[0].trim()):!1,xD=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function Cp(n){return typeof n!="string"?!1:n.split("/*")[0].includes("var(--")}var V_=n=>typeof n=="number",Rp={test:V_,parse:parseFloat,transform:n=>n},Rs={test:V_,parse:parseFloat,transform:n=>qi(0,1,n)},ku={test:V_,parse:parseFloat,transform:n=>n,default:1};var Pp=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu;var mb=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu;var Ol=(n,e)=>t=>!!(typeof t=="string"&&mb.test(t)&&t.startsWith(n)||e&&t!=null&&Object.prototype.hasOwnProperty.call(t,e)),Ip=(n,e,t)=>i=>{if(typeof i!="string")return i;let[r,s,o,a]=i.match(Pp);return{[n]:parseFloat(r),[e]:parseFloat(s),[t]:parseFloat(o),alpha:a!==void 0?parseFloat(a):1}};var G_={test:n=>typeof n=="number",parse:parseFloat,transform:n=>Math.round(qi(0,255,n))},H_=({red:n,green:e,blue:t,alpha:i=1})=>"rgba("+G_.transform(n)+", "+G_.transform(e)+", "+G_.transform(t)+", "+ns(Rs.transform(i))+")",uo={test:Ol("rgb","red"),parse:Ip("red","green","blue"),transform:H_};var Dp=(n,e,t)=>{let i=n.substring(1+e*t,1+(e+1)*t);return t>1?i:i+i};function vD(n){let e=n.length>5?2:1,t=Dp(n,3,e);return{red:parseInt(Dp(n,0,e),16),green:parseInt(Dp(n,1,e),16),blue:parseInt(Dp(n,2,e),16),alpha:t?parseInt(t,16)/255:1}}var Vu={test:Ol("#"),parse:vD,transform:H_};var Gu=n=>({test:e=>typeof e=="string"&&e.endsWith(n)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${n}`}),Er=Gu("deg"),ho=Gu("%"),ze=Gu("px"),gb=Gu("vh"),_b=Gu("vw"),W_={...ho,parse:n=>ho.parse(n)/100,transform:n=>ho.transform(n*100)};var fo={test:Ol("hsl","hue"),parse:Ip("hue","saturation","lightness"),transform:({hue:n,saturation:e,lightness:t,alpha:i=1})=>"hsla("+Math.round(n)+", "+ho.transform(ns(e))+", "+ho.transform(ns(t))+", "+ns(Rs.transform(i))+")"};var Cr={test:n=>uo.test(n)||Vu.test(n)||fo.test(n),parse:n=>uo.test(n)?uo.parse(n):fo.test(n)?fo.parse(n):Vu.parse(n),transform:n=>typeof n=="string"?n:n.hasOwnProperty("red")?uo.transform(n):fo.transform(n),getAnimatableNone:n=>{let e=Cr.parse(n);return e.alpha=0,Cr.transform(e)}};var yD=/-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/,SD=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i;function MD(n){return isNaN(n)&&typeof n=="string"&&X_(n)}var vb="number",yb="color",bD="var",wD="var(",xb="${}",TD=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;function X_(n){let e=n.toString();return yD.test(e)||SD.test(e)}function Fl(n){let e=n.toString(),t=[],i={color:[],number:[],var:[]},r=[],s=0,a=e.replace(TD,l=>(Cr.test(l)?(i.color.push(s),r.push(yb),t.push(Cr.parse(l))):l.startsWith(wD)?(i.var.push(s),r.push(bD),t.push(l)):(i.number.push(s),r.push(vb),t.push(parseFloat(l))),++s,xb)).split(xb);return{values:t,split:a,indexes:i,types:r}}function AD(n){return Fl(n).values}function Lp({split:n,types:e}){let t=n.length;return i=>{let r="";for(let s=0;s<t;s++)if(r+=n[s],i[s]!==void 0){let o=e[s];o===vb?r+=ns(i[s]):o===yb?r+=Cr.transform(i[s]):r+=i[s]}return r}}function ED(n){return Lp(Fl(n))}var CD=(n,e)=>typeof n=="number"?e?.trim().endsWith("/")?n:0:Cr.test(n)?Cr.getAnimatableNone(n):n;function RD(n){let e=Fl(n);return Lp(e)(e.values.map((i,r)=>CD(i,e.split[r])))}var ji={test:MD,parse:AD,createTransformer:ED,getAnimatableNone:RD};function q_(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*(2/3-t)*6:n}function Sb({hue:n,saturation:e,lightness:t,alpha:i}){n/=360,e/=100,t/=100;let r=0,s=0,o=0;if(!e)r=s=o=t;else{let a=t<.5?t*(1+e):t+e-t*e,l=2*t-a;r=q_(l,a,n+1/3),s=q_(l,a,n),o=q_(l,a,n-1/3)}return{red:Math.round(r*255),green:Math.round(s*255),blue:Math.round(o*255),alpha:i}}function Ul(n,e){return t=>t>0?e:n}var Rr=(n,e,t)=>n+(e-n)*t,Y_=(n,e)=>t=>Rr(n,e,t);var j_=(n,e,t)=>{let i=n*n,r=t*(e*e-i)+i;return r<0?0:Math.sqrt(r)},PD=[Vu,uo,fo],ID=n=>PD.find(e=>e.test(n));function Mb(n){let e=ID(n);if(!e)return!1;let t=e.parse(n);return e===fo&&(t=Sb(t)),t}var Z_=(n,e)=>{let t=Mb(n),i=Mb(e);if(!t||!i)return Ul(n,e);let r={...t};return s=>(r.red=j_(t.red,i.red,s),r.green=j_(t.green,i.green,s),r.blue=j_(t.blue,i.blue,s),r.alpha=Rr(t.alpha,i.alpha,s),uo.transform(r))};var Np=new Set(["none","hidden"]);function bb(n,e){return Np.has(n)?t=>t<=0?n:e:t=>t>=1?e:n}function Op(n){return typeof n=="number"?Y_:typeof n=="string"?Nl(n)?Ul:Cr.test(n)?Z_:ND:Array.isArray(n)?wb:typeof n=="object"?Cr.test(n)?Z_:DD:Ul}function wb(n,e){let t=[...n],i=t.length,r=n.map((s,o)=>Op(s)(s,e[o]));return s=>{for(let o=0;o<i;o++)t[o]=r[o](s);return t}}function DD(n,e){let t={...n,...e},i={};for(let r in t)n[r]!==void 0&&e[r]!==void 0&&(i[r]=Op(n[r])(n[r],e[r]));return r=>{for(let s in i)t[s]=i[s](r);return t}}function LD(n,e){let t=[],i={color:0,var:0,number:0};for(let r=0;r<e.values.length;r++){let s=e.types[r],o=n.indexes[s][i[s]],a=n.values[o]??0;t[r]=a,i[s]++}return t}var ND=(n,e)=>{let t=Fl(n),i=Fl(e);return t.indexes.var.length===i.indexes.var.length&&t.indexes.color.length===i.indexes.color.length&&t.indexes.number.length>=i.indexes.number.length?Np.has(n)&&!i.values.length||Np.has(e)&&!t.values.length?bb(n,e):Fu(wb(LD(t,i),i.values),Lp(i)):Ul(n,e)};var Tb=/^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;function OD(n,e){let t=Tb.exec(n);if(!t)return;let i=Tb.exec(e);if(!i||t[2]!==i[2])return;let r=t[2],s=parseFloat(t[1]),o=parseFloat(i[1]);return a=>ns(Rr(s,o,a))+r}function Bl(n,e,t){if(typeof n=="number"&&typeof e=="number"&&typeof t=="number")return Rr(n,e,t);if(typeof n=="string"&&typeof e=="string"){let r=OD(n,e);if(r)return r}return Op(n)(n,e)}function FD(n,e,t){let i=[],r=On.mix||Bl,s=n.length-1;for(let o=0;o<s;o++){let a=t?.(n[o],n[o+1])||r(n[o],n[o+1]);if(e){let l=Array.isArray(e)?e[o]||As:e;a=Fu(l,a)}i.push(a)}return i}function Ab(n,e,{clamp:t=!0,ease:i,mixer:r}={}){let s=n.length;if(s===1)return()=>e[0];if(s===2&&e[0]===e[1])return()=>e[1];let o=n[0]===n[1];n[0]>n[s-1]&&(n=[...n].reverse(),e=[...e].reverse());let a=FD(e,i,r),l=a.length,c=u=>{if(o&&u<n[0])return e[0];let f=0;if(l>1)for(;f<n.length-2&&!(u<n[f+1]);f++);let h=ra(n[f],n[f+1],u);return a[f](h)};return t?u=>c(qi(n[0],n[s-1],u)):c}function fa(n){let e=[0],t=n.length-1;for(let i=1;i<=t;i++)e.push(i/t);return e}function Eb(n,e){return n.map(t=>t*e)}function UD(n,e){return n.map(()=>e||Il).splice(0,n.length-1)}function cr(n){return BD(n,Bl,Ab)}function BD({duration:n=300,keyframes:e,times:t,ease:i="easeInOut",mixer:r},s,o){let a=typeof e[0]=="number"?void 0:r,l=Es(i)?i.map(Cs):Cs(i)||Il,c={done:!1,value:e[0]},u=o?-1:0;if(o&&!a){for(let p=1;p<e.length;p++)if(e[p]!==e[p-1]){if(u>=0){u=-2;break}u=p-1}}let f=t&&t.length===e.length?t:fa(e);if(u>=0||!o){let p=f[u]*n,_=f[u+1]*n,m=e[u],g=e[u+1],v=Array.isArray(l)?l[u]:l,y=(On.mix||s)(m,g),S=e.length-2;return{calculatedDuration:n,next:b=>(c.value=u&&b<p?y(0):u<S&&(b>=_||!n)?typeof g=="number"?g:y(1):y(v(b>=_||!n?1:b<=p?0:(b-p)/(_-p))),c.done=b>=n,c)}}let h=Eb(f,n),d=o(h,e,{ease:Array.isArray(l)?l:UD(e,l),mixer:a});return{calculatedDuration:n,next:p=>(c.value=d(p),c.done=p>=n,c)}}var zD={decay:ha,inertia:ha,spring:lr};function Fp(n,e){let{type:t}=n;typeof t=="string"&&(n.type=t==="tween"||t==="keyframes"?e:zD[t])}function da(n,e){let{options:t}=n;Fp(t,cr);let{type:i,repeat:r=0,repeatDelay:s=0,repeatType:o,velocity:a=0}=t,{keyframes:l}=t,c=i||cr;if(e&&c===cr&&o!=="mirror"){Cb(n,t.duration??300,r,s),n.generator=void 0,n.mixKeyframes=void 0;return}if(n.mixKeyframes=void 0,c!==cr&&typeof l[0]!="number"){let f=t.mixer?.(l[0],l[1])||Bl(l[0],l[1]);n.mixKeyframes=h=>f(h/100),l=[0,100]}let u=c(l===t.keyframes?t:{...t,keyframes:l});o==="mirror"&&(n.mirroredGenerator=c({...t,keyframes:[...l].reverse(),velocity:-a})),u.calculatedDuration===null&&(u.calculatedDuration=Ll(u)),Cb(n,u.calculatedDuration,r,s),n.generator=u}function Cb(n,e,t,i){n.calculatedDuration=e,n.resolvedDuration=e+i,n.totalDuration=n.resolvedDuration*(t+1)-i}function K_(n,e,t){let{generator:i,totalDuration:r,mixKeyframes:s,mirroredGenerator:o,resolvedDuration:a}=n,{keyframes:l,repeat:c,repeatType:u,repeatDelay:f}=n.options;if(t){let _=n.delayState||(n.delayState={done:!1,value:void 0});return _.value=l[0],_}let h=e,d=i;if(c){let _=Math.min(e,r)/a,m=Math.floor(_),g=_%1;!g&&_>=1&&(g=1),g===1&&m--,m=Math.min(m,c+1),m%2&&(u==="reverse"?(g=1-g,f&&(g-=f/a)):u==="mirror"&&(d=o)),h=qi(0,1,g)*a}let p=d.next(h);return s&&(p.value=s(p.value)),p}var kD=40,Up=(n,e)=>e-n>kD&&!On.useManualTiming?e:n;function VD(n,e){return{kind:n,animation:e,timestamp:bt.now(),frameTimestamp:Fn.timestamp,frameIsProcessing:Fn.isProcessing}}function Rb(n,e,t){let i=globalThis.__MOTION_INSPECT__;if(i)try{i({...VD("animation-start",n),options:t?{...e,...t}:e})}catch{}}var pa=class{constructor(){this.isResolved=!1}get finished(){return this._finished||(this._finished=this.isResolved?Promise.resolve():new Promise(e=>{this._resolve=e}))}updateFinished(){this._finished=this._resolve=void 0,this.isResolved=!1}notifyFinished(){this.isResolved=!0,this._resolve?.()}then(e,t){return this.finished.then(e,t)}};var zl=new WeakMap,Bp={};var Hu=new Set,GD=0,ju=(n,e)=>{e?Hu.add(n):Hu.delete(n),GD=Hu.size},HD=6,Wu=new Map,Ps=new Map,Pb=n=>n.size>=HD,Lb=()=>Pb(Ps)||Pb(Wu);var kp=new Set,ga=1e3/60,Xu=ga,Vp=0,Gp=0,ma=0,qu=0,zp=0,J_=0,Yu=0,$_,WD=()=>qu=performance.now(),Q_=4,Nb=()=>{let n=performance.now();if(!ma||n-qu>500)return Yu=0;J_+=Math.max(n-Yu-Q_-1,0),Yu=n,setTimeout(Nb,Q_)},Hp={computer:2e3,touch:100,max:500},Ib,Ob=()=>typeof matchMedia<"u"&&(Ib||(Ib=matchMedia("(pointer:coarse)"))).matches,ex=n=>Math.max(Ps.size,Wu.size)>n,Fb=()=>ex(Ob()?Hp.touch:Hp.computer),Db=n=>Xu>ga*n&&Vp>(ex(Hp.max)&&Ob()?ex(Hp.max*2)?1/0:ga:Math.max(ga,Gp)/4),Xp=!1,Wp=0,tx=0,nx=30,XD=n=>n.schedule(!0),ix=n=>{Xp=n,Wp=12,tx=0,n?(kp.forEach(XD),kp.clear()):Hu.forEach(Ub)},qD=()=>{let{timestamp:n}=Fn;if(ma&&n-ma<500&&(Xu+=(Math.min(n-ma,100)-Xu)*.1,Vp+=(Math.max(J_-zp,0)-Vp)*.1,Gp+=(zp-Gp)*.1,ga=Math.max(4,Math.min(ga,Xu))),ma=n,J_=0,zp=(qu=performance.now())-n,!$_&&typeof MessageChannel<"u"&&typeof requestAnimationFrame<"u"){let e=new MessageChannel;$_=e.port2,e.port1.onmessage=()=>{zp+=performance.now()-qu,requestAnimationFrame(WD)}}Yu||(Yu=qu,setTimeout(Nb,Q_)),$_?.postMessage(0),!(Wp&&--Wp)&&(Xp?Db(1.1)?tx=0:++tx>=nx&&(nx*=2,ix(!1)):Db(1.25)?ix(!0):Hu.forEach(Ub))},Zu=n=>!!(Bp.mark=rx)&&Lb()&&!Xp&&Fb()&&!!kp.add(n),Ub=n=>n.isScrolling||Zu(n)&&n.demote(!0),kl=n=>kp.delete(n),Bb=()=>{Wu=Ps,Ps=new Map,Wu.forEach((n,e)=>n?.animation?.state==="running"&&Ps.set(e,n)),Lb()&&Fb()?qD():(ix(!0),Xp=!1,Wp=ma=Vp=Gp=0,Xu=ga=1e3/60,nx=30),Wu.size?Vt.postRender(Bb):ma=0},rx=(n,e)=>{if(Ps.has(n)){e&&Ps.set(n,e);return}Ps.size||Vt.postRender(Bb),Ps.set(n,e)};var Ku=class extends pa{constructor(e,t,i,r,s){super(),this.parent=e,this.options=t,this.value=i,this.plan=r,this.onDone=s,this.name=t.name,this.calculatedDuration=this.resolvedDuration=this.totalDuration=0,this.stop=()=>YD(this)}update(e){this.value.set(e),this.plan.transition.onUpdate?.(e)}init(){this.resolver=void 0,!this.isStopped&&(this.isReady=!0,this.composition&&(this.canAccelerate=this.composition.canAccelerate(this.options)),da(this,this.canAccelerate),this.parent.onTrackReady(this),this.composition&&this.parent.state==="running"&&kb(this))}at(e){return(this.scrollTimeline&&this.group?.scrollTime(this))??Xb(this.parent,this,jD(this.parent,e))}sampleAt(e,t){return this.sampleTime(this.at(e),t)}sampleTime(e,t,i){this.generator||da(this);let{options:r,totalDuration:s}=this;return e-=r.delay||0,!i&&e>=s&&r.type!==ha?Dl(r.keyframes,r,t?void 0:r.finalKeyframe):K_(this,Math.max(e,0),e<0).value}isAccelerated(){let{group:e}=this;return e&&!e.isJS&&this.canAccelerate&&!this.isDone&&e.tracks.has(this)}demote(){let{parent:e}=this;this.native&&(Yb(e,this),this.generator||da(this),e.state==="running"&&e.driver?.start())}schedule(){let{parent:e,pooled:t}=this;if(!(this.native||this.isDone||this.isStopped||e.isStopped||e.isCancelled||e.unfollow||!t))try{let i=Gb(this,...t);i.playbackRate=e.playbackSpeed,$u(e,i)}catch{}}sync(){Hb(this,e=>this.sampleAt(e,!0))}get grouped(){return this.parent}liveValue(){return this.native&&!this.isDone||this.isAccelerated()?this.sampleAt(bt.now()):void 0}get state(){return this.isDone?"finished":this.isStopped?"idle":this.parent.state}get startTime(){return this.parent.startTime}get speed(){return this.parent.playbackSpeed}set speed(e){this.parent.speed=e}complete(){this.isDone||(this.update(this.options.type===ha?this.sampleAt(bt.now()):ox(this)),sx(this))}};function kb(n){ax(n.parent,bt.now());let e=n.group=n.composition.join(n);e.isJS||e.schedule(!1)}function sx(n){let{parent:e,group:t}=n;n.isDone||e.numDone++,n.isDone=!0,n.notifyFinished(),n.onDone(),n.pooled&&kl(n),n.plan.transition.onComplete?.(),t&&!t.isFinishing&&t.release(n),(n.native||t)&&jb(e)}function ox(n){let{options:e}=n;return Dl(e.keyframes,e,e.finalKeyframe,n.parent.playbackSpeed)}function YD(n){n.isStopped||(n.parent.state==="idle"||n.options.onStop?.(),n.isStopped=!0,n.resolver?.cancel(),Zb(n),KD(n.parent,n))}var Yp={},Vl=class extends pa{constructor(e){super(),this.state="idle",this.playbackSpeed=1,this.tracks=[],this.startTime=this.holdTime=null,this.calculatedDuration=this.totalDuration=this.currentTime=this.numPending=this.numDone=this.numOut=0,this.options={driver:e},this.stop=()=>this.stopAnimation()}updateTime(e){this.currentTime=this.holdTime??Math.round(e-this.startTime)*this.playbackSpeed}add(e,t,i,r){let s=new Ku(this,e,t,i,r);return this.tracks.push(s),this.numPending++,s}onTrackReady(e,t=e){Rb(t,e.options),this.numPending--,this.js?.start();let{calculatedDuration:i,totalDuration:r,options:s}=e;i>this.calculatedDuration&&(this.calculatedDuration=i);let o=r+(s.delay||0);o>this.totalDuration&&(this.totalDuration=o)}start(){lx(this),this.options.autoplay===!1?cx(this):Hl(this,!1,!0),po(this,e=>$u(this,e))}pool(e,t,i){if(e.name==="transform"&&!i[0].pseudoElement&&(e.pooled=[t,i],Zu(e)))return e.init();e.resolver=void 0;let r=ZD(e,i),s;r&&Pr?.[0]===this&&Pr[1]===t&&Pr[2]===r?(Pr[4][e.name]=e.options.keyframes,s=Pr[3],qp.set(s,(qp.get(s)||1)+1),s.effect.setKeyframes(Pr[4]),is(e.native=s,e)):(s=Gb(e,t,i),r&&s.effect.setKeyframes&&(Pr||queueMicrotask(()=>Pr=void 0),Pr=[this,t,r,s,Vb]));let{duration:o,iterations:a}=i[0];e.calculatedDuration=e.resolvedDuration=o,e.totalDuration=o*a,e.isReady=!0,this.onTrackReady(e),$u(this,s)}get js(){return this.isOffloaded?this.driver:void 0}tick(e){if(this.startTime===null)return;ax(this,e);let{playbackSpeed:t,holdTime:i,totalDuration:r,tracks:s}=this;t&&(this.startTime=Math.min(this.startTime,t>0?e:e-r/t)),this.updateTime(e);let o=this.currentTime,a=t>=0,l=i===null,c=this.state==="finished"&&l,u=this.state==="running"&&l,f=qb(this),h=this.numPending,d=0,p=!1;for(let _=0;_<s.length;_++){let m=s[_];if(m.isDone||m.isStopped||!m.isReady)continue;let{options:g}=m,v=g.delay||0,y=m.totalDuration,S=Xb(this,m,o,f)-(a?v:-v),b=a?S<0:S>y,w=c?y:Math.max(S,0);if(p||(p=!0,this.currentTime=w),m.native||!c&&!this.isCancelling&&m.isAccelerated()){h++,d++;continue}if(b&&!c&&m.value.get?.()===g.keyframes[0]&&!m.plan.transition.onUpdate&&!m.value.passiveEffect){h++;continue}m.generator||da(m);let x=K_(m,w,b),{value:M}=x,E=!b&&(a?m.calculatedDuration<1/0?w>=y:x.done:w<=0),A=c||u&&E;A&&g.type!==ha&&(M=ox(m)),m.update(M),A?sx(m):h++}this.numOut&&(this.tracks=s.filter(_=>!_.isStopped),this.numOut=0),this.isOffloaded=h>0&&h===d,!h&&(u||c)&&this.finish()}finish(){Gl(this,"finished"),jb(this)}stopAnimation(){for(let e of this.tracks)e.isStopped||Kb(this,e);this.isStopped=!0,ux(this),this.state!=="idle"&&(Gl(this),jp(this,"onStop")),hx(this)}};function jD(n,e){return n.holdTime??Math.round((e-n.startTime)*n.playbackSpeed*1e4)/1e4}function jp(n,e){for(let t of n.tracks)t.isStopped||t.options[e]?.()}var Pr,Vb,ZD=({name:n,plan:e,options:{delay:t,times:i,keyframes:r}},[s,o])=>n!=="transform"&&n!=="opacity"||s.pseudoElement||o||i?"":[s.duration,s.easing,s.iterations,s.direction,t,r.length,e.base.allowFlatten]+"",qp=new WeakMap;function Gb(n,e,[t,i]){let{name:r,keyframes:s,times:o,delay:a}=n.options,l=Vb={[r]:s};o&&(l.offset=o),i&&(l.easing=i);let c=eb(e,l,{...t,delay:a});return is(n.native=c,n),c}function $u(n,e){if(n.isCancelled)return e.cancel();n.startTime!==null&&(n.state==="paused"?(e.pause(),e.currentTime=n.holdTime??0):(e.startTime=ax(n,bt.now()),n.holdTime===null||(e.currentTime=n.holdTime)))}function ax(n,e){return n.startTime===n.pendingStartTime&&(n.startTime=Up(n.startTime,e)),n.pendingStartTime=void 0,n.startTime}function po(n,e,t){for(let i of n.tracks){let{native:r}=i;r&&!i.isStopped&&(t||!i.isScrolling)&&e(r,i)}}function Hb(n,e){let t=bt.now(),{state:i,playbackSpeed:r}=n.parent,s=e(t);return n.value.setWithVelocity(i==="running"&&r?e(t-10):s,s,10),s}var Wb=(n,e)=>n.sampleTime(n.at(e),!1,!0);function Xb(n,{calculatedDuration:e,options:t},i,r=qb(n)){return r?i*(e+(t.delay||0))/r:i}function qb(n){return n.unfollow&&fn(n.iterationDuration)}function Yb(n,e){let t=e.native,i=e.options.pseudoElement;e.native=void 0,is(t,e,!1),Pr?.[3]===t&&(Pr=void 0);let r=(qp.get(t)||1)-1,s=r>0;if(s&&qp.set(t,r),s&&t.effect.setKeyframes(t.effect.getKeyframes().map(({[e.name]:o,...a})=>a)),!e.isDone&&n.startTime!==null){let o=Hb(e,a=>Wb(e,a));i||$b(e,o)}i||s||t.cancel()}function jb(n){n.numDone<n.tracks.length-n.numOut||(n.startTime!==null&&(n.currentTime=n.playbackSpeed<0?0:n.totalDuration,Gl(n,"finished")),n.isInterrupted||n.notifyFinished())}function lx(n){let{driver:e=pb,startTime:t}=n.options;n.driver||(n.driver=e(r=>{n.tick(r),n.isOffloaded&&n.driver?.stop()})),jp(n,"onPlay");let i=n.driver.now();n.state==="finished"?(n.updateFinished(),n.startTime=i+(n.playbackSpeed<0?n.calculatedDuration:0)):n.holdTime!==null?n.startTime=i-n.holdTime/(n.playbackSpeed||1):n.startTime||(n.startTime=t??(n.pendingStartTime=i)),n.holdTime=null,n.state="running",n.driver.start()}function cx(n){n.state="paused",n.updateTime(bt.now()),n.holdTime=n.currentTime}function Hl(n,e,t){for(let i of n.tracks){let{group:r}=i;!i.composition||!i.isReady||i.isStopped||i.isDone||i.scrollTimeline||(t?kb(i):r&&!r.isJS&&r.schedule(!1,e))}}function Zb(n){let{value:e}=n;e.animation===n&&(e.animation=void 0)}function ux(n){n.tracks.forEach(Zb)}function hx(n){for(let e of n.tracks)e.group?.release(e)}function Gl(n,e="idle"){n.state=e,n.driver?.stop(),n.driver=void 0,n.startTime=n.holdTime=null}function Kb(n,e){if(e.pooled&&kl(e),e.native)Yb(n,e);else if(e.isAccelerated())e.sync();else{let t=bt.now();e.isReady&&!e.isDone&&n.startTime!==null&&e.value.updatedAt!==t&&(e.value.updatedAt=t,e.update(Wb(e,t)))}}function KD(n,e){Kb(n,e),e.group?.release(e),e.isReady||n.numPending--,e.isDone&&(e.isDone=!1,n.numDone--),n.isInterrupted=!0,n.numOut++,n.numOut===n.tracks.length&&Gl(n)}function $D(){let n=this.tracks;if(is(this),!n[0].options.pseudoElement){for(let e of n){let t=ox(e);e.update(t),$b(e,t)}this.cancel()}n.forEach(e=>e.isStopped||sx(e))}var $b=(n,e)=>{let t=n.value.owner.current;t&&la(t,n.name,e)};function is(n,e,t=!0){let i=n.tracks||[];for(let r of e?[e]:i)r.pooled&&ju(r,!!e&&t);i=e?i.filter(r=>r!==e).concat(t?e:[]):[],n.tracks=i.length?i:void 0,n.onfinish=i.length?$D:null}var Jb={};function Zp(n,e){let t=I_(n);return()=>Jb[e]??t()}var Qb=Zp(()=>window.ScrollTimeline!==void 0,"scrollTimeline");var _a=n=>n*180/Math.PI,fx=n=>{let e=_a(Math.atan2(n[1],n[0]));return dx(e)},JD={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scaleZ:()=>1,scale:n=>(Math.abs(n[0])+Math.abs(n[3]))/2,rotate:fx,rotateZ:fx,skewX:n=>_a(Math.atan(n[1])),skewY:n=>_a(Math.atan(n[2])),skew:n=>(Math.abs(n[1])+Math.abs(n[2]))/2},dx=n=>(n=n%360,n<0&&(n+=360),n),ew=fx,tw=n=>Math.hypot(n[0],n[1]),nw=n=>Math.hypot(n[4],n[5]),QD={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:tw,scaleY:nw,scaleZ:n=>Math.hypot(n[8],n[9],n[10]),scale:n=>(tw(n)+nw(n))/2,rotateX:n=>dx(_a(Math.atan2(n[6],n[5]))),rotateY:n=>dx(_a(Math.atan2(-n[2],n[0]))),rotateZ:ew,rotate:ew,skewX:n=>_a(Math.atan(n[4])),skewY:n=>_a(Math.atan(n[1])),skew:n=>(Math.abs(n[1])+Math.abs(n[4]))/2};function Kp(n){return n.includes("scale")?1:0}function $p(n,e){if(!n||n==="none")return Kp(e);let t=n.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);if(!t)return Kp(e);let i=(t[1]?QD:JD)[e],r=t[2].split(",").map(s=>parseFloat(s));return typeof i=="function"?i(r):r[i]}var px=!1,mx,gx;function iw(n){px=!0;try{n()}finally{px=!1,mx=gx=void 0}}var rw=(n,e)=>((!px||n!==mx)&&(mx=n,gx=getComputedStyle(n).transform||"none"),$p(gx,e));var eL=new Set(["brightness","contrast","saturate","opacity"]);function tL(n){let[e,t]=n.slice(0,-1).split("(");if(e==="drop-shadow")return n;let[i]=t.match(Pp)||[];if(!i)return n;let r=t.replace(i,""),s=eL.has(e)?1:0;return i!==t&&(s*=100),e+"("+s+r+")"}var nL=/\b([a-z-]*)\(.*?\)/gu,sw=Object.assign({},ji,{getAnimatableNone:n=>{let e=n.match(nL);return e?e.map(tL).join(" "):n}});var ow=Object.assign({},ji,{getAnimatableNone:n=>{let e=ji.parse(n);return ji.createTransformer(n)(e.map(i=>typeof i=="number"?0:typeof i=="object"?{...i,alpha:1}:i))}});var aw,lw,_x;function Jp(n,e){return n===aw&&e===lw||(_x=(n==="filter"||n==="WebkitFilter"?sw:n==="mask"||n==="WebkitMask"?ow:ji).getAnimatableNone(e),aw=n,lw=e),_x}function Qp(n){for(let e=1;e<n.length;e++)n[e]??(n[e]=n[e-1])}var Zi=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","scaleZ","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],gi=new Set([...Zi,"pathRotation"]);var xx=n=>n===Rp||n===ze,iL=new Set(["x","y","z"]),rL=Zi.filter(n=>!iL.has(n));function fw(n){let e=[];return rL.forEach(t=>{let i=n.getValue(t);if(i!==void 0){let r=i.get(),s=Kp(t);if(r===s)return;e.push([t,r]),i.set(s)}}),e}var dw=new Set(["bottom","right"]);function cw(n,e,t,i,r,s){let o=parseFloat(n);if(!isNaN(o))return o;let{min:a,max:l}=e()[t],c=l-a;return s==="border-box"?c:c-parseFloat(i)-parseFloat(r)}var uw=({transform:n})=>$p(n,"x"),hw=({transform:n})=>$p(n,"y"),em={width:({width:n,paddingLeft:e="0",paddingRight:t="0",boxSizing:i},r)=>cw(n,r,"x",e,t,i),height:({height:n,paddingTop:e="0",paddingBottom:t="0",boxSizing:i},r)=>cw(n,r,"y",e,t,i),top:({top:n})=>parseFloat(n),left:({left:n})=>parseFloat(n),bottom:({top:n},e)=>{let{y:t}=e();return parseFloat(n)+(t.max-t.min)},right:({left:n},e)=>{let{x:t}=e();return parseFloat(n)+(t.max-t.min)},x:uw,y:hw,translateX:uw,translateY:hw};var xa=new Set,vx=!1,yx=!1,Sx=!1;function pw(){if(yx){let n=[],e=new Set,t=new Set;xa.forEach(r=>{r.needsMeasurement&&(n.push(r),e.add(r.element),dw.has(r.name)&&t.add(r.element))});let i=new Map;t.forEach(r=>{let s=fw(r);s.length&&(i.set(r,s),r.render())}),n.forEach(r=>r.measureInitialState()),e.forEach(r=>{r.render();let s=i.get(r);s&&s.forEach(([o,a])=>{r.getValue(o)?.set(a)})}),n.forEach(r=>r.measureEndState()),n.forEach(r=>{r.suspendedScrollY!==void 0&&window.scrollTo(0,r.suspendedScrollY)})}yx=!1,vx=!1,xa.forEach(n=>n.complete(Sx)),xa.clear()}function mw(){iw(()=>xa.forEach(n=>{n.readKeyframes(),n.needsMeasurement&&(yx=!0)}))}function Xl(){Sx=!0,mw(),pw(),Sx=!1}function sL(n,e,t){if(typeof n=="string"){if(Nu(n)||Ou(n))return parseFloat(n);if(!ji.test(n)&&ji.test(t))return Jp(e,t)}return n??void 0}function oL(n,e,t,i){n.setCurrent(e),i&&t?.latestValues&&(t.latestValues[i]=e)}var Wl=class{constructor(e,t,i,r,s,o=!1){this.state="pending",this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=i,this.motionValue=r,this.element=s,this.isAsync=o}scheduleResolve(){this.state="scheduled",this.isAsync?(xa.add(this),vx||(vx=!0,Vt.read(mw),Vt.resolveKeyframes(pw))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:e,name:t,element:i,motionValue:r}=this;if(e[0]===null){let s=r?.get(),o=e[e.length-1];if(s!==void 0)e[0]=s;else if(i&&t){let a=sL(i.readValue(t,o),t,o);a!==void 0&&(e[0]=a)}if(e[0]===void 0&&(e[0]=o),r&&s===void 0){let a=e[0];e.some(l=>l!==null&&l!==a)?oL(r,a,i,t):r.set(a)}}Qp(e)}measureInitialState(){}measureEndState(){}complete(e=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),xa.delete(this)}cancel(){this.state==="scheduled"&&(xa.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}};function aL(n,e){n.numPending&&Xl();let t=e.timeline&&Qb(),i=!1;for(let r of n.tracks){let{options:s}=r;if(r.isStopped)continue;t&&r.schedule();let{native:o}=r;r.plan.base.allowFlatten&&(o?o.effect?.updateTiming({easing:"linear"}):(s.type="keyframes",s.ease="linear",s.duration=r.plan.base.duration,r.isReady&&da(r))),o&&t&&(is(o),r.isScrolling=!0,o.timeline=e.timeline,e.onAttach?.(o)),r.composition&&(t&&r.canAccelerate?r.scrollTimeline=e:r.observe(),r.group?.schedule(!0)),!r.isScrolling&&!r.scrollTimeline&&(i=!0)}return i&&n.follow(e),()=>n.unfollow?.()}var Mx=()=>{Yp.attach=aL};var mo=(n,e)=>e&&typeof n=="number"?e.transform(n):n;var bx={test:n=>typeof n=="number",parse:parseFloat,transform:Math.round};var tm={rotate:Er,pathRotation:Er,rotateX:Er,rotateY:Er,rotateZ:Er,scale:ku,scaleX:ku,scaleY:ku,scaleZ:ku,skew:Er,skewX:Er,skewY:Er,distance:ze,translateX:ze,translateY:ze,translateZ:ze,x:ze,y:ze,z:ze,perspective:ze,transformPerspective:ze,opacity:Rs,originX:W_,originY:W_,originZ:ze};var rs=Object.assign({borderWidth:ze,borderTopWidth:ze,borderRightWidth:ze,borderBottomWidth:ze,borderLeftWidth:ze,borderRadius:ze,borderTopLeftRadius:ze,borderTopRightRadius:ze,borderBottomRightRadius:ze,borderBottomLeftRadius:ze,width:ze,maxWidth:ze,height:ze,maxHeight:ze,top:ze,right:ze,bottom:ze,left:ze,inset:ze,insetBlock:ze,insetBlockStart:ze,insetBlockEnd:ze,insetInline:ze,insetInlineStart:ze,insetInlineEnd:ze,padding:ze,paddingTop:ze,paddingRight:ze,paddingBottom:ze,paddingLeft:ze,paddingBlock:ze,paddingBlockStart:ze,paddingBlockEnd:ze,paddingInline:ze,paddingInlineStart:ze,paddingInlineEnd:ze,margin:ze,marginTop:ze,marginRight:ze,marginBottom:ze,marginLeft:ze,marginBlock:ze,marginBlockStart:ze,marginBlockEnd:ze,marginInline:ze,marginInlineStart:ze,marginInlineEnd:ze,fontSize:ze,backgroundPositionX:ze,backgroundPositionY:ze},tm,{zIndex:bx,fillOpacity:Rs,strokeOpacity:Rs,numOctaves:bx});var lL={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},gw={},nm=(n,e,t=mo(e,tm[n]))=>(gw[n]||(gw[n]=(lL[n]||n)+"("))+t+")",wx=(n,e)=>(typeof e=="number"?e:parseFloat(e))===(n.startsWith("scale")?1:0);function im(n,e,t,i=Zi){let r="";for(let o=0;o<i.length;o++){let a=i[o],l=n[a];if(l===void 0)continue;let c=t&&(e[a]=mo(l,rs[a]));wx(a,l)||(r+=(r&&" ")+nm(a,l,c||void 0))}let s=n.pathRotation;return s&&(r+=(r&&" ")+nm("rotate",s)),t?t(e,r):r||"none"}var Is=([n,e,t,i])=>`cubic-bezier(${n}, ${e}, ${t}, ${i})`;var Ju={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Is([0,.65,.55,1]),circOut:Is([.55,0,1,.45]),backIn:Is([.31,.01,.66,-.59]),backOut:Is([.33,1.53,.69,.99])};var go=new Set(["opacity","clipPath","filter","transform"]);var cL=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/,_w=n=>n.some(e=>typeof e=="string"&&cL.test(e));var xw=({mixer:n,keyframes:e})=>n&&typeof e[0]!="number"&&e.some((t,i)=>i&&n(e[i-1],t));var uL=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),Tx=()=>!On.useManualTiming&&Object.hasOwnProperty.call(Element.prototype,"animate");function Ax(n,e){let{onUpdate:t,transformTemplate:i}=n.motionValue.owner.getProps();return!t&&!n.hasOnUpdate&&(!e||!i)&&n.type!=="inertia"&&!xw(n)}function vw(n){let{motionValue:e,name:t,repeatDelay:i,repeatType:r,damping:s,keyframes:o}=n,a=!!(t&&go.has(t));if(!a&&!(t&&uL.has(t)))return!1;let l=e?.owner?.current;return!(l instanceof HTMLElement)&&!(l instanceof SVGElement)?!1:Tx()&&(a||_w(o))&&!i&&r!=="mirror"&&s!==0&&Ax(n,t==="transform")}var ql=Zp(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing");var Lx={},Dx=50,Ex=new Map,hL=(n,e,t)=>{n=Math.ceil(n);let i=Ex.get(n);if(!i){let r=i=new Set;Ex.set(n,i),setTimeout(()=>{Ex.delete(n),r.forEach(s=>s())},n-e)}return i.add(t),()=>i.delete(t)},yw=16,fL=100,Sw=new WeakMap,dL=(n,e)=>{let t=Sw.get(n);return t?.[0]!==e&&Sw.set(n,t=[e,ca(n,e+1,1)]),t[1]},pL=(n,e)=>{if(oa(n))return Is(n);let t=typeof n=="string"&&Ju[n];return t&&t[0]!=="c"?t:dL(Cs(n),e)},Mw=(n,e)=>n-e,bw=n=>n.motionValue.owner,ww=n=>zl.get(n),Cx=({state:n})=>n==="idle"||n==="finished",Ir=n=>!n.scrollTimeline&&(n.parent.holdTime!==null||!n.speed),Rx=n=>n.startTime+((n.options.delay||0)+n.totalDuration)/n.speed,va=(n,e)=>{let t=n.getValue(e);return t?t.get():n.latestValues?.[e]},Px=n=>{let e="";for(let t in n)e+=nm(t,n[t])+" ";return e||"none"},mL={canAccelerate:gL,join:yL},Tw=(n,e,t)=>(n!=="pathRotation"&&gi.has(n)||t&&n!=="transform"&&go.has(n))&&e.owner?.current instanceof HTMLElement&&Tx()&&ql()?mL:void 0;function gL(n){let e=bw(n);return(va(e,"transform")||"none")==="none"&&!va(e,"pathRotation")&&!e.projection?.isProjecting()&&Ax(n,!0)}function _L(n,e){let{startTime:t,calculatedDuration:i,resolvedDuration:r,totalDuration:s,options:o}=n,{speed:a}=n,{keyframes:l,repeat:c,repeatType:u,repeatDelay:f,type:h,delay:d}=o,p=qi(2,Dx,Math.ceil(i/10)),{ease:_,times:m}=o,g=m||fa(l),v;if(!(r<1/0)||!a||u==="mirror"||e&&c||g.length!==l.length||g[0]||g[g.length-1]!==1||g.some((E,A)=>A&&E<=g[A-1]))return;if(h===cr)_??(_="easeInOut"),v=g.slice(1).map((E,A)=>pL(Es(_)?_[A]||"linear":_,p));else{let E=parseFloat(l[0]),A=parseFloat(l[1])-E;if(!(Math.abs(A)>0))return;g=[0,1],v=[ca(I=>(parseFloat(n.sampleTime(d+I*i,!0))-E)/A,p+1,1)]}let y=l,S=t+d/a,b=c?r:s,w=c+1,x=u==="reverse",M=()=>{g.unshift(0),y=[y[0],...y],v.unshift("linear")};if(e){if(d){let E=s/(d+s);g=g.map(A=>1-E+A*E),M()}S=b=0,w=a=1}else if(c&&f){let E=i/r,A=x?(1-E)/2:0;g=[...g.map(I=>A+I*E),1],y=[...y,y[y.length-1]],v.push("linear"),x&&(M(),S-=A*r/a),w-=1-E-A}return[S,b,w,c&&x?"alternate":"normal",a,g,y,v]}var Yl,xL=(n,e)=>n.length===e.length&&n.every((t,i)=>t===e[i]),Qu,Ix=100,vL=n=>{Qu||queueMicrotask(()=>{let e=Qu;Qu=void 0,e.forEach(t=>t())}),(Qu||(Qu=[])).push(n)};function yL(n){let e=bw(n.options),t=ww(e.current)||SL(e);return t.tracks.add(n),t}function SL(n){let e=n.current,t=new Set,i={},r=[],s=[],o=new Set,a=new Map,l,c=()=>Te(!0),u=J=>{clearTimeout(l),J===void 0||(l=setTimeout(c,J))},f,h,d,p=0,_=0,m=!1,g=!1,v,y=!1,S=!1,b=!1,w=!1,x=!1,M=-1/0,E=J=>{for(let ne of t)if(ne.name===J)return!0},A=()=>{let J={},ne;for(let te of Zi){let le=va(n,te);le!==void 0&&(ne=J[te]=le)}o.forEach(te=>{let le=va(n,te);le!==void 0&&la(e,te,le)}),ne!==void 0&&la(e,"transform",im(J,{}))},I=(J=!0)=>{J&&A(),clearTimeout(l),v?.(),f=void 0,h&&(h.onfinish=h.oncancel=null,h.cancel(),h=d=void 0,ae.isScrolling=!1,ju(ae,!1))},L=J=>{let ne={};i={},s=[];for(let te of t){let{name:le}=te;ne[le]=te,gi.has(le)||(s.push(le),o.add(le),Ir(te)&&(i[le]=te.sampleAt(J)))}return r=Zi.filter(te=>{let le=ne[te];if(le&&!Ir(le))return!0;let Ge=i[te]=le?le.sampleAt(J):va(n,te);return Ge!==void 0&&!wx(te,Ge)}),ne},D=()=>{let J=r.length?{transform:[]}:{};for(let ne of s)J[ne]=[];return J},F=(J,ne)=>{let te=tb(e,J,ne);return te.oncancel=()=>h===te&&Z(),h||ju(ae,!0),h=te},G=(J,ne)=>{let te={},le,Ge=!1,he=[],Le=r.concat(s),Ae={};for(let Se of Le){let R=J[Se];if(!R||Ir(R))continue;let T=_L(R,ne);if(!T)return;te[Se]=T;let{curve:O}=R.options;O&&!(Ae[O]?.[1]>=T[1])&&(Ae[O]=T)}for(let Se in te){let R=te[Se],T=Ae[J[Se].options.curve];if(T&&(R[1]=T[1],R[7]=T[7]),le){if(R[2]!==le[2]||R[3]!==le[3]||R[4]!==le[4])return;Ge||(Ge=Math.abs(R[0]-le[0])>1||Math.abs(R[1]-le[1])>1)}le||(le=R)}if(!le)return null;let{0:we,1:Ne,2:_e,3:Y,4:Be}=le,st=Object.values(te);if(Ge){if(_e!==1||!(Be>0))return;we=Math.min(...st.map(R=>R[0])),Ne=Math.max(...st.map(([R,T])=>(R-we)*Be+T));let Se=we;for(let[R,T]of[...st].sort((O,$)=>O[0]-$[0])){if(R>Se+1)return;Se=Math.max(Se,R+T/Be)}for(let R of st){let T=(R[0]-we)*Be;R[5]=R[5].map(O=>(T+O*R[1])/Ne)}}for(let Se of st)for(let R of Se[5])he.includes(R)||he.push(R);if(he.sort(Mw),st.every(Se=>Se[5].length===he.length)){let Se=[],R=D(),T=!0;for(let O=0;O<he.length;O++){let $={},X;for(let oe of Le){let fe=te[oe],q=fe?fe[6][O]:i[oe];fe&&q!==fe[6][O+1]&&(X&&X!==fe[7][O]&&(T=!1),X=fe[7][O]),R[oe]?R[oe].push(q):$[oe]=q}R.transform?.push(Px($)),O<he.length-1&&Se.push(X||"linear")}if(T)return[we,Ne,_e,Y,Be,he,R,Se]}let $e=_e===1&&!ne,Re=Se=>we+Se*Ne/Be,Ye=(Se,R)=>{let T=Se.length-1,O=Se.indexOf(R);return O>=0||R>Se[T]?O>=0?O:T:Se.findIndex($=>$>R)-1},Je=(Se,R)=>R>=0&&R<Se.length-1&&Se[R]!==Se[R+1],z=he.slice(1).map((Se,R)=>{let T="linear",O,$=!0;for(let X in te){let{5:oe,6:fe,7:q}=te[X],Q=Ye(oe,he[R]);if(!Je(fe,Q))continue;let ve=q[Q];((oe[Q]!==he[R]||oe[Q+1]!==Se)&&(ne||ve!=="linear")||O&&O!==ve)&&($=!1),T=O=ve}if($)return T}),ke=0;if(z.forEach((Se,R)=>Se===void 0&&(ke+=he[R+1]-he[R])),ke&&!$e)return;let Ze=Math.max(2*yw*Be/Ne,2*ke/Dx),Ve=[],pe=[],ct=D(),We=(Se,R,T)=>{let O={};for(let $ of Le){let X=i[$];if(te[$]){let{5:oe,6:fe}=te[$],q=Ye(oe,he[R]);if(X=fe[Math.max(q,0)],Je(fe,q)&&(T||oe[q]!==Se)){let Q=X;if(X=J[$].sampleAt(Re(Se)),typeof X!=typeof Q)return!0}}ct[$]?ct[$].push(X):O[$]=X}ct.transform?.push(Px(O)),Ve.push(Se)};for(let Se=0;Se<he.length;Se++){if(We(he[Se],Se))return;if(Se<z.length){let R=z[Se];if(R===void 0){for(let T=he[Se]+Ze;T<he[Se+1]-Ze/2;T+=Ze)if(pe.push("linear"),We(T,Se,!0))return}pe.push(R||"linear")}}return y=Ge,[we,Ne,_e,Y,Be,Ve,ct,pe]},W=(J,ne)=>{let te=[ne,r+"",s+""];for(let he of r.concat(s)){let Le=J[he];if(Le&&!Ir(Le)){let{delay:Ae,velocity:we,times:Ne,keyframes:_e}=Le.options;te.push(Le.plan,Le.startTime,Le.speed,Ae,we,Ne+"",_e.length,..._e)}else te.push(i[he])}let le;if(Yl&&xL(Yl[0],te))[,le,y]=Yl;else{if(le=G(J),!le)return le;Yl||Vt.postRender(()=>Yl=void 0),Yl=[te,le,y]}let Ge=[...le];return Ge[6]={...le[6]},Ge},B=(J,ne)=>{let te=1/0,le=[],Ge=[];for(let Ne of t){if(Ne.speed<0)return;Ir(Ne)||(Ge.push(Ne),te=Math.min(te,Rx(Ne)))}if(!(te<1/0))return;let he=te-ne,Le=Math.max(yw,he/Dx);for(let Ne=ne;Ne<te;Ne+=Le)le.push(Ne);le.push(te);for(let Ne of Ge){let{startTime:_e,speed:Y,resolvedDuration:Be,options:st}=Ne,{delay:$e,repeat:Re,repeatType:Ye}=st;if(!Re||Ye!=="loop")continue;let Je=_e+$e/Y,z=Be/Y;for(let ke=Je+z*Math.ceil((ne-Je)/z);ke<te;ke+=z)ke>ne&&le.push(ke,ke+.01)}le.sort(Mw);let Ae=(Ne,_e)=>{let Y=J[Ne];return Y&&!Ir(Y)?Y.sampleAt(_e):i[Ne]},we=D();for(let Ne of le){let _e={};for(let Y of r)_e[Y]=Ae(Y,Ne);we.transform?.push(Px(_e));for(let Y of s)we[Y].push(Ae(Y,Ne))}return[ne,he,1,"normal",1,le.map(Ne=>(Ne-ne)/he),we]},V=J=>{b=!1,a.clear();for(let Re of t)a.set(Re,[Re.at(J),Re.speed,Ir(Re)]);let ne=L(J);y=!1;let te=W(ne,J);if(te===void 0&&(te=B(ne,J)),I(!1),te===null)return A(),!0;if(!te)return;let[le,Ge,he,Le,Ae,we,Ne,_e]=te,Y=0;if(he===1&&Ae>0){let Re=Object.values(Ne),Ye=ke=>Re.map(Ze=>Ze[ke])+"",Je=0,z=we.length-1;for(;Je<z&&Ye(Je+1)===Ye(Je);)Je++;for(;z>Je&&Ye(z-1)===Ye(z);)z--;if(Je<z){let ke=we[Je],Ze=we[z]-ke;le+=ke*Ge/Ae,Y=(1-we[z])*Ge,Ge*=Ze,we=we.slice(Je,z+1).map(pe=>(pe-ke)/Ze);for(let pe in Ne)Ne[pe]=Ne[pe].slice(Je,z+1);_e&&(_e=_e.slice(Je,z));let Ve=Math.floor((le-Ix)/Ix)*Ix-J;if(Ve>0)return t.forEach(pe=>pe.sync()),u(f=Ve),!0}}let Be=null,st=!1;for(let Re in Ne){let Ye=Ne[Re];Ye.some(Je=>Je!==Ye[0])?(Be||(Be={}))[Re]=Ye:st=!0}st&&A(),Be&&we.length>2&&(Be.offset=we,_e?.some(Re=>Re!=="linear")&&(Be.easing=_e)),p=le-J,_=Ge*he+Y;let $e=F(Be,{duration:Ge,iterations:he,direction:Le,endDelay:Y,easing:we.length>2?"linear":_e?.[0]||"linear",fill:"both"});return Ae!==1&&($e.playbackRate=Ae),$e.startTime=bt.now()+p,he<1/0&&($e.onfinish=c),!0},N=J=>{a.clear();let ne=G(L(bt.now()),!0);if(I(!1),!ne)return ne===null?A():Z(!0);let te=ne[6];te.offset=ne[5],te.easing=ne[7];let le=F(te,{duration:1e3,fill:"both"});le.timeline=J.timeline,J.onAttach?J.onAttach(le):le.play(),d=le,ae.isScrolling=!0,kl(ae)},P=()=>t.size?!1:(w=!0,kl(ae),ww(e)===ae&&zl.delete(e),ae.isJS||I(),!0),re=()=>{let J=bt.now();if(ae.isJS||(ae.isFinishing=!0,t.forEach(he=>{if(he.state!=="running"||he.scrollTimeline)return;let{speed:Le}=he;(Le>0?Rx(he)<=J+1:Le<0&&he.at(J)<=1)&&(he.complete(),i[he.name]=va(n,he.name),a.has(he)||(m=!0))}),ae.isFinishing=!1),g=!1,w||(t.forEach(he=>Cx(he)&&t.delete(he)),P()))return;let ne=!1;for(let he of t){let{scrollTimeline:Le}=he;if(!he.canAccelerate||ne!==!1&&Le!==ne)return Z(!0);ne=Le}if(!ne&&Zu(ae))return Z(!0);ae.isJS&&(ae.isJS=!1,m=!0);let te=m,le=x,Ge=S&&h;if(m=x=S=!1,ne)return N(ne);if(b||(b=!!Ge),!Ge&&(te||b||!Lx.retime?.(t,a,h,f,p,_,u,J,le))){if(le){if(J-M<fL)return Z();M=J}if(!V(J))return Z(!0)}else if(f!==void 0&&!le)return;ge(J),t.forEach(he=>Ir(he)&&he.sync())},ge=J=>{if(v?.(),!h||!y)return;let ne=1/0,te=0;for(let le of t){if(Ir(le)||le.speed<=0)continue;let Ge=Rx(le);Ge>J+1&&(ne=Math.min(ne,Ge)),te=Math.max(te,Ge)}ne<te-1&&(v=hL(ne,J,()=>{let le=g;Te(!1),S=!le}))},Te=(J,ne)=>{w||(S=!1,m||(m=J),x||(x=!!ne),g||(g=!0,Fn.isProcessing?Vt.render(re,!1,!0):vL(re)))},Z=J=>{if(!(ae.isJS||w))return t.forEach(ne=>{ne.isAccelerated()&&ne.sync(),J||(ne.canAccelerate=!1)}),ae.isJS=!0,a.clear(),I(),t.forEach(ne=>Cx(ne)||ne.parent.js?.start()),t.forEach(ne=>ne.scrollTimeline&&ne.observe()),!0},ae={tracks:t,isJS:!1,isFinishing:!1,schedule:Te,demote:Z,scrollTime(J){let ne=!ae.isJS&&d?.effect?.getComputedTiming().progress;return typeof ne=="number"?ne*J.iterationDuration*1e3:void 0},release(J){Cx(J)&&t.delete(J),P()||Te(!0)},check(){if(!ae.isJS){for(let J in i)if(va(n,J)!==i[J]&&!E(J))return Te(!0,!0)}}};return zl.set(e,ae),ae}var Aw=(n,e,t,i,r,s,o,a,l)=>{let c,u=0,f;for(let d of n){f=d;let p=e.get(d);if(!p)return!1;let[_,m,g]=p,v=d.at(a),y=Ir(d);if(g){if(y&&(v===_||!t))continue;return!1}let S=(v-_)/m,b=y?0:d.speed/m;if(c===void 0)c=S,u=b;else if(Math.abs(S-c)>1||b!==u)return!1}if(i!==void 0){if(c===void 0||l&&u)return!1;if(o(),u<0)o(f.at(a)/-f.speed+16);else if(u){let d=(i-c)/u;if(d<1)return!1;o(d)}return!0}if(c===void 0||!t)return!0;let h=c-r;return h<0&&(l||r<=0)||h>=s?!1:(u?t.updatePlaybackRate&&t.playState==="running"&&Math.abs(Number(t.currentTime)-h)<20?t.playbackRate!==u&&t.updatePlaybackRate(u):(t.playbackRate!==u&&(t.playbackRate=u),t.startTime=a-h/u):(t.startTime=null,t.currentTime=h),!0)};function Pw(n){for(let e of n.tracks)e.isDone&&(e.isDone=!1,n.numDone--,e.updateFinished())}function Ew(n,e,t){Pw(n),n.state==="finished"&&n.updateFinished(),n.currentTime=e;let{driver:i,playbackSpeed:r}=n;i?(n.startTime===null||n.holdTime!==null||!r?n.holdTime=e:n.startTime=i.now()-e/r,i.start(!1)):(n.startTime=0,n.state="paused",n.holdTime=e,n.tick(e)),po(n,(s,o)=>{is(s,o),s.currentTime=e,n.holdTime===null&&s.play()}),t&&Hl(n,!0)}var ML={get duration(){return this.numPending&&Xl(),Yi(this.calculatedDuration)},get iterationDuration(){this.numPending&&Xl();let n=0;for(let{calculatedDuration:e,options:t}of this.tracks)n=Math.max(n,e+(t.delay||0));return Yi(n)},play(){this.isStopped||(this.state==="finished"&&Pw(this),this.isCancelled=!1,lx(this),po(this,(n,e)=>{is(n,e),n.play()}),Hl(this,!1,!0))},pause(){cx(this),po(this,n=>$u(this,n)),Hl(this)},complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null,this.js?.start(),po(this,n=>n.finish())},cancel(){this.isCancelling=this.isCancelled=!0,this.holdTime=null,this.startTime=0,this.tick(0),Gl(this),jp(this,"onCancel"),ux(this),this.isCancelling=!1,po(this,n=>{is(n),n.cancel()},!0),hx(this)},get time(){return this.isOffloaded&&this.tick(bt.now()),Yi(this.currentTime)},set time(n){Ew(this,fn(n),!0)},get speed(){return this.playbackSpeed},set speed(n){let e=this.playbackSpeed!==n&&this.driver;e&&this.updateTime(bt.now()),this.playbackSpeed=n,e&&Ew(this,this.currentTime),po(this,t=>t.playbackRate=n),Hl(this)},attachTimeline(n){return Yp.attach(this,n)},follow(n){this.unfollow||(this.unfollow=(this.driver?.stop(),n.observe(this)))}},bL={observe(){let n=this.scrollTimeline;this.scrollTimeline=void 0,this.canAccelerate=!1,n&&this.parent.follow(n)},get duration(){return this.isReady||Xl(),Yi(this.calculatedDuration)},get iterationDuration(){return this.duration+Yi(this.options.delay||0)},get time(){return this.parent.time},set time(n){this.parent.time=n},play(){this.parent.play()},pause(){this.parent.pause()},cancel(){this.parent.cancel()},attachTimeline(n){return this.parent.attachTimeline(n)}},Cw=(n,e)=>{let t=Object.getOwnPropertyDescriptors(e);for(let i in t)t[i].enumerable=!1;Object.defineProperties(n,t)},Rw,ya=()=>{Rw||(Rw=!0,Cw(Vl.prototype,ML),Cw(Ku.prototype,bL),Lx.retime=Aw)};function Nx(n,e){if(n)return typeof n=="function"?ql()?ca(n,e):"ease-out":oa(n)?Is(n):Array.isArray(n)?n.map(t=>Nx(t,e)||Ju.easeOut):Ju[n]}function Sa(n){return typeof n=="function"&&"applyToOptions"in n}var Iw=30,Dw=n=>!isNaN(parseFloat(n)),Lw={current:void 0},rm=class{constructor(e,t={}){this.canTrackVelocity=null,this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=bt.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=Dw(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,t){var i;return e==="change"?(this.addChangeSubscriber(t),()=>this.removeChangeSubscriber(t)):((i=this.events||(this.events={}))[e]||(i[e]=new Pl)).add(t)}addChangeSubscriber(e){var t;if(!this.events?.change&&!this.changeSubscriber)this.changeSubscriber=e;else{let r=(t=this.events||(this.events={})).change||(t.change=new Pl);this.changeSubscriber&&(r.add(this.changeSubscriber),this.changeSubscriber=void 0),r.add(e)}}removeChangeSubscriber(e){this.changeSubscriber===e?this.changeSubscriber=void 0:this.events?.change?.remove(e),this.stopIfUnobserved()}stopIfUnobserved(){Vt.read(()=>{!this.changeSubscriber&&!this.events?.change?.getSize()&&this.stop()})}clearListeners(){this.changeSubscriber=void 0;for(let e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e){this.passiveEffect?this.passiveEffect(e,this.boundUpdateAndNotify||(this.boundUpdateAndNotify=t=>this.updateAndNotify(t))):this.updateAndNotify(e)}setWithVelocity(e,t,i){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-i}jump(e,t=!0){t&&(this.updatedAt=bt.now(),this.stop()),this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,this.stopPassiveEffect?.()}dirty(){let{current:e,changeSubscriber:t}=this;t?t(e):this.events?.change?.notify(e)}addDependent(e){(this.dependents||(this.dependents=new Set)).add(e)}removeDependent(e){this.dependents?.delete(e)}updateAndNotify(e){let t=bt.now(),i=this.prev=this.current;if(this.updatedAt!==t&&(this.prevFrameValue=i,this.prevUpdatedAt=this.updatedAt),this.current=e,this.updatedAt=t,this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=Dw(e)),e!==i&&(this.dirty(),this.dependents))for(let r of this.dependents)r.dirty()}get(){Lw.current?.push(this);let e=this.animation?.liveValue?.();return e===void 0?this.current:e}getCurrent(){return this.current}getPrevious(){return this.prev}getVelocity(){let e=bt.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>Iw)return 0;let t=Math.min(this.updatedAt-this.prevUpdatedAt,Iw),{current:i,prevFrameValue:r}=this;return Uu(typeof i=="number"&&typeof r=="number"?i-r:parseFloat(i)-parseFloat(r),t)}start(e){return new Promise(t=>this.run(e,t))}run(e,t){this.stop(),this.hasAnimated=!0;let i=!1,r;r=e(()=>{i=!0,this.events?.animationComplete?.notify(),this.animation===r&&(this.animation=void 0),t?.()}),i||(this.animation=r),this.events?.animationStart?.notify()}stop(){this.animation&&(this.animation.stop(),this.events?.animationCancel?.notify()),this.animation=void 0}isAnimating(){return!!this.animation}destroy(){this.dependents?.clear(),this.events?.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect?.()}};function Ti(n,e){return new rm(n,e)}var Ox=(n,e)=>e==="zIndex"?!1:!!(typeof n=="number"||Array.isArray(n)||typeof n=="string"&&(ji.test(n)||n==="0")&&!n.startsWith("url("));function wL(n){let e=n[0];if(n.length===1)return!0;for(let t=0;t<n.length;t++)if(n[t]!==e)return!0}function Nw(n,e,t,i){let r=n[0];if(r===null)return!1;if(e==="display"||e==="visibility")return!0;let s=n[n.length-1],o=Ox(r,e),a=Ox(s,e);return!o||!a?!1:wL(n)||(t==="spring"||Sa(t))&&i}var TL={type:"spring",stiffness:500,damping:25,restSpeed:10},AL=n=>({type:"spring",stiffness:550,damping:n===0?2*Math.sqrt(550):30,restSpeed:10}),EL={type:"keyframes",duration:.8},CL={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},Ow=(n,{keyframes:e})=>e.length>2?EL:gi.has(n)?n.startsWith("scale")?AL(e[1]):TL:CL;function Fw(n,e){if(n?.inherit&&e){let{inherit:t,...i}=n;return{...e,...i}}return n}function Uw(n,e){let t=n?.[e]??n?.default??n;return t!==n?Fw(t,n):t}var RL=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed","out","mixer"]);function Bw(n){for(let e in n)if(!RL.has(e))return!0;return!1}function Fx(n){n.duration=0,n.type="keyframes"}function zw(n){n.autoplay??(n.autoplay=!0),n.delay??(n.delay=0),n.type??(n.type="keyframes"),n.repeat??(n.repeat=0),n.repeatDelay??(n.repeatDelay=0),n.repeatType??(n.repeatType="loop")}function PL(n,e){if(n===e)return!0;let t=0;for(let i in n){if(i!=="delay"&&i!=="times"&&!IL(n[i],e[i]))return!1;t++}for(let i in e)t--;return t===0}var IL=(n,e)=>n===e||Array.isArray(n)&&Array.isArray(e)&&n.length===e.length&&n.every((t,i)=>t===e[i]);function DL(n,e,t,i){let r={ease:"easeOut",...e,name:n,element:i,hasOnUpdate:!!e.onUpdate};r.onUpdate=r.onComplete=r.velocity=void 0,Bw(e)||Object.assign(r,Ow(n,{keyframes:t})),r.duration&&(r.duration=fn(r.duration)),r.repeatDelay&&(r.repeatDelay=fn(r.repeatDelay));let s=r.type===!1||r.duration===0&&!r.repeatDelay,o=!!(On.instantAnimations||On.skipAnimations||i?.shouldSkipAnimations||e.skipAnimations);return(s||o)&&Fx(r),r.allowFlatten=!e.type&&!e.ease,zw(r),{transition:e,base:r,isInstant:s,isSkipped:o,isLong:t.length>2,target:t[1]}}function LL(n){if(!("ease"in n)){let{ease:e}=n.base;n.ease=Es(e)?e:Cs(e)}return n.ease}function NL(n,e,t,i,r){let s=n.plans||(n.plans={}),o=s[e];return(!o||!PL(o.transition,t)||o.isLong!==i.length>2||o.target!==i[1]&&(o.target===0||i[1]===0)||o.base.element?.shouldSkipAnimations!==r?.shouldSkipAnimations)&&(o=s[e]=DL(e,t,i,r)),o}function kw(n,e){let{type:t,repeat:i=0,repeatType:r,pseudoElement:s}=n,{duration:o=300}=n;if(Sa(t))ql()&&({duration:o,ease:e}=t.applyToOptions({...n}));else if(t!==cr)return!1;let a=Nx(e==="anticipate"||e==="backInOut"||e==="circInOut"?Cs(e):e,o),l=Array.isArray(a);return[{duration:o,easing:l?"linear":a,fill:"both",iterations:i+1,direction:r==="reverse"?"alternate":"normal",pseudoElement:s},l?a:void 0]}function OL(n,e){let t=[...n];if(t[0]===null){let i=e.get();t[0]=i??t[t.length-1],i===void 0&&e.set(t[0])}return Qp(t),t}function FL(n,e){let{keyframes:t}=n,i=Math.abs(parseFloat(t[1])-parseFloat(t[0]))||100,r=[n.stiffness,n.damping,n.mass,n.duration,n.bounce,n.visualDuration,n.restDelta,n.restSpeed]+"",s=r+i;if(!e[s]){let o=ua(n,i,lr);e[s]={ease:o.ease,duration:fn(o.duration),type:cr,curve:r}}Object.assign(n,e[s])}function UL(n,e,t,i,r){let{options:s}=n,o=(l,c)=>{let{name:u,type:f,velocity:h,delay:d}=s,p=Nw(l,u,f,h);if(p||((On.instantAnimations||!d)&&n.update(Dl(l,s,c)),l[0]=l[l.length-1],Fx(s),s.repeat=0),s.finalKeyframe=c,s.keyframes=l,r&&p&&FL(s,r),p&&!n.composition&&vw(s)){Fp(s,cr);let{plan:_}=n,m=s.type===cr?_.waapi??(_.waapi=kw(s,_.base.ease)):kw(s,_.base.ease);if(n.isStopped||e.isStopped)return;if(m)try{return e.pool(n,t.owner.current,m)}catch{}}n.init()},a=i&&(i.KeyframeResolver||Wl);if(a){let l=new a(s.keyframes,o,s.name,t,i);n.resolver=l,l.scheduleResolve()}else o(OL(s.keyframes,t))}var sm=(n,e,t,i,r={},s,o,a,l)=>c=>{let u=n||{},f=Uw(r,e)||{},h=Array.isArray(i)?i:[null,i],d=NL(u,e,f,h,o),{base:p}=d,_=d.isSkipped?0:-((r.elapsed||0)-fn(f.delay||r.delay||0));if(p.from!==void 0&&(h[0]=p.from),(d.isSkipped||d.isInstant&&!_)&&!l&&t.get()!==void 0){let E=Dl(h,f);if(E!==void 0){Vt.update(()=>{t.set(E),f.onUpdate?.(E),c(),f.onComplete?.()});return}}let m="velocity"in f?f.velocity:t.getVelocity(),g=s?.(e,t,a),v=u.animation||(u.animation=new Vl(p.driver)),y=v.options;p.autoplay===!1&&(y.autoplay=!1),y.startTime??(y.startTime=p.startTime);let S=l||p.isSync?void 0:o,b={...p,element:S,ease:g?p.ease:LL(d),keyframes:h,times:f.times,delay:_,velocity:m,motionValue:t},{type:w}=b,x=g&&(w==="spring"||w===lr)&&!m&&(u.springs||(u.springs={})),M=v.add(b,t,d,c);return M.composition=g,UL(M,v,t,S,x),n||v.start(),M};var BL=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function zL(n){let e=BL.exec(n);if(!e)return[,];let[,t,i,r]=e;return[`--${t??i}`,r]}function Ux(n,e,t=1){let[i,r]=zL(n);if(!i)return;let s=window.getComputedStyle(e).getPropertyValue(i);if(s){let o=s.trim();return Nu(o)?parseFloat(o):o}return Nl(r)?Ux(r,e,t+1):r}var om=new Set(["width","height","top","left","right","bottom",...Zi]);var Dr=n=>!!(n&&n.getVelocity);var Vw={test:n=>n==="auto",parse:n=>n};var Gw=n=>e=>e.test(n);var kL=[Rp,ze,ho,Er,_b,gb,Vw],Bx=n=>kL.find(Gw(n));function Hw(n){return typeof n=="number"?n===0:n!==null?n==="none"||n==="0"||Ou(n):!0}var VL=new Set(["auto","none","0"]);function Ww(n,e,t){let i=0,r;for(;i<n.length&&!r;){let s=n[i];typeof s=="string"&&!VL.has(s)&&X_(s)&&(r=n[i]),i++}if(r&&t)for(let s of e)n[s]!==r&&(n[s]=Jp(t,r))}var am=class extends Wl{constructor(e,t,i,r,s){super(e,t,i,r,s,!0)}scheduleResolve(){if(this.canReadNow()&&(this.readKeyframes(),!this.needsMeasurement))return this.complete();super.scheduleResolve()}canReadNow(){let{unresolvedKeyframes:e,element:t,motionValue:i}=this,r=e[0]??i?.get();if(!t?.current||r===void 0)return!1;for(let s=0;s<e.length;s++)if(Cp(s?e[s]:r))return!1;return!0}readKeyframes(){let{unresolvedKeyframes:e,element:t,name:i}=this;if(!t?.current)return;super.readKeyframes();for(let u=0;u<e.length;u++){let f=e[u];if(typeof f=="string"&&(f=f.trim(),Nl(f))){let h=Ux(f,t.current);h!==void 0&&(e[u]=h),u===e.length-1&&(this.finalKeyframe=f)}}if(this.resolveNoneKeyframes(),!om.has(i)||e.length!==2)return;let[r,s]=e;if(typeof r=="number"&&typeof s=="number")return;let o=Bx(r),a=Bx(s),l=Cp(r),c=Cp(s);if(l!==c&&em[i]){this.needsMeasurement=!0;return}if(o!==a)if(xx(o)&&xx(a))for(let u=0;u<e.length;u++){let f=e[u];typeof f=="string"&&(e[u]=parseFloat(f))}else em[i]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){let{unresolvedKeyframes:e,name:t}=this,i=[];for(let r=0;r<e.length;r++)(e[r]===null||Hw(e[r]))&&i.push(r);i.length&&Ww(e,i,t)}measure(){let{element:e,name:t}=this;return em[t](window.getComputedStyle(e.current),()=>e.measureViewportBox())}measureInitialState(){let{element:e,unresolvedKeyframes:t,name:i}=this;if(!e?.current)return;i==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=this.measure(),t[0]=this.measuredOrigin;let r=t[t.length-1];r!==void 0&&this.motionValue?.jump(r,!1)}measureEndState(){let{element:e,unresolvedKeyframes:t}=this;if(!e?.current)return;this.motionValue?.jump(this.measuredOrigin,!1);let i=t.length-1,r=t[i];t[i]=this.measure(),r!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=r),this.resolveNoneKeyframes()}};function zx(n,e){let t=n[n.length-1];for(let i=1;i<=e;i++){let r=ra(0,e,i);n.push(Rr(t,1,r))}}var kx=[];function Vx(n){lm(n),kx.unshift(n)}function lm(n){Ts(kx,n)}function Gx(n){return kx.find(e=>e.test(n))}function cm(n,e,t={},i,r){ya();let s=[],{velocity:o,path:a}=t,l=r||{},c=t.reduceMotion??i?.shouldReduceMotion;a?.animateValues&&i&&(e={...e},a.animateValues(n,e,t,0,s));let u=!1,f=i?.current instanceof HTMLElement;if(f)for(let d in e)u||(u=gi.has(d));for(let d in e){if(d==="transition"||d==="transitionEnd")continue;let p=e[d];if(p===void 0)continue;let _=n(d),m=_.get();if(m!==void 0&&!_.isAnimating()&&!Array.isArray(p)&&p===m&&!o){Vt.update(()=>_.set(p));continue}_.run(sm(l,d,_,p,c&&om.has(d)?{type:!1}:t,Tw,i,u)),_.animation&&s.push(_.animation),f&&!(gi.has(d)||go.has(d)||d.startsWith("origin")||d.startsWith("transition"))&&rx(i.current,_)}r||l.animation?.start();let{transitionEnd:h}=e;if(h){let d=()=>Vt.update(()=>{for(let p in h)n(p).set(h[p])});s.length?Promise.all(s).then(d):d()}return s}function Xw(n,e,t,i,r){return cm(s=>{let o=n.getValue(s);if(!o){let a=e[s],l=GL(a)??n.readValue(s,a);o=n.getValue(s,l)}return o},e,t,i,r)}var Hx=(n,e,t,i,r,s)=>Xw(n.node(e),t,i,r,s);function GL(n){let e=Array.isArray(n)?n[0]:void 0;return e===null?void 0:e}var jl=new WeakMap;function um(n){return ia(n)&&"offsetHeight"in n&&!("ownerSVGElement"in n)}function eh(n){return ia(n)&&"ownerSVGElement"in n}var _i={};function Wx(n){return _i.current?.add(n),n}var th=n=>_i.current?_i.current.bind(n):n;function nh(n,e,t){if(n==null)return[];if(n instanceof EventTarget)return[n];if(typeof n=="string"){let i=e?e.current:_i.current?.root||document,r=t?.[n]??i.querySelectorAll(n);return r?Array.from(r):[]}return Array.from(n).filter(i=>i!=null)}var qw=()=>({min:0,max:0}),Yw=()=>({x:qw(),y:qw()});var HL={},jw=new Map;function WL(n){let e=jw.get(n);if(!e){let t={nodes:[],flush:()=>{let{nodes:i}=t;t.nodes=[];for(let r=0;r<i.length;r++)i[r].flush();t.nodes.length&&n(t.flush)}};jw.set(n,e=t)}return e}var hm=class{constructor(e=Vt.render,t){this.step=e,this.isSync=t,this.current=null,this.latestValues={},this.values=new Map,this.bindings={},this.pending=[],this.numPending=0,this.batch=WL(e)}set(e,t,i){this.unbind(e);let{latestValues:r,isSync:s,onChange:o}=this,a={render:i,value:t,onChange:void 0};if(this.bindings[e]=a,t){this.values.set(e,t);let l=t.get();l!==void 0&&(r[e]=l,i&&!this.isSilent&&this.schedule(i)),t.addChangeSubscriber(a.onChange=c=>{s&&Fn.isProcessing?i?.(c):(r[e]=c,o?.call(this,e),i&&this.schedule(i))})}else i&&this.schedule(i);return()=>{this.bindings[e]===a&&(this.unbind(e),this.values.delete(e))}}unbind(e){let t=this.bindings[e];if(!t)return;let{render:i}=t;if(this.stop(t),i)if(i.shared)this.schedule(i);else{let{pending:r}=this;for(let s=0;s<this.numPending;s++)r[s]===i&&(r[s]=r[--this.numPending])}this.bindings[e]=void 0}stop({value:e,onChange:t,stop:i}){t&&e.removeChangeSubscriber(t),i?.()}bindValue(e,t){this.bind?this.bind(this.current,this,e,t):this.set(e,t)}addValue(e,t){if(t===this.values.get(e))return;if(this.current)return this.bindValue(e,t);this.unbind(e),this.values.set(e,t);let i=t.get();i!==void 0&&(this.latestValues[e]=i)}removeValue(e){this.unbind(e),this.values.delete(e),delete this.latestValues[e]}getValue(e,t){let i=this.values.get(e);return!i&&t!==void 0&&(i=Ti(t??this.getDefaultValue?.(e),{owner:this}),this.addValue(e,i)),i}readValue(e,t){return this.latestValues[e]??(this.current&&this.read?.(this.current,e,t))}queue(e){let{pending:t,numPending:i}=this;for(let r=0;r<i;r++)if(t[r]===e)return;t[this.numPending++]=e}requestFlush(){if(this.isScheduled)return;this.isScheduled=!0;let{batch:e}=this;e.nodes.length||this.step(e.flush,!1,!0),e.nodes.push(this)}schedule(e){this.requestFlush(),this.queue(e)}flush(){this.isScheduled=!1,this.isAllPending&&(this.isAllPending=!1,this.queueAll());let{pending:e,numPending:t}=this;this.numPending=0;for(let i=0;i<t;i++)e[i]()}queueAll(e){let{bindings:t,latestValues:i}=this;for(let r in t){let s=t[r]?.render;s&&i[r]!==void 0&&(!e||e(r))&&this.queue(s)}}render(){this.current&&(this.isAllPending=!0,this.flush())}measureViewportBox(){return Yw()}getProps(){return HL}};function Zl(n,{step:e,sync:t,nodes:i,...r}={}){let s=new WeakMap,o=c=>{let u=i?.get(c);return u?.bind===n?u:s.get(c)},a=c=>{let u=o(c);return u||(u=new hm(e,t),u.current=c,u.bind=n,u.read=r.read,(i&&!i.has(c)?i:s).set(c,u)),u};return Object.assign((c,u)=>{let f=a(c),h=[];for(let d in u)h.push(n(c,f,d,u[d]));return()=>{for(let d of h)d()}},r,{get:(c,u)=>o(c)?.getValue(u),flush:c=>o(c)?.flush(),state:o,node:a})}var dm=(n,e,t)=>{let i=n.shared||(n.shared={});return i[e]||(i[e]=Object.assign(t(),{shared:!0}))},XL=/^(c[xy]|r[xy]?)$/,fm=(n,e)=>mo(n.latestValues[e],rs[e]||(XL.test(e)?ze:void 0)),qL={},YL=(n,e,t)=>{let i=dm(e,"transform",()=>{let o=[],a=h=>e.values?.get(h)?.isAnimating(),l=e.scheduleRender?void 0:o,{style:c}=n,u=n.ownerSVGElement!==void 0&&n.tagName!=="svg",f=()=>{zl.get(n)?.check();let{latestValues:h}=e;if(h.transform)return;let{transformTemplate:d}=e.getProps(),p=im(h,d?{}:qL,d,l),_=p==="none"&&c.transform&&c.transform!=="none"&&o.some(a);c.transform=_?"translateX(0px)":p,_&&e.schedule?.(f),u&&(c.transformOrigin||(c.transformOrigin="50% 50%"),c.transformBox||(c.transformBox=h.transformBox||e.getProps().style?.transformBox||"fill-box"))};return Object.assign(f,{keys:o})}),{keys:r}=i,s=t?Zi.indexOf(t):-1;if(s>=0&&!r.includes(t)){let o=r.length;for(;o&&Zi.indexOf(r[o-1])>s;)o--;r.splice(o,0,t)}return i},Xx=(n,e,t)=>gi.has(t)?YL(n,e,t):t.startsWith("origin")?dm(e,"origin",()=>()=>{n.style.transformOrigin=`${fm(e,"originX")??"50%"} ${fm(e,"originY")??"50%"} ${fm(e,"originZ")??0}`}):jL(n,e,t),jL=(n,e,t)=>{let i=go.has(t);return()=>{if(!i){let r=e.values?.get(t);r?.isAnimating()&&Bp.mark?.(n,r)}la(n,t,fm(e,t))}},ZL=(n,e,t,i)=>e.set(t,i,Xx(n,e,t)),Zw=n=>um(n)||eh(n),pm=(n,e)=>{if(gi.has(e))return rw(n,e);let t=getComputedStyle(n),i=aa(e)?t.getPropertyValue(e):t[e];return typeof i=="string"&&i.trim()||0},qx=Zl(ZL,{nodes:jl});function ih(n){return n.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}var Kw=["transform","opacity","clipPath","filter","offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function KL(n,e){if(!(e in n))return!1;let t=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(n),e)||Object.getOwnPropertyDescriptor(n,e);return t&&typeof t.set=="function"}var Yx=(n,{latestValues:e},t,i=t)=>{let r=KL(n,i);!r&&(i.startsWith("data")||i.startsWith("aria"))&&(i=ih(i));let s=rs[t]||rs[i];return r?()=>{n[i]=mo(e[t],rs[t])}:()=>{let o=mo(e[t],s);o==null?n.removeAttribute(i):n.setAttribute(i,String(o))}};var $L=n=>gi.has(n)||n.startsWith("origin")||aa(n),JL=(n,e,t)=>{let{latestValues:i}=e;return t.startsWith("path")&&!gi.has(t)?t==="pathOffset"?()=>{n.setAttribute("pathLength","1"),n.setAttribute("stroke-dashoffset",`${-i.pathOffset}`)}:dm(e,"dash",()=>()=>{let{pathLength:r=1,pathSpacing:s}=i;n.setAttribute("pathLength","1"),n.setAttribute("stroke-dasharray",`${r} ${s??1-Number(r)}`)}):t.startsWith("attr")?Yx(n,e,t,Jw(t)):t==="d"?()=>{let r=i.d?.replace(/path\(|["')]/g,"");r===void 0?n.removeAttribute(t):n.setAttribute(t,r)}:($L(t)||t in n.style&&!(t==="offset"&&n.tagName==="stop")?Xx:Yx)(n,e,t)},QL=(n,e,t,i)=>e.set(t,i,JL(n,e,t)),$w=(n,e)=>gi.has(e)?rs[e]?.default||0:aa(e)||Kw.includes(e)?pm(n,e)||n.getAttribute(ih(e))||0:(e=Jw(e),n.getAttribute(ih(e))??n.getAttribute(e)??void 0),jx=Zl(QL,{nodes:jl});function Jw(n){return n.replace(/^attr([A-Z])/,(e,t)=>t.toLowerCase())}function Qw({top:n,left:e,right:t,bottom:i}){return{x:{min:e,max:t},y:{min:n,max:i}}}function eT(n,e){if(!e)return n;let t=e({x:n.left,y:n.top}),i=e({x:n.right,y:n.bottom});return{top:t.y,left:t.x,bottom:i.y,right:i.x}}function tT(n,e){return Qw(eT(n.getBoundingClientRect(),e))}var eN=()=>(Object.assign(qx,{test:Zw,read:pm}),Object.assign(jx,{test:eh,read:$w}),[qx,jx]),tN=eN();function nN(){return tT(this.current)}function nT(n){let e=tN[eh(n)?1:0],t=jl.get(n)||e.node(n);return t.KeyframeResolver||(t.KeyframeResolver=am,t.measureViewportBox=nN,t.read||(t.read=e.read)),t}function Zx(n,e,t,i=nT(n),r){return _i.current?.track(n),cm(s=>i.getValue(s,null),e,t,i,r)}var Kx=Zl((n,e,t,i)=>e.set(t,i,(r=i.get())=>{n[t]=r}),{test:n=>ia(n),read:(n,e)=>{let t=n[e];return typeof t=="string"||typeof t=="number"?t:void 0},sync:!0});var rh=n=>typeof n=="number"?n:parseFloat(n);var sh=new Set,iT=({timestamp:n})=>{sh.forEach(e=>e.tick(n))},mm=class extends pa{constructor(e){super(),this.state="idle",this.startTime=0,this.currentTime=0,this.started=!1,this.hasNextTarget=!1,this.nextTarget=0,this.stop=()=>{this.state!=="idle"&&(this.teardown(),this.options.onStop?.())},this.options=e,this.factory=e.type,this.generator=this.factory(e);let{driver:t}=e;t&&(this.driver=t(i=>this.tick(i))),this.startTime=this.now(),this.state="running",this.driver?this.driver.start():(sh.size||Vt.update(iT,!0),sh.add(this))}setTarget(e,t){this.nextTarget=e,this.nextVelocity=t,this.hasNextTarget=!0}retarget(e,t){let{options:i,generator:r}=this;i.keyframes=e,i.velocity=t,this.startTime=this.now(),this.currentTime=0,r.retarget?r.retarget(e,t):this.generator=this.factory(i)}tick(e){let{options:t,hasNextTarget:i}=this,{delay:r=0,onUpdate:s,onPlay:o}=t;this.started||(this.startTime=Up(this.startTime,e));let a=Math.round(e-this.startTime)-r,l=this.currentTime=Math.max(0,a),c=this.generator.next(l),u=a<0?t.keyframes[0]:c.value;if(i){this.hasNextTarget=!1;let{keyframes:f}=t;f[0]=u,f[1]=this.nextTarget,this.retarget(f,this.nextVelocity??this.getGeneratorVelocity())}(i||!this.started)&&(this.started=!0,o?.()),this.state==="running"&&(s?.(u),c.done&&a>=0&&!i&&!this.hasNextTarget&&this.state==="running"&&(this.notifyFinished(),this.teardown(),this.state="finished",t.onComplete?.()))}getGeneratorVelocity(){return QM(this.generator,this.currentTime,this.options.velocity)}now(){return this.driver?this.driver.now():bt.now()}teardown(){this.state="idle",this.driver?this.driver.stop():(sh.delete(this),sh.size||ts(iT))}};var gm=n=>n.pointerType==="mouse"?typeof n.button!="number"||n.button<=0:n.isPrimary!==!1;var rT={x:!1,y:!1};function Kl(){return rT.x||rT.y}function _m(n,e){let t=nh(n),i=new AbortController,r={passive:!0,...e,signal:i.signal},s=Wx(()=>i.abort());return[t,r,s]}function iN(n){return!(n.pointerType==="touch"||Kl())}function $x(n,e,t={}){e=th(e);let[i,r,s]=_m(n,t);return i.forEach(o=>{let a=!1,l=!1,c,u=()=>{o.removeEventListener("pointerleave",p)},f=m=>{c&&(c(m),c=void 0),u()},h=m=>{a=!1,window.removeEventListener("pointerup",h),window.removeEventListener("pointercancel",h),l&&(l=!1,f(m))},d=()=>{a=!0,window.addEventListener("pointerup",h,r),window.addEventListener("pointercancel",h,r)},p=m=>{if(m.pointerType!=="touch"){if(a){l=!0;return}f(m)}},_=m=>{if(!iN(m))return;l=!1;let g=e(o,m);typeof g=="function"&&(c=g,o.addEventListener("pointerleave",p,r))};o.addEventListener("pointerenter",_,r),o.addEventListener("pointerdown",d,r)}),s}var Jx=(n,e)=>e?n===e?!0:Jx(n,e.parentElement):!1;var rN=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function sT(n){return rN.has(n.tagName)||n.isContentEditable===!0}var oh=new WeakSet;function oT(n){return e=>{e.key==="Enter"&&n(e)}}function Qx(n,e){n.dispatchEvent(new PointerEvent("pointer"+e,{isPrimary:!0,bubbles:!0}))}var aT=(n,e)=>{let t=!1,i=oT(()=>{t||oh.has(n)||(t=!0,Qx(n,"down"))}),r=oT(()=>{t&&(t=!1,Qx(n,"up"))});n.addEventListener("keydown",i,e),n.addEventListener("keyup",r,e),n.addEventListener("blur",()=>{n.removeEventListener("keydown",i),n.removeEventListener("keyup",r),t&&Qx(n,"cancel")},{...e,once:!0})};function sN(n){return gm(n)&&!Kl()}var lT=new WeakSet,oN=100,aN=8,cT=(n,e,t)=>Math.hypot(n.clientX-e.clientX,n.clientY-e.clientY)>t,uT=n=>n.preventDefault();function ev(n,e,t={}){e=th(e);let[i,r,s]=_m(n,t),o=new WeakMap,a=l=>{let c=l.currentTarget;if(!sN(l)||lT.has(l))return;t.stopPropagation&&lT.add(l);let{count:u=1,countTimeout:f=.3,hold:h=0,repeat:d}=t,p=bt.now(),_=fn(h),m=fn(f),g=o.get(c);g?.expire(cT(g.event,l,oN))?g=void 0:g&&(ts(g.expire),o.delete(c));let v=g?g.count+1:1,y=v>=u,S=y&&(h||d),b=!h,w=0,x;if(oh.add(c),g)x=g.handlers;else{let V=e(c,l);x=typeof V=="function"?{onComplete:V}:V||{}}y&&b&&x.onActive?.();let M=fn(d),E=_||M,A=p+E,I=!0,L=()=>{if(r.signal.aborted)return ts(L);let V=Math.min(1-(A-bt.now())/E,1);I&&V<1&&(V=0),I=!1,x.onHold?.(V),!(V<1)&&(b?x.onRepeat?.(++w):(b=!0,x.onActive?.()),d?(I=!0,A+=E=M):ts(L))},D={...r,capture:!0},F=(V,N)=>{if(gm(V))if(window.removeEventListener("pointerup",G,D),window.removeEventListener("pointercancel",W,D),window.removeEventListener("pointermove",B,D),c.removeEventListener("contextmenu",uT),ts(L),oh.delete(c),Kl()&&(N=!1),N&&!y){let P=bt.now(),re=ge=>{let Te=r.signal.aborted;if(Te||ge===!0||bt.now()-P>m)return ts(re),o.delete(c),Te||x.onComplete?.(V,{success:!1}),!0};o.set(c,{count:v,event:l,handlers:x,expire:re}),Vt.update(re,!0)}else x.onComplete?.(V,{success:N&&b})},G=V=>{F(V,c===window||c===document||t.useGlobalTarget||Jx(c,V.target))},W=V=>{F(V,!1)},B=V=>{gm(V)&&((d||!b)&&cT(l,V,aN)||u>1&&Kl())&&W(V)};window.addEventListener("pointerup",G,D),window.addEventListener("pointercancel",W,D),(S||u>1)&&window.addEventListener("pointermove",B,D),S&&(Vt.update(L,!0),c.addEventListener("contextmenu",uT,{...r,passive:!1}))};return i.forEach(l=>{(t.useGlobalTarget?window:l).addEventListener("pointerdown",a,r),um(l)&&(l.addEventListener("focus",()=>aT(l,r),r),!sT(l)&&!l.hasAttribute("tabindex")&&(l.tabIndex=0))}),s}function fT(n,e,t){let i=n.get(),r=null,s,o=typeof i=="string"?i.replace(/[\d.-]+(?:e[-+]?\d+)?/gi,""):void 0,a=u=>s(o?u+o:u),l=()=>n.events?.animationStart?.notify(),c=()=>{r&&(r.stop(),r=null),n.animation=void 0};if(n.attach((u,f)=>{s=f;let h=rh(u);if(r?.state==="running"){r.setTarget(h,t.velocity);return}let d=rh(n.get()),p=r?r.getGeneratorVelocity():n.getVelocity();if(c(),d===h)return;let _={keyframes:[d,h],velocity:p,restDelta:.001,restSpeed:.01,...t,onUpdate:a},m=r=new mm({..._,onPlay:l});n.animation=m,m.then(()=>{r===m&&(r=null,n.animation=void 0,n.events?.animationComplete?.notify())})},c),Dr(e)){let u=t.skipInitialAnimation===!0,f=_=>{u?(u=!1,n.jump(hT(_,o),!1)):n.set(hT(_,o))},h=e.on("change",f),d=e.get();rh(d)-rh(n.get())&&f(d);let p=n.on("destroy",h);return()=>{h(),p(),c()}}return c}function hT(n,e){return e?n+e:n}function _o(n,e){let t=Ti(Dr(n)?n.get():n);return dT(t,n,e),t}function dT(n,e,t){return fT(n,e,{...t,type:lr})}function ah(n,e,t){ya();let i=Dr(n)?n:Ti(n);return i.run(sm(void 0,"",i,e,t)),i.animation}function lh(n){return typeof n=="object"&&!Array.isArray(n)}function xm(n,e,t,i){return n==null?[]:typeof n=="string"&&lh(e)?nh(n,t,i):n instanceof NodeList?Array.from(n):Array.isArray(n)?n.filter(r=>r!=null):[n]}function pT(n,e,t){return n*(e+1)+t*e}function tv(n,e){if(e.has(n))return e.get(n);let[,t,i]=n.match(/^(.+?)([+-][\d.]+)$/)||[];return e.has(t)?Math.max(0,e.get(t)+parseFloat(i)):void 0}function mT(n,e,t,i){return typeof e=="number"?e:e.startsWith("-")||e.startsWith("+")?Math.max(0,n+parseFloat(e)):e==="<"?t:e.startsWith("<")?Math.max(0,t+parseFloat(e.slice(1))):tv(e,i)??n}function lN(n,e,t){for(let i=0;i<n.length;i++){let r=n[i];r.at>e&&r.at<t&&(Ts(n,r),i--)}}function _T(n,e,t,i,r,s){let o=gT.get(n);if(o===void 0){o=-1/0;for(let{at:a}of n)a>o&&(o=a)}o>r&&lN(n,r,s);for(let a=0;a<e.length;a++){let l=Rr(r,s,i[a]);l>o&&(o=l),n.push({value:e[a],at:l,easing:zu(t,a)})}gT.set(n,o)}var gT=new WeakMap;function xT(n,e,t=0){let i=e+1+e*t;for(let r=0;r<n.length;r++)n[r]=n[r]/i}function vT(n,e){return n.at===e.at?n.value===null?1:e.value===null?-1:0:n.at-e.at}var cN="easeInOut",uN=20;function MT(n,{defaultTransition:e={},...t}={},i,r,s){let o=e.duration||.3,a=new Map,l=new Map,c={},u=new Map,f=0,h=0,d=0,p=(g,v)=>{let y=v,S=b=>typeof b=="number"?v+b:mT(h,b,f,u);for(let b=0;b<g.length;b++){let w=g[b];if(typeof w=="string"){u.set(w,h);continue}else if(!Array.isArray(w)){let L=w.at===void 0?h:S(w.at);"sequence"in w?(f=h=L,h=p(w.sequence,L),f=L,y=Math.max(y,h)):u.set(w.name,L);continue}let[x,M,E={}]=w;E.at!==void 0&&(h=S(E.at));let A=0,I=(L,D,F,G=0,W=0)=>{let B=hN(L),{delay:V=0,times:N=fa(B),type:P=e.type||"keyframes",repeat:re,repeatType:ge,repeatDelay:Te=0,...Z}=D,{ease:ae=e.ease||"easeOut",duration:J}=D;F.mixer||(F.mixer=D.mixer);let ne=typeof V=="function"?V(G,W):V,te=B.length,le=Sa(P)?P:r?.[P||"keyframes"];if(te<=2&&le){let Ae=100;if(te===2&&pN(B)){let _e=B[1]-B[0];Ae=Math.abs(_e)}let we={...e,...Z};J!==void 0&&(we.duration=fn(J));let Ne=ua(we,Ae,le);ae=Ne.ease,J=Ne.duration}J??(J=o);let Ge=h+ne;N.length===1&&N[0]===0&&(N[1]=1);let he=N.length-B.length;if(he>0&&zx(N,he),B.length===1&&B.unshift(null),re&&typeof process<"u",re&&re<uN){let Ae=J>0?Te/J:0;J=pT(J,re,Te);let we=[...B],Ne=[...N];ae=Array.isArray(ae)?[...ae]:[ae];let _e=[...ae],Y=ge==="reverse"||ge==="mirror",Be=we,st=_e;Y&&(Be=[...we].reverse(),ge==="reverse"&&(st=[..._e].reverse().map($e=>typeof $e=="function"?sa($e):$e)));for(let $e=0;$e<re;$e++){let Re=Y&&$e%2===0,Ye=Re?Be:we,Je=Re?st:_e,z=($e+1)*(1+Ae);Ae>0&&(B.push(B[B.length-1]),N.push(z),ae.push("linear")),B.push(...Ye);for(let ke=0;ke<Ye.length;ke++)N.push(Ne[ke]+z),ae.push(ke===0?"linear":zu(Je,ke-1))}xT(N,re,Ae)}let Le=Ge+J;_T(F,B,ae,N,Ge,Le),A=Math.max(ne+J,A),d=Math.max(Le,d)};if(Dr(x)){let L=yT(x,l);I(M,E,ST("default",L))}else{let L=xm(x,M,i,c),D=L.length;for(let F=0;F<D;F++){M=M,E=E;let G=L[F],W=yT(G,l);for(let B in M)I(M[B],fN(E,B),ST(B,W),F,D)}}f=h,h+=A,y=Math.max(y,h)}return y};p(n,0),s&&(s.duration=d,s.labels=u);let{type:_,...m}=e;return l.forEach((g,v)=>{for(let y in g){let S=g[y];S.sort(vT);let b=[],w=[],x=[];for(let E=0;E<S.length;E++){let{at:A,value:I,easing:L}=S[E];b.push(I),w.push(ra(0,d,A)),x.push(L||"easeOut")}w[0]!==0&&(w.unshift(0),b.unshift(b[0]),x.unshift(cN)),w[w.length-1]!==1&&(w.push(1),b.push(null)),a.has(v)||a.set(v,{keyframes:{},transition:{}});let M=a.get(v);M.keyframes[y]=b,M.transition[y]={...m,duration:d,ease:x,times:w,mixer:S.mixer||e.mixer,...t}}}),a}function yT(n,e){return!e.has(n)&&e.set(n,{}),e.get(n)}function ST(n,e){return e[n]||(e[n]=[]),e[n]}function hN(n){return Array.isArray(n)?n:[n]}function fN(n,e){return n&&n[e]?{...n,...n[e]}:{...n}}var dN=n=>typeof n=="number",pN=n=>n.every(dN);function mN(n,e){return Dr(n)||typeof n=="number"||typeof n=="string"&&!lh(e)}function vm(n,e,t,i,r){let s=[];if(mN(n,e))s.push(ah(n,lh(e)&&e.default||e,t&&(t.default||t)));else{if(n==null)return s;let o=xm(n,e,i),a=o.length,l=r||{};for(let c=0;c<a;c++){let u=o[c],f=typeof t?.delay=="function"?{...t,delay:t.delay(c,a)}:t;u instanceof Element?s.push(...Zx(u,e,f,void 0,l)):s.push(...Hx(Gx(u)??Kx,u,e,f,void 0,l))}r||l.animation?.start()}return s}function bT(n,e,t,i){let r=[],s=n.map(c=>{if(Array.isArray(c)&&typeof c[0]=="function"){let u=c[0],f=Ti(0);return f.on("change",u),c.length===1?[f,[0,1]]:c.length===2?[f,[0,1],c[1]]:[f,c[1],c[2]]}return c}),o=MT(s,e,t,{spring:lr},i),a=e?.reduceMotion??e?.defaultTransition?.reduceMotion,l={};return o.forEach(({keyframes:c,transition:u},f)=>{r.push(...vm(f,c,{...u,reduceMotion:a},void 0,l))}),l.animation?.start(),r}var wT=0;function $l({repeat:n=0,repeatDelay:e=0,repeatType:t="loop",delay:i=0},r,s,o){let a=r+e,l=o===void 0;if(l){let c=Math.max(0,s-i);o=a&&c>0?Math.min(n,Math.ceil(c/a-1e-9)-1):0,s=Math.min(c-o*a,r)}return t!=="loop"&&o%2&&(s=r-s),[o,l?s:i+o*a+s]}function gN(n,e){let t=[...n],i=typeof t[0]=="function"?Math.max(1,t.length-1):2;return t[i]={...t[i],at:e},t}var TT=(n,e)=>e===void 0?n:{name:n,at:e};function AT(n){n.pause(),n.time=0,n.stop()}var ch=class n{constructor(e=[],t={},i){this.options=t,this.entries=[],this.repeatIndex=0,this.prevTime=0,this.markers=[],this.labels=new Map,this.totalDuration=0,this.isDirty=!1,this.isDone=!1,this.isRebuilding=!1,this.playbackSpeed=1,this.motionScope=_i.current,this.isKilled=!1,this.isWrapped=!1,this.stop=()=>{this.flush(),this.group?.stop()},ya(),this.isPaused=t.autoplay===!1,this.newFinished(),e.forEach(r=>this.add(r)),i?(this.isDirty=!1,this.isWrapped=!0,this.group=new Rl(i),this.watch()):(this.invalidate(),this.flush())}add(e,t){return e instanceof n&&e.adopt(this),this.push({item:e,at:t})}call(e,t){return this.push({item:e,at:t,marker:{name:"_m"+wT++,time:0,callback:e}})}addPause(e,t){return this.push({item:t||{},at:e,marker:{name:"_m"+wT++,time:0,callback:t,pause:!0}})}move(e,t){return this.entries.forEach(i=>{i.item===e&&(i.at=t)}),this.invalidate()}remove(e){return e instanceof n&&(e.parent=void 0),this.entries=this.entries.filter(t=>t.item!==e),this.invalidate()}clear(){return this.entries=[],this.invalidate()}getLabelTime(e){return this.flush(),this.labels.get(e)}seek(e){return this.time=this.resolve(e),this}playTo(e){let t=this.resolve(e),i=this.iterationDuration,r=this.time,[s]=$l(this.options,i,r),o=$l(this.options,i,t,s)[1],a=Math.abs(this.speed);return this.speed=o<r?-a:a,this.stopAt=t,this.clock||this.invalidate(),this.play(),this}reverse(){return this.speed=-this.speed,this.play(),this}get progress(){return this.duration?this.time/this.duration:0}set progress(e){this.time=e*this.duration}get time(){return this.active()?.time??0}set time(e){this.flush(),this.prevTime=e,this.group&&(this.group.time=e),this.repeatIndex=this.currentRepeat()}get speed(){return this.playbackSpeed}set speed(e){this.playbackSpeed=e,this.group&&(this.group.speed=e)}get duration(){return this.flush(),this.isWrapped?this.group.duration:this.totalDuration}get iterationDuration(){return this.flush(),this.isWrapped?this.group.iterationDuration:this.totalDuration}get state(){return this.active()?.state??"idle"}get startTime(){return this.active()?.startTime??null}play(){this.flush(),this.isPaused=!1,this.group?.play(),this.isDone&&(this.newFinished(),this.watch())}pause(){this.flush(),this.isPaused=!0,this.group?.pause()}cancel(){this.flush(),this.group?.cancel()}complete(){this.flush(),this.group?.complete()}attachTimeline(e){return Mx(),this.flush(),this.scrollTimeline=e,this.detachScroll=this.group?.attachTimeline(e),()=>{this.scrollTimeline=void 0,this.detachScroll?.()}}then(e,t){return this.finished.then(e,t)}active(){return this.flush(),this.group?.animations.length?this.group:void 0}push(e){return this.entries.push(e),this.invalidate()}invalidate(){return this.parent?this.parent.invalidate():this.isDirty||(this.isDirty=!0,queueMicrotask(()=>this.flush())),this}flush(){this.isDirty&&!this.parent&&!this.isKilled&&this.build()}adopt(e){this.group&&(AT(this.group),this.group=void 0),this.isDirty=!1,this.parent=e}build(){let e=this.isWrapped?this.group.iterationDuration:this.totalDuration;this.isDirty=!1,this.isWrapped=!1;let t=this.group,i=0;t&&(this.isRebuilding=!0,this.scrollTimeline?(this.detachScroll?.(),t.cancel()):(i=t.animations.length?t.time:0,AT(t)),this.isRebuilding=!1);let{defaultTransition:r,onComplete:s,onUpdate:o,onRepeat:a,onReverseComplete:l,autoplay:c,scope:u,...f}=this.options,h={};u?.reduceMotion!==void 0&&(h.reduceMotion=u.reduceMotion),u?.skipAnimations!==void 0&&(h.skipAnimations=u.skipAnimations),Object.assign(h,f);let d=new Map,p={},_=_i.current;_i.current=this.motionScope;let m;try{m=bT(this.toSequence(d),{defaultTransition:r,...h},u,p)}finally{_i.current=_}let g=p.labels,v=h.duration??p.duration,y=p.duration?v/p.duration:1;if(g.forEach((A,I)=>g.set(I,A*y)),this.markers=[],d.forEach((A,I)=>{A.time=g.get(I),g.delete(I),v=Math.max(v,A.time),this.markers.push(A)}),this.markers.sort((A,I)=>A.time-I.time),this.labels=g,this.totalDuration=v,this.clock=this.clockAnimation=void 0,this.markers.length||this.stopAt!==void 0||o||a){let A=this.clock=Ti(0);A.on("change",I=>A===this.clock&&this.onClock(I)),m.unshift(this.clockAnimation=ah(A,[0,v],{...h,duration:v,ease:"linear"}))}let S=this.group=new Rl(m),{delay:b=0,repeat:w=0,repeatDelay:x=0}=this.options,[M,E]=$l(this.options,e,i);i>b&&(i=$l(this.options,v,Math.min(E,v),M)[1]),this.isDone&&i<b+(w+1)*(v+x)-x&&this.newFinished(),this.scrollTimeline?this.detachScroll=S.attachTimeline(this.scrollTimeline):(S.speed=this.playbackSpeed,this.isPaused&&S.pause(),i&&(S.time=i)),this.repeatIndex=this.currentRepeat(),this.prevTime=i||-1,this.watch()}toSequence(e){return this.entries.map(({item:t,at:i,marker:r})=>r?(e.set(r.name,r),TT(r.name,i)):t instanceof n?{sequence:t.toSequence(e),at:i}:typeof t=="string"?TT(t,i):i===void 0?t:Array.isArray(t)?gN(t,i):{...t,at:i})}resolve(e){return this.flush(),typeof e=="number"?e:tv(e,this.labels)??this.time}currentRepeat(){return $l(this.options,this.totalDuration,this.clockAnimation?.time??0)[0]}onClock(e){let t=this.prevTime;if(this.prevTime=e,this.isRebuilding)return;let{onUpdate:i,onRepeat:r,repeatType:s="loop"}=this.options;i?.(e);let o=this.currentRepeat(),a=o>this.repeatIndex?1:-1;for(;o!==this.repeatIndex;){let l=this.speed>0==(s==="loop"||!(this.repeatIndex%2)),c=l?this.totalDuration:0;if(this.cross(t,c))return;this.repeatIndex+=a,r?.(),t=s==="loop"?l?-1:1/0:c}this.cross(t,e)}cross(e,t){if(e===t)return;let i=t>e,r=o=>i?o>e&&o<=t:o<e&&o>=t;this.stopAt!==void 0&&r(this.stopAt)&&(t=this.stopAt);let s=i?this.markers:[...this.markers].reverse();for(let o of s)if(r(o.time)&&(o.callback?.(i?1:-1),o.pause))return this.pauseAt(o.time);if(this.stopAt!==void 0&&r(this.stopAt))return this.pauseAt(this.stopAt),this.stopAt=void 0,!0}pauseAt(e){return this.pause(),this.time=$l(this.options,this.totalDuration,e,this.repeatIndex)[1],!0}watch(){let e=this.group;e.finished.then(()=>{if(e!==this.group||this.isDone)return;this.isDone=!0;let{onComplete:t,onReverseComplete:i}=this.options,r=this.speed<0&&i||t,s=this.resolveFinished;r?.(),s()})}newFinished(){this.isDone=!1,this.finished=new Promise(i=>{this.resolveFinished=i});let{scope:e}=this.options,t=this.motionScope?.add(()=>{this.isKilled=!0,this.stop()});e?.animations.push(this),this.finished.then(()=>{t?.(),e&&Ts(e.animations,this)})}};function _N(n){return Array.isArray(n)&&n.some(e=>Array.isArray(e)||e?.sequence)}function ET(n={}){let{scope:e,reduceMotion:t,skipAnimations:i}=n;function r(s,o,a){let l=_i.current?.transition,c={};t!==void 0&&(c.reduceMotion=t),i!==void 0&&(c.skipAnimations=i);let u;if(_N(s)){let f={...c,...o,scope:e};l&&(f.defaultTransition={...l,...f.defaultTransition}),f.reduceMotion=o?.reduceMotion??f.defaultTransition?.reduceMotion??t,u=new ch(s,f)}else{let{onComplete:f,...h}=a||{},d={...c,...l,...h},{onUpdate:p}=h,_=typeof s=="number"||typeof s=="string"&&(typeof o=="string"||Array.isArray(o))?[p||(()=>{}),Array.isArray(o)?o:[s,o],{...d,onUpdate:void 0}]:[s,o,d];u=new ch([_],{...c,onComplete:f,scope:e},vm(s,o,d,e))}return u}return r}var Jl=Object.assign(ET(),{addEffect:Vx,removeEffect:lm});wr.registerPlugin(pt);var uh={renta:[20,42.5,27.6],medida:[42.5,65.5,57],venta:[65.5,79.5,75.2],parques:[79.5,99,97]},nv=-.08,rv=1.5;function xN(n){let e=n.textContent.trim();return n.setAttribute("aria-label",e),n.textContent="",e.split(/\s+/).map((t,i,r)=>{let s=document.createElement("span");return s.className="pal",s.setAttribute("aria-hidden","true"),s.textContent=t,n.append(s),i<r.length-1&&n.append(" "),s})}var iv=n=>{for(let e of n)e.classList.toggle("llena",+wr.getProperty(e,"--r")>rv-.01)};function CT(n,{alCambiar:e}={}){let t=N=>n.querySelector(N),i=N=>[...n.querySelectorAll(N)],r={T:0},s=t(".hist__inicio h1"),o=t(".hist__inicio p"),a=t(".hist__pildora"),l=t(".hist__escena"),c=new Map(i("[data-palabras]").map(N=>[N,xN(N)])),u=[...c.values()].flat(),f=wr.timeline({defaults:{ease:"none"},onUpdate(){iv(u),e?.(r.T)},scrollTrigger:{trigger:n,start:"top top",end:()=>"+="+(n.offsetHeight-l.offsetHeight),scrub:.55}});pt.config({ignoreMobileResize:!0}),f.to(r,{T:Uo,duration:Uo},0);let h=(N,P,re=1.5)=>f.fromTo(c.get(N),{"--r":nv,y:16},{"--r":rv,y:0,duration:re,stagger:{amount:.9},immediateRender:!0},P),d=(N,P,re=1.2)=>f.to(c.get(N),{"--r":nv,y:-14,duration:re,stagger:{amount:.6}},P),p=(N,P,re=18)=>N&&f.fromTo(N,{autoAlpha:0,y:re},{autoAlpha:1,y:0,duration:1.2,ease:"power2.out",immediateRender:!0},P),_=(N,P,re=-14)=>N&&f.to(N,{autoAlpha:0,y:re,duration:.9,ease:"power1.in"},P),m=(N,P,re,ge=1)=>{let Te=t(`[data-velo=${N}]`);f.to(Te,{opacity:ge,duration:1.6},P),f.to(Te,{opacity:0,duration:1.4},re)};f.fromTo(c.get(s),{"--r":rv,y:0},{"--r":nv,y:-14,duration:1.6,stagger:{amount:.6},immediateRender:!0},3),f.set(s,{visibility:"hidden"},5.3),f.fromTo(o,{autoAlpha:1,y:0},{autoAlpha:0,y:-14,duration:1.1,immediateRender:!0},2.6);let g=(N,P,re,ge)=>{let Te=t(`[data-cap=${N}]`),Z=Te.querySelector("h2"),ae=[Te.querySelector(".hist__placa"),Te.querySelector("p"),Te.querySelector(".hist__etapas"),Te.querySelector(".hist__botones")].filter(Boolean);wr.set(Te,{autoAlpha:0}),f.set(Te,{autoAlpha:1},P-.05),h(Z,P),ae.forEach((J,ne)=>p(J,P+.2+ne*.35)),re&&(d(Z,re),ae.forEach(J=>_(J,re)),f.set(Te,{autoAlpha:0},re+2.2)),ge&&m(ge,P-.8,re+.2)};g("renta",23.6,30,"izq"),g("medida",46.6,63.6,"izq"),g("venta",69,76.8,"der"),g("parques",87,0,null),f.to(t("[data-velo=arriba]"),{opacity:1,duration:3},85);let v=t("[data-nota]");f.fromTo(v,{autoAlpha:0,y:22},{autoAlpha:1,y:0,duration:.9},33.6),f.to(v,{autoAlpha:0,y:-16,duration:.9},38.4);let y=i(".hist__nav a");y.forEach(N=>{let[P,re]=uh[N.dataset.ir];f.fromTo(N.querySelector("i"),{"--p":0},{"--p":1,duration:re-P},P)});let S=i(".hist__etapas li"),b=[44,47.2,48.8,54.4,57.6,60.2,63.4],w=null,x=N=>{N!==w&&(w=N,wr.to(a,{autoAlpha:N?1:0,y:N?0:24,duration:N?.7:.35,ease:"power2.out",overwrite:"auto"}))},M=N=>{w!==null&&x(N<1.4),y.forEach(P=>{let[re,ge]=uh[P.dataset.ir],Te=N>=re&&N<ge;P._v!==Te&&(P._v=Te,P.classList.toggle("activo",Te),Te?P.setAttribute("aria-current","true"):P.removeAttribute("aria-current"))}),S.forEach((P,re)=>{let ge=N>=b[re+1]?2:N>=b[re]?1:0;P._c!==ge&&(P._c=ge,P.className=ge===2?"hecha":ge?"ahora":"")})};f.eventCallback("onUpdate",()=>{iv(u),M(r.T),e?.(r.T)}),M(0);let E=N=>{let P=f.scrollTrigger;return P.start+(P.end-P.start)*N/Uo},A=null,I=()=>{A?.kill(),A=null},L=N=>{let P={y:scrollY},re=E(N),ge=Math.abs(re-P.y)/innerHeight;I(),A=wr.to(P,{y:re,duration:Math.min(9,Math.max(1.2,ge*1.15)),ease:"power1.inOut",onUpdate:()=>scrollTo({top:P.y,behavior:"instant"})})};["wheel","touchstart","keydown"].forEach(N=>addEventListener(N,I,{passive:!0})),i("[data-ir]").forEach(N=>N.addEventListener("click",P=>{P.preventDefault(),L(uh[N.dataset.ir][2])})),i(".hist__btn, .hist__pildora").forEach(N=>{$x(N,()=>(Jl(N,{scale:1.045},{type:"spring",stiffness:420,damping:18}),()=>Jl(N,{scale:1},{type:"spring",stiffness:420,damping:22}))),ev(N,()=>(Jl(N,{scale:.96},{type:"spring",stiffness:700,damping:30}),()=>Jl(N,{scale:1},{type:"spring",stiffness:420,damping:18})))});let D=()=>{n.classList.add("lista"),wr.set(a,{y:24}),wr.delayedCall(1.5,()=>x(r.T<1.4))},F=Ti(0),G=Ti(0),W=_o(F,{stiffness:60,damping:18}),B=_o(G,{stiffness:60,damping:18}),V={x:0,y:0,px:0,py:0,dentro:0,boton:!1};return matchMedia("(hover: hover) and (pointer: fine)").matches&&(n.addEventListener("pointermove",N=>{V.x=N.clientX/innerWidth*2-1,V.y=1-N.clientY/innerHeight*2,V.dentro=1,V.px=N.clientX,V.py=N.clientY,V.boton=!!N.target.closest?.("a, button"),F.set(V.x),G.set(V.y)},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{V.dentro=0,F.set(0),G.set(0)})),{est:r,tl:f,ir:L,presentar:D,quitar(){f.scrollTrigger?.kill(),f.kill(),n.querySelectorAll("[style]").forEach(N=>N.removeAttribute("style"))},punto:V,suave:()=>[W.get(),B.get()],fijar(N){f.scrollTrigger.disable(!1),f.progress(N/Uo),iv(u),M(N),wr.set(a,{autoAlpha:N<1.4?1:0,y:0})}}}var ym=(n,e)=>n==="D"?Zt+e:-Zt-e,vN=93,yN=[{t:"Acceso controlado",p:[0,9.6,sn],de:93.5},{t:"Patios y andenes",p:[ym("I",Sr[5]),.6,Bi(1)+11],de:94.4,min:560},{t:"Vialidad interna",p:[0,.6,-86],de:95.2,min:860},{t:"Oficinas",p:[ym("D",5),9.5,Bi(1)+1],de:96,min:860}],sv={D1:["Nave en renta","renta"],I1:["Nave en venta","venta"],I0:["Nave a la medida","medida"],D0:["Nave en renta","renta"],D2:["Nave a la medida","medida"],I2:["Nave en venta","venta"]};function RT(n,e,t){let i=n.querySelector(".hist__escena"),r=new j,s=new j,o=new j,a=(y,S="")=>{let b=document.createElement("div");return b.className="hist__pin "+S,b.textContent=y,b.setAttribute("aria-hidden","true"),i.append(b),b},l=yN.map(y=>({...y,e:a(y.t),k:0,v:0})),c=Object.keys(sv).map(y=>{let S=Bi(+y[1]),b=ym(y[0],0),w=ym(y[0],Fi);return{k:y,x0:Math.min(b,w),x1:Math.max(b,w),z0:S-Ui,z1:S,y:0,v:0,g:e.naves[y]}}),u=a("","hist__pin--nave"),f=_o(0,{stiffness:380,damping:30}),h=_o(0,{stiffness:380,damping:30}),d=_o(0,{stiffness:420,damping:24}),p=null,_=!1,m=0;function g(y){let S=t.punto;if(!S.dentro)return null;o.set(S.x,S.y,.5).unproject(y).sub(y.position).normalize(),s.copy(y.position);let b=null,w=1e9;for(let x of c){let M=0,E=1e9;for(let[A,I,L,D]of[[s.x,o.x,x.x0,x.x1],[s.y,o.y,0,eg],[s.z,o.z,x.z0,x.z1]]){let F=(L-A)/I,G=(D-A)/I;M=Math.max(M,Math.min(F,G)),E=Math.min(E,Math.max(F,G))}M<E&&M<w&&(w=M,b=x)}return b}i.addEventListener("click",y=>{p&&_&&!y.target.closest("a, button")&&t.ir(uh[sv[p.k][1]][2])});function v(y,S,b,w,x,M){_=y>vN;let E=_&&!t.punto.boton?g(b):null;E!==p&&(E&&(u.textContent=sv[E.k][0],m=u.offsetWidth,p||(f.jump(t.punto.px),h.jump(t.punto.py))),p=E,d.set(E?1:0),i.style.cursor=E?"pointer":""),E&&(f.set(t.punto.px),h.set(t.punto.py));let A=d.get();(A>.005||u._v)&&(u._v=A>.005,u.style.opacity=Xt(A*1.4),u.style.transform=`translate3d(${(f.get()-m/2).toFixed(1)}px, ${(h.get()-58+(1-A)*14).toFixed(1)}px, 0) scale(${(.75+.25*A).toFixed(3)})`);for(let I of c){let L=I===p?4.4:0;if(!I.y&&!I.v&&!L)continue;let D=Math.max(1,Math.ceil(M/.008)),F=M/D;for(let G=0;G<D;G++)I.v+=((L-I.y)*150-I.v*17)*F,I.y+=I.v*F;!L&&Math.abs(I.y)<.004&&Math.abs(I.v)<.01&&(I.y=I.v=0),y<80&&(I.y=I.v=0),I.g.position.y=I.y}for(let I of l){let L=y>I.de?1:0,D=Math.min(M,.03);if(I.v+=((L-I.k)*170-I.v*19)*D,I.k+=I.v*D,I.k<.01&&!L){I.on&&(I.on=!1,I.e.style.opacity=0);continue}I.on=!0,r.set(...I.p).project(b);let F=I.w||(I.w=I.e.offsetWidth),G=(r.x*.5+.5)*w,W=(.5-r.y*.5)*x,B=G<F/2+8||G>w-F/2-8||w<(I.min||0);I.e.style.opacity=B?0:Xt(I.k*1.6),I.e.style.transform=`translate3d(${(G-F/2).toFixed(1)}px, ${(W-46+(1-I.k)*16).toFixed(1)}px, 0) scale(${(.7+.3*I.k).toFixed(3)})`}}return{mover:v,get sobre(){return p?.k},cajas:c,fijar(y){for(let S of l)S.k=y>S.de?1:0,S.v=0}}}var Ki=document.querySelector(".hist"),Ai=Ki.querySelector(".hist__lienzo"),PT=Ki.dataset.base||"",hh=new URLSearchParams(location.search),SN=matchMedia("(prefers-reduced-motion: reduce)").matches&&!hh.has("fijo"),Ql=matchMedia("(max-width: 860px), (pointer: coarse)").matches,ov=()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}};(SN||!ov())&&Ki.classList.add("hist--simple");ov()||IT();var Lr=null;function IT(){if(Ki.classList.add("hist--simple","hist--sin3d"),matchMedia("(prefers-reduced-motion: reduce)").matches||Ki.querySelector(".hist__video"))return;let n=document.createElement("video");n.className="hist__video",n.muted=n.loop=n.autoplay=n.playsInline=!0,n.setAttribute("aria-hidden","true"),n.src=PT+"historia/recorrido.mp4",n.addEventListener("playing",()=>Ki.classList.add("hist--video"),{once:!0}),Ki.querySelector(".hist__foto")?.append(n),n.play().catch(()=>{})}function MN(n){if(hh.get("sombra")==="mano")return!1;let e=new _r(4,4,Li);e.compareFunction=Xc,e.minFilter=e.magFilter=nn;let t=new Pn(4,4,{depthTexture:e}),i=new Pn(1,1),r=new Uint8Array(4),s=n.getContext(),o=new Ha,a=new Rt(new fs(2,2),new Wt({uniforms:{s:{value:e}},depthTest:!1,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2DShadow s; void main(){ gl_FragColor = vec4(texture(s, vec3(0.5, 0.5, 0.3)), texture(s, vec3(0.5, 0.5, 0.8)), textureLod(s, vec3(0.5, 0.5, 0.3), 0.0), 1.0); }"}));return a.frustumCulled=!1,o.add(a),n.setRenderTarget(t),s.clearDepth(.5),n.clear(),s.clearDepth(1),n.setRenderTarget(i),n.render(o,new Gn),n.readRenderTargetPixels(i,0,0,1,1,r),n.setRenderTarget(null),t.dispose(),i.dispose(),e.dispose(),a.geometry.dispose(),a.material.dispose(),r[0]>200&&r[1]<60&&r[2]>200}async function bN(){let n=document.querySelector('link[rel="stylesheet"][href*="historia.css"]');n&&!n.sheet&&await new Promise(_e=>{n.addEventListener("load",_e),n.addEventListener("error",_e),setTimeout(_e,4e3)});let e=Ki.classList.contains("hist--simple");if(Lr=e?null:CT(Ki),!ov())return;await new Promise(_e=>setTimeout(_e,0));let{atlas:t,mascara:i}=await g1(PT);lt.uAtlas.value=t,lt.uMascara.value=i;let r=new bd({canvas:Ai,antialias:!0,powerPreference:"high-performance"});r.setClearColor(16777215,1),r.shadowMap.enabled=!0;let s=MN(r);r.shadowMap.type=s?Ro:s0,r.info.autoReset=!1;let o=Ql?2048:4096,a=new Ha,l=new Gn(36,1,.3,1200),c=new Lc(16777215,1);c.castShadow=!0,c.shadow.mapSize.set(o,o),c.shadow.bias=-6e-4,c.shadow.normalBias=.06,c.shadow.radius=Ql?1.6:2.2,a.add(c,c.target);let u=performance.now(),f=Z1(a,{fino:!Ql}),h=J1(f),d=e?null:RT(Ki,f,Lr),p=performance.now()-u,_=new Pn(8,8,{type:Ni,samples:0});lt.uReflejo.value=_.texture,lt.uReflejoF.value=1;let m=0,g=0,v=Math.min(devicePixelRatio||1,2),y=hh.has("fijo"),S=e?{sy:.02}:null,b=e?97:+(hh.get("T")||0),w=0,x=2560*1600,M=()=>{m=Ai.clientWidth,g=Ai.clientHeight;let _e=Math.min(v,Math.sqrt(x/(m*g)));r.setPixelRatio(_e),r.setSize(m,g,!1);let Y=Ai.width,Be=Ai.height;lt.uRes.value.set(Y,Be),_.setSize(Y>>1,Be>>1),l.aspect=m/g,w=1-un(.72,1.3,l.aspect),lt.uPix.value=_e,lt.uReticula.value.z=24*_e};M(),new ResizeObserver(()=>{(Ai.clientWidth!==m||Ai.clientHeight!==g)&&(M(),e&&Z(2e3))}).observe(Ai);let E=l.clone(),A=new j,I=new j,L=new j,D=new j,F=new Et;function G(){E.position.set(l.position.x,-l.position.y,l.position.z),l.matrixWorld.extractBasis(I,L,D),I.y*=-1,L.set(-L.x,L.y,-L.z),D.y*=-1,F.makeBasis(I,L,D),E.quaternion.setFromRotationMatrix(F),E.updateMatrixWorld(),E.projectionMatrix.copy(l.projectionMatrix),E.projectionMatrix.elements[9]*=-1,E.projectionMatrixInverse.copy(E.projectionMatrix).invert();let _e=lt.uReticula.value.w;lt.uReticula.value.w=0,lt.uEspejo.value=1;let Y=f.tapa.visible;f.suelo.visible=f.puntos.visible=f.tapa.visible=f.lejanos.visible=!1,r.shadowMap.autoUpdate=!1,r.setRenderTarget(_),r.clear(),r.render(a,E),r.setRenderTarget(null),lt.uReticula.value.w=_e,lt.uEspejo.value=0,f.suelo.visible=f.puntos.visible=!0,f.tapa.visible=Y,r.shadowMap.autoUpdate=!0}let W={x:0,y:0,f:0,lx:0,ly:0,lf:0},B=new j,V=new j,N=new j;function P(_e,Y){if(!Lr||y)return;let[Be,st]=Lr.suave(),$e=Math.hypot(_e.px-_e.tx,_e.py-_e.ty,_e.pz-_e.tz);l.matrixWorld.extractBasis(V,N,D),l.position.addScaledVector(V,Be*$e*.011).addScaledVector(N,st*$e*.007),l.position.y=Math.max(l.position.y,.6),l.lookAt(_e.tx,_e.ty,_e.tz),l.updateMatrixWorld();let Re=Lr.punto;B.set(Re.x,Re.y,.5).unproject(l).sub(l.position).normalize();let Ye=1-Math.exp(-Y*9),Je=0,z=0;if(Re.dentro&&B.y<-.03){let ke=-l.position.y/B.y,Ze=l.position.x+B.x*ke,Ve=l.position.z+B.z*ke;ke<170&&(W.f<.02&&(W.x=Ze,W.y=Ve),W.x+=(Ze-W.x)*Ye,W.y+=(Ve-W.y)*Ye,Je=1)}if(W.f+=(Je-W.f)*Ye,lt.uPuntero.value.set(W.x,W.y,W.f,2.3+l.position.y*.045),Re.dentro&&f.letras.malla.visible&&B.z<-.1){let ke=(gg-.4-l.position.z)/B.z,Ze=l.position.x+B.x*ke,Ve=l.position.y+B.y*ke;ke>0&&Ve>0&&Ve<8&&Math.abs(Ze)<16&&(W.lf<.02&&(W.lx=Ze,W.ly=Ve),W.lx+=(Ze-W.lx)*Ye,W.ly+=(Ve-W.ly)*Ye,z=1)}W.lf+=(z-W.lf)*Ye,f.letras.u.uRaton.value.set(W.lx,W.ly,W.lf,0)}let re=performance.now(),ge=0,Te=y||e?1:0;function Z(_e,Y=null){let Be=Y??(Lr&&!y?Lr.est.T:b),st=_e/1e3,$e=Xt(st-ge,0,.1);ge=st;let{c:Re,a:Ye}=h.aplicar(Be,st,w);S&&(Object.assign(Re,S),Object.assign(Ye,S),S.b0&&lt.uBruma.value.set(Ye.b0,Ye.b1,0,0),S.fw&&(lt.uFoco.value.set(Ye.fx,Ye.fz,Ye.fw,Ye.fl),lt.uFocoF.value.set(Ye.ff,Ye.fs))),Te<1&&Y===null&&(Te=Xt((_e-re-150)/2300)),f.letras.u.uForma.value=Te,w&&g<720&&(Re.sy+=.045*w),l.position.set(Re.px,Re.py,Re.pz),l.lookAt(Re.tx,Re.ty,Re.tz),l.fov=Re.fov,Re.sx||Re.sy?l.setViewOffset(m,g,-Re.sx*m,-Re.sy*g,m,g):l.clearViewOffset(),l.updateProjectionMatrix(),l.updateMatrixWorld(),P(Re,$e),l.getWorldDirection(A);let Je=Math.hypot(A.x,A.z)||1,z=lt.uReticula.value;z.x=Math.round(-Math.atan2(A.x,-A.z)*Ai.height*.9)+Ai.width/2,z.y=Math.round(-A.y*Ai.height*.9)+Ai.height/2;let ke=Mr(Ql?50:76,Math.hypot(Re.tx-Re.px,Re.tz-Re.pz),lt.uAltura.value);f.puntos.userData.centro.set(l.position.x+A.x/Je*ke,l.position.z+A.z/Je*ke),f.lejanos.visible=lt.uAltura.value>.56;let Ze=Ye.os,Ve=2*Ze/o;c.target.position.set(Math.round(Ye.ox/Ve)*Ve,0,Math.round(Ye.oz/Ve)*Ve),c.position.copy(c.target.position).addScaledVector(lt.uSol.value,Ze*2.1);let pe=c.shadow.camera;pe.right!==Ze&&(pe.left=pe.bottom=-Ze,pe.right=pe.top=Ze,pe.near=5,pe.far=Ze*4.2,pe.updateProjectionMatrix()),r.info.reset(),Ql?lt.uReflejoF.value=0:lt.uReflejoF.value>.01&&G(),r.render(a,l),d?.mover(Be,st,l,m,g,$e)}let ae=14,J=-90,ne=0,te=!0,le=0,Ge=!0,he=0,Le=Math.min(v,Ql?1.2:1),Ae=v,we=_e=>_e>30&&_e<37,Ne=_e=>{if(!te){ne=0;return}if(ne){let Y=_e-ne;if(Y<120&&++J>0)if(ae+=(Y-ae)*.05,Ge&&J>60&&ae>21.5){if(v>Le)le||(le=ae),v=Math.max(Le,v*.86);else if(Ge=!1,we(ae)&&we(le))v=Ae;else return ne=_e,void Z(_e);J=-30,ae=15,M()}else Ge&&v<Ae&&he<3&&J>200&&ae<17.6&&(he++,v=Math.min(Ae,v/.86),J=-30,ae=15,M())}ne=_e,Z(_e)};Ai.addEventListener("webglcontextlost",_e=>_e.preventDefault()),Ai.addEventListener("webglcontextrestored",()=>{M()}),new IntersectionObserver(([_e])=>{te=_e.isIntersecting},{rootMargin:"80px"}).observe(Ki.querySelector(".hist__escena")),window.__hist={U:lt,mundo:f,guion:h,r,cam:l,ui:Lr,FIN:Uo,etiquetas:d,dibujar:Z,ir(_e,Y=2e3,Be=null){return y=!0,Te=1,b=_e,S=Be,r.setAnimationLoop(null),Ki.classList.add("lista","fija"),Lr?.fijar(_e),d?.fijar(_e),Z(Y-16),Z(Y),r.info.render.triangles},info:()=>({tri:r.info.render.triangles,llamadas:r.info.render.calls,mundo:Math.round(p),dpr:+v.toFixed(2),sombra:s?"equipo":"mano",ms:+ae.toFixed(1),W:m,H:g}),listo:!1};for(let _e of[36,50,62,73,16,97,0])Z(0,_e);re=performance.now(),ge=0,window.__hist.listo=!0,y||e?y?window.__hist.ir(b,+hh.get("fijo")||2e3):(Z(2e3),Ki.classList.add("lista")):(Lr.presentar(),r.setAnimationLoop(Ne))}bN().catch(n=>{console.error(n),window.__error=String(n.stack||n),Lr?.quitar(),IT()});
