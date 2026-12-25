var Ch=0,Kl=1,Rh=2;var Ki=1,Ih=2,Ls=3,Ri=0,Yt=1,zt=2,Zi=0,Ns=1,Cr=2,Zl=3,Yl=4,Ph=5;var Yi=100,Dh=101,Lh=102,Nh=103,Fh=104,Bh=200,Uh=201,Oh=202,Gh=203,ql=204,Ql=205,Hh=206,Vh=207,kh=208,zh=209,Wh=210,Xh=211,Jh=212,Kh=213,Zh=214,ba=0,Aa=1,Ta=2,vs=3,Ea=4,wa=5,Ca=6,Ra=7,co=0,Yh=1,qh=2,Kn=0,jl=1,$l=2,ec=3,tc=4,nc=5,ic=6,sc=7;var rc=300,ui=301,Ii=302,Rr=303,Ir=304,Ia=1e3,Vn=1001,Pa=1002,Dt=1003,ho=1004;var ac=1005;var Zt=1006,Qh=1007;var qi=1008;var un=1009,oc=1010,lc=1011,Fs=1012,uo=1013,Nn=1014,cn=1015,Fn=1016,fo=1017,po=1018,Qi=1020,cc=35902,hc=35899,uc=1021,dc=1022,Bn=1023,Wn=1026,Zn=1027,mo=1028,go=1029,Pi=1030,_o=1031;var xo=1033,Pr=33776,Dr=33777,Lr=33778,Nr=33779,vo=35840,Mo=35841,yo=35842,So=35843,bo=36196,Ao=37492,To=37496,Eo=37488,wo=37489,Fr=37490,Co=37491,Ro=37808,Io=37809,Po=37810,Do=37811,Lo=37812,No=37813,Fo=37814,Bo=37815,Uo=37816,Oo=37817,Go=37818,Ho=37819,Vo=37820,ko=37821,zo=36492,Wo=36494,Xo=36495,Jo=36283,Ko=36284,Br=36285,Zo=36286;var sr=2300,Da=2301,Ma=2302,Bl=2303,Ul=2400,Ol=2401,Gl=2402;var jh=3200;var Yo=0,$h=1,di="",gn="srgb",ki="srgb-linear",rr="linear",yt="srgb";var ya=7680;var eu=519,tu=512,nu=513,iu=514,fc=515,su=516,ru=517,pc=518,mc=519,au=35044;var gc="300 es",Sn=2e3,Ms=2001;function xd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var vd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(vd.Float16Array=Float16Array);function Md(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ou(){let i=ys("canvas");return i.style.display="block",i}var Kc={},Ss=null;function _c(...i){let e="THREE."+i.shift();Ss?Ss("log",e,...i):console.log(e,...i)}function lu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=lu(i);let e="THREE."+i.shift();if(Ss)Ss("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ze(...i){i=lu(i);let e="THREE."+i.shift();if(Ss)Ss("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function kn(...i){let e=i.join(" ");e in Kc||(Kc[e]=!0,Ye(...i))}function cu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var hu={[ba]:ba,[Ta]:Ca,[Ea]:Ea,[vs]:wa,[Aa]:Aa,[Ca]:Ta,[Ra]:Ra,[wa]:vs},Xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cl=Math.PI/180,La=180/Math.PI;function Bs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function yd(i,e){return(i%e+e)%e}function hl(i,e,t){return(1-t)*i+t*e}function qo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function xc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=xc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function bd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=xc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ac=class Ac{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ac.prototype.isVector2=!0;var oe=Ac,Ut=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],m=r[a+2],S=r[a+3];if(d!==S||l!==u||c!==f||h!==m){let p=l*u+c*f+h*m+d*S;p<0&&(u=-u,f=-f,m=-m,S=-S,p=-p);let g=1-o;if(p<.9995){let v=Math.acos(p),E=Math.sin(v);g=Math.sin(g*v)/E,o=Math.sin(o*v)/E,l=l*g+u*o,c=c*g+f*o,h=h*g+m*o,d=d*g+S*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+m*o,d=d*g+S*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*d+l*f-c*u,e[t+1]=l*m+h*u+c*d-o*f,e[t+2]=c*m+h*f+o*u-l*d,e[t+3]=h*m-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Tc=class Tc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ul.copy(this).projectOnVector(e),this.sub(ul)}reflect(e){return this.sub(ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tc.prototype.isVector3=!0;var R=Tc,ul=new R,Zc=new Ut,Ec=class Ec{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],S=s[0],p=s[3],g=s[6],v=s[1],E=s[4],A=s[7],w=s[2],T=s[5],_=s[8];return r[0]=a*S+o*v+l*w,r[3]=a*p+o*E+l*T,r[6]=a*g+o*A+l*_,r[1]=c*S+h*v+d*w,r[4]=c*p+h*E+d*T,r[7]=c*g+h*A+d*_,r[2]=u*S+f*v+m*w,r[5]=u*p+f*E+m*T,r[8]=u*g+f*A+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=t*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/m;return e[0]=d*S,e[1]=(s*c-h*n)*S,e[2]=(o*n-s*a)*S,e[3]=u*S,e[4]=(h*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=f*S,e[7]=(n*l-c*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dl.makeScale(e,t)),this}rotate(e){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dl.makeRotation(-e)),this}translate(e,t){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ec.prototype.isMatrix3=!0;var $e=Ec,dl=new $e,Yc=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qc=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ad(){let i={enabled:!0,workingColorSpace:ki,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===yt&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ki]:{primaries:e,whitePoint:n,transfer:rr,toXYZ:Yc,fromXYZ:qc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:Yc,fromXYZ:qc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),i}var ut=Ad();function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var is,Na=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{is===void 0&&(is=ys("canvas")),is.width=e.width,is.height=e.height;let s=is.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=is}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ys("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=oi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(oi(t[n]/255)*255):t[n]=oi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Td=0,bs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fl(s[a].image)):r.push(fl(s[a]))}else r=fl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function fl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var Ed=0,pl=new R,en=class i extends Xn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vn,s=Vn,r=Zt,a=qi,o=Bn,l=un,c=i.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Bs(),this.name="",this.source=new bs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pl).x}get height(){return this.source.getSize(pl).y}get depth(){return this.source.getSize(pl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ia:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case Pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ia:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case Pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=rc;en.DEFAULT_ANISOTROPY=1;var wc=class wc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=dt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],S=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-S)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+S)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,A=(f+1)/2,w=(g+1)/2,T=(h+u)/4,_=(d+S)/4,M=(m+p)/4;return E>A&&E>w?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=_/n):A>w?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=T/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=M/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-m)*(p-m)+(d-S)*(d-S)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(d-S)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wc.prototype.isVector4=!0;var gt=wc,Fa=class extends Xn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new en({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new bs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Fa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ar=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ba=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var lo=class lo{constructor(e,t,n,s,r,a,o,l,c,h,d,u,f,m,S,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,f,m,S,p)}set(e,t,n,s,r,a,o,l,c,h,d,u,f,m,S,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=m,g[11]=S,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ss.setFromMatrixColumn(e,0).length(),r=1/ss.setFromMatrixColumn(e,1).length(),a=1/ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,m=o*h,S=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=u-S*c,t[9]=-o*l,t[2]=S-u*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,m=c*h,S=c*d;t[0]=u+S*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=S+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,m=c*h,S=c*d;t[0]=u-S*o,t[4]=-a*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=S-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,m=o*h,S=o*d;t[0]=l*h,t[4]=m*c-f,t[8]=u*c+S,t[1]=l*d,t[5]=S*c+u,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,m=o*l,S=o*c;t[0]=l*h,t[4]=S-u*d,t[8]=m*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+m,t[10]=u-S*d}else if(e.order==="XZY"){let u=a*l,f=a*c,m=o*l,S=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+S,t[5]=a*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*h,t[10]=S*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wd,e,Cd)}lookAt(e,t,n){let s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),xi.crossVectors(n,pn),xi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),xi.crossVectors(n,pn)),xi.normalize(),Jr.crossVectors(pn,xi),s[0]=xi.x,s[4]=Jr.x,s[8]=pn.x,s[1]=xi.y,s[5]=Jr.y,s[9]=pn.y,s[2]=xi.z,s[6]=Jr.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],S=n[6],p=n[10],g=n[14],v=n[3],E=n[7],A=n[11],w=n[15],T=s[0],_=s[4],M=s[8],P=s[12],C=s[1],L=s[5],G=s[9],N=s[13],H=s[2],V=s[6],W=s[10],X=s[14],O=s[3],q=s[7],ie=s[11],be=s[15];return r[0]=a*T+o*C+l*H+c*O,r[4]=a*_+o*L+l*V+c*q,r[8]=a*M+o*G+l*W+c*ie,r[12]=a*P+o*N+l*X+c*be,r[1]=h*T+d*C+u*H+f*O,r[5]=h*_+d*L+u*V+f*q,r[9]=h*M+d*G+u*W+f*ie,r[13]=h*P+d*N+u*X+f*be,r[2]=m*T+S*C+p*H+g*O,r[6]=m*_+S*L+p*V+g*q,r[10]=m*M+S*G+p*W+g*ie,r[14]=m*P+S*N+p*X+g*be,r[3]=v*T+E*C+A*H+w*O,r[7]=v*_+E*L+A*V+w*q,r[11]=v*M+E*G+A*W+w*ie,r[15]=v*P+E*N+A*X+w*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],S=e[7],p=e[11],g=e[15],v=l*f-c*u,E=o*f-c*d,A=o*u-l*d,w=a*f-c*h,T=a*u-l*h,_=a*d-o*h;return t*(S*v-p*E+g*A)-n*(m*v-p*w+g*T)+s*(m*E-S*w+g*_)-r*(m*A-S*T+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],S=e[13],p=e[14],g=e[15],v=t*o-n*a,E=t*l-s*a,A=t*c-r*a,w=n*l-s*o,T=n*c-r*o,_=s*c-r*l,M=h*S-d*m,P=h*p-u*m,C=h*g-f*m,L=d*p-u*S,G=d*g-f*S,N=u*g-f*p,H=v*N-E*G+A*L+w*C-T*P+_*M;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/H;return e[0]=(o*N-l*G+c*L)*V,e[1]=(s*G-n*N-r*L)*V,e[2]=(S*_-p*T+g*w)*V,e[3]=(u*T-d*_-f*w)*V,e[4]=(l*C-a*N-c*P)*V,e[5]=(t*N-s*C+r*P)*V,e[6]=(p*A-m*_-g*E)*V,e[7]=(h*_-u*A+f*E)*V,e[8]=(a*G-o*C+c*M)*V,e[9]=(n*C-t*G-r*M)*V,e[10]=(m*T-S*A+g*v)*V,e[11]=(d*A-h*T-f*v)*V,e[12]=(o*P-a*L-l*M)*V,e[13]=(t*L-n*P+s*M)*V,e[14]=(S*E-m*w-p*v)*V,e[15]=(h*w-d*E+u*v)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,S=a*h,p=a*d,g=o*d,v=l*c,E=l*h,A=l*d,w=n.x,T=n.y,_=n.z;return s[0]=(1-(S+g))*w,s[1]=(f+A)*w,s[2]=(m-E)*w,s[3]=0,s[4]=(f-A)*T,s[5]=(1-(u+g))*T,s[6]=(p+v)*T,s[7]=0,s[8]=(m+E)*_,s[9]=(p-v)*_,s[10]=(1-(u+S))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ss.set(s[0],s[1],s[2]).length(),o=ss.set(s[4],s[5],s[6]).length(),l=ss.set(s[8],s[9],s[10]).length();r<0&&(a=-a),wn.copy(this);let c=1/a,h=1/o,d=1/l;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=d,wn.elements[9]*=d,wn.elements[10]*=d,t.setFromRotationMatrix(wn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Sn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),m,S;if(l)m=r/(a-r),S=a*r/(a-r);else if(o===Sn)m=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Ms)m=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Sn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),m,S;if(l)m=1/(a-r),S=a/(a-r);else if(o===Sn)m=-2/(a-r),S=-(a+r)/(a-r);else if(o===Ms)m=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};lo.prototype.isMatrix4=!0;var ct=lo,ss=new R,wn=new ct,wd=new R(0,0,0),Cd=new R(1,1,1),xi=new R,Jr=new R,pn=new R,Qc=new ct,jc=new Ut,Dn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jc.setFromEuler(this),this.setFromQuaternion(jc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rd=0,$c=new R,rs=new Ut,ni=new ct,Kr=new R,Ys=new R,Id=new R,Pd=new Ut,eh=new R(1,0,0),th=new R(0,1,0),nh=new R(0,0,1),ih={type:"added"},Dd={type:"removed"},as={type:"childadded",child:null},ml={type:"childremoved",child:null},gl=!0,_l=!0,on=class i extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new Dn,n=new Ut,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new $e}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=gl,this.matrixWorldAutoUpdate=_l,this.matrixWorldNeedsUpdate=!1,this.layers=new or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.multiply(rs),this}rotateOnWorldAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.premultiply(rs),this}rotateX(e){return this.rotateOnAxis(eh,e)}rotateY(e){return this.rotateOnAxis(th,e)}rotateZ(e){return this.rotateOnAxis(nh,e)}translateOnAxis(e,t){return $c.copy(e).applyQuaternion(this.quaternion),this.position.add($c.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(eh,e)}translateY(e){return this.translateOnAxis(th,e)}translateZ(e){return this.translateOnAxis(nh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Kr.copy(e):Kr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Ys,Kr,this.up):ni.lookAt(Kr,Ys,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(ni),this.quaternion.premultiply(rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ih),as.child=e,this.dispatchEvent(as),as.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dd),ml.child=e,this.dispatchEvent(ml),ml.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ih),as.child=e,this.dispatchEvent(as),as.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,e,Id),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,Pd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_l}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_l=e}};on.DEFAULT_UP=new R(0,1,0);var Bt=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ld={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let S of e.hand.values()){let p=t.getJointPose(S,n),g=this._getHandJoint(c,S);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ld)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},Ui={h:0,s:0,l:0};function xl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=yd(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=xl(a,r,e+1/3),this.g=xl(a,r,e),this.b=xl(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=gn){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){let n=uu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}copyLinearToSRGB(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return ut.workingToColorSpace($t.copy(this),e),Math.round(dt($t.r*255,0,255))*65536+Math.round(dt($t.g*255,0,255))*256+Math.round(dt($t.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace($t.copy(this),t);let n=$t.r,s=$t.g,r=$t.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=gn){ut.workingToColorSpace($t.copy(this),e);let t=$t.r,n=$t.g,s=$t.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Cn),this.setHSL(Cn.h+e,Cn.s+t,Cn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Cn),e.getHSL(Ui),Cn.s===0&&(Cn.h=Ui.h),Ui.s===0&&(Ui.h=Cn.h);let n=hl(Cn.h,Ui.h,t),s=hl(Cn.s,Ui.s,t),r=hl(Cn.l,Ui.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new qe;qe.NAMES=uu;var lr=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rn=new R,ii=new R,vl=new R,si=new R,os=new R,ls=new R,sh=new R,Ml=new R,yl=new R,Sl=new R,bl=new gt,Al=new gt,Tl=new gt,cr=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Rn.subVectors(e,t),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Rn.subVectors(s,t),ii.subVectors(n,t),vl.subVectors(e,t);let a=Rn.dot(Rn),o=Rn.dot(ii),l=Rn.dot(vl),c=ii.dot(ii),h=ii.dot(vl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(a,si.y),l.addScaledVector(o,si.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return bl.setScalar(0),Al.setScalar(0),Tl.setScalar(0),bl.fromBufferAttribute(e,t),Al.fromBufferAttribute(e,n),Tl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(bl,r.x),a.addScaledVector(Al,r.y),a.addScaledVector(Tl,r.z),a}static isFrontFacing(e,t,n,s){return Rn.subVectors(n,t),ii.subVectors(e,t),Rn.cross(ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Rn.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;os.subVectors(s,n),ls.subVectors(r,n),Ml.subVectors(e,n);let l=os.dot(Ml),c=ls.dot(Ml);if(l<=0&&c<=0)return t.copy(n);yl.subVectors(e,s);let h=os.dot(yl),d=ls.dot(yl);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(os,a);Sl.subVectors(e,r);let f=os.dot(Sl),m=ls.dot(Sl);if(m>=0&&f<=m)return t.copy(r);let S=f*c-l*m;if(S<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(ls,o);let p=h*m-f*d;if(p<=0&&d-h>=0&&f-m>=0)return sh.subVectors(r,s),o=(d-h)/(d-h+(f-m)),t.copy(s).addScaledVector(sh,o);let g=1/(p+S+u);return a=S*g,o=u*g,t.copy(n).addScaledVector(os,a).addScaledVector(ls,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,In):In.fromBufferAttribute(r,a),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zr.copy(n.boundingBox)),Zr.applyMatrix4(e.matrixWorld),this.union(Zr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(qs),Yr.subVectors(this.max,qs),cs.subVectors(e.a,qs),hs.subVectors(e.b,qs),us.subVectors(e.c,qs),!El(Nd,cs,hs,us,Yr)))return!1;vi.subVectors(hs,cs),Mi.subVectors(us,hs),Oi.subVectors(cs,us);let t=[0,-vi.z,vi.y,0,-Mi.z,Mi.y,0,-Oi.z,Oi.y,vi.z,0,-vi.x,Mi.z,0,-Mi.x,Oi.z,0,-Oi.x,-vi.y,vi.x,0,-Mi.y,Mi.x,0,-Oi.y,Oi.x,0];return El(t,cs,hs,us,Yr)?(qr.crossVectors(vi,Mi),t=[qr.x,qr.y,qr.z],El(t,cs,hs,us,Yr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ri=[new R,new R,new R,new R,new R,new R,new R,new R],In=new R,Zr=new Jn,cs=new R,hs=new R,us=new R,vi=new R,Mi=new R,Oi=new R,qs=new R,Yr=new R,qr=new R,Gi=new R,Nd=[1,0,0,0,1,0,0,0,1];function El(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gi.fromArray(i,r);let o=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=e.dot(Gi),c=t.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ht=new R,Qr=new oe,Fd=0,an=class extends Xn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=au,this.updateRanges=[],this.gpuType=cn,this.version=0,this._normalizationScale=e!==void 0?xc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qr.fromBufferAttribute(this,t),Qr.applyMatrix3(e),this.setXY(t,Qr.x,Qr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):bd(e,this.array)}};var Ts=class extends an{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Es=class extends an{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends an{constructor(e,t,n){super(new Float32Array(e),t,n)}},Bd=new Jn,Qs=new R,wl=new R,Si=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Bd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qs.subVectors(e,this.center);let t=Qs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qs.copy(e.center).add(wl)),this.expandByPoint(Qs.copy(e.center).sub(wl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ud=0,yn=new ct,Cl=new on,ds=new R,mn=new Jn,js=new Jn,Gn=new R,jr=new R,$r=new R,At=class i extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xd(e)?Es:Ts)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return Cl.lookAt(e),Cl.updateMatrix(),this.applyMatrix4(Cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new it(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(jr.addVectors(this.boundingBox.min,mn.min),$r.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(jr),this.boundingBox.expandByPoint($r)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];js.setFromBufferAttribute(o),this.morphTargetsRelative?(jr.addVectors(mn.min,js.min),$r.addVectors(mn.max,js.max),mn.expandByPoint(jr),mn.expandByPoint($r)):(mn.expandByPoint(js.min),mn.expandByPoint(js.max))}mn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Gn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Gn.fromBufferAttribute(o,c),l&&(ds.fromBufferAttribute(e,c),Gn.add(ds)),s=Math.max(s,n.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new an(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new R,l[P]=new R;let h=new R,d=new R,u=new R,f=new oe,m=new oe,S=new oe,p=new R,g=new R;function v(P,C,L){c[P]=c[C]=c[L]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,L),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,C),S.fromBufferAttribute(r,L),d.sub(h),u.sub(h),m.sub(f),S.sub(f);let G=1/(m.x*S.y-S.x*m.y);isFinite(G)&&(p.copy(d).multiplyScalar(S.y).addScaledVector(u,-m.y).multiplyScalar(G),g.copy(u).multiplyScalar(m.x).addScaledVector(d,-S.x).multiplyScalar(G),o[P].add(p),o[C].add(p),o[L].add(p),l[P].add(g),l[C].add(g),l[L].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,C=E.length;P<C;++P){let L=E[P],G=L.start,N=L.count;for(let H=G,V=Math.min(e.count,G+N);H<V;H+=3)v(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let A=new R,w=new R,T=new R,_=new R;function M(P){T.fromBufferAttribute(s,P),_.copy(T);let C=o[P];A.copy(C),A.sub(T.multiplyScalar(T.dot(C))).normalize(),A.lengthSq()===0&&(Math.abs(_.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(_,A).normalize()),w.crossVectors(_,C);let G=w.dot(l[P])<0?-1:1;a.setXYZW(P,A.x,A.y,A.z,G)}for(let P=0,C=n.count;P<C;++P)c[P]&&M(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new R,r=new R,a=new R,o=new R,l=new R,c=new R,h=new R,d=new R;if(e)for(let u=0,f=e.count;u<f;u+=3){let m=e.getX(u+0),S=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gn.fromBufferAttribute(e,t),Gn.normalize(),e.setXYZ(t,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let S=0,p=l.length;S<p;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*h;for(let g=0;g<h;g++)u[m++]=c[f++]}return new an(u,h,d)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Rl=new R,Od=new R,Gd=new $e,Pn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Rl.subVectors(n,t).cross(Od.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Rl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gd.getNormalMatrix(e),s=this.coplanarPoint(Rl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Hd=0,bi=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=Ns,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ql,this.blendDst=Ql,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ya,this.stencilZFail=ya,this.stencilZPass=ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Pn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new oe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ai=new R,Il=new R,ea=new R,ta=new R,Ua=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Il.copy(e).add(t).multiplyScalar(.5),ea.copy(t).sub(e).normalize(),ta.copy(this.origin).sub(Il);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ea),o=ta.dot(this.direction),l=-ta.dot(ea),c=ta.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let S=1/h;d*=S,u*=S,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Il).addScaledVector(ea,u),f}intersectSphere(e,t){if(e.radius<0)return null;ai.subVectors(e.center,this.origin);let n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,m=t.x-a.x,S=t.y-a.y,p=t.z-a.z,g=n.x-a.x,v=n.y-a.y,E=n.z-a.z,A=Math.abs(l),w=Math.abs(c),T=Math.abs(h),_,M,P,C,L,G,N,H,V,W,X,O;if(A>=w&&A>=T?(P=l,G=d,V=m,O=g,l>=0?(_=c,M=h,C=u,L=f,N=S,H=p,W=v,X=E):(_=h,M=c,C=f,L=u,N=p,H=S,W=E,X=v)):w>=T?(P=c,G=u,V=S,O=v,c>=0?(_=h,M=l,C=f,L=d,N=p,H=m,W=E,X=g):(_=l,M=h,C=d,L=f,N=m,H=p,W=g,X=E)):(P=h,G=f,V=p,O=E,h>=0?(_=l,M=c,C=d,L=u,N=m,H=S,W=g,X=v):(_=c,M=l,C=u,L=d,N=S,H=m,W=v,X=g)),P===0)return null;let q=_/P,ie=M/P,be=1/P,Ae=C-q*G,Be=L-ie*G,Y=N-q*V,ve=H-ie*V,De=W-q*O,ke=X-ie*O,Me=De*ve-ke*Y,z=Ae*ke-Be*De,re=Y*Be-ve*Ae;if(s){if(Me<0||z<0||re<0)return null}else if((Me<0||z<0||re<0)&&(Me>0||z>0||re>0))return null;let K=Me+z+re;if(K===0)return null;let pe=be*(Me*G+z*V+re*O);return(K>0?pe<0:pe>0)?null:this.at(pe/K,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oa=class extends bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rh=new ct,Hi=new Ua,na=new Si,ah=new R,ia=new R,sa=new R,ra=new R,oh=new R,lh=new R,ch=new R,aa=new oe,oa=new oe,la=new oe,Pl=new gt,ca=new gt,hh=new R,ha=new R,Mt=class extends on{constructor(e=new At,t=new Oa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){ca.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Pl.fromBufferAttribute(a[c],t),o?ca.addScaledVector(Pl,d):ca.addScaledVector(Pl.sub(n),d))}n.add(ca)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(r),Hi.copy(e.ray).recast(e.near),!(na.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(na,ah)===null||Hi.origin.distanceToSquared(ah)>(e.far-e.near)**2))&&(rh.copy(r).invert(),Hi.copy(e.ray).applyMatrix4(rh),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,S=u.length;m<S;m++){let p=u[m],g=a[p.materialIndex],v=Math.max(p.start,f.start),E=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let A=v,w=E;A<w;A+=3){let T=o.getX(A),_=o.getX(A+1),M=o.getX(A+2);s=ua(this,g,e,n,c,h,d,T,_,M),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let p=m,g=S;p<g;p+=3){let v=o.getX(p),E=o.getX(p+1),A=o.getX(p+2);s=ua(this,a,e,n,c,h,d,v,E,A),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,S=u.length;m<S;m++){let p=u[m],g=a[p.materialIndex],v=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let A=v,w=E;A<w;A+=3){let T=A,_=A+1,M=A+2;s=ua(this,g,e,n,c,h,d,T,_,M),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let p=m,g=S;p<g;p+=3){let v=p,E=p+1,A=p+2;s=ua(this,a,e,n,c,h,d,v,E,A),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Vd(i,e,t,n,s,r,a,o){let l;if(e.side===Yt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ri,o),l===null)return null;ha.copy(o),ha.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ha);return c<t.near||c>t.far?null:{distance:c,point:ha.clone(),object:i}}function ua(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ia),i.getVertexAttribute("position",l,sa),i.getVertexAttribute("position",c,ra);let h=Vd(i,e,t,n,ia,sa,ra,hh);if(h){let d=new R;cr.getBarycoord(hh,ia,sa,ra,d),s&&(i.getVertexAttribute("uv",o,aa),i.getVertexAttribute("uv",l,oa),i.getVertexAttribute("uv",c,la),h.uv=new oe().addScaledVector(aa,d.x).addScaledVector(oa,d.y).addScaledVector(la,d.z)),r&&(i.getVertexAttribute("uv1",o,aa),i.getVertexAttribute("uv1",l,oa),i.getVertexAttribute("uv1",c,la),h.uv1=new oe().addScaledVector(aa,d.x).addScaledVector(oa,d.y).addScaledVector(la,d.z)),a&&(i.getVertexAttribute("normal",o,oh),i.getVertexAttribute("normal",l,lh),i.getVertexAttribute("normal",c,ch),h.normal=new R().addScaledVector(oh,d.x).addScaledVector(lh,d.y).addScaledVector(ch,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new R,materialIndex:0};cr.getNormal(ia,sa,ra,u.normal),h.face=u,h.barycoord=d}return h}var hr=class extends en{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Dt,h=Dt,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ws=class extends an{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fs=new ct,uh=new ct,da=[],dh=new Jn,kd=new ct,$s=new Mt,er=new Si,Ln=class extends Mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,kd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fs),dh.copy(e.boundingBox).applyMatrix4(fs),this.boundingBox.union(dh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fs),er.copy(e.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(er)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(n),e.ray.intersectsSphere(er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fs),uh.multiplyMatrices(n,fs),$s.matrixWorld=uh,$s.raycast(e,da);for(let a=0,o=da.length;a<o;a++){let l=da[a];l.instanceId=r,l.object=this,t.push(l)}da.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hr(new Float32Array(s*this.count),s,this.count,mo,cn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Vi=new Si,zd=new oe(.5,.5),fa=new R,Ai=class{constructor(e=new Pn,t=new Pn,n=new Pn,s=new Pn,r=new Pn,a=new Pn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],S=r[9],p=r[10],g=r[11],v=r[12],E=r[13],A=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,g-m,w-v).normalize(),s[1].setComponents(c+a,f+h,g+m,w+v).normalize(),s[2].setComponents(c+o,f+d,g+S,w+E).normalize(),s[3].setComponents(c-o,f-d,g-S,w-E).normalize(),n)s[4].setComponents(l,u,p,A).normalize(),s[5].setComponents(c-l,f-u,g-p,w-A).normalize();else if(s[4].setComponents(c-l,f-u,g-p,w-A).normalize(),t===Sn)s[5].setComponents(c+l,f+u,g+p,w+A).normalize();else if(t===Ms)s[5].setComponents(l,u,p,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(e){Vi.center.set(0,0,0);let t=zd.distanceTo(e.center);return Vi.radius=.7071067811865476+t,Vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(fa.x=s.normal.x>0?e.max.x:e.min.x,fa.y=s.normal.y>0?e.max.y:e.min.y,fa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fh=new ct,Ga=class i{constructor(){this.coordinateSystem=Sn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];fh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ai),n[s].setFromProjectionMatrix(fh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ai),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ur=class extends en{constructor(e=[],t=ui,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zi=class extends en{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var li=class extends en{constructor(e,t,n=Nn,s,r,a,o=Dt,l=Dt,c,h=Wn,d=1){if(h!==Wn&&h!==Zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},dr=class extends li{constructor(e,t=Nn,n=ui,s,r,a=Dt,o=Dt,l,c=Wn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fr=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ln=class i extends At{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(d,2));function m(S,p,g,v,E,A,w,T,_,M,P){let C=A/_,L=w/M,G=A/2,N=w/2,H=T/2,V=_+1,W=M+1,X=0,O=0,q=new R;for(let ie=0;ie<W;ie++){let be=ie*L-N;for(let Ae=0;Ae<V;Ae++){let Be=Ae*C-G;q[S]=Be*v,q[p]=be*E,q[g]=H,c.push(q.x,q.y,q.z),q[S]=0,q[p]=0,q[g]=T>0?1:-1,h.push(q.x,q.y,q.z),d.push(Ae/_),d.push(1-ie/M),X+=1}}for(let ie=0;ie<M;ie++)for(let be=0;be<_;be++){let Ae=u+be+V*ie,Be=u+be+V*(ie+1),Y=u+(be+1)+V*(ie+1),ve=u+(be+1)+V*ie;l.push(Ae,Be,ve),l.push(Be,Y,ve),O+=6}o.addGroup(f,O,P),f+=O,u+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var bn=class i extends At{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,S=[],p=n/2,g=0;v(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new it(d,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(f,2));function v(){let A=new R,w=new R,T=0,_=(t-e)/n;for(let M=0;M<=r;M++){let P=[],C=M/r,L=C*(t-e)+e;for(let G=0;G<=s;G++){let N=G/s,H=N*l+o,V=Math.sin(H),W=Math.cos(H);w.x=L*V,w.y=-C*n+p,w.z=L*W,d.push(w.x,w.y,w.z),A.set(V,_,W).normalize(),u.push(A.x,A.y,A.z),f.push(N,1-C),P.push(m++)}S.push(P)}for(let M=0;M<s;M++)for(let P=0;P<r;P++){let C=S[P][M],L=S[P+1][M],G=S[P+1][M+1],N=S[P][M+1];(e>0||P!==0)&&(h.push(C,L,N),T+=3),(t>0||P!==r-1)&&(h.push(L,G,N),T+=3)}c.addGroup(g,T,0),g+=T}function E(A){let w=m,T=new oe,_=new R,M=0,P=A===!0?e:t,C=A===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,p*C,0),u.push(0,C,0),f.push(.5,.5),m++;let L=m;for(let G=0;G<=s;G++){let H=G/s*l+o,V=Math.cos(H),W=Math.sin(H);_.x=P*W,_.y=p*C,_.z=P*V,d.push(_.x,_.y,_.z),u.push(0,C,0),T.x=V*.5+.5,T.y=W*.5*C+.5,f.push(T.x,T.y),m++}for(let G=0;G<s;G++){let N=w+G,H=L+G;A===!0?h.push(H,H+1,N):h.push(H+1,H,N),M+=3}c.addGroup(g,M,A===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ci=class i extends bn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ha=class i extends At{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(r.slice(),3)),this.setAttribute("uv",new it(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let E=new R,A=new R,w=new R;for(let T=0;T<t.length;T+=3)f(t[T+0],E),f(t[T+1],A),f(t[T+2],w),l(E,A,w,v)}function l(v,E,A,w){let T=w+1,_=[];for(let M=0;M<=T;M++){_[M]=[];let P=v.clone().lerp(A,M/T),C=E.clone().lerp(A,M/T),L=T-M;for(let G=0;G<=L;G++)G===0&&M===T?_[M][G]=P:_[M][G]=P.clone().lerp(C,G/L)}for(let M=0;M<T;M++)for(let P=0;P<2*(T-M)-1;P++){let C=Math.floor(P/2);P%2===0?(u(_[M][C+1]),u(_[M+1][C]),u(_[M][C])):(u(_[M][C+1]),u(_[M+1][C+1]),u(_[M+1][C]))}}function c(v){let E=new R;for(let A=0;A<r.length;A+=3)E.x=r[A+0],E.y=r[A+1],E.z=r[A+2],E.normalize().multiplyScalar(v),r[A+0]=E.x,r[A+1]=E.y,r[A+2]=E.z}function h(){let v=new R;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];let A=p(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;a.push(A,1-w)}m(),d()}function d(){for(let v=0;v<a.length;v+=6){let E=a[v+0],A=a[v+2],w=a[v+4],T=Math.max(E,A,w),_=Math.min(E,A,w);T>.9&&_<.1&&(E<.2&&(a[v+0]+=1),A<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,E){let A=v*3;E.x=e[A+0],E.y=e[A+1],E.z=e[A+2]}function m(){let v=new R,E=new R,A=new R,w=new R,T=new oe,_=new oe,M=new oe;for(let P=0,C=0;P<r.length;P+=9,C+=6){v.set(r[P+0],r[P+1],r[P+2]),E.set(r[P+3],r[P+4],r[P+5]),A.set(r[P+6],r[P+7],r[P+8]),T.set(a[C+0],a[C+1]),_.set(a[C+2],a[C+3]),M.set(a[C+4],a[C+5]),w.copy(v).add(E).add(A).divideScalar(3);let L=p(w);S(T,C+0,v,L),S(_,C+2,E,L),S(M,C+4,A,L)}}function S(v,E,A,w){w<0&&v.x===1&&(a[E]=v.x-1),A.x===0&&A.z===0&&(a[E]=w/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new oe:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,s=[],r=[],a=[],o=new R,l=new ct;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new R)}r[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(dt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(dt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Cs=class extends xn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new oe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Va=class extends Cs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var ph=new R,mh=new R,Dl=new vc,Ll=new vc,Nl=new vc,Wi=class extends xn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(mh.subVectors(s[0],s[1]).add(s[0]),c=mh);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ph.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ph),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),S=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);S<1e-4&&(S=1),m<1e-4&&(m=S),p<1e-4&&(p=S),Dl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,S,p),Ll.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,S,p),Nl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,S,p)}else this.curveType==="catmullrom"&&(Dl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ll.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Nl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Dl.calc(l),Ll.calc(l),Nl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Wd(i,e){let t=1-i;return t*t*e}function Xd(i,e){return 2*(1-i)*i*e}function Jd(i,e){return i*i*e}function nr(i,e,t,n){return Wd(i,e)+Xd(i,t)+Jd(i,n)}function Kd(i,e){let t=1-i;return t*t*t*e}function Zd(i,e){let t=1-i;return 3*t*t*i*e}function Yd(i,e){return 3*(1-i)*i*i*e}function qd(i,e){return i*i*i*e}function ir(i,e,t,n,s){return Kd(i,e)+Zd(i,t)+Yd(i,n)+qd(i,s)}var pr=class extends xn{constructor(e=new oe,t=new oe,n=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new oe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ir(e,s.x,r.x,a.x,o.x),ir(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ka=class extends xn{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ir(e,s.x,r.x,a.x,o.x),ir(e,s.y,r.y,a.y,o.y),ir(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mr=class extends xn{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends xn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gr=class extends xn{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(nr(e,s.x,r.x,a.x),nr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends xn{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(nr(e,s.x,r.x,a.x),nr(e,s.y,r.y,a.y),nr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_r=class extends xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(gh(o,l.x,c.x,h.x,d.x),gh(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new oe().fromArray(s))}return this}},Hl=Object.freeze({__proto__:null,ArcCurve:Va,CatmullRomCurve3:Wi,CubicBezierCurve:pr,CubicBezierCurve3:ka,EllipseCurve:Cs,LineCurve:mr,LineCurve3:za,QuadraticBezierCurve:gr,QuadraticBezierCurve3:Wa,SplineCurve:_r}),Xa=class extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Hl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Xi=class extends Xa{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new mr(this.currentPoint.clone(),new oe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new gr(this.currentPoint.clone(),new oe(e,t),new oe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new pr(this.currentPoint.clone(),new oe(e,t),new oe(n,s),new oe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new _r(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Cs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},kt=class extends Xi{constructor(e){super(e),this.uuid=Bs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Xi().fromJSON(s))}return this}};function Qd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=du(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=nf(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<s;u+=t){let f=i[u],m=i[u+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return xr(r,a,t,o,l,c,0),a}function du(i,e,t,n,s){let r;if(s===pf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=_h(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=_h(a/n|0,i[a],i[a+1],r);return r&&Rs(r,r.next)&&(Mr(r),r=r.next),r}function Ji(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Rs(t,t.next)||Pt(t.prev,t,t.next)===0)){if(Mr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function xr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&lf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?$d(i,n,s,r):jd(i)){e.push(l.i,i.i,c.i),Mr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ef(Ji(i),e),xr(i,e,t,n,s,r,2)):a===2&&tf(i,e,t,n,s,r):xr(Ji(i),e,t,n,s,r,1);break}}}function jd(i){let e=i.prev,t=i,n=i.next;if(Pt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&tr(s,o,r,l,a,c,m.x,m.y)&&Pt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function $d(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Pt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),m=Math.min(h,d,u),S=Math.max(o,l,c),p=Math.max(h,d,u),g=Vl(f,m,e,t,n),v=Vl(S,p,e,t,n),E=i.prevZ,A=i.nextZ;for(;E&&E.z>=g&&A&&A.z<=v;){if(E.x>=f&&E.x<=S&&E.y>=m&&E.y<=p&&E!==s&&E!==a&&tr(o,h,l,d,c,u,E.x,E.y)&&Pt(E.prev,E,E.next)>=0||(E=E.prevZ,A.x>=f&&A.x<=S&&A.y>=m&&A.y<=p&&A!==s&&A!==a&&tr(o,h,l,d,c,u,A.x,A.y)&&Pt(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;E&&E.z>=g;){if(E.x>=f&&E.x<=S&&E.y>=m&&E.y<=p&&E!==s&&E!==a&&tr(o,h,l,d,c,u,E.x,E.y)&&Pt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;A&&A.z<=v;){if(A.x>=f&&A.x<=S&&A.y>=m&&A.y<=p&&A!==s&&A!==a&&tr(o,h,l,d,c,u,A.x,A.y)&&Pt(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function ef(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Rs(n,s)&&pu(n,t,t.next,s)&&vr(n,s)&&vr(s,n)&&(e.push(n.i,t.i,s.i),Mr(t),Mr(t.next),t=i=s),t=t.next}while(t!==i);return Ji(t)}function tf(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&uf(a,o)){let l=mu(a,o);a=Ji(a,a.next),l=Ji(l,l.next),xr(a,e,t,n,s,r,0),xr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function nf(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=du(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(hf(c))}s.sort(sf);for(let r=0;r<s.length;r++)t=rf(s[r],t);return t}function sf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function rf(i,e){let t=af(i,e);if(!t)return e;let n=mu(t,i);return Ji(n,n.next),Ji(t,t.next)}function af(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Rs(i,t))return t;do{if(Rs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&fu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);vr(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&of(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function of(i,e){return Pt(i.prev,i,e.prev)<0&&Pt(e.next,i,i.next)<0}function lf(i,e,t,n){let s=i;do s.z===0&&(s.z=Vl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,cf(s)}function cf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Vl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function hf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function fu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function tr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&fu(i,e,t,n,s,r,a,o)}function uf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!df(i,e)&&(vr(i,e)&&vr(e,i)&&ff(i,e)&&(Pt(i.prev,i,e.prev)||Pt(i,e.prev,e))||Rs(i,e)&&Pt(i.prev,i,i.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Rs(i,e){return i.x===e.x&&i.y===e.y}function pu(i,e,t,n){let s=ma(Pt(i,e,t)),r=ma(Pt(i,e,n)),a=ma(Pt(t,n,i)),o=ma(Pt(t,n,e));return!!(s!==r&&a!==o||s===0&&pa(i,t,e)||r===0&&pa(i,n,e)||a===0&&pa(t,i,n)||o===0&&pa(t,e,n))}function pa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ma(i){return i>0?1:i<0?-1:0}function df(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&pu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function vr(i,e){return Pt(i.prev,i,i.next)<0?Pt(i,e,i.next)>=0&&Pt(i,i.prev,e)>=0:Pt(i,e,i.prev)<0||Pt(i,i.next,e)<0}function ff(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function mu(i,e){let t=kl(i.i,i.x,i.y),n=kl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function _h(i,e,t,n){let s=kl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Mr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function kl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var zl=class{static triangulate(e,t,n=2){return Qd(e,t,n)}},zn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];xh(e),vh(n,e);let a=e.length;t.forEach(xh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,vh(n,t[l]);let o=zl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function xh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function vh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var tn=class i extends At{constructor(e=new kt([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new it(s,3)),this.setAttribute("uv",new it(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:mf,E,A=!1,w,T,_,M;if(g){E=g.getSpacedPoints(h),A=!0,u=!1;let Z=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,Z),T=new R,_=new R,M=new R}u||(p=0,f=0,m=0,S=0);let P=o.extractPoints(c),C=P.shape,L=P.holes;!zn.isClockWise(C)&&(C=C.reverse());for(let Z=0,me=L.length;Z<me;Z++){let ce=L[Z];zn.isClockWise(ce)&&(L[Z]=ce.reverse())}function N(Z){let ce=10000000000000001e-36,ye=Z[0];for(let fe=1;fe<=Z.length;fe++){let We=fe%Z.length,Le=Z[We],je=Le.x-ye.x,tt=Le.y-ye.y,st=je*je+tt*tt,F=Math.max(Math.abs(Le.x),Math.abs(Le.y),Math.abs(ye.x),Math.abs(ye.y)),Ue=ce*F*F;if(st<=Ue){Z.splice(We,1),fe--;continue}ye=Le}}N(C),L.forEach(N);let H=L.length,V=C;for(let Z=0;Z<H;Z++){let me=L[Z];C=C.concat(me)}function W(Z,me,ce){return me||Ze("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(me,ce)}let X=C.length;function O(Z,me,ce){let ye,fe,We,Le=Z.x-me.x,je=Z.y-me.y,tt=ce.x-Z.x,st=ce.y-Z.y,F=Le*Le+je*je,Ue=Le*st-je*tt;if(Math.abs(Ue)>Number.EPSILON){let et=Math.sqrt(F),St=Math.sqrt(tt*tt+st*st),Se=me.x-je/et,wt=me.y+Le/et,ue=ce.x-st/St,de=ce.y+tt/St,y=((ue-Se)*st-(de-wt)*tt)/(Le*st-je*tt);ye=Se+Le*y-Z.x,fe=wt+je*y-Z.y;let x=ye*ye+fe*fe;if(x<=2)return new oe(ye,fe);We=Math.sqrt(x/2)}else{let et=!1;Le>Number.EPSILON?tt>Number.EPSILON&&(et=!0):Le<-Number.EPSILON?tt<-Number.EPSILON&&(et=!0):Math.sign(je)===Math.sign(st)&&(et=!0),et?(ye=-je,fe=Le,We=Math.sqrt(F)):(ye=Le,fe=je,We=Math.sqrt(F/2))}return new oe(ye/We,fe/We)}let q=[];for(let Z=0,me=V.length,ce=me-1,ye=Z+1;Z<me;Z++,ce++,ye++)ce===me&&(ce=0),ye===me&&(ye=0),q[Z]=O(V[Z],V[ce],V[ye]);let ie=[],be,Ae=q.concat();for(let Z=0,me=H;Z<me;Z++){let ce=L[Z];be=[];for(let ye=0,fe=ce.length,We=fe-1,Le=ye+1;ye<fe;ye++,We++,Le++)We===fe&&(We=0),Le===fe&&(Le=0),be[ye]=O(ce[ye],ce[We],ce[Le]);ie.push(be),Ae=Ae.concat(be)}let Be;if(p===0)Be=zn.triangulateShape(V,L);else{let Z=[],me=[];for(let ce=0;ce<p;ce++){let ye=ce/p,fe=f*Math.cos(ye*Math.PI/2),We=m*Math.sin(ye*Math.PI/2)+S;for(let Le=0,je=V.length;Le<je;Le++){let tt=W(V[Le],q[Le],We);z(tt.x,tt.y,-fe),ye===0&&Z.push(tt)}for(let Le=0,je=H;Le<je;Le++){let tt=L[Le];be=ie[Le];let st=[];for(let F=0,Ue=tt.length;F<Ue;F++){let et=W(tt[F],be[F],We);z(et.x,et.y,-fe),ye===0&&st.push(et)}ye===0&&me.push(st)}}Be=zn.triangulateShape(Z,me)}let Y=Be.length,ve=m+S;for(let Z=0;Z<X;Z++){let me=u?W(C[Z],Ae[Z],ve):C[Z];A?(_.copy(w.normals[0]).multiplyScalar(me.x),T.copy(w.binormals[0]).multiplyScalar(me.y),M.copy(E[0]).add(_).add(T),z(M.x,M.y,M.z)):z(me.x,me.y,0)}for(let Z=1;Z<=h;Z++)for(let me=0;me<X;me++){let ce=u?W(C[me],Ae[me],ve):C[me];A?(_.copy(w.normals[Z]).multiplyScalar(ce.x),T.copy(w.binormals[Z]).multiplyScalar(ce.y),M.copy(E[Z]).add(_).add(T),z(M.x,M.y,M.z)):z(ce.x,ce.y,d/h*Z)}for(let Z=p-1;Z>=0;Z--){let me=Z/p,ce=f*Math.cos(me*Math.PI/2),ye=m*Math.sin(me*Math.PI/2)+S;for(let fe=0,We=V.length;fe<We;fe++){let Le=W(V[fe],q[fe],ye);z(Le.x,Le.y,d+ce)}for(let fe=0,We=L.length;fe<We;fe++){let Le=L[fe];be=ie[fe];for(let je=0,tt=Le.length;je<tt;je++){let st=W(Le[je],be[je],ye);A?z(st.x,st.y+E[h-1].y,E[h-1].x+ce):z(st.x,st.y,d+ce)}}}De(),ke();function De(){let Z=s.length/3;if(u){let me=0,ce=X*me;for(let ye=0;ye<Y;ye++){let fe=Be[ye];re(fe[2]+ce,fe[1]+ce,fe[0]+ce)}me=h+p*2,ce=X*me;for(let ye=0;ye<Y;ye++){let fe=Be[ye];re(fe[0]+ce,fe[1]+ce,fe[2]+ce)}}else{for(let me=0;me<Y;me++){let ce=Be[me];re(ce[2],ce[1],ce[0])}for(let me=0;me<Y;me++){let ce=Be[me];re(ce[0]+X*h,ce[1]+X*h,ce[2]+X*h)}}n.addGroup(Z,s.length/3-Z,0)}function ke(){let Z=s.length/3,me=0;Me(V,me),me+=V.length;for(let ce=0,ye=L.length;ce<ye;ce++){let fe=L[ce];Me(fe,me),me+=fe.length}n.addGroup(Z,s.length/3-Z,1)}function Me(Z,me){let ce=Z.length;for(;--ce>=0;){let ye=ce,fe=ce-1;fe<0&&(fe=Z.length-1);for(let We=0,Le=h+p*2;We<Le;We++){let je=X*We,tt=X*(We+1),st=me+ye+je,F=me+fe+je,Ue=me+fe+tt,et=me+ye+tt;K(st,F,Ue,et)}}}function z(Z,me,ce){l.push(Z),l.push(me),l.push(ce)}function re(Z,me,ce){pe(Z),pe(me),pe(ce);let ye=s.length/3,fe=v.generateTopUV(n,s,ye-3,ye-2,ye-1);Fe(fe[0]),Fe(fe[1]),Fe(fe[2])}function K(Z,me,ce,ye){pe(Z),pe(me),pe(ye),pe(me),pe(ce),pe(ye);let fe=s.length/3,We=v.generateSideWallUV(n,s,fe-6,fe-3,fe-2,fe-1);Fe(We[0]),Fe(We[1]),Fe(We[3]),Fe(We[1]),Fe(We[2]),Fe(We[3])}function pe(Z){s.push(l[Z*3+0]),s.push(l[Z*3+1]),s.push(l[Z*3+2])}function Fe(Z){r.push(Z.x),r.push(Z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return gf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Hl[s.type]().fromJSON(s)),new i(n,e.options)}},mf={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new oe(r,a),new oe(o,l),new oe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],m=e[s*3+2],S=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new oe(a,1-l),new oe(c,1-d),new oe(u,1-m),new oe(S,1-g)]:[new oe(o,1-l),new oe(h,1-d),new oe(f,1-m),new oe(p,1-g)]}};function gf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Is=class i extends Ha{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ti=class i extends At{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],m=[],S=[],p=[];for(let g=0;g<h;g++){let v=g*u-a;for(let E=0;E<c;E++){let A=E*d-r;m.push(A,-v,0),S.push(0,0,1),p.push(E/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let E=v+c*g,A=v+c*(g+1),w=v+1+c*(g+1),T=v+1+c*g;f.push(E,A,T),f.push(A,w,T)}this.setIndex(f),this.setAttribute("position",new it(m,3)),this.setAttribute("normal",new it(S,3)),this.setAttribute("uv",new it(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var yr=class i extends At{constructor(e=new kt([new oe(0,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new it(s,3)),this.setAttribute("normal",new it(r,3)),this.setAttribute("uv",new it(a,2));function c(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,m=u.holes;zn.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,g=m.length;p<g;p++){let v=m[p];zn.isClockWise(v)===!0&&(m[p]=v.reverse())}let S=zn.triangulateShape(f,m);for(let p=0,g=m.length;p<g;p++){let v=m[p];f=f.concat(v)}for(let p=0,g=f.length;p<g;p++){let v=f[p];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,g=S.length;p<g;p++){let v=S[p],E=v[0]+d,A=v[1]+d,w=v[2]+d;n.push(E,A,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return _f(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function _f(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var hi=class i extends At{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new R,u=new R,f=[],m=[],S=[],p=[];for(let g=0;g<=n;g++){let v=[],E=g/n,A=a+E*o,w=e*Math.cos(A),T=Math.sqrt(e*e-w*w),_=0;g===0&&a===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let P=M/t,C=s+P*r;d.x=-T*Math.cos(C),d.y=w,d.z=T*Math.sin(C),m.push(d.x,d.y,d.z),u.copy(d).normalize(),S.push(u.x,u.y,u.z),p.push(P+_,1-E),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let E=h[g][v+1],A=h[g][v],w=h[g+1][v],T=h[g+1][v+1];(g!==0||a>0)&&f.push(E,A,T),(g!==n-1||l<Math.PI)&&f.push(A,w,T)}this.setIndex(f),this.setAttribute("position",new it(m,3)),this.setAttribute("normal",new it(S,3)),this.setAttribute("uv",new it(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ji(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Mh(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Mh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function nn(i){let e={};for(let t=0;t<i.length;t++){let n=ji(i[t]);for(let s in n)e[s]=n[s]}return e}function Mh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Mc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var gu={clone:ji,merge:nn},vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ot=class extends bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vf,this.fragmentShader=Mf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ji(e.uniforms),this.uniformsGroups=xf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new oe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ct().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ja=class extends Ot{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Sr=class extends bi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yo,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=co,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ka=class extends bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Za=class extends bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ps(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ga(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ei=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ya=class extends Ei{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ul,endingEnd:Ul}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ol:r=e,o=2*t-n;break;case Gl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ol:a=e,l=2*n-t;break;case Gl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),S=m*m,p=S*m,g=-u*p+2*u*S-u*m,v=(1+u)*p+(-1.5-2*u)*S+(-.5+u)*m+1,E=(-1-f)*p+(1.5+f)*S+.5*m,A=f*p-f*S;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+v*a[c+w]+E*a[l+w]+A*a[d+w];return r}},qa=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Qa=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ja=class extends Ei{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-t)/(s-t),S=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*S+a[l+p]*m;return r}let u=o*2,f=e-1;for(let m=0;m!==o;++m){let S=a[c+m],p=a[l+m],g=f*u+m*2,v=d[g],E=d[g+1],A=e*u+m*2,w=h[A],T=h[A+1],_=Sf(n,t,v,w,s);r[m]=_u(_,S,E,T,p)}return r}};function _u(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function yf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Sf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=_u(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=yf(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ps(t,this.TimeBufferType),this.values=ps(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ps(e.times,Array),values:ps(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ga(e.settings)&&(n.settings={inTangents:ps(e.settings.inTangents,Array),outTangents:ps(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ja(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case sr:t=this.InterpolantFactoryMethodDiscrete;break;case Da:t=this.InterpolantFactoryMethodLinear;break;case Ma:t=this.InterpolantFactoryMethodSmooth;break;case Bl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sr;case this.InterpolantFactoryMethodLinear:return Da;case this.InterpolantFactoryMethodSmooth:return Ma;case this.InterpolantFactoryMethodBezier:return Bl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ga(this.settings)&&(yh(this.settings.inTangents,e),yh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ga(this.settings)&&(Sh(this.settings.inTangents,e),Sh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Md(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ma,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let S=t[d+m];if(S!==t[u+m]||S!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ga(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Sh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Da;var wi=class extends vn{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=sr;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};$a.prototype.ValueTypeName="color";var eo=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};eo.prototype.ValueTypeName="number";var to=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ut.slerpFlat(r,0,a,c-o,a,c,l);return r}},br=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new to(this.times,this.values,this.getValueSize(),e)}};br.prototype.ValueTypeName="quaternion";br.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends vn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=sr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};no.prototype.ValueTypeName="vector";var Sa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(bh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!bh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function bh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var io=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xu=new io,Ps=class{constructor(e){this.manager=e!==void 0?e:xu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ps.DEFAULT_MATERIAL_NAME="__DEFAULT";var ms=new WeakMap,so=class extends Ps{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Sa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=ms.get(a);d===void 0&&(d=[],ms.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=ys("img");function l(){h(),t&&t(this);let d=ms.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}ms.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),Sa.remove(`image:${e}`);let u=ms.get(this)||[];for(let f=0;f<u.length;f++){let m=u[f];m.onError&&m.onError(d)}ms.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Sa.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ar=class extends Ps{constructor(e){super(e)}load(e,t,n,s){let r=new en,a=new so(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ro=class extends on{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Fl=new ct,Ah=new R,Th=new R,ao=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ai,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ah.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ah),Th.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Th),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Fl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Fl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ms||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Fl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_a=new R,xa=new Ut,Hn=new R,Tr=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_a,xa,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_a,xa,Hn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(_a,xa,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_a,xa,Hn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},yi=new R,Eh=new oe,wh=new oe,rn=class extends Tr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=La*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return La*2*Math.atan(Math.tan(cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yi.x,yi.y).multiplyScalar(-e/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-e/yi.z)}getViewSize(e,t){return this.getViewBounds(e,Eh,wh),t.subVectors(wh,Eh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Er=class extends Tr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wl=class extends ao{constructor(){super(new Er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wr=class extends ro{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new Wl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var gs=-90,_s=1,Ds=class extends on{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(gs,_s,e,t);s.layers=this.layers,this.add(s);let r=new rn(gs,_s,e,t);r.layers=this.layers,this.add(r);let a=new rn(gs,_s,e,t);a.layers=this.layers,this.add(a);let o=new rn(gs,_s,e,t);o.layers=this.layers,this.add(o);let l=new rn(gs,_s,e,t);l.layers=this.layers,this.add(l);let c=new rn(gs,_s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ms)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},oo=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var yc="\\[\\]\\.:\\/",bf=new RegExp("["+yc+"]","g"),Sc="[^"+yc+"]",Af="[^"+yc.replace("\\.","")+"]",Tf=/((?:WC+[\/:])*)/.source.replace("WC",Sc),Ef=/(WCOD+)?/.source.replace("WCOD",Af),wf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),Cf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),Rf=new RegExp("^"+Tf+Ef+wf+Cf+"$"),If=["material","materials","bones","map"],va=["__proto__","constructor","prototype"],Xl=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bf,"")}static parseTrackName(e){let t=Rf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);If.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(va.includes(n)||va.includes(t.objectIndex)||va.includes(s)||va.includes(r)){Ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Xl;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N_=new Float32Array(1);var Cc=class Cc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Cc.prototype.isMatrix2=!0;var Jl=Cc;function bc(i,e,t,n){let s=Pf(n);switch(t){case uc:return i*e;case mo:return i*e/s.components*s.byteLength;case go:return i*e/s.components*s.byteLength;case Pi:return i*e*2/s.components*s.byteLength;case _o:return i*e*2/s.components*s.byteLength;case dc:return i*e*3/s.components*s.byteLength;case Bn:return i*e*4/s.components*s.byteLength;case xo:return i*e*4/s.components*s.byteLength;case Pr:case Dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lr:case Nr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mo:case So:return Math.max(i,16)*Math.max(e,8)/4;case vo:case yo:return Math.max(i,8)*Math.max(e,8)/2;case bo:case Ao:case Eo:case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case To:case Fr:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Do:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ko:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case zo:case Wo:case Xo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jo:case Ko:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Br:case Zo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pf(i){switch(i){case un:case oc:return{byteLength:1,components:1};case Fs:case lc:case Fn:return{byteLength:2,components:1};case fo:case po:return{byteLength:2,components:4};case Nn:case uo:case cn:return{byteLength:4,components:1};case cc:case hc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Hu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Gf(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let m=1;m<u.length;m++){let S=u[f],p=u[m];p.start<=S.start+S.count+1?S.count=Math.max(S.count,p.start+p.count-S.start):(++f,u[f]=p)}u.length=f+1;for(let m=0,S=u.length;m<S;m++){let p=u[m];i.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Hf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vf=`#ifdef USE_ALPHAHASH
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
#endif`,kf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jf=`#ifdef USE_AOMAP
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
#endif`,Kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zf=`#ifdef USE_BATCHING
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
#endif`,Yf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$f=`#ifdef USE_IRIDESCENCE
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
#endif`,ep=`#ifdef USE_BUMPMAP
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
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cp=`#define PI 3.141592653589793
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
} // validated`,hp=`vec3 transformedNormal = objectNormal;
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
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_p=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ap=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ep=`#ifdef USE_GRADIENTMAP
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
}`,wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ip=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pp=`#ifdef USE_ANISOTROPY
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
#endif`,Dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bp=`PhysicalMaterial material;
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
#endif`,Up=`uniform sampler2D dfgLUT;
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
}`,Op=`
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yp=`#if defined( USE_POINTS_UV )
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
#endif`,qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$p=`#if defined( USE_MORPHCOLORS )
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
#endif`,em=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tm=`#ifdef USE_MORPHTARGETS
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
#endif`,nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lm=`#ifdef USE_NORMALMAP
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
#endif`,cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Am=`float getShadowMask() {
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
}`,Tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lm=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hm=`uniform sampler2D t2D;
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`uniform float backgroundBlurriness;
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`#include <common>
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
}`,Jm=`#if DEPTH_PACKING == 3200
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
}`,Km=`#define DISTANCE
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
}`,Zm=`#define DISTANCE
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`uniform float scale;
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
}`,jm=`uniform vec3 diffuse;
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
}`,$m=`#include <common>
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
}`,eg=`uniform vec3 diffuse;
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
}`,tg=`#define LAMBERT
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
}`,ng=`#define LAMBERT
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
}`,ig=`#define MATCAP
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
}`,sg=`#define MATCAP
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
}`,rg=`#define NORMAL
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
}`,ag=`#define NORMAL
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
}`,og=`#define PHONG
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
}`,lg=`#define PHONG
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
}`,cg=`#define STANDARD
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
}`,hg=`#define STANDARD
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
}`,ug=`#define TOON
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
}`,dg=`#define TOON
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
}`,fg=`uniform float size;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,gg=`uniform vec3 color;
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
}`,_g=`uniform float rotation;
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
}`,xg=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Hf,alphahash_pars_fragment:Vf,alphamap_fragment:kf,alphamap_pars_fragment:zf,alphatest_fragment:Wf,alphatest_pars_fragment:Xf,aomap_fragment:Jf,aomap_pars_fragment:Kf,batching_pars_vertex:Zf,batching_vertex:Yf,begin_vertex:qf,beginnormal_vertex:Qf,bsdfs:jf,iridescence_fragment:$f,bumpmap_pars_fragment:ep,clipping_planes_fragment:tp,clipping_planes_pars_fragment:np,clipping_planes_pars_vertex:ip,clipping_planes_vertex:sp,color_fragment:rp,color_pars_fragment:ap,color_pars_vertex:op,color_vertex:lp,common:cp,defaultnormal_vertex:hp,displacementmap_pars_vertex:up,displacementmap_vertex:dp,emissivemap_fragment:fp,emissivemap_pars_fragment:pp,colorspace_fragment:mp,colorspace_pars_fragment:gp,envmap_fragment:_p,envmap_common_pars_fragment:xp,envmap_pars_fragment:vp,envmap_pars_vertex:Mp,envmap_physical_pars_fragment:Pp,envmap_vertex:yp,fog_vertex:Sp,fog_pars_vertex:bp,fog_fragment:Ap,fog_pars_fragment:Tp,gradientmap_pars_fragment:Ep,lightmap_pars_fragment:wp,lights_lambert_fragment:Cp,lights_lambert_pars_fragment:Rp,lights_pars_begin:Ip,lights_toon_fragment:Dp,lights_toon_pars_fragment:Lp,lights_phong_fragment:Np,lights_phong_pars_fragment:Fp,lights_physical_fragment:Bp,lights_physical_pars_fragment:Up,lights_fragment_begin:Op,lights_fragment_maps:Gp,lights_fragment_end:Hp,lightprobes_pars_fragment:Vp,logdepthbuf_fragment:kp,logdepthbuf_pars_fragment:zp,logdepthbuf_pars_vertex:Wp,logdepthbuf_vertex:Xp,map_fragment:Jp,map_pars_fragment:Kp,map_particle_fragment:Zp,map_particle_pars_fragment:Yp,metalnessmap_fragment:qp,metalnessmap_pars_fragment:Qp,morphinstance_vertex:jp,morphcolor_vertex:$p,morphnormal_vertex:em,morphtarget_pars_vertex:tm,morphtarget_vertex:nm,normal_fragment_begin:im,normal_fragment_maps:sm,normal_pars_fragment:rm,normal_pars_vertex:am,normal_vertex:om,normalmap_pars_fragment:lm,clearcoat_normal_fragment_begin:cm,clearcoat_normal_fragment_maps:hm,clearcoat_pars_fragment:um,iridescence_pars_fragment:dm,opaque_fragment:fm,packing:pm,premultiplied_alpha_fragment:mm,project_vertex:gm,dithering_fragment:_m,dithering_pars_fragment:xm,roughnessmap_fragment:vm,roughnessmap_pars_fragment:Mm,shadowmap_pars_fragment:ym,shadowmap_pars_vertex:Sm,shadowmap_vertex:bm,shadowmask_pars_fragment:Am,skinbase_vertex:Tm,skinning_pars_vertex:Em,skinning_vertex:wm,skinnormal_vertex:Cm,specularmap_fragment:Rm,specularmap_pars_fragment:Im,tonemapping_fragment:Pm,tonemapping_pars_fragment:Dm,transmission_fragment:Lm,transmission_pars_fragment:Nm,uv_pars_fragment:Fm,uv_pars_vertex:Bm,uv_vertex:Um,worldpos_vertex:Om,background_vert:Gm,background_frag:Hm,backgroundCube_vert:Vm,backgroundCube_frag:km,cube_vert:zm,cube_frag:Wm,depth_vert:Xm,depth_frag:Jm,distance_vert:Km,distance_frag:Zm,equirect_vert:Ym,equirect_frag:qm,linedashed_vert:Qm,linedashed_frag:jm,meshbasic_vert:$m,meshbasic_frag:eg,meshlambert_vert:tg,meshlambert_frag:ng,meshmatcap_vert:ig,meshmatcap_frag:sg,meshnormal_vert:rg,meshnormal_frag:ag,meshphong_vert:og,meshphong_frag:lg,meshphysical_vert:cg,meshphysical_frag:hg,meshtoon_vert:ug,meshtoon_frag:dg,points_vert:fg,points_frag:pg,shadow_vert:mg,shadow_frag:gg,sprite_vert:_g,sprite_frag:xg},Gr=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ur(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ln(5,5,5),r=new Ot({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:Zi});r.uniforms.tEquirect.value=t;let a=new Mt(s,r),o=t.minFilter;return t.minFilter===qi&&(t.minFilter=Zt),new Ds(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},$o=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ds(1,10,null),this._boxMesh=new Mt(new ln(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ui||e.mapping===Ii?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function el(i,e,t){return new Gr(i,{minFilter:qi,generateMipmaps:e,type:Fn,colorSpace:ki,depthBuffer:t})}function Os(i,e,t){return new Ot({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:Yt,blending:Zi,depthTest:!1,depthWrite:!1})}function vu(i){return Os(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Mu(i){return Os(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var vg=256,yu=256,Mg=512,Pc=class{constructor(e){this._cubeMapGenerator=new $o(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(qo(6/r),16),vg),o=Math.min(2*a,yu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=el(a,!1,!1),n.texture.minFilter=Zt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=yg());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ui||e.mapping===Ii?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(qo(s),yu),Mg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=el(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function yg(){return Os("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ie={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},qn={basic:{uniforms:nn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:nn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:nn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:nn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:nn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new qe(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:nn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:nn([Ie.points,Ie.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:nn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:nn([Ie.common,Ie.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:nn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:nn([Ie.sprite,Ie.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:nn([Ie.common,Ie.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:nn([Ie.lights,Ie.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};qn.physical={uniforms:nn([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Qo={r:0,b:0,g:0},Sg=new ct,Vu=new $e;Vu.set(-1,0,0,0,1,0,0,0,1);function bg(i,e,t,n,s,r){let a=new qe(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,m=null;function S(w){let T=w.isScene===!0?w.background:null;if(T&&T.isTexture){let _=T.mapping;(_===ui||_===Ii||_===Rr||_===Ir)&&w.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=p(w):T=e.get(T)}return T}function p(w){let T=w.background,_=f.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(w,_));let M=w.backgroundBlurriness;if(_.texture!==T||_.version!==T.pmremVersion||_.blurriness!==M){let P=T.image;if(!(P&&(T.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new Pc(i)),_.renderTarget=m.fromTexture(T,M,_.renderTarget),_.texture!==T&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),T.addEventListener("dispose",_.onTextureDispose),_.texture=T),_.version=T.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function g(w){let T=!1,_=S(w);_===null?E(a,o):_&&_.isColor&&(E(_,1),T=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,T){let _=S(T);_&&_.isCubeTexture?(c===void 0&&(c=new Mt(new ln(1,1,1),new Ot({name:"BackgroundCubeMaterial",uniforms:ji(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Sg.makeRotationFromEuler(T.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vu),c.material.toneMapped=ut.getTransfer(_.colorSpace)!==yt,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Mt(new Ti(2,2),new Ot({name:"BackgroundMaterial",uniforms:ji(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ut.getTransfer(_.colorSpace)!==yt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function E(w,T){w.getRGB(Qo,Mc(i)),t.buffers.color.setClear(Qo.r,Qo.g,Qo.b,T,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(w,T=1){a.set(w),o=T,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,E(a,o)},render:g,addToRenderList:v,dispose:A}}function Ag(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,G,N,H,V){let W=!1,X=d(L,H,N,G);r!==X&&(r=X,c(r.object)),W=f(L,H,N,V),W&&m(L,H,N,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,A(L,G,N,H),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,G,N,H){let V=H.wireframe===!0,W=n[G.id];W===void 0&&(W={},n[G.id]=W);let X=L.isInstancedMesh===!0?L.id:0,O=W[X];O===void 0&&(O={},W[X]=O);let q=O[N.id];q===void 0&&(q={},O[N.id]=q);let ie=q[V];return ie===void 0&&(ie=u(l()),q[V]=ie),ie}function u(L){let G=[],N=[],H=[];for(let V=0;V<t;V++)G[V]=0,N[V]=0,H[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:N,attributeDivisors:H,object:L,attributes:{},index:null}}function f(L,G,N,H){let V=r.attributes,W=G.attributes,X=0,O=N.getAttributes();for(let q in O)if(O[q].location>=0){let be=V[q],Ae=W[q];if(Ae===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(Ae=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(Ae=L.instanceColor)),be===void 0||be.attribute!==Ae||Ae&&be.data!==Ae.data)return!0;X++}return r.attributesNum!==X||r.index!==H}function m(L,G,N,H){let V={},W=G.attributes,X=0,O=N.getAttributes();for(let q in O)if(O[q].location>=0){let be=W[q];be===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(be=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(be=L.instanceColor));let Ae={};Ae.attribute=be,be&&be.data&&(Ae.data=be.data),V[q]=Ae,X++}r.attributes=V,r.attributesNum=X,r.index=H}function S(){let L=r.newAttributes;for(let G=0,N=L.length;G<N;G++)L[G]=0}function p(L){g(L,0)}function g(L,G){let N=r.newAttributes,H=r.enabledAttributes,V=r.attributeDivisors;N[L]=1,H[L]===0&&(i.enableVertexAttribArray(L),H[L]=1),V[L]!==G&&(i.vertexAttribDivisor(L,G),V[L]=G)}function v(){let L=r.newAttributes,G=r.enabledAttributes;for(let N=0,H=G.length;N<H;N++)G[N]!==L[N]&&(i.disableVertexAttribArray(N),G[N]=0)}function E(L,G,N,H,V,W,X){X===!0?i.vertexAttribIPointer(L,G,N,V,W):i.vertexAttribPointer(L,G,N,H,V,W)}function A(L,G,N,H){S();let V=H.attributes,W=N.getAttributes(),X=G.defaultAttributeValues;for(let O in W){let q=W[O];if(q.location>=0){let ie=V[O];if(ie===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(ie=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(ie=L.instanceColor)),ie!==void 0){let be=ie.normalized,Ae=ie.itemSize,Be=e.get(ie);if(Be===void 0)continue;let Y=Be.buffer,ve=Be.type,De=Be.bytesPerElement,ke=ve===i.INT||ve===i.UNSIGNED_INT||ie.gpuType===uo;if(ie.isInterleavedBufferAttribute){let Me=ie.data,z=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,re=ie.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let K=0;K<q.locationSize;K++)g(q.location+K,Me.meshPerAttribute);L.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let K=0;K<q.locationSize;K++)p(q.location+K);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let K=0;K<q.locationSize;K++)E(q.location+K,Ae/q.locationSize,ve,be,z*De,(re+Ae/q.locationSize*K)*De,ke)}else{if(ie.isInstancedBufferAttribute){for(let Me=0;Me<q.locationSize;Me++)g(q.location+Me,ie.meshPerAttribute);L.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Me=0;Me<q.locationSize;Me++)p(q.location+Me);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Me=0;Me<q.locationSize;Me++)E(q.location+Me,Ae/q.locationSize,ve,be,Ae*De,Ae/q.locationSize*Me*De,ke)}}else if(X!==void 0){let be=X[O];if(be!==void 0)switch(be.length){case 2:i.vertexAttrib2fv(q.location,be);break;case 3:i.vertexAttrib3fv(q.location,be);break;case 4:i.vertexAttrib4fv(q.location,be);break;default:i.vertexAttrib1fv(q.location,be)}}}}v()}function w(){P();for(let L in n){let G=n[L];for(let N in G){let H=G[N];for(let V in H){let W=H[V];for(let X in W)h(W[X].object),delete W[X];delete H[V]}}delete n[L]}}function T(L){if(n[L.id]===void 0)return;let G=n[L.id];for(let N in G){let H=G[N];for(let V in H){let W=H[V];for(let X in W)h(W[X].object),delete W[X];delete H[V]}}delete n[L.id]}function _(L){for(let G in n){let N=n[G];for(let H in N){let V=N[H];if(V[L.id]===void 0)continue;let W=V[L.id];for(let X in W)h(W[X].object),delete W[X];delete V[L.id]}}}function M(L){for(let G in n){let N=n[G],H=L.isInstancedMesh===!0?L.id:0,V=N[H];if(V!==void 0){for(let W in V){let X=V[W];for(let O in X)h(X[O].object),delete X[O];delete V[W]}delete N[H],Object.keys(N).length===0&&delete n[G]}}}function P(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:p,disableUnusedAttributes:v}}function Tg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Eg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Bn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==un&&_!==cn&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ye("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:S,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:A,maxSamples:w,samples:T}}function wg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Pn,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,S=d.clipIntersection,p=d.clipShadows,g=i.get(d);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,E=v*4,A=g.clippingState||null;l.value=A,A=h(m,u,E,f);for(let w=0;w!==E;++w)A[w]=t[w];g.clippingState=A,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,m){let S=d!==null?d.length:0,p=null;if(S!==0){if(p=l.value,m!==!0||p===null){let g=f+S*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let E=0,A=f;E!==S;++E,A+=4)a.copy(d[E]).applyMatrix4(v,o),a.normal.toArray(p,A),p[A+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,p}}var Su=256,Cg=3,Rg=20,ku=256,zu=16,Ig=3,Pg=new R,Dg=new qe,tl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new $o(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Pg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(Dg));let p=new Ds(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Su,qo(e))}_fromTexture(e,t){e.mapping===ui||e.mapping===Ii?this._setSize(e.image.length===0?Su:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=el(e,!1,!1),n=Math.log2(e)-Cg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=el(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Lg(),this._integrationMaterial=Ng());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/zu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Ig)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ku*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Fg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Lg(){return Os("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ku}u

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
	`)}function Ng(){return Os("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zu}},`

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
	`)}function Fg(){return Os("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rg}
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
	`)}function Bg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Rr||f===Ir)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let S=new Gr(m.height);return S.fromEquirectangularTexture(i,u),e.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===Rr||f===Ir,S=f===ui||f===Ii;if(m||S){let p=t.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new tl(i)),p=m?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return m&&v&&v.height>0||S&&v&&l(v)?(n===null&&(n=new tl(i)),p=m?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===Rr?u.mapping=ui:f===Ir&&(u.mapping=Ii),u}function l(u){let f=0,m=6;for(let S=0;S<m;S++)u[S]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Ug(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&kn("WebGLRenderer: "+n+" extension not supported."),s}}}function Og(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let S=r.get(m);S&&(e.remove(S),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function h(m){let S=m.attributes;for(let p in S)e.update(S[p],i.ARRAY_BUFFER)}function d(m){let S=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let v=S!==null?S.count:p.count-1,E=p.count>=65535?Es:Ts,A=new E(Math.ceil(v/3)*6,1),w=A.array;if(S!==null){let _=S.array;g=S.version;for(let M=0,P=0;M<v;M+=3){let C=_[M+0],L=_[M+1],G=_[M+2];w[P++]=C,w[P++]=L,w[P++]=L,w[P++]=G,w[P++]=G,w[P++]=C}}else{g=p.version;for(let _=0,M=0;_<v;_+=3){let P=_+0,C=_+1,L=_+2;w[M++]=P,w[M++]=C,w[M++]=C,w[M++]=L,w[M++]=L,w[M++]=P}}A.version=g;let T=r.get(m);T&&e.remove(T),r.set(m,A)}function u(m){let S=r.get(m);if(S){let p=m.index;p!==null&&S.version<p.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let S=s[m].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Gg(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let S=0;for(let p=0;p<f;p++)S+=u[p];t.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Hg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Vg(i,e,t){let n=new WeakMap,s=new gt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let P=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],E=0;f===!0&&(E=1),m===!0&&(E=2),S===!0&&(E=3);let A=o.attributes.position.count*E,w=1;A>e.maxTextureSize&&(w=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let T=new Float32Array(A*w*4*d),_=new ar(T,A,w,d);_.type=cn,_.needsUpdate=!0;let M=E*4;for(let C=0;C<d;C++){let L=p[C],G=g[C],N=v[C],H=A*w*4*C;for(let V=0;V<L.count;V++){let W=V*M;f===!0&&(s.fromBufferAttribute(L,V),T[H+W+0]=s.x,T[H+W+1]=s.y,T[H+W+2]=s.z,T[H+W+3]=0),m===!0&&(s.fromBufferAttribute(G,V),T[H+W+4]=s.x,T[H+W+5]=s.y,T[H+W+6]=s.z,T[H+W+7]=0),S===!0&&(s.fromBufferAttribute(N,V),T[H+W+8]=s.x,T[H+W+9]=s.y,T[H+W+10]=s.z,T[H+W+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new oe(A,w)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function kg(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var zg={[jl]:"LINEAR_TONE_MAPPING",[$l]:"REINHARD_TONE_MAPPING",[ec]:"CINEON_TONE_MAPPING",[tc]:"ACES_FILMIC_TONE_MAPPING",[ic]:"AGX_TONE_MAPPING",[sc]:"NEUTRAL_TONE_MAPPING",[nc]:"CUSTOM_TONE_MAPPING"};function Wg(i,e,t,n,s,r){let a=new _n(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new At;h.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new it([0,2,0,0,2,0],2));let d=new Ja({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Mt(h,d),f=new Er(-1,1,1,-1,0,1),m=null,S=null,p=!1,g,v=null,E=[],A=!1,w=performance.now();this.setSize=function(T,_){a.setSize(T,_),o!==null&&o.setSize(T,_),l!==null&&l.setSize(T,_);for(let M=0;M<E.length;M++){let P=E[M];P.setSize&&P.setSize(T,_)}},this.setEffects=function(T){E=T,A=E.length>0&&E[0].isRenderPass===!0;let _=a.width,M=a.height;E.length>0&&o===null&&(o=new _n(_,M,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(_,M,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&E.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new li(_,M),r===!0&&(c.format=Zn,c.type=Qi)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<E.length;C++){let L=E[C];L.setSize&&L.setSize(_,M),P&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(T,_){if(p||T.toneMapping===Kn&&E.length===0)return!1;if(v=_,_!==null){let M=_.width,P=_.height;(a.width!==M||a.height!==P)&&this.setSize(M,P)}return A===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Kn,!0},this.hasRenderPass=function(){return A},this.end=function(T){T.toneMapping=g,p=!0;let _=performance.now(),M=(_-w)/1e3;w=_;let P=a,C=o;for(let L=0;L<E.length;L++){let G=E[L];G.enabled!==!1&&(G.render(T,C,P,M),G.needsSwap!==!1&&(P=C,C=C===o?l:o))}if(m!==T.outputColorSpace||S!==T.toneMapping){m=T.outputColorSpace,S=T.toneMapping,d.defines={},ut.getTransfer(m)===yt&&(d.defines.SRGB_TRANSFER="");let L=zg[S];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,T.setRenderTarget(v),T.render(u,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Wu=new en,Xu=new li(1,1),Ju=new dr(1),Ku=new ar,Zu=new Ba,Yu=new ur,bu=[],Au=[],Tu=new Float32Array(16),Eu=new Float32Array(9),wu=new Float32Array(4);function Gs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=bu[s];if(r===void 0&&(r=new Float32Array(s),bu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function il(i,e){let t=Au[e];t===void 0&&(t=new Int32Array(e),Au[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Xg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function Yg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;wu.set(n),i.uniformMatrix2fv(this.addr,!1,wu),Xt(t,n)}}function qg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Eu.set(n),i.uniformMatrix3fv(this.addr,!1,Eu),Xt(t,n)}}function Qg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Tu.set(n),i.uniformMatrix4fv(this.addr,!1,Tu),Xt(t,n)}}function jg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function e0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function t0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function n0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function i0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function s0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function r0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function sl(i){return i.version===0&&(i.compareFunction=mc,i.needsUpdate=!0),i}function a0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=sl(Xu):r=Wu,t.setTexture2D(e||r,s)}function o0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Zu,s)}function l0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=sl(Ju):r=Yu,t.setTextureCube(e||r,s)}function c0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ku,s)}function h0(i){switch(i){case 5126:return Xg;case 35664:return Jg;case 35665:return Kg;case 35666:return Zg;case 35674:return Yg;case 35675:return qg;case 35676:return Qg;case 5124:case 35670:return jg;case 35667:case 35671:return $g;case 35668:case 35672:return e0;case 35669:case 35673:return t0;case 5125:return n0;case 36294:return i0;case 36295:return s0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return a0;case 35679:case 36299:case 36307:return o0;case 35680:case 36300:case 36308:case 36293:return l0;case 36289:case 36303:case 36311:case 36292:return c0}}function u0(i,e){i.uniform1fv(this.addr,e)}function d0(i,e){let t=Gs(e,this.size,2);i.uniform2fv(this.addr,t)}function f0(i,e){let t=Gs(e,this.size,3);i.uniform3fv(this.addr,t)}function p0(i,e){let t=Gs(e,this.size,4);i.uniform4fv(this.addr,t)}function m0(i,e){let t=Gs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function g0(i,e){let t=Gs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function _0(i,e){let t=Gs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function x0(i,e){i.uniform1iv(this.addr,e)}function v0(i,e){i.uniform2iv(this.addr,e)}function M0(i,e){i.uniform3iv(this.addr,e)}function y0(i,e){i.uniform4iv(this.addr,e)}function S0(i,e){i.uniform1uiv(this.addr,e)}function b0(i,e){i.uniform2uiv(this.addr,e)}function A0(i,e){i.uniform3uiv(this.addr,e)}function T0(i,e){i.uniform4uiv(this.addr,e)}function E0(i,e,t){let n=this.cache,s=e.length,r=il(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=sl(Xu):a=Wu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function w0(i,e,t){let n=this.cache,s=e.length,r=il(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Zu,r[a])}function C0(i,e,t){let n=this.cache,s=e.length,r=il(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=sl(Ju):a=Yu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function R0(i,e,t){let n=this.cache,s=e.length,r=il(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ku,r[a])}function I0(i){switch(i){case 5126:return u0;case 35664:return d0;case 35665:return f0;case 35666:return p0;case 35674:return m0;case 35675:return g0;case 35676:return _0;case 5124:case 35670:return x0;case 35667:case 35671:return v0;case 35668:case 35672:return M0;case 35669:case 35673:return y0;case 5125:return S0;case 36294:return b0;case 36295:return A0;case 36296:return T0;case 35678:case 36198:case 36298:case 36306:case 35682:return E0;case 35679:case 36299:case 36307:return w0;case 35680:case 36300:case 36308:case 36293:return C0;case 36289:case 36303:case 36311:case 36292:return R0}}var Dc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=h0(t.type)}},Lc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I0(t.type)}},Nc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Rc=/(\w+)(\])?(\[|\.)?/g;function Cu(i,e){i.seq.push(e),i.map[e.id]=e}function P0(i,e,t){let n=i.name,s=n.length;for(Rc.lastIndex=0;;){let r=Rc.exec(n),a=Rc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Cu(t,c===void 0?new Dc(o,i,e):new Lc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Nc(o),Cu(t,d)),t=d}}}var Us=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);P0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ru(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var D0=37297,L0=0;function N0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Iu=new $e;function F0(i){ut._getMatrix(Iu,ut.workingColorSpace,i);let e=`mat3( ${Iu.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case rr:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Pu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+N0(i.getShaderSource(e),o)}else return r}function B0(i,e){let t=F0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var U0={[jl]:"Linear",[$l]:"Reinhard",[ec]:"Cineon",[tc]:"ACESFilmic",[ic]:"AgX",[sc]:"Neutral",[nc]:"Custom"};function O0(i,e){let t=U0[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var jo=new R;function G0(){ut.getLuminanceCoefficients(jo);let i=jo.x.toFixed(4),e=jo.y.toFixed(4),t=jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function V0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function k0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Or(i){return i!==""}function Du(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Lu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var z0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fc(i){return i.replace(z0,W0)}function W0(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Fc(t)}var X0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nu(i){return i.replace(X0,J0)}function J0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var K0={[Ki]:"SHADOWMAP_TYPE_PCF",[Ls]:"SHADOWMAP_TYPE_VSM"};function Z0(i){return K0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Y0={[Ii]:"ENVMAP_MODE_REFRACTION"};function q0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Y0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Q0={[co]:"ENVMAP_BLENDING_MULTIPLY",[Yh]:"ENVMAP_BLENDING_MIX",[qh]:"ENVMAP_BLENDING_ADD"};function j0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Q0[i.combine]||"ENVMAP_BLENDING_NONE"}function $0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Z0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=q0(t),d=j0(t),u=H0(t),f=V0(r),m=s.createProgram(),S,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Or).join(`
`),S.length>0&&(S+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Or).join(`
`),p.length>0&&(p+=`
`)):(S=[Fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),p=[Fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kn?"#define TONE_MAPPING":"",t.toneMapping!==Kn?lt.tonemapping_pars_fragment:"",t.toneMapping!==Kn?O0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,B0("linearToOutputTexel",t.outputColorSpace),G0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Or).join(`
`)),a=Fc(a),a=Du(a,t),a=Lu(a,t),o=Fc(o),o=Du(o,t),o=Lu(o,t),a=Nu(a),o=Nu(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,p=["#define varying in",t.glslVersion===gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+S+a,E=g+p+o,A=Ru(s,s.VERTEX_SHADER,v),w=Ru(s,s.FRAGMENT_SHADER,E);s.attachShader(m,A),s.attachShader(m,w),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",G=s.getShaderInfoLog(A)||"",N=s.getShaderInfoLog(w)||"",H=L.trim(),V=G.trim(),W=N.trim(),X=!0,O=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,A,w);else{let q=Pu(s,A,"vertex"),ie=Pu(s,w,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+q+`
`+ie)}else H!==""?Ye("WebGLProgram: Program Info Log:",H):(V===""||W==="")&&(O=!1);O&&(C.diagnostics={runnable:X,programLog:H,vertexShader:{log:V,prefix:S},fragmentShader:{log:W,prefix:p}})}s.deleteShader(A),s.deleteShader(w),_=new Us(s,m),M=k0(s,m)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,D0)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=L0++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=w,this}var e_=0,Bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Uc(e),t.set(e,n)),n}},Uc=class{constructor(e){this.id=e_++,this.code=e,this.usedTimes=0}};function t_(i){return i===Pi||i===Fr||i===Br}function n_(i,e,t,n,s,r){let a=new or,o=new Bc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,M,P,C,L,G){let N=C.fog,H=L.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=e.get(_.envMap||V,W),O=u[_.type],q=n.precision;_.precision!==null&&(q=n.getMaxPrecision(_.precision),q!==_.precision&&Ye("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let ie=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,be=ie!==void 0?ie.length:0,Ae=0;H.morphAttributes.position!==void 0&&(Ae=1),H.morphAttributes.normal!==void 0&&(Ae=2),H.morphAttributes.color!==void 0&&(Ae=3);let Be,Y,ve,De;if(O){let Re=qn[O];Be=Re.vertexShader,Y=Re.fragmentShader}else{Be=_.vertexShader,Y=_.fragmentShader;let Re=o.getVertexShaderStage(_),Ke=o.getFragmentShaderStage(_);o.update(_,Re,Ke),ve=Re.id,De=Ke.id}let ke=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),z=L.isInstancedMesh===!0,re=L.isBatchedMesh===!0,K=!!_.map,pe=!!_.matcap,Fe=!!X,Z=Fe&&X.isPMREMTexture===!0,me=!!_.aoMap,ce=!!_.lightMap,ye=!!_.bumpMap&&_.wireframe===!1,fe=!!_.normalMap,We=!!_.displacementMap,Le=!!_.emissiveMap,je=!!_.metalnessMap,tt=!!_.roughnessMap,st=_.anisotropy>0,F=_.clearcoat>0,Ue=_.diffuseRoughness>0,et=_.dispersion>0,St=_.retroreflectivity>0,Se=_.iridescence>0,wt=_.sheen>0,ue=_.transmission>0,de=st&&!!_.anisotropyMap,y=F&&!!_.clearcoatMap,x=F&&!!_.clearcoatNormalMap,D=F&&!!_.clearcoatRoughnessMap,ne=Ue&&!!_.diffuseRoughnessMap,j=Se&&!!_.iridescenceMap,he=Se&&!!_.iridescenceThicknessMap,ge=wt&&!!_.sheenColorMap,$=wt&&!!_.sheenRoughnessMap,te=!!_.specularMap,_e=!!_.specularColorMap,Ne=!!_.specularIntensityMap,I=ue&&!!_.transmissionMap,ee=ue&&!!_.thicknessMap,ae=!!_.gradientMap,xe=!!_.alphaMap,Te=_.alphaTest>0,Ee=!!_.alphaHash,Je=!!_.extensions,le=Kn;_.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(le=i.toneMapping);let nt=Z?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,He={shaderID:O,shaderType:_.type,shaderName:_.name,vertexShader:Be,fragmentShader:Y,defines:_.defines,customVertexShaderID:ve,customFragmentShaderID:De,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:re,batchingColor:re&&L._colorsTexture!==null,instancing:z,instancingColor:z&&L.instanceColor!==null,instancingMorph:z&&L.morphTexture!==null,outputColorSpace:ke===null?i.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:K,matcap:pe,envMap:Fe,envMapMode:Fe&&X.mapping,envMapPMREM:Z,envMapMaxLod:Z?nt.length-1:null,envMapSize:Z?nt[0].width:null,aoMap:me,lightMap:ce,bumpMap:ye,normalMap:fe,displacementMap:We,emissiveMap:Le,normalMapObjectSpace:fe&&_.normalMapType===$h,normalMapTangentSpace:fe&&_.normalMapType===Yo,packedNormalMap:fe&&_.normalMapType===Yo&&t_(_.normalMap.format),metalnessMap:je,roughnessMap:tt,anisotropy:st,anisotropyMap:de,clearcoat:F,clearcoatMap:y,clearcoatNormalMap:x,clearcoatRoughnessMap:D,diffuseRoughness:Ue,diffuseRoughnessMap:ne,dispersion:et,retroreflection:St,iridescence:Se,iridescenceMap:j,iridescenceThicknessMap:he,sheen:wt,sheenColorMap:ge,sheenRoughnessMap:$,specularMap:te,specularColorMap:_e,specularIntensityMap:Ne,transmission:ue,transmissionMap:I,thicknessMap:ee,gradientMap:ae,opaque:_.transparent===!1&&_.blending===Ns&&_.alphaToCoverage===!1,alphaMap:xe,alphaTest:Te,alphaHash:Ee,combine:_.combine,mapUv:K&&f(_.map.channel),aoMapUv:me&&f(_.aoMap.channel),lightMapUv:ce&&f(_.lightMap.channel),bumpMapUv:ye&&f(_.bumpMap.channel),normalMapUv:fe&&f(_.normalMap.channel),displacementMapUv:We&&f(_.displacementMap.channel),emissiveMapUv:Le&&f(_.emissiveMap.channel),metalnessMapUv:je&&f(_.metalnessMap.channel),roughnessMapUv:tt&&f(_.roughnessMap.channel),anisotropyMapUv:de&&f(_.anisotropyMap.channel),clearcoatMapUv:y&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(_.sheenRoughnessMap.channel),specularMapUv:te&&f(_.specularMap.channel),specularColorMapUv:_e&&f(_.specularColorMap.channel),specularIntensityMapUv:Ne&&f(_.specularIntensityMap.channel),transmissionMapUv:I&&f(_.transmissionMap.channel),thicknessMapUv:ee&&f(_.thicknessMap.channel),alphaMapUv:xe&&f(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(fe||st),vertexNormals:!!H.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!H.attributes.uv&&(K||xe),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||H.attributes.normal===void 0&&fe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:Ae,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:K&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===yt,decodeVideoTextureEmissive:Le&&_.emissiveMap.isVideoTexture===!0&&ut.getTransfer(_.emissiveMap.colorSpace)===yt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===zt,flipSided:_.side===Yt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Je&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&_.extensions.multiDraw===!0||re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function S(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)M.push(P),M.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(p(M,_),g(M,_)),M.push(_.customProgramCacheKey),M.join()}function p(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function g(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let M=u[_.type],P;if(M){let C=qn[M];P=gu.clone(C.uniforms)}else P=_.uniforms;return P}function E(_,M){let P=h.get(M);return P!==void 0?++P.usedTimes:(P=new $0(i,M,_,s),c.push(P),h.set(M,P)),P}function A(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:S,getUniforms:v,acquireProgram:E,releaseProgram:A,releaseShaderCache:w,programs:c,dispose:T}}function i_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function s_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Bu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Uu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,S,p,g){let v=i[e];return v===void 0?(v={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:p,group:g},i[e]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=m,v.materialVariant=a(u),v.groupOrder=S,v.renderOrder=u.renderOrder,v.z=p,v.group=g),e++,v}function l(u,f,m,S,p,g,v){v.reversedDepth===!0&&(p=-p);let E=o(u,f,m,S,p,g);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):t.push(E)}function c(u,f,m,S,p,g){let v=o(u,f,m,S,p,g);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,f){t.length>1&&t.sort(u||s_),n.length>1&&n.sort(f||Bu),s.length>1&&s.sort(f||Bu)}function d(){for(let u=e,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function r_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Uu,i.set(n,[a])):s>=r.length?(a=new Uu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function a_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new qe};break;case"SpotLight":t={position:new R,direction:new R,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function o_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var l_=0;function c_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function h_(i){let e=new a_,t=o_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new R,r=new ct,a=new ct;function o(c){let h=0,d=0,u=0,f=0,m=0,S=0,p=0,g=0,v=0,E=0,A=0,w=0,T=0,_=0,M=0,P=0;c.sort(c_);for(let L=0,G=c.length;L<G;L++){let N=c[L],H=N.color,V=N.intensity,W=N.distance,X=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Pi?X=N.shadow.map.texture:X=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=H.r*V,d+=H.g*V,u+=H.b*V;else if(N.isSunLight){let O=e.get(N);if(O.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,ie=t.get(N);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[m]=ie,n.sunShadowMap[m]=X;let be=q.getViewportCount();for(let Ae=0;Ae<be;Ae++)n.sunShadowMatrix[S+Ae]=q.getMatrix(Ae),n.sunShadowCascade[S+Ae]=q._cascadeData[Ae];S+=be,m++}n.sun[f]=O,f++}else if(N.isDirectionalLight){let O=e.get(N);if(O.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,ie=t.get(N);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,n.directionalShadow[p]=ie,n.directionalShadowMap[p]=X,n.directionalShadowMatrix[p]=N.shadow.matrix,w++}n.directional[p]=O,p++}else if(N.isSpotLight){let O=e.get(N);O.position.setFromMatrixPosition(N.matrixWorld),O.color.copy(H).multiplyScalar(V),O.distance=W,O.coneCos=Math.cos(N.angle),O.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),O.decay=N.decay,n.spot[v]=O;let q=N.shadow;if(N.map&&(n.spotLightMap[M]=N.map,M++,q.updateMatrices(N),N.castShadow&&P++),n.spotLightMatrix[v]=q.matrix,N.castShadow){let ie=t.get(N);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,n.spotShadow[v]=ie,n.spotShadowMap[v]=X,_++}v++}else if(N.isRectAreaLight){let O=e.get(N);O.color.copy(H).multiplyScalar(V),O.halfWidth.set(N.width*.5,0,0),O.halfHeight.set(0,N.height*.5,0),n.rectArea[E]=O,E++}else if(N.isPointLight){let O=e.get(N);if(O.color.copy(N.color).multiplyScalar(N.intensity),O.distance=N.distance,O.decay=N.decay,N.castShadow){let q=N.shadow,ie=t.get(N);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,ie.shadowCameraNear=q.camera.near,ie.shadowCameraFar=q.camera.far,n.pointShadow[g]=ie,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=N.shadow.matrix,T++}n.point[g]=O,g++}else if(N.isHemisphereLight){let O=e.get(N);O.skyColor.copy(N.color).multiplyScalar(V),O.groundColor.copy(N.groundColor).multiplyScalar(V),n.hemi[A]=O,A++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let C=n.hash;(C.sunLength!==f||C.directionalLength!==p||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==E||C.hemiLength!==A||C.numSunShadows!==m||C.numDirectionalShadows!==w||C.numPointShadows!==T||C.numSpotShadows!==_||C.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=E,n.point.length=g,n.hemi.length=A,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-P,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=P,C.sunLength=f,C.directionalLength=p,C.pointLength=g,C.spotLength=v,C.rectAreaLength=E,C.hemiLength=A,C.numSunShadows=m,C.numDirectionalShadows=w,C.numPointShadows=T,C.numSpotShadows=_,C.numSpotMaps=M,n.version=l_++)}function l(c,h){let d=0,u=0,f=0,m=0,S=0,p=0,g=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let A=c[v];if(A.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(A.matrixWorld),w.direction.transformDirection(g),d++}else if(A.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(A.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),m++}else if(A.isRectAreaLight){let w=n.rectArea[S];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(A.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(A.width*.5,0,0),w.halfHeight.set(0,A.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),S++}else if(A.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(g),f++}else if(A.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(A.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function Ou(i){let e=new h_(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function u_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ou(i),e.set(s,[o])):r>=a.length?(o=new Ou(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var d_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f_=`uniform sampler2D shadow_pass;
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
}`,p_=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],m_=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Gu=new ct,Ur=new R,Ic=new R;function g_(i,e,t){let n=new Ai,s=new oe,r=new oe,a=new gt,o=new Ka,l=new Za,c={},h=t.maxTextureSize,d={[Ri]:Yt,[Yt]:Ri,[zt]:zt},u=new Ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:d_,fragmentShader:f_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new At;m.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Mt(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ki;let g=this.type;this.render=function(T,_,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Ih&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ki);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Zi),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let N=g!==this.type;N&&_.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(V=>V.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,V=T.length;H<V;H++){let W=T[H],X=W.shadow;if(X===void 0){Ye("WebGLShadowMap:",W,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let O=X.getFrameExtents();s.multiply(O),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,X.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=q,X.map===null||N===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Ls){if(W.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new _n(s.x,s.y,{format:Pi,type:Fn,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),X.map.texture.name=W.name+".shadowMap",X.map.depthTexture=new li(s.x,s.y,cn),X.map.depthTexture.name=W.name+".shadowMapDepth",X.map.depthTexture.format=Wn,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Dt,X.map.depthTexture.magFilter=Dt}else W.isPointLight?(X.map=new Gr(s.x),X.map.depthTexture=new dr(s.x,Nn)):(X.map=new _n(s.x,s.y),X.map.depthTexture=new li(s.x,s.y,Nn)),X.map.depthTexture.name=W.name+".shadowMap",X.map.depthTexture.format=Wn,this.type===Ki?(X.map.depthTexture.compareFunction=q?pc:fc,X.map.depthTexture.minFilter=Zt,X.map.depthTexture.magFilter=Zt):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Dt,X.map.depthTexture.magFilter=Dt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let ie=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();W.isPointLight!==!0&&X.updateMatrices(W,M);let be=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:M.layers;for(let Ae=0;Ae<ie;Ae++){let Be=X.getCamera(Ae);if(W.isPointLight){let Y=X.camera,ve=X.matrix,De=W.distance||Y.far;De!==Y.far&&(Y.far=De,Y.updateProjectionMatrix()),Ur.setFromMatrixPosition(W.matrixWorld),Y.position.copy(Ur),Ic.copy(Y.position),Ic.add(p_[Ae]),Y.up.copy(m_[Ae]),Y.lookAt(Ic),Y.updateMatrixWorld(),ve.makeTranslation(-Ur.x,-Ur.y,-Ur.z),Gu.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Gu,Y.coordinateSystem,Y.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Ae),i.clear();else{Ae===0&&(i.setRenderTarget(X.map),i.clear());let Y=X.getViewport(Ae);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),G.viewport(a)}n=X.getFrustum(Ae),A(_,M,Be,W,be,this.type)}X.isPointLightShadow!==!0&&this.type===Ls&&v(X,M),X.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(P,C,L)};function v(T,_){let M=e.update(S);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new _n(s.x,s.y,{format:Pi,type:Fn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,M,u,S,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,M,f,S,null)}function E(T,_,M,P){let C=null,L=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)C=L;else if(C=M.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let G=C.uuid,N=_.uuid,H=c[G];H===void 0&&(H={},c[G]=H);let V=H[N];V===void 0&&(V=C.clone(),H[N]=V,_.addEventListener("dispose",w)),C=V}if(C.visible=_.visible,C.wireframe=_.wireframe,P===Ls?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:d[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let G=i.properties.get(C);G.light=M}return C}function A(T,_,M,P,C,L){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===Ls)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let H=e.update(T),V=T.material;if(Array.isArray(V)){let W=H.groups;for(let X=0,O=W.length;X<O;X++){let q=W[X],ie=V[q.materialIndex];if(ie&&ie.visible){let be=E(T,ie,P,L);T.onBeforeShadow(i,T,_,M,H,be,q),i.renderBufferDirect(M,null,H,be,T,q),T.onAfterShadow(i,T,_,M,H,be,q)}}}else if(V.visible){let W=E(T,V,P,L);T.onBeforeShadow(i,T,_,M,H,W,null),i.renderBufferDirect(M,null,H,W,T,null),T.onAfterShadow(i,T,_,M,H,W,null)}}let N=T.children;for(let H=0,V=N.length;H<V;H++)A(N[H],_,M,P,C,L)}function w(T){T.target.removeEventListener("dispose",w);for(let M in c){let P=c[M],C=T.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function __(i,e){function t(){let I=!1,ee=new gt,ae=null,xe=new gt(0,0,0,0);return{setMask:function(Te){ae!==Te&&!I&&(i.colorMask(Te,Te,Te,Te),ae=Te)},setLocked:function(Te){I=Te},setClear:function(Te,Ee,Je,le,nt){nt===!0&&(Te*=le,Ee*=le,Je*=le),ee.set(Te,Ee,Je,le),xe.equals(ee)===!1&&(i.clearColor(Te,Ee,Je,le),xe.copy(ee))},reset:function(){I=!1,ae=null,xe.set(-1,0,0,0)}}}function n(){let I=!1,ee=!1,ae=null,xe=null,Te=null;return{setReversed:function(Ee){if(ee!==Ee){let Je=e.get("EXT_clip_control");Ee?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),ee=Ee;let le=Te;Te=null,this.setClear(le)}},getReversed:function(){return ee},setTest:function(Ee){Ee?Me(i.DEPTH_TEST):z(i.DEPTH_TEST)},setMask:function(Ee){ae!==Ee&&!I&&(i.depthMask(Ee),ae=Ee)},setFunc:function(Ee){if(ee&&(Ee=hu[Ee]),xe!==Ee){switch(Ee){case ba:i.depthFunc(i.NEVER);break;case Aa:i.depthFunc(i.ALWAYS);break;case Ta:i.depthFunc(i.LESS);break;case vs:i.depthFunc(i.LEQUAL);break;case Ea:i.depthFunc(i.EQUAL);break;case wa:i.depthFunc(i.GEQUAL);break;case Ca:i.depthFunc(i.GREATER);break;case Ra:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=Ee}},setLocked:function(Ee){I=Ee},setClear:function(Ee){Te!==Ee&&(Te=Ee,ee&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){I=!1,ae=null,xe=null,Te=null,ee=!1}}}function s(){let I=!1,ee=null,ae=null,xe=null,Te=null,Ee=null,Je=null,le=null,nt=null;return{setTest:function(He){I||(He?Me(i.STENCIL_TEST):z(i.STENCIL_TEST))},setMask:function(He){ee!==He&&!I&&(i.stencilMask(He),ee=He)},setFunc:function(He,Re,Ke){(ae!==He||xe!==Re||Te!==Ke)&&(i.stencilFunc(He,Re,Ke),ae=He,xe=Re,Te=Ke)},setOp:function(He,Re,Ke){(Ee!==He||Je!==Re||le!==Ke)&&(i.stencilOp(He,Re,Ke),Ee=He,Je=Re,le=Ke)},setLocked:function(He){I=He},setClear:function(He){nt!==He&&(i.clearStencil(He),nt=He)},reset:function(){I=!1,ee=null,ae=null,xe=null,Te=null,Ee=null,Je=null,le=null,nt=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],S=null,p=!1,g=null,v=null,E=null,A=null,w=null,T=null,_=null,M=new qe(0,0,0),P=0,C=!1,L=null,G=null,N=null,H=null,V=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,O=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=O>=1):q.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=O>=2);let ie=null,be={},Ae=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),Y=new gt().fromArray(Ae),ve=new gt().fromArray(Be);function De(I,ee,ae,xe){let Te=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(I,Ee),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<ae;Je++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(ee+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return Ee}let ke={};ke[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),ke[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ke[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(i.DEPTH_TEST),a.setFunc(vs),fe(!1),We(Kl),Me(i.CULL_FACE),ce(Zi);function Me(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function z(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function re(I,ee){return I===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ee&&u[i.READ_FRAMEBUFFER]===ee?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ee),u[i.DRAW_FRAMEBUFFER]=ee,u[i.READ_FRAMEBUFFER]=ee,!0):u[I]===ee?!1:(i.bindFramebuffer(I,ee),u[I]=ee,!0)}function K(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),u[I]||null}function pe(I,ee){let ae=m,xe=!1;if(I){ae=f.get(ee),ae===void 0&&(ae=[],f.set(ee,ae));let Te=I.textures;if(ae.length!==Te.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,Je=Te.length;Ee<Je;Ee++)ae[Ee]=i.COLOR_ATTACHMENT0+Ee;ae.length=Te.length,xe=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,xe=!0);xe&&i.drawBuffers(ae)}function Fe(I){return S!==I?(i.useProgram(I),S=I,!0):!1}let Z={[Yi]:i.FUNC_ADD,[Dh]:i.FUNC_SUBTRACT,[Lh]:i.FUNC_REVERSE_SUBTRACT};Z[Nh]=i.MIN,Z[Fh]=i.MAX;let me={[Bh]:i.ZERO,[Uh]:i.ONE,[Oh]:i.SRC_COLOR,[ql]:i.SRC_ALPHA,[Wh]:i.SRC_ALPHA_SATURATE,[kh]:i.DST_COLOR,[Hh]:i.DST_ALPHA,[Gh]:i.ONE_MINUS_SRC_COLOR,[Ql]:i.ONE_MINUS_SRC_ALPHA,[zh]:i.ONE_MINUS_DST_COLOR,[Vh]:i.ONE_MINUS_DST_ALPHA,[Xh]:i.CONSTANT_COLOR,[Jh]:i.ONE_MINUS_CONSTANT_COLOR,[Kh]:i.CONSTANT_ALPHA,[Zh]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(I,ee,ae,xe,Te,Ee,Je,le,nt,He){if(I===Zi){p===!0&&(z(i.BLEND),p=!1);return}if(p===!1&&(Me(i.BLEND),p=!0),I!==Ph){if(I!==g||He!==C){if((v!==Yi||w!==Yi)&&(i.blendEquation(i.FUNC_ADD),v=Yi,w=Yi),He)switch(I){case Ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cr:i.blendFunc(i.ONE,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ze("WebGLState: Invalid blending: ",I);break}else switch(I){case Ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zl:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yl:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",I);break}E=null,A=null,T=null,_=null,M.set(0,0,0),P=0,g=I,C=He}return}Te=Te||ee,Ee=Ee||ae,Je=Je||xe,(ee!==v||Te!==w)&&(i.blendEquationSeparate(Z[ee],Z[Te]),v=ee,w=Te),(ae!==E||xe!==A||Ee!==T||Je!==_)&&(i.blendFuncSeparate(me[ae],me[xe],me[Ee],me[Je]),E=ae,A=xe,T=Ee,_=Je),(le.equals(M)===!1||nt!==P)&&(i.blendColor(le.r,le.g,le.b,nt),M.copy(le),P=nt),g=I,C=!1}function ye(I,ee){I.side===zt?z(i.CULL_FACE):Me(i.CULL_FACE);let ae=I.side===Yt;ee&&(ae=!ae),fe(ae),I.blending===Ns&&I.transparent===!1?ce(Zi):ce(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let xe=I.stencilWrite;o.setTest(xe),xe&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),je(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):z(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(I){L!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),L=I)}function We(I){I!==Ch?(Me(i.CULL_FACE),I!==G&&(I===Kl?i.cullFace(i.BACK):I===Rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):z(i.CULL_FACE),G=I}function Le(I){I!==N&&(X&&i.lineWidth(I),N=I)}function je(I,ee,ae){I?(Me(i.POLYGON_OFFSET_FILL),(H!==ee||V!==ae)&&(H=ee,V=ae,a.getReversed()&&(ee=-ee,ae=-ae),i.polygonOffset(ee,ae))):z(i.POLYGON_OFFSET_FILL)}function tt(I){I?Me(i.SCISSOR_TEST):z(i.SCISSOR_TEST)}function st(I){I===void 0&&(I=i.TEXTURE0+W-1),ie!==I&&(i.activeTexture(I),ie=I)}function F(I,ee,ae){ae===void 0&&(ie===null?ae=i.TEXTURE0+W-1:ae=ie);let xe=be[ae];xe===void 0&&(xe={type:void 0,texture:void 0},be[ae]=xe),(xe.type!==I||xe.texture!==ee)&&(ie!==ae&&(i.activeTexture(ae),ie=ae),i.bindTexture(I,ee||ke[I]),xe.type=I,xe.texture=ee)}function Ue(){let I=be[ie];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function et(){try{i.compressedTexImage2D(...arguments)}catch(I){Ze("WebGLState:",I)}}function St(){try{i.compressedTexImage3D(...arguments)}catch(I){Ze("WebGLState:",I)}}function Se(){try{i.texSubImage2D(...arguments)}catch(I){Ze("WebGLState:",I)}}function wt(){try{i.texSubImage3D(...arguments)}catch(I){Ze("WebGLState:",I)}}function ue(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Ze("WebGLState:",I)}}function de(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Ze("WebGLState:",I)}}function y(){try{i.texStorage2D(...arguments)}catch(I){Ze("WebGLState:",I)}}function x(){try{i.texStorage3D(...arguments)}catch(I){Ze("WebGLState:",I)}}function D(){try{i.texImage2D(...arguments)}catch(I){Ze("WebGLState:",I)}}function ne(){try{i.texImage3D(...arguments)}catch(I){Ze("WebGLState:",I)}}function j(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function he(I,ee){d[I]!==ee&&(i.pixelStorei(I,ee),d[I]=ee)}function ge(I){Y.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Y.copy(I))}function $(I){ve.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ve.copy(I))}function te(I,ee){let ae=c.get(ee);ae===void 0&&(ae=new WeakMap,c.set(ee,ae));let xe=ae.get(I);xe===void 0&&(xe=i.getUniformBlockIndex(ee,I.name),i.uniformBlockBinding(ee,xe,xe),ae.set(I,xe))}function _e(I,ee,ae){let Te=c.get(ee).get(I);l[Te]!==ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,Te,ae),l[Te]=ae)}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},ie=null,be={},u={},l={},f=new WeakMap,m=[],S=null,p=!1,g=null,v=null,E=null,A=null,w=null,T=null,_=null,M=new qe(0,0,0),P=0,C=!1,L=null,G=null,N=null,H=null,V=null,Y.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Me,disable:z,bindFramebuffer:re,getBoundFramebuffer:K,drawBuffers:pe,useProgram:Fe,setBlending:ce,setMaterial:ye,setFlipSided:fe,setCullFace:We,setLineWidth:Le,setPolygonOffset:je,setScissorTest:tt,activeTexture:st,bindTexture:F,unbindTexture:Ue,compressedTexImage2D:et,compressedTexImage3D:St,texImage2D:D,texImage3D:ne,pixelStorei:he,getParameter:j,updateUBOMapping:te,uniformBlockBinding:_e,texStorage2D:y,texStorage3D:x,texSubImage2D:Se,texSubImage3D:wt,compressedTexSubImage2D:ue,compressedTexSubImage3D:de,scissor:ge,viewport:$,reset:Ne}}function x_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,S=new FinalizationRegistry(y=>m.delete(y)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,x){return p?new OffscreenCanvas(y,x):ys("canvas")}function v(y,x,D){let ne=1,j=de(y);if((j.width>D||j.height>D)&&(ne=D/Math.max(j.width,j.height)),ne<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let he=Math.floor(ne*j.width),ge=Math.floor(ne*j.height);u===void 0&&(u=g(he,ge));let $=x?g(he,ge):u;return $.width=he,$.height=ge,$.getContext("2d").drawImage(y,0,0,he,ge),Ye("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+he+"x"+ge+")."),$}else return"data"in y&&Ye("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),y;return y}function E(y){return y.type===cn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:y.generateMipmaps}function A(y){i.generateMipmap(y)}function w(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(y,x,D,ne,j,he=!1){if(y!==null){if(i[y]!==void 0)return i[y];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let ge;ne&&(ge=e.get("EXT_texture_norm16"),ge||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=x;if(x===i.RED&&(D===i.FLOAT&&($=i.R32F),D===i.HALF_FLOAT&&($=i.R16F),D===i.UNSIGNED_BYTE&&($=i.R8),D===i.UNSIGNED_SHORT&&ge&&($=ge.R16_EXT),D===i.SHORT&&ge&&($=ge.R16_SNORM_EXT)),x===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&($=i.R8UI),D===i.UNSIGNED_SHORT&&($=i.R16UI),D===i.UNSIGNED_INT&&($=i.R32UI),D===i.BYTE&&($=i.R8I),D===i.SHORT&&($=i.R16I),D===i.INT&&($=i.R32I)),x===i.RG&&(D===i.FLOAT&&($=i.RG32F),D===i.HALF_FLOAT&&($=i.RG16F),D===i.UNSIGNED_BYTE&&($=i.RG8),D===i.UNSIGNED_SHORT&&ge&&($=ge.RG16_EXT),D===i.SHORT&&ge&&($=ge.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&($=i.RG8UI),D===i.UNSIGNED_SHORT&&($=i.RG16UI),D===i.UNSIGNED_INT&&($=i.RG32UI),D===i.BYTE&&($=i.RG8I),D===i.SHORT&&($=i.RG16I),D===i.INT&&($=i.RG32I)),x===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&($=i.RGB8UI),D===i.UNSIGNED_SHORT&&($=i.RGB16UI),D===i.UNSIGNED_INT&&($=i.RGB32UI),D===i.BYTE&&($=i.RGB8I),D===i.SHORT&&($=i.RGB16I),D===i.INT&&($=i.RGB32I)),x===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&($=i.RGBA8UI),D===i.UNSIGNED_SHORT&&($=i.RGBA16UI),D===i.UNSIGNED_INT&&($=i.RGBA32UI),D===i.BYTE&&($=i.RGBA8I),D===i.SHORT&&($=i.RGBA16I),D===i.INT&&($=i.RGBA32I)),x===i.RGB&&(D===i.UNSIGNED_SHORT&&ge&&($=ge.RGB16_EXT),D===i.SHORT&&ge&&($=ge.RGB16_SNORM_EXT),D===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),x===i.RGBA){let te=he?rr:ut.getTransfer(j);D===i.FLOAT&&($=i.RGBA32F),D===i.HALF_FLOAT&&($=i.RGBA16F),D===i.UNSIGNED_BYTE&&($=te===yt?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT&&ge&&($=ge.RGBA16_EXT),D===i.SHORT&&ge&&($=ge.RGBA16_SNORM_EXT),D===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function _(y,x){let D;return y?x===null||x===Nn||x===Qi?D=i.DEPTH24_STENCIL8:x===cn?D=i.DEPTH32F_STENCIL8:x===Fs&&(D=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Nn||x===Qi?D=i.DEPTH_COMPONENT24:x===cn?D=i.DEPTH_COMPONENT32F:x===Fs&&(D=i.DEPTH_COMPONENT16),D}function M(y,x){return E(y)===!0||y.isFramebufferTexture&&y.minFilter!==Dt&&y.minFilter!==Zt?Math.log2(Math.max(x.width,x.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?x.mipmaps.length:1}function P(y){let x=new WeakRef(y);n.get(y).__ref=x,m.add(x),S.register(y,x,x)}function C(y){let x=n.get(y).__ref;x!==void 0&&(m.delete(x),S.unregister(x))}function L(y){N(y.target)}function G(y){H(y.target)}function N(y){y.removeEventListener("dispose",L),C(y),W(y),y.isVideoTexture&&h.delete(y),y.isHTMLTexture&&d.delete(y)}function H(y){y.removeEventListener("dispose",G),C(y),O(y)}function V(){for(let y of m){let x=y.deref();x!==void 0&&(x.isRenderTarget===!0?H(x):N(x))}m.clear(),d.clear()}function W(y){let x=n.get(y);if(x.__webglInit===void 0)return;let D=y.source,ne=f.get(D);if(ne){let j=ne[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&X(y),Object.keys(ne).length===0&&f.delete(D)}n.remove(y)}function X(y){let x=n.get(y);i.deleteTexture(x.__webglTexture);let D=y.source,ne=f.get(D);delete ne[x.__cacheKey],a.memory.textures--}function O(y){let x=n.get(y);x.__depthDisposeCallback&&x.__depthDisposeCallback();let D=y.depthTexture;if(D&&D.renderTarget===y&&N(D),y.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(x.__webglFramebuffer[j]))for(let he=0;he<x.__webglFramebuffer[j].length;he++)i.deleteFramebuffer(x.__webglFramebuffer[j][he]);else i.deleteFramebuffer(x.__webglFramebuffer[j]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[j])}else{if(Array.isArray(x.__webglFramebuffer))for(let j=0;j<x.__webglFramebuffer.length;j++)i.deleteFramebuffer(x.__webglFramebuffer[j]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let j=0;j<x.__webglColorRenderbuffer.length;j++)x.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[j]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ne=y.textures;for(let j=0,he=ne.length;j<he;j++){let ge=n.get(ne[j]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),a.memory.textures--),n.remove(ne[j])}n.remove(y)}let q=0;function ie(){q=0}function be(){return q}function Ae(y){q=y}function Be(){let y=q;return y>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,y}function Y(y){let x=[];return x.push(y.wrapS),x.push(y.wrapT),x.push(y.wrapR||0),x.push(y.magFilter),x.push(y.minFilter),x.push(y.anisotropy),x.push(y.internalFormat),x.push(y.format),x.push(y.type),x.push(y.generateMipmaps),x.push(y.mipmapsAutoUpdate),x.push(y.premultiplyAlpha),x.push(y.flipY),x.push(y.unpackAlignment),x.push(y.colorSpace),x.join()}function ve(y,x){let D=n.get(y);if(y.isVideoTexture&&wt(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&D.__version!==y.version){let ne=y.image;if(ne===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(D,y,x);return}}else y.isExternalTexture&&(D.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+x)}function De(y,x){let D=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&D.__version!==y.version){ce(D,y,x);return}else y.isExternalTexture&&(D.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+x)}function ke(y,x){let D=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&D.__version!==y.version){ce(D,y,x);return}t.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+x)}function Me(y,x){let D=n.get(y);if(y.version>0&&D.__version!==y.version){ye(D,y,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+x)}let z={[Ia]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[Pa]:i.MIRRORED_REPEAT},re={[Dt]:i.NEAREST,[ho]:i.NEAREST_MIPMAP_NEAREST,[ac]:i.NEAREST_MIPMAP_LINEAR,[Zt]:i.LINEAR,[Qh]:i.LINEAR_MIPMAP_NEAREST,[qi]:i.LINEAR_MIPMAP_LINEAR},K={[tu]:i.NEVER,[mc]:i.ALWAYS,[nu]:i.LESS,[fc]:i.LEQUAL,[iu]:i.EQUAL,[pc]:i.GEQUAL,[su]:i.GREATER,[ru]:i.NOTEQUAL};function pe(y,x){let D=x.magFilter,ne=x.minFilter;if(x.type===cn&&x.format!==Wn&&x.format!==Zn&&e.has("OES_texture_float_linear")===!1&&((D!==Dt||ne!==Dt&&ne!==ho)&&kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),D=Dt,ne=ne!==Dt&&ne!==Zt&&x.mipmaps.length>0?ho:Dt),i.texParameteri(y,i.TEXTURE_WRAP_S,z[x.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,z[x.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,z[x.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,re[D]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,re[ne]),x.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,K[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Dt||x.minFilter!==ac&&x.minFilter!==qi||x.type===cn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(y,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Fe(y,x){let D=!1;y.__webglInit===void 0&&(y.__webglInit=!0,x.addEventListener("dispose",L),P(x));let ne=x.source,j=f.get(ne);j===void 0&&(j={},f.set(ne,j));let he=Y(x);if(he!==y.__cacheKey){j[he]===void 0&&(j[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),j[he].usedTimes++;let ge=j[y.__cacheKey];ge!==void 0&&(j[y.__cacheKey].usedTimes--,ge.usedTimes===0&&X(x)),y.__cacheKey=he,y.__webglTexture=j[he].texture}return D}function Z(y,x,D){return Math.floor(Math.floor(y/D)/x)}function me(y,x,D,ne){let he=y.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,D,ne,x.data);else{he.sort((Ne,I)=>Ne.start-I.start);let ge=0;for(let Ne=1;Ne<he.length;Ne++){let I=he[ge],ee=he[Ne],ae=I.start+I.count,xe=Z(ee.start,x.width,4),Te=Z(I.start,x.width,4);ee.start<=ae+1&&xe===Te&&Z(ee.start+ee.count-1,x.width,4)===xe?I.count=Math.max(I.count,ee.start+ee.count-I.start):(++ge,he[ge]=ee)}he.length=ge+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),_e=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Ne=0,I=he.length;Ne<I;Ne++){let ee=he[Ne],ae=Math.floor(ee.start/4),xe=Math.ceil(ee.count/4),Te=ae%x.width,Ee=Math.floor(ae/x.width),Je=xe,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(i.TEXTURE_2D,0,Te,Ee,Je,le,D,ne,x.data)}y.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e)}}function ce(y,x,D){let ne=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ne=i.TEXTURE_3D);let j=Fe(y,x),he=x.source;t.bindTexture(ne,y.__webglTexture,i.TEXTURE0+D);let ge=n.get(he);if(he.version!==ge.__version||j===!0){if(t.activeTexture(i.TEXTURE0+D),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let le=ut.getPrimaries(ut.workingColorSpace),nt=x.colorSpace===di?null:ut.getPrimaries(x.colorSpace),He=x.colorSpace===di||le===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let te=v(x.image,!1,s.maxTextureSize);te=ue(x,te);let _e=r.convert(x.format,x.colorSpace),Ne=r.convert(x.type),I=T(x.internalFormat,_e,Ne,x.normalized,x.colorSpace,x.isVideoTexture);pe(ne,x);let ee,ae=x.mipmaps,xe=x.isVideoTexture!==!0,Te=ge.__version===void 0||j===!0,Ee=he.dataReady,Je=M(x,te);if(x.isDepthTexture)I=_(x.format===Zn,x.type),Te&&(xe?t.texStorage2D(i.TEXTURE_2D,1,I,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,I,te.width,te.height,0,_e,Ne,null));else if(x.isDataTexture)if(ae.length>0){xe&&Te&&t.texStorage2D(i.TEXTURE_2D,Je,I,ae[0].width,ae[0].height);for(let le=0,nt=ae.length;le<nt;le++)ee=ae[le],xe?Ee&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,ee.width,ee.height,_e,Ne,ee.data):t.texImage2D(i.TEXTURE_2D,le,I,ee.width,ee.height,0,_e,Ne,ee.data);x.generateMipmaps=!1}else xe?(Te&&t.texStorage2D(i.TEXTURE_2D,Je,I,te.width,te.height),Ee&&me(x,te,_e,Ne)):t.texImage2D(i.TEXTURE_2D,0,I,te.width,te.height,0,_e,Ne,te.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){xe&&Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,I,ae[0].width,ae[0].height,te.depth);for(let le=0,nt=ae.length;le<nt;le++)if(ee=ae[le],x.format!==Bn)if(_e!==null)if(xe){if(Ee)if(x.layerUpdates.size>0){let He=bc(ee.width,ee.height,x.format,x.type);for(let Re of x.layerUpdates){let Ke=ee.data.subarray(Re*He/ee.data.BYTES_PER_ELEMENT,(Re+1)*He/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,Re,ee.width,ee.height,1,_e,Ke)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,ee.width,ee.height,te.depth,_e,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,I,ee.width,ee.height,te.depth,0,ee.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,ee.width,ee.height,te.depth,_e,Ne,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,I,ee.width,ee.height,te.depth,0,_e,Ne,ee.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{xe&&Te&&t.texStorage2D(i.TEXTURE_2D,Je,I,ae[0].width,ae[0].height);for(let le=0,nt=ae.length;le<nt;le++)ee=ae[le],x.format!==Bn?_e!==null?xe?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,ee.width,ee.height,_e,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,le,I,ee.width,ee.height,0,ee.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Ee&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,ee.width,ee.height,_e,Ne,ee.data):t.texImage2D(i.TEXTURE_2D,le,I,ee.width,ee.height,0,_e,Ne,ee.data)}else if(x.isDataArrayTexture)if(xe){if(Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,I,te.width,te.height,te.depth),Ee)if(x.layerUpdates.size>0){let le=bc(te.width,te.height,x.format,x.type);for(let nt of x.layerUpdates){let He=te.data.subarray(nt*le/te.data.BYTES_PER_ELEMENT,(nt+1)*le/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,te.width,te.height,1,_e,Ne,He)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,_e,Ne,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,te.width,te.height,te.depth,0,_e,Ne,te.data);else if(x.isData3DTexture)xe?(Te&&t.texStorage3D(i.TEXTURE_3D,Je,I,te.width,te.height,te.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,_e,Ne,te.data)):t.texImage3D(i.TEXTURE_3D,0,I,te.width,te.height,te.depth,0,_e,Ne,te.data);else if(x.isFramebufferTexture){if(Te)if(xe)t.texStorage2D(i.TEXTURE_2D,Je,I,te.width,te.height);else{let le=te.width,nt=te.height;for(let He=0;He<Je;He++)t.texImage2D(i.TEXTURE_2D,He,I,le,nt,0,_e,Ne,null),le>>=1,nt>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let le=i.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==le){le.appendChild(te),d.add(x),le.onpaint=Ke=>{let Nt=Ke.changedElements;for(let hn of d)Nt.includes(hn.image)&&(hn.needsUpdate=!0)},le.requestPaint();return}let nt;try{nt=le.getElementImageDefaultSize(te)}catch(Ke){if(Ke.name!=="InvalidStateError")throw Ke;le.requestPaint();return}let He=Math.ceil(nt.width),Re=Math.ceil(nt.height);if(He===0||Re===0)return;(Te||y.__width!==He||y.__height!==Re)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,He,Re,0,i.RGBA,i.UNSIGNED_BYTE,null),y.__width=He,y.__height=Re),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,te,{width:He,height:Re}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ae.length>0){if(xe&&Te){let le=de(ae[0]);t.texStorage2D(i.TEXTURE_2D,Je,I,le.width,le.height)}for(let le=0,nt=ae.length;le<nt;le++)ee=ae[le],xe?Ee&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,_e,Ne,ee):t.texImage2D(i.TEXTURE_2D,le,I,_e,Ne,ee);x.generateMipmaps=!1}else if(xe){if(Te){let le=de(te);t.texStorage2D(i.TEXTURE_2D,Je,I,le.width,le.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Ne,te)}else t.texImage2D(i.TEXTURE_2D,0,I,_e,Ne,te);E(x)&&x.mipmapsAutoUpdate===!0&&A(ne),ge.__version=he.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function ye(y,x,D){if(x.image.length!==6)return;let ne=Fe(y,x),j=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+D);let he=n.get(j);if(j.version!==he.__version||ne===!0){t.activeTexture(i.TEXTURE0+D);let ge=ut.getPrimaries(ut.workingColorSpace),$=x.colorSpace===di?null:ut.getPrimaries(x.colorSpace),te=x.colorSpace===di||ge===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let _e=x.isCompressedTexture||x.image[0].isCompressedTexture,Ne=x.image[0]&&x.image[0].isDataTexture,I=[];for(let Re=0;Re<6;Re++)!_e&&!Ne?I[Re]=v(x.image[Re],!0,s.maxCubemapSize):I[Re]=Ne?x.image[Re].image:x.image[Re],I[Re]=ue(x,I[Re]);let ee=I[0],ae=r.convert(x.format,x.colorSpace),xe=r.convert(x.type),Te=T(x.internalFormat,ae,xe,x.normalized,x.colorSpace),Ee=x.isVideoTexture!==!0,Je=he.__version===void 0||ne===!0,le=j.dataReady,nt=M(x,ee);pe(i.TEXTURE_CUBE_MAP,x);let He;if(x.isDepthTexture){if(Te=_(x.format===Zn,x.type),Je)if(Ee)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Te,ee.width,ee.height);else for(let Re=0;Re<6;Re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,ee.width,ee.height,0,ae,xe,null)}else if(_e){Ee&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Te,ee.width,ee.height);for(let Re=0;Re<6;Re++){He=I[Re].mipmaps;for(let Ke=0;Ke<He.length;Ke++){let Nt=He[Ke];x.format!==Bn?ae!==null?Ee?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ke,0,0,Nt.width,Nt.height,ae,Nt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ke,Te,Nt.width,Nt.height,0,Nt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ke,0,0,Nt.width,Nt.height,ae,xe,Nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ke,Te,Nt.width,Nt.height,0,ae,xe,Nt.data)}}}else{if(He=x.mipmaps,Ee&&Je){He.length>0&&nt++;let Re=de(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Te,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(Ne){Ee?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,I[Re].width,I[Re].height,ae,xe,I[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,I[Re].width,I[Re].height,0,ae,xe,I[Re].data);for(let Ke=0;Ke<He.length;Ke++){let hn=He[Ke].image[Re].image;Ee?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ke+1,0,0,hn.width,hn.height,ae,xe,hn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ke+1,Te,hn.width,hn.height,0,ae,xe,hn.data)}}else{Ee?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,ae,xe,I[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,ae,xe,I[Re]);for(let Ke=0;Ke<He.length;Ke++){let Nt=He[Ke];Ee?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ke+1,0,0,ae,xe,Nt.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ke+1,Te,ae,xe,Nt.image[Re])}}}E(x)&&x.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),he.__version=j.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function fe(y,x,D,ne,j,he){let ge=r.convert(D.format,D.colorSpace),$=r.convert(D.type),te=T(D.internalFormat,ge,$,D.normalized,D.colorSpace),_e=n.get(x),Ne=n.get(D);if(Ne.__renderTarget=x,!_e.__hasExternalTextures){let I=Math.max(1,x.width>>he),ee=Math.max(1,x.height>>he);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,he,te,I,ee,x.depth,0,ge,$,null):t.texImage2D(j,he,te,I,ee,0,ge,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),Se(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,j,Ne.__webglTexture,0,St(x)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,j,Ne.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(y,x,D){if(i.bindRenderbuffer(i.RENDERBUFFER,y),x.depthBuffer){let ne=x.depthTexture,j=ne&&ne.isDepthTexture?ne.type:null,he=_(x.stencilBuffer,j),ge=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Se(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St(x),he,x.width,x.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,St(x),he,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,he,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,y)}else{let ne=x.textures;for(let j=0;j<ne.length;j++){let he=ne[j],ge=r.convert(he.format,he.colorSpace),$=r.convert(he.type),te=T(he.internalFormat,ge,$,he.normalized,he.colorSpace);Se(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St(x),te,x.width,x.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,St(x),te,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,te,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(y,x,D){let ne=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(x.depthTexture);j.__renderTarget=x;let he=ne?x.depthTexture.image[0]:x.depthTexture.image;(!j.__webglTexture||he.width!==x.width||he.height!==x.height)&&(he.width=x.width,he.height=x.height,x.depthTexture.needsUpdate=!0),ne?Me(x.depthTexture,0):ve(x.depthTexture,0);let ge=j.__webglTexture,$=St(x),te=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+D:i.TEXTURE_2D,_e=x.depthTexture.format===Zn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Wn)Se(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,te,ge,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,_e,te,ge,0);else if(x.depthTexture.format===Zn)Se(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,te,ge,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,_e,te,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(y){let x=n.get(y),D=y.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==y.depthTexture){let ne=y.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ne){let j=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ne.removeEventListener("dispose",j)};ne.addEventListener("dispose",j),x.__depthDisposeCallback=j}x.__boundDepthTexture=ne}if(y.depthTexture&&!x.__autoAllocateDepthBuffer)if(D)for(let ne=0;ne<6;ne++)Le(x.__webglFramebuffer[ne],y,ne);else y.texture.mipmaps.length>0?Le(x.__webglFramebuffer[0],y,0):Le(x.__webglFramebuffer,y,0);else if(D){x.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[ne]),x.__webglDepthbuffer[ne]===void 0)x.__webglDepthbuffer[ne]=i.createRenderbuffer(),We(x.__webglDepthbuffer[ne],y,!1);else{let j=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=x.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,he)}}else if(y.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),We(x.__webglDepthbuffer,y,!1);else{let j=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(y,x,D){let ne=n.get(y);x!==void 0&&fe(ne.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&je(y)}function st(y){let x=y.texture,D=n.get(y),ne=n.get(x);y.addEventListener("dispose",G),P(y);let j=y.textures,he=y.isWebGLCubeRenderTarget===!0,ge=j.length>1;if(ge||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=x.version,a.memory.textures++),he){D.__webglFramebuffer=[];for(let $=0;$<6;$++)if(x.mipmaps.length>0){D.__webglFramebuffer[$]=[];for(let te=0;te<x.mipmaps.length;te++)D.__webglFramebuffer[$][te]=i.createFramebuffer()}else D.__webglFramebuffer[$]=i.createFramebuffer()}else{if(x.mipmaps.length>0){D.__webglFramebuffer=[];for(let $=0;$<x.mipmaps.length;$++)D.__webglFramebuffer[$]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(ge)for(let $=0,te=j.length;$<te;$++){let _e=n.get(j[$]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&Se(y)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){let te=j[$];D.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[$]);let _e=r.convert(te.format,te.colorSpace),Ne=r.convert(te.type),I=T(te.internalFormat,_e,Ne,te.normalized,te.colorSpace,y.isXRRenderTarget===!0),ee=St(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,I,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,D.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),We(D.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),pe(i.TEXTURE_CUBE_MAP,x);for(let $=0;$<6;$++)if(x.mipmaps.length>0)for(let te=0;te<x.mipmaps.length;te++)fe(D.__webglFramebuffer[$][te],y,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,te);else fe(D.__webglFramebuffer[$],y,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);E(x)?A(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let $=0,te=j.length;$<te;$++){let _e=j[$],Ne=n.get(_e),I=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(I=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,Ne.__webglTexture),pe(I,_e),fe(D.__webglFramebuffer,y,_e,i.COLOR_ATTACHMENT0+$,I,0),E(_e)&&A(I)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&($=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,ne.__webglTexture),pe($,x),x.mipmaps.length>0)for(let te=0;te<x.mipmaps.length;te++)fe(D.__webglFramebuffer[te],y,x,i.COLOR_ATTACHMENT0,$,te);else fe(D.__webglFramebuffer,y,x,i.COLOR_ATTACHMENT0,$,0);E(x)?A($):x.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}y.depthBuffer&&je(y)}function F(y){let x=y.textures;for(let D=0,ne=x.length;D<ne;D++){let j=x[D];if(E(j)&&j.mipmapsAutoUpdate===!0){let he=w(y),ge=n.get(j).__webglTexture;t.bindTexture(he,ge),A(he),t.unbindTexture()}}}let Ue=[];function et(y){if(y.samples>0){if(Se(y)===!1){let x=y.textures,D=y.width,ne=y.height,j=i.COLOR_BUFFER_BIT,he=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(y),$=x.length>1;if($)for(let _e=0;_e<x.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let _e=0;_e<x.length;_e++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[_e]);let Ne=n.get(x[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ne,0)}i.blitFramebuffer(0,0,D,ne,0,0,D,ne,j,i.NEAREST),l===!0&&(Ue.length=0,Ue.push(i.COLOR_ATTACHMENT0+_e),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&Ue.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let _e=0;_e<x.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,ge.__webglColorRenderbuffer[_e]);let Ne=n.get(x[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,Ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&l){let x=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function St(y){return Math.min(s.maxSamples,y.samples)}function Se(y){let x=n.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function wt(y){let x=a.render.frame;h.get(y)!==x&&(h.set(y,x),y.update())}function ue(y,x){let D=y.colorSpace,ne=y.format,j=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||D!==ki&&D!==di&&(ut.getTransfer(D)===yt?(ne!==Bn||j!==un)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",D)),x}function de(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=Be,this.resetTextureUnits=ie,this.getTextureUnits=be,this.setTextureUnits=Ae,this.setTexture2D=ve,this.setTexture2DArray=De,this.setTexture3D=ke,this.setTextureCube=Me,this.rebindTextures=tt,this.setupRenderTarget=st,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Se,this.dispose=V}function v_(i,e){function t(n,s=di){let r,a=ut.getTransfer(s);if(n===un)return i.UNSIGNED_BYTE;if(n===fo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===po)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===oc)return i.BYTE;if(n===lc)return i.SHORT;if(n===Fs)return i.UNSIGNED_SHORT;if(n===uo)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===uc)return i.ALPHA;if(n===dc)return i.RGB;if(n===Bn)return i.RGBA;if(n===Wn)return i.DEPTH_COMPONENT;if(n===Zn)return i.DEPTH_STENCIL;if(n===mo)return i.RED;if(n===go)return i.RED_INTEGER;if(n===Pi)return i.RG;if(n===_o)return i.RG_INTEGER;if(n===xo)return i.RGBA_INTEGER;if(n===Pr||n===Dr||n===Lr||n===Nr)if(a===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vo||n===Mo||n===yo||n===So)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===So)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bo||n===Ao||n===To||n===Eo||n===wo||n===Fr||n===Co)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bo||n===Ao)return a===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===To)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Eo)return r.COMPRESSED_R11_EAC;if(n===wo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fr)return r.COMPRESSED_RG11_EAC;if(n===Co)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ro||n===Io||n===Po||n===Do||n===Lo||n===No||n===Fo||n===Bo||n===Uo||n===Oo||n===Go||n===Ho||n===Vo||n===ko)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ro)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Io)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Po)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Do)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===No)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Go)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ho)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ko)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zo||n===Wo||n===Xo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===zo)return a===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jo||n===Ko||n===Br||n===Zo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Br)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var M_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y_=`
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

}`,Oc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ot({vertexShader:M_,fragmentShader:y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new Ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gc=class extends Xn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,S=typeof XRWebGLBinding<"u",p=new Oc,g={},v=t.getContextAttributes(),E=null,A=null,w=[],T=[],_=new oe,M=null,P=null,C=new rn;C.viewport=new gt;let L=new rn;L.viewport=new gt;let G=[C,L],N=new oo,H=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ve=w[Y];return ve===void 0&&(ve=new As,w[Y]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(Y){let ve=w[Y];return ve===void 0&&(ve=new As,w[Y]=ve),ve.getGripSpace()},this.getHand=function(Y){let ve=w[Y];return ve===void 0&&(ve=new As,w[Y]=ve),ve.getHandSpace()};function W(Y){let ve=T.indexOf(Y.inputSource);if(ve===-1)return;let De=w[ve];De!==void 0&&(De.update(Y.inputSource,Y.frame,c||a),De.dispatchEvent({type:Y.type,data:Y.inputSource}))}function X(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",O);for(let Y=0;Y<w.length;Y++){let ve=T[Y];ve!==null&&(T[Y]=null,w[Y].disconnect(ve))}H=null,V=null,p.reset();for(let Y in g)delete g[Y];if(e.setRenderTarget(E),f=null,u=null,d=null,s=null,A=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),P!==null){let Y=P.camera;Y.fov=P.fov,Y.zoom=P.zoom,Y.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",X),s.addEventListener("inputsourceschange",O),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,ke=null,Me=null;v.depth&&(Me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=v.stencil?Zn:Wn,ke=v.stencil?Qi:Nn);let z={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(z),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),A=new _n(u.textureWidth,u.textureHeight,{format:Bn,type:un,depthTexture:new li(u.textureWidth,u.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let De={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new _n(f.framebufferWidth,f.framebufferHeight,{format:Bn,type:un,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Be.setContext(s),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function O(Y){for(let ve=0;ve<Y.removed.length;ve++){let De=Y.removed[ve],ke=T.indexOf(De);ke>=0&&(T[ke]=null,w[ke].disconnect(De))}for(let ve=0;ve<Y.added.length;ve++){let De=Y.added[ve],ke=T.indexOf(De);if(ke===-1){for(let z=0;z<w.length;z++)if(z>=T.length){T.push(De),ke=z;break}else if(T[z]===null){T[z]=De,ke=z;break}if(ke===-1)break}let Me=w[ke];Me&&Me.connect(De)}}function q(Y,ve){ve===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ve.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ve=Y.near,De=Y.far;p.texture!==null&&(p.depthNear>0&&(ve=p.depthNear),p.depthFar>0&&(De=p.depthFar)),N.near=L.near=C.near=ve,N.far=L.far=C.far=De,(H!==N.near||V!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),H=N.near,V=N.far),N.layers.mask=Y.layers.mask|6,C.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let ke=Y.parent,Me=N.cameras;q(N,ke);for(let z=0;z<Me.length;z++)q(Me[z],ke);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&Y.isPerspectiveCamera&&(P={camera:Y,fov:Y.fov,zoom:Y.zoom}),ie(Y,N,ke)};function ie(Y,ve,De){De===null?Y.matrix.copy(ve.matrixWorld):(Y.matrix.copy(De.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ve.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ve.projectionMatrix),Y.projectionMatrixInverse.copy(ve.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=La*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(Y){return g[Y]};let be=null;function Ae(Y,ve){if(h=ve.getViewerPose(c||a),m=ve,h!==null){let De=h.views;f!==null&&(e.setRenderTargetFramebuffer(A,f.framebuffer),e.setRenderTarget(A));let ke=!1;De.length!==N.cameras.length&&(N.cameras.length=0,ke=!0);for(let K=0;K<De.length;K++){let pe=De[K],Fe=null;if(f!==null)Fe=f.getViewport(pe);else{let me=d.getViewSubImage(u,pe);Fe=me.viewport,K===0&&(e.setRenderTargetTextures(A,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(A))}let Z=G[K];Z===void 0&&(Z=new rn,Z.layers.enable(K),Z.viewport=new gt,G[K]=Z),Z.matrix.fromArray(pe.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(pe.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),K===0&&(N.matrix.copy(Z.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ke===!0&&N.cameras.push(Z)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let K=d.getDepthInformation(De[0]);K&&K.isValid&&K.texture&&p.init(K,s.renderState)}if(Me&&Me.includes("camera-access")&&S){e.state.unbindTexture(),d=n.getBinding();for(let K=0;K<De.length;K++){let pe=De[K].camera;if(pe){let Fe=g[pe];Fe||(Fe=new fr,g[pe]=Fe);let Z=d.getCameraImage(pe);Fe.sourceTexture=Z}}}}for(let De=0;De<w.length;De++){let ke=T[De],Me=w[De];ke!==null&&Me!==void 0&&Me.update(ke,ve,c||a)}be&&be(Y,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),m=null}let Be=new Hu;Be.setAnimationLoop(Ae),this.setAnimationLoop=function(Y){be=Y},this.dispose=function(){}}},S_=new ct,qu=new $e;qu.set(-1,0,0,0,1,0,0,0,1);function b_(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Mc(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,E,A){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,A)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),S(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,v,E):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Yt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Yt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=e.get(g),E=v.envMap,A=v.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(S_.makeRotationFromEuler(A)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(qu),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,E){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=E*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Yt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function S(p,g){let v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function A_(i,e,t,n){let s={},r={};function a(v,E){let A=E.program;n.uniformBlockBinding(v,A,s[v.id])}function o(v,E){let A=s[v.id];A===void 0&&(m(v),A=l(v),s[v.id]=A,v.addEventListener("dispose",p));let w=E.program;n.updateUBOMapping(v,w);let T=e.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let E=i.createBuffer(),A=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],A=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,_=A.length;T<_;T++){let M=A[T];if(Array.isArray(M))for(let P=0,C=M.length;P<C;P++)h(M[P],T,P,w);else h(M,T,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,A,w){if(u(v,E,A,w)===!0){let T=v.__offset,_=v.value;if(Array.isArray(_)){let M=0;for(let P=0;P<_.length;P++){let C=_[P],L=S(C,!0);d(C,v.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}function d(v,E,A){typeof v=="number"||typeof v=="boolean"?E[A]=v:v.isMatrix3?(E[A]=v.elements[0],E[A+1]=v.elements[1],E[A+2]=v.elements[2],E[A+3]=0,E[A+4]=v.elements[3],E[A+5]=v.elements[4],E[A+6]=v.elements[5],E[A+7]=0,E[A+8]=v.elements[6],E[A+9]=v.elements[7],E[A+10]=v.elements[8],E[A+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-A),A):v.toArray(E,A)}function u(v,E,A,w){let T=v.value,_=E+"_"+A;if(Array.isArray(T)){w[_]===void 0&&(w[_]=[]);let M=w[_],P=!1;for(let C=0;C<T.length;C++)f(T[C],M,C)===!0&&(P=!0);return P}return f(T,w,_)}function f(v,E,A){if(E[A]===void 0)return typeof v=="number"||typeof v=="boolean"?E[A]=v:ArrayBuffer.isView(v)?E[A]=v.slice():E[A]=v.clone(),!0;{let w=E[A];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return E[A]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function m(v){let E=v.uniforms,A=0,w=16;for(let _=0,M=E.length;_<M;_++){let P=Array.isArray(E[_])?E[_]:[E[_]];for(let C=0,L=P.length;C<L;C++){let G=P[C],N=Array.isArray(G.value)?G.value:[G.value],H=Array.isArray(E[_])||Array.isArray(G.value),V=A;for(let X=0,O=N.length;X<O;X++){let q=N[X],ie=S(q,H),be=A%w,Ae=be%ie.boundary,Be=be+Ae;A+=Ae,Be!==0&&w-Be<ie.storage&&(A+=w-Be),X===0&&(V=A),A+=ie.storage}let W=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new W((A-V)/Float32Array.BYTES_PER_ELEMENT),G.__offset=V}}let T=A%w;return T>0&&(A+=w-T),v.__size=A,v.__cache={},this}function S(v,E){let A={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(A.boundary=4,A.storage=4):v.isVector2?(A.boundary=8,A.storage=8):v.isVector3||v.isColor?(A.boundary=16,A.storage=12):v.isVector4?(A.boundary=16,A.storage=16):v.isMatrix3?(A.boundary=16,A.storage=48):v.isMatrix4?(A.boundary=16,A.storage=64):v.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(A.boundary=16,A.storage=v.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function p(v){let E=v.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var T_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yn=null;function E_(){return Yn===null&&(Yn=new hr(T_,16,16,Pi,Fn),Yn.name="DFG_LUT",Yn.minFilter=Zt,Yn.magFilter=Zt,Yn.wrapS=Vn,Yn.wrapT=Vn,Yn.generateMipmaps=!1,Yn.needsUpdate=!0),Yn}var nl=class{constructor(e={}){let{canvas:t=ou(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=un}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let S=f,p=new Set([xo,_o,go]),g=new Set([un,Nn,Fs,Qi,fo,po]),v=new Uint32Array(4),E=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,T=null,_=[],M=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,G=null,N=null,H=null,V=null;this._outputColorSpace=gn;let W=0,X=0,O=null,q=-1,ie=null,be=new gt,Ae=new gt,Be=null,Y=new qe(0),ve=0,De=t.width,ke=t.height,Me=1,z=null,re=null,K=new gt(0,0,De,ke),pe=new gt(0,0,De,ke),Fe=!1,Z=new Ai,me=new Ga,ce=!1,ye=!1,fe=new ct,We=new R,Le=new gt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function st(){return O===null?Me:1}let F=n;function Ue(b,B){return t.getContext(b,B)}let et,St,Se,wt,ue,de,y,x,D,ne,j,he,ge,$,te,_e,Ne,I,ee,ae,xe,Te,Ee;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Re,!1),F===null){let B="webgl2";if(F=Ue(B,b),F===null)throw Ue(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(b){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Ze("WebGLRenderer: "+b.message),b}function Je(){et=new Ug(F),et.init(),xe=new v_(F,et),St=new Eg(F,et,e,xe),Se=new __(F,et),St.reversedDepthBuffer&&u&&Se.buffers.depth.setReversed(!0),N=F.createFramebuffer(),H=F.createFramebuffer(),V=F.createFramebuffer(),wt=new Hg(F),ue=new i_,de=new x_(F,et,Se,ue,St,xe,wt),y=new Bg(C),x=new Gf(F),Te=new Ag(F,x),D=new Og(F,x,wt,Te),ne=new kg(F,D,x,Te,wt),I=new Vg(F,St,de),te=new wg(ue),j=new n_(C,y,et,St,Te,te),he=new b_(C,ue),ge=new r_,$=new u_(et),Ne=new bg(C,y,Se,ne,m,l),_e=new g_(C,ne,St),Ee=new A_(F,wt,St,Se),ee=new Tg(F,et,wt),ae=new Gg(F,et,wt),wt.programs=j.programs,C.capabilities=St,C.extensions=et,C.properties=ue,C.renderLists=ge,C.shadowMap=_e,C.state=Se,C.info=wt}S!==un&&(P=new Wg(S,t.width,t.height,o,s,r));let le=new Gc(C,F);this.xr=le,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let b=et.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=et.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(b){b===void 0||b===Me||(Me=b,this.setSize(De,ke,!1))},this.getSize=function(b){return b.set(De,ke)},this.setSize=function(b,B,Q=!0){if(le.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}De=b,ke=B,t.width=Math.floor(b*Me),t.height=Math.floor(B*Me),Q===!0&&(t.style.width=b+"px",t.style.height=B+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set(De*Me,ke*Me).floor()},this.setDrawingBufferSize=function(b,B,Q){De=b,ke=B,Me=Q,t.width=Math.floor(b*Q),t.height=Math.floor(B*Q),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,b,B)},this.setEffects=function(b){if(S===un){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let B=0;B<b.length;B++)if(b[B].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(be)},this.getViewport=function(b){return b.copy(K)},this.setViewport=function(b,B,Q,k){b.isVector4?K.set(b.x,b.y,b.z,b.w):K.set(b,B,Q,k),Se.viewport(be.copy(K).multiplyScalar(st()).round())},this.getScissor=function(b){return b.copy(pe)},this.setScissor=function(b,B,Q,k){b.isVector4?pe.set(b.x,b.y,b.z,b.w):pe.set(b,B,Q,k),Se.scissor(Ae.copy(pe).multiplyScalar(st()).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(b){Se.setScissorTest(Fe=b)},this.setOpaqueSort=function(b){z=b},this.setTransparentSort=function(b){re=b},this.getClearColor=function(b){return b.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(b=!0,B=!0,Q=!0){let k=0;if(b){let J=!1;if(O!==null){let we=O.texture.format;J=p.has(we)}if(J){let we=O.texture.type,Oe=g.has(we),Ce=Ne.getClearColor(),Pe=Ne.getClearAlpha(),Xe=Ce.r,Qe=Ce.g,mt=Ce.b;Oe?(v[0]=Xe,v[1]=Qe,v[2]=mt,v[3]=Pe,F.clearBufferuiv(F.COLOR,0,v)):(E[0]=Xe,E[1]=Qe,E[2]=mt,E[3]=Pe,F.clearBufferiv(F.COLOR,0,E))}else k|=F.COLOR_BUFFER_BIT}B&&(k|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(k|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&F.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),G=b},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),P!==null&&P.dispose(),Ne.dispose(),ge.dispose(),$.dispose(),de.dispose(),ue.dispose(),y.dispose(),ne.dispose(),D.dispose(),Te.dispose(),Ee.dispose(),j.dispose(),le.dispose(),le.removeEventListener("sessionstart",mi),le.removeEventListener("sessionend",$n),ei.stop()};function nt(b){b.preventDefault(),_c("WebGLRenderer: Context Lost."),L=!0}function He(){_c("WebGLRenderer: Context Restored."),L=!1;let b=wt.autoReset,B=_e.enabled,Q=_e.autoUpdate,k=_e.needsUpdate,J=_e.type;Je(),wt.autoReset=b,_e.enabled=B,_e.autoUpdate=Q,_e.needsUpdate=k,_e.type=J}function Re(b){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ke(b){let B=b.target;B.removeEventListener("dispose",Ke),Nt(B)}function Nt(b){hn(b),ue.remove(b)}function hn(b){let B=ue.get(b).programs;B!==void 0&&(B.forEach(function(Q){j.releaseProgram(Q)}),(b.isShaderMaterial||b.isNodeMaterial)&&j.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,Q,k,J,we){B===null&&(B=je);let Oe=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ce=Kt(b,B,Q,k,J);Se.setMaterial(k,Oe);let Pe=Q.index,Xe=1;if(k.wireframe===!0){if(Pe=D.getWireframeAttribute(Q),Pe===void 0)return;Xe=2}let Qe=Q.drawRange,mt=Q.attributes.position,Ve=Qe.start*Xe,ht=(Qe.start+Qe.count)*Xe;we!==null&&(Ve=Math.max(Ve,we.start*Xe),ht=Math.min(ht,(we.start+we.count)*Xe)),Pe!==null?(Ve=Math.max(Ve,0),ht=Math.min(ht,Pe.count)):mt!=null&&(Ve=Math.max(Ve,0),ht=Math.min(ht,mt.count));let Ft=ht-Ve;if(Ft<0||Ft===1/0)return;Te.setup(J,k,Ce,Q,Pe);let Tt,bt=ee;if(Pe!==null&&(Tt=x.get(Pe),bt=ae,bt.setIndex(Tt)),J.isMesh)k.wireframe===!0?(Se.setLineWidth(k.wireframeLinewidth*st()),bt.setMode(F.LINES)):bt.setMode(F.TRIANGLES);else if(J.isLine){let qt=k.linewidth;qt===void 0&&(qt=1),Se.setLineWidth(qt*st()),J.isLineSegments?bt.setMode(F.LINES):J.isLineLoop?bt.setMode(F.LINE_LOOP):bt.setMode(F.LINE_STRIP)}else J.isPoints?bt.setMode(F.POINTS):J.isSprite&&bt.setMode(F.TRIANGLES);if(J.isBatchedMesh)if(et.get("WEBGL_multi_draw"))bt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let qt=J._multiDrawStarts,Ge=J._multiDrawCounts,sn=J._multiDrawCount,vt=Pe?x.get(Pe).bytesPerElement:1,Fi=ue.get(k).currentProgram.getUniforms();for(let Qt=0;Qt<sn;Qt++)Fi.setValue(F,"_gl_DrawID",Qt),bt.render(qt[Qt]/vt,Ge[Qt])}else if(J.isInstancedMesh)bt.renderInstances(Ve,Ft,J.count);else if(Q.isInstancedBufferGeometry){let qt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ge=Math.min(Q.instanceCount,qt);bt.renderInstances(Ve,Ft,Ge)}else bt.render(Ve,Ft)};function Js(b,B,Q,k){G!==null&&b.isNodeMaterial&&G.setObject(k,b),ce===!0&&te.setState(b,Q,!1),b.transparent===!0&&b.side===zt&&b.forceSinglePass===!1?(b.side=Yt,b.needsUpdate=!0,se(b,B,k),b.side=Ri,b.needsUpdate=!0,se(b,B,k),b.side=zt):se(b,B,k)}this.compile=function(b,B,Q=null){Q===null&&(Q=b),G!==null&&G.renderStart(b,B,Q),T=$.get(Q),T.init(B),M.push(T),Q.traverseVisible(function(J){J.isLight&&J.layers.test(B.layers)&&(T.pushLight(J),J.castShadow&&T.pushShadow(J))}),b!==Q&&b.traverseVisible(function(J){J.isLight&&J.layers.test(B.layers)&&(T.pushLight(J),J.castShadow&&T.pushShadow(J))}),T.setupLights(),G!==null&&G.updateLights(T.state.lightsArray),ye=this.localClippingEnabled,ce=te.init(this.clippingPlanes,ye),ce===!0&&te.setGlobalState(this.clippingPlanes,B),G!==null&&_e.render(T.state.shadowsArray,Q,B);let k=new Set;return b.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let we=J.material;if(we)if(Array.isArray(we))for(let Oe=0;Oe<we.length;Oe++){let Ce=we[Oe];Js(Ce,Q,B,J),k.add(Ce)}else Js(we,Q,B,J),k.add(we)}),T=M.pop(),G!==null&&G.renderEnd(),k},this.compileAsync=function(b,B,Q=null){let k=this.compile(b,B,Q);return new Promise(J=>{function we(){if(k.forEach(function(Oe){let Pe=ue.get(Oe).currentProgram;(Pe===void 0||Pe.isReady())&&k.delete(Oe)}),k.size===0){J(b);return}setTimeout(we,10)}et.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let es=null;function ts(b){es&&es(b)}function mi(){ei.stop()}function $n(){ei.start()}let ei=new Hu;ei.setAnimationLoop(ts),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(b){es=b,le.setAnimationLoop(b),b===null?ei.stop():ei.start()},le.addEventListener("sessionstart",mi),le.addEventListener("sessionend",$n),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;G!==null&&G.renderStart(b,B);let Q=le.enabled===!0&&le.isPresenting===!0,k=P!==null&&(O===null||Q)&&P.begin(C,O);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(B),B=le.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,B,O),T=$.get(b,M.length),T.init(B),T.state.textureUnits=de.getTextureUnits(),M.push(T),fe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?me.setFromArrayCamera(B):Z.setFromProjectionMatrix(fe,Sn,B.reversedDepth),ye=this.localClippingEnabled,ce=te.init(this.clippingPlanes,ye),w=ge.get(b,_.length),w.init(),_.push(w),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Oe=C.xr.getDepthSensingMesh();Oe!==null&&Ks(Oe,B,-1/0,C.sortObjects)}Ks(b,B,0,C.sortObjects),w.finish(),G!==null&&G.updateLights(T.state.lightsArray),C.sortObjects===!0&&w.sort(z,re),tt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,tt&&Ne.addToRenderList(w,b),this.info.autoReset===!0&&this.info.reset(),ce===!0&&te.beginShadows();let J=T.state.shadowsArray;if(_e.render(J,b,B),ce===!0&&te.endShadows(),(k&&P.hasRenderPass())===!1){let Oe=w.opaque,Ce=w.transmissive;if(T.setupLights(),B.isArrayCamera){let Pe=B.cameras;if(Ce.length>0)for(let Xe=0,Qe=Pe.length;Xe<Qe;Xe++){let mt=Pe[Xe];Un(Oe,Ce,b,mt)}tt&&Ne.render(b);for(let Xe=0,Qe=Pe.length;Xe<Qe;Xe++){let mt=Pe[Xe];ti(w,b,mt,mt.viewport)}}else Ce.length>0&&Un(Oe,Ce,b,B),tt&&Ne.render(b),ti(w,b,B)}O!==null&&X===0&&(de.updateMultisampleRenderTarget(O),de.updateRenderTargetMipmap(O)),k&&P.end(C),b.isScene===!0&&b.onAfterRender(C,b,B),Te.resetDefaultState(),q=-1,ie=null,M.pop(),M.length>0?(T=M[M.length-1],de.setTextureUnits(T.state.textureUnits),ce===!0&&te.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,G!==null&&G.renderEnd()};function Ks(b,B,Q,k){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)Q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){let Oe=B.isArrayCamera?me:Z;if(!b.frustumCulled||b.intersectsFrustum(Oe)){k&&Le.setFromMatrixPosition(b.matrixWorld).applyMatrix4(fe);let Ce=ne.update(b),Pe=b.material;Pe.visible&&w.push(b,Ce,Pe,Q,Le.z,null,B)}}else if(b.isMesh||b.isLine||b.isPoints){let Oe=B.isArrayCamera?me:Z;if(!b.frustumCulled||b.intersectsFrustum(Oe)){let Ce=ne.update(b),Pe=b.material;if(k&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Le.copy(b.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Le.copy(Ce.boundingSphere.center)),Le.applyMatrix4(b.matrixWorld).applyMatrix4(fe)),Array.isArray(Pe)){let Xe=Ce.groups;for(let Qe=0,mt=Xe.length;Qe<mt;Qe++){let Ve=Xe[Qe],ht=Pe[Ve.materialIndex];ht&&ht.visible&&w.push(b,Ce,ht,Q,Le.z,Ve,B)}}else Pe.visible&&w.push(b,Ce,Pe,Q,Le.z,null,B)}}}let we=b.children;for(let Oe=0,Ce=we.length;Oe<Ce;Oe++)Ks(we[Oe],B,Q,k)}function ti(b,B,Q,k){let{opaque:J,transmissive:we,transparent:Oe}=b;T.setupLightsView(Q),ce===!0&&te.setGlobalState(C.clippingPlanes,Q),k&&Se.viewport(be.copy(k)),J.length>0&&gi(J,B,Q),we.length>0&&gi(we,B,Q),Oe.length>0&&gi(Oe,B,Q),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Un(b,B,Q,k){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[k.id]===void 0){let Ve=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[k.id]=new _n(1,1,{generateMipmaps:!0,type:Ve?Fn:un,minFilter:qi,samples:Math.max(4,St.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let we=T.state.transmissionRenderTarget[k.id],Oe=k.viewport||be;we.setSize(Oe.z*C.transmissionResolutionScale,Oe.w*C.transmissionResolutionScale);let Ce=C.getRenderTarget(),Pe=C.getActiveCubeFace(),Xe=C.getActiveMipmapLevel();C.setRenderTarget(we),C.getClearColor(Y),ve=C.getClearAlpha(),ve<1&&C.setClearColor(16777215,.5),C.clear(),tt&&Ne.render(Q);let Qe=C.toneMapping;C.toneMapping=Kn;let mt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),T.setupLightsView(k),ce===!0&&te.setGlobalState(C.clippingPlanes,k),gi(b,Q,k),de.updateMultisampleRenderTarget(we),de.updateRenderTargetMipmap(we),et.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let ht=0,Ft=B.length;ht<Ft;ht++){let Tt=B[ht],{object:bt,geometry:qt,material:Ge,group:sn}=Tt;if(Ge.side===zt&&bt.layers.test(k.layers)){let vt=Ge.side;Ge.side=Yt,Ge.needsUpdate=!0,Zs(bt,Q,k,qt,Ge,sn),Ge.side=vt,Ge.needsUpdate=!0,Ve=!0}}Ve===!0&&(de.updateMultisampleRenderTarget(we),de.updateRenderTargetMipmap(we))}C.setRenderTarget(Ce,Pe,Xe),C.setClearColor(Y,ve),mt!==void 0&&(k.viewport=mt),C.toneMapping=Qe}function gi(b,B,Q){let k=B.isScene===!0?B.overrideMaterial:null;for(let J=0,we=b.length;J<we;J++){let Oe=b[J],{object:Ce,geometry:Pe,group:Xe}=Oe,Qe=Oe.material;Qe.allowOverride===!0&&k!==null&&(Qe=k),Ce.layers.test(Q.layers)&&Zs(Ce,B,Q,Pe,Qe,Xe)}}function Zs(b,B,Q,k,J,we){G!==null&&J.isNodeMaterial&&G.setObject(b,J),b.onBeforeRender(C,B,Q,k,J,we),b.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),J.onBeforeRender(C,B,Q,k,b,we),J.transparent===!0&&J.side===zt&&J.forceSinglePass===!1?(J.side=Yt,J.needsUpdate=!0,C.renderBufferDirect(Q,B,k,J,b,we),J.side=Ri,J.needsUpdate=!0,C.renderBufferDirect(Q,B,k,J,b,we),J.side=zt):C.renderBufferDirect(Q,B,k,J,b,we),b.onAfterRender(C,B,Q,k,J,we)}function ns(b){let B=0;for(let Q of b)Q.texture!==null&&B++;return B}function se(b,B,Q){B.isScene!==!0&&(B=je);let k=ue.get(b),J=T.state.lights,we=T.state.shadowsArray,Oe=J.state.version,Ce=j.getParameters(b,J.state,we,B,Q,T.state.lightProbeGridArray),Pe=j.getProgramCacheKey(Ce),Xe=k.programs;k.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?B.environment:null,k.fog=B.fog;let Qe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;k.envMap=y.get(b.envMap||k.environment,Qe),k.envMapRotation=k.environment!==null&&b.envMap===null?B.environmentRotation:b.envMapRotation,Xe===void 0&&(b.addEventListener("dispose",Ke),Xe=new Map,k.programs=Xe,k.programVariants=new Map);let mt=Xe.get(Pe);if(mt!==void 0){if(k.currentProgram===mt&&k.lightsStateVersion===Oe)return ot(b,Ce),mt}else Ce.uniforms=j.getUniforms(b),G!==null&&b.isNodeMaterial&&G.build(b,Q,Ce),b.onBeforeCompile(Ce,C),mt=j.acquireProgram(Ce,Pe),Xe.set(Pe,mt),k.uniforms=Ce.uniforms;let Ve=k.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ve.clippingPlanes=te.uniform),ot(b,Ce),k.needsLights=fn(b),k.lightsStateVersion=Oe,k.needsLights&&(Ve.ambientLightColor.value=J.state.ambient,Ve.sunLights.value=J.state.sun,Ve.sunLightShadows.value=J.state.sunShadow,Ve.directionalLights.value=J.state.directional,Ve.directionalLightShadows.value=J.state.directionalShadow,Ve.spotLights.value=J.state.spot,Ve.spotLightShadows.value=J.state.spotShadow,Ve.rectAreaLights.value=J.state.rectArea,Ve.ltc_1.value=J.state.rectAreaLTC1,Ve.ltc_2.value=J.state.rectAreaLTC2,Ve.pointLights.value=J.state.point,Ve.pointLightShadows.value=J.state.pointShadow,Ve.hemisphereLights.value=J.state.hemi,Ve.sunShadowMatrix.value=J.state.sunShadowMatrix,Ve.sunShadowCascade.value=J.state.sunShadowCascade,Ve.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ve.spotLightMatrix.value=J.state.spotLightMatrix,Ve.spotLightMap.value=J.state.spotLightMap,Ve.pointShadowMatrix.value=J.state.pointShadowMatrix),k.numLightProbeGrids=ns(T.state.lightProbeGridArray),k.currentProgram=mt,k.uniformsList=null,mt}function ze(b,B,Q,k,J){let we=ue.get(b),Oe=we.currentProgram.id+","+k+","+J,Ce=we.programVariants.get(Oe);return Ce===void 0?(Ce=se(b,B,Q),we.programVariants.set(Oe,Ce)):(we.currentProgram=Ce,we.uniformsList=null,we.outputColorSpace=k,we.toneMapping=J),Ce}function rt(b){if(b.uniformsList===null){let B=b.currentProgram.getUniforms();b.uniformsList=Us.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function ot(b,B){let Q=ue.get(b);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.batchingColor=B.batchingColor,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.instancingMorph=B.instancingMorph,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function Kt(b,B,Q,k,J){B.isScene!==!0&&(B=je),de.resetTextureUnits();let we=B.fog,Oe=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?B.environment:null,Ce=O===null?C.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ut.workingColorSpace,Pe=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Xe=y.get(k.envMap||Oe,Pe),Qe=k.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,mt=!!Q.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ve=!!Q.morphAttributes.position,ht=!!Q.morphAttributes.normal,Ft=!!Q.morphAttributes.color,Tt=Kn;k.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Tt=C.toneMapping);let bt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,qt=bt!==void 0?bt.length:0,Ge=ue.get(k),sn=T.state.lights;if(ce===!0&&(ye===!0||b!==ie)){let Rt=b===ie&&k.id===q;te.setState(k,b,Rt)}let vt=!1,Fi=!1;k.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==sn.state.version||J.isBatchedMesh&&Ge.batching===!1||!J.isBatchedMesh&&Ge.batching===!0||J.isBatchedMesh&&Ge.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ge.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ge.instancing===!1||!J.isInstancedMesh&&Ge.instancing===!0||J.isSkinnedMesh&&Ge.skinning===!1||!J.isSkinnedMesh&&Ge.skinning===!0||J.isInstancedMesh&&Ge.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ge.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ge.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ge.instancingMorph===!1&&J.morphTexture!==null||Ge.envMap!==Xe||k.fog===!0&&Ge.fog!==we||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==te.numPlanes||Ge.numIntersection!==te.numIntersection)||Ge.vertexAlphas!==Qe||Ge.vertexTangents!==mt||Ge.morphTargets!==Ve||Ge.morphNormals!==ht||Ge.morphColors!==Ft||Ge.morphTargetsCount!==qt||Ge.numLightProbeGrids!==ns(T.state.lightProbeGridArray)?vt=!0:(Ge.outputColorSpace!==Ce||Ge.toneMapping!==Tt)&&(Fi=!0):(vt=!0,Ge.__version=k.version);let Qt=Ge.currentProgram;(vt===!0||Fi===!0)&&(Qt=Fi===!0?ze(k,B,J,Ce,Tt):se(k,B,J),G&&k.isNodeMaterial&&G.onUpdateProgram(k,Qt,Ge));let Xr=!1,_i=!1,Bi=!1,_t=Qt.getUniforms(),Jt=Ge.uniforms;if(Se.useProgram(Qt.program)&&(Xr=!0,_i=!0,Bi=!0),k.id!==q&&(q=k.id,_i=!0),Xr||ie!==b){Se.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),_t.setValue(F,"projectionMatrix",b.projectionMatrix),_t.setValue(F,"viewMatrix",b.matrixWorldInverse);let Vt=_t.map.cameraPosition;Vt!==void 0&&Vt.setValue(F,We.setFromMatrixPosition(b.matrixWorld)),St.logarithmicDepthBuffer&&_t.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&_t.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),ie!==b&&(ie=b,_i=!0,Bi=!0)}if(Ge.needsLights&&(sn.state.sunShadowMap.length>0&&_t.setValue(F,"sunShadowMap",sn.state.sunShadowMap,de),sn.state.directionalShadowMap.length>0&&_t.setValue(F,"directionalShadowMap",sn.state.directionalShadowMap,de),sn.state.spotShadowMap.length>0&&_t.setValue(F,"spotShadowMap",sn.state.spotShadowMap,de),sn.state.pointShadowMap.length>0&&_t.setValue(F,"pointShadowMap",sn.state.pointShadowMap,de)),J.isSkinnedMesh){_t.setOptional(F,J,"bindMatrix"),_t.setOptional(F,J,"bindMatrixInverse");let Rt=J.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),_t.setValue(F,"boneTexture",Rt.boneTexture,de))}J.isBatchedMesh&&(_t.setOptional(F,J,"batchingTexture"),_t.setValue(F,"batchingTexture",J._matricesTexture,de),_t.setOptional(F,J,"batchingIdTexture"),_t.setValue(F,"batchingIdTexture",J._indirectTexture,de),_t.setOptional(F,J,"batchingColorTexture"),J._colorsTexture!==null&&_t.setValue(F,"batchingColorTexture",J._colorsTexture,de));let En=Q.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&I.update(J,Q,Qt),(_i||Ge.receiveShadow!==J.receiveShadow)&&(Ge.receiveShadow=J.receiveShadow,_t.setValue(F,"receiveShadow",J.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&B.environment!==null&&(Jt.envMapIntensity.value=B.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=E_()),_i){if(_t.setValue(F,"toneMappingExposure",C.toneMappingExposure),Ge.needsLights&&Ct(Jt,Bi),we&&k.fog===!0&&he.refreshFogUniforms(Jt,we),he.refreshMaterialUniforms(Jt,k,Me,ke,T.state.transmissionRenderTarget[b.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let Rt=A,Vt=0;for(let On of T.state.lightProbeGridArray)On.texture!==null&&(Rt.textures[Vt]=On.texture,Rt.min[Vt]=On.boundingBox.min,Rt.max[Vt]=On.boundingBox.max,Rt.resolution[Vt]=On.resolution,Rt.intensity[Vt]=On.intensity,Vt++);for(let On in Rt)Rt[On].length=Vt;Jt.probesSH.value=Rt.textures,Jt.probesMin.value=Rt.min,Jt.probesMax.value=Rt.max,Jt.probesResolution.value=Rt.resolution,Jt.probesIntensity.value=Rt.intensity}Us.upload(F,rt(Ge),Jt,de)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Us.upload(F,rt(Ge),Jt,de),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&_t.setValue(F,"center",J.center),_t.setValue(F,"modelViewMatrix",J.modelViewMatrix),_t.setValue(F,"normalMatrix",J.normalMatrix),_t.setValue(F,"modelMatrix",J.matrixWorld),k.uniformsGroups!==void 0){let Rt=k.uniformsGroups;for(let Vt=0,On=Rt.length;Vt<On;Vt++){let Jc=Rt[Vt];Ee.update(Jc,Qt),Ee.bind(Jc,Qt)}}return Qt}function Ct(b,B){b.ambientLightColor.needsUpdate=B,b.sunLights.needsUpdate=B,b.sunLightShadows.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function fn(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(b,B,Q){let k=ue.get(b);k.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),ue.get(b.texture).__webglTexture=B,ue.get(b.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:Q,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,B){let Q=ue.get(b);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(b,B=0,Q=0){O=b,W=B,X=Q;let k=null,J=!1,we=!1;if(b){let Ce=ue.get(b);if(Ce.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(F.FRAMEBUFFER,Ce.__webglFramebuffer),be.copy(b.viewport),Ae.copy(b.scissor),Be=b.scissorTest,Se.viewport(be),Se.scissor(Ae),Se.setScissorTest(Be),q=-1;return}else if(Ce.__webglFramebuffer===void 0)de.setupRenderTarget(b);else if(Ce.__hasExternalTextures)de.rebindTextures(b,ue.get(b.texture).__webglTexture,ue.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Qe=b.depthTexture;if(Ce.__boundDepthTexture!==Qe){if(Qe!==null&&ue.has(Qe)&&(b.width!==Qe.image.width||b.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(b)}}let Pe=b.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(we=!0);let Xe=ue.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Xe[B])?k=Xe[B][Q]:k=Xe[B],J=!0):b.samples>0&&de.useMultisampledRTT(b)===!1?k=ue.get(b).__webglMultisampledFramebuffer:Array.isArray(Xe)?k=Xe[Q]:k=Xe,be.copy(b.viewport),Ae.copy(b.scissor),Be=b.scissorTest}else be.copy(K).multiplyScalar(Me).round(),Ae.copy(pe).multiplyScalar(Me).round(),Be=Fe;if(Q!==0&&(k=N),Se.bindFramebuffer(F.FRAMEBUFFER,k)&&Se.drawBuffers(b,k),Se.viewport(be),Se.scissor(Ae),Se.setScissorTest(Be),J){let Ce=ue.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ce.__webglTexture,Q)}else if(we){let Ce=B;for(let Pe=0;Pe<b.textures.length;Pe++){let Xe=ue.get(b.textures[Pe]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Pe,Xe.__webglTexture,Q,Ce)}}else if(b!==null&&Q!==0){let Ce=ue.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ce.__webglTexture,Q)}q=-1};function Wr(b){let B=ue.get(b);return(B.__readFormat!==b.format||B.__readType!==b.type)&&(B.__readFormat=b.format,B.__readType=b.type,B.__formatReadable=St.textureFormatReadable(b.format),B.__typeReadable=St.textureTypeReadable(b.type)),B}this.readRenderTargetPixels=function(b,B,Q,k,J,we,Oe,Ce=0){if(!(b&&b.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Oe!==void 0&&(Pe=Pe[Oe]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe){let Xe=Se.getBoundFramebuffer(F.READ_FRAMEBUFFER);Se.bindFramebuffer(F.READ_FRAMEBUFFER,Pe);try{let Qe=b.textures[Ce],mt=Qe.format,Ve=Qe.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ce);let ht=Wr(Qe);if(ht.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-k&&Q>=0&&Q<=b.height-J&&F.readPixels(B,Q,k,J,xe.convert(mt),xe.convert(Ve),we)}finally{Se.bindFramebuffer(F.READ_FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(b,B,Q,k,J,we,Oe,Ce=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Oe!==void 0&&(Pe=Pe[Oe]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe)if(B>=0&&B<=b.width-k&&Q>=0&&Q<=b.height-J){let Xe=Se.getBoundFramebuffer(F.READ_FRAMEBUFFER);Se.bindFramebuffer(F.READ_FRAMEBUFFER,Pe);let Qe=b.textures[Ce],mt=Qe.format,Ve=Qe.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ce);let ht=Wr(Qe);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ft),F.bufferData(F.PIXEL_PACK_BUFFER,we.byteLength,F.STREAM_READ),F.readPixels(B,Q,k,J,xe.convert(mt),xe.convert(Ve),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),Se.bindFramebuffer(F.READ_FRAMEBUFFER,Xe);let Tt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await cu(F,Tt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ft),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,we),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ft),F.deleteSync(Tt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,B=null,Q=0){let k=Math.pow(2,-Q),J=Math.floor(b.image.width*k),we=Math.floor(b.image.height*k),Oe=B!==null?B.x:0,Ce=B!==null?B.y:0;de.setTexture2D(b,0),Se.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Q,0,0,Oe,Ce,J,we),Se.unbindTexture()},this.copyTextureToTexture=function(b,B,Q=null,k=null,J=0,we=0){let Oe,Ce,Pe,Xe,Qe,mt,Ve,ht,Ft,Tt=b.isCompressedTexture?b.mipmaps[we]:b.image;if(Q!==null)Oe=Q.max.x-Q.min.x,Ce=Q.max.y-Q.min.y,Pe=Q.isBox3?Q.max.z-Q.min.z:1,Xe=Q.min.x,Qe=Q.min.y,mt=Q.isBox3?Q.min.z:0;else{let _t=Math.pow(2,-J);Oe=Math.floor(b.width*_t),Ce=Math.floor(b.height*_t),b.isDataArrayTexture?Pe=Tt.depth:b.isData3DTexture?Pe=Math.floor(Tt.depth*_t):Pe=1,Xe=0,Qe=0,mt=0}k!==null?(Ve=k.x,ht=k.y,Ft=k.z):(Ve=0,ht=0,Ft=0);let bt=xe.convert(B.format),qt=xe.convert(B.type),Ge;B.isData3DTexture?(de.setTexture3D(B,0),Ge=F.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(de.setTexture2DArray(B,0),Ge=F.TEXTURE_2D_ARRAY):(de.setTexture2D(B,0),Ge=F.TEXTURE_2D),Se.activeTexture(F.TEXTURE0),Se.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),Se.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Se.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);let sn=Se.getParameter(F.UNPACK_ROW_LENGTH),vt=Se.getParameter(F.UNPACK_IMAGE_HEIGHT),Fi=Se.getParameter(F.UNPACK_SKIP_PIXELS),Qt=Se.getParameter(F.UNPACK_SKIP_ROWS),Xr=Se.getParameter(F.UNPACK_SKIP_IMAGES);Se.pixelStorei(F.UNPACK_ROW_LENGTH,Tt.width),Se.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Tt.height),Se.pixelStorei(F.UNPACK_SKIP_PIXELS,Xe),Se.pixelStorei(F.UNPACK_SKIP_ROWS,Qe),Se.pixelStorei(F.UNPACK_SKIP_IMAGES,mt);let _i=b.isDataArrayTexture||b.isData3DTexture,Bi=B.isDataArrayTexture||B.isData3DTexture;if(b.isDepthTexture){let _t=ue.get(b),Jt=ue.get(B),En=ue.get(_t.__renderTarget),Rt=ue.get(Jt.__renderTarget);Se.bindFramebuffer(F.READ_FRAMEBUFFER,En.__webglFramebuffer),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Vt=0;Vt<Pe;Vt++)_i&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ue.get(b).__webglTexture,J,mt+Vt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ue.get(B).__webglTexture,we,Ft+Vt)),F.blitFramebuffer(Xe,Qe,Xe+Oe,Qe+Ce,Ve,ht,Ve+Oe,ht+Ce,F.DEPTH_BUFFER_BIT,F.NEAREST);Se.bindFramebuffer(F.READ_FRAMEBUFFER,null),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(J!==0||b.isRenderTargetTexture||ue.has(b)){let _t=ue.get(b),Jt=ue.get(B);Se.bindFramebuffer(F.READ_FRAMEBUFFER,H),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,V);for(let En=0;En<Pe;En++)_i?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_t.__webglTexture,J,mt+En):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_t.__webglTexture,J),Bi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Jt.__webglTexture,we,Ft+En):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Jt.__webglTexture,we),J!==0?F.blitFramebuffer(Xe,Qe,Xe+Oe,Qe+Ce,Ve,ht,Ve+Oe,ht+Ce,F.COLOR_BUFFER_BIT,F.NEAREST):Bi?F.copyTexSubImage3D(Ge,we,Ve,ht,Ft+En,Xe,Qe,Oe,Ce):F.copyTexSubImage2D(Ge,we,Ve,ht,Xe,Qe,Oe,Ce);Se.bindFramebuffer(F.READ_FRAMEBUFFER,null),Se.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Bi?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(Ge,we,Ve,ht,Ft,Oe,Ce,Pe,bt,qt,Tt.data):B.isCompressedArrayTexture?F.compressedTexSubImage3D(Ge,we,Ve,ht,Ft,Tt.width,Tt.height,Pe,bt,Tt.data):F.texSubImage3D(Ge,we,Ve,ht,Ft,Oe,Ce,Pe,bt,qt,Tt):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,we,Ve,ht,Oe,Ce,bt,qt,Tt.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,we,Ve,ht,Tt.width,Tt.height,bt,Tt.data):F.texSubImage2D(F.TEXTURE_2D,we,Ve,ht,Oe,Ce,bt,qt,Tt);Se.pixelStorei(F.UNPACK_ROW_LENGTH,sn),Se.pixelStorei(F.UNPACK_IMAGE_HEIGHT,vt),Se.pixelStorei(F.UNPACK_SKIP_PIXELS,Fi),Se.pixelStorei(F.UNPACK_SKIP_ROWS,Qt),Se.pixelStorei(F.UNPACK_SKIP_IMAGES,Xr),we===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&F.generateMipmap(Ge),Se.unbindTexture()},this.initRenderTarget=function(b){ue.get(b).__webglFramebuffer===void 0&&de.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?de.setTextureCube(b,0):b.isData3DTexture?de.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?de.setTexture2DArray(b,0):de.setTexture2D(b,0),Se.unbindTexture()},this.resetState=function(){W=0,X=0,O=null,Se.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};ut.enabled=!1;var Mn=i=>new qe(i),Et={uTime:{value:0},uPx:{value:1},uSeed:{value:0},uTop:{value:Mn("#000")},uMid:{value:Mn("#000")},uHor:{value:Mn("#000")},uSun:{value:Mn("#fff")},uSunDir:{value:new R(1,.2,0)},uSunR:{value:.1},uRays:{value:0},uGlow:{value:1},uLight:{value:Mn("#fff")},uShade:{value:Mn("#888")},uFog:{value:.004},uNight:{value:0},uCloud:{value:0},uDeep:{value:Mn("#000")},uSea:{value:Mn("#000")},uCrest:{value:Mn("#fff")},uShal:{value:Mn("#fff")}},fi=`
uniform float uTime,uPx,uSeed,uSunR,uRays,uGlow,uFog,uNight,uCloud;
uniform vec3 uTop,uMid,uHor,uSun,uSunDir,uLight,uShade;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float grain(){return (h21(floor(gl_FragCoord.xy/uPx)+uSeed)-.5)*.42;}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.55+vn(p*2.03+7.1)*.3+vn(p*4.1+3.3)*.15;}
vec3 air(vec3 d,float g){
  float e=max(d.y,0.);
  vec3 col=mix(uHor,uMid,smoothstep(0.,.2,e+g*.05));
  col=mix(col,uTop,smoothstep(.1,.62,e+g*.1));
  float a=acos(clamp(dot(d,uSunDir),-1.,1.));
  float q=a*7.+g*.8; float ring=floor(q)/7.;
  col=mix(col,uSun,exp(-mix(a,ring,.25)*4.2)*.62*uGlow);
  return col;
}
vec3 fogged(vec3 col,vec3 wp,float g){
  vec3 v=wp-cameraPosition; float dist=length(v); v/=dist;
  float f=1.-exp(-pow(dist*uFog,1.6));
  vec3 fd=normalize(vec3(v.x,max(v.y,0.)*.6+.015,v.z));
  return mix(col,air(fd,g),clamp(f+g*.07*step(.02,f),0.,1.));
}`;function Gt(i={}){let{land:e,city:t,own:n={},...s}=i,r=new Sr({vertexColors:!0,...s}),a={uDim:{value:0},uPop:{value:0},...n};return e&&Object.assign(a,{uCoast:{value:e.tex},uBox:{value:new gt(...e.box)},uSand:{value:Mn(e.sand)},uSnow:{value:e.snow??0},uBio:{value:e.bio??0},uVar:{value:Mn(e.vary)}}),r.userData.u=a,r.defines={...e&&{LANDY:1},...t&&{CITYL:1}},r.customProgramCacheKey=()=>(e?"l":"")+(t?"c":"")+"p",r.onBeforeCompile=o=>{Object.assign(o.uniforms,Et,a),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWorld;varying vec3 vWN;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vec4 wP=vec4(transformed,1.);vec3 wN=objectNormal;
        #ifdef USE_INSTANCING
        wP=instanceMatrix*wP;wN=mat3(instanceMatrix)*wN;
        #endif
        vWorld=(modelMatrix*wP).xyz;vWN=mat3(modelMatrix)*wN;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vWorld;varying vec3 vWN;uniform float uDim,uPop;
        #ifdef LANDY
        uniform sampler2D uCoast;uniform vec4 uBox;uniform vec3 uSand,uVar;uniform float uSnow,uBio;
        #endif
        ${fi}`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 albedo=diffuseColor.rgb;diffuseColor.rgb=vec3(1.);`).replace("#include <opaque_fragment>",`
        float g=grain();vec3 N=normalize(vWN);
        #ifdef LANDY
        if(N.y>.5){
          float n=fbm(vWorld.xz*.045);
          albedo=mix(albedo,uVar,smoothstep(.38,.7,n+g*.22)*.85);
          if(uBio>.5){ /* klimaatgordels van Europa en Afrika, op breedtegraad */
            float la=52.-(vWorld.z+28.)/4.04+(n-.5)*9.+g*3.;
            albedo=mix(albedo,vec3(.86,.78,.6),smoothstep(12.,17.,la)*smoothstep(35.,30.,la));
            albedo=mix(albedo,vec3(.53,.63,.5),smoothstep(-13.,-7.,la)*smoothstep(11.,6.,la)*.85);
            albedo=mix(albedo,vec3(.62,.69,.55),smoothstep(38.,45.,la)*.75);
            albedo=mix(albedo,vec3(.93,.94,.92),smoothstep(66.,73.,la)*.8);}
          vec2 cu=(vWorld.xz-uBox.xy)/(uBox.zw-uBox.xy);
          float cd=texture2D(uCoast,vec2(cu.x,1.-cu.y)).r-.5;
          albedo=mix(uSand,albedo,smoothstep(.01,uSnow<0.?.05:.075,cd+g*.03));
          albedo=mix(albedo,vec3(.95,.97,.96),smoothstep(-56.,-104.,vWorld.z+n*26.-13.+g*16.)*max(uSnow,0.));
        }
        #endif
        float lit=smoothstep(-.02,.78,reflectedLight.directDiffuse.r+g*.26);
        vec3 sh=uShade*(.86+.3*(N.y*.5+.5));
        vec3 outgoing=albedo*mix(sh,uLight,lit);
        #ifdef CITYL
        if(abs(N.y)<.5){vec2 w=vec2(abs(N.x)>.5?vWorld.z:vWorld.x,vWorld.y)*vec2(3.4,3.);
          vec2 f=fract(w);float on=step(.55,h21(floor(w)+3.));float pane=step(.22,f.x)*step(f.x,.78)*step(.25,f.y)*step(f.y,.75);
          float far=smoothstep(130.,50.,length(vWorld-cameraPosition));
          outgoing=mix(outgoing,outgoing*.72,pane*far*(1.-uNight));
          outgoing=mix(outgoing,vec3(1.,.78,.4),pane*on*uNight*far);}
        #endif
        outgoing=mix(outgoing,mix(vec3(dot(outgoing,vec3(.3,.6,.1))),uSkyDim(),.55),uDim);
        outgoing+=uPop*.12;
        gl_FragColor=vec4(fogged(outgoing,vWorld,g),diffuseColor.a);`).replace("#include <tonemapping_fragment>","").replace("#include <colorspace_fragment>","").replace("#include <fog_fragment>","").replace("void main() {",`vec3 uSkyDim(){return uHor*.55+uShade*.3;}
void main() {`)},r}function $i(i,e=.35){return new Ot({uniforms:{...Et,uC:{value:Mn(i)},uDay:{value:e}},vertexShader:`varying vec3 vWorld;void main(){vec4 p=vec4(position,1.);
      #ifdef USE_INSTANCING
      p=instanceMatrix*p;
      #endif
      p=modelMatrix*p;vWorld=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`varying vec3 vWorld;uniform vec3 uC;uniform float uDay;${fi}
      void main(){float g=grain();vec3 col=mix(uC*uDay,uC,uNight);gl_FragColor=vec4(mix(fogged(col,vWorld,g),col,uNight*.75),1.);}`})}var Hc={value:0},Hs={uShip:{value:new gt(0,0,-1,0)},uWake:{value:1},uShipS:{value:1}};function Qu(i,e){let t=e?70:110,n=e?96:150,s=[0,0,0],r=[];for(let c=1;c<=t;c++){let h=.35*c+Math.pow(c/t,4.2)*1900;for(let d=0;d<n;d++){let u=d/n*Math.PI*2;s.push(Math.cos(u)*h,0,Math.sin(u)*h)}}for(let c=0;c<n;c++)r.push(0,1+(c+1)%n,1+c);for(let c=0;c<t-1;c++)for(let h=0;h<n;h++){let d=1+c*n+h,u=1+c*n+(h+1)%n;r.push(d,u,d+n,u,u+n,d+n)}let a=new At;a.setAttribute("position",new it(s,3)),a.setIndex(r);let o=new Ot({uniforms:{...Et,...Hs,uNA:{value:i.na.tex},uSA:{value:i.sa.tex},uOW:{value:i.ow.tex},uBO:{value:new gt(...i.ow.box)},uOld:Hc,uNL:{value:i.nl.tex},uBA:{value:new gt(...i.na.box)},uBS:{value:new gt(...i.sa.box)},uBL:{value:new gt(...i.nl.box)}},vertexShader:`uniform float uTime;varying vec3 vWorld;varying float vH;
      void main(){vec4 w=modelMatrix*vec4(position,1.);
        float k=exp(-length(position.xz)*.012);
        float h=sin(w.x*.55+uTime*.9+sin(w.z*.21)*1.6)*.13+sin(w.x*.23-w.z*.31+uTime*.6)*.12+sin(w.z*.83+w.x*.4+uTime*1.3)*.05;
        w.y+=h*k-.02;vH=h*k;vWorld=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 vWorld;varying float vH;
      uniform vec3 uDeep,uSea,uCrest,uShal;uniform sampler2D uNA,uSA,uOW,uNL;uniform float uOld;uniform vec4 uBA,uBS,uBO,uBL,uShip;uniform float uWake,uShipS;
      ${fi}
      float waves(vec2 p,float s){vec2 q=p/s;q+=vec2(vn(q*.6+uTime*.05),0.)*1.4;return fbm(q*vec2(.62,.2)+vec2(uTime*.09,uTime*.02));}
      float coast(sampler2D t,vec4 b,vec2 p){vec2 u=(p-b.xy)/(b.zw-b.xy);if(u.x<.004||u.y<.004||u.x>.996||u.y>.996)return 1.;return (.5-texture2D(t,vec2(u.x,1.-u.y)).r)*2.;}
      void main(){
        float g=grain();vec2 p=vWorld.xz;vec3 v=vWorld-cameraPosition;float dist=length(v);v/=dist;
        float lv=max(0.,log2(dist/9.));float l0=floor(lv),f=smoothstep(.2,.8,fract(lv));
        float s0=exp2(l0);
        float h=mix(waves(p,s0),waves(p,s0*2.),f)+vH*.35;
        vec3 col=mix(uDeep,uSea,smoothstep(.36,.62,h+g*.2));
        float line=mix(waves(p*1.7+31.,s0),waves(p*1.7+31.,s0*2.),f)+vH*.3;
        col=mix(col,uCrest,smoothstep(.675,.7,line+g*.03)*.5*smoothstep(900.,60.,dist));
        /* lucht in het water */
        float fr=pow(1.-clamp(-v.y,0.,1.),5.);
        col=mix(col,mix(uHor,uMid,.35),fr*.42);
        /* zonnebaan */
        vec2 sd=normalize(uSunDir.xz);float az=dot(normalize(v.xz),sd);
        float path=smoothstep(.9,1.,az)*smoothstep(-.02,.12,uSunDir.y)*uGlow*smoothstep(-.7,-.02,v.y);
        col=mix(col,uSun,smoothstep(.0,.05,line+g*.08-(.72-path*.3))*path);
        /* kust */
        float d=min(min(coast(uNA,uBA,p),coast(uSA,uBS,p))*14.,min(coast(uNL,uBL,p)*8.5+uOld*30.,coast(uOW,uBO,p)*14.+(1.-uOld)*30.));
        float sh=smoothstep(7.,0.,d+g*2.);
        col=mix(col,uShal,sh*.75);
        float wob=vn(p*.35)*1.8;float ring=fract(d*.42+uTime*.07+wob*.35);
        col=mix(col,uCrest,smoothstep(.12,.0,abs(ring-.5)-.02+d*.018)*step(d,5.5)*.75);
        col=mix(col,uCrest,smoothstep(.55,.35,d+vn(p*1.5+uTime*.3)*.35));
        /* kielzog */
        vec2 r=(p-uShip.xy)/uShipS;float fx=dot(r,uShip.zw),fz=dot(r,vec2(-uShip.w,uShip.z)),al=abs(fz);
        if(uWake>.01&&al<40.&&fx<12.){
          float back=-fx-9.,n2=fbm(p*vec2(1.3,1.3)+uTime*.12);
          float trail=smoothstep(1.7+back*.045,.4,al)*step(0.,back)*exp(-back*.035);
          float arm=smoothstep(.55+(9.6-fx)*.03,0.,abs(al-(.35+(10.-fx)*.27)))*step(fx,10.1)*exp(-(10.-fx)*.05);
          float side=smoothstep(.65,.0,abs(al-1.75))*step(-9.4,fx)*step(fx,6.5);
          float fo=max(max(trail,arm),side*.8)*uWake;
          col=mix(col,uCrest,smoothstep(.0,.08,fo-n2*.85+.05+g*.12)*.92*step(.02,fo));
        }
        col=mix(col,col*vec3(.55,.62,.8),uNight*.35);
        gl_FragColor=vec4(fogged(col,vWorld,g),1.);}`}),l=new Mt(a,o);return l.frustumCulled=!1,l}function ju(){let i=new Ot({uniforms:Et,side:Yt,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 vD;${fi}
      void main(){vec3 d=normalize(vD);float g=grain();vec3 col=air(d,g);
        float a=acos(clamp(dot(d,uSunDir),-1.,1.));
        /* stralen */
        vec3 rx=normalize(cross(vec3(0,1,0),uSunDir)),ry=cross(uSunDir,rx);
        float an=atan(dot(d,ry),dot(d,rx));
        float ray=smoothstep(-.12,.12,sin(an*11.+uTime*.02)+g*.25);
        col=mix(col,mix(uSun,uHor,.3),ray*uRays*smoothstep(1.35,.12,a+g*.15)*.5);
        /* wolkenbanken */
        float az=atan(d.z,d.x);
        float cl=fbm(vec2(az*5.+uTime*.006,d.y*34.));float band=smoothstep(.0,.05,d.y)*smoothstep(.34,.12,d.y);
        float cm=smoothstep(.56,.575,cl+band*.08)*band*uCloud;
        float cs=smoothstep(.56,.72,cl+g*.12);
        col=mix(col,mix(mix(uHor,vec3(1.),.55),mix(uMid,uHor,.4),cs),cm*.9);
        /* sterren */
        vec2 st=vec2(az*60.,d.y*70.);float s=h21(floor(st));vec2 sf=fract(st)-.5;
        col+=step(.975,s)*smoothstep(.16*fract(s*91.),0.,length(sf))*smoothstep(.35,1.,uNight)*smoothstep(.05,.3,d.y)*(.6+.4*sin(uTime*1.5+s*400.));
        /* zon */
        col=mix(col,uSun,smoothstep(uSunR+.0025,uSunR,a));
        gl_FragColor=vec4(col,1.);}`}),e=new Mt(new hi(1,48,32),i);return e.frustumCulled=!1,e.renderOrder=-10,e}function ed(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new At;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=$u(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let S=0;S<a[h].length;++S)f.push(a[h][S][u]);let m=$u(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function $u(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?cn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new an(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<t;m++){let S=h.getComponent(u,m);o.setComponent(u+d,m,S)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var w_=new Float64Array(1),WM=new Int32Array(w_.buffer);function Vs(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var pt=class{constructor(){this.parts=[],this.m=new ct,this.stack=[]}at(e,t,n,s=0,r=1,a){return this.stack.push(this.m.clone()),this.m.multiply(new ct().compose(new R(e,t,n),new Ut().setFromAxisAngle(new R(0,1,0),s),new R(r,r,r))),a(this),this.m=this.stack.pop(),this}add(e,t,n=0,s=0,r=0,a=0,o=0,l=0){let c=e.index?e.toNonIndexed():e.clone();for(let f of Object.keys(c.attributes))f!=="position"&&f!=="normal"&&c.deleteAttribute(f);c.applyMatrix4(this.m.clone().multiply(new ct().compose(new R(n,s,r),new Ut().setFromEuler(new Dn(a,o,l)),new R(1,1,1))));let h=new qe(t),d=c.attributes.position.count,u=new Float32Array(d*3);for(let f=0;f<d;f++)u[f*3]=h.r,u[f*3+1]=h.g,u[f*3+2]=h.b;return c.setAttribute("color",new an(u,3)),this.parts.push(c),this}box(e,t,n,s,r=0,a=0,o=0,l=0){return this.add(new ln(e,t,n),s,r,a+t/2,o,0,l)}cyl(e,t,n,s,r=0,a=0,o=0,l=14){return this.add(new bn(t,e,n,l),s,r,a+n/2,o)}facet(e,t,...n){let s=e.index?e.toNonIndexed():e.clone();return s.computeVertexNormals(),this.add(s,t,...n)}cone(e,t,n,s=0,r=0,a=0,o=6,l=0){return this.facet(new ci(e,t,o),n,s,r+t/2,a,0,l)}beam(e,t,n,s,r,a,o,l){let c=new R(e,t,n),h=new R(s,r,a),d=h.clone().sub(c),u=new ln(o,d.length(),o);return u.applyQuaternion(new Ut().setFromUnitVectors(new R(0,1,0),d.normalize())),c.add(h).multiplyScalar(.5),this.add(u,l,c.x,c.y,c.z)}gable(e,t,n,s,r=0,a=0,o=0,l=0){let c=new kt([new oe(-n/2,0),new oe(n/2,0),new oe(0,t)]),h=new tn(c,{depth:e,bevelEnabled:!1});return h.translate(0,0,-e/2),h.rotateY(Math.PI/2),this.add(h,s,r,a,o,0,l)}geo(){let e=ed(this.parts);return this.parts.forEach(t=>t.dispose()),this.parts=[],e}mesh(e,t=!0){let n=new Mt(this.geo(),e);return n.castShadow=t,n.receiveShadow=!0,n}},U={ink:"#1b2a49",red:"#bf4a33",sun:"#dcab5b",cream:"#f3e8d6",white:"#f7f6f2",teal:"#2f6d78",deep:"#274566",pink:"#c98b74",grass:"#7f9f72",pine:"#2a5550",brick:"#96482f",steel:"#8b9aa8",glass:"#bcd6d6"};var ks=19,kc=3,td=(i,e,t)=>i+(e-i)*t;function Qn(i,e,t,n=new R){let s=Math.max(0,(i-.68)/.32),r=Math.max(0,(.14-i)/.14),a=1-Math.pow(s,3.2),o=1-Math.pow(s,1.55),l=kc/2*td(o,a,Math.pow(e,1.7))*(1-r*r*(.18+.5*(1-e)));l*=td(.72,1,Math.min(1,e*3.2));let c=-ks/2+i*ks+Math.pow(s,1.5)*1.5*Math.pow(e,1.3)-r*.2*e,h=-.9+e*3.05+Math.pow(s,2.2)*.55*e+r*.15*e;return n.set(c,h,l*t)}function Hr(i,e,t=56,n=6,s=0,r=1,a=0,o=!1){let l=[],c=[],h=[],d=new R;for(let f of[1,-1]){let m=l.length/3;for(let S=0;S<=n;S++)for(let p=0;p<=t;p++){let g=s+(r-s)*p/t;Qn(g,i+(e-i)*S/n,f,d),l.push(d.x+a*.5,d.y,d.z+a*f),h.push(f>0?p/t:1-p/t,S/n)}for(let S=0;S<n;S++)for(let p=0;p<t;p++){let g=m+S*(t+1)+p,v=g+t+1;f>0?c.push(g,g+1,v,g+1,v+1,v):c.push(g,v,g+1,g+1,v,v+1)}}let u=new At;return u.setAttribute("position",new it(l,3)),o&&u.setAttribute("uv",new it(h,2)),u.setIndex(c),u.computeVertexNormals(),u}function Vc(i,e,t,n=0,s=1){let r=[],a=new R,o=new R,l=new R,c=new R,h=8;for(let u=0;u<h;u++){let f=n+(s-n)*u/h,m=n+(s-n)*(u+1)/h;Qn(i,f,-1,a),Qn(i,f,1,o),Qn(i,m,-1,l),Qn(i,m,1,c);for(let S of[a,o,c,a,c,l])r.push(S.x,S.y,S.z)}let d=new At;d.setAttribute("position",new it(r,3)),d.computeVertexNormals(),t.add(d,e)}function C_(i,e,t=.16){let n=[],s=new R,r=new R,a=new R,o=new R,l=40;for(let h=0;h<l;h++){Qn(h/l,1,-1,s),Qn(h/l,1,1,r),Qn((h+1)/l,1,-1,a),Qn((h+1)/l,1,1,o);for(let d of[s,r,o,s,o,a])n.push(d.x,d.y-t,d.z*.97)}let c=new At;c.setAttribute("position",new it(n,3)),c.computeVertexNormals(),i.add(c,e)}function R_(i){let e=document.createElement("canvas");e.width=1024,e.height=200;let t=e.getContext("2d");if(i){let r=900*i.height/i.width,a=(200-r)/2;for(let o=0;o<16;o++)t.drawImage(i,62+Math.cos(o/16*6.283)*3.2,a+Math.sin(o/16*6.283)*3.2,900,r);t.globalCompositeOperation="source-in",t.fillStyle="#f3e8d6",t.fillRect(0,0,1024,200)}let n=new zi(e);return n.anisotropy=8,n}function nd(i){let e=new Bt,t=new pt;t.add(Hr(0,.33),U.brick).add(Hr(.33,.345,56,1),U.cream).add(Hr(.345,.93),U.ink).add(Hr(.93,1,56,1),U.cream),Vc(0,U.brick,t,0,.33),Vc(0,U.ink,t,.33,.93),Vc(0,U.cream,t,.93,1),C_(t,"#7d4a3c");let n=-ks/2+2.5,s=2;t.box(1.3,4.3,2.4,U.white,n,s,0);for(let M=0;M<4;M++)t.box(1.34,.14,2.2,"#3a4f6b",n,s+.65+M*.72,0);t.box(1,.62,3.2,U.white,n+.22,s+4.3,0).box(1.04,.26,3.04,U.ink,n+.24,s+4.46,0).box(1.16,.06,3.3,U.steel,n+.2,s+4.92,0);for(let M of[1,-1]){for(let P=0;P<26;P++)t.box(.025,.26,.025,U.cream,-ks/2+.4+P*.52,2.14,M*kc*.475);t.box(13.1,.025,.025,U.cream,-ks/2+6.9,2.4,M*kc*.475),t.box(1.1,.3,.34,U.red,n-.1,s+1.5,M*1.38).box(.9,.1,.3,U.white,n-.1,s+1.8,M*1.38)}t.box(.08,1.1,.08,U.ink,n,s+5.1,0).box(.1,.1,1,U.cream,n,s+5.75,0).cyl(.22,.22,.3,U.white,n-.3,s+5.1,.8),t.box(.8,3.1,1.1,U.ink,n-1.25,s,0).box(.84,.34,1.14,U.cream,n-1.25,s+2.3,0).box(.5,.4,.3,U.steel,n-1.25,s+3.1,.2).box(.5,.4,.3,U.steel,n-1.25,s+3.1,-.25);let r=ks/2-.9;t.cyl(.09,.05,2.6,U.cream,r,2.4,0,8).box(.06,.06,.9,U.cream,r,4.2,0).box(.4,.2,.24,U.steel,r-.5,2.3,.4).box(.4,.2,.24,U.steel,r-.5,2.3,-.4),t.box(.12,.95,2.75,U.cream,r-1.35,2.15,0);for(let M of[1,-1])t.box(.08,.26,.07,U.steel,r+.55,1.5,M*.74,M*.7);let a=Gt({side:zt});e.add(t.mesh(a));let o=new Mt(Hr(.62,.84,30,3,.735,.925,.02,!0),Gt({vertexColors:!1,map:R_(i),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2}));e.add(o);let l=.465,c=.44,h=1.08,d=new pt;d.box(h,c*.96,l*.95,"#fff");for(let M of[1,-1]){d.box(.03,c*.8,.03,"#ddd",M*h/2,.05,.09).box(.03,c*.8,.03,"#ddd",M*h/2,.05,-.09).box(.02,c*.96,.015,"#ccc",M*h/2,0,0);for(let P=0;P<8;P++)d.box(.05,c*.78,.03,"#eee",-h/2+.14+P*.12,.06,M*l*.475)}let u=[U.red,U.red,U.brick,U.sun,U.teal,U.deep,U.deep,U.cream,"#637089","#637089","#3f6f93"],f=Vs(11),m=[],S=[5,6,7,7,6,7,7,6,6,5,4];for(let M=0;M<11;M++)for(let P=0;P<6;P++){let C=S[M]-(f()<.3?1:0)-(M==10&&(P==0||P==5)?9:0)-(M==9&&(P==0||P==5)?1:0);for(let L=0;L<C;L++)m.push([n+1.5+M*1.14,1.98+L*c,(P-2.5)*l])}let p=new Ln(d.geo(),Gt(),m.length),g=new ct;m.forEach((M,P)=>{p.setMatrixAt(P,g.makeTranslation(...M)),p.setColorAt(P,new qe(u[Math.floor(f()*u.length)]))}),p.castShadow=p.receiveShadow=!0,e.add(p);let v=new pt;for(let M=0;M<4;M++)for(let P=-4;P<=4;P++)f()<.8&&v.box(.03,.13,.15,"#fff",n+.67,s+.68+M*.72,P*.25);for(let M=-6;M<=6;M++)v.box(.03,.2,.16,"#fff",n+.77,s+4.49,M*.24);v.box(.12,.12,.12,"#fff",r,5,0).box(.12,.12,.12,"#fff",n,s+6.2,0),e.add(new Mt(v.geo(),$i("#ffd27a",.55)));let E=[],A=[],w=26;for(let M of[1,-1]){let P=E.length/3,C=new R;for(let L=0;L<=w;L++){let G=L/w;Qn(1-G*.42,.3,M,C);let N=Math.sin(Math.min(1,G*5)*Math.PI*.5)*.62*Math.exp(-G*3.2),H=.08+G*1.5;E.push(C.x+.12,-.1,C.z,C.x,N,C.z+M*H*.55,C.x-.15,-.12,C.z+M*(H+.35))}for(let L=0;L<w;L++)for(let G=0;G<2;G++){let N=P+L*3+G;A.push(N,N+3,N+1,N+1,N+3,N+4)}}let T=new At;T.setAttribute("position",new it(E,3)),T.setIndex(A),T.computeVertexNormals();let _=new Mt(new pt().add(T,"#f3fbf6").geo(),Gt({side:zt}));return _.receiveShadow=!0,e.add(_),e.userData.bow=_,e}function id(){let i=new pt,e=new kt([[-1.1,-.42],[.55,-.42],[1.35,0],[.55,.42],[-1.1,.42]].map(s=>new oe(...s))),t=new tn(e,{depth:.5,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:1});t.rotateX(-Math.PI/2),i.add(t,U.sun,0,0,0).box(2.1,.08,.9,U.ink,-.1,.02,0).box(1,.5,.66,U.white,-.1,.55,0).box(.7,.34,.6,U.white,0,1.05,0).box(.74,.18,.62,U.ink,0,1.13,0).box(.85,.07,.72,U.red,0,1.39,0).cyl(.03,.02,.8,U.ink,-.25,1.4,0,6).box(.02,.26,.42,U.red,-.25,1.9,.22);let n=new Bt;return n.add(i.mesh(Gt())),n.add(new Mt(new pt().box(.1,.1,.1,"#fff",-.25,2.2,0).geo(),$i("#fff3c4",.9))),n}var An={land:{can:{q:.04,d:[["m]Meu<XL@`;KRi;Bb;L^;y;t;<c<x<_;t;u;CG[;^;BUk;<w;\\;c<"],["]tLcx;h;h;n;\\;d<t;Nf>;h;HVx;^<D^;>l=LM;p;g;F[;Qg<c<_;m;l;c;w;IIBYi;XCm;g<_;AH[;V?Os;MOW<@q;a<SN[<\\;@FPJ[;c<CGw;t;="],["kpLa\\=De;WIIq;UU[;s;QCFa;KOPWSOPKCw>Ae=BEGc<Uq;>c;Uu;Js;Ms;o;>a;AATK?a;l;OCi<JL[<c;o>>QQq;\\;c;o;Sa;FYe;GD[;_;fU]j;`;XZ;Jl;h;Ll;Vj;j;x;\\;Z;f;Rd;t;@OUYBGPDIUZ;QVJRMn;RLYTh;a;Xf;:f;Bb;QVH:ITJ^<CPFTI`;:`;TRCBNIHu=Ja<Km;RY=g<\\;f;^;Ne;d<?NKt;TE^;d;Y^;K`<;`;>:Z;v;OLMp;?MG?SRMHJVZ<BZ=Tv;f;`;PA;];RWB@\\;MGEb;A@DIr;JNc;\\;@Ht;Lb;IXa;d<Rb;N`;\\;b;r;XRd<^;n;p;r;^;Z=f;CQn;Db<t;`;d<INo;G];LALUJPN^<Z;j;L`=Td<<T=RBl<MXp;h;FHn;RQf;r<WJOEn<d>Uw;>c;F?^;XS[=<QMe;PU<Q`;<l<E>Ot;UCOg;JKTUAKD_;EGVg;=YYd;k;d<;j=Q`;PBP<h;LTd;RDZ;RBx;Av;x;b;Np;FZ=It;Bv;Pp;GOUBKp;^<b;NTK;Qe;QYFSY@EMc;^;D^;CCSp;JR`;h;AUf;\\<YS`=GXJd;`;=?RP=B^;WBOCW>b;j;?a;XBREDk;Iy;GQLk;VEPDn;g;XWb;SI;;g;KMI`;[;@?Wb;_;G=<Un;IEZ;VSKQm;DU[;ID[=g;[;m;;];T[;V:;SOBUWJe<\\;OZ;HHS[;?:En;i;l;EL^;b;:>P`;XR\\;>Z;A^;j;\\;Z;x;HCNV];@SIGRd;Dc<Z<Z;;j;Td;MDLv;@O`;[;<b;XRd;A`<Z;`;Ti;Jq<T_;R?p<f<Rb<=Rc;;@x;FZ;n<`=v;y;Dq;Z;i;J[<=[;LSn;=MELc;g;Q?q;AI>];\\;@VC\\;:j;Np<ANBUV`;FJTJ?h;BBHi;h;l;:F\\;k;d;SASHZ;n;LA=\\;FPp;f;HP?^<];RQf;[;^;UDSZ;M@a;o;SAYc;UA:JZ<l;^;Z<?H[;EGP[<Wa;[;_;Dk;<CPJJn;P;Z;a=^>u;>[<i;[=s;AFa=I];>\\;P@In<NPFl;n;RLb<Fb<:\\;D:TMh;m;n<Kd;y;b;_;OFRi;AMUQDP\\;W=J\\;MXU=SL]<Uc<E_=i;QOFp;T@COh=j;QTJ<d;Sj;^;p;X@h;I\\;o;Vq;EYBFVTBq;LM\\;Pd;u;a;RXERo;VR^;_;Z;_;t;Ar;m;t=Kv<=f>A^;H`;f;b;An<J[<JUj<<t;d@PZ<@b;Y`<`;Ab>q;r;>p<j;v<R\\=f<v;n<\\@b<b<v;Et;Xg;b;<r<Kp=NZ;:\\;VH`;E\\=@^;^;b<:h;Db<=Z<XVx;r<Q^;XAd<j;f;b;\\;f<;Lh;;l;X;i;Jm;JGb;XRp;F[<];g;Fk;X[<Gk;QS?i;S];e;c>JUEYWKy;o=j<i;v;k;d;a;\\<_=b;]=>m;Ig=W[=_;a<];k;y;g;];Iu;k;<g;p;c=GKBc;R?FQ?k;i;a<FUWEHa;s;D\\;m<Ae;LUi;[;Uy;:k;t;m;j;<f=RJDXKZ;>d;P=Kb<[<H:n<l;TD?f;ROXFV`;FKRDE`;n;h;b<@d;EVZ;\\;INQF`;GV:n;Pb;>XSLy;Pl<E^;j;@^<V?Dl;;h;QAYh;b;>d;k;r;M^;L`;b<A`<e;\\;f;MDM@k<XPDKVj<:i;f;s;^;[;<a;HIl;Z;Se;V_<=s<Gk;JU>c<JO`;RQb;f;QHHDh;FMj;n;ITXLJILd;_;Xl;Uh;XX\\;_;t;X<h;[;;Z<CTh;UXXh;BDn;a;h;`;EVB=Xb;:d;RL\\<a<Nm;?Z=XQP\\<:M\\;^;ALXEJr;DFQ\\;NV=<X\\;RI^=Z;k;d;YHNV=E^<Xi<X:h;n;f;;b;];DL`<NIj;g;RO^;Ad;WHg;x;];HKt;Y;f;PCp;`;[<h;i;j;u<n;e;S>>Ur<Kn;l;@LS`;XTZ;a<`;OPRX=x;v;@h;`;\\<i;d;p;GNTSBf;FBNMr;]<b>_;Dk;XMXg;Pe;`>Wf<_;^<a>t;e;^;YKy<Js;Z;w;>i;Rc;>a;Lk;@w<n;e;Dc;v;Il>g<d;q;^<Sh;Yd=Uj;y<Gk<:TFd;?r<NHF;v;i;^=M^<o;r<c<b;m<d=];Re;j=WF[;n;HZ;e;`;_;n;s;\\;e<p=YX[;t;Y^=[Bb;s;d;Tf<T`;GTu>l=e>l;o>^>];>k;WMU>_<\\<g<Dy<Ti=w<oEm>q<F_;MSi;F];[=i;RW];Kq;i@s=[Bq>UDm<p;s<>GOm<>EMo<Xm<s;WFC[;y;_;i;;a;Ne;Wa<MMq;?[<];G=j<]d=_MCOQH:y;^;=];G\\;[<Yb;U>];[;?a;\\;FEm;c;BMIMq;;s<`;];F_;e;p;c=Yk;[;BC\\<Bq;KEKR[<ORm;C[;a;Ke;Xm;r;U`<Ha<Um;Z;?i;h;]=n;I\\;>BWd;Yu<p;];<c<n<<m<j;IJc;_;Pv;]=[;@B_<?S];c;Lq;Z;:ITVd;@g<X?GM[;>c;VUh;c;JEc<Wo;h;_;LUn;:m;CIw;n=q=t;e;IUQf;c;d;Xq;J_<"],["ixIsa@p;HCFg<<`;FDFCP[;>_;?m;<UCi;Y:Y@IZ<<f<@"],["scJea@ADc;<ABRRU@JRQDq;=KVQ;W[;V_;];=KNQ:>Te;JI[;QTDDYL[;?Em;OHW=WK_;<EGBMM;h;Qn;Fn;K`;=HA^=Ud<Fh;Pd;<MEJAd;F"],["euIox?X>>LMJf;APDBVLIAK\\;G\\;FNH@Va;d<KFi<Fg;Ma;<SE=Eo;Le<:[;Ju;Bu;:];?g;Kc;e;NCx;;`;?f<FN;`;Kq<=OKUDq;AAO^;OW:?EKTME?Vg;>CMM;KFSKKQ_;A[;I;G`;Id<Jr;=LA[<;]<KBKd;<Z<F^;:w<MMGBKZ;Ap<T=Am;KPOd;<Z;BPFL`;h;>XHl;l;ID`;FDXHFd;BZ=TJSq;[;=CZ;?>EKK];Q<CZ;Cd;Q^;;RJEF<TP\\;MF"],["qfJsk?j<<@KTM\\;@j;Tp;b;ENi;TJF^;K@JZ;Mj;E<GOO=Qj;Ft;p;@PNLJx=NPj;O@CQg;Gw>RG;MP@d;VHCZ;Lh;^;Tb;>v;Rv<Rn;?b;KZ;b;^<x;l;BQNTt;h;T@>R\\;:FP;p;O>OUGPe;WYL?VQ=YSC@VZ;?j;LOb;KR:FJCNNHA\\;q<Ri;;_<WMBc;IDSi<QMC?a;MA];b;_;Tg<;o;Po<Bk=Aq>QS]<Bw;i;S_=U[<e;Wg<Fg;j;:Z?Jp>l;l<>YYc<g;g;Qo<Au<IQGm;Ce;Ic;s;=Gd;Kv=;d;>=Il;FIIy<Ac<CYK@G`;Ek;C[;K?GH[;\\;OZ;?EY\\;Qh<Qp;At>EZ;P:\\;EX"],["mpJ]v?PAL@;Tn;Kd;Bl;Xb<n<VV;Vk<Bk<Hu=Pi;b;YDY=g;p<MH_<:KIa;Lu;DK?IU=_;Kk;g<g<_;IHOf;[;`;GLa;V:CUj;a;VA\\;UQ_;C[<t<Jv;JZ<DXFh;d;`;VTD"],["geGur@\\<IN;`=QOHy<b;Z<K\\=c;V=PGT<PCXC>B^;<AFh;Mx;IL@;@i;`;i<f;s;Va;DGF_<RGJc=j;R=t>y;v;K;@];Ti;VQJu;^;k;Z;c;^;MFU<];;^;J=>i=b;X=h;GN;CF];LL>IF];JW@_<:g;>YDh<?LB=L[;@a=Xa;:o;>b;>HB^;>\\;;b;C:Ng;Fg;;[=Pg<Dj;B`<K`;?Z;Bh;=j;B?FMH]=Nx;>P@OJIXq;Lq<H=FBd;GHSHk<Jg;>s;GM:TJk;FJDj;GZ;:VBRAb;:HVX<Z;KRH<FKVi<j;k<VM;BUSEg;>IE];CRZ;i<F];<SU:d;u;F_;;YCSMGXi;ACK:Vw;:Ck;AL@Xa<A>e;f<a;d=GKIO=SKOU>A^;EZ;=t;Hf;\\;v;B^<Ep;g;DWg;j;OHk;:QDW?;SMMx;];M=@];IVQPo;DLY[;NYDe;=<Wf;e;f<GXAt<:d;>LCr;AREc;De;:a<>UGN=h;>e;Iw;a;S?_;;SEGULOf<:b<=P:v<T^;Jr;@^;;PCs;>s;OYAe;MTE^=Kv;ITIh<Q\\=Qg=F?ENGp<a;]<Ni;R];FEN];Lq;Lo<N[;<b;Qe<Fc;NO@s;>U=[;>QAPGZ<Q`;An<G>=o<Fc<DUF_<Z;S<i<EOCr;C\\<;t;Af;Ep;Mu;Dg;Hc;@c=@i;>MEj;CU=FA\\;Cn<Aq;:Y<o<JI?h;Gk;=e;BQ?VGj;A`<?n;Gv;=b;BRA`<>Z;=K?k<?;;n;Cp;K^;>l;:^;FT>N=U?@?`>BT;j;@g;Cq<=[;=WCj;EU?\\;?j;:QCZ;?`;:l<A]<;O?v;Cd;;r;Ah<@V@TCq<EG=p<Kl<Ed<@b;=m;?@AXEl;Er;<K=Z;Gp;G"],["utH[q?@R?RYBm;;e;Qc;?k;];^;c;\\;Of;Ef;@j;^;LX"],["wcIsl?v;`;r=ITBHVEFY@PRa;Hm;d;@DZ;G^;B@PPJ?Ph;A@\\;UTHLGTD\\;S@OLW@g;AAYEFJr;_;N_;Ga;[<u;_<WEKO_;;IUWOMYHWNCX>`;n;NBh;?DWP>ESK?BI^;DMOi;@a;UFOT;Z;T?MMG<OZ;=^;FII"],["g]Hs]>T_;Z;HLTZ<JLRp;Z;t;NX`;Jp;MPn;GZ;@HGr;t;w;\\<s<W_;=Gc;o;E=Sg;RCj;k;j;Sr;WRi;JU]=CC_<HQLY;:QRa;r;g;Ik<Fm<<g<Dq;Z;c;XPJXEP"],["u]Iqw?;PDLAh;MD\\;J<^;OGIF:PFNSE@Ng;>w;CIBc;?GYP:a;M<AZ;?n;QV=m;:w<>K=g<>IGZ<Yj;PIUQOTIc;GPK^;BLR`<j;R:UQb;;u;KZ;?i;IIE`;Il;>\\;RN:AMPC"],["]iIwc@Z;HJL?HBFHGh;=f;RADH@\\;;THTNKJ@Jb;TBJEJq;>c;IUa;m;Gm;=AIy;;K@S=UGGON?Z<JHCW?h;?e;AAANAKEg;JC?LICAc;=:IHI^;@f<@"],["]qHih@b;V`;J>Dl;B^;=D@;PRDd;>UG;G\\;?X>>NKDj;>HJK\\;d;AZ;<FHPId;VGHo;Ju;Va;VI=AQDGMB?`;JHCBWGC<DPETO;y;g;;@b;h;e;I];:PJK>q<Co;M;Ct;As;?];;SKZ;;k;EIGt;Id;=BEj<Au;;_;Cc<L:CY;g;Dc;I@Ef<GB?u;@g;?_;SEQ\\<Dd<@>Ko;@GCK:WCLA^;>_;O<GT;Z;@PFx;<c;AEEi;CJIN=X<f;?Z;<=Ek;=;Ar;;v;B"],["evHcy?\\;<d;N:FQX`;Ol;:^;Ah;<VDBJo;?;Bb;<h=JAJy;@[<C;Db;F\\;<n;TPJWTT;TJ>QN=VL\\;EHHNMZ;Jx;DAIf<QT=h;Sn;>f<Kb<>FFj;=JFCBh;:FN?Jk;VR@PATF_;LWAJH?Z;]<Fc;Lk<?IK:K[;AJLKZ;s;Fg;C;Fy;Bq;?>Dk;<K>u;:CIHUG?OPAGMB<Hg;Jo;Cc;K:HU:YOI];BEMG?OTa;ASy;_<a;De<=_;<EGc;KVEO:y;S\\;?UI>AZ<Cl;D"],["aZIs_@f;>^;DBFWHTHCHy;F]<@?IOAIGl;=u;GUS=CL=GK@Ed;>^<J"],["[tH[m?l;JNHf;Cb;>p;NGVUTk;h<_;d;O@a<G[<@\\;JHJ<PSVG^;q<;=g<Me;:i>LAd;JKO=Ul;Kl;:"],["a_Igv>J=VXj;Z;Z;`<PPT<[;Hw;h;k;Ia;;w;a;=Ke;;k;KAODIh;;b;U=c;XH?e;b;IXR"],["usDyTVC?t;b;WJk;YHVs<LNh;AN`;i;r<YRe<XWOOe;=k;F[;Fm=Po;NAVn;Dv="],["ejEqHQDSMG]<k;Cg<wB]<a;[<j;YAAYS;s;p?@t;Gf;Dd<];p<BTKb;KEa;NEZ<]Gp<`>o=>g;Rq<j;i;Pc;Z<c<f<e;l<i<h<y?@[;f;g<d<y<`<_<`=o<h;Yf<[;p<Ap<\\;HPa;>d;P>t;WRAXi;x;U@y;Kq;d;Z=NNXR=l;k;f;H=j<];`<Z<A:`;^;`;l;l<n<AC\\;r;NRC\\;Jf<O:P^;?l;a<NVl;Cf;d;KPv;;u;l;]=`=q<d<c;>LTSNa;OYp;JNUn;M^<k;t;>Tm;FYc;[;>U[<:k;Lk;^;m;M>f<_=x;u;B^;\\<u;h;Sw<Na=`;j;o=[;JUl;[<n<];^;W:[;h;o;P"],["[lDq_<;^;g;Z;Z;JLZ;SbA@\\<HVVk<<_;PTNSj;G<P_;v;P;Ap;TSRDl;YLt;POb;i<N`;FS\\;Mj;BP\\;KZ<M\\;x;;<\\;Q^;r;_;d;u;Fp;_;x;JJEh<RRLCDk<b;e;<d=R^;Fi<\\;`;B^=Lt;=b;S;];R[;u<Yr<K??m=e;]<[;C=l=[;HIn=o;Z;S=<[;^;];Fa<Va;[<B>\\;m;JOs;WL;Vi<p;w=Ri;Lq<r;k;i;<Yl;i=R[;]=^;P];T<:i=^;E>];U>EQFa;X:Y];;[AFSAi;Fy;t;s<h;>"],["wcHo]?^;C`;Md;;NRDo<=Me;=q;g;f;e;R:p;Rc;_;JGq;;QY;WTQh<N;?o<S?CX_;f;Oj;<CGFCh<Yn;?d;DRj;h;R>XVTy;h<Z;UF>M`;NHKFDPXe;NE<WNCFJPEVJ>^;`;PUYBc;h;>Z;FHAw;GKOBIr;Wn;?r;H`;?Z;DT^;Yt;j;a;l;<<Z;a;TJ@=h;CZ;LO@c;FKd;QD@Ut;Z;];l;d;Ga;RWTB^;?b;>^;P@JITU@m;t;T=J];NCh;<TUHH:`;IRa;VMTL:DSL><\\<Lm<T[;f;UP@d;At;HJLW^;[;Jm;j;H>h;_;`;EEd;R<Z;e<P:l;Z;NR>Ry;DQVO@c;\\;r;Sd;Bp;Gx;J;Tq;Fa;=m;NQXd;Uv;D:h;_;;YHk;>d;Bf;?Z;Tj=EMVNJ<VJYXOBl<Rm;>N`;E@^;F];NSH@=b;VKn;TV<ILHRs;J\\;Bd;GHSp;D?f;Sh;p;c;l;?HYH:f<h;ER_;EKFj;FHNMNy;<LF?Nt;Lm;JXZ;Ed;e;D];UDTKFX<Rv<Ab;[;SMJQI?c;At;[<i;c;u;\\;g;L[<IFKh;ONe;HIMo;Ga;e;c;NHF=Tq;MR^;r;XSVS;]<];OHn;F<Td;N@b;TOj;TGNt;b;Tf;AWh;FBRJ];`<XGRd;@=VYFR>T\\;f;E=RN=TZ;EDVf<G@];k;a;Yd;f<;Hj;l;:Fa;<Rd;CF[<_;A@g;SEN[;a;D\\;u;Uo<y;Xp;m<_;_;HZ=l<h;>:LV>r;^;^;Dl;j;Z;DARL\\;IHw=Qu<@c<Is;o;S=a;Hc=Wa;Oc;_;f;S[;Ye;DA[;OLMWq<[<B[;q;FEVCW];=IUQFZ;`;[;Tc;AM@:TYBk;^;m;:i;Cc;c;;w;JUd;WEQBQh<>x;JZ;V;RJH<Ye;a;>Ej;=BIt;IDMv;EUi;UIe;c;j<m=NGDu;Z;SBQg;[<s;_<SQ;KSLQM=g;Q<JN_;@o;w;MJO=EHs;h;I:?o;j;ENSGSo;EIc;GR[;CLKGGg;@S[<a;BWKc;];KR<L\\;BLb;_;Z;Q>i;Ee<Ae;@`;HRN<Pq;Ye;PW:o;Mq;Hq;=YCc;;UHe;IUc;e;<DH[;:YHc;W];EWa;Ok;f<<n;Hp;Cs;[;y<Cu;YIe<V[;EA=Y^;y;@c;b;o;b<m;`<Mv;?Z<<FJk;b;W\\;];x;;LVh;<p;F^;JNn<Z<WRa;F"],["a]E]h;i;Ne=<c<Im;c;g<GX[;f=?t;@p>h;"],["k_EuTDSh<Bn=m;PBi;\\<Hh;g;B_;i;OZ;k;:SWg;BAUa;?=UVc<@x;"],["qsGqp==v;_;p;a;d;];;WLQu;f;s<`;>RI"],["kfGgr>h;BRv=K\\;WPe<NU:_;a<>WXc<VO"],["ctGkl?v<Gn<HNNL>LNRBNXOFg=@];Bs;TU@];GQo;[;;KI?o;XA"],["spIai?MGY_;?Km;];VUn<<V@Z;T:b;MT"]]},usa:{q:.04,d:[["a_Oyn@Xh;f;LBXERLv;b;p;UD[;];k;BFSEc;BKGu;k;QEK@W`;Q"],["obOgu?L`;Y^;GZ;g;UEDQk;Iq;Bk;f;d;l;<"],["[mNcm>b;VOZ;DRYB_;c;:d;y;Kg;>c;TYIh;AMq;W`;=];Ny;d;Qn;NIv;Z;i;J><_;TD?V\\;DVSJZ;"],["kpLa\\=SVQp<a;f;s;\\;SMDe<d;G?IRc<:u;LGu<Bk;r;Ag;f<[<E[<:g<KM:m;e;i;LWNa<Xf;Ms;DWQ@Ao;Ja;M<Wi;;c=Xm=Y\\;_;r?U;Ec;WCL[;<g;Hm;Yj;Ii;W_;=\\;\\;l<=j;c;CMDs;e=Cq<Ic;w;]=Qm;b;GF];PHOl;Z;];Ei;i;Jc;<o;];[;q;RUa;>[<[<YOm<WWK>a;QOC[;^;];k;DOA[;e;`;I_;U>GWEPEEUX];k;>a;E?O_;::Mj;Us;@YPO=F\\;[;L^;J;LU>S^;a;L_;KWs;o;f;@WURm;@YO]<Z;GQu;I?URG`<@b;Ke;=QU<K\\;Sl;Kd;];Te;h=>J\\;b;R`;f;Wk;Io;Z<G@Gi;Hg;Q?I]<@i;Ca;V]<@GNm;>QWBr;YNg;I:V[;C@G[<L];<YV`;h<?Pi;Jo;:u;b;c;=a;Om;HY?];HOC]<<=Nk;PECw;<IEc;HMOMHm;KQB<b;];@DSe;Lo<S];NT[;a;I]<<];QY<YU\\;[;Y;SLw;H[;?Dg;];TY?=];OPQCb;Yd;J`>QZ<@r;JPVQBp;x;<g;x;Wf<;t;Jr;?HTVYx;Kj<:LT:];f<_<^;HIULWp<QZ<c;u;N]=OOKFg;RKTTGa;m;@WPYj;MQFs;<k;Y;=[<u;=a;IWD_;MQYn;BTa;Lq;r;Yl;m=<Ud<c;y<T?\\;QH]<Oq;c;De;>k<Ge;HCIUr<EJv;UFn;<=d;f;;Oi;XJ;OY;YW_;y;`;<Mm;U<N];:WN=MQJQZ;L@YXNT_;r<KVTb;k;d;MRJ:Mh;BJ\\;@f;THr;<t;IFXp;`;v;?JCb;c<>];GOJAb;PXU=_;[;<KMg;?k<>HSW=Is;a;];q;My;[==c;Z;O;y;RTd;<u;w<Kq;@Kh;LR;RNf;=j;LR`;J>?Uh;<VNr;Jn;d;a<\\;@b;p;h;FRn;h;n;CJ`;FSK[;QEFM@g;GOFWPB<d;O`;DZ;^;XH^;\\;LJOUk;i;GEi;FG`;CGW]<s;Sa;:QVg<Q]>Mi;:[;Qc;\\;Jt;];DE`;f;j<v;b;Fn<?r;[;^>G;JS?h<b;n<DBF];RBL^;SAWb<BCNP@Z<h;f<Bl;AV>EJ^;\\<S>UA@TTBh;ANb;K@Vd;T<j;Td;d;DPWDBVVLO@d;b;h;FDPd;J`;VZ;`;>RL>Rh;`;\\;RFv;f;Vl;`;VN:t<b;VZ;Hd;\\;b;DVVLeU^j;\\;`;HCZ;f;b;Ep;T[;d;Rr;=Rd;p>K\\<j<IPDb;k;L@BSb;Bp;=Nt;It;Vv;=d;Vr;Hd<AFBf=Dx>OLTPOXLPEb;RD\\;t;VVJr;XJ"],["itOcv>Sh;[;:a;_;c<AIMP[;^<ERJn;D"],["mtL][=g;f;KQDSo;Z;Hm;\\;ORg;h;A@^<"],["ywLgg=TL>RYf;Cm;;j;KT_;KN[<Co;J?"],["u[Msk=Ox=k;^=CU>e;TOYk;Z;YCo;STS<Z;q;x;K"],["qxL[p=b;R:j<EP<o<IX@b<Oh;k<V>[;`;i;=];Vq<Bm;"],["m[M[r=>RIV`;ETXKf;[;<RJKh;];u;E=Wb;KI@k;Mg<h;Y"],["gZMsc=\\;NCj;T\\;B`;@p<Q_;N\\=[;h<QD?m;IEBa;QD=c<L:Ba;QIOm;VDTG;Ua;<\\;W"],["eZMgg=Bj;KBi;l<W;Xy;Nq<Z;?"],["qiN]o>H=Jb;UJ_;W_;FKCOa;v;CHJDS"],["ggPuy>a;Ci;Dg<K^=QVJ^;Q\\;L>T"],["eaPwx>\\;><Pw;BNN_<=c;Ok;CIYp<T\\;ITNI];\\;MZ;R"],["[sSri;_;e;`;m;Pe<^<GZ;e;t;r=Cp;F^<y;<g;M"],["isSjU>d;[<s;Dw;v;N"],["]iFm@^Go<Fy;b;MLFLa;AS^;o<Cc<He;?s;t;o?T<BZ;Z;B\\<i;^<b;h<xBl;DH^<TNRCLv;N@Kb;Q<W`;S<Kj;GMe;B<p;c;A=k;M^;>d<w;x;COCn;SGQT>XU^<I\\<;p;b;^;UPKn;j;Fl;l<\\;B^;WJXw;TWTI];m;x;g;q;:t<[=d;u<Nk<d<c<b=>\\;\\;?FRA`>Oh<ORI^<OH:c;];A[<k;<[<K^;b;b<Bb;d;n;\\;x;W`=M\\=Sj;Ax;GO>i<Pc<W:Ki<ONSGIi;`;Ag;UFMO_<d;g<W=:Va;n;:v;Fr<PZ;a;Ed;\\;=N]<GOWe;Lb;<TXt;Hj;\\;=j;R\\<m;Jl;X?^;o;c;L^;b;Tv;Gv;d>e;o<:b;Vv;e;I>V];DOVYMB`;^=MBv;Bg;Z;?Bn;k;b<k;;COWP];:f<VW\\<m;U\\;\\;^<GJDk;r;w;Dm<b=Ih<c<Jy;l;_;d<Aj;i=b>]<l;u;f=WLG^>OL?^<`<x@h<n>f<h=?\\<Aa<g;e;Tf<p=dAPPVb==l>On=w;f;[<F;_;s;]=[<Q];s<[;OE]<_;BW_;e;u<\\;]<YQCn;[;QLa>?m<QYy<e<e<u<w;Ye;FC\\;]<Z;o<TAa;a<q;q=c;u=N^;O=UUBKd;m<Ha;m<K`<w<@];C]<Je;b;e=e;Wn;b;Pb<YE^;`;LZ;UBh;u;f;^;d;p<d;Ob;];Cs<g<W@?n;KJWa;[;@UXu<YP?Wa;YCSa;_;Kw;t;]<Ao<a;q<:c;CDV];<i=n;`;Uc;:Be;i;DP`<e;d;Sd;]=Z<_>M\\;p;]<h;w;FPFSf;g;@P^;Kn;SNc;YF^;^;FIr;H`=h;h=_;Je<a;m<Kg>i<I]<Yu;=c=_;c;_;_<g;w;;];g;u=y<[>c;a;Y<m<Uk<b;_;p<]<`;_>[=s;_<M]<>Y[;i=i<m<_<[=KGa;c<uBk;Kx<cHm<aKwEV_;]Fu;EYHq;Ek<_<k=k;M:u;i;Ge;YC];a;i;[>m;KU\\;_=S_;DWe;g=e;a>Dk;XS:i;_;QKo;Ns=f;l<Ei=XA`<P_;YO@e;QQr;e;[<<s<KSYw<H]=Ri;<o;Y]=Fm;\\<o<`;i<@s<L_;A];Ty<;m;Z<[=l;w;t<q@b<w>Jo;X[<n;BIQk;EVy;:`;Pc;Em;b;AUS<m<Do;Eu;R]=b<d<h=t;\\;;=r;SFw;v;d=c<Q`;Qr<UM_;Z;l;Jj;[;Tw<Z;YMq;L=Mk;R;Fo;G=:m;^d=`M>i<^;H@\\<Nr;b<Nf;Xb;Mj;<Z<`;D\\;XEn<t;p<WFNn<=HPt<=n<o;VC\\Br>j@t=Lr;X^;j;Q^;\\=j;ENTE`;n>r<x<pESj=CZ=[<h<=`<NVl;X^;=p>]>f>k;v>k=HSS_;Se<t;c;\\Ba;Z;]=\\;s;Z;Wf<o="],["kZFZLl<Yo;j;g=d<y<`;OEJ];`;];"]]},mex:{q:.04,d:[["ioLn\\<^Fv;U`;bKxEdHn<Lw<vBl;b;d<LH`<\\=j<n<\\;j==Z;N^<t;`<`>\\=^<_;`;o<l<a;n<VZ;;d;b;Z=\\>h;v=<^;h;x;`;`<`;d;>d=Z;v;J^<h>j<n<Lf<b;`;IKh<s;l=];Z>Wx@;d<QZ<Ft=Jr<Pf;Z<\\?p=x>Tf=r;v;Xx;t=Hb<b;j;`<^<;v=g;\\>?\\;Uh>M\\;l;n;<l;[;Yo;t<m;d;c;Be<\\;_;<[>Ru<^=q;h?[;f<[;x;E`?VN_;v;`;Fp;Gr;w;j<e;n<Db;i;r;n;Bc;^<XAc;f?I^;c;k;<w;WRKl;e;Bk;\\=y;<=X]E@:l=k<:p<f<n;Z;J`;f;R=x;[B>q<n>Pj;Yb=m=o=s@o?q<i;EDn<f;u<];_;=g;e;QVh;D_<B[<`;q>l;u;@s;Ka<a;i=Kc<o;c<Qe;i;m?k;w;g;u>_<c>a=c;s;[?g;a>_<g<g=q<[<w<q;Sq;s;u<Qo<l<UA_;WAt;w;Jc<_;YWi<F_<Ky;w<]>Oq;e<[>c=i=b;X@Sc<a;Yi<Z;?i=_=;Qe;>\\;i;u;NU[;>y;l;i;=k;Wc;g;AKk<o;UUa;Ca<Pc;y;KWOc;[=YQUk<Ui;:o;OO>a;[;a=:]<Qi=Ve<m<q;>Sc;e;a;La=i=Dt;a;Z=Dh;;\\=Ip;>j;t<n>Z;j<;`;f;^;@Z<Z;T=x=r;h<Bd<VV@p<N_;Z;d;JZ>A`<\\;x;Dl<Pj<K`;>p;d;v;Vg;^;d;d;p<:Xb;f;Kp;y<l;QW=a<Os;e;];q;s<s;s;w<y=;e;Z;o<;u<M]<e;Ym;]<?g<STu;<Wu;s<c<?i;u;i<;Qd<Z;l;ALj;Ba<f;g<Aa;_=[@SI[<q<Eg;L_<QWDm<We;Bi;[;q<Pq;Ua;"]]},cam:{q:.1,d:[["]w?ji<Fc;AM^;s;`=;<SKA?IME];Y\\;::e;h>=;t>V:RB:GVJs;j;E@?J>PGHG<:Fg;\\;<Bc;Ie;<K?];K"],["mo?ba<<ER:Pa;J;;DJ:>LEb;@B?T:f;MVC>GXU:"],["g`?fg<W>QJY@ODSEC@Uf;YZ;MIQRY<>^;IBCLQ<GUS;@Y];GQF=CUCKIQ?HG=O@IF?t;i;B<NGN=FBJ=X>f;=f;MR@b;C\\;HR=b;TI=NPBEPB"],["uo?pi<R@LJVD>DRE^;H?Z;ALO<q;A[;Gc;?QE;Ah;[;:E"],["g`?fg<CJH\\;IVAp;@X>b;C;>IGHDJ:NEHJHIV>HLHEJW;IGW;KDs;IEDKKe;WSWYMg;[;DEJ>R;DKJA=];Z;;RQNJZ;YVe;D?TFPCZ;?RI"],["m]?bt<M:CH<VNDIHBPGFHJOK?KS?JNM:KEBG;KQI]<Q?Ki;QDLRFINMIS=IK=MFUMCFGFCt;JLCX<JHX<FIN\\;XXZ;R"],["oo>pt<?FVZ;ATIHGAE^;SKU];PUM==DEMm;MW<MJ;NWPM@?L`;T@FOBEH[;BO];CA=LS?OU];;A?_;<IB:FGIHEAOJGMC;UDGN:LD>JF;;HH@T=EEZ;NJ<f;GPK\\;Gd;[;j;:B@^;=`;B"],["c_?lr;d;:@>b;APDN;Z;FZ;Rf;=f;Jb;NDAVHI@HB@C`;NX:H>T;FBAJB>n;=^;LV<=LUB[;LY@g;<w;Jo;FDMPO@IECs;<a;OI[;IAYDk;AQAOE[;>KI;De;<MGPC:EE=w;@e;d;a;D?L[;J:EQD=?b;K=QNSr;Wd;Cb;I"],["k`?tv;MFI:@ECG@GN<"],["se>n[<=QOIJICKDGMe;HKR;NCT@J=R@F?RTXC<DM>:Br;=L>Z;J=JIPMEy;HUPOBGAUF;LG`;O?"],["qf>jw;Nf;CHDLIJPJ>RSCY@UFa;:SDCHk;Q>GF?l;<x;?XSc;Q<WUAU<>KZ;EL;\\;@"],["av>nn;BB>Z;G:COEE"],["wu>bj;GADG;UUW^;T@JAB"],["ej>ht;?N];D=GJCJ:DI"],["mv>hm;>NMLYQJ[;?GL@"],["sx=dw;`;?>FMVYDu;H;MCA>Ed<K"]]},sam:{q:.1,d:[["[Z=rr?K\\;>NIn;@DGT@Z;?F>`;KF?h;Fd;CBLX\\;JZ;RDREL;HBNPJJ@<\\;Uj;MRATa;Xo;Nm;Jk<JW<W?AAE>@XJD;^;C@?R<PDJAL[;LG@];<OCg;E??EF:LF^;:Z;FHRB;DV;AGTCHP=Z;S@GOM;ONh;H_;VIV@Z;=\\;IJ>VY;ONMBITEZ;<XHJ`;Z;h;<JL?VGHH=@DU\\;YRMVCR<B:b;?DKFGCEI>HHJQN?L:Z;DP>NI<RD\\;d;:>;=a;AI<SA]=F=AUQ<KAI<G?KC=YHM];AA=SAG:OL=>SJI=OFG;MGI>YNSAUDE?UCEFKAA=MFA@OKKS=<Ab;A:S];:=O@GCE:GCC<OI=AAAo;>EJ?I];?s;?IDWCE@QAMF=>Q=Q@ENE>IA?AYGO=m;AM@SLG:ALM:QE[;@i;F];FAAa;:];G<Ky;IW@CIAEO:[;HC=CB_;HA>M?;;SC[;FM>q;Xe;Ly;\\;G:EOSDWKo;<MDEIM>IJOZ<[;Lo<IEHUFA@ITCBS^;Nn;;^;BRh;<KNe;F?b<?JL\\;XR\\;Z;TPFHJb;Hh;Bp;^;v;XL<PFNZ;EHCRGFAN<NYh;<DZ;?r;Fd<BPMNBD=@IJIH;PQFU>s;F>PCLF@RDP?d;>DCNODEH_;DKTKBUN>HE;SZ;KVYd;MJ"],["]j=ppASa?LJ;XL<BLd;\\;RD\\;PR@V:?JQ>YFM?y;;"],["gw=jt>EQHEJSFE@YQ?Ke;JWKOBWT[;Ma;@I;k;JK>Gi<q=t;:DBTCRUV=DG^;OVS^;I^<GBH<XAVF\\;?L^;t;b;LBJ`;>V;LFR;>DNJj;BZ;Xr;?f;PDL?HJ\\;>`;Q<VX@Z<Z>:J=CXBh;Z;PF:Nj;<HIZ<Qr;PLQJ;U_<c;_<>]>\\;C\\;Sd;<b;OZ=IKa<@E@Mf;;LQg;];Am;<];MATSD?JEBGVUBO=;UE[;A=CW=SMSC;>QME=UF?:ICCJQc;[;Go;;MK?"],["[t=vd=j;\\;N=VKF><N\\;];XGNKH:JG@Ql;U:Ge;;C=:OIY;WWQMQN@T;NJv;=VTJA<UTEN>j;KPKR;NMDKEIl;?FFAh;\\;D;FJPCNGB>JCZ;;RDTF@:Xh;b;XFV?:EHER>>CZ;?HKRARDV?`;BBIKMJKJBX=Z;EXNd;JVMPBH?BDP<PITo;Vm;TWBMVLH\\;<X\\;r<LVd;H@b;YTOZ;MN];PCRQX:NIHALI=];JV:D@N=n;WZ;O:HNn;RNZ;GPBZ;IKZ<>@Rq;L?PUND:];T[;v;APDT>JHZ;@h;TJ<DXNMRNF<DTKJBDLI>JE<Gv;PIDYJ=?TNKb;?@C\\;Br;XX=NFT@^<Ab;@f<j;TPL@Z;f;\\;Z;TFDJR@PFj;:\\;BFFFTDn;BLFd<A`;>LWh<GRc;b;g;r;e;Ra;n;Qj;Sb;MLMB:IGEEF@D?NIJ?N>d;@?El;<l;@l;Qb<Ch;<Z;SPGNCZ;:n;GXE@Sd;ARYROj;<\\;EHe;HOP<JCF[<;AME<:Lk;BJAGAM@];<>LWB];R=B];;]<\\;MNq;`;?HMNGE?HI<PDEL?VCB@D;R@b;AX:d;Gb;[;R];`;O\\;Ml;Q`;_;h;g;\\;KJ:OT=^;[;<KF;>ILI;OD<=IMDKGAf;=?CX];TIb;>PGPQr;KPYTCA:_;X[;[;SCUYIQWg;MOUYJ:MEIg;c;M>?FUATYNIZ;c;LUTYF<=GVMLALS`;CFGPCDM=C@c;CO?QKEODE=DWLw<WMc;LI?Ku<<CKWQ;IGKFO<g<CBs<Ge;GORIOKRq;Jy;;GMi;E:YOAg;DWI>y=:?y;UWR;=_;I[;@GCKe;Oq;@YWi;AMI=CQ<KEU<_;=AIa;K];s;@KE[;BU;WAG]<H];JUT];PCHU>QVSDCAs;:W<[;FM;Ay<@Ym;j;c<DM_;[;=Y>LS;CUS?EICMY<EOI:GL?=[;NOTMCULa;>c;J?Z;UZ;Q`<KHIX=JDN?<=XmAEOE[;];Q;s;j;IT>;IIIa;>;m;N?P<x<?;OJLH=TUF<P^;<Z;"],["ug<Zg=d;=f;@JDEb;QX?NM?=JOAAJI@S=Y>AAG];HGI=:WDWZ;E"],["_h<te=ANE<U?@GZ;?"],["em<\\j=C<PW;KFIPCBDAVUT"],["gy=tv>`;I@Q?ITKL\\;L@<NHp;d;\\;IRDD:JE@>VNF=RD<NT>TDXB>F\\;<VP>VAJFKp<y;\\;IP=JJNCF;NLp;CXPT:F[;HKZ<Wf;=r;END\\;<T@<=NGBA`;>DGD:\\;FPJB?DJXLZ<H;:^;Bb;EBE^;?j;F\\;:RKN:BKH?TBN>n;HPBZ;B@=JMF?F>R=RE>BN?RDFCX@J@t;J^;I@=FBp;BBJ>;PDD:HDF?H>P^;::Ta;B;BT>LL?PEB>NBBELDF@VCFBVMT=Z;HJ<NEH>PIJ=TK>:PBH>TBBN^;Z;GD>@L;HBJ;LVR>B^=ETBJ;b;B<>e;?C@?JG>c;T:^;@d;GDM=UCEC:KL=FL;KJEBOG=g;f;:JWE@C=GDKF>HGJ:HA_;;ADE?GX;JC:MILEAACBO:?K?:EMT@@EB>N=FIB:FT:EAI>IKEFJI@MNIGYCF?;OGAE:S?OSN=AG@CJ@HPPD;YARGG;CF:UCECFKJ:MI:GN;GE;Y;`;C?Ei;:G@II@AG?Mb;=PD@;GEESAPO@=CK?@EL@>AOCHO=IEEABW?ECIBBH=BIE:E\\;c;GM\\;AJC<UF<=p;B<:SD:<d;=JBA>I=c;E=;IF;LGI?:MJAJI:Q_;I;OB=<KCGB[;B;CI:QD;EG@CJJC[;M=@GLCK>CAG<CNW<>GE=IW:M>y;;CHI>W;IQe;?M:SKS;c;R=:_;FS:[;DM=ENc;@a;;];@WDGEe;DE@S;OAE?YIk;AY;];LI:a;?QCE?OFO@Q>o;BK=SD_<;UAIH[;:KGc;;_<@KIG:SHK@g=;MEc;:a;=c;G];E]<"],["wj=hkATb?M@M;GCEDG;C@i;CM>:GD<DAF<DCD:<DN;GGE;CSD?<IFTE<VTNAL@DDBEk;KGQ^;UAAUBG:AG:GFAGEN<DADMNFLC"],["mg=^qA?FIACBG;GIB?d;:"],["qw=\\v@M<KC>S?m;:[;Z;>FV:JKFVRIN"],["[v=ddA@^;>>:RC>EO<QCD:TS:;GD::EEALCAGDE=CBCH<"],["yw=ncAEE<O?KB?NX>H"],["us=dmAL:\\;BLHO:GEQ:KCCG"],["iv=ZcAM>Q[;;GLE"],["cq=bnA>BN;LHGPM>BKG:;HC==IA<CEE:@CF=L@"],["au=djA>HJF;PA<O];"],["ok=ZqAb;>PA?HLB:BFB>FWEE<=GM=;DFFE;IGI=<O"],["mn=boAL>;NKAOBIKBG"],["_w=lx@GDTh;=NG:OWMK>GPC;ID?HB"],["ou=dy@MBAGDSVF"],["g`>fk<m;LOb;I@KRGXCr;Uh;R=PDF^;PL>R?D:^;NDFNJBP?l;:VCh;Bt;v;V?l;;f;CX;DJUx;:x;Ll;XZ;;B_;`;n;^;Xj<<FK<;YO];E;SVG>IK<Pw<@O;M@<n;b;=JJ<JS=i;J<t;^;RF\\;FPWnA;>YYG@K?j;q<;?]<W_;FWEKJYFM=M@OA?];SA:GIOI;YGIWYUUCE@k;IIGM?GLS<k;A=I_<Sg;UGELML>?c;@EZ;A^;];Pa;Ni;O:?QB_;Eq;CAPOMWBSg;o;J_;HBHEDUO[;BGn;h;?];CAn;_;DONIN;=ODk;BOj;e;Z;@>LVi;N>b;?h;];^;KFQ\\;ML;L@DP"],["ai>Zj=UBZ;V>Z;G:Cl;_;n;g;b;u<f;O\\;G>;Z;Kj;<LGDGXO=U[;E<UCKJC=DIGCTMI_;RI@EFe;AIIL<IMXG=e;WHEA[;<OCOTQ@O;IR[;B[;AWVM\\<S<Mh;V`<T>Jl;BT;HKN@JH"],["sd=^Z=o;o;NSAU>C^;?TI@GS?AOJSD;VKJMIMJHH:`;P\\;TVX:R?H;VHU^;>`;\\;TF@P:VCJBFAHY>IH@DIb;>HJTRRN;D`;f;^<L@U@QCQBGLY@=DQ=GF:FU@WEg;a;:WE?CS<QDY=IHADMIO<E[;CBg;EE"],["y[=ly>HPHf;At<h<DP;LEJHR<LX;DLv<J@d;KXNKx<CX=t;EVORG<IJ?JC>MAONc<Aq;EY@;CZ;g;;MBMHEDQFGMYOEK;u;Wo;];g;Aa;GGIOEYSQ[;[;WPy<;a;Tc;D[;^>[;`<=`<d;"],["_[>^s=M@ICW>GJ_<LYRYVI@=d;Kb;DVSNMP>\\;K@:HPJ;FNZ;JD@FVT<DKTZ;=\\;>N`;d<Cn;i;?Z;BZ=N<\\;EX;j<r==HIL<l;?JNb;S\\;AXLPIXLf;R@?Z;EFITGFFRSL@J?R_;Jc;WYKAMCAi;MWMS?i;M[;ASIi<Y];_;[;Kc;s;D?<QUa;Yi;UMAY];SE];c;q;Sq;Wi;;COWYS];u;YWs;OUG<MJA?OOO>EMS<W\\;m;\\;[;J`;SNHDCJD>LIVDF;V\\;P>HWHC;KLi;<YH=P[;v<e;h;a;`;m;Dk;H:=YYUVAF?VDZ;VJXZ;HJ<JP:HTB@^;PBN?N>Z;ELIXF`;E^<X<@i;r<L@H?"],["us<`y<QV<d;D\\;X^;G\\;:VIVKFWMYFW>IAILLNAJ_;AK?e;]<C_;M<QQIS=GJa;?CJGZ;=BGAEDIDY@=d;>f;DBGl<=b;@R@"],["we=Zn<G@u;<Z;I:WG?v;EAH@V"],["wp<l[@Un;SRk;NO;WCWFi;KOKe;>a;g;=G>e;D=DMCY@E?YHS?CJm;=ML[;VB@EN=h;d;FJ:NZ;IPVh;NRXZ;JDV\\;TW\\;:`;"],["ac=rq<JNINULC<ITBPT@?HSJ];@=DBVMTp;p;FJCLMNQ<OLi;LM=SF;VIBUSu;>MIS<M?NRXR<XJZ;:PD>f;<:Hk;V?RIHG:MLWH[;^;;ME=ULM>i;[;;EWi<m;];`;_;<AWYKk;:w;Vw;CIW<e;Dk;<U@s;u;g;AUDk;:O@IAEMMC:];@C=QOKE];OCQ>Vg;Dq;HWLQJ?Pa;n;KEFYD?JXn;=PQXERFLLJ@PZ;ALK:UK[;CAGa;@IJ=^;Kj;KHEH@@MY@AM@IJAJHDZ;@B\\;?Z;>^;N@TJRP:b<Ix;=Z;Tv;FP=p;WX;=A];=\\<=Z<E`;<X=a;Je;>LH;PLCJXJIXFHARNT@LHOPGb;W:THd;IT<D?"],["st<r`=LEJU:UH[;W];C[;;c;RUFQFCZ;Lh;D`;Z;\\;RDPFEFb;SXUn;Sp;OJO;ACG@OAUN"]]},grl:{q:.1,d:[["se=i]=B<@>H<F>:@];HEB=::B@:BCF=D<F=B=BAFN@;<>F;F@>@:F=BEFs;T:B<B<:@?F?B;P;B@BH@?:O>?F=@BDT:P=^;>F:E@G<E>E<O<A>;>DB;J<:=:S>CPAJ<NB:>;F:B=N?@;>@@:B?B;BA>=B@>D<:J=@GBM:;F:F@H@>@=>@BR><@F?D<L?@=H@B:H@R<R@D>QD:L@BB=<G=?BHJB:F@DC@>DP<FY;GD<>AHG;;DH>BFDBB?J:B@<DHJHT>J=>EA?<=H?>=FG=FDFGDF<N@A=OD;LPDD>JK@<@IHM=;MA=@F=F>HD@J=P<BVOFCLK:OCGGAJME:<NLEH;BA@YA>>H@:BKB@><?D;VM:AHAJ=XLR@BP>L=@@Lk;IEGGQCB;>UTB<HIHC>:DVAF<<DC@@h;LD:BDD:?PBL;G@A@:DNBTHRCDC>EY;@@XI>I=??IUEEa;KO>A;:BT;D<>N?FEFI>S<D@:NMPF?J>D=PCB>EHCH:B@<@MJ=NKP:Z;<H;PA:FGH>>MF@B?BA:<BENA@>>CH:HKPC>SNGBQLK<ADI:@DC@G;YMBF?@DJS\\;AR;HC`;CD=JIJA:IEDPOV?G;JC>=AAB;FE>AA>OJWW;HD?D=LGAFH:DGBe;BA<PHGNA@G?G<>LD=L\\;OPU?NHH::J>JAJC<;LCLI:BBIPY;JDF<?\\;BRKDD>Gj;;RGNE:O?<@P@@D:PADSAFHK:<?G:;ADMELE;OG:GPC>EGFE@SI;GHYABOBEFG:Q=<BC;ACNCQ==KI?;MA?;QRGG;K@@KSQ<MPOE>EDCMMm;>M;Ab;E<AQDK<;CNSH>:AL:BN:MGAC];>Z;KF>EEFIR?>=I>O:_;?IF?RMJ:A=E>QJA:=EG;:GBIAAl;U@CPG:=MHa;XA>I;>MDKHEL<;?S?EMBO`;KD:FDP@HF<=GGBAS<ICM<IFC:BMDCDKNBDBH>HM??ABI<ICK;HQH=B<LJJ=FIG@DYN<=AI:Ja;F=;E@=G;A?C>OACKGEKAAOFEJBL@D@NRHBB;IK@MEGN>AEK;CCG::CFGN=ICGD??DI=::I?W:J>H;DCF?<;JM<GA=C>KFSHG<?GHA:>E@:=CF:DC@K?G?@AA<ADC<IA>?IDS=QM:H=@MD;CK;ECK=O=CDA;ICAGQKOECE?ACG@;CI@E:=EG<=A=>:J;:MKEW<AH=F:>=KA?A:ADCM@;?<=;CDCP@BBFAB<ND@D<CBC;EA:C>A;ACA@A;?C:A;CD===C:CM;MBA:?FAH;F>L=J<<?L=F<NBHGFILWD===M<EG>E@CD?J?RKB;>@<D<GBCJFDK@QDC@=@<>@@JBJ>H:??M?O;AB?F;H;D<<=D;@@<LAZ;<;BE>G:?>I<:BP>><FF<>;AK;C:KD:FBHNB@HR@><?:M<G>A=GAI>=T>B@>;:?U??=G<;A>A@>BC>:DAD<BDDM>>DB@H>=;C=?=A@=<?F::?D:@=B<B?N="],["ir=m[<JH<LABM@Q>EA;AJ:=AK?CG@G@=B>CE@ID;RF"],["q[=]_<BNCBCHC?YJ==>I=IN;JADG"]]},hol:{q:.04,d:[["nu=m];_;A?GJIL];CCI?IMO>E?EG=QGDE:CKKFIEI@:FO?UGQ>UEIKJAR:LBVTL;WUR:=EMWTYLEf;e;HQV_<HQHBR?d;OJOFCh;IR=Z=<JRVFCp;ENMj;[;=CN@HT@BFE\\;_;P;BDFCFm;FQGWH:@Pr;;JM\\;>JULA;:FLL"],["\\o=_b;CJ_;Ha;MIBCE:IZ;;^;HL?FB"]]},old:{q:.1,d:[["f`=ta?I?i;>y;GO>WWc<GU_;>a;[;==Sc;Ka;SY]<c;q;>Cj;F`;;^;BNAd<m<^<WF_;l;Ub<A>VZ<:r;XR:r;L;v=Qd;<d;L`;g;\\<Ej;"],["t^=lq>a<Bk;VE`;]<Xc<n<MB];A_;<i;ESKo;=a<H[=i<Gi;<_A\\?=<_?VJ<Rj<G<Xr;Nh;@V?PQTf;\\<Pp;^<f;ELD<y<WPW=g;c;CQR[<:[<Kg;d;e;>Kl>UTZ;P;j;\\;b;@b;LPJDZ;Td;YTDNGX<h;DXWF?h;QZ;TZ;J;g@b<];H"],["nr>ry;k;d;?XBRc;\\;c<b;SNs;Ve;t;k;Ba;b;[<Xy;Jc;l;Y>k;R];EQ[;:WIWEe;[;o<:u;RW?o;JIb;DJAd<GN@^<=V?TPZ;M@U\\;[<^<m;^@_<l<\\>"],["xu>vc<r;;SN_;DQE"],["xsAPEj;Bb;QLLPFl;?r;Z;d=Z;Z;p;TDP^<h;Z<Jh<t;b;n;h;f<Rt;^;v;E@\\;v<@l;i;b?OI>Z;KTP@;b<K:FTQr;=Z<KJUa=>a;m;QLW=c;\\;a;T>?OSICm;PEAQ\\;c<;[;Qe;Cg;a;q;I[<Ks;g;];:Wi;CY_;a<_;WUWEAOS@w;IC];TI;o;WMI@:U];=Ab;Y>WOIc;CFu;a;?e;b;:;a;FITD?SJCB];CQ@];h;FXWJ:Dh;VZ;LAVDJQ"],["xvDpw;>\\=>m<@`??Z<=w;A]?"],["lwDZc<@x<Al;;c@"],["\\^?[FL:ENEl;f;D^;??_;TPJ?`;FT?Ml;E<C\\;O;KFGDSE@YUGMh;O=:PLVGF:t;c;D=`;TFR?DRZ;T@L=p;BTe;<WFIi;q;CEBc=Sm=_;o<k<U??Dk;HS?C];I?KQOBy;OKNXLY?:VQDEXPh;u;Hs=wBh=m<F;\\?d;LH^<^;t;[;\\<MJOh;L\\;VDI^;h<TCb;n;F@r;UPT\\;:CI>k;Z;s;>U"],["v];_L];F[;UQCK@EOn;IVQ<WY>`;Sl;?NOF[;I<EWL];UBU;SG`;e;?IFSWFMXC;Ri;`;i;UFIKb;[;AEHEBQN><UH:>MJ>d<@GPe;N>FMJ^;=v;DBL];f;ONYBRDa;J^;@LHJV:Z<RRN\\;?@D`<MLDBJCT>TN:RIVKJW>AT^;B=H]<Rm;AWIAFU=;Di;KO>UVIIY<YJ:Kl;[;XUp;B"],["t];[];QL>@WHF];b;E"],["^];[[;=HLFKDQ];VE"],["bZ;[SO;CWOLMEAKRE`;W`;=J@Dh;CXSF"],["jt>x`;Pp;KRM?Dn;NF[;LBLAx;@T=Bq?Js<m<=EXLj;Qr<GXQHk;LQNe;PY<Q"],["xb=]A];@AHq;XQ@QX?EKPJ^;OKw;E;FO=a;Fe;IFAUAj;<DEu;<a;FE`;GNYLDZ;WCQJ[;G^;k;?WFAd;D=_;KC=OQGCa;];?o;S_;DEDQP_;DWJMIO>s;EGFAE];ONo;H>Ca;n;]<H;@[;S];?IL?NOh;A^;:Z<BBD`<:BBLIHJd;CPH=SJ];b;CT=BIx;Cf;b;EBF\\;f;=JFH`;JFDAd;F`;Od;Z;DE`;FH=`;JF=FTKPNDGPRP=^;e;@UV"],["Zh=vl=qAHU@YTe;>;[;Fo<L[;:SLEp<u<AI];GBY;m;TSTBTEVNJGn;Kb;B`;a;JZ;RH:^;b;n;@^<E\\;SLa;b<"],["lf>?v;GOg;FWRC:UZ;@WKLMZ<PPALRJ@D^;T@l;G@CV@p<l<n=`;d=TFAr;DJj;k;::V];TD`<Sb;];XDZ;[;^;YGO@O?c;g<g;H];QS=SM[;?MFc<AIIg;D?L_;DQRA^;g;VOg;Oc<OSY@?WR:KS[;BQ];?m;LFT?HD\\;EFOIO_;IWc;_;FAFJv;_;_;Xg;h;Or;L\\;XPF"],["bl=j?t;=LEj;VRV=NJP`;>^;P><I??XMBh;f<=`;RBTh;UNGQ_;Dk;:MRCEe;Rk;@a;Xa;L_;>a;Ee;Vm;?@h;I@CXK?CWNWEM_;Z;o;Cm;p;q;LWCSSg;Ii;;Cn;e;D_;ICOi;Ac;H^;Ws;>DEOIEQBQw;MFU@J\\;;QOHGQYBOe;D:c;Z;[;\\;?FD\\=IAIp;EW=OGJK^;<T?X@V=DKh;_;x;Wn<=HCPRh;;FLPFJENFn<Dv;Qn;<`;S"],["lr<jAT`;h;JIP_;?a;FGRUJ[;^;<MZ;Sc;>?CJK;OLGOQJMd;EJD"],["lq;tW=x;i;Rm;j;<p;QXSFOo>g;a;Gg;OIEg;<Mp;i;H_;?o;F_;CEV[;f<SZ;FD`;f;S>Lc;d;<\\;TP@Z;e;p;YR>X^;VR;@T"],["\\Ubn<Gj;f;^;:n;JT?b??RH\\;E>];B[;YI[;Fa;:y;BEOa;Hk;OAJ[<YW:a;"],["njCbo<Ca<Fi;Ve;^;[;JYH<Gp;Qn;e;h<"],["xjApHFELJB^;PHTUXl;Fx;NZ;Bl;H:Ne=b;>DS?g;f;Gh<p;RZ<^;\\;R:PLB`;\\;l<AXODc<d<?X<^<CHd;f<NHF\\;RV[;Oy;SELYHOa<K<Ub;HV@`;Nl;>l<Dv;:\\<Lt;Vd;HOJHJd;VV\\;f<SKXf;d;DTIl;b;;l;M>Kd;EA?k;u;E<R[;UKe;G@Ya;_;UEPGUEg<A]=Ci;Ds;:k<];y;];e;Ks;q<_<I];FYOw;@Ma;_;COw;a;i;w;BOYg<;[;f;_;AUL[;CGLO"],["dv=tx=@LUA@e;"],["le=Zb>a;Ka;?i;[;O<SY];g<i;e;Mg;FQOs;>e;T:\\;WRc;VS:QU?Ba;R?=w;Q_;V?rAG@;fCj>;\\;HJn=d<YZ=>`;n;v;KZ;F`;E^;Vt;Dt;p;b;a;Xo;Vc;FQJSA[<`;a;AWFs;IEDq;<Ua;@SGu;_;[;=He;;"],["l_?n<AS>o;?KYSCQQ@SE>_;d;C:s;HEKU:OP>Ng;VH?Z;TFHCKVY;Q\\;L^;\\<[;HBVYZ;JT?FQj;WVZ;LXPIX;d;p;VR?LK?ODKTQEOZ;[;b<E<SSS[<EBMWS=Et;FN];V@b;SC[;l;"],["b_BeQd;b<[;QM;g;c;Yi;e;_=Ua<=m;V@n;v<v;\\="],["`d=ZOL@DWJ??g;n;@f;Ub;F`;=b;Kb;Wl;?f;QDFUj;OD;`;HZ;;X@d;?XKDi=Z=m=`=Y;e;Q@KA_;D[;T];GWW>Ci;IS"],["hp;w?;N<Lj;L=RE?KLO>GGQj;Q[;=I_;`;e;=C_;K=QP<QZ<y;>GZ;=f;>HG"],["x`<cXED>R[;^;;i;NO"],["`]<mT=OXs;><"],["`v;g[;FDBU;OFMTKBSCc;J;DOSWDc;?O@Y?ODONQTCT@@E:MIC\\;m;Ba;;O\\;E:G^;a;CUJGBMLGNDBK:Q@;p;H;GFIAKJ;j;^;TBZ;Z;=^;D<;LJTAT>NLV_;BGCG<;LQJ<LITJTKPAPo;XELK@?NO@@JKF=PEZ;:h<LFF=^;`;BRYTF:AR]<`;;XCX>R?Z;SZ<w;@SP@RADc;<O?@WK_;NQMQSw;Iu;:e;"],["ja=bj?B>:x;I^;_;:WGKQ<U\\;e;LA"],["tg=p_=_;b;a;Am;LIHUMSFSASTm;];e;i;c;N[;Ae;HYOY];Uo;g;OGe;_;[;s;[;@K[;Ye;CEWXKLc<Pc;t;EDNn;l;d;CZ<;HPx;;DOb;KBQZ;Kv;b;`;AZ;];N_;^;[;Ao;OOn;=;I^;=?n;Fv;v;j;<v;J:>`<CFq;BI`;LH\\;@\\;Z;p;f;\\;f<HH"],["hg=fr<I:;u;u;i;Eu;@m;];><Jm;>PPBp;];\\;M`;Y^;_;Bu;a;YLARa;LCPw;<GOy;<c;Dm;k;CMs;FOd;Kd<WLk;C?QFM<_;Ug;_;c;@[;WSKi<c;AZ;e;C[;XYC[;PGN];;WHG^<ACgC;a;f<=?y>nU[<BZ;RXBr<Dd;Rx;^;Lr;`;Sb;k;V?NW<;Z<U\\=H`<?n;EZ;=f;a;NYx;Ch<U:OZ;>Z;"],["`q@^[<L=`;Tx;^<DTf;Z<B^;Al;m;Z<YBGCUo;We=@;;]="],["`b;\\FL>W\\;a;Up;Q"],["jZ;Z<LJ?F\\<XFFb;@BEb;RHDLH^;@^;==`;i<f;[<Fo<n<MT:`;PVc;NMNMf;Y;];PY^;e>MOH[;<];TQIG[<MQ[;=<[;b;YE];\\;e;CACg;X<Tg;Bo;n;[;IG<OWCKDi;I@K_;BHQ;e;GKXQ`;:<E^;APLv<Lx;Tr;:XJD=XH"],["k?Z\\;WRAWr;="],["t\\Ai`<a;k;=y;U_;b;Hj<Hj;Tx;j;:Cl;h;TZ;@j;NNGH>RRPJ\\;QIRd;@XUC;Ia;Kc;e;AO];Ig;YI>EWFGSA"],["p[=ha?P=Z<Hj;=J@Jl<LZ;Fd;Cl=a;IKB[;f;;VLRXH`;:J];t;:[;`=OZ;a;R_;\\;s<r=m=^=g<t;u;\\;k;LY;UPi;;GHu<GOBo;?Q@[;Po;:a;@_;RU;a;WM<;K[;>DMI[;We;XE>a;AUa;m;_;]<Km;a;s;PETYTR>T\\<Hb<:\\;UR=<mBXN\\;\\<Gb;BX`<:^;Of;_;Ng;XGl;R\\<Jp;CFAV[<`;C^;UHc;x;a;`;_;`;G^;Q","\\y<^t?VGTi;?Gk;];_<V];f;KDPj;h;RZ;_;"],["b[>\\m=g;y;EeCV[;b;]<DGv;MJQb;S`;Gb<?d=k>h=e>x;]>Ko>p<_;j;g;^;@Af;Fr;PN[;D:f<Qp;Mt;i;f=Ib<a<p>i<j=w;f<o<Z<e;b;[<`<m=j>"],["`lDjUJh<Kq;=\\;Co<"],["hnD\\XDP>YR`<Ip;Ge;"],["jmDhR[;_;Wa<@AL^;X^;"],["tjDZP?V];e<?QNH"],["hmDnN^;p=Xd>Q]<c;e?"],["ppDt[;BELb<=NKOIa<"],["`g<eCMp;M@KIo;<ALQHw;D;Lq;:[;KGW>IHMX;RW^;MLDJIJXj;Ir;;"],["r\\<w<m;P;VMB>PW;KGCHg;?D=AM>SGANMh;DVIr;;BID<"],["Onq<[;r;m;^;ORWUc;O:QSMKY=a<f;MR_;h;=p;D\\;v;Dp;MV"],["^h<h<INDd;VPIRG>>Z;CDi;@D[;O?_;_;S\\;i;WOQLGION?SMFg;M<@SGs;^;Kd;>Z;V:Nb;P=Tf;RRGHBGH"],["k=l`<Hp;Ch;HXH;H`;=f;_<=m;O=Gi;Eg=MYFo<=>u;D?x;D<Eb;:FEZ<b;Z;=AKY;];Y_;;AFg<IMa<CQSGXAt;]<Z;m;\\;Dv;?j;LTd;R>b;n<"],["Zo>`t;]@`<]<n;[;\\<?VYNSOU@]<>M?c<HIBa;CIJ@p;QXEUUWCQe;Yi;s;EY[;m;q;];_;Ig;u;Ge;<e;CWy;o<WKU?Ya;A_;o;u;Q_;q;w;];g;a;?BW<]<f<>VUJYj;K@SPKk<a<\\>s;BEp<>Z>l;x;b;l>l<n=AD?Z<;R\\;n;E\\;f;@L\\;FLRh;NTb;CLr;f<PPJHN?BNL<>Ft<n<r?I>Ah;n;Cj?"],["Z]=hn=f;=Z;SR`;>x;Q@k;;=Xa;DW?GMNK<W"],["ro@qo<M=K=Me;g;[;[<Yo;KQECQ_;];Le;g;[;GKUGa;[;QC[<e;I=i;g;s;E:F`;l;Rf;LHJd;Bb;W;YIO<SC:Jc;H>LKB@^;SDYKm<=_;Cm<Gs;>GLBH];\\;D^<Jn;f;t;JB@Or;R\\;d;d=x<Z;HJf;Vd;IPOHMHBRCHWBAJXb<HH>n;=\\;DXCTUXCRYBUIKR];<ANWP;f;@LCP_;NS<y;_;QNc;JGJk;HLV:HN^;RVZ;HH;X\\;>n;K;KPMDGVOFM=UK];\\;I?=JM;BHEH:\\<Ap;FF=^;QT@Z;ENs;ICC>Z;e;J[;M[;@i;Q[;:GR:L];VIEEBEKI:ALHL?Rw;];c=o;a<Yc<COa;Ol;Iv;@HS<CPKS>Gm;D<JOKWVE<KUq;a;EP];:OBOx;g;f;UL:RUFe;h;a;Z;W<>`;V;=Pf;;>Ha;H:PPP;PMRZ;Lj;;NFBXGPWDK=<Pi;Ba;KQ@EPS?OFKd;E>s;IHTg;Sg;I];DMCa;V[;CEb;WT:NUTVf;GLm;YIF?^;>b;NLATBZ;P>X`;d;C^;T^;`;M@BHb;DOTGX];P;^<IJ@LL>VPN^;D`;x<h<Qt;_;:c;YM;o;G;OO:[;EM>UPGEs<Qi;Du;IW<AHq<q;[;?QKS:II[;AHG`;G=ODUXEm;];b;C?Cd;WAEm;P=_;VUf;?>];QOHOMCLOESE>_;IG>_;ECFc;Y_;Pc;ECBIEG_;IEe;>E[;FAe;a;w;DAJS>EGC_;IG@I^;>TOKS_;=:MOAKWME@MEK<OSGQ;MHAKW:YE?WQM>YSMJQKY?e;Jk;;KNEN:@Ef;>OOU<MECOUHNWXYZ<a=>QKQ[;KMIJO=GKC?WME;g;BAEWa;m;;CNe;:CUSO?EO@OGAJCDOLA<KP>=KN>HE=A\\;D>BS<DFZ;;>PBG`;:F=L<b<TXLH:XH>AVNP>NXB<@XCZ;[;XUFc;?[<:UEk;=SI<?_;:t;b;J>ADX>XP=^;RVDXTFB;\\;Pf;BLMCOY:[;U@SR:RH`<D@KH;a;];?KN[;PIH[;^;;d;P?I;[;OUI=AIAe;EO[;GP:XCV:f;V>BYJCT@BR@TNL:XQIe;TMEAH=Xk;TQLD@GI=Pc;JTHFEL`;GDWHE\\;?F];JKRHBPL:>AIKJA;OG?a;QBUP;h;IV;^;@n;:N=b;FV<?OIUIBSCKE];:=@Sa;WYG<OG?I>I;QGQ[;e;GMD:Z;Sb;=b;^;NTBN^;@RJTPBH\\;Tj;d;LD`;<LXPL@TNj;CDLB=Xc;?MJLDf;=NGV?>EEI@];;EOWAYOKYGMO>INUn;Jl;b;R:TOa;JWS<Co;Ws;BED;LMFOISCUYKWy;SO=IW<];KI[;IFAd;PTZ;L@LNR?XMP<DAUAIBc;<UE:CDCP<<KG=?DC?<SJGf;=`;>RQD:HL>Lr;^;OO@A^;TFHJ:GC<CGIm;I[;YUAEBYAQBI:MAIGI;OEGGDOPSBOFC??@KF=F\\;@SCIC>a;?E>A?LGU<EBCGJ:GOI:AAF=G_;;I@O=A>W?E=NI?BC;IJMJF?IF>Mc;JG_;>BO:AICU?KE];Y?IRKH;HFDN>MD::KD=`;P>KMC:M>S\\;KT<EC\\;:>=TBQFT:==JAJ>VJTRBFXZ;J>FJXP@NRL<BXNJH=ESO<QEI=GCA<AQQ:NM?ACBERI;EO?Z;=LBP=CAI>CSCC<O@G;O\\;@RQ:Q?K<I?ASC[;<SMJO?GL=QC<GNMH=LD;AJ?PL:GH?R<<BSPH:h;MMAJ=FH@?b;ERWKCi<GYA\\;K>GAGI?OI:EHYIC:DM=GCDEIIIBS>UALLG>OAEIKEQF=UMUIY?OB;PVPD<AKCWU<=b;BO:>FP?FFN?IEQ?[;?Q?GKCQ@EH;PH>SAER>QE?GFID@=K[;O]<[;i;_;IY:CLIb;C>=KS\\;K;I[;Je;?WEUI=C_;OWOa;;?GHIQOBK[;EW<IXFBS>GFw;[;IIM=];G];CWSu;[;QU==];O<EMEu<w;<GEADE<KF?IA;EI>>EKBJHG@DN];=GE[<Eq;k;O=\\;ANG\\;HGIf;>`;JOIDOf;;:GMGTBDCh;LDFXJN<JJ=Rb;LR;b;D:XQJT?<Df;A@C?Kj;GD<V?p;>XJFPJA`;P:IGA_;=HIGKM<;QFMEQFA:Kb;Ch;V\\;H`?NL:n;Hd;;n;@@;\\>Lf;CFH?NBHr;Vd<Px;>:Bg;Br<RN=JPVLZ;>j;A\\;<n<H`;;<OS=EMr;@d;CGK\\;EV@@L[;AFFT:\\;Fn;>T;Z;Q^;Fj;^;Z<Ph;>j;EFLj<`;r;<x;Fh>t;OD]=D[;Fc<Fa<Ja;>a<:[<?_<O_;?KDWOU=QK]<Oq;E_;;y;GKAk<IY;_<Kc;I:@e;=:BU<m;DU=];KZ;\\;l;L`<E;AP<?BPFh=NV>\\;Ha;<XJW>s;:=@b;H<Jn;TLLr;LN;f;Fb;@n;Nb<HZ;<IG?OJ;PRXHDRd;HBJPDXTEDm;a;@LAFRVH^;j;VL=JHAB^;TJ`;R@FFEH\\<n<TP^;PZ;Ff<f;f;HNLj;Tn;^;^=n;b=h<r;h;N@@OMa;l<NCKW=>Uj;\\;AOc;c;k;I;QIKFIN;JQNERHx;FFCVDb;Vf;Nb<Tx<Pl=h;j<v;r;^;d;Z;p;Xn<x;h<b<v<l<t;h;^;Z;n<j=L^;EJ<Pc;MT\\;I=\\<\\<:R"],["rl<qn<J;DDM;<DAJQ?NK"],["tm<co<@;RD;FGB<DA>DFID:AG@C?@KB?F:EM"],["d^=uj<?XQf;Mf;;XD<;TC:BFE@HF@FAHFFE>HB>RABa;>CHEEOCDMA];FCK?<UG<AEJ:CKJ?CQ@KFK;CH=AGZ;GJOBU?A:K>EN=J>HDDR"],["f\\=ka<X=HXA@BPJHBNj;Z;d;LV>=HW<H>S>UFa;;;GDC[;C?A];JOGCOHC:ICQE;:CFAIMRQ"],["dZ=iZ=F:N?D<<BD>V@:Z;BDSFM<AA;AMG;@KC?OE?<?"],["`]=]Z=H:RDACIA@?T=HBVB:BP=H<DD:FADK>?FE:;DY=IDQOOI@I"],["j`=c[=`;HKCAEN=H:<?Z;>HB@L=\\;LNCBSKYEAA_;GGEF;I=>?"],["lf=ek=DCA?U>M=DK;ECA<UT<B=Z;B>JED[;<FHL=RG@CRBCD^;T:FZ;>:LONM@;=];>??E@UAGC"],["Ze=sn=IAGIF=OSHGZ;DNR;b;[;>"],["nd?[o=N?^;Bh;?t;@r;Ln;=f=@l<;b;?SJ<LV\\;x=p;Z;Db;A^;:;E\\;>`;Li;?>Z;NH`<`;g;=c<Yc;Ag;Q[<=q<[;s<Km;Ka;;MDm;AWEg<IQI=Ii;GWD"],["fs<q`>Y=QCMMLAZ<@HB@:f;<=HI@g;@"],["f^=kw;?VOLQKAOJK"],["`s<cq<K:;EBAAED=LD<J"],["jr<aq<FF<LG:=BA;IMB;DG"],["bo<ep<H<B?Z;@=FEBG=I>"],["t]=[x<;@S>EA>APE"],["bk=gm=FSTAB@JX:LJD:BIEe;A"],["ve?[i=:Cj;XK>FFg;Q"],["ta=m_>RJBJW;SM"],["j`>uf>];@o;MPC"],["`b?e`>n;Z;K:YOm;M"],["tZ@or=t;h;DJt;^;RPe;S_<m;"],["xo=a]=Z;J?BOD:AK?"],["lf=gf<GDMQBGV>B@"],["pe=k\\<FHODCAG>YK<K"],["vc<aRIPV><Sd;HR:HJ;`;u>=L];T?LQ"],["f[=k=<Ex;FPL`;Vb;IL<?VUBM?OVO<a;`;WC;c;a;IQ;t;k;"],["Zr<[;\\;HRIXD=Z;WD?KEr;<f;[;=CEk;Ck;Ja;Vy;?c<=K>@IMIGGHGGAQHe;Q>Sa;O:MYUh;E\\<o=Z;KHEt;FP=NJXI`;CROPBR`;j;j;FT;p;"],["hj>^f;M@IGGo;@i;HKRL>XHX;d;"],["rLd=`;A?Lj;JLCXD;PJHm;\\;Ap;Sh;W;Dh;DB[;f;F^;a;Z;;\\;WBe;KU<NWLi<M=DQM;Li;LEXi;\\;y;>[<"],["lh<eI@JT^;?\\;G<m;^<Db;G=k;Qq;<i;JIWIJKCGU_;AQOWE@HIDSQFEq;MMICFFWMg;DK?];QUJW?[;;E:?^=QNM\\;En;ALXJ@XAv>>Z;D@NT`<:VMFCNRJ"],["bgBqEb;E@];b;l<f;Z;f;n=;r;HTFj;d;d;\\;r;P@Aw;JG`;Z;G_;X=:\\;^;f;JGPr;QYSRS[;c;K;Db;p;i;OK<=x;Q?;NOa;Ey;S=Pb;=FYOq<a>TD=WMSMi;a;[<e;[="],["vrBfUAY>u<?a?<QGa;G]<d;f<>j<C^;Hr<;Z<"],["ptBbBTUHd;Br;Cn<Me;[;u<IM"],["^yBxI_;ISi;B];Oc;Em;>UNBXt=\\;t;"],["bwBj?DOZ;v;\\;f;G>L\\;G:Su;KO?J[;u;"],["xuBDTLZ;^<V^;GVe;i;YIU];"],["toB^?NOTHTl;Dx;MC[;e;a;_;"],["t[CZDB=Tb;>^;H>\\<^>>^<PZ<q;]=Bp<NVRn;:x;Ig;;Z;g;<[;w;Gc<MKQDHl;QIO\\;J^=?BUa=;];Je;?s<TBHj;Be;As;FCGo;H=>];[;]<:K"],["vxB`HQs;Gc<Ue=\\;f<F`<"],["pyBvD:XGRGG=q;NC"],["vtBv=TJFPa;K<l;Ye<"],["ZeDvJISSq<Ys;u;[;AQZ<d;h;x;H^;"],["tcDpJDULb<@j<Lr;>v;?PBt<;r=Kp;I@WKC];Fo;D:Fo<B@D[<Gi=>a;[;o="],["^_Dny;_;eEAM?_<i=eLBCf;BV?NMTRJMZ;h;BCTh;L^=R=VHBIR`;F^<Kh;<h;L\\<Vv;LLHf<Nd<L[;B\\<DNJG=b;B\\;T@>n;?f;OWw;l;[;q<Aq;CB_;a>_;DMG=j;E<@f;CV@\\;If;EHJHJ`<K\\=I?_;v;"],["p]D`IDE>b;En;Ci;"],["`iDjO@p;E:Oa<O];S]=H@Xf<JN"],["lp?Q`;^;Ad;SNCPo<LGL@XNNL??RNL<Tb;VJ?DLh;<Md;;TZ;n;CLAl;BXKR>p<O`;;f<k;h;a;GCNE`<>Z;p;FB^;PTT?@Nj;l;BTINICe;b;E=o;NDR[;PWJ[;QQe;Y<EWSQc;\\;q;R?F];;a;F:Fu;JGHk;DAi;:e;V_;f;O=c;_;:Ui<w;AQG];c;e;Wn=>\\<W^;;NOb;Ip;c;Ow<Le;T:PMICR_;TCPBH[;Ma;Ao;\\;a;e;a;:GV;Z;QQ];D]<IUc;WBc;^;q;t;[;H;NWh;EFFT=Vd;RHLI"],["nr>ry;[;i;k<[>`@y=Di?g;m;?SBw;AK\\;KMECm;N@LQV^;l;^;\\=;r<b<P:>RG^<Qd;G\\<WACZ;<p;Lj;c;NY^;:^;IRq;NId<a<LUV"],["Zb<gr;I<BLEJ<Ho;G?<:RALMCKHANIHDV];b;:H[;F<PAb;[;n;JD:N?FS?SDMRCP@P?Z;@PCd;TXCPI<Dd;ATSLEN<PAVECOEAYOf;O;u;l;KDY@a;CY[;?KBMNF?G@KJIe;RC?HYN<PEM=PSLE;NJQWB];^;KDN[<=];d;;f;@P=];?s;<ASH;EM>Gh;D_;E>Il;SN;^;@LEm;:FKRAP<NG=KL?\\;>BLZ;;:GTC:MID;Da;JCMd;e;b;O:KTGDYNQ:CZ;=FCY>@W\\;[;h;A[;=NMJD=QK@DMZ;KBR>G?GBA`;;Y=<EREFOF=@QD>LQJ;;TF[;D<;R@:>UJ<BCJH;GKIH:TENV<MV[;?AHGJDH;ER;Z;^;w;@><Z;DA>KB?CABET@<l;@[;HC`;ND:JJUL];:VB>HJ?P<>LO=;LKBCP?CFQCGQAKIOHK:GN=Z;<LOX];GIFW;Ua;K@:F"],["n`<qt;D@QXI<<IT];"],["v^<os;J@;RG:CF?S"],["^]<eq;LO@LMLM:QFE:FGL;DG>WHK@@CH>N"],["ja<sg<B<@RH;D@?FFBD=HDGB=FMJA;@I[;BD[;C?GO=E"],["t`<ek<F:FH:SH;;LD;BETFL;BLIP=HG>EHM;;G[;>MGF;>CW<EEDAGAH=B@:G@@;IF>"],["r^<mj<H<@F?PFGBD;HB@L<F>=@JJ=@Q>GP:JE>;^;A:IZ;;VA@QOAGGE=QF>@Ed;?=AQ<M@I?;Eb;E:?P=?C@CIDC<:OADA;<LEDK:GSAA;KH@?K>AA;AD=U@KH:BBTC:DG<ABH:BJ>IDG@BDXDL?i;@O"],["lZAae<V`;>Z<b;l;CBDPO>Pb;MBCQCT];g;AMK?];a;OEOLFJ];A_;q;];o<a;m;SOEQP;Fe;IK_;CAk;];a;?Sk;];BGZ;<N><Ht;^<j<l;h<v=Rr;l;f;FG"],["nt;\\i<\\;n;Dr;\\;R?j;o;VWd;Mh;Cb;KBEf;YPYl<ORBFS\\;YNCO[;WCHSCs<f<OZ<M^;SG>Vo;<AEc;Le<@_;YGw;c;m;YUQAk==@S;y<Dw<P;To;LC>WPQAa;ISDQB]<RKNo;p;Mn;?^<TZ;d;NDt;QR>l;\\;^<Dh;[;Z==l<RJKp;U"],["nt;\\i<O<o;VILk<Qy<>g;\\;]<Ck;[;Q=s;RMCYc;]<Sm;@o;NMp;QLA^<o;u;a;D:TQa;@Sc;<e;_;<SL<e;YW]<B[;r;:VOf?BXWV[<BYFi?v=K\\>a=vD_@h=Xp;h;t;UFp<:Z;Z;h;;LV^;KZ;OlAq<v<c<h="],["tgAf\\CER_<v;]<`;]<j;u;Lk;NI;[>n<f;[;h;c;Z;_;q=v;k<\\;a;RPO];<`;];\\<q;r;];VSd;Ud<]<l<q;OTn;_;l;Qf<EORDPTHZ;It<o;H@j<o;Z;A]=h<"],["dw@dbCe;TV[;^;G^;M"],["nnBf\\B_<p<u<^=c>b>PQs>p>_=n<[?v>v>]>q>`>s>x=s>^>[=n<;Le=r<g>p<BC[=t;b=g<@Gm<t;u;Xu<\\;BOp;_;t<]<\\<Up;YZ=_<l@i?l<y;Q\\;F=^=a<x;e;r?u>`?s>e;f;f<[<v<[=[;\\;lBuBZ;Wr>e?];h;"],["pm@^BV\\<TVBX];Z;QACNQ:];HKCCJg;?GM];<CLUJ];@s;C=Bs;Mi<AGo;=i;H];J:;S\\;KHHr;HN=b;PTKNNb;FPGDRZ;GXN:KR<:Kb;<"],["Zm<vv>b<Gp;>TLU>YLG?w;`;QYu?R;tBi<:;l@;nBQ>[;Va<:[<G=SSQSZ;OFq;i;We;Wi<Ee;:m;Uy;Cw<DMI_;UYe;[<Qq;s;[=WWSc;=s;Z<;h;KR>f;XbE<h;Z;n=@VDp;;"],["f`=ta?t<m<Fi;h;[<K_;;c;Rc;<u=q;KQ:q;Wy;:=UCk;^;Gh@a<\\;d;r;IHH:r;Qj;DP^<^<Ac;LYZ;CHu<;Ig;u;o;_;Gs<Rk;R=r;;FCt;JXEb;B\\<_;TBRId;Ep;Ub;WDHKr;F`=?\\<@p<FLQr;_;d;O`;y;h;e<Tc<d;g<p<o;Z;u;n;G<Ah;NXLZ<@v;DQ<Z<MZ<F<[;r;e;P_=`;g;XIVLNBICv;s;::w;A=Dk=Ec;KY"],["jUhPPZ;En=>^;R`;KVi<GY<CJq;@A`;FFm;Ri;Fa;^;c<:GLWAe;Hg<b;Kp<C;?f;e;=SH];?e;O[;@;N[;`;Q<i;v<m;VQXg;JITWl<_;Z;MXy;Is<GH_;n;i;Na;b;g;?Cd<e;LQHc;d;y;^<Uf;_<NK`<=d;GXOh;Md<c<BUCQLq;d;i;J_;p;c;x=c;l;u;f;e<f;;?FRd;XJf;=XBLE@R"],["bD\\a;?XMd=aAc;e;h@g;BYJGd;EZ=sBq;Gb;Hk;t<HZ<JNW`;YXk<JSh;IRWn;Uj;u<R;\\;_;<M\\;?f;P^;@TGf;>@e;"],["na<f>PRj;XKB<HQ?Q^;@RUWQG?C<YD?L];"],["tg?_d;?YRS>];EEBo;:[<FGAGN<>IJ@^;[;VLN>PEHUNCLOL<=m;W[;G<YGQUM];:GKUl;GHId;IRMZ<`;T;`;MDO?K<e;XOBM^;;LQVJZ;ADQVWDSCW>[;=m;GGWa<BIXADGAQNGZ=t<x;t;T;EQ>QRGS];@Yl<EVBNPKX;VRZ<:`;`;f;Rf;?t;Vj;DXU\\;I:APHT\\;`;Z<LH\\<\\;x;>Z<Sr;M`<>b=>NKHGGEd;];Bg;XSA[<p;?Vo<`<O\\;i;Iu<q;QLa<:_;Ne;`;YHWIMg;Y[;[;Q];EYMg;<KJW:ECW@WI"],["fn<qAFC`;Cp;T^;@Db;RH>PLD>`;c;CEB@X];l;Ea;<o;ESi;i;Q_;"],["t`?xx>Q;X_;BJ"],["k=l`<_;c;a;m<Q=Sc;i;Ku;@[;CYn;Jw;d;c<Hi<:c;I[;PYH[;C_;G;Cc;INHa;tBr;Fy<Hc;Z;Ih;Af;g@bAd;Nc=\\@t?f;d;w=KUtOJTKx;oB_;s;<q;GKNa;g;OHE\\;"],["a<^g<>e;G_;G<GWDg;Go;\\;CF[;PGb;h;LMr;Ht;;pB`;Lw;ISVsOx=LdFjE:R^;`;`;HFJt;V<Z;GNPHZ<AEj?AZ;U\\<WXe?AUPq;:[;Gc;=OJc<RGPSE[;P?PM;EZ;O>[;KQL>VMB<VWNa;F?n;IF?l;c;HIC<];W<?RODm;QULMW:c;QAPSWUCw;SA:L];F[;M[;PIUWDGI"],["`ZB\\r;;Qv;F@l;FBLc;N=<k;\\<d;b;n;Hh;B^<Pn<VRb;f<DX[;JCNCKc;E_=s;?_;i;m;O[<];o<Ca;"],["xwBtc;S<q;p;;v;Nd=E`;F^;Ed;DX;`<WXCZ;];<?E];f;<`;GVc;XM\\;u;m;Ce;TNLEh;@Aq<AYH[<f;y;FUHq>;e;d;b;:m;GWB[;Lp;FASk;Ha;IWFW=k<<s;=y;Hb;<q;LRP@Lx;HYDJXB\\;C@b;G`;MJ<PXP"],["\\f=dm>I<SYRY@g;XECW;g;HWCMZ;SSc;CYOIb;Hf;<>G`;\\;Hv;?TVb;Q>Ql;Ht<p;`;h;v;<JGv<YDKZ;Bd;]<]<CORi;:q;GGq;J"],["Zo>ff>Xj;Hh<<r;Jl;Sl;O_;KDDp;Ch;Uh;<RIr;c<h?Ub<c;p<e;p=_;d<_;Z;e;Bo;VW:MG[;?OIOk;Dy;Ki;=[<Rq;XOl;w<Ba;GS:UE[;<a<`;q;@a;\\;?TMX<DIl;Ex;k;X_;@PNWTo<JBh;a;D];AW\\;[;"],["`f<hAj;?Z;RFP=XSL];<MN_;<G=KW>i;XQ"],["hk;oFJTETUA<W"],["rf<]P<_;GIQ:c;GEw;j;S`;:v;@^;EBHT>^;VJ>=TJ<a;Z;Eh;];Xy;@?M"],["tl;Z_;TERW;o;n;i;j;Q>w;n;VX@`;AZ<NLHh;DFNBb;JLVHp<Jt;Rn;`;T:VIXi;Is;Xk;h;Ub;G^;:Z<PHZ;v;H`;;RDDLMTFh;Ih;Rl<V^L@Z?e<><b;wLqCc<^;s;Vo;g;g=WY[<u;OY=Gw;_;u;@OTI>QAa;H];;w;>[;Eo;Ma;"],["[>bu<PQn;];\\;q;b;<LL@p;CPTNL;PYFFFd;=PQPp;X@PTH<RKt;<b;q;U[<g;m<y<_;Q=G"],["\\y<^t?S>Y`;g;QOi;LC^;e;`<Ul;^;@HSj;"],["xd=bRX=HXS^;C\\;SZ;M<N[="],["dl<mSI=];US=AG];Fu;?_;:i;T;q;FIJc;`;GVXBLLBVK>C?c;\\;Id;HVPLAL>TN=Z;RN@XOXS;"],["tjAd@v;b;DEJd;XPZ;=Ba;^;>:VJ?XN<p;SJD^;x;JT?BPXFXVb<`;Z;`;j;D:Xh;^;Lt;I`<SEGf;LR?Nm;CBW[;k<A_;OKQ:];[;Qy;g<o;e;H@h;CTa;=Mf=G:Ak;MYEw;Wk;SVOGA];KIEFEc;>UAg;@_;NVTIYu;WW=Q"],["x`?aALEP<D[;F;Nk;S@_;EI@SO@`;];@e;CFk;FMK:?e;PMTAd<;Si;N[;b;>j;A:Gl;[;f=e;\\;FPARBBFUh;Mr;>Xq;d;Dl;Y\\;MOUV@FUh;J^;?Li;XERS@YIUZ;GA[<\\;K];R[;Z;<"],["\\b>d];m;FQ[;y;<La;Ba;Z;IR@LXQNP:"],["Zh=vl=<y<b;a<TKF[;?]<a;m;:];QGIY\\=i=b;D>d;TV\\<;\\=p;j=>T[;b<c;`;Pn;Aa;^<U\\;FfCh;Z<CHa;LMd;YJAh;MVWf<ONm=c<GI<[;eCi>"],["\\^?[FKT=VYt;=l;DJ[;:OSq;VE?a;m;SD];g<CJ[;Ug;KIP[<Ns;\\;]<];KG[?c;E<g=n<t=xBOFOE[;Wq;Kg;PWh;CQEo;_;<WKK>AQg;k;_;A<KZ<C[;G?GB[;t;M`;=WE:o;G_;OIQ<ILq;AYXIRYL:Ja;CAGN?];_;];Sc;DW_;O=AYBSMK=a;@];JEn;Z;HKUe;VS:MXSFa;\\;Db;UND^;Ch;Jh;TGSt;JF=Lc;PET@FOR?b;Lj;A;OL>XCHOAWMEi;<YKNQ<OOO:Ob;G=Ge;<>OU<=_;X;b;Yf;g;VE:QVKh;e;Pw;PA^;:FOr;b;LVF;XUPL;In;C=HLTDOT;?GJu;Pk;Pb;d<Db<Z;d=p;x;^;@QGKBKJ:FLFAJF^;U:KHQ\\;:j;R\\;?\\;Nf;I=YDDt;JGPT`;M\\;Pb;h;d;@LC`;G?QLe;D<Jt;t=N>HTOFQ?Mb;SZ;BLPCZ;l;`<t;CNJB?TV\\;QAOB[;Ee=f;k;\\;:Hi;Ba;=M\\;Tj;c<<SBON"],["be=ZWf;RZ;<n=_=d;Z=AF[>t;l<b<OL?Ti;LIZ;UVe<=:K<_<Fu;;U>QAk;"],["fc@ai=Ci;q;e;Z<Z;`;:QWZ;Tl;t;DRp;l;^<d;?\\;ITHVXZ;CNTN\\;UDVj;j;E<[;Mc;=SGm;m;Q=Ci;g;Oc;Uc<Y_;=e;Yl;MTK"],["jhAc`<=U\\;V<M^;PP\\;b=h=Z;`<OS_;Qh;f;EJSWc;Ug;[<a;K;JPHDXe;MEGOw;KM;Y"],["ffAwg<:I^;NP`;\\;^;MLHZ;j;r;BTG;g;WDV[;u;SU>KC[;OOEY"],["xm@aa=AGh<Z;R?f;D^<`;NNv;b;HTd;Xf;Lj;Xp;j;f;RT<Xb;\\;T\\;f;];IUYADp;f;AJ^<x;YG?Bn;r;<`;F^;MS<RQGb;f;X<Ld;x;^<>XW=[;MOYMRD`;LTR\\<Dx;\\;Z;KDBr;];Y=QUm;c<m=<QGs;Sa<L>:OWc;MAg<q<w;g;M];`;f;Z;F<IMM_;[<_<_<_;i;g;[;q<]<[;KCDe;[;SAYYa;Q;EXDCS];MLV_;Q"],["lk;e<f;>`;_;>JR\\;Ri;HHP=LKF@>QZ;@BCv;ADXd<JMNHB=TBN?Gi<P=JJPKLBb;JLh;Z;Vd<l;n;LDl;:DHAT\\<Xp;Z;\\;f;CPIAGUQ;KII>Sj;>LZ;N>Xa;P;RY`;M:Jw;J=Eg;Mm;g;MC[;a;GO[;a;;UKq;]<ME[;c;Yq<c;SWCg;`;];BHQc;ODWK[;T?@GIS"],["jZ<jKYv;F\\;GTa;COQI:u<u;NUDFLEZ;Jp;;PC"],["^o;hD@TKx<CLSCGRG;GOHk;;];GW>MP@d;W"],["`e=bUB`;?LCXSAEXPZ;MZ;b;E<VEv;;`<=By;a>FYDSJ[=N;"],["xd=xWBl;=Ra;FNYOYFW"],["nYqU_;XQFBLNFPKDXP<C@:\\;Cl;Yj;w;:C@]<Lo;=LEU:REWEXGO?j;OE=RENON=QAOWJEFS=I^;@\\;F:AXKUAREFK^;>LCDF"],["lp=^JNQl;:`;CHRVMVh;Z;^;TDX=?XLTOZ;A\\;@^;`;PRV>PL:t;TJ:f;h;@\\<P=Dd;h;\\;_;@Q?YJAb;Kb;C@m=Bk>k<w;a;y=k;o<=c;y<j=y<LC@W?c;<WGY<_;PC"],["lf>pDh;UB];RQ`;C@Kh;CJJd<BNE\\;@TNT>^;Rh;Gd;h<Fn<Cn;J`;V<C^;d;\\<Rx;p;ARd;Y\\=f;X^;d;RHx;BVj<`;:>d;e;PU`;:f;Bj;AFo;;i=NK?c;Bw;;i;o<IE[;:a;Xc;j;IBWC_;@OGs;KOM[;CQ<YIg;_<[<u;EMWNa;IS^;g;[;Cc;O>?[<e;g;I:s;SK:=OQU_;O?];B[;PYKS@WW>SCY];Ug;Sg;QA>_;g;e<NA@WJ@Z;XVJ^;:PAv;c<F?TLCDJRCJf;RJ?Z;t;VBd;;\\;Tf;F^<?Z<_;`;?"],["lxAfd<\\;^;<^;CDk;[<"],["^]B^m<M=Oa;H];Z;x;"],["h]Cbt<Ej;S<DI;];Ja;LF"],["h[Cps<JPS\\<a;w;"],["niB\\f<Vf<T;;t;a;=My;a;@N_<"],["ffC\\]<:t<F<E^<EA>k;=c="],["xeCn`<IN=c<HY"],["bjBlq;E@EY@QHJ"],["xmBfh<C\\;OD=a<PE"],["lrCfZ;LKVRI\\;"],["nsCf^;TYVKE`;_;P"],["xlCj_;P?;d;QIDRMF"],["\\hC\\[;IK<u;Jj;"],["dkCjj;Q`;A=<m;"],["`gCfo;L=];\\<A_;"],["\\sCda<EA<y;F]<@f;"],["rlCje<El;WX>k;V];"],["piC\\j<TE:PW\\;"],["jtAny;r;Y^;PV\\;FX^=h;v;`<XLAUFC^;f;L;VRTb;P?LJG^;Vg;\\;\\;K^;@^;PV`;=Nh<PN:p;HY\\;=\\;n;Ax;Jr>:d<CNKMGXSE:d;k;[<m<w;Ug;_;Wo;o<;OWo;Ie;q;c<UEa;c=O[;s;KIg;G?];g;];Ae<y;Uc;=URI^;H"],["^gCxm<o;f<WTS;YV:m;\\;i;f;HP[;JFTw;"],["xbCxs<VTFZ;Kh;I=S_;UB@e;"],["Z`Clq<`;OB^;Yf;GBs;^<G=:u;JWP?HVNUOK=ONG"],["tdCvd;=p<Qn;MNECs<^=UJ?b;>Z<Hl;VXH\\;LEDq<PCD];TSB];F:Bf;K:AP=v;Q\\=ITXTd;p<:t;`;^;>XWh;At;QK;[<a;a;Aa=M@Ex;Nd<<l;Dh<:t;Fl;[;`;MM:_>?i;Ku;MRAEGc<Dg;:e<Cw;<a=FJQq<=e=>g;J<<[<RIFF`;YR;JUTIFc;Bo=JF"],["dmBns<LJ^;GRj;\\=[;Hy;HEDNPGZ;FRCJ^;:XT>f;[;NL:Z<D`;a<KWZ;[<Pk;Bc;Gy;HIPWB];Ei;F<];w;:Le;F_<f;:FW"],["nmBlu;Df;v;n;N[;d;WHU;_;^;e;@F^;;DYXW<_<CWFc;E];F_;Mc=<u;r;o;T;;JTXSZ;Pf;J<d;\\<?h;PTx;f;Kb;];A<p=D^<Hf;E^;Wf>@?Ll<AB@d<C^<q;j=Mo<Q>EZ;IQCJOS:Z;I`;K:Od;?q;S<OZ;MAGNSg=Es;K];[;EES;s;OQCg;?k<@s;"],["jhCZa;@=?s<Fi;Jv;=`<PDLRc;H<VNZ<Rl;ABUe;I]<EKAi;Mc;Eo<<[<Bp;Pr;=v;"],["bnC^m;VGZ;t;>d;k;UE^;[;FCZ;S;>w;j;]<"],["pjCbr;PR>Z;Ml;QCIi;"],["djCZm<Db<Wd=Sh;C<<w<Hi;F>B_;"],["bvC`r;B^<A`;IS@k="],["hvCvu;;Z<E@Aq<"],["Z\\Dvx;?Z;QV<a>@g;JWH`;"],["ZZD\\Yj=fL@`<BN`;fEm;o=Kb;ML:]=K];DQOKBSSu;Ym=g;YMBWCWVOGAYWLQk;>r=CLKe;Cs;c;Y@UPA@c<N?@_;Ac;Wd<QXKMIo;UDCNAs<Jk;<k;Ja;b;>LSX`<@v;JZ<Xd<;m;^;v<JO>o>?o;Li<AQDu<^;=p;JT];"],["nxBfq<KRa;H@Yt;_;"],["hiCxe;B^;LFKNKo;"],["ZnCbg;@p;Q:"],["`vAlb<e;C?Sf;P"],["p[Crb<AVA_;@w;"],["jgCbw<?ITq;<P"],["rhCdk<In;I@Ry;"],["bn?`^;\\;OCQp;MF>f;a;JDJMASi;k;?MS@OSA];o;E=YF_<DMb;Hl;g;<e<P_;=o<LQAWBk;DKYm;<SNc;g;;CKI@a;U;SMK@QK@MM?WHKp<KDOTMBc;Pm;x;p;T:VH=LVf;VH`;r;CNOGEJd;^;Vl;JIf;Rb;=BJ\\;;VDG^;>j;Hp;j<Bt;N>At;D^;?VIDK^;;HNh;@DILD^;GR:DMRB^;YAWSUU[<J];PFDZ;LFHZ;t;CN];T=v;q;Yg;Q@AMLCPc;?K:q;Pe;@_<H@^;G@q;TB\\;V@b;FIf;AJP=^;\\;j;W?M\\;<NG^<Th;Fv<JDHh<Fh;i;JPTNl;>h;NV>b;KJ[;u;KI_;w;AT@t;O:U];Em;PS<OG]<O:k<t;];DWq;OIATYOEPKG@^<Z;HN=NPQJ<x;n;@Jt;d;f;j;f<L`;IJSc;Jd;YHCa;Ar;SZ;=Z;Td;:d;El;Yd;GG:b;Er;Gp<MZ;Gp;Sj;A`;B\\;Q^;UF=v;Q;KR<Z<Nb;@\\;^;`<Bx;Ad<>`;HZ;Lh<WHG\\<B`;[;VER<l;Yb;e;I];];Sc;?c;g;[<Qi;k;i;k;i<Uw;Wm;c;a;AUg;g;MWa;y<g;m<S_<KQ?]<Mg;OQLWWF<SWCA`;RN?`;m;t;_;>_;Kw<w;\\<s;>a;c;^;W<i;GSUJYU\\;"],["phAlj;OS;k;Q[=@QDx;L\\;"],["f[;oq;V;MHDFGJVXED?RWLA?ELS@e;<WDg;=KFQ:g;WKa;C<a;GFCL<XKG<DG;SSGO;<Cf;@Z;FCMX?SQ_;;EGN;>CDFH:<UJ;<LP<AIH<GGT>Db;U`;:JZ;M>BRWF>:RNKR:@Z;BSF@<JRENBDIN:"],["lf<oA^;PBFYL[<p=g;Fc;=];LSH];;QGk;c;GUC;NC@s;X>>Q\\;Lr;:<Kx;CRGBKp;;LJ"],["sH^e<p<>Z;Eh=N=XKBDb;c<BYd;:KQC>w;WDAKSE"],["Onq<];BNUCo;[;u;o;Cg;>Q`;e;NOm;:So;];Ku;M=Z;c;d<ACa;LA>Wj;F>Hn;P`<>EJHJXCJV\\;O\\;N^;E:KTBDx;XVOTRB:d;NXED=d;LD@VIRLZ;c;AHVMh;M=EEOZ;K<SMDO?o;KK"],["`j<jIh;NH^;[;G];WQ="],["^p<bHFRS<OG"],["lk<xQZ;HT?l;@NFV?@Fy<HAEo;CQE"],["fo<fBPRKH<PILEAi;CKFM?QNM;BTEJO<e;O:`;h;t;U<DLQFf;Lj;VBf;YO];FZ;\\;ODUINb;:b;GMSPMa;EROU;];UQJUTEb<VHKg;Mw;FQ=Ok;YQMWTA?GPEPa;=K`;;NM^;;TKf;?p;Ih;Pp;G?O"],["pRrm<:b;Z;XI\\<PBGl;Pb;AF:Z<Eb;J\\;\\;Z;MPo;:q<^;]<HWJo<];<;@:J:>_;G=Iu;:_;PWNs;RM=i;EOB[;;i<AGBY`?L\\;E"],["hp;w?i;OGHe;=>_;Lc;NS];I_;=KSFSISHGG];;KHEBSCOf;AN[;GAJEJk;??JQ^;>BLH=DSL=:SECJCCWn;DJVVHH=AXR>`;GROP>NPH:@RLD@\\;IXRV@^;CLNh;EXO=c=b;GLJJAFFPx;t;CLk;TFb;=HIIU=_<PWGALWO"],["^p=v?i;UKFs;>@_;Wm;g;QM;_;KBGX;v;Jj;Ct<RHFVON=\\;FP:<Pp;HCJFJTFANc;=];CEJ"],["yGxa<h<JBE`;<^;Z;Z;<BLY>y;a;EFa;:;Fw;CC@:QN@n<:m;?K@"],["fs;^f=Cb;B\\;j;GT>N`;e;r;;Z;l;\\;A`=Qf;K:ESON_;?IYW::Z;W@_;A?b;Z;b;?XWIWZ;y;c<i;c;];k;Oi;RTJ;_;QKi;`;U<m;b;PJE];AKOR;;];h>B:w<<Cr>@"],["bo;n?:n;Uv;OKCU:[;FG"],["^m;c@Y>=Hy;Z<;RROL>D`;GJJT?HS@L\\;CXd;PGR;<=:s;b;Q@c;IKKS<YMm;TIP>`;];>];?KGGCa;QAFa;?EE[<W@EKINCXe<Ve<HNA[;>g;YOEo;JCW=BEc<c;O;GMNAIK>Gp<APVJ?t;BAG@W=a;X@<Pl;J\\;AAOv;GRK@];PK\\;=DZ;J=>NLLTD?NV<FC=TZ;TJ:VBLT`;>^;JMTKd;"],["`\\?l[?Y;:WT;"],["vqDrl=>BCh>Kr>[;bBQp<Nc>Hc>Ba<VeA"],["ff<_k;KU=MBSIS<KC;>];YYSAi;];H::EL?Vb;X<JE^;HPW;K>YHML:PGLJRBDHER@DIDHB?PFPP@VT:DMf;<Db;n;FXAB<h;NF@XLD>HIPNJ\\;LLR=Ry;b=WZ;MXQ<[<NMFu<Z;DGIGIH<Sk;G=UBi;IW<KCUNY?EXC@SVK\\;i;BOT?;g;WM"],["`]Elm;@r@>p=:g>>r=?Z<;_;=\\?=c?"],["\\]Exc<:Z>Ap@Ib==c<@]=Fc@"],["vj=`\\=GG[;e<o;e;[;Y[;?KGJ_;r;ADE=_<Hq;=YPYV:Dg<Z;w;b;M>e;FY@m;`;=JKTRNu;l;Xd;Ot<@f;Ln;j;Z;Pp;n;a;h<Bl;t;IV>K\\;LZ;VPV`;f;VbAj;l<Ag=f>c=l>a<@_;Ha;TIRu;NCHm;B_;Oa<d;S\\;i==[=o;[<<SU=c;"],["tl<]XK=KBUOc;G[;J@_;KBK?Kc;<MRCFGh;?<Cl;>J@b;:>?Il;@f;LZ;"],["ve<cZ;XDQNQ@GA;I"],["ll=ne<G_<V[=<y;X;@Ml;UTa;Vf;Rr;NZ<d;x;>WX\\;h<Rd;j;j;TJXt;\\;WZ;Q?o;m;YOm;i;e;Ks<?c;Pk;WMv;SQIL"],["vg;ra=JFMZ;K="],["fn;Zf=:x<g>AIA\\;w;:YHF"],["fk=vq;mU\\<U]LQk<Jg;Eg;NSJD^;Cx<Hn;N`;<\\;FXAx;g;d;=<E\\;BRA=NRHHGNHr<KNG>BZ<b>CLC`=CP];Ma;_;Ka;UYI];CVJLBZ;P\\;n;j;>RXd;BZ;n;d<t;x<j;`;K>>`;Jb;d;P"],["f]>vj<Mf;U=s;JAk;b;g<R@XYVb;CLe;b;"],["bw;mSMRDHKB=VA<AYK;Ca;J;BGJN>MLEJ@"],["rr;kQm;C<_;MIFg<PFZ;_;E;EPI>?ILKf;?PQVC=^;GL;XRB:LS>CTYT<LEL"],["dt;cS>^;K@OC;U"],["t`<cD];NQXW<GNSIO<c;IK;KX[;;EEw;s;EOBEIIHKd=a;P>DENJr;NEFTRJC?GXFRP`;B"],["Z^=nQf;=DBZ;=y;h;];CCI"],["dw;Oh;@DGLHX<=ONA<Un;Ol;d;RH^;<TGHt;?TMIk;:o;IO>GJWG=Z;RR>NX^;Z;TNb;c;];WEQ<k;u;N:[;];:UYOO`;KM"],["b?\\n<VKn;RPC@QX;;^;JDd;GXLBVj;V`;Il;@Xb;D;A\\;FP>j;QNMt;OX:`;Jv;H>=`;I:IMCLo;Gs=;a=Rq;N;a;Ls;;QSG?Oo;WRO>OEc;N>Ng;GUd;BKYJQ?UKC>c;"],["\\`=b_>k>V=Lc;f;Lh;:\\<Q\\<DRh;d;X>XO;Z=KCe;Fo;]<[<OSe;ORU@g;?q;M;Wi<H;QUIEFa=>OF<a;Ck;We;@s<Ek<w<:CU]<DCBIZ<q;;u<Fg;[<Mk;;];YQw><e==q;BIKR==k;n;[;VJh<c;>f;X:^<y;P?P_;@_=TS^;q;TE`;];;OJy;;g;H[;:_;\\;c<De;=w;b;m;^;KR<^;NTXj<Jb<BTc;p;;b<U^;>b;CPQb=JRCR@Z;^;Z;Pf;G\\;Bd;Mf;j;n;^;<n;AZ;^;HBJo<v<KF:TK\\;Ep<<\\;];b;;XMLHNJT<^<Hd;=f;Pt;ERNh;j;f;"],["rm;`u=XYXJ@WYa;@a;`;BX?:YX:JZ;`;@PMFTL:Re;B_=k;[;<Yf;q;M_;S=i;HA[;Da;\\=<\\;F^<BTNDi;Re;Bk;`<Kv;HTCDFCf;[;d<:`;G\\;<h;IZ<<P_;^;SF];r;ST?`=O`;O@]<Z<W:=e;g<d;UIIIa;HWXM];"],["xsAPI=IRUCKBUYCg;I:WXg;E?^;DRA^;ID@TSCEJ<b;a;:@f;SF>RXXZ;v;SJMUEGEj;GHOEKUa;PQ_<GOSDa;k;?U];^;CXOe;E=Qs=B_;e;o<g;w;GJa;c;_;G:`;e;BEJ?a;[;USA?r;];HG??`<Of;:r;@LOd;KDCG]<\\;U?EZ;>r<KECYOEI^;i;^;a;;:LQ;:LWMYHCQOHa;EMMSLa;OM>q;GGG[;L<TI:UC[;<AIa;>e;QIJUk;c;];FIPHDM_;q;UGUe;>KUGS:w;o;KFc;>OEKJQGUc;S>EEg;FG?PM@KUQc;o;W<OJKWUY@KI];Vg;?EVUNPZ;[;Ck;r;c;=WNq;Vg;AEU[;@SIADM_<s;Yk;ODAKTYNa;R@PEGSM=s;s=;If;CRKH@D_;?Kg;c;Oa;N[;S_;HOFMJNXJX?FDX:LIh;;Z;N^;F\\;RZ;\\;Nh;XJZ;Gf;_;`;Mb<:RKv<r;j;JP[;p<_<@U\\<o;TBh;W^;AFc;HHLG=M=a=N_<Tq;=y;[;w;G[<y;K[;_;GSBOJ:V[;CWUi;@s;Qe;_;e;:_;Qy;<ULWMOUAk<F?Z;T^;QH=RFRS<w;s;y<s<PGJOUc;Ie;YGc=w<[;c;q;Q?PIAe;s;Im;C]<^;[;AGHKt;=n<H`;Dn<>Z;LTC?];LA=Kd;G:ITDP;Z;JX<Aa;Ic;KGQe;_;k;:Et;Fj;h;J>\\<f;RDb;\\;VHHLh;\\;Kf;`;^;DRRFp;L\\<Z;h;\\;Nf;L>Y;AHl;^;@T^;b;Bl;`;DJLEf;O<FRTPb;n;^;p<`;r;HRB\\<Nr;`;^<@^;ICCc;QS=V_;a;?Oi;w;U>EXn;h<L\\<`;n;JX:`;I<>N`;h;d;@R_;Z;JVZ;REc;m=b;O;SHQb;`;BJGHLf<Z;h;Jp;^;d<b;n;p;Or;\\;p;TVVXCHHX;JHS^;SB>VBW^<;\\;N:TRh<ALPD=e;\\;=JGLZ<:[;\\;`;@TRb;PJ=\\;`<l>Th;ML`;PF\\<@Of;r;GPTp;Hl;IPR^;Jv;?BBr<Nh;ABAx;IB<^;G^;AJ[;EGQ<\\;TLN\\;<@I^=KB>f;MZ;:l;E=Jp;Z;J;d;YKYa;Ae;KFGZ;i;GHL"],["ZZBRPTB\\<Lh;Ex<k;Ba;c<<]<?Gd;o<"],["nm<dZ<DhC]<BGH<XM^;OHD\\;WZ;D\\;Yf;d;BLj<XT?\\;U?w;^;<L];Z;a;h;[;Py<DOFNLc;j;e<@_<\\;KQGHe;JU==SQs;y;m;Sa;NQj;>\\<=WUMw;@u;S[<KS];A[;m;Eo;d<g=r<u<PkALYU];<KYg;:YEo<d<];"],["tn<pu<FXf;D\\;Z;?Lt;\\;`;\\;Hf;h;PVp;Q?QDa=IORa;D];=a<Vo;<Sd;a<Ai<ISW];MQ;];La;n;>x;CESDu;G_<LAl;Qf;Ck;OKo;s;Ac;QQEk;>i;GGVO`;e<NMV>f;IHGLR`<[;f<?d;i;MKPEZ=C\\;Ob;g;^;Y;Kx;];V@`;d;Vh;;`;EN@R"],["jg;b_=N];Py;t<e<TDDG\\;XDPZ;MT[;AEPQZ;k<Z;OFe;LADa;Ng;Xc;p;U@i;[;QCq;^;BLTT\\<?v;Nx;XV[<>i;=MRTb;Z<n;Rt;>TMN_;f<UPHH=j;Fl;RRBd;p;t;PLDl;Cj;SM]<A[;E[=;?Aq>?;Dg==GEHw;Ys;J=u;O?_;U<"],["h]BfOJ\\<b;r;Dh;Rf;<\\;[;d<BROFDn;TJ@PS=[;b;>d;KXW<OH:];KKE`;Mm;KKQUE[;MGc;e<DG;]<@Wd<c<PCn;D@MKQHe;TF"],["xjApHI:KPDHK\\;BVe;`;<\\;Z;h<APj;x;x;b;DPb;`;?NPx;EZ;J^;r<`<Lt;^;f;^;Z<:l<Ct;Dj;;NSs;<_;Gu;w;i>];c;y;s<c;u<EAGq;ILYe;MGDl<W^<=p;GSG\\;K<Ii;En;_;s>Ym;c;g;M_;B`;a;SP:<Qs;YMDCUGLc;UUa;>KN:Wq;LI=a;MU=g;Mk;OSj;IEg;Gg<ICEu<Sg;H]<;MN[;X@[;i;>];IO:_;`;Hb;d;HIh;x;f;p<A`;Rt=F>Pf;DW^;];@Vb;l;TCHPR`<b;OLVPFHGFi;FH?`;Bh;=V"],["j_=tp=Ab;V@:RUTQd;[;XS:Gc;;]<ISX@b;C>W"],["\\Ubn<e<II?[;F_?KAZ;BH<j<C<Wa;k;?_;Ji;UAUWK@k;JE@m;b;EXM;UNA=URK\\;LP=FYN<@O\\;OTFHOd<QPId;>\\;HA\\;X^<f;Z;K;;Tf;`;d;;?TRb;[;^;e;?"],["lr<jAU@ICc;FING>@Po;Hg;Oo;Je;@>WEOYQDC=YH=JQUOCc;JMNJ?JL=d<>Z<@b;Ul;Il;DDF\\;>=VM<EL<\\;OR"],["nsBtd;A\\;HX:n;c;a;DEJu;"],["rq<^w>=Dd;r;Z;^<b;Td;L>T\\;>=b;V`;d<HXXM>];R_;H_;`;w;b;Gd;];V_;DU\\<EBo;D[<Ik;QWHMh;e;`;];P_<:AWHa;[;[<WM<k@j<:<sBv?QRZ;x;_;H@Z;K"],["na<f>I<K^;C@;Z;g;S==Ma;YSW];=MQQ>YXHHIP=p;Jl;:NJN;Eh;TNM@JP"],["ds@l>BNR?Z;h;u;r;S>M^;s;DGY=q<FYV@^<[;"],["`VjZ=F=G[;@Q@a?IS:m;e;];Hi;f;[;f;@\\;];:Sb;Cp;v;CRJTBb;OR=XKDSp;O<Cx<<Z=?T"],["th;[JX?l;\\;EPJBH^;GHOH;XI:YS>SEDU;@MSCKK=MI>CYh;ITJ"],["nu<sKa;DI^;>TOGc;DGIKJAA_<:ACy;A];:g;BMPK@:a;QIDMNE:US_<Z<?^;WFg;b;YI;>SNGT<PWZ;FX:BLNGR<TH;PFL?NNFLXPB:N`;>LTSP];=?JJHD`;"],["xv@lPi;e<c;e;Is;m;?;w;RIMOM>YG?]<LHFOZ;PBSPJXr;^;Cl<s;P:H^<;POTFn;V^;P:?s;BS`;x;LJ\\;v;Xr;M:=LVb;UQQe;Yc;g;e;If;a;];Bb;V`;;l;OAOh;"],["ty@rNED;UW_;\\;L"],["ps=xB=;HAn;N\\;^;];:UI"],["`\\>dDI@e;QDIIQDCSKE@u;d<K];IGg;OLSe;Q@Me;SFI^;Dd;>BMSEEIDIN<d;Z;`;:Rs;h;\\;HNf;VF;XLS<MJBx<E;;T"],["fp;c?<MH;XPBKXH`<OV>JJ>GEa;l;SDKFF\\;<LWL<d;JP;TJ=JHX=RW=?t;MDAJq;<UJg;Cc<ICWu;BADY?i;K"],["dbDre<;Z<Fj;>b>;p;>`=BHNu;>d;Nx;?^=;`=?^<@j==`=Id=<\\<Cp;:d;Rd;:r<Hh;=x;CR=b=Er<Sd>;t;Pi<?j<@<g;r?En=;b;Kp<=h;Yb>Kr;Ix;S`<_<v?i<^Aq;x=e;n<s;p=_<Z>q<b?_<b=c;b<q;Z<g<d=k;h<Y`;_=j>=<c<v<c=f>y<\\>WNE_;k;Vq;l;?IIV];f;Z;m;Z;e<\\;i;[;Vj;q;N];YN?LYNg;^;Xm<@m;G@Ro;:KZ<a>v;m<j;u<^;q<TWc;X?EZ;_;n;k<d;[=y<f>U;Z;e;D@^<g=v;k<t;m=a;l;a;Z<q;j;]<n<Od;C?Ns;@<j;_=He;Ng;;UTy;LU@u;E=:];O<>i;?YMFO?m;Ds;h;c;Pq;;m<b<c;X[<r<ULCIYD>IQAi;FS:c;h;WF[<t;WDa;ICQ@[;IYd;q<<JPEVa;f<u>b;w>l;_>Nc=<o;To<<c=J_;An;PU:a<FF;Z<V[<>]=@y;R]<Vs;Nu;<Y^;s<FGMh<LMd;i<b;_;d;[<h;s;\\;;l;q;Z;ORa;R;\\;Ub;e;f;m<Z;s<^;]<=?Bo<`;k<Lo;<p;Bj<F_<DOAg;Lg;<RXMD[;=e;@_;^;g<H>=k;Pe;HFNw<JFN]<Z;d;L\\<=d;Jg;^;AHV<a;DCIk;N_<Bw;Pm;;i;Pu<Xc<@T^;c;@FDg;<u;O=GONSLXHM@Z;Z;?FJPMNLP]<N\\<:i;F_;Jj;Kn<=d<ACGb;;h<?t;Sh=<\\;d<f>H\\<VF:\\<Rh;NQJe;Xi>Jc=Bk<H]=<]=>s;;s;B[=:o;F];C]<Ds<<e?Bo;Lr<>r<"],["hZDrv<>b<O>@s;"],["frCZs<@HML:m;DS"],["nrChq<Vk;FVSv<MW?o;"],["pyBvc@DDe;^;EMPe;Z;C"],["hlBdaA<@g;x<P<;NVCO`;g>t>BEe<`<g<l<A:n;u;C<q<b<JU=GPSv;g<r<c=IXr<s=j<_=`;a;"],["lpB^`AWh;[;\\;l;a<"],["dbDre<;Z<Fj;>b>;p;>`=BHNu;>d;Nx;?^=;`=?^<@j==`=Id=<\\<Cp;:d;Rd;:r<Hh;=x;CR=b=Er<Sd>;t;Pi<?j<@<g;r?En=;b;Kp<=h;Yb>Kr;Ix;S`<_<v?i<^Aq;x=e;n<s;p=_<Z>q<b?_<b=c;b<q;Z<g<d=k;h<Y`;_=j>=<c<v<c=f>y<\\>WNE_;k;Vq;l;?IIV];f;Z;m;Z;e<\\;i;[;Vj;q;N];YN?LYNg;^;Xm<@m;G@Ro;:KZ<a>v;m<j;u<^;q<TWc;X?EZ;_;n;k<d;[=y<f>U;Z;e;D@^<g=v;k<t;m=a;l;a;Z<q;j;]<n<Od;C?Ns;@<j;_=He;Ng;;UTy;LU@u;E=:];O<>i;?YMFO?m;Ds;h;c;Pq;;m<b<c;X[<r<ULCIYD>IQAi;FS:c;h;WF[<t;WDa;ICQ@[;IYd;q<<JPEVa;f<u>b;w>l;_>Nc=<o;To<<c=J_;An;PU:a<FF;Z<V[<>]=@y;R]<Vs;Nu;<Y^;s<FGMh<LMd;i<b;_;d;[<h;s;\\;;l;q;Z;ORa;R;\\;Ub;e;f;m<Z;s<^;]<=?Bo<`;k<Lo;<p;Bj<F_<DOAg;Lg;<RXMD[;=e;@_;^;g<H>=k;Pe;HFNw<JFN]<Z;d;L\\<=d;Jg;^;AHV<a;DCIk;N_<Bw;Pm;;i;Pu<Xc<@T^;c;@FDg;<u;O=GONSLXHM@Z;Z;?FJPMNLP]<N\\<:i;F_;Jj;Kn<=d<ACGb;;h<?t;Sh=<\\;d<f>H\\<VF:\\<Rh;NQJe;Xi>Jc=Bk<H]=<]=>s;;s;B[=:o;F];C]<Ds<<e?Bo;Lr<>r<"],["hZDrv<>b<O>@s;"],["frCZs<@HML:m;DS"],["nrChq<Vk;FVSv<MW?o;"],["pyBvc@DDe;^;EMPe;Z;C"],["hlBdaA<@g;x<P<;NVCO`;g>t>BEe<`<g<l<A:n;u;C<q<b<JU=GPSv;g<r<c=IXr<s=j<_=`;a;"],["lpB^`AWh;[;\\;l;a<"],["ls=vB];O_;=IO>MQUr<Yf;T?Nf;RKTh;PJHL^;OB[;];m;M"],["rr;\\w=m;\\;>l;Q>Gu;XWb;G"],["pn<ff>;`?[?>;`AHj;\\=j<y>Xo;<UCm=?g;YaE;e;WQ=g;Ly;<@c;A]<LGRg<Pu<\\;m;^;KXq;>s;m;e=Km;XU:Qc;s<;OSWKa;Z<If=>x>;Z;R<^;Nl;h;\\<v<Er;<Jy;DA^<CDVx<:Fl<?t<Xf;Dl;;b;PEb=="],["^l;\\NU\\;DFE`;@p;G`;o;j;;NFh;PJHh;h;b;Pp>IBNb;Fp;=\\;<x;G^;Bb;=RSJ?P`;v;Hx;Z;>v;PZ;\\<uD`@[>b=u=Ly;BOGHM;Ys;UEI_;G];_;:QcFiEe;c;[@s?@WLo<h<a;f;GXBHKd<:b;];j;En;QEEB_;r;?DIZ;;j<HLUQ_;=];Fm=OYL>x;Yh;KZ;<^;Sl;Gr<<TEp;=Z<@b;Pd<STHNEf;P"],["Zb<hB?QR];R@TT@T=j;LXH>>LOb;OF@HSBAUQEC];BO;_;BW"],["b]?\\=XEf;;TD\\;k;TD?a;^;UEMFs;T>NXFAT\\<TTF;\\;a<PYRFLSPCL@ONH@MXG<s;\\;];r;Ad;d;XJVC^<R^;YRU<:Hf;b;[;b;Bp;Nb;G\\;OASDQ`;JDONS:Kf;Px<o;d;a;JMP];<[<Xm==Z;[=Qc;o;BQw;c;[<D];U;I_;Dm;Em<P@P?Z;H\\;];CY^;WTa;C_<^;S:U"]]},nld:{q:.04,d:[["l_=f_=[DCk<Gs<a;q<i?Fy;n>a?Ro>j=wAFa=i;c<e<a;gAg<i=c=i;y<m;Sg<Z;]@^;y>k;w?m?[<oBg;g;g>^?y>Dc;QKa=q<_=c@r?g<=w<_<i;]<]=d;y<l<^;Z?o;Vi=G[>y;g>c;u@g=gCv<o@g=e?Ck=o<i=g>n<[=f<YZDKhAv;^GrCf==j=_;s;o<e=c;s>k<u=q=\\C];c;u;[;e=oCeEp;_=h<m@x<k?h<g;\\>u=jBoEl?iC\\>]Ex?_Yv;c?r<w?r=`;f<n;vBg>hImEh>]Dh>m>nKaCnCo<ZIQxDo;ZGKZ?p?r<`>n>b<bAn;K`B@^JKt<c=t@e=xEUZBWn;qG?s;j;Fp=i;p=Ln<f<x<d>v;ZA=l=b?WpC[<^?c@t?k?`=a;h;Et=h>n>i;j=o;d<gEr>u>Gi=x<w<c<u@i<g<Vg;h;c>n;w<l<:f=f?nBv;p;:f=f?ZC:j@i;l>m>rDFp=r<b;Eh;oBhA];b;i=G?d=j;t;^=Vl<t;b<p="],["lDdk;Q^=u;h=u@v>_Ab=k=Ek<q;c;o;u=q;_?Sk?l=[<Cq<q=i;]Av=a;lBMj@n<jB^;p@g=`?Z="],["^q=a\\>_A\\=c;k;b@q;"],["f\\=ow=_Dd;i=[;KUr<MrB="],["^r;oj=mCd@QW^@i?"],["b]<gq=s>Ra<_;pEg=bA[;d;H"],["nf;av<_?^@]=s;Qc;j;s>lAuA"],["q=^N`?h>d;\\=c@p;s@g?i>d;m;m<:q;n>a;"],["pe>eb>m>Dd;c<h>q;h<:"]]},nei:{q:.04,d:[["lDdk;bCl;];y>^@u=v@h>d@q?n>`AZ?Ch>]?j=^Dx?n?Z?l;lB]<n@^AhAh<v=l=m>vIy>bAr<j?hIZ<lFjFi=^>v;r=ZAt=^;xDmCv@y<xB_As=q?v@c@\\GWvBZBZGm>jBoH\\<oE_G[H[B[AOg;]Dm<k=r=_Ha<g;q?n>k<jAq?d=]Cb;sEy<r<wBw<u=Z<aBo@_@_Io;a>h;[<oD]Ly?[<kDi@iCuGl?oB_Bm>aB\\;k=u=iEhPsGjG]Aj@_<j;^At>\\>l?k=jJf@\\H]B"],["duBh]EkKcEkI`;i>m>c=`;q?[?k?:e?Z@ZBx>gAn<]Ec;e?f<eNFa>o;g>]@LoAr<]DK]Fp;aAn>iCv@mUlIkMEs@u@y<yMw=cB[AyFZ=[CO];i>k?_<_Bp=]BmF[<u?[>q=q?S`=aI\\>y>@_AkB_=gCwD];oEZ=wBnCu@];wDy@s=u;q=j=]>kFiFx<mFwAe@c;]?j=HtCoBq<e@^@cI:i@mFoP:e=^Ei@tCt>tMaA`=s?g>m>Fs=^GgDZ=sHk=a?cEq;w<k?x<uBrG@`?kOv=mCFcRgA[Bt<mIZ?kB\\>c<tKc;hML`BpFy<n@\\Ax;h>yGdBZB:dDb<wGo;wC^;iCt>eBbHj=ZJs;v?t=lGlLf<:gJiPu>w<eFy<q=k@@uPm@k>u@p;@_ClI_@Fc@[>w>_DmKKwCZFNhP^BdHe>b@n<tA\\>p@hCFdB_BlC^He;j=\\AlAm<^MrDnHi?n<pBy<rB_DdCl?ZAnCa;`In?`=o;fF[Gv>q<bJ]<xQeTfQ\\?\\@fEhIfFbH[;Z?rEb<lH^BfA\\Ff=Z<\\I^@lQe<dIw=r@wAZBKr>j@^BdGnEf?vCc=`HrAvF:`Bh<d<u=tHw=\\@bAZKQpBdCZ?p?dKq<ZGyAbMg>l=k?a=Ls>]@sAmCa<c=t<x?jBqBZ=kI`B[Mj?s<`@y>Ey@n=y<j?iBj;q=t@aCy;]E\\=s>l=[CjGgAgDa<j=`@pGj=h>bCx@r<v>a@hFr?vAn@`HjChD`?=pElG`DrA`?`Bl?AZAj@p@lBi;xGq?Z?mCk>i;d;k<fGg>t>gFd>oGvBs<l@ZDbH:b@w<p@\\Ap;\\;d=y;lG[A]<y>e>Ks?g>c<eDl<]@y=wAa<c;lA]Rt<oJbAs>r>cJZ<k?aC[E]<oEJi;hCm>vAo@n<Xg@u@a<m;[@oHsA_?t="],["vlIgh@?vBq?w>w?:c=tAm<D[Cy@o;c@^;[G`=cBZ?a?h>?j=hAhAf=t;p=m>d@"],["nfJgb?@ZAsHS?cDy>g?:w?"],["xoEik@wA>]@g>v=y?nAx<"],["pv@elAKuDl?eGa;^HxFTi;d<]Gl;"],["`eAqeAu@v;u;_>n>y;"]]}},places:{can:{halifax:[-225.95,-9.71],toronto:[-267.87,2.08],montreal:[-253.09,-7.75],vancouver:[-376.25,-31.88],calgary:[-354.37,-31.85],winnipeg:[-314.2,-22.21],quebec:[-251.04,-20.88],sudbury:[-273.16,-10.26],saskatoon:[-335.91,-34.3],leamington:[-271.82,6.03],label:[-318.86,-51.67]},usa:{newyork:[-252.02,12.63],houston:[-313.74,63.03],miami:[-263.29,74.44],chicago:[-290.26,15.24],sanfrancisco:[-388.25,19.31],boston:[-246.32,3.6],iowa:[-307.32,12.84],kansas:[-322.69,29.3],detroit:[-279.1,11.94],neworleans:[-298.35,59.87],texas:[-330.86,51.73],losangeles:[-380.16,35.91],label:[-322.37,25.03]},mex:{veracruz:[-318.89,107.83],cdmx:[-329.82,105.13],monterrey:[-331.51,81.16],queretaro:[-334.53,98.21],guadalajara:[-345.24,99.51],tijuana:[-379.22,47.57],sonora:[-364.17,59.64],chihuahua:[-349.58,67.28],puebla:[-324.08,111.18],yucatan:[-291.83,103.66],sinaloa:[-355.2,80.72],label:[-338.31,91.27]},later:{label:[-165.22,218.49]},home:{label:[77.98,-28.58],mill:[79.95,-29.56],rotterdam:[75.98,-27.62]},nld:{rotterdam:[10.87,2.67],maasvlakte:[1.98,2.14],amsterdam:[28.99,-20.95],westland:[7.25,-1.07],denhaag:[10.21,-5.89],bollen:[17.46,-16.1],alkmaar:[25.04,-34.48],flevo:[50.41,-27.98],friesland:[57,-60.67],groningen:[85,-66.17],twente:[88.3,-17.18],utrecht:[36.24,-5.36],eindhoven:[47.11,28.18],kinderdijk:[21.09,6.41],zeeland:[-5.6,25.54],veluwe:[60.29,-11.8]}},ranges:{rockies:[[-383.83,-81.72,6],[-378.03,-63.54,7],[-369.68,-47.16,8],[-362.23,-35.18,9],[-358.05,-21.76,8],[-352.4,-5.11,7],[-348.03,8.85,7],[-343.51,20.48,8.5],[-344.53,33.33,6]],coast:[[-381.91,-53.83,5],[-378.19,-39.76,6.5],[-375.12,-25.66,6],[-380.87,-10.36,5],[-382.59,18.35,7],[-382.11,26.52,6]],appal:[[-245.9,-3.54,2.6],[-255.15,9.7,2.2],[-263.96,24.98,2.8],[-274.35,38.65,3]],smocc:[[-358.18,60.77,4.5],[-354.03,73.35,5.5],[-348.9,87.5,5],[-345.8,94.93,4]],smori:[[-330.51,86.23,4],[-328.63,94.62,4.4],[-324.3,102.27,3.8]],andes:[[-223.37,150.09,4],[-233.63,167.11,5],[-240.97,186.16,6],[-240.3,208.57,6],[-228.24,225.54,6.5],[-210.56,237.07,7],[-196.13,250.79,7],[-192.08,270.78,7.5],[-194.89,293.36,8],[-195.48,311.65,8],[-195.7,333.87,6],[-195.42,357.88,5.5],[-193.88,377.54,5]],alps:[[77.4,1.34,3],[81.57,-3.87,4.4],[91.11,-7.19,4.2],[99.63,-6.84,3]],scand:[[87.61,-59.7,3],[95.16,-68.53,3.2],[105.81,-82.87,3.4],[112.63,-90.13,3]],atlas:[[20.17,49.15,3.6],[36.65,42.68,3.2],[57.72,38.01,2.6],[74.52,37.12,2.4]],ethio:[[185.53,125.97,3.4],[192.73,137.58,4],[191.19,150.04,3.4]],drak:[[145.26,301.25,2.8],[154.14,293.68,3.6]],cauc:[[176.34,1.39,3.4],[188.88,2.8,4.4],[198.65,4.5,3.4]]},boxNA:[-547,-176,-134,169],boxSA:[-269,111,-48,415],boxOW:[-42,-240,330,360],boxNL:[-48,-97,122,73],rangeNA:14,rangeNL:8};var sd=({q:i,d:e})=>e.map(t=>t.map(n=>{let s=[],r=0,a=0,o=0,l=()=>{let c=0,h=1,d;do d=n.charCodeAt(r++)-58,c+=d%32*h,h*=32;while(d>=32);return c%2?-(c+1)/2:c/2};for(;r<n.length;)a+=l(),o+=l(),s.push([+(a*i).toFixed(3),+(o*i).toFixed(3)]);return s}));var ft=1.1,Vr=(i,e,t)=>{let n=!1;for(let s of i)for(let r of s)for(let a=0,o=r.length-1;a<r.length;o=a++)r[a][1]>t!=r[o][1]>t&&e<(r[o][0]-r[a][0])*(t-r[a][1])/(r[o][1]-r[a][1])+r[a][0]&&(n=!n);return n};function P_(i,e){let t=i.map(s=>{let r=new kt(s[0].map(([a,o])=>new oe(a,-o)));return r.holes=s.slice(1).map(a=>new Xi(a.map(([o,l])=>new oe(o,-l)))),r}),n=new tn(t,{depth:e+.8,bevelEnabled:!0,bevelThickness:.3,bevelSize:.28,bevelOffset:-.28,bevelSegments:1});return n.rotateX(-Math.PI/2),n.translate(0,-1.1,0),n}var Tn=[],xt=Vs(5),zc={agri(i,e){for(let t=0;t<4;t++){let n=(t-1.5)*1.15;i.box(4.6,.9,1.1,"#8fcfc6",0,0,n).gable(4.6,.55,1.12,"#b5e0d6",0,.9,n);for(let s=0;s<6;s++)i.box(.05,.95,1.16,U.white,-2.3+s*.92,0,n);e.box(4.3,.1,.8,"#fff",0,.93,n)}for(let t=0;t<5;t++)i.box(4.8,.14,.5,t%2?"#3f8f5b":"#8cc06a",0,0,3.2+t*.62)},energy(i,e,t){for(let[n,s,r]of[[-1.6,-1,1],[.8,.6,1.2],[2.6,-1.8,.9]])i.at(n,0,s,0,r,()=>rd(i,5.2,2.3,-.6));for(let n=0;n<3;n++)for(let s=0;s<4;s++)i.at(-2.6+s*1.2,.35,2.4+n*.95,0,1,()=>i.add(new ln(1.05,.06,.7),"#1f4e79",0,0,0,.5).box(.06,.4,.06,U.steel,0,-.35,0))},industry(i,e){for(let t=0;t<4;t++){let n=(t-1.5)*1.2;i.box(1.18,1.5,3,U.cream,n,0,0);let s=new kt([[-.59,0],[.59,0],[-.59,.85]].map(a=>new oe(...a))),r=new tn(s,{depth:3,bevelEnabled:!1});r.translate(0,0,-1.5),i.add(r,U.red,n,1.5,0),e.box(.8,.3,.04,"#fff",n,.8,1.51)}for(let t of[-.8,.3])i.cyl(.3,.22,4.2,U.brick,3.1,0,t).cyl(.235,.23,.4,U.white,3.1,3.4,t);i.box(1.6,.9,1.4,U.steel,3,0,1.6)},trade(i,e){zs(i,0,0),zs(i,0,2.6),Wc(i,2.6,-.6,4,5),e.box(.2,.2,.2,"#fff",-2.6,4.1,0).box(.2,.2,.2,"#fff",-2.6,4.1,2.6)},water(i,e){for(let[t,n,s]of[[-1.7,-.6,1.25],[1.1,-1,1.25],[-.4,1.7,1.05]])i.cyl(s,s,.6,U.white,t,0,n,22).cyl(s*.86,s*.86,.06,"#2aa7b8",t,.58,n,22).box(s*1.8,.1,.12,U.ink,t,.66,n,.6).cyl(.12,.12,.3,U.red,t,.6,n,8);i.cyl(.16,.16,2.8,U.white,2.7,0,1.2,10).cyl(.35,1.05,.9,"#3aa0c0",2.7,2.6,1.2).cyl(1.05,1.05,.5,U.white,2.7,3.5,1.2).cone(1.1,.5,U.red,2.7,4,1.2,14)},health(i,e){i.box(3.4,2.4,1.6,U.white,0,0,-.6).box(1.5,3.4,1.5,U.white,-1.4,0,1).box(1.52,.5,1.52,U.teal,-1.4,3,1).box(3,1,1.7,U.glass,.9,0,1);for(let t=0;t<3;t++)i.box(3.44,.28,1.64,"#5fb3b3",0,.45+t*.7,-.6),e.box(3.1,.16,.03,"#fff",0,.5+t*.7,.23);i.box(.9,.3,.06,U.teal,-1.4,2.1,1.77).box(.3,.9,.06,U.teal,-1.4,1.8,1.77)},tech(i,e){i.box(3.8,.45,3.8,U.ink,0,0,0).box(2.5,.3,2.5,U.teal,0,.45,0).box(1.3,.35,1.3,U.sun,0,.75,0);for(let t=0;t<7;t++){let n=(t-3)*.52;for(let s of[1,-1])i.box(.8,.12,.2,U.sun,s*2.2,.1,n).box(.2,.12,.8,U.sun,n,.1,s*2.2)}e.box(1,.05,1,"#fff",0,1.1,0),i.cyl(.1,.04,4,U.white,2.9,0,-2.6,8).box(.7,.08,.7,U.red,2.9,2.6,-2.6).cyl(.1,.5,.3,U.cream,2.9,3,-2.6),e.box(.16,.16,.16,"#fff",2.9,4,-2.6)}};function rd(i,e,t,n){i.cyl(.13,.07,e,U.white,0,0,0,10).box(.5,.22,.22,U.white,0,e-.08,0,n);let s=new R(Math.cos(n)*-.32,e+.03,Math.sin(n)*.32).applyMatrix4(i.m),r=new R().setFromMatrixScale(i.m).x;Tn.push([s.x,s.y,s.z,n+Math.PI,t*r,1+xt()*.5,0])}function rl(i,e=U.brick){i.facet(new bn(.42,.75,2,8),e,0,1,0).cyl(1,1,.1,U.cream,0,.75,0,16).facet(new hi(.47,8,4,0,7,0,1.6),U.ink,0,2,0).box(.3,.5,.05,U.white,0,.1,.7);let t=new R(-.55,2.12,0).applyMatrix4(i.m),n=new R().setFromMatrixScale(i.m).x;Tn.push([t.x,t.y,t.z,Math.PI,1.65*n,.55,1])}function zs(i,e,t){for(let n of[-1,1])for(let s of[-.6,.6])i.box(.16,2.6,.16,U.red,e+n*.8,0,t+s);i.box(1.8,.2,1.4,U.red,e,2.5,t).box(5.6,.2,.22,U.red,e-.7,3.3,t-.25).box(5.6,.2,.22,U.red,e-.7,3.3,t+.25).box(.14,1.7,.14,U.red,e+.4,2.6,t),i.beam(e+.4,4.3,t,e-3.3,3.4,t,.06,U.ink).beam(e+.4,4.3,t,e+2,3.4,t,.06,U.ink).box(.5,.4,.5,U.white,e-1.5,2.95,t).box(.03,1.1,.03,U.ink,e-2.4,2.2,t).box(.42,.3,.9,U.sun,e-2.4,1.9,t)}function Wc(i,e,t,n,s){let r=[U.red,U.sun,U.teal,U.cream,U.deep,U.pink];for(let a=0;a<n;a++)for(let o=0;o<s;o++)for(let l=0;l<1+xt()*3;l++)i.box(.95,.36,.4,r[Math.floor(xt()*6)],e+a*1.02-1,l*.37,t+o*.46)}function dn(i,e,t,n,s,r=.1){for(let a=0;a<e;a++){let o=xt()*7,l=Math.sqrt(xt())*t,c=n*(.25+.75*xt())*(1-l/t*.65),h=.5+xt()*.55,d=Math.cos(o)*l,u=Math.sin(o)*l,f=s[Math.floor(xt()*s.length)];i.box(h,c,h*(.8+xt()*.4),f,d,0,u),xt()<.4&&i.box(h*.6,c*.18,h*.6,f,d,c,u)}}function al(i,e,t,n,s,r,a,o=ft){let c=[],h=(p,g,v)=>Array.from({length:7},(E,A)=>{let w=(A+xt()*.5)/7*6.283,T=p*(1-v+xt()*2*v);return[Math.cos(w)*T,g*(1-v*.4+xt()*v*.8),Math.sin(w)*T]}),d=h(s,0,.12),u=h(s*.42,n*.58,.16),f=[s*(xt()-.5)*.15,n,s*(xt()-.5)*.15],m=[],S=[];for(let p=0;p<7;p++){let g=(p+1)%7;m.push(...d[p],...u[p],...d[g],...d[g],...u[p],...u[g]),(a?S:m).push(...u[p],...f,...u[g])}for(let[p,g]of[[m,r],[S,a]])if(p.length){let v=new At;v.setAttribute("position",new it(p,3)),v.computeVertexNormals(),i.add(v,g,e,o,t)}}function pi(i,e,t,n,s,r,a=()=>!0){for(let o=0;o+1<e.length;o++){let[l,c]=[e[o],e[o+1]],h=Math.hypot(c[0]-l[0],c[1]-l[1]),d=Math.max(1,Math.round(h/t));for(let u=0;u<d;u++)for(let f=0;f<2;f++){let m=(u+xt()*.8)/d,S=(l[2]+(c[2]-l[2])*m)*(f?.45+xt()*.3:.7+xt()*.4),p=f?(xt()<.5?-1:1)*(2.5+xt()*2.5):(xt()-.5)*2,g=l[0]+(c[0]-l[0])*m+p,v=l[1]+(c[1]-l[1])*m+(xt()-.5)*2;(!n||Vr(n,g,v))&&a(g,v)&&al(i,g,v,S,S*.72+.8,s,S>4.2?r:null)}}}function ad(i,e){let t={group:new Bt,countries:{},pins:[],spin:Tn},n=Object.fromEntries(Object.entries(An.land).map(([z,re])=>[z,sd(re)])),s=An.places,r=(z,re,K,pe,Fe,Z,me,ce,ye)=>{let fe=new Bt,We=[],Le=Gt({land:{tex:ce.tex,box:ce.box,sand:Z,vary:Fe,snow:me,bio:ye}});We.push(Le);let je=new pt().add(P_(re,K),pe).mesh(Le);fe.add(je),t.group.add(fe);let tt={g:fe,mats:We,add(st,F){let Ue=Gt(F);We.push(Ue);let et=st.mesh(Ue);return fe.add(et),et},light(st){fe.add(new Mt(st.geo(),$i("#ffcf78",.8)))}};return t.countries[z]=tt,tt},a=r("nld",n.nld,ft,"#86a884","#a5b98a","#ead9b4",-1,i.nl);r("nei",n.nei,.7,"#a3b3a0","#b0bca8","#ddd2b4",-1,i.nl);let o=new pt,l=new pt,c=new pt,h=[U.red,U.sun,U.pink,"#efe6d3","#a65368","#c9794e"];for(let[z,re,K,pe]of[["bollen",1.25,9,9],["flevo",1.5,11,10],["alkmaar",1.1,7,7]])o.at(s.nld[z][0],ft,s.nld[z][1],.35,1,()=>{for(let Fe=0;Fe<pe;Fe++)Vr(n.nld,s.nld[z][0]+(Fe-pe/2)*re*.9,s.nld[z][1])&&o.box(re*.82,.22,K,h[Fe%6],(Fe-pe/2)*re,0,0)});o.at(s.nld.maasvlakte[0]+2,ft,s.nld.maasvlakte[1]+1,0,.8,()=>{zs(o,0,0),zs(o,0,2.4),zs(o,0,-2.4),Wc(o,3,-2,5,9)}),o.at(s.nld.westland[0]+2,ft,s.nld.westland[1]-3,.4,.62,()=>{zc.agri(o,l),o.at(5.4,0,0,0,1,()=>zc.agri(o,l))});for(let[z,re,K]of[[0,0,.85],[2.2,1.6,.75]])o.at(s.nld.kinderdijk[0]-3+z,ft,s.nld.kinderdijk[1]+re,0,K,()=>rl(o,K>1.1?U.brick:"#5b7f4e"));o.at(s.nld.bollen[0]-1,ft,s.nld.bollen[1]-7.4,0,.9,()=>rl(o,"#e9dfca")),o.at(s.nld.friesland[0]-6,ft,s.nld.friesland[1]+6,0,1.4,()=>rl(o,U.brick));for(let z=0;z<9;z++){let re=-11+z%3*5.4+Math.floor(z/3)*1.6,K=-17-Math.floor(z/3)*7;o.at(re,.1,K,0,1.25,()=>{o.cyl(.3,.3,.9,U.sun,0,-.5,0,10),rd(o,5.4,2.5,-.35)})}let[d,u]=s.nld.rotterdam;o.at(d+1.2,ft,u+1.6,-.25,1.15,()=>{o.box(8,.18,.7,U.white,0,.7,0).beam(-1.3,0,0,-.6,3,0,.34,U.white).beam(-.6,3,0,-1.5,5.2,0,.3,U.white);for(let z=0;z<7;z++)o.beam(-1.45,5-z*.13,0,.6+z*.52,.8,0,.035,U.white);o.beam(-1.5,5.1,0,-3.6,.8,0,.06,U.white),o.box(9,.05,2.4,"#2a8aa0",0,.02,0)}),c.at(d+2.4,ft,u-2.4,0,1,()=>dn(c,15,2.6,4.6,[U.white,U.steel,U.cream,"#c9d8d6"])),c.at(d+6.5,ft,u+.6,0,1,()=>dn(c,9,1.8,3.6,[U.white,U.steel,U.red]));let f=[U.brick,"#7d3b2c",U.ink,"#c98a4b",U.cream,"#46614f"];for(let z=0;z<3;z++)for(let re=0;re<9;re++){let K=1.1+xt()*.8,pe=f[Math.floor(xt()*6)],Fe=s.nld.amsterdam[0]-1+re*.62,Z=s.nld.amsterdam[1]-2+z*1.9;c.box(.6,K,1,pe,Fe,ft,Z),o.gable(1,.55,.6,"#8b3a2a",Fe,ft+K,Z,Math.PI/2).box(.44,.5,.05,U.white,Fe,ft+K-.35,Z+.5)}for(let z=0;z<2;z++)o.box(7,.06,.6,"#2a8aa0",s.nld.amsterdam[0]+1.4,ft,s.nld.amsterdam[1]-1.05+z*1.9);c.at(s.nld.utrecht[0],ft,s.nld.utrecht[1],0,1,()=>dn(c,12,2.4,2.4,f)),c.at(s.nld.eindhoven[0],ft,s.nld.eindhoven[1],0,1,()=>dn(c,14,2.8,3,[U.white,U.steel,U.teal])),c.at(s.nld.denhaag[0]+2,ft,s.nld.denhaag[1]-2,0,1,()=>dn(c,10,1.8,3.4,[U.white,U.brick,U.steel])),a.add(o),a.add(c,{city:!0});let m=[],S=(z,re,K,pe,Fe,Z=ft)=>{let me=0,ce=0;for(;me<re&&ce++<re*12;){let ye=K[0]+xt()*(K[2]-K[0]),fe=K[1]+xt()*(K[3]-K[1]);Vr(z,ye,fe)&&(!Fe||Fe(ye,fe))&&(m.push([ye,Z,fe,pe*(.42+xt()*.4),z===n.can?1:z===n.usa?2:z===n.sam?3:0]),me++)}},[p,g]=s.nld.veluwe;S(n.nld,e?160:380,[p-10,g-9,p+12,g+11],.8),S(n.nld,e?90:260,[30,0,80,50],.7),a.light(l);for(let z of Tn)z.parent=a.g;let v=r("can",n.can,ft,"#b23f38","#c65b4b","#efd9c4",1,i.na),E=r("usa",n.usa,ft,"#4166ab","#5b80bf","#e6e2d2",.8,i.na),A=r("mex",n.mex,ft,"#2f7f55","#53986a","#ece0b4",0,i.na);r("cam",n.cam,.6,"#aab3a6","#b9bfae","#ded6bd",0,i.na),r("grl",n.grl,.7,"#cfd6d3","#e3e7e4","#eceee8",1,i.na);let w=r("old",n.old,.8,"#b3b195","#c6bd9b","#e2d9bd",0,i.ow,1),T=r("hol",n.hol,1.15,"#e07b2c","#ea9145","#f6dcb0",0,i.ow);{let z=Tn.length,re=s.home,K=new pt;K.at(re.mill[0],.95,re.mill[1],0,1.1,()=>rl(K)),K.at(re.rotterdam[0],.95,re.rotterdam[1],0,.42,()=>{zs(K,0,0),Wc(K,2.4,-.6,3,3)}),T.add(K);for(let pe=z;pe<Tn.length;pe++)Tn[pe].parent=T.g}let _=r("sam",n.sam,.8,"#9db096","#b7bd9f","#e2d9bd",0,i.sa),M={can:{agri:[-334,-30],energy:[-249,-27],industry:[-279,-17],trade:[-226.6,-9.8],water:[-311,-24],health:[-256,-8.5],tech:[-352,-37]},usa:{agri:[-309,10],energy:[-333,49],industry:[-286,20],trade:[-315,62.5],water:[-294,57],health:[-249,5],tech:[-383,23]},mex:{agri:[-341.5,86.5],energy:[-364,58],industry:[-332.5,95],trade:[-321,105.6],water:[-292,104],health:[-346,65],tech:[-343,97.5]}},P={can:1.05,usa:1.05,mex:.86},C=[];for(let z of["can","usa","mex"]){let re=t.countries[z];re.marks={};for(let K in M[z]){let[pe,Fe]=M[z][K],Z=new Bt;C.push([pe,Fe,4.6]);let me=new pt,ce=new pt,ye=Tn.length;zc[K](me,ce),Z.position.set(pe,ft,Fe),Z.scale.setScalar(P[z]),Z.rotation.y=K==="trade"?{can:Math.PI,usa:-Math.PI/2,mex:Math.PI}[z]:.3;let fe=Gt();re.mats.push(fe);let We=me.mesh(fe);Z.add(We),ce.parts.length&&Z.add(new Mt(ce.geo(),$i("#ffcf78",.8))),re.g.add(Z),re.marks[K]={g:Z,mt:fe,base:P[z],pop:0,spin:[ye,Tn.length]};for(let Le=ye;Le<Tn.length;Le++)Tn[Le].parent=Z;t.pins.push({c:z,s:K,pos:new R(pe,ft+5.2*P[z],Fe)})}}let L=(z,re)=>!C.some(K=>Math.hypot(K[0]-z,K[1]-re)<K[2]),G=An.ranges,N=[...n.can,...n.usa];o=new pt,pi(o,G.rockies,3.6,n.can,"#7c4b4d","#f8faf9",L),pi(o,G.coast,3.4,n.can,"#6d4347","#f8faf9"),v.add(o),o=new pt,pi(o,G.rockies,3.6,n.usa,"#51688f","#f8f6f0",L),pi(o,G.coast,3.4,n.usa,"#495f86","#f8f6f0",L),pi(o,G.appal,2.6,n.usa,"#5f7fae"),E.add(o),o=new pt,pi(o,G.smocc,4.2,n.mex,"#2c5f48",null,L),pi(o,G.smori,4,n.mex,"#336b50",null,L),al(o,-328,111,5,3,"#3d5a4d","#f5eee2"),al(o,-331.4,109.6,4,2.6,"#46655a","#f5eee2");{let z=new pt;pi(z,G.andes,4.4,n.sam,"#8b9088","#f1efe6"),_.add(z)}{let z=new pt;for(let[re,K]of[["alps","#8d9189"],["scand","#8a938f"],["atlas","#a8946f"],["ethio","#a08e6c"],["drak","#97906f"],["cauc","#929182"]])pi(z,G[re],4.2,null,K,"#f1efe6");w.add(z)}for(let z=0;z<90;z++){let re=-352+z%10*.85,K=88+Math.floor(z/10)*.8;Vr(n.mex,re,K)&&L(re,K)&&o.facet(new ci(.3,.7,5),"#2f9d94",re,ft+.3,K).facet(new ci(.38,.4,5),"#1f8a8c",re,ft+.16,K,0,.6)}A.add(o),o=new pt,o.at(-327.6,ft,103.6,0,.8,()=>dn(o,26,3,5,[U.cream,U.pink,U.white,"#f3b562",U.teal])),o.at(-333,ft,79,0,.8,()=>dn(o,14,2.2,4,[U.cream,U.white,U.sun])),A.add(o,{city:!0}),o=new pt;let H=["#7f9fd0","#35568f","#a9bfe0","#e3d3a0","#5c80b8"];for(let z=0;z<8;z++)for(let re=0;re<6;re++){let K=-337+z*3.1,pe=20+re*3.1;xt()<.82&&L(K,pe)&&o.cyl(1.36,1.36,.12,H[Math.floor(xt()*5)],K,ft-.02,pe,24)}for(let z=0;z<9;z++)for(let re=0;re<4;re++){let K=-318+z*3.2,pe=3+re*2.9-6;L(K,pe)&&Vr(n.usa,K,pe)&&o.box(2.9,.1,2.6,H[Math.floor(xt()*5)],K,ft,pe)}E.add(o),o=new pt,o.at(-252.6,ft,12.4,0,1,()=>{dn(o,40,3.4,9,[U.ink,U.steel,U.cream,U.white,"#3b5f78",U.brick]),o.box(1.1,8,1.1,U.cream,.4,0,.6).box(.75,1.6,.75,U.cream,.4,8,.6).box(.14,1.8,.14,U.steel,.4,9.6,.6)}),o.at(-291,ft,13.4,0,1,()=>dn(o,14,2,6,[U.ink,U.steel,U.white])),o.at(-380,ft,36,0,1,()=>dn(o,16,2.6,4,[U.white,U.cream,U.pink])),o.at(-264.6,ft,73,0,1,()=>dn(o,9,1.5,3.4,[U.white,U.pink,U.glass])),o.at(-306,ft,58,0,1,()=>dn(o,12,2,4.6,[U.steel,U.white,U.ink])),E.add(o,{city:!0}),o=new pt,o.at(-268,ft,.6,0,1,()=>{dn(o,20,2.3,4.6,[U.white,U.steel,U.glass,U.ink]),o.cyl(.26,.1,7,U.white,.3,0,1.4,10).cyl(.3,.6,.4,U.red,.3,5,1.4).cyl(.6,.3,.35,U.white,.3,5.4,1.4)}),o.at(-376,ft,-30.5,0,1,()=>dn(o,12,1.7,4,[U.glass,U.white,U.steel])),v.add(o,{city:!0});let V=[[-287,-4.5,7,2,.12],[-283.6,9.5,1.7,5.6,-.05],[-275,2.2,2.8,3.8,.5],[-268.6,10.6,4.4,1.2,-.42],[-262,4.6,3.4,1.1,-.12],[-314,-31,1.7,5,.25],[-343,-73,5,1.7,-.4],[-352,-88,3.6,2.6,.2]];o=new pt;for(let[z,re,K,pe,Fe]of V){let Z=new kt,me=26;for(let ye=0;ye<me;ye++){let fe=ye/me*6.283,We=1+Math.sin(fe*3+z)*.12+Math.sin(fe*5+re)*.07,Le=Math.cos(fe)*K*We,je=Math.sin(fe)*pe*We;ye?Z.lineTo(Le,je):Z.moveTo(Le,je)}let ce=new yr(Z);ce.rotateX(-Math.PI/2),o.add(ce,"#3b7a96",z,ft+.05,re,0,Fe),C.push([z,re,Math.max(K,pe)+.6])}{let z=o.mesh(Gt({polygonOffset:!0,polygonOffsetFactor:-1}),!1);t.group.add(z)}let W=(z,re,K,pe)=>z.some(Fe=>Math.hypot(Fe[0]-re,Fe[1]-K)<pe),X=[...G.rockies,...G.coast];S(n.can,e?1100:2600,[-400,-62,-205,4],1,(z,re)=>L(z,re)&&!W(X,z,re,5)),S(n.usa,e?120:300,[-396,-14,-372,18],1,(z,re)=>L(z,re)&&!W(G.coast,z,re,3)),S(n.usa,e?150:380,[-288,10,-240,52],.8,(z,re)=>L(z,re)&&Math.hypot(z+252,re-12)>5);{let[z,re]=s.later.label;S(n.sam,e?420:1e3,[z-50,re-46,z+42,re+24],1.15,(K,pe)=>!W(G.andes,K,pe,9)&&((K-z+4)/44)**2+((pe-re+12)/30)**2<.7+xt()*.5,.8)}let O=new pt().cone(.62,1.5,"#fff",0,.25,0,6).cone(.46,1.1,"#fff",0,1,0,6,.5).box(.14,.3,.14,"#7a5a3c").geo(),q=new ct,ie=[["#2a5550","#36655a","#244a4a","#4a7567"],["#7c2a2c","#92352f","#64262b","#a8503f"],["#28456f","#35588a","#223b60","#456a9a"]];for(let z of[0,1,2,3]){let re=m.filter(Fe=>Fe[4]===z),K=Gt(),pe=new Ln(O,K,re.length);z%3&&[v,E][z-1].mats.push(K),re.forEach(([Fe,Z,me,ce],ye)=>{pe.setMatrixAt(ye,q.makeScale(ce,ce*(1+xt()*.4),ce).setPosition(Fe,Z,me)),pe.setColorAt(ye,new qe(ie[z%3][ye%4]))}),pe.castShadow=!0,pe.receiveShadow=!0,pe.frustumCulled=!1,[a,v,E,_][z].g.add(pe)}let be=z=>{let re=new pt;if(z)for(let K=0;K<4;K++){let pe=K*Math.PI/2+.4;re.add(new ln(.03,1,.05).translate(0,.5,0),U.ink,0,0,0,pe).add(new ln(.03,.74,.22).translate(.02,.6,.1),U.cream,0,0,0,pe)}else{for(let K=0;K<3;K++){let pe=new kt([[-.03,0],[.05,0],[.075,.2],[.015,1],[-.015,1]].map(Z=>new oe(...Z))),Fe=new tn(pe,{depth:.03,bevelEnabled:!1});Fe.rotateY(Math.PI/2),re.add(Fe,U.white,0,0,0,K*2.0944)}re.add(new hi(.075,10,8),U.red)}return re.geo()},Ae=Gt({side:zt});t.rotors=[0,1].map(z=>{let re=Tn.filter(pe=>pe[6]===z),K=new Ln(be(z),Ae,re.length);return K.castShadow=!0,K.frustumCulled=!1,K.userData.l=re,t.group.add(K),K});let Be=new Ut,Y=new Ut,ve=new R(1,0,0),De=new R(0,1,0),ke=new R,Me=new R;return t.tick=z=>{for(let re of t.rotors)re.userData.l.forEach((K,pe)=>{Be.setFromAxisAngle(De,-K[3]*0+K[3]).multiply(Y.setFromAxisAngle(ve,z*K[5]+pe*1.7)),q.compose(ke.set(K[0],K[1],K[2]),Be,Me.setScalar(K[4])),K.parent&&(K.parent.updateMatrixWorld(),q.premultiply(K.parent.matrixWorld)),re.setMatrixAt(pe,q)}),re.instanceMatrix.needsUpdate=!0},t}function od(){let i=new pt,e=Vs(77),t=[[-122,-13,7],[-158,22,6],[-164,-14,8.5],[-172,34,7],[-178,-30,9],[-106,-28,5],[-136,44,6]];for(let[s,r,a]of t){let o=new Is(1,1),l=o.attributes.position,c={};for(let h=0;h<l.count;h++){let d=[0,1,2].map(m=>l.array[h*3+m].toFixed(2)).join(),u=c[d]??(c[d]=.72+e()*.55),f=l.getY(h)*u;l.setXYZ(h,l.getX(h)*u*a*.75,(f>0?Math.pow(f,.8):f*.4)*a,l.getZ(h)*u*a*.6)}o.computeVertexNormals(),i.add(o,"#e9f5f3",s,-.4,r,0,e()*6),i.facet(new Is(a*.16,0),"#d6ecec",s+a*.9,.1,r+a*.4)}return{mesh:i.mesh(Gt()),tops:[[-128,9,8],[-136,15,2],[-126,11.5,-13],null,[-125,2.5,11],[-150,21,-16]].map(s=>s&&new R(...s))}}function ld(){let i=new Bt,e=new pt;for(let[a,o,l,c]of[[0,0,2.6,4.4],[3,1.4,1.5,2.6],[-3,.8,1.8,2.8],[.8,3,1.1,2.4]])al(e,a,o,l,c,"#47616b",null,-.4);e.cyl(1.05,.85,2,U.white,0,1.4,0,18).cyl(.86,.76,1.7,U.red,0,3.4,0,18).cyl(.77,.67,1.7,U.white,0,5.1,0,18).cyl(.67,.58,1.6,U.red,0,6.8,0,18).cyl(.95,.95,.14,U.ink,0,8.4,0,18).cyl(.9,.9,.06,U.ink,0,8.9,0,18).cyl(.36,.36,.95,"#ffe9a8",0,8.5,0,12).cone(.75,.75,U.red,0,9.4,0,14).box(1.6,1.1,1.3,U.white,1.8,1.4,.6).gable(1.7,.6,1.5,U.red,1.8,2.5,.6),i.add(e.mesh(Gt())),i.add(new Mt(new pt().cyl(.4,.4,.8,"#fff",0,8.55,0).geo(),$i("#ffe9a0",1)));let t={value:0},n=new ci(9,90,40,1,!0);n.translate(0,-45,0),n.rotateZ(Math.PI/2);let s=new Ot({uniforms:{...Et,uB:t},transparent:!0,depthWrite:!1,blending:Cr,side:zt,vertexShader:"varying float vL;varying vec3 vN,vV;void main(){vL=abs(position.x)/90.;vec4 w=modelMatrix*vec4(position,1.);vN=mat3(modelMatrix)*normal;vV=w.xyz-cameraPosition;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying float vL;varying vec3 vN,vV;uniform float uB;${fi}void main(){float g=grain();float a=pow(abs(dot(normalize(vN),normalize(vV))),1.4);float b=pow(1.-vL,1.6)*a*uB;gl_FragColor=vec4(vec3(1.,.8,.42)*max(0.,b*(1.+g*.6)),1.);}`}),r=new Bt;for(let a of[Math.PI]){let o=new Mt(n,s);o.rotation.y=a,r.add(o)}return r.position.y=8.95,r.rotation.z=-.05,i.add(r),i.userData={beams:r,uB:t},i}function cd(i){let e=new Bt;e.userData.r=[];for(let{pts:s,main:r}of i){let a=new Wi(s.map(p=>new R(p[0],.55,p[1]))),o=160,l=a.getLength(),c=[],h=[],d=[],u=[];for(let p=0;p<=o;p++){let g=a.getPointAt(p/o),v=a.getTangentAt(p/o);c.push(g.x,g.y,g.z,g.x,g.y,g.z),u.push(-v.z,v.x,v.z,-v.x),h.push(p/o*l,0,p/o*l,1),p<o&&d.push(p*2,p*2+1,p*2+2,p*2+1,p*2+3,p*2+2)}let f=new At;f.setAttribute("position",new it(c,3)),f.setAttribute("uv",new it(h,2)),f.setAttribute("side",new it(u,2)),f.setIndex(d);let m={uW:{value:.85},uDraw:{value:0},uOn:{value:1},uFlow:{value:1},uFade:{value:1}},S=new Mt(f,new Ot({uniforms:{...Et,...m,uLen:{value:l}},transparent:!0,side:zt,depthWrite:!1,vertexShader:"varying vec2 vU;attribute vec2 side;uniform float uW;void main(){vU=uv;vec3 p=position;p.xz+=side*uW;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 vU;uniform float uFade,uTime,uDraw,uOn,uW,uFlow,uLen;void main(){float d=fract((vU.x-uTime*3.*uFlow)/(4.*max(1.,uW/1.1)));float a=smoothstep(.0,.04,d)*smoothstep(.62,.58,d);float e=smoothstep(.0,.12,vU.y)*smoothstep(1.,.88,vU.y);a*=step(vU.x,uDraw*uLen)*e;vec3 c=mix(vec3(.96,.93,.87),vec3(.88,.38,.24),uOn);gl_FragColor=vec4(c,a*mix(.75,1.,uOn)*uFade);}"}));S.renderOrder=3,S.frustumCulled=!1,e.add(S),e.userData.r.push({...m,main:r,curve:a,end:s[s.length-1]})}let t=i[0].pts,n={};return["can","usa","mex"].forEach((s,r)=>{n[s]=new Wi([...t,...i[r+1].pts.slice(1)].map(a=>new R(a[0],0,a[1])))}),e.userData.full=n,e}function hd(){let i=new Bt,e=Vs(21),t=Gt();for(let[n,s,r,a]of[[-246,22,66,5],[-392,24,74,7],[-408,22,4,6],[-286,26,-112,8],[-352,22,134,6],[-276,22,128,6],[-22,17,-52,5],[30,22,40,5],[66,24,-40,6]]){let o=new pt;for(let c=0;c<6;c++){let h=a*(.45+e()*.4)*(1-Math.abs(c-2.5)*.14);o.add(new hi(h,18,10,0,Math.PI*2,0,Math.PI/2).scale(1.15,.62,.9),"#fffaf0",(c-2.5)*a*.52,0,(e()-.5)*a*.5)}o.add(new bn(a*.2,a*.2,.01,8),"#fffaf0");let l=o.mesh(t);l.receiveShadow=!1,l.position.set(n,s,r),l.userData.x=n,i.add(l)}return i}var D_=i=>i.cyl(6.6,6.6,.9,U.ink,0,-.3,0,40).cyl(6.15,6.15,.25,U.cream,0,.6,0,40),kr=(i,e,t,n,s,r)=>{let a=new R(...n),o=new R(...s),l=o.clone().sub(a),c=new bn(t,e,l.length(),20);c.applyQuaternion(new Ut().setFromUnitVectors(new R(0,1,0),l.normalize())),a.add(o).multiplyScalar(.5),i.add(c,r,a.x,a.y,a.z)},L_=[i=>{let e=[0,6,0];for(let[n,s]of[[-3,1.6],[2.6,2.4],[.4,-3.2]])i.beam(...e,n,.8,s,.42,"#6d4a38");let t=n=>[-4.6+n*9.2,5.2+n*3.1,.9-n*1.8];kr(i,.7,.8,t(0),t(.28),U.ink),kr(i,.95,1.05,t(.26),t(.6),U.red),kr(i,1.25,1.35,t(.58),t(1),U.sun),kr(i,1.5,1.5,t(.95),t(1.02),U.ink),kr(i,1.2,1.2,t(1.01),t(1.03),U.glass),i.cyl(.7,.5,1,U.ink,0,5.6,0)},i=>{i.box(3,4,3,U.white,-3,.8,-.8).box(3.06,1.3,2.2,"#4a627f",-3,2.7,-.8).box(3.8,.5,3.8,U.red,-3,4.8,-.8),i.box(.8,3,.8,U.ink,-.3,.8,2.1);let e=.42;for(let t=0;t<7;t++){let n=.2+t*.92;i.at(-.3,3.3,2.1,0,1,s=>s.add(new ln(.93,.5,.4),t%2?U.white:U.red,n*Math.cos(e),n*Math.sin(e),0,0,0,e))}i.box(3.4,1.5,1.6,U.teal,2.6,.8,-2.2).box(3.4,1.5,1.6,U.sun,2.3,2.3,-2.2)},i=>{i.at(0,.8,0,.25,1,e=>{e.box(6.4,8.2,.4,U.ink,0,0,-.1).box(5.8,7.5,.3,U.white,0,.3,.2),e.box(2.2,.8,.7,U.sun,0,7.6,.15);for(let n=0;n<4;n++)e.box(.7,.7,.12,n<3?U.teal:"#c9d0d6",-2,5.9-n*1.15,.38).box(2.9-n%2*.7,.34,.12,"#8b9aa8",.3-n%2*.35,6.08-n*1.15,.38);let t=new bn(1.05,1.05,.3,18);e.add(t,U.red,1.5,1.7,.45,Math.PI/2)})},i=>{for(let t=0;t<8;t++){let n=t%2?3:5.6,s=new kt([new oe(0,-.95),new oe(n,0),new oe(0,.95)]),r=new tn(s,{depth:.18,bevelEnabled:!1});r.rotateX(-Math.PI/2),r.rotateY(t*Math.PI/4),i.add(r,t%2?"#a9b4bf":t?U.teal:U.red,0,.86+(t%2?0:.04),0)}i.cyl(.36,.36,8.4,U.ink,0,.8,0).cyl(.6,.1,.8,U.sun,0,9.1,0);let e=(t,n,s)=>{let r=new kt([new oe(-1,-.75),new oe(3.6,-.75),new oe(4.6,0),new oe(3.6,.75),new oe(-1,.75)]),a=new tn(r,{depth:.35,bevelEnabled:!1});a.translate(0,0,.36),i.add(a,s,0,t,0,0,n)};e(7.6,.35,U.red),e(5.7,Math.PI+.5,U.cream)}];function ud(){let i=new Bt,e=Gt({});return i.userData.items=L_.map(t=>{let n=new pt;D_(n),t(n);let s=n.mesh(e);return s.scale.setScalar(.001),s.visible=!1,s.userData.s=0,i.add(s),s}),i}function fd(){let i={uV:{value:new R},uR:{value:.66},uF:{value:.3},uK:{value:0},uVC:{value:new qe}},e=new Mt(new Ti(2,2),new Ot({uniforms:{...Et,...i},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vQ;void main(){vQ=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 vQ;uniform vec3 uV,uVC;uniform float uR,uF,uK;${fi}
      void main(){float g=grain()*.12;
        float l=uV.x*smoothstep(.66,.12,vQ.x+g),r=uV.y*smoothstep(.36,.78,vQ.x+g),b=uV.z*smoothstep(uR,uR-uF,vQ.y+g*.5);
        float a=max(max(l,r),b),k=uK*smoothstep(.6,.8,vQ.y+g*.5)*(1.-a),s=max(a+k,.0001);
        gl_FragColor=vec4((uVC*a+vec3(.47,.18,.2)*k)/s,a+k);}`}));return e.frustumCulled=!1,e.renderOrder=90,e.userData=i,e}function dd(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");s.fillStyle=s.strokeStyle="#fff",t(s,i,e);let r=new zi(n);return r.anisotropy=4,r}function pd(i){let e=new Bt,t={value:0};e.userData.uA=t;let n=(a,o,l,c,h,d,u)=>{let f=new Mt(new Ti(o,l).rotateX(-Math.PI/2),new Ot({uniforms:{uT:{value:a},uA:t,uK:{value:u}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vU;uniform sampler2D uT;uniform float uA,uK;void main(){gl_FragColor=vec4(.95,.92,.85,texture2D(uT,vU).a*uA*uK);}"}));f.position.set(c,.5,h),f.rotation.y=d,f.renderOrder=2,e.add(f)},s=a=>{let o=a.split(`
`);return dd(1024,150*o.length,(l,c)=>{l.font='500 84px "Red Hat Display", sans-serif',l.textAlign="center",l.textBaseline="middle","letterSpacing"in l&&(l.letterSpacing="22px"),o.forEach((h,d)=>l.fillText(h,c/2+11,78+d*146))})};n(s(i[0]),128,37.5,-84,62,.32,.46),n(s(i[1]),128,37.5,-432,176,0,.46);let r=dd(512,512,(a,o)=>{let l=o/2;a.lineWidth=3;for(let c of[150,162])a.beginPath(),a.arc(l,l,c,0,7),a.stroke();for(let c=0;c<32;c++){let h=c*Math.PI/16;a.beginPath(),a.moveTo(l+Math.sin(h)*162,l-Math.cos(h)*162),a.lineTo(l+Math.sin(h)*(c%4?172:184),l-Math.cos(h)*(c%4?172:184)),a.stroke()}for(let[c,h,d,u]of[[4,Math.PI/4,118,22],[4,0,198,30]])for(let f=0;f<c;f++){let m=h+f*Math.PI/2,S=Math.sin(m),p=-Math.cos(m),g=(v,E)=>[l+S*v-p*E,l+p*v+S*E];for(let v of[1,-1])a.beginPath(),a.moveTo(l,l),a.lineTo(...g(u,u*v)),a.lineTo(...g(d,0)),a.closePath(),v>0?a.fill():a.stroke()}a.font='600 44px "Red Hat Display", sans-serif',a.textAlign="center",a.fillText("N",l,44)});return n(r,92,92,-398,318,0,.5),e}function md(i){let e=new pt,t=new kt([[-3.4,-.75],[2.3,-.75],[3.7,0],[2.3,.75],[-3.4,.75]].map(m=>new oe(...m))),n=new tn(t,{depth:.9,bevelEnabled:!1});n.rotateX(-Math.PI/2),e.add(n,U.ink),[U.red,U.sun,U.cream,U.teal].forEach((m,S)=>e.box(1,.8+S%2*.35,1.2,m,-1.3+S*1.08,.9,0)),e.box(.7,1.7,1.2,U.white,-2.7,.9,0);let s=3,r=Object.keys(i),a=new Ln(e.geo(),Gt(),s*r.length);a.frustumCulled=!1,a.castShadow=!0;let o=new ct,l=new R,c=new R,h=new Ut,d=new R,u=new R(0,1,0),f=[1,1,1];return a.userData.tick=(m,S,p,g,v)=>r.forEach((E,A)=>{f[A]+=((!g||g===E?1:0)-f[A])*Math.min(1,v*4);for(let w=0;w<s;w++){let T=(((w+A*.33)/s+m*.011*S)%1+1)%1;i[E].getPointAt(T,l),i[E].getTangentAt(T,c).multiplyScalar(S),h.setFromAxisAngle(u,Math.atan2(-c.z,c.x)),l.y=.1,a.setMatrixAt(A*s+w,o.compose(l,h,d.setScalar(Math.max(.001,p*f[A]*Math.min(1,Math.min(T,1-T)*14)))))}})||(a.instanceMatrix.needsUpdate=!0),a}function gd(){let i=new At,e=[];for(let c of[1,-1])e.push(.16,0,0,-.2,0,0,.02,.34,c*.62,.02,.34,c*.62,-.2,0,0,-.16,.3,c*.66),e.push(.02,.34,c*.62,-.16,.3,c*.66,-.16,.16,c*1.35);i.setAttribute("position",new it(e,3)),i.computeVertexNormals(),i.setAttribute("color",new it(new Array(e.length).fill(1),3));let t=9,n=new Ln(i,Gt({side:zt}),t),s=new ct,r=new R,a=new Ut,o=new R,l=new R(0,1,0);return n.frustumCulled=!1,n.userData.tick=(c,h,d)=>{for(let u=0;u<t;u++){let f=c*(.13+u%3*.02)+u*2.4,m=9+u*1.5;r.set(h-2+Math.cos(f)*m,8.2+u%4*1.3+Math.sin(c*.5+u)*.5,d+Math.sin(f)*m*.8),a.setFromAxisAngle(l,-f-Math.PI/2),n.setMatrixAt(u,s.compose(r,a,o.set(.8,.8*(.25+.75*Math.sin(c*5+u*1.9)),.8)))}n.instanceMatrix.needsUpdate=!0},n}var Ws=[{id:"start",vc:"#a8563f",veil:[.42,0,0],top:"#22375c",mid:"#c26a50",hor:"#f2c394",sun:"#fbe6c4",sunAt:[1,.19,-.36],sunR:.17,rays:.12,glow:.85,light:[-.75,.55,.5],lt:"#ffe9cf",sd:"#5a5f80",fog:.0062,cloud:0,deep:"#14253f",sea:"#2a4a63",crest:"#efcda3",shal:"#5f8f96",night:.15,pos:[-21.7,1.6,8.9],look:[0,3.5,.3],rel:1,fov:40,sh:[-.235,.02,.03,.06],size:20,m:{veil:[0,0,.9],reach:.48,soft:.17,dusk:.5,vc:"#1b2a49",pos:[-38,2.6,13],look:[0,3.2,.3],sh:[0,0,.02,-.05],sunR:.09,sunAt:[1,.02,-.42]}},{id:"vertrek",vc:"#1f4b57",veil:[.62,0,0],top:"#508796",mid:"#9fbbb9",hor:"#f2e2c5",sun:"#fbf1d3",sunAt:[1,.3,-.5],sunR:.06,rays:0,glow:.8,light:[-.45,.75,.5],lt:"#fcf2df",sd:"#677c89",fog:.0035,cloud:1,deep:"#204d5b",sea:"#316b76",crest:"#e6f1e8",shal:"#89bdb3",night:0,pos:[-46,27,41],look:[16,0,-9],fov:36,sh:[-.21,0,0,-.16],size:75,m:{veil:[0,0,.92],pos:[-62,40,52]}},{id:"mist",vc:"#d3dad8",veil:[0,.7,0],top:"#79878e",mid:"#9aa6aa",hor:"#cbd1ce",sun:"#dfe4df",sunAt:[-1,.25,.2],sunR:.05,rays:0,glow:.4,light:[-.5,.7,.4],lt:"#e5eae6",sd:"#829096",fog:.0145,cloud:0,deep:"#4a5c65",sea:"#697c83",crest:"#d5dcda",shal:"#95aaa9",night:.1,pos:[26,9.2,9.9],look:[-20,2.6,-1],rel:1,fov:42,sh:[.25,.06,.04,-.2],size:32,m:{veil:[0,0,.94],vc:"#33454f",pos:[37.2,11.9,11.2],look:[-20,2.6,1.5]}},{id:"licht",vc:"#14232f",veil:[0,.62,0],top:"#192a3c",mid:"#2c4f5e",hor:"#d9b68f",sun:"#f8e0ad",sunAt:[-1,.06,-.75],sunR:.07,rays:.08,glow:.9,light:[-.6,.5,.55],lt:"#f9dbb4",sd:"#4c6071",fog:.0055,cloud:.3,deep:"#162a38",sea:"#274958",crest:"#e5ccaa",shal:"#4e7d81",night:.75,pos:[-97,4.6,34],look:[-131,5.6,-3],fov:42,sh:[.25,.17,.02,-.13],size:40,m:{veil:[0,0,.95],reach:.84,pos:[-108,5,33]}},{id:"koers",vc:"#1d3a5e",veil:[0,.78,0],top:"#2c4f78",mid:"#4f7699",hor:"#a9c3cd",sun:"#fcf4db",sunAt:[-.8,.5,-.4],sunR:.05,rays:0,glow:.5,light:[-.35,.8,.5],lt:"#fefaf1",sd:"#667a92",fog:.0023,cloud:.8,deep:"#23496f",sea:"#35648f",crest:"#ebf3f2",shal:"#7fb5bc",night:0,pos:[-128,66,78],look:[-236,-4,18],fov:40,sh:[.28,.1,.02,-.03],size:130,m:{veil:[0,0,.95],pos:[-118,92,96]}},{id:"loods",vc:"#dbe4de",veil:[0,.72,0],top:"#40748d",mid:"#91b2b8",hor:"#efddbd",sun:"#fbeec8",sunAt:[-1,.14,.55],sunR:.08,rays:0,glow:1,light:[.35,.6,.75],lt:"#fcefd9",sd:"#677a89",fog:.0062,cloud:1,deep:"#1f4756",sea:"#2f6671",crest:"#f3e9d4",shal:"#86b8b2",night:0,pos:[16.1,3.2,22.9],look:[-3,3.4,-1],rel:1,fov:42,sh:[.25,.16,.02,-.14],size:32,m:{veil:[0,0,.95],vc:"#17323d",pos:[16.1,3.7,23.6]}},{id:"overzicht",vc:"#17414c",veil:[.5,0,0],top:"#2f6470",mid:"#86b0b4",hor:"#d4e4e5",sun:"#fcf4db",sunAt:[-.8,.5,-.4],sunR:.05,rays:0,glow:.3,light:[-.5,.75,.35],lt:"#fefaf1",sd:"#63778f",fog:18e-5,cloud:0,deep:"#1c4c58",sea:"#2d6672",crest:"#ddebeb",shal:"#7ab3b9",night:0,pos:[-152,775,622],look:[-162,0,132],fov:40,sh:[-.17,0,0,-.19],size:330,m:{veil:[0,0,.8],pos:[-135,1310,866],look:[-141,0,86]}},{id:"demo",vc:"#172540",veil:[.5,0,0],top:"#1b2a49",mid:"#35507a",hor:"#8fa6bd",sun:"#fbe6c4",sunAt:[-.8,.5,-.4],sunR:.02,rays:0,glow:.1,light:[-.5,.75,.35],lt:"#f4f1ea",sd:"#4d6288",fog:4e-4,cloud:0,deep:"#1c3157",sea:"#27436e",crest:"#7f9abb",shal:"#4d7295",night:.1,pos:[-122,850,670],look:[-130,0,122],fov:36,sh:[-.23,0,0,-.2],size:330,m:{veil:[0,0,.94],reach:.86,pos:[-135,1310,866],look:[-141,0,86]}},{id:"samen",vc:"#1a2036",veil:[.4,0,0],top:"#172645",mid:"#6a4457",hor:"#e59468",sun:"#fbd3a2",sunAt:[-.8,.13,-.62],sunR:.15,rays:.1,glow:1,light:[.7,.5,.55],lt:"#f7caa2",sd:"#42435a",fog:.0062,cloud:0,deep:"#141d2c",sea:"#253648",crest:"#e4b28d",shal:"#3f5662",night:.8,pos:[21.1,5,18.6],look:[0,3.2,0],rel:1,fov:42,sh:[-.19,0,.02,-.27],size:24,m:{veil:[0,0,.94],reach:.9,pos:[33.5,6.5,28.5]}},{id:"aanbod",vc:"#0d1320",veil:[.5,.5,.5],top:"#101625",mid:"#1c283c",hor:"#354e62",sun:"#fbeed0",sunAt:[-.9,.42,.3],sunR:.035,rays:0,glow:.45,light:[.3,.8,.45],lt:"#adc0dc",sd:"#353f58",fog:.008,cloud:.5,deep:"#0f1624",sea:"#1c2b3d",crest:"#9bb2c0",shal:"#354e62",night:1,pos:[42.2,28.1,37.2],look:[-4,1,0],rel:1,fov:44,sh:[0,.62,0,.5],size:34},{id:"aan-boord",vc:"#111c33",veil:[.4,0,0],top:"#152544",mid:"#3a5474",hor:"#eab183",sun:"#f9e1b4",sunAt:[-1,.14,.5],sunR:.15,rays:.1,glow:1,light:[.7,.5,-.6],lt:"#f8d3ab",sd:"#484c65",fog:.0062,cloud:0,deep:"#152032",sea:"#273e52",crest:"#e9c5a2",shal:"#3f5662",night:1,pos:[21.1,1.5,-10.2],look:[0,3.4,0],rel:1,fov:42,sh:[-.2,.02,0,-.27],size:22,m:{veil:[0,0,.6],pos:[36,2.4,-14.9],sunR:.14}}],Li={can:{ship:[-233,25],hd:1.04,id:"canada",top:"#577e8f",mid:"#a2bbc0",hor:"#edf1e8",sun:"#fdfae8",sunAt:[.6,.35,-.8],sunR:.05,rays:0,glow:.5,light:[-.6,.55,.5],lt:"#fafaef",sd:"#597183",fog:.0024,cloud:.9,deep:"#1f4454",sea:"#2c5f6d",crest:"#e9f1ee",shal:"#89b6b4",night:0,pos:[-263,101,88],look:[-290,0,-18],fov:40,sh:[-.17,.02,0,-.17],size:95,m:{pos:[-250,128,104],look:[-290,0,-18]}},usa:{ship:[-236,40],hd:1.45,id:"vs",top:"#477896",mid:"#9fbabd",hor:"#f0e2bf",sun:"#faf0c5",sunAt:[-.7,.3,-.7],sunR:.06,rays:0,glow:.9,light:[.6,.55,.5],lt:"#fcf3d9",sd:"#7b7586",fog:.002,cloud:.9,deep:"#23526b",sea:"#336f85",crest:"#efefe0",shal:"#8abbb9",night:0,pos:[-288,114,152],look:[-299,0,30],fov:42,sh:[-.17,.02,0,-.17],size:95,m:{pos:[-292,138,176],look:[-308,0,34]}},mex:{ship:[-300,95],hd:1.12,id:"mexico",top:"#8d4a48",mid:"#d69372",hor:"#f1d3a4",sun:"#faedbd",sunAt:[-.35,.2,-1],sunR:.1,rays:.08,glow:1,light:[-.65,.5,.45],lt:"#fae8c4",sd:"#755c72",fog:.0042,cloud:0,deep:"#215964",sea:"#2c787a",crest:"#f2e5ca",shal:"#9ecdbc",night:.1,pos:[-298,46,146],look:[-329,0,85],fov:42,sh:[-.17,.02,0,-.17],size:75,m:{pos:[-292,50,160],look:[-330,0,84]}}},ol=[[-37,-1],[-46,0],[-92,4],[-118,9],[-142,10],[-226,23],[-233,25],[-60,4],[-190,56],[-176,48],[-160,40]],Xc=[1,1,1,1,1,1.04,1.04,1,2,2,2].map(i=>i*Math.PI),zr={can:[[-150,10],[-176,6],[-200,-2],[-215,-5],[-221.5,-8]],usa:[[-150,10],[-182,17],[-214,25],[-236,23],[-246,17.5]],mex:[[-150,10],[-190,34],[-224,62],[-246,82],[-262,92],[-284,88],[-303,95],[-315,104.5]],nl:[[72,-27],[64,-21.5],[50,-14],[22,-9],[-40,0],[-100,8],[-150,10]]};var jn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),at=(i,e,t)=>i+(e-i)*t,Lt=(i,e,t)=>(t=jn((t-i)/(e-i)),t*t*(3-2*t)),Xs={top:"uTop",mid:"uMid",hor:"uHor",sun:"uSun",lt:"uLight",sd:"uShade",deep:"uDeep",sea:"uSea",crest:"uCrest",shal:"uShal"},Ni={fog:"uFog",night:"uNight",cloud:"uCloud",rays:"uRays",glow:"uGlow",sunR:"uSunR"},ll=i=>new Promise((e,t)=>new Ar().load(i,n=>{n.generateMipmaps=!1,n.minFilter=Zt,e(n)},void 0,t)),_d=(i,e,t,n,s)=>.5*(2*e+(t-i)*s+(2*i-5*e+4*t-n)*s*s+(3*e-i-3*t+n)*s*s*s);async function xy(i,{base:e="/assets/sea/",logo:t="/assets/logo.svg",small:n=!1,reduced:s=!1,words:r=[`ATLANTISCHE
OCEAAN`,`STILLE
OCEAAN`]}={}){let a=new nl({canvas:i,antialias:!0,powerPreference:"high-performance"});a.outputColorSpace=ki,a.shadowMap.enabled=!0,a.shadowMap.type=Ki;let o=new Image;o.src=t;let[l,c,h,d]=await Promise.all([ll(e+"coast-na.png"),ll(e+"coast-sa.png"),ll(e+"coast-ow.png"),ll(e+"coast-nl.png"),o.decode().catch(()=>{})]),u={na:{tex:l,box:An.boxNA},sa:{tex:c,box:An.boxSA},ow:{tex:h,box:An.boxOW},nl:{tex:d,box:An.boxNL}},f=new lr,m=new rn(40,1,.3,2600),S=new wr("#fff",Math.PI);S.castShadow=!0,S.shadow.mapSize.setScalar(n?1024:2048),S.shadow.bias=-6e-4,S.shadow.normalBias=.04,f.add(S,S.target);let p=()=>new Promise(ue=>setTimeout(ue));f.add(ju());let g=Qu(u,n);f.add(g),await p();let v=nd(o.width?o:null);f.add(v),await p();let E=ad(u,n);f.add(E.group),await p();let A=od(),w=ld(),T=id(),_=hd();w.position.set(-143,0,-12),f.add(A.mesh,w,T,_);let M=cd([{pts:zr.nl,main:!0},{pts:zr.can},{pts:zr.usa},{pts:zr.mex}]);f.add(M);let P=ud();f.add(P);let C=fd(),L=pd(r),G=md(M.userData.full),N=gd();f.add(C,L,G,N),a.shadowMap.autoUpdate=!1;let H=1,V=1,W=!1,X=1,O={p:0,lands:E,bergs:A,cam:m,rd:a,scene:f,land:null,pick:null,dir:1,mouse:[0,0],renderer:a},q=[0,0];O.places=An.places,O.vec=(ue,de,y)=>new R(ue,de,y),O.size=(ue,de,y)=>{H=ue,V=de,X=y,W=ue/de<.8,a.setPixelRatio(y),a.setSize(ue,de,!1),Et.uPx.value=Math.max(1,Math.round(y*.9))};let ie=new qe,be=new qe,Ae=new R,Be=new R,Y=new R,ve=new R,De=ue=>{let de=Ws[jn(ue,0,Ws.length-1)];return W&&de.m?{...de,...de.m}:de},ke=ue=>{let de=jn(Math.floor(ue),0,ol.length-2),y=jn(ue-de),x=D=>ol[jn(D,0,ol.length-1)];return[0,1].map(D=>_d(x(de-1)[D],x(de)[D],x(de+1)[D],x(de+2)[D],y))},Me=Ws.find(ue=>ue.id==="demo"),z=0,re=new R,K=new R,pe=new R,Fe=new R,Z=new R;O.demo={on:!1,c:"mex",s:"agri",dir:1,phase:"kies",t:0,focus:null},O.STOPS=[.24,.38,.52,.73,1];let me=new R(An.places.home.label[0],2,An.places.home.label[1]);O.stop=(ue,de=new R)=>{let y=O.demo,x=M.userData.full[y.c];if(ue===4)return y.dir>0?de.copy(E.countries[y.c].marks[y.s].g.position).setY(4):de.copy(me);let D=O.STOPS[ue];return x.getPointAt(y.dir>0?D:1-D,de)};let ce=(ue,de)=>Math.max(de,ue/.65*V/(H*(1-2*Math.abs(W?0:O.demo.shift||0)))),ye=new R(.01,.84,.545).normalize(),fe=[-1,1,-1,1];O.piece=(ue,de=new R)=>{if(O.stop(ue,de),ue===4)return de;let y=O.demo,x=O.STOPS[ue];M.userData.full[y.c].getTangentAt(y.dir>0?x:1-x,Z);let D=Math.sign(Z.x)*fe[ue]*(6+7*(y.ps||1));return de.x+=-Z.z*D,de.z+=Z.x*D,de};let We=(ue,de)=>{let y=O.demo,x=M.userData.full[y.c],D=W?{...Me,...Me.m}:Me;if(y.phase==="vaar"){let j=y.dir>0?y.t:1-y.t;x.getPointAt(jn(j),pe),x.getTangentAt(jn(j),Z).multiplyScalar(y.dir),K.copy(pe).addScaledVector(Z,W?6:14),re.copy(pe).addScaledVector(Z,W?-78:-58),re.y=W?104:62,re.z+=30}else if(y.phase==="plan"&&y.focus!=null){O.piece(y.focus,K),y.focus<4&&(K.y=5);let j=y.focus===4?.8:.82;re.copy(K).add(pe.set(14,52,56).multiplyScalar(j*(W?1.2:1)))}else y.phase==="plan"?(x.getPointAt(0,pe),x.getPointAt(1,Fe),K.copy(pe).lerp(Fe,.5),K.z+=y.c==="mex"?-8:4,re.copy(K).addScaledVector(ye,ce(Math.abs(pe.x-Fe.x)+(W?56:96),380))):(K.set(W?-140:-118,0,W?92:112),re.copy(K).addScaledVector(ye,ce(W?640:655,900)));let ne=de?1:1-Math.exp(-ue*(y.phase==="vaar"?3.2:2.1));y.pos=(y.pos||re.clone()).lerp(re,ne),y.look=(y.look||K.clone()).lerp(K,ne)},Le=Object.keys(Li),je=new R,tt=new R,st=new R,F=ue=>W&&Li[ue].m?{...Li[ue],...Li[ue].m}:Li[ue],Ue={on:!1,pos:new R,look:new R,vp:new R,vl:new R,mix:{can:0,usa:0,mex:0},ship:null,s:1},et=(ue,de,y,x,D)=>{let ne=Math.max(1,Math.ceil(x/.02)),j=x/ne;for(let he=0;he<ne;he++)je.subVectors(y,ue).multiplyScalar(D*D).addScaledVector(de,-2*D),de.addScaledVector(je,j),ue.addScaledVector(de,j)};function St(ue,de,y){let x=de?O.land:null,D=x?F(x):y;if(st.set(...D.pos),tt.set(...D.look),!de){Ue.on=!1;for(let j of Le)Ue.mix[j]=0;Ue.ship=null,Ue.s=1;return}if(!Ue.on){if(!x)return;Ue.on=!0,Ue.pos.set(...y.pos),Ue.look.set(...y.look),Ue.vp.set(0,0,0),Ue.vl.set(0,0,0)}s||ue>.5?(Ue.pos.copy(st),Ue.look.copy(tt),Ue.vp.set(0,0,0),Ue.vl.set(0,0,0)):(et(Ue.pos,Ue.vp,st,ue,3.4),et(Ue.look,Ue.vl,tt,ue,3.8));let ne=s||ue>.5?1:1-Math.exp(-ue*2.6);for(let j of Le)Ue.mix[j]=at(Ue.mix[j],+(j===x),ne);Ue.ship!==x?(Ue.s-=ue*3,(Ue.s<=0||s||ue>.5)&&(Ue.ship=x,Ue.s=s||ue>.5?1:0)):Ue.s=Math.min(1,Ue.s+ue*2),!x&&Ue.pos.distanceTo(st)<1.5&&(Ue.on=!1,Ue.s=1)}let Se="",wt=0;return O.frame=(ue,de)=>{z=s?+O.demo.on:jn(z+(O.demo.on?de*1.1:-de*1.6));let y=Lt(0,1,z),x=1-Math.exp(-de*3);(O.demo.on||z)&&We(de,s||!O.demo.pos),!z&&!O.demo.on&&(O.demo.pos=O.demo.look=null);let D=jn(O.p,0,Ws.length-1),ne=Math.min(Math.floor(D),Ws.length-2),j=D-ne,he=Lt(0,1,j),ge=De(ne),$=De(ne+1),te=s?0:ue;Et.uTime.value=te,Et.uSeed.value=s?0:Math.floor(ue*8)%7*1.37;for(let se in Xs)Et[Xs[se]].value.copy(ie.set(ge[se])).lerp(be.set($[se]),he);for(let se in Ni)Et[Ni[se]].value=se==="fog"?Math.exp(at(Math.log(ge.fog),Math.log($.fog),he)):at(ge[se],$[se],he);let _e=y>.99?0:1-Lt(.16,.46,Math.abs(D-6));St(de,_e,De(6));let Ne=Ue.on?Ue.mix:null;if(Ne)for(let se of Le){let ze=_e*Ne[se],rt=Li[se];if(!(ze<.001)){for(let ot in Xs)Et[Xs[ot]].value.lerp(ie.set(rt[ot]),ze);for(let ot in Ni)Et[Ni[ot]].value=at(Et[Ni[ot]].value,rt[ot],ze)}}let I=Ne?_e*Math.max(Ne.can,Ne.usa,Ne.mex):0;{let se=C.userData,ze=ge.veil,rt=$.veil,ot=1-y;se.uV.value.set(at(ze[0],rt[0],he)*ot*(1-I),at(ze[1],rt[1],he)*ot,at(ze[2],rt[2],he)*ot*(1-I));{let Kt=Ct=>H<600&&W?(Ct.reach||.66)+Math.max(0,1.95-V/H)*(Ct.soft?.1:.4):Math.min(.66,Ct.reach||1);se.uR.value=at(Kt(ge),Kt($),he),se.uF.value=at(ge.soft||.3,$.soft||.3,he),se.uK.value=at(ge.dusk||0,$.dusk||0,he)*ot}se.uVC.value.copy(ie.set(ge.vc)).lerp(be.set($.vc),he),C.visible=ot>0&&se.uV.value.lengthSq()>1e-4}if(Et.uSunDir.value.set(...ge.sunAt).normalize().lerp(Ae.set(...$.sunAt).normalize(),he),Et.uSunDir.value.lengthSq()<.05&&(Et.uSunDir.value.y+=.4),Et.uSunDir.value.normalize(),y){for(let se in Xs)Et[Xs[se]].value.lerp(ie.set(Me[se]),y);for(let se in Ni)Et[Ni[se]].value=at(Et[Ni[se]].value,se==="fog"?Me.fog*Math.min(1,480/O.demo.pos.distanceTo(O.demo.look)):Me[se],y)}let[ee,ae]=ke(D),xe=at(Xc[ne],Xc[ne+1],he),Te=te,Ee=D>6.3&&D<7.6?1+3*Lt(6.4,6.9,D)*(1-Lt(7.1,7.5,D)):1;if(Ue.on&&_e){let se=Ue.ship&&Li[Ue.ship];se&&(ee=se.ship[0],ae=se.ship[1],xe=se.hd*Math.PI),Ee=Math.max(.001,Ue.s)}if(y>.3){let se=O.demo,ze=M.userData.full[se.c],rt=se.phase==="kies"?.13:se.phase==="plan"?.97:jn(se.t,.01,.985),ot=se.dir>0?rt:1-rt;ze.getPointAt(ot,pe),ze.getTangentAt(ot,Z).multiplyScalar(se.dir),ee=pe.x,ae=pe.z,xe=Math.atan2(-Z.z,Z.x);let Kt=.3+.7*Lt(.02,.26,ot),Ct=se.phase==="vaar"?1.5*Kt:se.phase==="plan"&&se.focus!=null?1.1*Kt:se.phase==="kies"?2.4:3.4*Kt;se.big=at(se.big||Ct,Ct,x*.8),Ee=se.big}v.scale.setScalar(Ee),Hs.uShipS.value=Ee;let Je=W?1.8:1.3;v.position.set(ee,Math.sin(Te*.8)*.07*Je,ae),v.rotation.set(Math.sin(Te*.55)*.012*Je,xe,Math.sin(Te*.7)*.009*Je,"YXZ"),Hs.uShip.value.set(ee,ae,Math.cos(xe),-Math.sin(xe)),Hs.uWake.value=1-Lt(5.3,6,D)*(1-Lt(6.3,6.7,D))*(1-I),v.userData.bow.visible=Hs.uWake.value>.2;let le=(se,ze)=>{let rt=De(se),ot=rt.rel?1:0;return[rt[ze][0]+ot*ee,rt[ze][1],rt[ze][2]+ot*ae]},nt=j<.5?4*j*j*j:1-Math.pow(-2*j+2,3)/2,He=at(j,nt,.75),Re=se=>{let ze=le(ne-1,se),rt=le(ne,se),ot=le(ne+1,se),Kt=le(ne+2,se);return[0,1,2].map(Ct=>at(at(rt[Ct],ot[Ct],He),_d(ze[Ct],rt[Ct],ot[Ct],Kt[Ct],He),.3))};Y.set(...Re("pos")),Be.set(...Re("look")),Ue.on&&_e&&(Y.lerp(Ue.pos,_e),Be.lerp(Ue.look,_e)),y&&(Y.lerp(O.demo.pos,y),Be.lerp(O.demo.look,y)),Y.y=Math.max(Y.y,1.1);let Ke=1-Math.exp(-de*3);q[0]+=(O.mouse[0]-q[0])*Ke,q[1]+=(O.mouse[1]-q[1])*Ke;let Nt=Y.distanceTo(Be);s||(Ae.subVectors(Y,Be).applyAxisAngle(on.DEFAULT_UP,-q[0]*.07+Math.sin(ue*(W?.3:.13))*(W?.04:.012)),Y.copy(Be).add(Ae),Y.y=Math.max(1,Y.y+(q[1]*.03+Math.sin(ue*.21)*.006)*Nt));let hn=Ne&&_e?_e*I:0;if(O.pick){let se=E.countries[O.pick.c].marks[O.pick.s].g;O.zoom=Math.min(1,(O.zoom||0)+de*1.1),O.zp=se.position}else O.zoom=Math.max(0,(O.zoom||0)-de*1.4);if(O.zoom>0&&O.zp){let se=Lt(0,1,O.zoom);Ae.copy(O.zp),ve.subVectors(Y,Be).multiplyScalar(W?.5:.42).add(Ae),Y.lerp(ve,se),Be.lerp(Ae,se)}m.fov=at(at(ge.fov,$.fov,he),Me.fov,y),W&&(m.fov*=1.08),m.aspect=H/V,m.position.copy(Y);let Js=ge.sh,es=$.sh,ts=W?2:0,mi=at(Js[ts],es[ts],he),$n=at(Js[ts+1],es[ts+1],he);hn&&!W&&(mi=at(mi,-.17,hn)),O.zoom&&W&&($n=at($n,-.2,Lt(0,1,O.zoom))),W&&H<600&&D<1&&($n+=Math.max(0,1.95-V/H)*.12*(1-he)),mi=at(mi,W?0:O.demo.shift||0,y),$n=at($n,W?-.25:0,y),m.setViewOffset(H,V,mi*H,-$n*V,H,V),m.lookAt(Be),m.updateMatrixWorld();let ei=O.demo.phase==="vaar"?90:O.demo.focus!=null?70:330,Ks=at(at(ge.size,$.size,he),95,I),ti=at(at(Ks,ei,y),34,Lt(0,1,O.zoom||0)*(D>5?1:0)),Un=S.shadow.camera;Ae.set(...ge.light).normalize().lerp(ve.set(...$.light).normalize(),he).normalize(),ve.copy(Be),ti<60&&ve.lerp(Y,.15),ve.y=0,S.target.position.copy(ve),S.position.copy(ve).addScaledVector(Ae,ti*2+30),Un.left=Un.bottom=-ti,Un.right=Un.top=ti,Un.near=1,Un.far=ti*4+80,Un.updateProjectionMatrix(),g.position.set(at(Y.x,Be.x,.25),0,at(Y.z,Be.z,.25)),E.tick(te),w.userData.uB.value=Lt(1.9,2.6,D)*(1-Lt(3.45,3.9,D))*.5,w.userData.beams.visible=w.userData.uB.value>.01,w.userData.beams.rotation.y=.66+Math.sin(te*.35)*.4;let gi=Lt(4.3,5,D);T.visible=D>4.1&&D<6.4&&!y,T.position.set(ee-9+gi*9.6,.12+Math.sin(Te*1.4)*.08,ae+14-gi*7),T.rotation.set(Math.sin(Te*1.2)*.04,Math.PI+.7-gi*.3,Math.sin(Te*1.7)*.05,"YXZ"),w.visible=!y&&D<6;let Zs=_e>.5&&O.land?Le.indexOf(O.land)+1:0;{let se=O.demo,ze=se.focus!=null||se.phase==="vaar"?1:W?3.4:2.7;se.ps=at(se.ps||ze,ze,x);let rt=!y&&Math.abs(D-7)<.42;P.visible=y>.4||rt,P.userData.items.forEach((ot,Kt)=>{let Ct=rt||y>.4&&!se.compare&&(se.phase==="plan"||se.phase==="vaar"&&se.t>O.STOPS[Kt]-.06);ot.userData.s=s?+Ct:at(ot.userData.s,+Ct,1-Math.exp(-de*5));let fn=ot.userData.s;ot.visible=fn>.01,ot.visible&&(O.piece(Kt,ot.position),ot.position.y=Math.sin(te*1.3+Kt*2)*.18-(1-fn)*6,ot.scale.setScalar(Math.max(.01,se.ps*fn)),ot.rotation.y=.1+Math.sin(te*.5+Kt)*.07)})}M.visible=D>3.3&&D<7.6||y>0,M.userData.r.forEach((se,ze)=>{if(se.uDraw.value=ze?Lt(3.3+ze*.08,3.75+ze*.08,D):D>5.5?1:0,se.uW.value=at(D>5?at(at(.85,2.1,Lt(5.2,5.9,D)),.85,I):.85,O.demo.phase==="vaar"||O.demo.focus!=null?1:2.1,y),se.uFade.value=D>6.5?1-Lt(7.2,7.6,D):D<4.7?1-Lt(4.25,4.6,D):Lt(5.4,5.9,D),y){let rt=O.demo,ot=ze===0||["","can","usa","mex"][ze]===rt.c;se.uDraw.value=1,se.uFade.value=at(se.uFade.value,1,y),rt["f"+ze]=at(rt["f"+ze]??1,ot?1:rt.phase==="kies"||rt.compare?.55:0,Ke),se.uFade.value*=at(1,rt["f"+ze],y),se.uOn.value+=(+ot-se.uOn.value)*Ke,se.uFlow.value+=(rt.dir-se.uFlow.value)*Ke;return}se.uFlow.value+=(O.dir-se.uFlow.value)*Ke,se.uOn.value+=((!Zs&&ze!==0||Zs===ze?1:0)-se.uOn.value)*Ke}),_.children.forEach((se,ze)=>{se.position.x=se.userData.x+Math.sin(te*.02+ze)*6}),_.visible=D>.4&&D<1.7||D>3.55&&D<4.5||D>5.4&&D<6.5,(y||I>.5)&&(_.visible=!1),A.mesh.visible=D>1&&D<3.94&&!y,A.mesh.position.y=-9*Lt(3.4,3.95,D);{let se=Math.max(Lt(2.3,2.9,D),y);Hc.value=se;for(let ze of["nld","nei"]){let rt=E.countries[ze].g;rt.visible=se<1,rt.position.y=-30*se}for(let ze of["old","hol"]){let rt=E.countries[ze].g;rt.visible=se>0,rt.position.y=-6*(1-se)}}let ns=y>.5?O.demo.phase==="kies"||O.demo.compare?null:O.demo.c:_e>.5?O.land:null;for(let se of["can","usa","mex"]){let ze=E.countries[se],rt=!ns||ns===se||O.hover===se,ot=rt?0:.8;ze.dim=at(ze.dim??0,ot,Ke),ze.mats.forEach(Ct=>{Ct.userData.u.uDim.value=ze.dim});let Kt=O.hover===se||ns===se?y>.5?2.2:.9:y>.5&&O.demo.c===se?2.2:0;ze.up=at(ze.up??0,Kt,Ke),ze.g.position.y=ze.up;for(let Ct in ze.marks){let fn=ze.marks[Ct],Wr=y>.5?O.demo.c===se&&O.demo.s===Ct?O.demo.phase==="plan"&&O.demo.focus===4?1.2:4:0:O.pick&&O.pick.c===se&&O.pick.s===Ct?1:O.hot===se+Ct?.5:0;fn.pop=at(fn.pop,Wr,Ke*1.3),fn.g.scale.setScalar(fn.base*(1+fn.pop*.38)),fn.mt.userData.u.uPop.value=fn.pop}}{let se=Math.max(y*(O.demo.phase==="vaar"||O.demo.focus!=null?0:1),Lt(5.55,5.95,D)*(1-Lt(7.2,7.5,D))*(1-y)*(1-I)),ze=se*(W?.8:1);L.visible=ze>.01,L.userData.uA.value=ze,G.visible=se>.01&&!(y>.5&&O.demo.phase==="plan"),G.visible&&G.userData.tick(te,y>.5?O.demo.dir:O.dir,(W?2.9:2.1)*se,y>.5?O.demo.c:O.hover,de),N.visible=!y&&(D<1.5||D>4.5&&D<5.5||D>7.5&&D<8.6||D>9.5),N.visible&&N.userData.tick(te+3,ee,ae)}{let se=y>0||D>2.55&&D<7.7;E.countries.can.g.visible=E.countries.usa.g.visible=E.countries.mex.g.visible=se||D>=7.7;for(let ze of["cam","sam","grl"])E.countries[ze].g.visible=se;!(y>0)&&D>7.7&&(E.countries.old.g.visible=E.countries.hol.g.visible=!1)}{let se=[Y.x,Y.y,Y.z,Be.x,Be.z,ti].map(rt=>rt.toFixed(1)).join(),ze=se!==Se;Se=se,a.shadowMap.needsUpdate=++wt%(ze?n?2:1:n?6:3)===0||wt<3||de>.5}a.render(f,m)},O.project=(ue,de={})=>(Ae.copy(ue).project(m),de.x=(Ae.x*.5+.5)*H,de.y=(-Ae.y*.5+.5)*V,de.on=Ae.z<1&&Math.abs(Ae.x)<1.05&&Math.abs(Ae.y)<1.05,de),O}export{xy as createWorld};
/*! For license information please see world-VM4I3CND.js.LEGAL.txt */
