var A1=0,Pl=1,E1=2;var Ai=1,R1=2,ps=3,oi=0,Nt=1,Rt=2,Ei=0,ms=1,ar=2,Ll=3,Dl=4,C1=5;var Ri=100,I1=101,P1=102,L1=103,D1=104,N1=200,U1=201,F1=202,O1=203,Nl=204,Ul=205,B1=206,z1=207,k1=208,V1=209,G1=210,H1=211,W1=212,X1=213,q1=214,na=0,ia=1,sa=2,Qi=3,ra=4,aa=5,oa=6,la=7,Ha=0,Y1=1,Z1=2,Pn=0,Fl=1,Ol=2,Bl=3,zl=4,kl=5,Vl=6,Gl=7;var Hl=300,Jn=301,li=302,or=303,lr=304,ca=1e3,An=1001,ha=1002,St=1003,Wa=1004;var Wl=1005;var Lt=1006,J1=1007;var Ci=1008;var $t=1009,Xl=1010,ql=1011,gs=1012,Xa=1013,vn=1014,Zt=1015,yn=1016,qa=1017,Ya=1018,Ii=1020,Yl=35902,Zl=35899,Jl=1021,$l=1022,Mn=1023,Rn=1026,Ln=1027,Za=1028,Ja=1029,ci=1030,$a=1031;var Ka=1033,cr=33776,hr=33777,ur=33778,dr=33779,Qa=35840,ja=35841,eo=35842,to=35843,no=36196,io=37492,so=37496,ro=37488,ao=37489,fr=37490,oo=37491,lo=37808,co=37809,ho=37810,uo=37811,fo=37812,po=37813,mo=37814,go=37815,_o=37816,xo=37817,vo=37818,yo=37819,Mo=37820,So=37821,bo=36492,To=36494,wo=36495,Ao=36283,Eo=36284,pr=36285,Ro=36286;var Ns=2300,ua=2301,jr=2302,yl=2303,Ml=2400,Sl=2401,bl=2402;var $1=3200;var Co=0,K1=1,$n="",jt="srgb",vi="srgb-linear",Us="linear",ft="srgb";var ea=7680;var Q1=519,j1=512,eh=513,th=514,Kl=515,nh=516,ih=517,Ql=518,jl=519,sh=35044;var ec="300 es",on=2e3,ji=2001;function xu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var vu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(vu.Float16Array=Float16Array);function yu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function es(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rh(){let i=es("canvas");return i.style.display="block",i}var Vc={},ts=null;function tc(...i){let e="THREE."+i.shift();ts?ts("log",e,...i):console.log(e,...i)}function ah(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=ah(i);let e="THREE."+i.shift();if(ts)ts("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ge(...i){i=ah(i);let e="THREE."+i.shift();if(ts)ts("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function En(...i){let e=i.join(" ");e in Vc||(Vc[e]=!0,ke(...i))}function oh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var lh={[na]:na,[sa]:oa,[ra]:ra,[Qi]:aa,[ia]:ia,[oa]:sa,[la]:la,[aa]:Qi},Cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qo=Math.PI/180,da=180/Math.PI;function _s(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bt[i&255]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function Mu(i,e){return(i%e+e)%e}function Yo(i,e,t){return(1-t)*i+t*e}function Io(i){return Math.pow(2,Math.floor(Math.log2(i)))}function nc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Su(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=nc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function bu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=nc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var lc=class lc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};lc.prototype.isVector2=!0;var ce=lc,Dt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==m){let p=l*u+c*f+h*m+d*x;p<0&&(u=-u,f=-f,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){let b=Math.acos(p),A=Math.sin(b);g=Math.sin(g*b)/A,o=Math.sin(o*b)/A,l=l*g+u*o,c=c*g+f*o,h=h*g+m*o,d=d*g+x*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+m*o,d=d*g+x*o;let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*d+l*f-c*u,e[t+1]=l*m+h*u+c*d-o*f,e[t+2]=c*m+h*f+o*u-l*d,e[t+3]=h*m-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},cc=class cc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zo.copy(this).projectOnVector(e),this.sub(Zo)}reflect(e){return this.sub(Zo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cc.prototype.isVector3=!0;var P=cc,Zo=new P,Gc=new Dt,hc=class hc{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],x=s[0],p=s[3],g=s[6],b=s[1],A=s[4],S=s[7],E=s[2],T=s[5],_=s[8];return r[0]=a*x+o*b+l*E,r[3]=a*p+o*A+l*T,r[6]=a*g+o*S+l*_,r[1]=c*x+h*b+d*E,r[4]=c*p+h*A+d*T,r[7]=c*g+h*S+d*_,r[2]=u*x+f*b+m*E,r[5]=u*p+f*A+m*T,r[8]=u*g+f*S+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=t*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=d*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return En("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jo.makeScale(e,t)),this}rotate(e){return En("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jo.makeRotation(-e)),this}translate(e,t){return En("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};hc.prototype.isMatrix3=!0;var Ye=hc,Jo=new Ye,Hc=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wc=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tu(){let i={enabled:!0,workingColorSpace:vi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ft&&(s.r=Gn(s.r),s.g=Gn(s.g),s.b=Gn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$n?Us:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vi]:{primaries:e,whitePoint:n,transfer:Us,toXYZ:Hc,fromXYZ:Wc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:Hc,fromXYZ:Wc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),i}var it=Tu();function Gn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fi,fa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Fi===void 0&&(Fi=es("canvas")),Fi.width=e.width,Fi.height=e.height;let s=Fi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Fi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=es("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gn(t[n]/255)*255):t[n]=Gn(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wu=0,ns=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=_s(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($o(s[a].image)):r.push($o(s[a]))}else r=$o(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function $o(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var Au=0,Ko=new P,Gt=class i extends Cn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=An,s=An,r=Lt,a=Ci,o=Mn,l=$t,c=i.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=_s(),this.name="",this.source=new ns(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ko).x}get height(){return this.source.getSize(Ko).y}get depth(){return this.source.getSize(Ko).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ca:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ca:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=Hl;Gt.DEFAULT_ANISOTROPY=1;var uc=class uc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=st(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,S=(f+1)/2,E=(g+1)/2,T=(h+u)/4,_=(d+x)/4,M=(m+p)/4;return A>S&&A>E?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=T/n,r=_/n):S>E?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=T/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=_/r,s=M/r),this.set(n,s,r,t),this}let b=Math.sqrt((p-m)*(p-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(p-m)/b,this.y=(d-x)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};uc.prototype.isVector4=!0;var ht=uc,pa=class extends Cn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Gt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Lt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ns(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends pa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fs=class extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ma=class extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ga=class Ga{constructor(e,t,n,s,r,a,o,l,c,h,d,u,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,f,m,x,p)}set(e,t,n,s,r,a,o,l,c,h,d,u,f,m,x,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ga().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Oi.setFromMatrixColumn(e,0).length(),r=1/Oi.setFromMatrixColumn(e,1).length(),a=1/Oi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,m=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,m=c*h,x=c*d;t[0]=u+x*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,m=c*h,x=c*d;t[0]=u-x*o,t[4]=-a*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,m=o*h,x=o*d;t[0]=l*h,t[4]=m*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=x-u*d,t[8]=m*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+m,t[10]=u-x*d}else if(e.order==="XZY"){let u=a*l,f=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=a*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Eu,e,Ru)}lookAt(e,t,n){let s=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),Qn.crossVectors(n,Kt),Qn.lengthSq()===0&&(Math.abs(n.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),Qn.crossVectors(n,Kt)),Qn.normalize(),br.crossVectors(Kt,Qn),s[0]=Qn.x,s[4]=br.x,s[8]=Kt.x,s[1]=Qn.y,s[5]=br.y,s[9]=Kt.y,s[2]=Qn.z,s[6]=br.z,s[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],x=n[6],p=n[10],g=n[14],b=n[3],A=n[7],S=n[11],E=n[15],T=s[0],_=s[4],M=s[8],I=s[12],R=s[1],D=s[5],F=s[9],L=s[13],O=s[2],G=s[6],X=s[10],z=s[14],K=s[3],W=s[7],Q=s[11],fe=s[15];return r[0]=a*T+o*R+l*O+c*K,r[4]=a*_+o*D+l*G+c*W,r[8]=a*M+o*F+l*X+c*Q,r[12]=a*I+o*L+l*z+c*fe,r[1]=h*T+d*R+u*O+f*K,r[5]=h*_+d*D+u*G+f*W,r[9]=h*M+d*F+u*X+f*Q,r[13]=h*I+d*L+u*z+f*fe,r[2]=m*T+x*R+p*O+g*K,r[6]=m*_+x*D+p*G+g*W,r[10]=m*M+x*F+p*X+g*Q,r[14]=m*I+x*L+p*z+g*fe,r[3]=b*T+A*R+S*O+E*K,r[7]=b*_+A*D+S*G+E*W,r[11]=b*M+A*F+S*X+E*Q,r[15]=b*I+A*L+S*z+E*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],x=e[7],p=e[11],g=e[15],b=l*f-c*u,A=o*f-c*d,S=o*u-l*d,E=a*f-c*h,T=a*u-l*h,_=a*d-o*h;return t*(x*b-p*A+g*S)-n*(m*b-p*E+g*T)+s*(m*A-x*E+g*_)-r*(m*S-x*T+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],x=e[13],p=e[14],g=e[15],b=t*o-n*a,A=t*l-s*a,S=t*c-r*a,E=n*l-s*o,T=n*c-r*o,_=s*c-r*l,M=h*x-d*m,I=h*p-u*m,R=h*g-f*m,D=d*p-u*x,F=d*g-f*x,L=u*g-f*p,O=b*L-A*F+S*D+E*R-T*I+_*M;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/O;return e[0]=(o*L-l*F+c*D)*G,e[1]=(s*F-n*L-r*D)*G,e[2]=(x*_-p*T+g*E)*G,e[3]=(u*T-d*_-f*E)*G,e[4]=(l*R-a*L-c*I)*G,e[5]=(t*L-s*R+r*I)*G,e[6]=(p*S-m*_-g*A)*G,e[7]=(h*_-u*S+f*A)*G,e[8]=(a*F-o*R+c*M)*G,e[9]=(n*R-t*F-r*M)*G,e[10]=(m*T-x*S+g*b)*G,e[11]=(d*S-h*T-f*b)*G,e[12]=(o*I-a*D-l*M)*G,e[13]=(t*D-n*I+s*M)*G,e[14]=(x*A-m*E-p*b)*G,e[15]=(h*E-d*A+u*b)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,x=a*h,p=a*d,g=o*d,b=l*c,A=l*h,S=l*d,E=n.x,T=n.y,_=n.z;return s[0]=(1-(x+g))*E,s[1]=(f+S)*E,s[2]=(m-A)*E,s[3]=0,s[4]=(f-S)*T,s[5]=(1-(u+g))*T,s[6]=(p+b)*T,s[7]=0,s[8]=(m+A)*_,s[9]=(p-b)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Oi.set(s[0],s[1],s[2]).length(),o=Oi.set(s[4],s[5],s[6]).length(),l=Oi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),dn.copy(this);let c=1/a,h=1/o,d=1/l;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=d,dn.elements[9]*=d,dn.elements[10]*=d,t.setFromRotationMatrix(dn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=on,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===on)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ji)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=on,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===on)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===ji)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ga.prototype.isMatrix4=!0;var rt=Ga,Oi=new P,dn=new rt,Eu=new P(0,0,0),Ru=new P(1,1,1),Qn=new P,br=new P,Kt=new P,Xc=new rt,qc=new Dt,xn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qc.setFromEuler(this),this.setFromQuaternion(qc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var Os=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cu=0,Yc=new P,Bi=new Dt,On=new rt,Tr=new P,Ts=new P,Iu=new P,Pu=new Dt,Zc=new P(1,0,0),Jc=new P(0,1,0),$c=new P(0,0,1),Kc={type:"added"},Lu={type:"removed"},zi={type:"childadded",child:null},Qo={type:"childremoved",child:null},jo=!0,el=!0,Ht=class i extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new xn,n=new Dt,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new Ye}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=jo,this.matrixWorldAutoUpdate=el,this.matrixWorldNeedsUpdate=!1,this.layers=new Os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.premultiply(Bi),this}rotateX(e){return this.rotateOnAxis(Zc,e)}rotateY(e){return this.rotateOnAxis(Jc,e)}rotateZ(e){return this.rotateOnAxis($c,e)}translateOnAxis(e,t){return Yc.copy(e).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zc,e)}translateY(e){return this.translateOnAxis(Jc,e)}translateZ(e){return this.translateOnAxis($c,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tr.copy(e):Tr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Ts,Tr,this.up):On.lookAt(Tr,Ts,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),Bi.setFromRotationMatrix(On),this.quaternion.premultiply(Bi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kc),zi.child=e,this.dispatchEvent(zi),zi.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lu),Qo.child=e,this.dispatchEvent(Qo),Qo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kc),zi.child=e,this.dispatchEvent(zi),zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,e,Iu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,Pu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return En('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){En('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return En('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),el}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){En('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),el=e}};Ht.DEFAULT_UP=new P(0,1,0);var Vt=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},Du={type:"move"},is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Du)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fn={h:0,s:0,l:0},pi={h:0,s:0,l:0};function tl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=Mu(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=tl(a,r,e+1/3),this.g=tl(a,r,e),this.b=tl(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=jt){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let n=ch[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gn(e.r),this.g=Gn(e.g),this.b=Gn(e.b),this}copyLinearToSRGB(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return it.workingToColorSpace(zt.copy(this),e),Math.round(st(zt.r*255,0,255))*65536+Math.round(st(zt.g*255,0,255))*256+Math.round(st(zt.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(zt.copy(this),t);let n=zt.r,s=zt.g,r=zt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=jt){it.workingToColorSpace(zt.copy(this),e);let t=zt.r,n=zt.g,s=zt.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(fn),this.setHSL(fn.h+e,fn.s+t,fn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fn),e.getHSL(pi),fn.s===0&&(fn.h=pi.h),pi.s===0&&(pi.h=fn.h);let n=Yo(fn.h,pi.h,t),s=Yo(fn.s,pi.s,t),r=Yo(fn.l,pi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zt=new Be;Be.NAMES=ch;var yi=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pn=new P,Bn=new P,nl=new P,zn=new P,ki=new P,Vi=new P,Qc=new P,il=new P,sl=new P,rl=new P,al=new ht,ol=new ht,ll=new ht,Bs=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),pn.subVectors(e,t),s.cross(pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){pn.subVectors(s,t),Bn.subVectors(n,t),nl.subVectors(e,t);let a=pn.dot(pn),o=pn.dot(Bn),l=pn.dot(nl),c=Bn.dot(Bn),h=Bn.dot(nl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zn.x),l.addScaledVector(a,zn.y),l.addScaledVector(o,zn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return al.setScalar(0),ol.setScalar(0),ll.setScalar(0),al.fromBufferAttribute(e,t),ol.fromBufferAttribute(e,n),ll.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(al,r.x),a.addScaledVector(ol,r.y),a.addScaledVector(ll,r.z),a}static isFrontFacing(e,t,n,s){return pn.subVectors(n,t),Bn.subVectors(e,t),pn.cross(Bn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),pn.cross(Bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ki.subVectors(s,n),Vi.subVectors(r,n),il.subVectors(e,n);let l=ki.dot(il),c=Vi.dot(il);if(l<=0&&c<=0)return t.copy(n);sl.subVectors(e,s);let h=ki.dot(sl),d=Vi.dot(sl);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(ki,a);rl.subVectors(e,r);let f=ki.dot(rl),m=Vi.dot(rl);if(m>=0&&f<=m)return t.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Vi,o);let p=h*m-f*d;if(p<=0&&d-h>=0&&f-m>=0)return Qc.subVectors(r,s),o=(d-h)/(d-h+(f-m)),t.copy(s).addScaledVector(Qc,o);let g=1/(p+x+u);return a=x*g,o=u*g,t.copy(n).addScaledVector(ki,a).addScaledVector(Vi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},In=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mn):mn.fromBufferAttribute(r,a),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wr.copy(n.boundingBox)),wr.applyMatrix4(e.matrixWorld),this.union(wr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ws),Ar.subVectors(this.max,ws),Gi.subVectors(e.a,ws),Hi.subVectors(e.b,ws),Wi.subVectors(e.c,ws),!cl(Nu,Gi,Hi,Wi,Ar)))return!1;jn.subVectors(Hi,Gi),ei.subVectors(Wi,Hi),mi.subVectors(Gi,Wi);let t=[0,-jn.z,jn.y,0,-ei.z,ei.y,0,-mi.z,mi.y,jn.z,0,-jn.x,ei.z,0,-ei.x,mi.z,0,-mi.x,-jn.y,jn.x,0,-ei.y,ei.x,0,-mi.y,mi.x,0];return cl(t,Gi,Hi,Wi,Ar)?(Er.crossVectors(jn,ei),t=[Er.x,Er.y,Er.z],cl(t,Gi,Hi,Wi,Ar)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},kn=[new P,new P,new P,new P,new P,new P,new P,new P],mn=new P,wr=new In,Gi=new P,Hi=new P,Wi=new P,jn=new P,ei=new P,mi=new P,ws=new P,Ar=new P,Er=new P,gi=new P,Nu=[1,0,0,0,1,0,0,0,1];function cl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){gi.fromArray(i,r);let o=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),l=e.dot(gi),c=t.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var At=new P,Rr=new ce,Uu=0,Yt=class extends Cn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Uu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sh,this.updateRanges=[],this.gpuType=Zt,this.version=0,this._normalizationScale=e!==void 0?nc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Rr.fromBufferAttribute(this,t),Rr.applyMatrix3(e),this.setXY(t,Rr.x,Rr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Su(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):bu(e,this.array)}};var ss=class extends Yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var rs=class extends Yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $e=class extends Yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fu=new In,As=new P,hl=new P,Hn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Fu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;As.subVectors(e,this.center);let t=As.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(As,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(As.copy(e.center).add(hl)),this.expandByPoint(As.copy(e.center).sub(hl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ou=0,an=new rt,ul=new Ht,Xi=new P,Qt=new In,Es=new In,Tn=new P,Cr=new P,Ir=new P,pt=class i extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xu(e)?rs:ss)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return ul.lookAt(e),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Qt.setFromBufferAttribute(r),this.morphTargetsRelative?(Cr.addVectors(this.boundingBox.min,Qt.min),Ir.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(Cr),this.boundingBox.expandByPoint(Ir)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Es.setFromBufferAttribute(o),this.morphTargetsRelative?(Cr.addVectors(Qt.min,Es.min),Ir.addVectors(Qt.max,Es.max),Qt.expandByPoint(Cr),Qt.expandByPoint(Ir)):(Qt.expandByPoint(Es.min),Qt.expandByPoint(Es.max))}Qt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Tn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Tn.fromBufferAttribute(o,c),l&&(Xi.fromBufferAttribute(e,c),Tn.add(Xi)),s=Math.max(s,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new P,l[I]=new P;let h=new P,d=new P,u=new P,f=new ce,m=new ce,x=new ce,p=new P,g=new P;function b(I,R,D){c[I]=c[R]=c[D]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,D),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,R),x.fromBufferAttribute(r,D),d.sub(h),u.sub(h),m.sub(f),x.sub(f);let F=1/(m.x*x.y-x.x*m.y);isFinite(F)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(F),g.copy(u).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(F),o[I].add(p),o[R].add(p),o[D].add(p),l[I].add(g),l[R].add(g),l[D].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let I=0,R=A.length;I<R;++I){let D=A[I],F=D.start,L=D.count;for(let O=F,G=Math.min(e.count,F+L);O<G;O+=3)b(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let S=new P,E=new P,T=new P,_=new P;function M(I){T.fromBufferAttribute(s,I),_.copy(T);let R=o[I];S.copy(R),S.sub(T.multiplyScalar(T.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(_.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(_,S).normalize()),E.crossVectors(_,R);let F=E.dot(l[I])<0?-1:1;a.setXYZW(I,S.x,S.y,S.z,F)}for(let I=0,R=n.count;I<R;++I)c[I]&&M(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,d=new P;if(e)for(let u=0,f=e.count;u<f;u+=3){let m=e.getX(u+0),x=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tn.fromBufferAttribute(e,t),Tn.normalize(),e.setXYZ(t,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)u[m++]=c[f++]}return new Yt(u,h,d)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var dl=new P,Bu=new P,zu=new Ye,gn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=dl.subVectors(n,t).cross(Bu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(dl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zu.getNormalMatrix(e),s=this.coplanarPoint(dl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ku=0,Wn=class extends Cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=ms,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nl,this.blendDst=Ul,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Q1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ea,this.stencilZFail=ea,this.stencilZPass=ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new gn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Vn=new P,fl=new P,Pr=new P,Lr=new P,zs=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vn.copy(this.origin).addScaledVector(this.direction,t),Vn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){fl.copy(e).add(t).multiplyScalar(.5),Pr.copy(t).sub(e).normalize(),Lr.copy(this.origin).sub(fl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Pr),o=Lr.dot(this.direction),l=-Lr.dot(Pr),c=Lr.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(fl).addScaledVector(Pr,u),f}intersectSphere(e,t){if(e.radius<0)return null;Vn.subVectors(e.center,this.origin);let n=Vn.dot(this.direction),s=Vn.dot(Vn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Vn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,m=t.x-a.x,x=t.y-a.y,p=t.z-a.z,g=n.x-a.x,b=n.y-a.y,A=n.z-a.z,S=Math.abs(l),E=Math.abs(c),T=Math.abs(h),_,M,I,R,D,F,L,O,G,X,z,K;if(S>=E&&S>=T?(I=l,F=d,G=m,K=g,l>=0?(_=c,M=h,R=u,D=f,L=x,O=p,X=b,z=A):(_=h,M=c,R=f,D=u,L=p,O=x,X=A,z=b)):E>=T?(I=c,F=u,G=x,K=b,c>=0?(_=h,M=l,R=f,D=d,L=p,O=m,X=A,z=g):(_=l,M=h,R=d,D=f,L=m,O=p,X=g,z=A)):(I=h,F=f,G=p,K=A,h>=0?(_=l,M=c,R=d,D=u,L=m,O=x,X=g,z=b):(_=c,M=l,R=u,D=d,L=x,O=m,X=b,z=g)),I===0)return null;let W=_/I,Q=M/I,fe=1/I,Te=R-W*F,qe=D-Q*F,Z=L-W*G,ae=O-Q*G,Re=X-W*K,Fe=z-Q*K,ee=Re*ae-Fe*Z,oe=Te*Fe-qe*Re,et=Z*qe-ae*Te;if(s){if(ee<0||oe<0||et<0)return null}else if((ee<0||oe<0||et<0)&&(ee>0||oe>0||et>0))return null;let Ee=ee+oe+et;if(Ee===0)return null;let be=fe*(ee*F+oe*G+et*K);return(Ee>0?be<0:be>0)?null:this.at(be/Ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},as=class extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Ha,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},jc=new rt,_i=new zs,Dr=new Hn,e1=new P,Nr=new P,Ur=new P,Fr=new P,t1=new P,n1=new P,i1=new P,Or=new ce,Br=new ce,zr=new ce,pl=new ht,kr=new ht,s1=new P,Vr=new P,ut=class extends Ht{constructor(e=new pt,t=new as){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){kr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(pl.fromBufferAttribute(a[c],t),o?kr.addScaledVector(pl,d):kr.addScaledVector(pl.sub(n),d))}n.add(kr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(r),_i.copy(e.ray).recast(e.near),!(Dr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(Dr,e1)===null||_i.origin.distanceToSquared(e1)>(e.far-e.near)**2))&&(jc.copy(r).invert(),_i.copy(e.ray).applyMatrix4(jc),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=a[p.materialIndex],b=Math.max(p.start,f.start),A=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let S=b,E=A;S<E;S+=3){let T=o.getX(S),_=o.getX(S+1),M=o.getX(S+2);s=Gr(this,g,e,n,c,h,d,T,_,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let b=o.getX(p),A=o.getX(p+1),S=o.getX(p+2);s=Gr(this,a,e,n,c,h,d,b,A,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=a[p.materialIndex],b=Math.max(p.start,f.start),A=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let S=b,E=A;S<E;S+=3){let T=S,_=S+1,M=S+2;s=Gr(this,g,e,n,c,h,d,T,_,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let b=p,A=p+1,S=p+2;s=Gr(this,a,e,n,c,h,d,b,A,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Vu(i,e,t,n,s,r,a,o){let l;if(e.side===Nt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===oi,o),l===null)return null;Vr.copy(o),Vr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Vr);return c<t.near||c>t.far?null:{distance:c,point:Vr.clone(),object:i}}function Gr(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Nr),i.getVertexAttribute("position",l,Ur),i.getVertexAttribute("position",c,Fr);let h=Vu(i,e,t,n,Nr,Ur,Fr,s1);if(h){let d=new P;Bs.getBarycoord(s1,Nr,Ur,Fr,d),s&&(i.getVertexAttribute("uv",o,Or),i.getVertexAttribute("uv",l,Br),i.getVertexAttribute("uv",c,zr),h.uv=new ce().addScaledVector(Or,d.x).addScaledVector(Br,d.y).addScaledVector(zr,d.z)),r&&(i.getVertexAttribute("uv1",o,Or),i.getVertexAttribute("uv1",l,Br),i.getVertexAttribute("uv1",c,zr),h.uv1=new ce().addScaledVector(Or,d.x).addScaledVector(Br,d.y).addScaledVector(zr,d.z)),a&&(i.getVertexAttribute("normal",o,t1),i.getVertexAttribute("normal",l,n1),i.getVertexAttribute("normal",c,i1),h.normal=new P().addScaledVector(t1,d.x).addScaledVector(n1,d.y).addScaledVector(i1,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new P,materialIndex:0};Bs.getNormal(Nr,Ur,Fr,u.normal),h.face=u,h.barycoord=d}return h}var ks=class extends Gt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=St,h=St,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var os=class extends Yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qi=new rt,r1=new rt,Hr=[],a1=new In,Gu=new rt,Rs=new ut,Cs=new Hn,Mi=class extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qi),a1.copy(e.boundingBox).applyMatrix4(qi),this.boundingBox.union(a1)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qi),Cs.copy(e.boundingSphere).applyMatrix4(qi),this.boundingSphere.union(Cs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cs.copy(this.boundingSphere),Cs.applyMatrix4(n),e.ray.intersectsSphere(Cs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qi),r1.multiplyMatrices(n,qi),Rs.matrixWorld=r1,Rs.raycast(e,Hr);for(let a=0,o=Hr.length;a<o;a++){let l=Hr[a];l.instanceId=r,l.object=this,t.push(l)}Hr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ks(new Float32Array(s*this.count),s,this.count,Za,Zt));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},xi=new Hn,Hu=new ce(.5,.5),Wr=new P,ni=class{constructor(e=new gn,t=new gn,n=new gn,s=new gn,r=new gn,a=new gn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=on,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],x=r[9],p=r[10],g=r[11],b=r[12],A=r[13],S=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,g-m,E-b).normalize(),s[1].setComponents(c+a,f+h,g+m,E+b).normalize(),s[2].setComponents(c+o,f+d,g+x,E+A).normalize(),s[3].setComponents(c-o,f-d,g-x,E-A).normalize(),n)s[4].setComponents(l,u,p,S).normalize(),s[5].setComponents(c-l,f-u,g-p,E-S).normalize();else if(s[4].setComponents(c-l,f-u,g-p,E-S).normalize(),t===on)s[5].setComponents(c+l,f+u,g+p,E+S).normalize();else if(t===ji)s[5].setComponents(l,u,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(e){xi.center.set(0,0,0);let t=Hu.distanceTo(e.center);return xi.radius=.7071067811865476+t,xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Wr.x=s.normal.x>0?e.max.x:e.min.x,Wr.y=s.normal.y>0?e.max.y:e.min.y,Wr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},o1=new rt,ga=class i{constructor(){this.coordinateSystem=on,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];o1.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ni),n[s].setFromProjectionMatrix(o1,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ni),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ls=class extends Wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},_a=new P,xa=new P,l1=new rt,Is=new zs,Xr=new Hn,ml=new P,c1=new P,va=class extends Ht{constructor(e=new pt,t=new ls){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)_a.fromBufferAttribute(t,s-1),xa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=_a.distanceTo(xa);e.setAttribute("lineDistance",new $e(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(s),Xr.radius+=r,e.ray.intersectsSphere(Xr)===!1)return;l1.copy(s).invert(),Is.copy(e.ray).applyMatrix4(l1);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=f,p=m-1;x<p;x+=c){let g=h.getX(x),b=h.getX(x+1),A=qr(this,e,Is,l,g,b,x);A&&t.push(A)}if(this.isLineLoop){let x=h.getX(m-1),p=h.getX(f),g=qr(this,e,Is,l,x,p,m-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=f,p=m-1;x<p;x+=c){let g=qr(this,e,Is,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=qr(this,e,Is,l,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function qr(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(_a.fromBufferAttribute(o,s),xa.fromBufferAttribute(o,r),t.distanceSqToSegment(_a,xa,ml,c1)>n)return;ml.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ml);if(!(c<e.near||c>e.far))return{distance:c,point:c1.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var h1=new P,u1=new P,Vs=class extends va{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)h1.fromBufferAttribute(t,s),u1.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+h1.distanceTo(u1);e.setAttribute("lineDistance",new $e(n,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Gs=class extends Gt{constructor(e=[],t=Jn,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hs=class extends Gt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xn=class extends Gt{constructor(e,t,n=vn,s,r,a,o=St,l=St,c,h=Rn,d=1){if(h!==Rn&&h!==Ln)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ns(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ws=class extends Xn{constructor(e,t=vn,n=Jn,s,r,a=St,o=St,l,c=Rn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xs=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qn=class i extends pt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(d,2));function m(x,p,g,b,A,S,E,T,_,M,I){let R=S/_,D=E/M,F=S/2,L=E/2,O=T/2,G=_+1,X=M+1,z=0,K=0,W=new P;for(let Q=0;Q<X;Q++){let fe=Q*D-L;for(let Te=0;Te<G;Te++){let qe=Te*R-F;W[x]=qe*b,W[p]=fe*A,W[g]=O,c.push(W.x,W.y,W.z),W[x]=0,W[p]=0,W[g]=T>0?1:-1,h.push(W.x,W.y,W.z),d.push(Te/_),d.push(1-Q/M),z+=1}}for(let Q=0;Q<M;Q++)for(let fe=0;fe<_;fe++){let Te=u+fe+G*Q,qe=u+fe+G*(Q+1),Z=u+(fe+1)+G*(Q+1),ae=u+(fe+1)+G*Q;l.push(Te,qe,ae),l.push(qe,Z,ae),K+=6}o.addGroup(f,K,I),f+=K,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var qs=class i extends pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new P,h=new ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(o,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},cs=class i extends pt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,x=[],p=n/2,g=0;b(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new $e(d,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(f,2));function b(){let S=new P,E=new P,T=0,_=(t-e)/n;for(let M=0;M<=r;M++){let I=[],R=M/r,D=R*(t-e)+e;for(let F=0;F<=s;F++){let L=F/s,O=L*l+o,G=Math.sin(O),X=Math.cos(O);E.x=D*G,E.y=-R*n+p,E.z=D*X,d.push(E.x,E.y,E.z),S.set(G,_,X).normalize(),u.push(S.x,S.y,S.z),f.push(L,1-R),I.push(m++)}x.push(I)}for(let M=0;M<s;M++)for(let I=0;I<r;I++){let R=x[I][M],D=x[I+1][M],F=x[I+1][M+1],L=x[I][M+1];(e>0||I!==0)&&(h.push(R,D,L),T+=3),(t>0||I!==r-1)&&(h.push(D,F,L),T+=3)}c.addGroup(g,T,0),g+=T}function A(S){let E=m,T=new ce,_=new P,M=0,I=S===!0?e:t,R=S===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,p*R,0),u.push(0,R,0),f.push(.5,.5),m++;let D=m;for(let F=0;F<=s;F++){let O=F/s*l+o,G=Math.cos(O),X=Math.sin(O);_.x=I*X,_.y=p*R,_.z=I*G,d.push(_.x,_.y,_.z),u.push(0,R,0),T.x=G*.5+.5,T.y=X*.5*R+.5,f.push(T.x,T.y),m++}for(let F=0;F<s;F++){let L=E+F,O=D+F;S===!0?h.push(O,O+1,L):h.push(O+1,O,L),M+=3}c.addGroup(g,M,S===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Si=class i extends cs{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ce:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],a=[],o=new P,l=new rt;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(st(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(st(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},hs=class extends tn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ya=class extends hs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ic(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var d1=new P,f1=new P,gl=new ic,_l=new ic,xl=new ic,Ma=class extends tn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(f1.subVectors(s[0],s[1]).add(s[0]),c=f1);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(d1.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=d1),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),gl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,x,p),_l.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,x,p),xl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(gl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),_l.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),xl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(gl.calc(l),_l.calc(l),xl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function p1(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Wu(i,e){let t=1-i;return t*t*e}function Xu(i,e){return 2*(1-i)*i*e}function qu(i,e){return i*i*e}function Ls(i,e,t,n){return Wu(i,e)+Xu(i,t)+qu(i,n)}function Yu(i,e){let t=1-i;return t*t*t*e}function Zu(i,e){let t=1-i;return 3*t*t*i*e}function Ju(i,e){return 3*(1-i)*i*i*e}function $u(i,e){return i*i*i*e}function Ds(i,e,t,n,s){return Yu(i,e)+Zu(i,t)+Ju(i,n)+$u(i,s)}var Ys=class extends tn{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ds(e,s.x,r.x,a.x,o.x),Ds(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sa=class extends tn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ds(e,s.x,r.x,a.x,o.x),Ds(e,s.y,r.y,a.y,o.y),Ds(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zs=class extends tn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends tn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Js=class extends tn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ls(e,s.x,r.x,a.x),Ls(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends tn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ls(e,s.x,r.x,a.x),Ls(e,s.y,r.y,a.y),Ls(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$s=class extends tn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(p1(o,l.x,c.x,h.x,d.x),p1(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ce().fromArray(s))}return this}},Tl=Object.freeze({__proto__:null,ArcCurve:ya,CatmullRomCurve3:Ma,CubicBezierCurve:Ys,CubicBezierCurve3:Sa,EllipseCurve:hs,LineCurve:Zs,LineCurve3:ba,QuadraticBezierCurve:Js,QuadraticBezierCurve3:Ta,SplineCurve:$s}),wa=class extends tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Tl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},bi=class extends wa{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Zs(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Js(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Ys(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new $s(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new hs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Yn=class extends bi{constructor(e){super(e),this.uuid=_s(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new bi().fromJSON(s))}return this}};function Ku(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=hh(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=nd(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<s;u+=t){let f=i[u],m=i[u+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Ks(r,a,t,o,l,c,0),a}function hh(i,e,t,n,s){let r;if(s===fd(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=m1(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=m1(a/n|0,i[a],i[a+1],r);return r&&us(r,r.next)&&(js(r),r=r.next),r}function Ti(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(us(t,t.next)||Mt(t.prev,t,t.next)===0)){if(js(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ks(i,e,t,n,s,r,a){if(!i)return;!a&&r&&od(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ju(i,n,s,r):Qu(i)){e.push(l.i,i.i,c.i),js(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ed(Ti(i),e),Ks(i,e,t,n,s,r,2)):a===2&&td(i,e,t,n,s,r):Ks(Ti(i),e,t,n,s,r,1);break}}}function Qu(i){let e=i.prev,t=i,n=i.next;if(Mt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&Ps(s,o,r,l,a,c,m.x,m.y)&&Mt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ju(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Mt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),m=Math.min(h,d,u),x=Math.max(o,l,c),p=Math.max(h,d,u),g=wl(f,m,e,t,n),b=wl(x,p,e,t,n),A=i.prevZ,S=i.nextZ;for(;A&&A.z>=g&&S&&S.z<=b;){if(A.x>=f&&A.x<=x&&A.y>=m&&A.y<=p&&A!==s&&A!==a&&Ps(o,h,l,d,c,u,A.x,A.y)&&Mt(A.prev,A,A.next)>=0||(A=A.prevZ,S.x>=f&&S.x<=x&&S.y>=m&&S.y<=p&&S!==s&&S!==a&&Ps(o,h,l,d,c,u,S.x,S.y)&&Mt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;A&&A.z>=g;){if(A.x>=f&&A.x<=x&&A.y>=m&&A.y<=p&&A!==s&&A!==a&&Ps(o,h,l,d,c,u,A.x,A.y)&&Mt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;S&&S.z<=b;){if(S.x>=f&&S.x<=x&&S.y>=m&&S.y<=p&&S!==s&&S!==a&&Ps(o,h,l,d,c,u,S.x,S.y)&&Mt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function ed(i,e){let t=i;do{let n=t.prev,s=t.next.next;!us(n,s)&&dh(n,t,t.next,s)&&Qs(n,s)&&Qs(s,n)&&(e.push(n.i,t.i,s.i),js(t),js(t.next),t=i=s),t=t.next}while(t!==i);return Ti(t)}function td(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&hd(a,o)){let l=fh(a,o);a=Ti(a,a.next),l=Ti(l,l.next),Ks(a,e,t,n,s,r,0),Ks(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function nd(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=hh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(cd(c))}s.sort(id);for(let r=0;r<s.length;r++)t=sd(s[r],t);return t}function id(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function sd(i,e){let t=rd(i,e);if(!t)return e;let n=fh(t,i);return Ti(n,n.next),Ti(t,t.next)}function rd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(us(i,t))return t;do{if(us(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&uh(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Qs(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&ad(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function ad(i,e){return Mt(i.prev,i,e.prev)<0&&Mt(e.next,i,i.next)<0}function od(i,e,t,n){let s=i;do s.z===0&&(s.z=wl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ld(s)}function ld(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function wl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function cd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function uh(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ps(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&uh(i,e,t,n,s,r,a,o)}function hd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ud(i,e)&&(Qs(i,e)&&Qs(e,i)&&dd(i,e)&&(Mt(i.prev,i,e.prev)||Mt(i,e.prev,e))||us(i,e)&&Mt(i.prev,i,i.next)>0&&Mt(e.prev,e,e.next)>0)}function Mt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function us(i,e){return i.x===e.x&&i.y===e.y}function dh(i,e,t,n){let s=Zr(Mt(i,e,t)),r=Zr(Mt(i,e,n)),a=Zr(Mt(t,n,i)),o=Zr(Mt(t,n,e));return!!(s!==r&&a!==o||s===0&&Yr(i,t,e)||r===0&&Yr(i,n,e)||a===0&&Yr(t,i,n)||o===0&&Yr(t,e,n))}function Yr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Zr(i){return i>0?1:i<0?-1:0}function ud(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&dh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Qs(i,e){return Mt(i.prev,i,i.next)<0?Mt(i,e,i.next)>=0&&Mt(i,i.prev,e)>=0:Mt(i,e,i.prev)<0||Mt(i,i.next,e)<0}function dd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function fh(i,e){let t=Al(i.i,i.x,i.y),n=Al(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function m1(i,e,t,n){let s=Al(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function js(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Al(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fd(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var El=class{static triangulate(e,t,n=2){return Ku(e,t,n)}},_n=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];g1(e),_1(n,e);let a=e.length;t.forEach(g1);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,_1(n,t[l]);let o=El.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function g1(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function _1(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ii=class i extends pt{constructor(e=new Yn([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new $e(s,3)),this.setAttribute("uv",new $e(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:pd,A,S=!1,E,T,_,M;if(g){A=g.getSpacedPoints(h),S=!0,u=!1;let q=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,q),T=new P,_=new P,M=new P}u||(p=0,f=0,m=0,x=0);let I=o.extractPoints(c),R=I.shape,D=I.holes;!_n.isClockWise(R)&&(R=R.reverse());for(let q=0,re=D.length;q<re;q++){let se=D[q];_n.isClockWise(se)&&(D[q]=se.reverse())}function L(q){let se=10000000000000001e-36,we=q[0];for(let ue=1;ue<=q.length;ue++){let Ve=ue%q.length,Ce=q[Ve],Ze=Ce.x-we.x,tt=Ce.y-we.y,ot=Ze*Ze+tt*tt,N=Math.max(Math.abs(Ce.x),Math.abs(Ce.y),Math.abs(we.x),Math.abs(we.y)),xt=se*N*N;if(ot<=xt){q.splice(Ve,1),ue--;continue}we=Ce}}L(R),D.forEach(L);let O=D.length,G=R;for(let q=0;q<O;q++){let re=D[q];R=R.concat(re)}function X(q,re,se){return re||Ge("ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(re,se)}let z=R.length;function K(q,re,se){let we,ue,Ve,Ce=q.x-re.x,Ze=q.y-re.y,tt=se.x-q.x,ot=se.y-q.y,N=Ce*Ce+Ze*Ze,xt=Ce*ot-Ze*tt;if(Math.abs(xt)>Number.EPSILON){let Je=Math.sqrt(N),lt=Math.sqrt(tt*tt+ot*ot),de=re.x-Ze/Je,gt=re.y+Ce/Je,Ie=se.x-ot/lt,ze=se.y+tt/lt,w=((Ie-de)*ot-(ze-gt)*tt)/(Ce*ot-Ze*tt);we=de+Ce*w-q.x,ue=gt+Ze*w-q.y;let v=we*we+ue*ue;if(v<=2)return new ce(we,ue);Ve=Math.sqrt(v/2)}else{let Je=!1;Ce>Number.EPSILON?tt>Number.EPSILON&&(Je=!0):Ce<-Number.EPSILON?tt<-Number.EPSILON&&(Je=!0):Math.sign(Ze)===Math.sign(ot)&&(Je=!0),Je?(we=-Ze,ue=Ce,Ve=Math.sqrt(N)):(we=Ce,ue=Ze,Ve=Math.sqrt(N/2))}return new ce(we/Ve,ue/Ve)}let W=[];for(let q=0,re=G.length,se=re-1,we=q+1;q<re;q++,se++,we++)se===re&&(se=0),we===re&&(we=0),W[q]=K(G[q],G[se],G[we]);let Q=[],fe,Te=W.concat();for(let q=0,re=O;q<re;q++){let se=D[q];fe=[];for(let we=0,ue=se.length,Ve=ue-1,Ce=we+1;we<ue;we++,Ve++,Ce++)Ve===ue&&(Ve=0),Ce===ue&&(Ce=0),fe[we]=K(se[we],se[Ve],se[Ce]);Q.push(fe),Te=Te.concat(fe)}let qe;if(p===0)qe=_n.triangulateShape(G,D);else{let q=[],re=[];for(let se=0;se<p;se++){let we=se/p,ue=f*Math.cos(we*Math.PI/2),Ve=m*Math.sin(we*Math.PI/2)+x;for(let Ce=0,Ze=G.length;Ce<Ze;Ce++){let tt=X(G[Ce],W[Ce],Ve);oe(tt.x,tt.y,-ue),we===0&&q.push(tt)}for(let Ce=0,Ze=O;Ce<Ze;Ce++){let tt=D[Ce];fe=Q[Ce];let ot=[];for(let N=0,xt=tt.length;N<xt;N++){let Je=X(tt[N],fe[N],Ve);oe(Je.x,Je.y,-ue),we===0&&ot.push(Je)}we===0&&re.push(ot)}}qe=_n.triangulateShape(q,re)}let Z=qe.length,ae=m+x;for(let q=0;q<z;q++){let re=u?X(R[q],Te[q],ae):R[q];S?(_.copy(E.normals[0]).multiplyScalar(re.x),T.copy(E.binormals[0]).multiplyScalar(re.y),M.copy(A[0]).add(_).add(T),oe(M.x,M.y,M.z)):oe(re.x,re.y,0)}for(let q=1;q<=h;q++)for(let re=0;re<z;re++){let se=u?X(R[re],Te[re],ae):R[re];S?(_.copy(E.normals[q]).multiplyScalar(se.x),T.copy(E.binormals[q]).multiplyScalar(se.y),M.copy(A[q]).add(_).add(T),oe(M.x,M.y,M.z)):oe(se.x,se.y,d/h*q)}for(let q=p-1;q>=0;q--){let re=q/p,se=f*Math.cos(re*Math.PI/2),we=m*Math.sin(re*Math.PI/2)+x;for(let ue=0,Ve=G.length;ue<Ve;ue++){let Ce=X(G[ue],W[ue],we);oe(Ce.x,Ce.y,d+se)}for(let ue=0,Ve=D.length;ue<Ve;ue++){let Ce=D[ue];fe=Q[ue];for(let Ze=0,tt=Ce.length;Ze<tt;Ze++){let ot=X(Ce[Ze],fe[Ze],we);S?oe(ot.x,ot.y+A[h-1].y,A[h-1].x+se):oe(ot.x,ot.y,d+se)}}}Re(),Fe();function Re(){let q=s.length/3;if(u){let re=0,se=z*re;for(let we=0;we<Z;we++){let ue=qe[we];et(ue[2]+se,ue[1]+se,ue[0]+se)}re=h+p*2,se=z*re;for(let we=0;we<Z;we++){let ue=qe[we];et(ue[0]+se,ue[1]+se,ue[2]+se)}}else{for(let re=0;re<Z;re++){let se=qe[re];et(se[2],se[1],se[0])}for(let re=0;re<Z;re++){let se=qe[re];et(se[0]+z*h,se[1]+z*h,se[2]+z*h)}}n.addGroup(q,s.length/3-q,0)}function Fe(){let q=s.length/3,re=0;ee(G,re),re+=G.length;for(let se=0,we=D.length;se<we;se++){let ue=D[se];ee(ue,re),re+=ue.length}n.addGroup(q,s.length/3-q,1)}function ee(q,re){let se=q.length;for(;--se>=0;){let we=se,ue=se-1;ue<0&&(ue=q.length-1);for(let Ve=0,Ce=h+p*2;Ve<Ce;Ve++){let Ze=z*Ve,tt=z*(Ve+1),ot=re+we+Ze,N=re+ue+Ze,xt=re+ue+tt,Je=re+we+tt;Ee(ot,N,xt,Je)}}}function oe(q,re,se){l.push(q),l.push(re),l.push(se)}function et(q,re,se){be(q),be(re),be(se);let we=s.length/3,ue=b.generateTopUV(n,s,we-3,we-2,we-1);We(ue[0]),We(ue[1]),We(ue[2])}function Ee(q,re,se,we){be(q),be(re),be(we),be(re),be(se),be(we);let ue=s.length/3,Ve=b.generateSideWallUV(n,s,ue-6,ue-3,ue-2,ue-1);We(Ve[0]),We(Ve[1]),We(Ve[3]),We(Ve[1]),We(Ve[2]),We(Ve[3])}function be(q){s.push(l[q*3+0]),s.push(l[q*3+1]),s.push(l[q*3+2])}function We(q){r.push(q.x),r.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return md(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Tl[s.type]().fromJSON(s)),new i(n,e.options)}},pd={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ce(r,a),new ce(o,l),new ce(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],m=e[s*3+2],x=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ce(a,1-l),new ce(c,1-d),new ce(u,1-m),new ce(x,1-g)]:[new ce(o,1-l),new ce(h,1-d),new ce(f,1-m),new ce(p,1-g)]}};function md(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var wi=class i extends pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let b=g*u-a;for(let A=0;A<c;A++){let S=A*d-r;m.push(S,-b,0),x.push(0,0,1),p.push(A/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let A=b+c*g,S=b+c*(g+1),E=b+1+c*(g+1),T=b+1+c*g;f.push(A,S,T),f.push(S,E,T)}this.setIndex(f),this.setAttribute("position",new $e(m,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Zn=class i extends pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new P,u=new P,f=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let b=[],A=g/n,S=a+A*o,E=e*Math.cos(S),T=Math.sqrt(e*e-E*E),_=0;g===0&&a===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let I=M/t,R=s+I*r;d.x=-T*Math.cos(R),d.y=E,d.z=T*Math.sin(R),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),p.push(I+_,1-A),b.push(c++)}h.push(b)}for(let g=0;g<n;g++)for(let b=0;b<t;b++){let A=h[g][b+1],S=h[g][b],E=h[g+1][b],T=h[g+1][b+1];(g!==0||a>0)&&f.push(A,S,T),(g!==n-1||l<Math.PI)&&f.push(S,E,T)}this.setIndex(f),this.setAttribute("position",new $e(m,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Pi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(x1(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(x1(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Wt(i){let e={};for(let t=0;t<i.length;t++){let n=Pi(i[t]);for(let s in n)e[s]=n[s]}return e}function x1(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function sc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var ph={clone:Pi,merge:Wt},_d=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tt=class extends Wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_d,this.fragmentShader=xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pi(e.uniforms),this.uniformsGroups=gd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Be().setHex(s.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"m4":this.uniforms[n].value=new rt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Aa=class extends Tt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var er=class extends Wn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Co,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Ha,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ea=class extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ra=class extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Yi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Jr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var si=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ca=class extends si{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ml,endingEnd:Ml}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sl:r=e,o=2*t-n;break;case bl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sl:a=e,l=2*n-t;break;case bl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),x=m*m,p=x*m,g=-u*p+2*u*x-u*m,b=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*m+1,A=(-1-f)*p+(1.5+f)*x+.5*m,S=f*p-f*x;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+b*a[c+E]+A*a[l+E]+S*a[d+E];return r}},Ia=class extends si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Pa=class extends si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},La=class extends si{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-t)/(s-t),x=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*m;return r}let u=o*2,f=e-1;for(let m=0;m!==o;++m){let x=a[c+m],p=a[l+m],g=f*u+m*2,b=d[g],A=d[g+1],S=e*u+m*2,E=h[S],T=h[S+1],_=yd(n,t,b,E,s);r[m]=mh(_,x,A,T,p)}return r}};function mh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function vd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function yd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=mh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=vd(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yi(t,this.TimeBufferType),this.values=Yi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Yi(e.times,Array),values:Yi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Jr(e.settings)&&(n.settings={inTangents:Yi(e.settings.inTangents,Array),outTangents:Yi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new La(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ns:t=this.InterpolantFactoryMethodDiscrete;break;case ua:t=this.InterpolantFactoryMethodLinear;break;case jr:t=this.InterpolantFactoryMethodSmooth;break;case yl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ns;case this.InterpolantFactoryMethodLinear:return ua;case this.InterpolantFactoryMethodSmooth:return jr;case this.InterpolantFactoryMethodBezier:return yl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Jr(this.settings)&&(v1(this.settings.inTangents,e),v1(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Jr(this.settings)&&(y1(this.settings.inTangents,e),y1(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ge("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ge("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&yu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ge("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===jr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let x=t[d+m];if(x!==t[u+m]||x!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Jr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function v1(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function y1(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=ua;var ri=class extends nn{constructor(e,t,n){super(e,t,n)}};ri.prototype.ValueTypeName="bool";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=Ns;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};Da.prototype.ValueTypeName="color";var Na=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};Na.prototype.ValueTypeName="number";var Ua=class extends si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Dt.slerpFlat(r,0,a,c-o,a,c,l);return r}},tr=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ua(this.times,this.values,this.getValueSize(),e)}};tr.prototype.ValueTypeName="quaternion";tr.prototype.InterpolantFactoryMethodSmooth=void 0;var ai=class extends nn{constructor(e,t,n){super(e,t,n)}};ai.prototype.ValueTypeName="string";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=Ns;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};Fa.prototype.ValueTypeName="vector";var ta={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(M1(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!M1(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function M1(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Oa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gh=new Oa,ds=class{constructor(e){this.manager=e!==void 0?e:gh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ds.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zi=new WeakMap,Ba=class extends ds{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ta.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Zi.get(a);d===void 0&&(d=[],Zi.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=es("img");function l(){h(),t&&t(this);let d=Zi.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Zi.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),ta.remove(`image:${e}`);let u=Zi.get(this)||[];for(let f=0;f<u.length;f++){let m=u[f];m.onError&&m.onError(d)}Zi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ta.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var nr=class extends ds{constructor(e){super(e)}load(e,t,n,s){let r=new Gt,a=new Ba(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},za=class extends Ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var vl=new rt,S1=new P,b1=new P,ka=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=$t,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ni,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;S1.setFromMatrixPosition(e.matrixWorld),t.position.copy(S1),b1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(b1),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){vl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(vl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ji||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(vl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$r=new P,Kr=new Dt,wn=new P,ir=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=on,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($r,Kr,wn),wn.x===1&&wn.y===1&&wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($r,Kr,wn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose($r,Kr,wn),wn.x===1&&wn.y===1&&wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($r,Kr,wn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ti=new P,T1=new ce,w1=new ce,kt=class extends ir{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=da*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return da*2*Math.atan(Math.tan(qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ti.x,ti.y).multiplyScalar(-e/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-e/ti.z)}getViewSize(e,t){return this.getViewBounds(e,T1,w1),t.subVectors(w1,T1)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var sr=class extends ir{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rl=class extends ka{constructor(){super(new sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rr=class extends za{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new Rl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ji=-90,$i=1,fs=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kt(Ji,$i,e,t);s.layers=this.layers,this.add(s);let r=new kt(Ji,$i,e,t);r.layers=this.layers,this.add(r);let a=new kt(Ji,$i,e,t);a.layers=this.layers,this.add(a);let o=new kt(Ji,$i,e,t);o.layers=this.layers,this.add(o);let l=new kt(Ji,$i,e,t);l.layers=this.layers,this.add(l);let c=new kt(Ji,$i,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===on)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ji)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Va=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var rc="\\[\\]\\.:\\/",Md=new RegExp("["+rc+"]","g"),ac="[^"+rc+"]",Sd="[^"+rc.replace("\\.","")+"]",bd=/((?:WC+[\/:])*)/.source.replace("WC",ac),Td=/(WCOD+)?/.source.replace("WCOD",Sd),wd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ac),Ad=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ac),Ed=new RegExp("^"+bd+Td+wd+Ad+"$"),Rd=["material","materials","bones","map"],Qr=["__proto__","constructor","prototype"],Cl=class{constructor(e,t,n){let s=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Md,"")}static parseTrackName(e){let t=Ed.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(Qr.includes(n)||Qr.includes(t.objectIndex)||Qr.includes(s)||Qr.includes(r)){Ge("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ge("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=Cl;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fp=new Float32Array(1);var dc=class dc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};dc.prototype.isMatrix2=!0;var Il=dc;function oc(i,e,t,n){let s=Cd(n);switch(t){case Jl:return i*e;case Za:return i*e/s.components*s.byteLength;case Ja:return i*e/s.components*s.byteLength;case ci:return i*e*2/s.components*s.byteLength;case $a:return i*e*2/s.components*s.byteLength;case $l:return i*e*3/s.components*s.byteLength;case Mn:return i*e*4/s.components*s.byteLength;case Ka:return i*e*4/s.components*s.byteLength;case cr:case hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ur:case dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ja:case to:return Math.max(i,16)*Math.max(e,8)/4;case Qa:case eo:return Math.max(i,8)*Math.max(e,8)/2;case no:case io:case ro:case ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case so:case fr:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case co:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ho:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case uo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case po:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case mo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case go:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case _o:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case xo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case vo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case yo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Mo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case So:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case bo:case To:case wo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ao:case Eo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case pr:case Ro:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cd(i){switch(i){case $t:case Xl:return{byteLength:1,components:1};case gs:case ql:case yn:return{byteLength:2,components:1};case qa:case Ya:return{byteLength:2,components:4};case vn:case Xa:case Zt:return{byteLength:4,components:1};case Yl:case Zl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Bh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Od(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let m=1;m<u.length;m++){let x=u[f],p=u[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,u[f]=p)}u.length=f+1;for(let m=0,x=u.length;m<x;m++){let p=u[m];i.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Bd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zd=`#ifdef USE_ALPHAHASH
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
#endif`,kd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wd=`#ifdef USE_AOMAP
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
#endif`,Xd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qd=`#ifdef USE_BATCHING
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
#endif`,Yd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$d=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kd=`#ifdef USE_IRIDESCENCE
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
#endif`,Qd=`#ifdef USE_BUMPMAP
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
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,s2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,r2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,a2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,o2=`#define PI 3.141592653589793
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
} // validated`,l2=`vec3 transformedNormal = objectNormal;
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
#endif`,c2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f2="gl_FragColor = linearToOutputTexel( gl_FragColor );",p2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m2=`#ifdef USE_ENVMAP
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
#endif`,g2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_2=`#ifdef USE_ENVMAP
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
#endif`,x2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v2=`#ifdef USE_ENVMAP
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
#endif`,y2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T2=`#ifdef USE_GRADIENTMAP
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
}`,w2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,C2=`#ifdef USE_ANISOTROPY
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
#endif`,I2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N2=`PhysicalMaterial material;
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
#endif`,U2=`uniform sampler2D dfgLUT;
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
}`,F2=`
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
#endif`,O2=`#if defined( RE_IndirectDiffuse )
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
#endif`,B2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,k2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Y2=`#if defined( USE_POINTS_UV )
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
#endif`,Z2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K2=`#if defined( USE_MORPHCOLORS )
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
#endif`,Q2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j2=`#ifdef USE_MORPHTARGETS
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
#endif`,ef=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,af=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,of=`#ifdef USE_NORMALMAP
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
#endif`,lf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,df=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ff=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_f=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bf=`float getShadowMask() {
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
}`,Tf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wf=`#ifdef USE_SKINNING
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
#endif`,Af=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ef=`#ifdef USE_SKINNING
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
#endif`,Rf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,If=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lf=`#ifdef USE_TRANSMISSION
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
#endif`,Df=`#ifdef USE_TRANSMISSION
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
#endif`,Nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Of=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zf=`uniform sampler2D t2D;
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
}`,kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vf=`uniform float backgroundBlurriness;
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
}`,Gf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wf=`#include <common>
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
}`,Xf=`#if DEPTH_PACKING == 3200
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
}`,qf=`#define DISTANCE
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
}`,Yf=`#define DISTANCE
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
}`,Zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$f=`uniform float scale;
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
}`,Kf=`uniform vec3 diffuse;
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
}`,Qf=`#include <common>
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
}`,jf=`uniform vec3 diffuse;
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
}`,e3=`#define LAMBERT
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
}`,t3=`#define LAMBERT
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
}`,n3=`#define MATCAP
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
}`,i3=`#define MATCAP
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
}`,s3=`#define NORMAL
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
}`,r3=`#define NORMAL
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
}`,a3=`#define PHONG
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
}`,o3=`#define PHONG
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
}`,l3=`#define STANDARD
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
}`,c3=`#define STANDARD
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
}`,h3=`#define TOON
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
}`,u3=`#define TOON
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
}`,d3=`uniform float size;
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
}`,f3=`uniform vec3 diffuse;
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
}`,p3=`#include <common>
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
}`,m3=`uniform vec3 color;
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
}`,g3=`uniform float rotation;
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
}`,_3=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Bd,alphahash_pars_fragment:zd,alphamap_fragment:kd,alphamap_pars_fragment:Vd,alphatest_fragment:Gd,alphatest_pars_fragment:Hd,aomap_fragment:Wd,aomap_pars_fragment:Xd,batching_pars_vertex:qd,batching_vertex:Yd,begin_vertex:Zd,beginnormal_vertex:Jd,bsdfs:$d,iridescence_fragment:Kd,bumpmap_pars_fragment:Qd,clipping_planes_fragment:jd,clipping_planes_pars_fragment:e2,clipping_planes_pars_vertex:t2,clipping_planes_vertex:n2,color_fragment:i2,color_pars_fragment:s2,color_pars_vertex:r2,color_vertex:a2,common:o2,defaultnormal_vertex:l2,displacementmap_pars_vertex:c2,displacementmap_vertex:h2,emissivemap_fragment:u2,emissivemap_pars_fragment:d2,colorspace_fragment:f2,colorspace_pars_fragment:p2,envmap_fragment:m2,envmap_common_pars_fragment:g2,envmap_pars_fragment:_2,envmap_pars_vertex:x2,envmap_physical_pars_fragment:C2,envmap_vertex:v2,fog_vertex:y2,fog_pars_vertex:M2,fog_fragment:S2,fog_pars_fragment:b2,gradientmap_pars_fragment:T2,lightmap_pars_fragment:w2,lights_lambert_fragment:A2,lights_lambert_pars_fragment:E2,lights_pars_begin:R2,lights_toon_fragment:I2,lights_toon_pars_fragment:P2,lights_phong_fragment:L2,lights_phong_pars_fragment:D2,lights_physical_fragment:N2,lights_physical_pars_fragment:U2,lights_fragment_begin:F2,lights_fragment_maps:O2,lights_fragment_end:B2,lightprobes_pars_fragment:z2,logdepthbuf_fragment:k2,logdepthbuf_pars_fragment:V2,logdepthbuf_pars_vertex:G2,logdepthbuf_vertex:H2,map_fragment:W2,map_pars_fragment:X2,map_particle_fragment:q2,map_particle_pars_fragment:Y2,metalnessmap_fragment:Z2,metalnessmap_pars_fragment:J2,morphinstance_vertex:$2,morphcolor_vertex:K2,morphnormal_vertex:Q2,morphtarget_pars_vertex:j2,morphtarget_vertex:ef,normal_fragment_begin:tf,normal_fragment_maps:nf,normal_pars_fragment:sf,normal_pars_vertex:rf,normal_vertex:af,normalmap_pars_fragment:of,clearcoat_normal_fragment_begin:lf,clearcoat_normal_fragment_maps:cf,clearcoat_pars_fragment:hf,iridescence_pars_fragment:uf,opaque_fragment:df,packing:ff,premultiplied_alpha_fragment:pf,project_vertex:mf,dithering_fragment:gf,dithering_pars_fragment:_f,roughnessmap_fragment:xf,roughnessmap_pars_fragment:vf,shadowmap_pars_fragment:yf,shadowmap_pars_vertex:Mf,shadowmap_vertex:Sf,shadowmask_pars_fragment:bf,skinbase_vertex:Tf,skinning_pars_vertex:wf,skinning_vertex:Af,skinnormal_vertex:Ef,specularmap_fragment:Rf,specularmap_pars_fragment:Cf,tonemapping_fragment:If,tonemapping_pars_fragment:Pf,transmission_fragment:Lf,transmission_pars_fragment:Df,uv_pars_fragment:Nf,uv_pars_vertex:Uf,uv_vertex:Ff,worldpos_vertex:Of,background_vert:Bf,background_frag:zf,backgroundCube_vert:kf,backgroundCube_frag:Vf,cube_vert:Gf,cube_frag:Hf,depth_vert:Wf,depth_frag:Xf,distance_vert:qf,distance_frag:Yf,equirect_vert:Zf,equirect_frag:Jf,linedashed_vert:$f,linedashed_frag:Kf,meshbasic_vert:Qf,meshbasic_frag:jf,meshlambert_vert:e3,meshlambert_frag:t3,meshmatcap_vert:n3,meshmatcap_frag:i3,meshnormal_vert:s3,meshnormal_frag:r3,meshphong_vert:a3,meshphong_frag:o3,meshphysical_vert:l3,meshphysical_frag:c3,meshtoon_vert:h3,meshtoon_frag:u3,points_vert:d3,points_frag:f3,shadow_vert:p3,shadow_frag:m3,sprite_vert:g3,sprite_frag:_3},_r=class extends en{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Gs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qn(5,5,5),r=new Tt({name:"CubemapFromEquirect",uniforms:Pi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nt,blending:Ei});r.uniforms.tEquirect.value=t;let a=new ut(s,r),o=t.minFilter;return t.minFilter===Ci&&(t.minFilter=Lt),new fs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Do=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new fs(1,10,null),this._boxMesh=new ut(new qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Jn||e.mapping===li?(this._cubemapMaterial===null&&(this._cubemapMaterial=xh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_h(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_h(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function No(i,e,t){return new _r(i,{minFilter:Ci,generateMipmaps:e,type:yn,colorSpace:vi,depthBuffer:t})}function vs(i,e,t){return new Tt({name:i,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:Nt,blending:Ei,depthTest:!1,depthWrite:!1})}function _h(i){return vs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xh(i){return vs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var x3=256,vh=256,v3=512,mc=class{constructor(e){this._cubeMapGenerator=new Do(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Io(6/r),16),x3),o=Math.min(2*a,vh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=No(a,!1,!1),n.texture.minFilter=Lt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=y3());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Jn||e.mapping===li?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Io(s),vh),v3);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=No(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function y3(){return vs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Se={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Nn={basic:{uniforms:Wt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Wt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Wt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Wt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Wt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Be(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Wt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Wt([Se.points,Se.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Wt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Wt([Se.common,Se.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Wt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Wt([Se.sprite,Se.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:Wt([Se.common,Se.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:Wt([Se.lights,Se.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Nn.physical={uniforms:Wt([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Po={r:0,b:0,g:0},M3=new rt,zh=new Ye;zh.set(-1,0,0,0,1,0,0,0,1);function S3(i,e,t,n,s,r){let a=new Be(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,m=null;function x(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let _=T.mapping;(_===Jn||_===li||_===or||_===lr)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=p(E):T=e.get(T)}return T}function p(E){let T=E.background,_=f.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(E,_));let M=E.backgroundBlurriness;if(_.texture!==T||_.version!==T.pmremVersion||_.blurriness!==M){let I=T.image;if(!(I&&(T.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new mc(i)),_.renderTarget=m.fromTexture(T,M,_.renderTarget),_.texture!==T&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),T.addEventListener("dispose",_.onTextureDispose),_.texture=T),_.version=T.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function g(E){let T=!1,_=x(E);_===null?A(a,o):_&&_.isColor&&(A(_,1),T=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(E,T){let _=x(T);_&&_.isCubeTexture?(c===void 0&&(c=new ut(new qn(1,1,1),new Tt({name:"BackgroundCubeMaterial",uniforms:Pi(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(M3.makeRotationFromEuler(T.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zh),c.material.toneMapped=it.getTransfer(_.colorSpace)!==ft,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ut(new wi(2,2),new Tt({name:"BackgroundMaterial",uniforms:Pi(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=it.getTransfer(_.colorSpace)!==ft,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function A(E,T){E.getRGB(Po,sc(i)),t.buffers.color.setClear(Po.r,Po.g,Po.b,T,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(E,T=1){a.set(E),o=T,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,A(a,o)},render:g,addToRenderList:b,dispose:S}}function b3(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(D,F,L,O,G){let X=!1,z=d(D,O,L,F);r!==z&&(r=z,c(r.object)),X=f(D,O,L,G),X&&m(D,O,L,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,S(D,F,L,O),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function d(D,F,L,O){let G=O.wireframe===!0,X=n[F.id];X===void 0&&(X={},n[F.id]=X);let z=D.isInstancedMesh===!0?D.id:0,K=X[z];K===void 0&&(K={},X[z]=K);let W=K[L.id];W===void 0&&(W={},K[L.id]=W);let Q=W[G];return Q===void 0&&(Q=u(l()),W[G]=Q),Q}function u(D){let F=[],L=[],O=[];for(let G=0;G<t;G++)F[G]=0,L[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:L,attributeDivisors:O,object:D,attributes:{},index:null}}function f(D,F,L,O){let G=r.attributes,X=F.attributes,z=0,K=L.getAttributes();for(let W in K)if(K[W].location>=0){let fe=G[W],Te=X[W];if(Te===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(Te=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(Te=D.instanceColor)),fe===void 0||fe.attribute!==Te||Te&&fe.data!==Te.data)return!0;z++}return r.attributesNum!==z||r.index!==O}function m(D,F,L,O){let G={},X=F.attributes,z=0,K=L.getAttributes();for(let W in K)if(K[W].location>=0){let fe=X[W];fe===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(fe=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(fe=D.instanceColor));let Te={};Te.attribute=fe,fe&&fe.data&&(Te.data=fe.data),G[W]=Te,z++}r.attributes=G,r.attributesNum=z,r.index=O}function x(){let D=r.newAttributes;for(let F=0,L=D.length;F<L;F++)D[F]=0}function p(D){g(D,0)}function g(D,F){let L=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;L[D]=1,O[D]===0&&(i.enableVertexAttribArray(D),O[D]=1),G[D]!==F&&(i.vertexAttribDivisor(D,F),G[D]=F)}function b(){let D=r.newAttributes,F=r.enabledAttributes;for(let L=0,O=F.length;L<O;L++)F[L]!==D[L]&&(i.disableVertexAttribArray(L),F[L]=0)}function A(D,F,L,O,G,X,z){z===!0?i.vertexAttribIPointer(D,F,L,G,X):i.vertexAttribPointer(D,F,L,O,G,X)}function S(D,F,L,O){x();let G=O.attributes,X=L.getAttributes(),z=F.defaultAttributeValues;for(let K in X){let W=X[K];if(W.location>=0){let Q=G[K];if(Q===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor)),Q!==void 0){let fe=Q.normalized,Te=Q.itemSize,qe=e.get(Q);if(qe===void 0)continue;let Z=qe.buffer,ae=qe.type,Re=qe.bytesPerElement,Fe=ae===i.INT||ae===i.UNSIGNED_INT||Q.gpuType===Xa;if(Q.isInterleavedBufferAttribute){let ee=Q.data,oe=ee.isInterleavedBuffer===!0?ee.stride:ee.itemSize,et=Q.offset;if(ee.isInstancedInterleavedBuffer||ee.isInstancedBufferAttribute){for(let Ee=0;Ee<W.locationSize;Ee++)g(W.location+Ee,ee.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Ee=0;Ee<W.locationSize;Ee++)p(W.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ee=0;Ee<W.locationSize;Ee++)A(W.location+Ee,Te/W.locationSize,ae,fe,oe*Re,(et+Te/W.locationSize*Ee)*Re,Fe)}else{if(Q.isInstancedBufferAttribute){for(let ee=0;ee<W.locationSize;ee++)g(W.location+ee,Q.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ee=0;ee<W.locationSize;ee++)p(W.location+ee);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ee=0;ee<W.locationSize;ee++)A(W.location+ee,Te/W.locationSize,ae,fe,Te*Re,Te/W.locationSize*ee*Re,Fe)}}else if(z!==void 0){let fe=z[K];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(W.location,fe);break;case 3:i.vertexAttrib3fv(W.location,fe);break;case 4:i.vertexAttrib4fv(W.location,fe);break;default:i.vertexAttrib1fv(W.location,fe)}}}}b()}function E(){I();for(let D in n){let F=n[D];for(let L in F){let O=F[L];for(let G in O){let X=O[G];for(let z in X)h(X[z].object),delete X[z];delete O[G]}}delete n[D]}}function T(D){if(n[D.id]===void 0)return;let F=n[D.id];for(let L in F){let O=F[L];for(let G in O){let X=O[G];for(let z in X)h(X[z].object),delete X[z];delete O[G]}}delete n[D.id]}function _(D){for(let F in n){let L=n[F];for(let O in L){let G=L[O];if(G[D.id]===void 0)continue;let X=G[D.id];for(let z in X)h(X[z].object),delete X[z];delete G[D.id]}}}function M(D){for(let F in n){let L=n[F],O=D.isInstancedMesh===!0?D.id:0,G=L[O];if(G!==void 0){for(let X in G){let z=G[X];for(let K in z)h(z[K].object),delete z[K];delete G[X]}delete L[O],Object.keys(L).length===0&&delete n[F]}}}function I(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:b}}function T3(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function w3(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Mn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==$t&&_!==Zt&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:b,maxVaryings:A,maxFragmentUniforms:S,maxSamples:E,samples:T}}function A3(i){let e=this,t=null,n=0,s=!1,r=!1,a=new gn,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,g=i.get(d);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let b=r?0:n,A=b*4,S=g.clippingState||null;l.value=S,S=h(m,u,A,f);for(let E=0;E!==A;++E)S[E]=t[E];g.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,m){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=f+x*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<g)&&(p=new Float32Array(g));for(let A=0,S=f;A!==x;++A,S+=4)a.copy(d[A]).applyMatrix4(b,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var yh=256,E3=3,R3=20,kh=256,Vh=16,C3=3,I3=new P,P3=new Be,Uo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Do(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=I3}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(P3));let p=new fs(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(yh,Io(e))}_fromTexture(e,t){e.mapping===Jn||e.mapping===li?this._setSize(e.image.length===0?yh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=No(e,!1,!1),n=Math.log2(e)-E3;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=No(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=L3(),this._integrationMaterial=D3());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Vh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-C3)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(kh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=N3());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function L3(){return vs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${kh}u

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
	`)}function D3(){return vs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vh}},`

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
	`)}function N3(){return vs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${R3}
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
	`)}function U3(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===or||f===lr)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new _r(m.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===or||f===lr,x=f===Jn||f===li;if(m||x){let p=t.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Uo(i)),p=m?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let b=u.image;return m&&b&&b.height>0||x&&b&&l(b)?(n===null&&(n=new Uo(i)),p=m?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===or?u.mapping=Jn:f===lr&&(u.mapping=li),u}function l(u){let f=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function F3(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&En("WebGLRenderer: "+n+" extension not supported."),s}}}function O3(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)e.update(x[p],i.ARRAY_BUFFER)}function d(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let b=x!==null?x.count:p.count-1,A=p.count>=65535?rs:ss,S=new A(Math.ceil(b/3)*6,1),E=S.array;if(x!==null){let _=x.array;g=x.version;for(let M=0,I=0;M<b;M+=3){let R=_[M+0],D=_[M+1],F=_[M+2];E[I++]=R,E[I++]=D,E[I++]=D,E[I++]=F,E[I++]=F,E[I++]=R}}else{g=p.version;for(let _=0,M=0;_<b;_+=3){let I=_+0,R=_+1,D=_+2;E[M++]=I,E[M++]=R,E[M++]=R,E[M++]=D,E[M++]=D,E[M++]=I}}S.version=g;let T=r.get(m);T&&e.remove(T),r.set(m,S)}function u(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function B3(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let p=0;p<f;p++)x+=u[p];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function z3(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ge("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function k3(i,e,t){let n=new WeakMap,s=new ht;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let I=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],A=0;f===!0&&(A=1),m===!0&&(A=2),x===!0&&(A=3);let S=o.attributes.position.count*A,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let T=new Float32Array(S*E*4*d),_=new Fs(T,S,E,d);_.type=Zt,_.needsUpdate=!0;let M=A*4;for(let R=0;R<d;R++){let D=p[R],F=g[R],L=b[R],O=S*E*4*R;for(let G=0;G<D.count;G++){let X=G*M;f===!0&&(s.fromBufferAttribute(D,G),T[O+X+0]=s.x,T[O+X+1]=s.y,T[O+X+2]=s.z,T[O+X+3]=0),m===!0&&(s.fromBufferAttribute(F,G),T[O+X+4]=s.x,T[O+X+5]=s.y,T[O+X+6]=s.z,T[O+X+7]=0),x===!0&&(s.fromBufferAttribute(L,G),T[O+X+8]=s.x,T[O+X+9]=s.y,T[O+X+10]=s.z,T[O+X+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new ce(S,E)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function V3(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var G3={[Fl]:"LINEAR_TONE_MAPPING",[Ol]:"REINHARD_TONE_MAPPING",[Bl]:"CINEON_TONE_MAPPING",[zl]:"ACES_FILMIC_TONE_MAPPING",[Vl]:"AGX_TONE_MAPPING",[Gl]:"NEUTRAL_TONE_MAPPING",[kl]:"CUSTOM_TONE_MAPPING"};function H3(i,e,t,n,s,r){let a=new en(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new pt;h.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $e([0,2,0,0,2,0],2));let d=new Aa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ut(h,d),f=new sr(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,b=null,A=[],S=!1,E=performance.now();this.setSize=function(T,_){a.setSize(T,_),o!==null&&o.setSize(T,_),l!==null&&l.setSize(T,_);for(let M=0;M<A.length;M++){let I=A[M];I.setSize&&I.setSize(T,_)}},this.setEffects=function(T){A=T,S=A.length>0&&A[0].isRenderPass===!0;let _=a.width,M=a.height;A.length>0&&o===null&&(o=new en(_,M,{type:yn,depthBuffer:!1,stencilBuffer:!1}),l=new en(_,M,{type:yn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&A.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Xn(_,M),r===!0&&(c.format=Ln,c.type=Ii)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<A.length;R++){let D=A[R];D.setSize&&D.setSize(_,M),I&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(T,_){if(p||T.toneMapping===Pn&&A.length===0)return!1;if(b=_,_!==null){let M=_.width,I=_.height;(a.width!==M||a.height!==I)&&this.setSize(M,I)}return S===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Pn,!0},this.hasRenderPass=function(){return S},this.end=function(T){T.toneMapping=g,p=!0;let _=performance.now(),M=(_-E)/1e3;E=_;let I=a,R=o;for(let D=0;D<A.length;D++){let F=A[D];F.enabled!==!1&&(F.render(T,R,I,M),F.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(m!==T.outputColorSpace||x!==T.toneMapping){m=T.outputColorSpace,x=T.toneMapping,d.defines={},it.getTransfer(m)===ft&&(d.defines.SRGB_TRANSFER="");let D=G3[x];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,T.setRenderTarget(b),T.render(u,f),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Gh=new Gt,Hh=new Xn(1,1),Wh=new Ws(1),Xh=new Fs,qh=new ma,Yh=new Gs,Mh=[],Sh=[],bh=new Float32Array(16),Th=new Float32Array(9),wh=new Float32Array(4);function ys(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Mh[s];if(r===void 0&&(r=new Float32Array(s),Mh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ct(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Oo(i,e){let t=Sh[e];t===void 0&&(t=new Int32Array(e),Sh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function W3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function X3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function q3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function Y3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function Z3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Ct(t,n))return;wh.set(n),i.uniformMatrix2fv(this.addr,!1,wh),It(t,n)}}function J3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Ct(t,n))return;Th.set(n),i.uniformMatrix3fv(this.addr,!1,Th),It(t,n)}}function $3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Ct(t,n))return;bh.set(n),i.uniformMatrix4fv(this.addr,!1,bh),It(t,n)}}function K3(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Q3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function j3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function e0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function t0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function n0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function i0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function s0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function Bo(i){return i.version===0&&(i.compareFunction=jl,i.needsUpdate=!0),i}function r0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Bo(Hh):r=Gh,t.setTexture2D(e||r,s)}function a0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||qh,s)}function o0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Bo(Wh):r=Yh,t.setTextureCube(e||r,s)}function l0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Xh,s)}function c0(i){switch(i){case 5126:return W3;case 35664:return X3;case 35665:return q3;case 35666:return Y3;case 35674:return Z3;case 35675:return J3;case 35676:return $3;case 5124:case 35670:return K3;case 35667:case 35671:return Q3;case 35668:case 35672:return j3;case 35669:case 35673:return e0;case 5125:return t0;case 36294:return n0;case 36295:return i0;case 36296:return s0;case 35678:case 36198:case 36298:case 36306:case 35682:return r0;case 35679:case 36299:case 36307:return a0;case 35680:case 36300:case 36308:case 36293:return o0;case 36289:case 36303:case 36311:case 36292:return l0}}function h0(i,e){i.uniform1fv(this.addr,e)}function u0(i,e){let t=ys(e,this.size,2);i.uniform2fv(this.addr,t)}function d0(i,e){let t=ys(e,this.size,3);i.uniform3fv(this.addr,t)}function f0(i,e){let t=ys(e,this.size,4);i.uniform4fv(this.addr,t)}function p0(i,e){let t=ys(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function m0(i,e){let t=ys(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function g0(i,e){let t=ys(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _0(i,e){i.uniform1iv(this.addr,e)}function x0(i,e){i.uniform2iv(this.addr,e)}function v0(i,e){i.uniform3iv(this.addr,e)}function y0(i,e){i.uniform4iv(this.addr,e)}function M0(i,e){i.uniform1uiv(this.addr,e)}function S0(i,e){i.uniform2uiv(this.addr,e)}function b0(i,e){i.uniform3uiv(this.addr,e)}function T0(i,e){i.uniform4uiv(this.addr,e)}function w0(i,e,t){let n=this.cache,s=e.length,r=Oo(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),It(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Bo(Hh):a=Gh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function A0(i,e,t){let n=this.cache,s=e.length,r=Oo(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||qh,r[a])}function E0(i,e,t){let n=this.cache,s=e.length,r=Oo(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),It(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Bo(Wh):a=Yh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function R0(i,e,t){let n=this.cache,s=e.length,r=Oo(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Xh,r[a])}function C0(i){switch(i){case 5126:return h0;case 35664:return u0;case 35665:return d0;case 35666:return f0;case 35674:return p0;case 35675:return m0;case 35676:return g0;case 5124:case 35670:return _0;case 35667:case 35671:return x0;case 35668:case 35672:return v0;case 35669:case 35673:return y0;case 5125:return M0;case 36294:return S0;case 36295:return b0;case 36296:return T0;case 35678:case 36198:case 36298:case 36306:case 35682:return w0;case 35679:case 36299:case 36307:return A0;case 35680:case 36300:case 36308:case 36293:return E0;case 36289:case 36303:case 36311:case 36292:return R0}}var gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=c0(t.type)}},_c=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=C0(t.type)}},xc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},fc=/(\w+)(\])?(\[|\.)?/g;function Ah(i,e){i.seq.push(e),i.map[e.id]=e}function I0(i,e,t){let n=i.name,s=n.length;for(fc.lastIndex=0;;){let r=fc.exec(n),a=fc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ah(t,c===void 0?new gc(o,i,e):new _c(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new xc(o),Ah(t,d)),t=d}}}var xs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);I0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Eh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var P0=37297,L0=0;function D0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Rh=new Ye;function N0(i){it._getMatrix(Rh,it.workingColorSpace,i);let e=`mat3( ${Rh.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Us:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ch(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+D0(i.getShaderSource(e),o)}else return r}function U0(i,e){let t=N0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var F0={[Fl]:"Linear",[Ol]:"Reinhard",[Bl]:"Cineon",[zl]:"ACESFilmic",[Vl]:"AgX",[Gl]:"Neutral",[kl]:"Custom"};function O0(i,e){let t=F0[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Lo=new P;function B0(){it.getLuminanceCoefficients(Lo);let i=Lo.x.toFixed(4),e=Lo.y.toFixed(4),t=Lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gr).join(`
`)}function k0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function V0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function gr(i){return i!==""}function Ih(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ph(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var G0=/^[ \t]*#include +<([\w\d./]+)>/gm;function vc(i){return i.replace(G0,H0)}function H0(i,e){let t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vc(t)}var W0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lh(i){return i.replace(W0,X0)}function X0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var q0={[Ai]:"SHADOWMAP_TYPE_PCF",[ps]:"SHADOWMAP_TYPE_VSM"};function Y0(i){return q0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Z0={[li]:"ENVMAP_MODE_REFRACTION"};function J0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Z0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $0={[Ha]:"ENVMAP_BLENDING_MULTIPLY",[Y1]:"ENVMAP_BLENDING_MIX",[Z1]:"ENVMAP_BLENDING_ADD"};function K0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$0[i.combine]||"ENVMAP_BLENDING_NONE"}function Q0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Y0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=J0(t),d=K0(t),u=z0(t),f=k0(r),m=s.createProgram(),x,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(gr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(gr).join(`
`),p.length>0&&(p+=`
`)):(x=[Dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gr).join(`
`),p=[Dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pn?"#define TONE_MAPPING":"",t.toneMapping!==Pn?je.tonemapping_pars_fragment:"",t.toneMapping!==Pn?O0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,U0("linearToOutputTexel",t.outputColorSpace),B0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gr).join(`
`)),a=vc(a),a=Ih(a,t),a=Ph(a,t),o=vc(o),o=Ih(o,t),o=Ph(o,t),a=Lh(a),o=Lh(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=g+x+a,A=g+p+o,S=Eh(s,s.VERTEX_SHADER,b),E=Eh(s,s.FRAGMENT_SHADER,A);s.attachShader(m,S),s.attachShader(m,E),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(E)||"",O=D.trim(),G=F.trim(),X=L.trim(),z=!0,K=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,S,E);else{let W=Ch(s,S,"vertex"),Q=Ch(s,E,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+W+`
`+Q)}else O!==""?ke("WebGLProgram: Program Info Log:",O):(G===""||X==="")&&(K=!1);K&&(R.diagnostics={runnable:z,programLog:O,vertexShader:{log:G,prefix:x},fragmentShader:{log:X,prefix:p}})}s.deleteShader(S),s.deleteShader(E),_=new xs(s,m),M=V0(s,m)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,P0)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=L0++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=E,this}var j0=0,yc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Mc(e),t.set(e,n)),n}},Mc=class{constructor(e){this.id=j0++,this.code=e,this.usedTimes=0}};function ep(i){return i===ci||i===fr||i===pr}function tp(i,e,t,n,s,r){let a=new Os,o=new yc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,M,I,R,D,F){let L=R.fog,O=D.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=e.get(_.envMap||G,X),K=u[_.type],W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&ke("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let Q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,fe=Q!==void 0?Q.length:0,Te=0;O.morphAttributes.position!==void 0&&(Te=1),O.morphAttributes.normal!==void 0&&(Te=2),O.morphAttributes.color!==void 0&&(Te=3);let qe,Z,ae,Re;if(K){let Me=Nn[K];qe=Me.vertexShader,Z=Me.fragmentShader}else{qe=_.vertexShader,Z=_.fragmentShader;let Me=o.getVertexShaderStage(_),Qe=o.getFragmentShaderStage(_);o.update(_,Me,Qe),ae=Me.id,Re=Qe.id}let Fe=i.getRenderTarget(),ee=i.state.buffers.depth.getReversed(),oe=D.isInstancedMesh===!0,et=D.isBatchedMesh===!0,Ee=!!_.map,be=!!_.matcap,We=!!z,q=We&&z.isPMREMTexture===!0,re=!!_.aoMap,se=!!_.lightMap,we=!!_.bumpMap&&_.wireframe===!1,ue=!!_.normalMap,Ve=!!_.displacementMap,Ce=!!_.emissiveMap,Ze=!!_.metalnessMap,tt=!!_.roughnessMap,ot=_.anisotropy>0,N=_.clearcoat>0,xt=_.diffuseRoughness>0,Je=_.dispersion>0,lt=_.retroreflectivity>0,de=_.iridescence>0,gt=_.sheen>0,Ie=_.transmission>0,ze=ot&&!!_.anisotropyMap,w=N&&!!_.clearcoatMap,v=N&&!!_.clearcoatNormalMap,B=N&&!!_.clearcoatRoughnessMap,te=xt&&!!_.diffuseRoughnessMap,j=de&&!!_.iridescenceMap,pe=de&&!!_.iridescenceThicknessMap,ge=gt&&!!_.sheenColorMap,J=gt&&!!_.sheenRoughnessMap,$=!!_.specularMap,me=!!_.specularColorMap,Pe=!!_.specularIntensityMap,C=Ie&&!!_.transmissionMap,Y=Ie&&!!_.thicknessMap,ne=!!_.gradientMap,he=!!_.alphaMap,ve=_.alphaTest>0,ye=!!_.alphaHash,He=!!_.extensions,ie=Pn;_.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(ie=i.toneMapping);let Ke=q?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ue={shaderID:K,shaderType:_.type,shaderName:_.name,vertexShader:qe,fragmentShader:Z,defines:_.defines,customVertexShaderID:ae,customFragmentShaderID:Re,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:et,batchingColor:et&&D._colorsTexture!==null,instancing:oe,instancingColor:oe&&D.instanceColor!==null,instancingMorph:oe&&D.morphTexture!==null,outputColorSpace:Fe===null?i.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ee,matcap:be,envMap:We,envMapMode:We&&z.mapping,envMapPMREM:q,envMapMaxLod:q?Ke.length-1:null,envMapSize:q?Ke[0].width:null,aoMap:re,lightMap:se,bumpMap:we,normalMap:ue,displacementMap:Ve,emissiveMap:Ce,normalMapObjectSpace:ue&&_.normalMapType===K1,normalMapTangentSpace:ue&&_.normalMapType===Co,packedNormalMap:ue&&_.normalMapType===Co&&ep(_.normalMap.format),metalnessMap:Ze,roughnessMap:tt,anisotropy:ot,anisotropyMap:ze,clearcoat:N,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:B,diffuseRoughness:xt,diffuseRoughnessMap:te,dispersion:Je,retroreflection:lt,iridescence:de,iridescenceMap:j,iridescenceThicknessMap:pe,sheen:gt,sheenColorMap:ge,sheenRoughnessMap:J,specularMap:$,specularColorMap:me,specularIntensityMap:Pe,transmission:Ie,transmissionMap:C,thicknessMap:Y,gradientMap:ne,opaque:_.transparent===!1&&_.blending===ms&&_.alphaToCoverage===!1,alphaMap:he,alphaTest:ve,alphaHash:ye,combine:_.combine,mapUv:Ee&&f(_.map.channel),aoMapUv:re&&f(_.aoMap.channel),lightMapUv:se&&f(_.lightMap.channel),bumpMapUv:we&&f(_.bumpMap.channel),normalMapUv:ue&&f(_.normalMap.channel),displacementMapUv:Ve&&f(_.displacementMap.channel),emissiveMapUv:Ce&&f(_.emissiveMap.channel),metalnessMapUv:Ze&&f(_.metalnessMap.channel),roughnessMapUv:tt&&f(_.roughnessMap.channel),anisotropyMapUv:ze&&f(_.anisotropyMap.channel),clearcoatMapUv:w&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(_.sheenRoughnessMap.channel),specularMapUv:$&&f(_.specularMap.channel),specularColorMapUv:me&&f(_.specularColorMap.channel),specularIntensityMapUv:Pe&&f(_.specularIntensityMap.channel),transmissionMapUv:C&&f(_.transmissionMap.channel),thicknessMapUv:Y&&f(_.thicknessMap.channel),alphaMapUv:he&&f(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ue||ot),vertexNormals:!!O.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!O.attributes.uv&&(Ee||he),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||O.attributes.normal===void 0&&ue===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Te,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Ee&&_.map.isVideoTexture===!0&&it.getTransfer(_.map.colorSpace)===ft,decodeVideoTextureEmissive:Ce&&_.emissiveMap.isVideoTexture===!0&&it.getTransfer(_.emissiveMap.colorSpace)===ft,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Rt,flipSided:_.side===Nt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:He&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&_.extensions.multiDraw===!0||et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function x(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)M.push(I),M.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(p(M,_),g(M,_)),M.push(_.customProgramCacheKey),M.join()}function p(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function g(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function b(_){let M=u[_.type],I;if(M){let R=Nn[M];I=ph.clone(R.uniforms)}else I=_.uniforms;return I}function A(_,M){let I=h.get(M);return I!==void 0?++I.usedTimes:(I=new Q0(i,M,_,s),c.push(I),h.set(M,I)),I}function S(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:b,acquireProgram:A,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:T}}function np(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ip(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Nh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Uh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,x,p,g){let b=i[e];return b===void 0?(b={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:g},i[e]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=m,b.materialVariant=a(u),b.groupOrder=x,b.renderOrder=u.renderOrder,b.z=p,b.group=g),e++,b}function l(u,f,m,x,p,g,b){b.reversedDepth===!0&&(p=-p);let A=o(u,f,m,x,p,g);m.transmission>0?n.push(A):m.transparent===!0?s.push(A):t.push(A)}function c(u,f,m,x,p,g){let b=o(u,f,m,x,p,g);m.transmission>0?n.unshift(b):m.transparent===!0?s.unshift(b):t.unshift(b)}function h(u,f){t.length>1&&t.sort(u||ip),n.length>1&&n.sort(f||Nh),s.length>1&&s.sort(f||Nh)}function d(){for(let u=e,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function sp(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Uh,i.set(n,[a])):s>=r.length?(a=new Uh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function rp(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new Be};break;case"SpotLight":t={position:new P,direction:new P,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function ap(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var op=0;function lp(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function cp(i){let e=new rp,t=ap(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new rt,a=new rt;function o(c){let h=0,d=0,u=0,f=0,m=0,x=0,p=0,g=0,b=0,A=0,S=0,E=0,T=0,_=0,M=0,I=0;c.sort(lp);for(let D=0,F=c.length;D<F;D++){let L=c[D],O=L.color,G=L.intensity,X=L.distance,z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ci?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=O.r*G,d+=O.g*G,u+=O.b*G;else if(L.isSunLight){let K=e.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Q=t.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[m]=Q,n.sunShadowMap[m]=z;let fe=W.getViewportCount();for(let Te=0;Te<fe;Te++)n.sunShadowMatrix[x+Te]=W.getMatrix(Te),n.sunShadowCascade[x+Te]=W._cascadeData[Te];x+=fe,m++}n.sun[f]=K,f++}else if(L.isDirectionalLight){let K=e.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Q=t.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.directionalShadow[p]=Q,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=L.shadow.matrix,E++}n.directional[p]=K,p++}else if(L.isSpotLight){let K=e.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(O).multiplyScalar(G),K.distance=X,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,n.spot[b]=K;let W=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,W.updateMatrices(L),L.castShadow&&I++),n.spotLightMatrix[b]=W.matrix,L.castShadow){let Q=t.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.spotShadow[b]=Q,n.spotShadowMap[b]=z,_++}b++}else if(L.isRectAreaLight){let K=e.get(L);K.color.copy(O).multiplyScalar(G),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),n.rectArea[A]=K,A++}else if(L.isPointLight){let K=e.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let W=L.shadow,Q=t.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=L.shadow.matrix,T++}n.point[g]=K,g++}else if(L.isHemisphereLight){let K=e.get(L);K.skyColor.copy(L.color).multiplyScalar(G),K.groundColor.copy(L.groundColor).multiplyScalar(G),n.hemi[S]=K,S++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==g||R.spotLength!==b||R.rectAreaLength!==A||R.hemiLength!==S||R.numSunShadows!==m||R.numDirectionalShadows!==E||R.numPointShadows!==T||R.numSpotShadows!==_||R.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=p,n.spot.length=b,n.rectArea.length=A,n.point.length=g,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-I,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=I,R.sunLength=f,R.directionalLength=p,R.pointLength=g,R.spotLength=b,R.rectAreaLength=A,R.hemiLength=S,R.numSunShadows=m,R.numDirectionalShadows=E,R.numPointShadows=T,R.numSpotShadows=_,R.numSpotMaps=M,n.version=op++)}function l(c,h){let d=0,u=0,f=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let b=0,A=c.length;b<A;b++){let S=c[b];if(S.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),d++}else if(S.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),u++}else if(S.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),m++}else if(S.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function Fh(i){let e=new cp(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function hp(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Fh(i),e.set(s,[o])):r>=a.length?(o=new Fh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var up=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dp=`uniform sampler2D shadow_pass;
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
}`,fp=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],pp=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Oh=new rt,mr=new P,pc=new P;function mp(i,e,t){let n=new ni,s=new ce,r=new ce,a=new ht,o=new Ea,l=new Ra,c={},h=t.maxTextureSize,d={[oi]:Nt,[Nt]:oi,[Rt]:Rt},u=new Tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:up,fragmentShader:dp}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new pt;m.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ut(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ai;let g=this.type;this.render=function(T,_,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===R1&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ai);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ei),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=g!==this.type;L&&_.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(G=>G.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,G=T.length;O<G;O++){let X=T[O],z=X.shadow;if(z===void 0){ke("WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let K=z.getFrameExtents();s.multiply(K),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,z.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===ps){if(X.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new en(s.x,s.y,{format:ci,type:yn,minFilter:Lt,magFilter:Lt,generateMipmaps:!1}),z.map.texture.name=X.name+".shadowMap",z.map.depthTexture=new Xn(s.x,s.y,Zt),z.map.depthTexture.name=X.name+".shadowMapDepth",z.map.depthTexture.format=Rn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=St,z.map.depthTexture.magFilter=St}else X.isPointLight?(z.map=new _r(s.x),z.map.depthTexture=new Ws(s.x,vn)):(z.map=new en(s.x,s.y),z.map.depthTexture=new Xn(s.x,s.y,vn)),z.map.depthTexture.name=X.name+".shadowMap",z.map.depthTexture.format=Rn,this.type===Ai?(z.map.depthTexture.compareFunction=W?Ql:Kl,z.map.depthTexture.minFilter=Lt,z.map.depthTexture.magFilter=Lt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=St,z.map.depthTexture.magFilter=St);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let Q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();X.isPointLight!==!0&&z.updateMatrices(X,M);let fe=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let Te=0;Te<Q;Te++){let qe=z.getCamera(Te);if(X.isPointLight){let Z=z.camera,ae=z.matrix,Re=X.distance||Z.far;Re!==Z.far&&(Z.far=Re,Z.updateProjectionMatrix()),mr.setFromMatrixPosition(X.matrixWorld),Z.position.copy(mr),pc.copy(Z.position),pc.add(fp[Te]),Z.up.copy(pp[Te]),Z.lookAt(pc),Z.updateMatrixWorld(),ae.makeTranslation(-mr.x,-mr.y,-mr.z),Oh.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Oh,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,Te),i.clear();else{Te===0&&(i.setRenderTarget(z.map),i.clear());let Z=z.getViewport(Te);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),F.viewport(a)}n=z.getFrustum(Te),S(_,M,qe,X,fe,this.type)}z.isPointLightShadow!==!0&&this.type===ps&&b(z,M),z.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(I,R,D)};function b(T,_){let M=e.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new en(s.x,s.y,{format:ci,type:yn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,M,u,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,M,f,x,null)}function A(T,_,M,I){let R=null,D=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)R=D;else if(R=M.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=R.uuid,L=_.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let G=O[L];G===void 0&&(G=R.clone(),O[L]=G,_.addEventListener("dispose",E)),R=G}if(R.visible=_.visible,R.wireframe=_.wireframe,I===ps?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:d[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=M}return R}function S(T,_,M,I,R,D){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===ps)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let O=e.update(T),G=T.material;if(Array.isArray(G)){let X=O.groups;for(let z=0,K=X.length;z<K;z++){let W=X[z],Q=G[W.materialIndex];if(Q&&Q.visible){let fe=A(T,Q,I,D);T.onBeforeShadow(i,T,_,M,O,fe,W),i.renderBufferDirect(M,null,O,fe,T,W),T.onAfterShadow(i,T,_,M,O,fe,W)}}}else if(G.visible){let X=A(T,G,I,D);T.onBeforeShadow(i,T,_,M,O,X,null),i.renderBufferDirect(M,null,O,X,T,null),T.onAfterShadow(i,T,_,M,O,X,null)}}let L=T.children;for(let O=0,G=L.length;O<G;O++)S(L[O],_,M,I,R,D)}function E(T){T.target.removeEventListener("dispose",E);for(let M in c){let I=c[M],R=T.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function gp(i,e){function t(){let C=!1,Y=new ht,ne=null,he=new ht(0,0,0,0);return{setMask:function(ve){ne!==ve&&!C&&(i.colorMask(ve,ve,ve,ve),ne=ve)},setLocked:function(ve){C=ve},setClear:function(ve,ye,He,ie,Ke){Ke===!0&&(ve*=ie,ye*=ie,He*=ie),Y.set(ve,ye,He,ie),he.equals(Y)===!1&&(i.clearColor(ve,ye,He,ie),he.copy(Y))},reset:function(){C=!1,ne=null,he.set(-1,0,0,0)}}}function n(){let C=!1,Y=!1,ne=null,he=null,ve=null;return{setReversed:function(ye){if(Y!==ye){let He=e.get("EXT_clip_control");ye?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),Y=ye;let ie=ve;ve=null,this.setClear(ie)}},getReversed:function(){return Y},setTest:function(ye){ye?ee(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(ye){ne!==ye&&!C&&(i.depthMask(ye),ne=ye)},setFunc:function(ye){if(Y&&(ye=lh[ye]),he!==ye){switch(ye){case na:i.depthFunc(i.NEVER);break;case ia:i.depthFunc(i.ALWAYS);break;case sa:i.depthFunc(i.LESS);break;case Qi:i.depthFunc(i.LEQUAL);break;case ra:i.depthFunc(i.EQUAL);break;case aa:i.depthFunc(i.GEQUAL);break;case oa:i.depthFunc(i.GREATER);break;case la:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=ye}},setLocked:function(ye){C=ye},setClear:function(ye){ve!==ye&&(ve=ye,Y&&(ye=1-ye),i.clearDepth(ye))},reset:function(){C=!1,ne=null,he=null,ve=null,Y=!1}}}function s(){let C=!1,Y=null,ne=null,he=null,ve=null,ye=null,He=null,ie=null,Ke=null;return{setTest:function(Ue){C||(Ue?ee(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(Ue){Y!==Ue&&!C&&(i.stencilMask(Ue),Y=Ue)},setFunc:function(Ue,Me,Qe){(ne!==Ue||he!==Me||ve!==Qe)&&(i.stencilFunc(Ue,Me,Qe),ne=Ue,he=Me,ve=Qe)},setOp:function(Ue,Me,Qe){(ye!==Ue||He!==Me||ie!==Qe)&&(i.stencilOp(Ue,Me,Qe),ye=Ue,He=Me,ie=Qe)},setLocked:function(Ue){C=Ue},setClear:function(Ue){Ke!==Ue&&(i.clearStencil(Ue),Ke=Ue)},reset:function(){C=!1,Y=null,ne=null,he=null,ve=null,ye=null,He=null,ie=null,Ke=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],x=null,p=!1,g=null,b=null,A=null,S=null,E=null,T=null,_=null,M=new Be(0,0,0),I=0,R=!1,D=null,F=null,L=null,O=null,G=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,K=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=K>=2);let Q=null,fe={},Te=i.getParameter(i.SCISSOR_BOX),qe=i.getParameter(i.VIEWPORT),Z=new ht().fromArray(Te),ae=new ht().fromArray(qe);function Re(C,Y,ne,he){let ve=new Uint8Array(4),ye=i.createTexture();i.bindTexture(C,ye),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<ne;He++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(Y+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return ye}let Fe={};Fe[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),Fe[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Fe[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(i.DEPTH_TEST),a.setFunc(Qi),ue(!1),Ve(Pl),ee(i.CULL_FACE),se(Ei);function ee(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function oe(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function et(C,Y){return C===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Y&&u[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),u[i.DRAW_FRAMEBUFFER]=Y,u[i.READ_FRAMEBUFFER]=Y,!0):u[C]===Y?!1:(i.bindFramebuffer(C,Y),u[C]=Y,!0)}function Ee(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),u[C]||null}function be(C,Y){let ne=m,he=!1;if(C){ne=f.get(Y),ne===void 0&&(ne=[],f.set(Y,ne));let ve=C.textures;if(ne.length!==ve.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,He=ve.length;ye<He;ye++)ne[ye]=i.COLOR_ATTACHMENT0+ye;ne.length=ve.length,he=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,he=!0);he&&i.drawBuffers(ne)}function We(C){return x!==C?(i.useProgram(C),x=C,!0):!1}let q={[Ri]:i.FUNC_ADD,[I1]:i.FUNC_SUBTRACT,[P1]:i.FUNC_REVERSE_SUBTRACT};q[L1]=i.MIN,q[D1]=i.MAX;let re={[N1]:i.ZERO,[U1]:i.ONE,[F1]:i.SRC_COLOR,[Nl]:i.SRC_ALPHA,[G1]:i.SRC_ALPHA_SATURATE,[k1]:i.DST_COLOR,[B1]:i.DST_ALPHA,[O1]:i.ONE_MINUS_SRC_COLOR,[Ul]:i.ONE_MINUS_SRC_ALPHA,[V1]:i.ONE_MINUS_DST_COLOR,[z1]:i.ONE_MINUS_DST_ALPHA,[H1]:i.CONSTANT_COLOR,[W1]:i.ONE_MINUS_CONSTANT_COLOR,[X1]:i.CONSTANT_ALPHA,[q1]:i.ONE_MINUS_CONSTANT_ALPHA};function se(C,Y,ne,he,ve,ye,He,ie,Ke,Ue){if(C===Ei){p===!0&&(oe(i.BLEND),p=!1);return}if(p===!1&&(ee(i.BLEND),p=!0),C!==C1){if(C!==g||Ue!==R){if((b!==Ri||E!==Ri)&&(i.blendEquation(i.FUNC_ADD),b=Ri,E=Ri),Ue)switch(C){case ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ar:i.blendFunc(i.ONE,i.ONE);break;case Ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ge("WebGLState: Invalid blending: ",C);break}else switch(C){case ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ll:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dl:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",C);break}A=null,S=null,T=null,_=null,M.set(0,0,0),I=0,g=C,R=Ue}return}ve=ve||Y,ye=ye||ne,He=He||he,(Y!==b||ve!==E)&&(i.blendEquationSeparate(q[Y],q[ve]),b=Y,E=ve),(ne!==A||he!==S||ye!==T||He!==_)&&(i.blendFuncSeparate(re[ne],re[he],re[ye],re[He]),A=ne,S=he,T=ye,_=He),(ie.equals(M)===!1||Ke!==I)&&(i.blendColor(ie.r,ie.g,ie.b,Ke),M.copy(ie),I=Ke),g=C,R=!1}function we(C,Y){C.side===Rt?oe(i.CULL_FACE):ee(i.CULL_FACE);let ne=C.side===Nt;Y&&(ne=!ne),ue(ne),C.blending===ms&&C.transparent===!1?se(Ei):se(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let he=C.stencilWrite;o.setTest(he),he&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ze(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(C){D!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),D=C)}function Ve(C){C!==A1?(ee(i.CULL_FACE),C!==F&&(C===Pl?i.cullFace(i.BACK):C===E1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),F=C}function Ce(C){C!==L&&(z&&i.lineWidth(C),L=C)}function Ze(C,Y,ne){C?(ee(i.POLYGON_OFFSET_FILL),(O!==Y||G!==ne)&&(O=Y,G=ne,a.getReversed()&&(Y=-Y,ne=-ne),i.polygonOffset(Y,ne))):oe(i.POLYGON_OFFSET_FILL)}function tt(C){C?ee(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function ot(C){C===void 0&&(C=i.TEXTURE0+X-1),Q!==C&&(i.activeTexture(C),Q=C)}function N(C,Y,ne){ne===void 0&&(Q===null?ne=i.TEXTURE0+X-1:ne=Q);let he=fe[ne];he===void 0&&(he={type:void 0,texture:void 0},fe[ne]=he),(he.type!==C||he.texture!==Y)&&(Q!==ne&&(i.activeTexture(ne),Q=ne),i.bindTexture(C,Y||Fe[C]),he.type=C,he.texture=Y)}function xt(){let C=fe[Q];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Je(){try{i.compressedTexImage2D(...arguments)}catch(C){Ge("WebGLState:",C)}}function lt(){try{i.compressedTexImage3D(...arguments)}catch(C){Ge("WebGLState:",C)}}function de(){try{i.texSubImage2D(...arguments)}catch(C){Ge("WebGLState:",C)}}function gt(){try{i.texSubImage3D(...arguments)}catch(C){Ge("WebGLState:",C)}}function Ie(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Ge("WebGLState:",C)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Ge("WebGLState:",C)}}function w(){try{i.texStorage2D(...arguments)}catch(C){Ge("WebGLState:",C)}}function v(){try{i.texStorage3D(...arguments)}catch(C){Ge("WebGLState:",C)}}function B(){try{i.texImage2D(...arguments)}catch(C){Ge("WebGLState:",C)}}function te(){try{i.texImage3D(...arguments)}catch(C){Ge("WebGLState:",C)}}function j(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function pe(C,Y){d[C]!==Y&&(i.pixelStorei(C,Y),d[C]=Y)}function ge(C){Z.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Z.copy(C))}function J(C){ae.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),ae.copy(C))}function $(C,Y){let ne=c.get(Y);ne===void 0&&(ne=new WeakMap,c.set(Y,ne));let he=ne.get(C);he===void 0&&(he=i.getUniformBlockIndex(Y,C.name),i.uniformBlockBinding(Y,he,he),ne.set(C,he))}function me(C,Y,ne){let ve=c.get(Y).get(C);l[ve]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,ne),l[ve]=ne)}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,fe={},u={},l={},f=new WeakMap,m=[],x=null,p=!1,g=null,b=null,A=null,S=null,E=null,T=null,_=null,M=new Be(0,0,0),I=0,R=!1,D=null,F=null,L=null,O=null,G=null,Z.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ee,disable:oe,bindFramebuffer:et,getBoundFramebuffer:Ee,drawBuffers:be,useProgram:We,setBlending:se,setMaterial:we,setFlipSided:ue,setCullFace:Ve,setLineWidth:Ce,setPolygonOffset:Ze,setScissorTest:tt,activeTexture:ot,bindTexture:N,unbindTexture:xt,compressedTexImage2D:Je,compressedTexImage3D:lt,texImage2D:B,texImage3D:te,pixelStorei:pe,getParameter:j,updateUBOMapping:$,uniformBlockBinding:me,texStorage2D:w,texStorage3D:v,texSubImage2D:de,texSubImage3D:gt,compressedTexSubImage2D:Ie,compressedTexSubImage3D:ze,scissor:ge,viewport:J,reset:Pe}}function _p(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,x=new FinalizationRegistry(w=>m.delete(w)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,v){return p?new OffscreenCanvas(w,v):es("canvas")}function b(w,v,B){let te=1,j=ze(w);if((j.width>B||j.height>B)&&(te=B/Math.max(j.width,j.height)),te<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let pe=Math.floor(te*j.width),ge=Math.floor(te*j.height);u===void 0&&(u=g(pe,ge));let J=v?g(pe,ge):u;return J.width=pe,J.height=ge,J.getContext("2d").drawImage(w,0,0,pe,ge),ke("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+pe+"x"+ge+")."),J}else return"data"in w&&ke("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),w;return w}function A(w){return w.type===Zt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function S(w){i.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(w,v,B,te,j,pe=!1){if(w!==null){if(i[w]!==void 0)return i[w];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ge;te&&(ge=e.get("EXT_texture_norm16"),ge||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=v;if(v===i.RED&&(B===i.FLOAT&&(J=i.R32F),B===i.HALF_FLOAT&&(J=i.R16F),B===i.UNSIGNED_BYTE&&(J=i.R8),B===i.UNSIGNED_SHORT&&ge&&(J=ge.R16_EXT),B===i.SHORT&&ge&&(J=ge.R16_SNORM_EXT)),v===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.R8UI),B===i.UNSIGNED_SHORT&&(J=i.R16UI),B===i.UNSIGNED_INT&&(J=i.R32UI),B===i.BYTE&&(J=i.R8I),B===i.SHORT&&(J=i.R16I),B===i.INT&&(J=i.R32I)),v===i.RG&&(B===i.FLOAT&&(J=i.RG32F),B===i.HALF_FLOAT&&(J=i.RG16F),B===i.UNSIGNED_BYTE&&(J=i.RG8),B===i.UNSIGNED_SHORT&&ge&&(J=ge.RG16_EXT),B===i.SHORT&&ge&&(J=ge.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RG8UI),B===i.UNSIGNED_SHORT&&(J=i.RG16UI),B===i.UNSIGNED_INT&&(J=i.RG32UI),B===i.BYTE&&(J=i.RG8I),B===i.SHORT&&(J=i.RG16I),B===i.INT&&(J=i.RG32I)),v===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RGB8UI),B===i.UNSIGNED_SHORT&&(J=i.RGB16UI),B===i.UNSIGNED_INT&&(J=i.RGB32UI),B===i.BYTE&&(J=i.RGB8I),B===i.SHORT&&(J=i.RGB16I),B===i.INT&&(J=i.RGB32I)),v===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),B===i.UNSIGNED_INT&&(J=i.RGBA32UI),B===i.BYTE&&(J=i.RGBA8I),B===i.SHORT&&(J=i.RGBA16I),B===i.INT&&(J=i.RGBA32I)),v===i.RGB&&(B===i.UNSIGNED_SHORT&&ge&&(J=ge.RGB16_EXT),B===i.SHORT&&ge&&(J=ge.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),v===i.RGBA){let $=pe?Us:it.getTransfer(j);B===i.FLOAT&&(J=i.RGBA32F),B===i.HALF_FLOAT&&(J=i.RGBA16F),B===i.UNSIGNED_BYTE&&(J=$===ft?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&ge&&(J=ge.RGBA16_EXT),B===i.SHORT&&ge&&(J=ge.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function _(w,v){let B;return w?v===null||v===vn||v===Ii?B=i.DEPTH24_STENCIL8:v===Zt?B=i.DEPTH32F_STENCIL8:v===gs&&(B=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===vn||v===Ii?B=i.DEPTH_COMPONENT24:v===Zt?B=i.DEPTH_COMPONENT32F:v===gs&&(B=i.DEPTH_COMPONENT16),B}function M(w,v){return A(w)===!0||w.isFramebufferTexture&&w.minFilter!==St&&w.minFilter!==Lt?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function I(w){let v=new WeakRef(w);n.get(w).__ref=v,m.add(v),x.register(w,v,v)}function R(w){let v=n.get(w).__ref;v!==void 0&&(m.delete(v),x.unregister(v))}function D(w){L(w.target)}function F(w){O(w.target)}function L(w){w.removeEventListener("dispose",D),R(w),X(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&d.delete(w)}function O(w){w.removeEventListener("dispose",F),R(w),K(w)}function G(){for(let w of m){let v=w.deref();v!==void 0&&(v.isRenderTarget===!0?O(v):L(v))}m.clear(),d.clear()}function X(w){let v=n.get(w);if(v.__webglInit===void 0)return;let B=w.source,te=f.get(B);if(te){let j=te[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&z(w),Object.keys(te).length===0&&f.delete(B)}n.remove(w)}function z(w){let v=n.get(w);i.deleteTexture(v.__webglTexture);let B=w.source,te=f.get(B);delete te[v.__cacheKey],a.memory.textures--}function K(w){let v=n.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();let B=w.depthTexture;if(B&&B.renderTarget===w&&L(B),w.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let pe=0;pe<v.__webglFramebuffer[j].length;pe++)i.deleteFramebuffer(v.__webglFramebuffer[j][pe]);else i.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)i.deleteFramebuffer(v.__webglFramebuffer[j]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let te=w.textures;for(let j=0,pe=te.length;j<pe;j++){let ge=n.get(te[j]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),a.memory.textures--),n.remove(te[j])}n.remove(w)}let W=0;function Q(){W=0}function fe(){return W}function Te(w){W=w}function qe(){let w=W;return w>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,w}function Z(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function ae(w,v){let B=n.get(w);if(w.isVideoTexture&&gt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&B.__version!==w.version){let te=w.image;if(te===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{se(B,w,v);return}}else w.isExternalTexture&&(B.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+v)}function Re(w,v){let B=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){se(B,w,v);return}else w.isExternalTexture&&(B.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+v)}function Fe(w,v){let B=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){se(B,w,v);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+v)}function ee(w,v){let B=n.get(w);if(w.version>0&&B.__version!==w.version){we(B,w,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+v)}let oe={[ca]:i.REPEAT,[An]:i.CLAMP_TO_EDGE,[ha]:i.MIRRORED_REPEAT},et={[St]:i.NEAREST,[Wa]:i.NEAREST_MIPMAP_NEAREST,[Wl]:i.NEAREST_MIPMAP_LINEAR,[Lt]:i.LINEAR,[J1]:i.LINEAR_MIPMAP_NEAREST,[Ci]:i.LINEAR_MIPMAP_LINEAR},Ee={[j1]:i.NEVER,[jl]:i.ALWAYS,[eh]:i.LESS,[Kl]:i.LEQUAL,[th]:i.EQUAL,[Ql]:i.GEQUAL,[nh]:i.GREATER,[ih]:i.NOTEQUAL};function be(w,v){let B=v.magFilter,te=v.minFilter;if(v.type===Zt&&v.format!==Rn&&v.format!==Ln&&e.has("OES_texture_float_linear")===!1&&((B!==St||te!==St&&te!==Wa)&&En("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=St,te=te!==St&&te!==Lt&&v.mipmaps.length>0?Wa:St),i.texParameteri(w,i.TEXTURE_WRAP_S,oe[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,oe[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,oe[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,et[B]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,et[te]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Ee[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===St||v.minFilter!==Wl&&v.minFilter!==Ci||v.type===Zt&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function We(w,v){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",D),I(v));let te=v.source,j=f.get(te);j===void 0&&(j={},f.set(te,j));let pe=Z(v);if(pe!==w.__cacheKey){j[pe]===void 0&&(j[pe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),j[pe].usedTimes++;let ge=j[w.__cacheKey];ge!==void 0&&(j[w.__cacheKey].usedTimes--,ge.usedTimes===0&&z(v)),w.__cacheKey=pe,w.__webglTexture=j[pe].texture}return B}function q(w,v,B){return Math.floor(Math.floor(w/B)/v)}function re(w,v,B,te){let pe=w.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,B,te,v.data);else{pe.sort((Pe,C)=>Pe.start-C.start);let ge=0;for(let Pe=1;Pe<pe.length;Pe++){let C=pe[ge],Y=pe[Pe],ne=C.start+C.count,he=q(Y.start,v.width,4),ve=q(C.start,v.width,4);Y.start<=ne+1&&he===ve&&q(Y.start+Y.count-1,v.width,4)===he?C.count=Math.max(C.count,Y.start+Y.count-C.start):(++ge,pe[ge]=Y)}pe.length=ge+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Pe=0,C=pe.length;Pe<C;Pe++){let Y=pe[Pe],ne=Math.floor(Y.start/4),he=Math.ceil(Y.count/4),ve=ne%v.width,ye=Math.floor(ne/v.width),He=he,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(i.TEXTURE_2D,0,ve,ye,He,ie,B,te,v.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function se(w,v,B){let te=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(te=i.TEXTURE_3D);let j=We(w,v),pe=v.source;t.bindTexture(te,w.__webglTexture,i.TEXTURE0+B);let ge=n.get(pe);if(pe.version!==ge.__version||j===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ie=it.getPrimaries(it.workingColorSpace),Ke=v.colorSpace===$n?null:it.getPrimaries(v.colorSpace),Ue=v.colorSpace===$n||ie===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let $=b(v.image,!1,s.maxTextureSize);$=Ie(v,$);let me=r.convert(v.format,v.colorSpace),Pe=r.convert(v.type),C=T(v.internalFormat,me,Pe,v.normalized,v.colorSpace,v.isVideoTexture);be(te,v);let Y,ne=v.mipmaps,he=v.isVideoTexture!==!0,ve=ge.__version===void 0||j===!0,ye=pe.dataReady,He=M(v,$);if(v.isDepthTexture)C=_(v.format===Ln,v.type),ve&&(he?t.texStorage2D(i.TEXTURE_2D,1,C,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,C,$.width,$.height,0,me,Pe,null));else if(v.isDataTexture)if(ne.length>0){he&&ve&&t.texStorage2D(i.TEXTURE_2D,He,C,ne[0].width,ne[0].height);for(let ie=0,Ke=ne.length;ie<Ke;ie++)Y=ne[ie],he?ye&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,me,Pe,Y.data):t.texImage2D(i.TEXTURE_2D,ie,C,Y.width,Y.height,0,me,Pe,Y.data);v.generateMipmaps=!1}else he?(ve&&t.texStorage2D(i.TEXTURE_2D,He,C,$.width,$.height),ye&&re(v,$,me,Pe)):t.texImage2D(i.TEXTURE_2D,0,C,$.width,$.height,0,me,Pe,$.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){he&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,C,ne[0].width,ne[0].height,$.depth);for(let ie=0,Ke=ne.length;ie<Ke;ie++)if(Y=ne[ie],v.format!==Mn)if(me!==null)if(he){if(ye)if(v.layerUpdates.size>0){let Ue=oc(Y.width,Y.height,v.format,v.type);for(let Me of v.layerUpdates){let Qe=Y.data.subarray(Me*Ue/Y.data.BYTES_PER_ELEMENT,(Me+1)*Ue/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,Me,Y.width,Y.height,1,me,Qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Y.width,Y.height,$.depth,me,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,C,Y.width,Y.height,$.depth,0,Y.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Y.width,Y.height,$.depth,me,Pe,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,C,Y.width,Y.height,$.depth,0,me,Pe,Y.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{he&&ve&&t.texStorage2D(i.TEXTURE_2D,He,C,ne[0].width,ne[0].height);for(let ie=0,Ke=ne.length;ie<Ke;ie++)Y=ne[ie],v.format!==Mn?me!==null?he?ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,me,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,C,Y.width,Y.height,0,Y.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?ye&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,me,Pe,Y.data):t.texImage2D(i.TEXTURE_2D,ie,C,Y.width,Y.height,0,me,Pe,Y.data)}else if(v.isDataArrayTexture)if(he){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,C,$.width,$.height,$.depth),ye)if(v.layerUpdates.size>0){let ie=oc($.width,$.height,v.format,v.type);for(let Ke of v.layerUpdates){let Ue=$.data.subarray(Ke*ie/$.data.BYTES_PER_ELEMENT,(Ke+1)*ie/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ke,$.width,$.height,1,me,Pe,Ue)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,me,Pe,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,C,$.width,$.height,$.depth,0,me,Pe,$.data);else if(v.isData3DTexture)he?(ve&&t.texStorage3D(i.TEXTURE_3D,He,C,$.width,$.height,$.depth),ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,me,Pe,$.data)):t.texImage3D(i.TEXTURE_3D,0,C,$.width,$.height,$.depth,0,me,Pe,$.data);else if(v.isFramebufferTexture){if(ve)if(he)t.texStorage2D(i.TEXTURE_2D,He,C,$.width,$.height);else{let ie=$.width,Ke=$.height;for(let Ue=0;Ue<He;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,C,ie,Ke,0,me,Pe,null),ie>>=1,Ke>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ie=i.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==ie){ie.appendChild($),d.add(v),ie.onpaint=Qe=>{let wt=Qe.changedElements;for(let hn of d)wt.includes(hn.image)&&(hn.needsUpdate=!0)},ie.requestPaint();return}let Ke;try{Ke=ie.getElementImageDefaultSize($)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;ie.requestPaint();return}let Ue=Math.ceil(Ke.width),Me=Math.ceil(Ke.height);if(Ue===0||Me===0)return;(ve||w.__width!==Ue||w.__height!==Me)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ue,Me,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=Ue,w.__height=Me),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Ue,height:Me}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ne.length>0){if(he&&ve){let ie=ze(ne[0]);t.texStorage2D(i.TEXTURE_2D,He,C,ie.width,ie.height)}for(let ie=0,Ke=ne.length;ie<Ke;ie++)Y=ne[ie],he?ye&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,me,Pe,Y):t.texImage2D(i.TEXTURE_2D,ie,C,me,Pe,Y);v.generateMipmaps=!1}else if(he){if(ve){let ie=ze($);t.texStorage2D(i.TEXTURE_2D,He,C,ie.width,ie.height)}ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Pe,$)}else t.texImage2D(i.TEXTURE_2D,0,C,me,Pe,$);A(v)&&v.mipmapsAutoUpdate===!0&&S(te),ge.__version=pe.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function we(w,v,B){if(v.image.length!==6)return;let te=We(w,v),j=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+B);let pe=n.get(j);if(j.version!==pe.__version||te===!0){t.activeTexture(i.TEXTURE0+B);let ge=it.getPrimaries(it.workingColorSpace),J=v.colorSpace===$n?null:it.getPrimaries(v.colorSpace),$=v.colorSpace===$n||ge===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let me=v.isCompressedTexture||v.image[0].isCompressedTexture,Pe=v.image[0]&&v.image[0].isDataTexture,C=[];for(let Me=0;Me<6;Me++)!me&&!Pe?C[Me]=b(v.image[Me],!0,s.maxCubemapSize):C[Me]=Pe?v.image[Me].image:v.image[Me],C[Me]=Ie(v,C[Me]);let Y=C[0],ne=r.convert(v.format,v.colorSpace),he=r.convert(v.type),ve=T(v.internalFormat,ne,he,v.normalized,v.colorSpace),ye=v.isVideoTexture!==!0,He=pe.__version===void 0||te===!0,ie=j.dataReady,Ke=M(v,Y);be(i.TEXTURE_CUBE_MAP,v);let Ue;if(v.isDepthTexture){if(ve=_(v.format===Ln,v.type),He)if(ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ve,Y.width,Y.height);else for(let Me=0;Me<6;Me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ve,Y.width,Y.height,0,ne,he,null)}else if(me){ye&&He&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,ve,Y.width,Y.height);for(let Me=0;Me<6;Me++){Ue=C[Me].mipmaps;for(let Qe=0;Qe<Ue.length;Qe++){let wt=Ue[Qe];v.format!==Mn?ne!==null?ye?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe,0,0,wt.width,wt.height,ne,wt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe,ve,wt.width,wt.height,0,wt.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe,0,0,wt.width,wt.height,ne,he,wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe,ve,wt.width,wt.height,0,ne,he,wt.data)}}}else{if(Ue=v.mipmaps,ye&&He){Ue.length>0&&Ke++;let Me=ze(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,ve,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(Pe){ye?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,C[Me].width,C[Me].height,ne,he,C[Me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ve,C[Me].width,C[Me].height,0,ne,he,C[Me].data);for(let Qe=0;Qe<Ue.length;Qe++){let hn=Ue[Qe].image[Me].image;ye?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe+1,0,0,hn.width,hn.height,ne,he,hn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe+1,ve,hn.width,hn.height,0,ne,he,hn.data)}}else{ye?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ne,he,C[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ve,ne,he,C[Me]);for(let Qe=0;Qe<Ue.length;Qe++){let wt=Ue[Qe];ye?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe+1,0,0,ne,he,wt.image[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Qe+1,ve,ne,he,wt.image[Me])}}}A(v)&&v.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),pe.__version=j.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function ue(w,v,B,te,j,pe){let ge=r.convert(B.format,B.colorSpace),J=r.convert(B.type),$=T(B.internalFormat,ge,J,B.normalized,B.colorSpace),me=n.get(v),Pe=n.get(B);if(Pe.__renderTarget=v,!me.__hasExternalTextures){let C=Math.max(1,v.width>>pe),Y=Math.max(1,v.height>>pe);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,pe,$,C,Y,v.depth,0,ge,J,null):t.texImage2D(j,pe,$,C,Y,0,ge,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),de(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,j,Pe.__webglTexture,0,lt(v)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,j,Pe.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(w,v,B){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){let te=v.depthTexture,j=te&&te.isDepthTexture?te.type:null,pe=_(v.stencilBuffer,j),ge=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt(v),pe,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt(v),pe,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,pe,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,w)}else{let te=v.textures;for(let j=0;j<te.length;j++){let pe=te[j],ge=r.convert(pe.format,pe.colorSpace),J=r.convert(pe.type),$=T(pe.internalFormat,ge,J,pe.normalized,pe.colorSpace);de(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt(v),$,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt(v),$,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,$,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(w,v,B){let te=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(v.depthTexture);j.__renderTarget=v;let pe=te?v.depthTexture.image[0]:v.depthTexture.image;(!j.__webglTexture||pe.width!==v.width||pe.height!==v.height)&&(pe.width=v.width,pe.height=v.height,v.depthTexture.needsUpdate=!0),te?ee(v.depthTexture,0):ae(v.depthTexture,0);let ge=j.__webglTexture,J=lt(v),$=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,me=v.depthTexture.format===Ln?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Rn)de(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,$,ge,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,me,$,ge,0);else if(v.depthTexture.format===Ln)de(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,$,ge,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,me,$,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(w){let v=n.get(w),B=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let te=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),te){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,te.removeEventListener("dispose",j)};te.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=te}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(B)for(let te=0;te<6;te++)Ce(v.__webglFramebuffer[te],w,te);else w.texture.mipmaps.length>0?Ce(v.__webglFramebuffer[0],w,0):Ce(v.__webglFramebuffer,w,0);else if(B){v.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[te]),v.__webglDepthbuffer[te]===void 0)v.__webglDepthbuffer[te]=i.createRenderbuffer(),Ve(v.__webglDepthbuffer[te],w,!1);else{let j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=v.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,pe)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ve(v.__webglDepthbuffer,w,!1);else{let j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(w,v,B){let te=n.get(w);v!==void 0&&ue(te.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Ze(w)}function ot(w){let v=w.texture,B=n.get(w),te=n.get(v);w.addEventListener("dispose",F),I(w);let j=w.textures,pe=w.isWebGLCubeRenderTarget===!0,ge=j.length>1;if(ge||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=v.version,a.memory.textures++),pe){B.__webglFramebuffer=[];for(let J=0;J<6;J++)if(v.mipmaps.length>0){B.__webglFramebuffer[J]=[];for(let $=0;$<v.mipmaps.length;$++)B.__webglFramebuffer[J][$]=i.createFramebuffer()}else B.__webglFramebuffer[J]=i.createFramebuffer()}else{if(v.mipmaps.length>0){B.__webglFramebuffer=[];for(let J=0;J<v.mipmaps.length;J++)B.__webglFramebuffer[J]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ge)for(let J=0,$=j.length;J<$;J++){let me=n.get(j[J]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&de(w)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let $=j[J];B.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[J]);let me=r.convert($.format,$.colorSpace),Pe=r.convert($.type),C=T($.internalFormat,me,Pe,$.normalized,$.colorSpace,w.isXRRenderTarget===!0),Y=lt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,C,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,B.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Ve(B.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),be(i.TEXTURE_CUBE_MAP,v);for(let J=0;J<6;J++)if(v.mipmaps.length>0)for(let $=0;$<v.mipmaps.length;$++)ue(B.__webglFramebuffer[J][$],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,$);else ue(B.__webglFramebuffer[J],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);A(v)?S(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let J=0,$=j.length;J<$;J++){let me=j[J],Pe=n.get(me),C=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(C=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,Pe.__webglTexture),be(C,me),ue(B.__webglFramebuffer,w,me,i.COLOR_ATTACHMENT0+J,C,0),A(me)&&S(C)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,te.__webglTexture),be(J,v),v.mipmaps.length>0)for(let $=0;$<v.mipmaps.length;$++)ue(B.__webglFramebuffer[$],w,v,i.COLOR_ATTACHMENT0,J,$);else ue(B.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,J,0);A(v)?S(J):v.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Ze(w)}function N(w){let v=w.textures;for(let B=0,te=v.length;B<te;B++){let j=v[B];if(A(j)&&j.mipmapsAutoUpdate===!0){let pe=E(w),ge=n.get(j).__webglTexture;t.bindTexture(pe,ge),S(pe),t.unbindTexture()}}}let xt=[];function Je(w){if(w.samples>0){if(de(w)===!1){let v=w.textures,B=w.width,te=w.height,j=i.COLOR_BUFFER_BIT,pe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(w),J=v.length>1;if(J)for(let me=0;me<v.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let me=0;me<v.length;me++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[me]);let Pe=n.get(v[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pe,0)}i.blitFramebuffer(0,0,B,te,0,0,B,te,j,i.NEAREST),l===!0&&(xt.length=0,xt.push(i.COLOR_ATTACHMENT0+me),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&xt.push(pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let me=0;me<v.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,ge.__webglColorRenderbuffer[me]);let Pe=n.get(v[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,Pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function lt(w){return Math.min(s.maxSamples,w.samples)}function de(w){let v=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function gt(w){let v=a.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function Ie(w,v){let B=w.colorSpace,te=w.format,j=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==vi&&B!==$n&&(it.getTransfer(B)===ft?(te!==Mn||j!==$t)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",B)),v}function ze(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=qe,this.resetTextureUnits=Q,this.getTextureUnits=fe,this.setTextureUnits=Te,this.setTexture2D=ae,this.setTexture2DArray=Re,this.setTexture3D=Fe,this.setTextureCube=ee,this.rebindTextures=tt,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=de,this.dispose=G}function xp(i,e){function t(n,s=$n){let r,a=it.getTransfer(s);if(n===$t)return i.UNSIGNED_BYTE;if(n===qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xl)return i.BYTE;if(n===ql)return i.SHORT;if(n===gs)return i.UNSIGNED_SHORT;if(n===Xa)return i.INT;if(n===vn)return i.UNSIGNED_INT;if(n===Zt)return i.FLOAT;if(n===yn)return i.HALF_FLOAT;if(n===Jl)return i.ALPHA;if(n===$l)return i.RGB;if(n===Mn)return i.RGBA;if(n===Rn)return i.DEPTH_COMPONENT;if(n===Ln)return i.DEPTH_STENCIL;if(n===Za)return i.RED;if(n===Ja)return i.RED_INTEGER;if(n===ci)return i.RG;if(n===$a)return i.RG_INTEGER;if(n===Ka)return i.RGBA_INTEGER;if(n===cr||n===hr||n===ur||n===dr)if(a===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qa||n===ja||n===eo||n===to)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===no||n===io||n===so||n===ro||n===ao||n===fr||n===oo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===no||n===io)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===so)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ro)return r.COMPRESSED_R11_EAC;if(n===ao)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fr)return r.COMPRESSED_RG11_EAC;if(n===oo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===_o||n===xo||n===vo||n===yo||n===Mo||n===So)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===co)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ho)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===po)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===go)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_o)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===So)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bo||n===To||n===wo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===bo)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ao||n===Eo||n===pr||n===Ro)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ao)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ro)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ii?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var vp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yp=`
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

}`,Sc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tt({vertexShader:vp,fragmentShader:yp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bc=class extends Cn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,x=typeof XRWebGLBinding<"u",p=new Sc,g={},b=t.getContextAttributes(),A=null,S=null,E=[],T=[],_=new ce,M=null,I=null,R=new kt;R.viewport=new ht;let D=new kt;D.viewport=new ht;let F=[R,D],L=new Va,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ae=E[Z];return ae===void 0&&(ae=new is,E[Z]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(Z){let ae=E[Z];return ae===void 0&&(ae=new is,E[Z]=ae),ae.getGripSpace()},this.getHand=function(Z){let ae=E[Z];return ae===void 0&&(ae=new is,E[Z]=ae),ae.getHandSpace()};function X(Z){let ae=T.indexOf(Z.inputSource);if(ae===-1)return;let Re=E[ae];Re!==void 0&&(Re.update(Z.inputSource,Z.frame,c||a),Re.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<E.length;Z++){let ae=T[Z];ae!==null&&(T[Z]=null,E[Z].disconnect(ae))}O=null,G=null,p.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(A),f=null,u=null,d=null,s=null,S=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",z),s.addEventListener("inputsourceschange",K),b.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Fe=null,ee=null;b.depth&&(ee=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=b.stencil?Ln:Rn,Fe=b.stencil?Ii:vn);let oe={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(oe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new en(u.textureWidth,u.textureHeight,{format:Mn,type:$t,depthTexture:new Xn(u.textureWidth,u.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Re={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new en(f.framebufferWidth,f.framebufferHeight,{format:Mn,type:$t,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),qe.setContext(s),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(Z){for(let ae=0;ae<Z.removed.length;ae++){let Re=Z.removed[ae],Fe=T.indexOf(Re);Fe>=0&&(T[Fe]=null,E[Fe].disconnect(Re))}for(let ae=0;ae<Z.added.length;ae++){let Re=Z.added[ae],Fe=T.indexOf(Re);if(Fe===-1){for(let oe=0;oe<E.length;oe++)if(oe>=T.length){T.push(Re),Fe=oe;break}else if(T[oe]===null){T[oe]=Re,Fe=oe;break}if(Fe===-1)break}let ee=E[Fe];ee&&ee.connect(Re)}}function W(Z,ae){ae===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ae.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ae=Z.near,Re=Z.far;p.texture!==null&&(p.depthNear>0&&(ae=p.depthNear),p.depthFar>0&&(Re=p.depthFar)),L.near=D.near=R.near=ae,L.far=D.far=R.far=Re,(O!==L.near||G!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,G=L.far),L.layers.mask=Z.layers.mask|6,R.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;let Fe=Z.parent,ee=L.cameras;W(L,Fe);for(let oe=0;oe<ee.length;oe++)W(ee[oe],Fe);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,L,Fe)};function Q(Z,ae,Re){Re===null?Z.matrix.copy(ae.matrixWorld):(Z.matrix.copy(Re.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ae.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ae.projectionMatrix),Z.projectionMatrixInverse.copy(ae.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=da*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(Z){return g[Z]};let fe=null;function Te(Z,ae){if(h=ae.getViewerPose(c||a),m=ae,h!==null){let Re=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Fe=!1;Re.length!==L.cameras.length&&(L.cameras.length=0,Fe=!0);for(let Ee=0;Ee<Re.length;Ee++){let be=Re[Ee],We=null;if(f!==null)We=f.getViewport(be);else{let re=d.getViewSubImage(u,be);We=re.viewport,Ee===0&&(e.setRenderTargetTextures(S,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(S))}let q=F[Ee];q===void 0&&(q=new kt,q.layers.enable(Ee),q.viewport=new ht,F[Ee]=q),q.matrix.fromArray(be.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(be.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(We.x,We.y,We.width,We.height),Ee===0&&(L.matrix.copy(q.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Fe===!0&&L.cameras.push(q)}let ee=s.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Ee=d.getDepthInformation(Re[0]);Ee&&Ee.isValid&&Ee.texture&&p.init(Ee,s.renderState)}if(ee&&ee.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let Ee=0;Ee<Re.length;Ee++){let be=Re[Ee].camera;if(be){let We=g[be];We||(We=new Xs,g[be]=We);let q=d.getCameraImage(be);We.sourceTexture=q}}}}for(let Re=0;Re<E.length;Re++){let Fe=T[Re],ee=E[Re];Fe!==null&&ee!==void 0&&ee.update(Fe,ae,c||a)}fe&&fe(Z,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),m=null}let qe=new Bh;qe.setAnimationLoop(Te),this.setAnimationLoop=function(Z){fe=Z},this.dispose=function(){}}},Mp=new rt,Zh=new Ye;Zh.set(-1,0,0,0,1,0,0,0,1);function Sp(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,sc(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,b,A,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,S)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,b,A):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Nt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Nt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let b=e.get(g),A=b.envMap,S=b.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(Mp.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Zh),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,b,A){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*b,p.scale.value=A*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,b){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Nt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let b=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bp(i,e,t,n){let s={},r={};function a(b,A){let S=A.program;n.uniformBlockBinding(b,S,s[b.id])}function o(b,A){let S=s[b.id];S===void 0&&(m(b),S=l(b),s[b.id]=S,b.addEventListener("dispose",p));let E=A.program;n.updateUBOMapping(b,E);let T=e.render.frame;r[b.id]!==T&&(c(b),r[b.id]=T)}function l(b){let A=i.createBuffer(),S=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(b){let A=s[b.id],S=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let T=0,_=S.length;T<_;T++){let M=S[T];if(Array.isArray(M))for(let I=0,R=M.length;I<R;I++)h(M[I],T,I,E);else h(M,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,A,S,E){if(u(b,A,S,E)===!0){let T=b.__offset,_=b.value;if(Array.isArray(_)){let M=0;for(let I=0;I<_.length;I++){let R=_[I],D=x(R,!0);d(R,b.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,b.__data)}}function d(b,A,S){typeof b=="number"||typeof b=="boolean"?A[S]=b:b.isMatrix3?(A[S]=b.elements[0],A[S+1]=b.elements[1],A[S+2]=b.elements[2],A[S+3]=0,A[S+4]=b.elements[3],A[S+5]=b.elements[4],A[S+6]=b.elements[5],A[S+7]=0,A[S+8]=b.elements[6],A[S+9]=b.elements[7],A[S+10]=b.elements[8],A[S+11]=0):ArrayBuffer.isView(b)?A.set(b.subarray(0,A.length-S),S):b.toArray(A,S)}function u(b,A,S,E){let T=b.value,_=A+"_"+S;if(Array.isArray(T)){E[_]===void 0&&(E[_]=[]);let M=E[_],I=!1;for(let R=0;R<T.length;R++)f(T[R],M,R)===!0&&(I=!0);return I}return f(T,E,_)}function f(b,A,S){if(A[S]===void 0)return typeof b=="number"||typeof b=="boolean"?A[S]=b:ArrayBuffer.isView(b)?A[S]=b.slice():A[S]=b.clone(),!0;{let E=A[S];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return A[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(E.equals(b)===!1)return E.copy(b),!0}}return!1}function m(b){let A=b.uniforms,S=0,E=16;for(let _=0,M=A.length;_<M;_++){let I=Array.isArray(A[_])?A[_]:[A[_]];for(let R=0,D=I.length;R<D;R++){let F=I[R],L=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(A[_])||Array.isArray(F.value),G=S;for(let z=0,K=L.length;z<K;z++){let W=L[z],Q=x(W,O),fe=S%E,Te=fe%Q.boundary,qe=fe+Te;S+=Te,qe!==0&&E-qe<Q.storage&&(S+=E-qe),z===0&&(G=S),S+=Q.storage}let X=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new X((S-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}let T=S%E;return T>0&&(S+=E-T),b.__size=S,b.__cache={},this}function x(b,A){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",b),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(b){let A=b.target;A.removeEventListener("dispose",p),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:g}}var Tp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Dn=null;function wp(){return Dn===null&&(Dn=new ks(Tp,16,16,ci,yn),Dn.name="DFG_LUT",Dn.minFilter=Lt,Dn.magFilter=Lt,Dn.wrapS=An,Dn.wrapT=An,Dn.generateMipmaps=!1,Dn.needsUpdate=!0),Dn}var Fo=class{constructor(e={}){let{canvas:t=rh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=$t}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=f,p=new Set([Ka,$a,Ja]),g=new Set([$t,vn,gs,Ii,qa,Ya]),b=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,_=[],M=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,F=null,L=null,O=null,G=null;this._outputColorSpace=jt;let X=0,z=0,K=null,W=-1,Q=null,fe=new ht,Te=new ht,qe=null,Z=new Be(0),ae=0,Re=t.width,Fe=t.height,ee=1,oe=null,et=null,Ee=new ht(0,0,Re,Fe),be=new ht(0,0,Re,Fe),We=!1,q=new ni,re=new ga,se=!1,we=!1,ue=new rt,Ve=new P,Ce=new ht,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function ot(){return K===null?ee:1}let N=n;function xt(y,U){return t.getContext(y,U)}let Je,lt,de,gt,Ie,ze,w,v,B,te,j,pe,ge,J,$,me,Pe,C,Y,ne,he,ve,ye;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Me,!1),N===null){let U="webgl2";if(N=xt(U,y),N===null)throw xt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(y){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Ge("WebGLRenderer: "+y.message),y}function He(){Je=new F3(N),Je.init(),he=new xp(N,Je),lt=new w3(N,Je,e,he),de=new gp(N,Je),lt.reversedDepthBuffer&&u&&de.buffers.depth.setReversed(!0),L=N.createFramebuffer(),O=N.createFramebuffer(),G=N.createFramebuffer(),gt=new z3(N),Ie=new np,ze=new _p(N,Je,de,Ie,lt,he,gt),w=new U3(R),v=new Od(N),ve=new b3(N,v),B=new O3(N,v,gt,ve),te=new V3(N,B,v,ve,gt),C=new k3(N,lt,ze),$=new A3(Ie),j=new tp(R,w,Je,lt,ve,$),pe=new Sp(R,Ie),ge=new sp,J=new hp(Je),Pe=new S3(R,w,de,te,m,l),me=new mp(R,te,lt),ye=new bp(N,gt,lt,de),Y=new T3(N,Je,gt),ne=new B3(N,Je,gt),gt.programs=j.programs,R.capabilities=lt,R.extensions=Je,R.properties=Ie,R.renderLists=ge,R.shadowMap=me,R.state=de,R.info=gt}x!==$t&&(I=new H3(x,t.width,t.height,o,s,r));let ie=new bc(R,N);this.xr=ie,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let y=Je.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Je.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(y){y===void 0||y===ee||(ee=y,this.setSize(Re,Fe,!1))},this.getSize=function(y){return y.set(Re,Fe)},this.setSize=function(y,U,H=!0){if(ie.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=y,Fe=U,t.width=Math.floor(y*ee),t.height=Math.floor(U*ee),H===!0&&(t.style.width=y+"px",t.style.height=U+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(Re*ee,Fe*ee).floor()},this.setDrawingBufferSize=function(y,U,H){Re=y,Fe=U,ee=H,t.width=Math.floor(y*H),t.height=Math.floor(U*H),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,y,U)},this.setEffects=function(y){if(x===$t){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let U=0;U<y.length;U++)if(y[U].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(fe)},this.getViewport=function(y){return y.copy(Ee)},this.setViewport=function(y,U,H,k){y.isVector4?Ee.set(y.x,y.y,y.z,y.w):Ee.set(y,U,H,k),de.viewport(fe.copy(Ee).multiplyScalar(ot()).round())},this.getScissor=function(y){return y.copy(be)},this.setScissor=function(y,U,H,k){y.isVector4?be.set(y.x,y.y,y.z,y.w):be.set(y,U,H,k),de.scissor(Te.copy(be).multiplyScalar(ot()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(y){de.setScissorTest(We=y)},this.setOpaqueSort=function(y){oe=y},this.setTransparentSort=function(y){et=y},this.getClearColor=function(y){return y.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(y=!0,U=!0,H=!0){let k=0;if(y){let V=!1;if(K!==null){let _e=K.texture.format;V=p.has(_e)}if(V){let _e=K.texture.type,Le=g.has(_e),xe=Pe.getClearColor(),Ae=Pe.getClearAlpha(),Oe=xe.r,Xe=xe.g,at=xe.b;Le?(b[0]=Oe,b[1]=Xe,b[2]=at,b[3]=Ae,N.clearBufferuiv(N.COLOR,0,b)):(A[0]=Oe,A[1]=Xe,A[2]=at,A[3]=Ae,N.clearBufferiv(N.COLOR,0,A))}else k|=N.COLOR_BUFFER_BIT}U&&(k|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(k|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&N.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),F=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),I!==null&&I.dispose(),Pe.dispose(),ge.dispose(),J.dispose(),ze.dispose(),Ie.dispose(),w.dispose(),te.dispose(),B.dispose(),ve.dispose(),ye.dispose(),j.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Pc),ie.removeEventListener("sessionend",Lc),ui.stop()};function Ke(y){y.preventDefault(),tc("WebGLRenderer: Context Lost."),D=!0}function Ue(){tc("WebGLRenderer: Context Restored."),D=!1;let y=gt.autoReset,U=me.enabled,H=me.autoUpdate,k=me.needsUpdate,V=me.type;He(),gt.autoReset=y,me.enabled=U,me.autoUpdate=H,me.needsUpdate=k,me.type=V}function Me(y){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Qe(y){let U=y.target;U.removeEventListener("dispose",Qe),wt(U)}function wt(y){hn(y),Ie.remove(y)}function hn(y){let U=Ie.get(y).programs;U!==void 0&&(U.forEach(function(H){j.releaseProgram(H)}),(y.isShaderMaterial||y.isNodeMaterial)&&j.releaseShaderCache(y))}this.renderBufferDirect=function(y,U,H,k,V,_e){U===null&&(U=Ze);let Le=V.isMesh&&V.matrixWorld.determinantAffine()<0,xe=mu(y,U,H,k,V);de.setMaterial(k,Le);let Ae=H.index,Oe=1;if(k.wireframe===!0){if(Ae=B.getWireframeAttribute(H),Ae===void 0)return;Oe=2}let Xe=H.drawRange,at=H.attributes.position,Ne=Xe.start*Oe,nt=(Xe.start+Xe.count)*Oe;_e!==null&&(Ne=Math.max(Ne,_e.start*Oe),nt=Math.min(nt,(_e.start+_e.count)*Oe)),Ae!==null?(Ne=Math.max(Ne,0),nt=Math.min(nt,Ae.count)):at!=null&&(Ne=Math.max(Ne,0),nt=Math.min(nt,at.count));let bt=nt-Ne;if(bt<0||bt===1/0)return;ve.setup(V,k,xe,H,Ae);let _t,mt=Y;if(Ae!==null&&(_t=v.get(Ae),mt=ne,mt.setIndex(_t)),V.isMesh)k.wireframe===!0?(de.setLineWidth(k.wireframeLinewidth*ot()),mt.setMode(N.LINES)):mt.setMode(N.TRIANGLES);else if(V.isLine){let Ft=k.linewidth;Ft===void 0&&(Ft=1),de.setLineWidth(Ft*ot()),V.isLineSegments?mt.setMode(N.LINES):V.isLineLoop?mt.setMode(N.LINE_LOOP):mt.setMode(N.LINE_STRIP)}else V.isPoints?mt.setMode(N.POINTS):V.isSprite&&mt.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))mt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ft=V._multiDrawStarts,De=V._multiDrawCounts,qt=V._multiDrawCount,dt=Ae?v.get(Ae).bytesPerElement:1,di=Ie.get(k).currentProgram.getUniforms();for(let Ot=0;Ot<qt;Ot++)di.setValue(N,"_gl_DrawID",Ot),mt.render(Ft[Ot]/dt,De[Ot])}else if(V.isInstancedMesh)mt.renderInstances(Ne,bt,V.count);else if(H.isInstancedBufferGeometry){let Ft=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,De=Math.min(H.instanceCount,Ft);mt.renderInstances(Ne,bt,De)}else mt.render(Ne,bt)};function Ic(y,U,H,k){F!==null&&y.isNodeMaterial&&F.setObject(k,y),se===!0&&$.setState(y,H,!1),y.transparent===!0&&y.side===Rt&&y.forceSinglePass===!1?(y.side=Nt,y.needsUpdate=!0,bs(y,U,k),y.side=oi,y.needsUpdate=!0,bs(y,U,k),y.side=Rt):bs(y,U,k)}this.compile=function(y,U,H=null){H===null&&(H=y),F!==null&&F.renderStart(y,U,H),T=J.get(H),T.init(U),M.push(T),H.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),y!==H&&y.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),we=this.localClippingEnabled,se=$.init(this.clippingPlanes,we),se===!0&&$.setGlobalState(this.clippingPlanes,U),F!==null&&me.render(T.state.shadowsArray,H,U);let k=new Set;return y.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let _e=V.material;if(_e)if(Array.isArray(_e))for(let Le=0;Le<_e.length;Le++){let xe=_e[Le];Ic(xe,H,U,V),k.add(xe)}else Ic(_e,H,U,V),k.add(_e)}),T=M.pop(),F!==null&&F.renderEnd(),k},this.compileAsync=function(y,U,H=null){let k=this.compile(y,U,H);return new Promise(V=>{function _e(){if(k.forEach(function(Le){let Ae=Ie.get(Le).currentProgram;(Ae===void 0||Ae.isReady())&&k.delete(Le)}),k.size===0){V(y);return}setTimeout(_e,10)}Je.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Wo=null;function fu(y){Wo&&Wo(y)}function Pc(){ui.stop()}function Lc(){ui.start()}let ui=new Bh;ui.setAnimationLoop(fu),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(y){Wo=y,ie.setAnimationLoop(y),y===null?ui.stop():ui.start()},ie.addEventListener("sessionstart",Pc),ie.addEventListener("sessionend",Lc),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(y,U);let H=ie.enabled===!0&&ie.isPresenting===!0,k=I!==null&&(K===null||H)&&I.begin(R,K);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(U),U=ie.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,U,K),T=J.get(y,M.length),T.init(U),T.state.textureUnits=ze.getTextureUnits(),M.push(T),ue.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?re.setFromArrayCamera(U):q.setFromProjectionMatrix(ue,on,U.reversedDepth),we=this.localClippingEnabled,se=$.init(this.clippingPlanes,we),E=ge.get(y,_.length),E.init(),_.push(E),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Le=R.xr.getDepthSensingMesh();Le!==null&&Xo(Le,U,-1/0,R.sortObjects)}Xo(y,U,0,R.sortObjects),E.finish(),F!==null&&F.updateLights(T.state.lightsArray),R.sortObjects===!0&&E.sort(oe,et),tt=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,tt&&Pe.addToRenderList(E,y),this.info.autoReset===!0&&this.info.reset(),se===!0&&$.beginShadows();let V=T.state.shadowsArray;if(me.render(V,y,U),se===!0&&$.endShadows(),(k&&I.hasRenderPass())===!1){let Le=E.opaque,xe=E.transmissive;if(T.setupLights(),U.isArrayCamera){let Ae=U.cameras;if(xe.length>0)for(let Oe=0,Xe=Ae.length;Oe<Xe;Oe++){let at=Ae[Oe];Nc(Le,xe,y,at)}tt&&Pe.render(y);for(let Oe=0,Xe=Ae.length;Oe<Xe;Oe++){let at=Ae[Oe];Dc(E,y,at,at.viewport)}}else xe.length>0&&Nc(Le,xe,y,U),tt&&Pe.render(y),Dc(E,y,U)}K!==null&&z===0&&(ze.updateMultisampleRenderTarget(K),ze.updateRenderTargetMipmap(K)),k&&I.end(R),y.isScene===!0&&y.onAfterRender(R,y,U),ve.resetDefaultState(),W=-1,Q=null,M.pop(),M.length>0?(T=M[M.length-1],ze.setTextureUnits(T.state.textureUnits),se===!0&&$.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,F!==null&&F.renderEnd()};function Xo(y,U,H,k){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)H=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(U);else if(y.isLight)T.pushLight(y),y.castShadow&&T.pushShadow(y);else if(y.isSprite){let Le=U.isArrayCamera?re:q;if(!y.frustumCulled||y.intersectsFrustum(Le)){k&&Ce.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ue);let xe=te.update(y),Ae=y.material;Ae.visible&&E.push(y,xe,Ae,H,Ce.z,null,U)}}else if(y.isMesh||y.isLine||y.isPoints){let Le=U.isArrayCamera?re:q;if(!y.frustumCulled||y.intersectsFrustum(Le)){let xe=te.update(y),Ae=y.material;if(k&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ce.copy(y.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Ce.copy(xe.boundingSphere.center)),Ce.applyMatrix4(y.matrixWorld).applyMatrix4(ue)),Array.isArray(Ae)){let Oe=xe.groups;for(let Xe=0,at=Oe.length;Xe<at;Xe++){let Ne=Oe[Xe],nt=Ae[Ne.materialIndex];nt&&nt.visible&&E.push(y,xe,nt,H,Ce.z,Ne,U)}}else Ae.visible&&E.push(y,xe,Ae,H,Ce.z,null,U)}}}let _e=y.children;for(let Le=0,xe=_e.length;Le<xe;Le++)Xo(_e[Le],U,H,k)}function Dc(y,U,H,k){let{opaque:V,transmissive:_e,transparent:Le}=y;T.setupLightsView(H),se===!0&&$.setGlobalState(R.clippingPlanes,H),k&&de.viewport(fe.copy(k)),V.length>0&&Mr(V,U,H),_e.length>0&&Mr(_e,U,H),Le.length>0&&Mr(Le,U,H),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Nc(y,U,H,k){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[k.id]===void 0){let Ne=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[k.id]=new en(1,1,{generateMipmaps:!0,type:Ne?yn:$t,minFilter:Ci,samples:Math.max(4,lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let _e=T.state.transmissionRenderTarget[k.id],Le=k.viewport||fe;_e.setSize(Le.z*R.transmissionResolutionScale,Le.w*R.transmissionResolutionScale);let xe=R.getRenderTarget(),Ae=R.getActiveCubeFace(),Oe=R.getActiveMipmapLevel();R.setRenderTarget(_e),R.getClearColor(Z),ae=R.getClearAlpha(),ae<1&&R.setClearColor(16777215,.5),R.clear(),tt&&Pe.render(H);let Xe=R.toneMapping;R.toneMapping=Pn;let at=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),T.setupLightsView(k),se===!0&&$.setGlobalState(R.clippingPlanes,k),Mr(y,H,k),ze.updateMultisampleRenderTarget(_e),ze.updateRenderTargetMipmap(_e),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let nt=0,bt=U.length;nt<bt;nt++){let _t=U[nt],{object:mt,geometry:Ft,material:De,group:qt}=_t;if(De.side===Rt&&mt.layers.test(k.layers)){let dt=De.side;De.side=Nt,De.needsUpdate=!0,Uc(mt,H,k,Ft,De,qt),De.side=dt,De.needsUpdate=!0,Ne=!0}}Ne===!0&&(ze.updateMultisampleRenderTarget(_e),ze.updateRenderTargetMipmap(_e))}R.setRenderTarget(xe,Ae,Oe),R.setClearColor(Z,ae),at!==void 0&&(k.viewport=at),R.toneMapping=Xe}function Mr(y,U,H){let k=U.isScene===!0?U.overrideMaterial:null;for(let V=0,_e=y.length;V<_e;V++){let Le=y[V],{object:xe,geometry:Ae,group:Oe}=Le,Xe=Le.material;Xe.allowOverride===!0&&k!==null&&(Xe=k),xe.layers.test(H.layers)&&Uc(xe,U,H,Ae,Xe,Oe)}}function Uc(y,U,H,k,V,_e){F!==null&&V.isNodeMaterial&&F.setObject(y,V),y.onBeforeRender(R,U,H,k,V,_e),y.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),V.onBeforeRender(R,U,H,k,y,_e),V.transparent===!0&&V.side===Rt&&V.forceSinglePass===!1?(V.side=Nt,V.needsUpdate=!0,R.renderBufferDirect(H,U,k,V,y,_e),V.side=oi,V.needsUpdate=!0,R.renderBufferDirect(H,U,k,V,y,_e),V.side=Rt):R.renderBufferDirect(H,U,k,V,y,_e),y.onAfterRender(R,U,H,k,V,_e)}function Fc(y){let U=0;for(let H of y)H.texture!==null&&U++;return U}function bs(y,U,H){U.isScene!==!0&&(U=Ze);let k=Ie.get(y),V=T.state.lights,_e=T.state.shadowsArray,Le=V.state.version,xe=j.getParameters(y,V.state,_e,U,H,T.state.lightProbeGridArray),Ae=j.getProgramCacheKey(xe),Oe=k.programs;k.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?U.environment:null,k.fog=U.fog;let Xe=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;k.envMap=w.get(y.envMap||k.environment,Xe),k.envMapRotation=k.environment!==null&&y.envMap===null?U.environmentRotation:y.envMapRotation,Oe===void 0&&(y.addEventListener("dispose",Qe),Oe=new Map,k.programs=Oe,k.programVariants=new Map);let at=Oe.get(Ae);if(at!==void 0){if(k.currentProgram===at&&k.lightsStateVersion===Le)return Bc(y,xe),at}else xe.uniforms=j.getUniforms(y),F!==null&&y.isNodeMaterial&&F.build(y,H,xe),y.onBeforeCompile(xe,R),at=j.acquireProgram(xe,Ae),Oe.set(Ae,at),k.uniforms=xe.uniforms;let Ne=k.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ne.clippingPlanes=$.uniform),Bc(y,xe),k.needsLights=_u(y),k.lightsStateVersion=Le,k.needsLights&&(Ne.ambientLightColor.value=V.state.ambient,Ne.sunLights.value=V.state.sun,Ne.sunLightShadows.value=V.state.sunShadow,Ne.directionalLights.value=V.state.directional,Ne.directionalLightShadows.value=V.state.directionalShadow,Ne.spotLights.value=V.state.spot,Ne.spotLightShadows.value=V.state.spotShadow,Ne.rectAreaLights.value=V.state.rectArea,Ne.ltc_1.value=V.state.rectAreaLTC1,Ne.ltc_2.value=V.state.rectAreaLTC2,Ne.pointLights.value=V.state.point,Ne.pointLightShadows.value=V.state.pointShadow,Ne.hemisphereLights.value=V.state.hemi,Ne.sunShadowMatrix.value=V.state.sunShadowMatrix,Ne.sunShadowCascade.value=V.state.sunShadowCascade,Ne.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ne.spotLightMatrix.value=V.state.spotLightMatrix,Ne.spotLightMap.value=V.state.spotLightMap,Ne.pointShadowMatrix.value=V.state.pointShadowMatrix),k.numLightProbeGrids=Fc(T.state.lightProbeGridArray),k.currentProgram=at,k.uniformsList=null,at}function pu(y,U,H,k,V){let _e=Ie.get(y),Le=_e.currentProgram.id+","+k+","+V,xe=_e.programVariants.get(Le);return xe===void 0?(xe=bs(y,U,H),_e.programVariants.set(Le,xe)):(_e.currentProgram=xe,_e.uniformsList=null,_e.outputColorSpace=k,_e.toneMapping=V),xe}function Oc(y){if(y.uniformsList===null){let U=y.currentProgram.getUniforms();y.uniformsList=xs.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function Bc(y,U){let H=Ie.get(y);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function mu(y,U,H,k,V){U.isScene!==!0&&(U=Ze),ze.resetTextureUnits();let _e=U.fog,Le=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?U.environment:null,xe=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:it.workingColorSpace,Ae=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Oe=w.get(k.envMap||Le,Ae),Xe=k.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,at=!!H.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ne=!!H.morphAttributes.position,nt=!!H.morphAttributes.normal,bt=!!H.morphAttributes.color,_t=Pn;k.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(_t=R.toneMapping);let mt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ft=mt!==void 0?mt.length:0,De=Ie.get(k),qt=T.state.lights;if(se===!0&&(we===!0||y!==Q)){let vt=y===Q&&k.id===W;$.setState(k,y,vt)}let dt=!1,di=!1;k.version===De.__version?De.needsLights&&De.lightsStateVersion!==qt.state.version||V.isBatchedMesh&&De.batching===!1||!V.isBatchedMesh&&De.batching===!0||V.isBatchedMesh&&De.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&De.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&De.instancing===!1||!V.isInstancedMesh&&De.instancing===!0||V.isSkinnedMesh&&De.skinning===!1||!V.isSkinnedMesh&&De.skinning===!0||V.isInstancedMesh&&De.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&De.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&De.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&De.instancingMorph===!1&&V.morphTexture!==null||De.envMap!==Oe||k.fog===!0&&De.fog!==_e||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==$.numPlanes||De.numIntersection!==$.numIntersection)||De.vertexAlphas!==Xe||De.vertexTangents!==at||De.morphTargets!==Ne||De.morphNormals!==nt||De.morphColors!==bt||De.morphTargetsCount!==Ft||De.numLightProbeGrids!==Fc(T.state.lightProbeGridArray)?dt=!0:(De.outputColorSpace!==xe||De.toneMapping!==_t)&&(di=!0):(dt=!0,De.__version=k.version);let Ot=De.currentProgram;(dt===!0||di===!0)&&(Ot=di===!0?pu(k,U,V,xe,_t):bs(k,U,V),F&&k.isNodeMaterial&&F.onUpdateProgram(k,Ot,De));let Sr=!1,Kn=!1,fi=!1,ct=Ot.getUniforms(),Pt=De.uniforms;if(de.useProgram(Ot.program)&&(Sr=!0,Kn=!0,fi=!0),k.id!==W&&(W=k.id,Kn=!0),Sr||Q!==y){de.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ct.setValue(N,"projectionMatrix",y.projectionMatrix),ct.setValue(N,"viewMatrix",y.matrixWorldInverse);let Et=ct.map.cameraPosition;Et!==void 0&&Et.setValue(N,Ve.setFromMatrixPosition(y.matrixWorld)),lt.logarithmicDepthBuffer&&ct.setValue(N,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&ct.setValue(N,"isOrthographic",y.isOrthographicCamera===!0),Q!==y&&(Q=y,Kn=!0,fi=!0)}if(De.needsLights&&(qt.state.sunShadowMap.length>0&&ct.setValue(N,"sunShadowMap",qt.state.sunShadowMap,ze),qt.state.directionalShadowMap.length>0&&ct.setValue(N,"directionalShadowMap",qt.state.directionalShadowMap,ze),qt.state.spotShadowMap.length>0&&ct.setValue(N,"spotShadowMap",qt.state.spotShadowMap,ze),qt.state.pointShadowMap.length>0&&ct.setValue(N,"pointShadowMap",qt.state.pointShadowMap,ze)),V.isSkinnedMesh){ct.setOptional(N,V,"bindMatrix"),ct.setOptional(N,V,"bindMatrixInverse");let vt=V.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),ct.setValue(N,"boneTexture",vt.boneTexture,ze))}V.isBatchedMesh&&(ct.setOptional(N,V,"batchingTexture"),ct.setValue(N,"batchingTexture",V._matricesTexture,ze),ct.setOptional(N,V,"batchingIdTexture"),ct.setValue(N,"batchingIdTexture",V._indirectTexture,ze),ct.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&ct.setValue(N,"batchingColorTexture",V._colorsTexture,ze));let un=H.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&C.update(V,H,Ot),(Kn||De.receiveShadow!==V.receiveShadow)&&(De.receiveShadow=V.receiveShadow,ct.setValue(N,"receiveShadow",V.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&U.environment!==null&&(Pt.envMapIntensity.value=U.environmentIntensity),Pt.dfgLUT!==void 0&&(Pt.dfgLUT.value=wp()),Kn){if(ct.setValue(N,"toneMappingExposure",R.toneMappingExposure),De.needsLights&&gu(Pt,fi),_e&&k.fog===!0&&pe.refreshFogUniforms(Pt,_e),pe.refreshMaterialUniforms(Pt,k,ee,Fe,T.state.transmissionRenderTarget[y.id]),De.needsLights&&De.numLightProbeGrids>0){let vt=S,Et=0;for(let bn of T.state.lightProbeGridArray)bn.texture!==null&&(vt.textures[Et]=bn.texture,vt.min[Et]=bn.boundingBox.min,vt.max[Et]=bn.boundingBox.max,vt.resolution[Et]=bn.resolution,vt.intensity[Et]=bn.intensity,Et++);for(let bn in vt)vt[bn].length=Et;Pt.probesSH.value=vt.textures,Pt.probesMin.value=vt.min,Pt.probesMax.value=vt.max,Pt.probesResolution.value=vt.resolution,Pt.probesIntensity.value=vt.intensity}xs.upload(N,Oc(De),Pt,ze)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(xs.upload(N,Oc(De),Pt,ze),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&ct.setValue(N,"center",V.center),ct.setValue(N,"modelViewMatrix",V.modelViewMatrix),ct.setValue(N,"normalMatrix",V.normalMatrix),ct.setValue(N,"modelMatrix",V.matrixWorld),k.uniformsGroups!==void 0){let vt=k.uniformsGroups;for(let Et=0,bn=vt.length;Et<bn;Et++){let kc=vt[Et];ye.update(kc,Ot),ye.bind(kc,Ot)}}return Ot}function gu(y,U){y.ambientLightColor.needsUpdate=U,y.sunLights.needsUpdate=U,y.sunLightShadows.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function _u(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(y,U,H){let k=Ie.get(y);k.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Ie.get(y.texture).__webglTexture=U,Ie.get(y.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:H,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,U){let H=Ie.get(y);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(y,U=0,H=0){K=y,X=U,z=H;let k=null,V=!1,_e=!1;if(y){let xe=Ie.get(y);if(xe.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(N.FRAMEBUFFER,xe.__webglFramebuffer),fe.copy(y.viewport),Te.copy(y.scissor),qe=y.scissorTest,de.viewport(fe),de.scissor(Te),de.setScissorTest(qe),W=-1;return}else if(xe.__webglFramebuffer===void 0)ze.setupRenderTarget(y);else if(xe.__hasExternalTextures)ze.rebindTextures(y,Ie.get(y.texture).__webglTexture,Ie.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Xe=y.depthTexture;if(xe.__boundDepthTexture!==Xe){if(Xe!==null&&Ie.has(Xe)&&(y.width!==Xe.image.width||y.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(y)}}let Ae=y.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(_e=!0);let Oe=Ie.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Oe[U])?k=Oe[U][H]:k=Oe[U],V=!0):y.samples>0&&ze.useMultisampledRTT(y)===!1?k=Ie.get(y).__webglMultisampledFramebuffer:Array.isArray(Oe)?k=Oe[H]:k=Oe,fe.copy(y.viewport),Te.copy(y.scissor),qe=y.scissorTest}else fe.copy(Ee).multiplyScalar(ee).round(),Te.copy(be).multiplyScalar(ee).round(),qe=We;if(H!==0&&(k=L),de.bindFramebuffer(N.FRAMEBUFFER,k)&&de.drawBuffers(y,k),de.viewport(fe),de.scissor(Te),de.setScissorTest(qe),V){let xe=Ie.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,xe.__webglTexture,H)}else if(_e){let xe=U;for(let Ae=0;Ae<y.textures.length;Ae++){let Oe=Ie.get(y.textures[Ae]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ae,Oe.__webglTexture,H,xe)}}else if(y!==null&&H!==0){let xe=Ie.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,xe.__webglTexture,H)}W=-1};function zc(y){let U=Ie.get(y);return(U.__readFormat!==y.format||U.__readType!==y.type)&&(U.__readFormat=y.format,U.__readType=y.type,U.__formatReadable=lt.textureFormatReadable(y.format),U.__typeReadable=lt.textureTypeReadable(y.type)),U}this.readRenderTargetPixels=function(y,U,H,k,V,_e,Le,xe=0){if(!(y&&y.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Ie.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Le!==void 0&&(Ae=Ae[Le]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let Oe=de.getBoundFramebuffer(N.READ_FRAMEBUFFER);de.bindFramebuffer(N.READ_FRAMEBUFFER,Ae);try{let Xe=y.textures[xe],at=Xe.format,Ne=Xe.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+xe);let nt=zc(Xe);if(nt.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=y.width-k&&H>=0&&H<=y.height-V&&N.readPixels(U,H,k,V,he.convert(at),he.convert(Ne),_e)}finally{de.bindFramebuffer(N.READ_FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(y,U,H,k,V,_e,Le,xe=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Ie.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Le!==void 0&&(Ae=Ae[Le]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(U>=0&&U<=y.width-k&&H>=0&&H<=y.height-V){let Oe=de.getBoundFramebuffer(N.READ_FRAMEBUFFER);de.bindFramebuffer(N.READ_FRAMEBUFFER,Ae);let Xe=y.textures[xe],at=Xe.format,Ne=Xe.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+xe);let nt=zc(Xe);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,bt),N.bufferData(N.PIXEL_PACK_BUFFER,_e.byteLength,N.STREAM_READ),N.readPixels(U,H,k,V,he.convert(at),he.convert(Ne),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(N.READ_FRAMEBUFFER,Oe);let _t=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await oh(N,_t,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,bt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,_e),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(bt),N.deleteSync(_t),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,U=null,H=0){let k=Math.pow(2,-H),V=Math.floor(y.image.width*k),_e=Math.floor(y.image.height*k),Le=U!==null?U.x:0,xe=U!==null?U.y:0;ze.setTexture2D(y,0),de.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,H,0,0,Le,xe,V,_e),de.unbindTexture()},this.copyTextureToTexture=function(y,U,H=null,k=null,V=0,_e=0){let Le,xe,Ae,Oe,Xe,at,Ne,nt,bt,_t=y.isCompressedTexture?y.mipmaps[_e]:y.image;if(H!==null)Le=H.max.x-H.min.x,xe=H.max.y-H.min.y,Ae=H.isBox3?H.max.z-H.min.z:1,Oe=H.min.x,Xe=H.min.y,at=H.isBox3?H.min.z:0;else{let ct=Math.pow(2,-V);Le=Math.floor(y.width*ct),xe=Math.floor(y.height*ct),y.isDataArrayTexture?Ae=_t.depth:y.isData3DTexture?Ae=Math.floor(_t.depth*ct):Ae=1,Oe=0,Xe=0,at=0}k!==null?(Ne=k.x,nt=k.y,bt=k.z):(Ne=0,nt=0,bt=0);let mt=he.convert(U.format),Ft=he.convert(U.type),De;U.isData3DTexture?(ze.setTexture3D(U,0),De=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ze.setTexture2DArray(U,0),De=N.TEXTURE_2D_ARRAY):(ze.setTexture2D(U,0),De=N.TEXTURE_2D),de.activeTexture(N.TEXTURE0),de.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),de.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),de.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);let qt=de.getParameter(N.UNPACK_ROW_LENGTH),dt=de.getParameter(N.UNPACK_IMAGE_HEIGHT),di=de.getParameter(N.UNPACK_SKIP_PIXELS),Ot=de.getParameter(N.UNPACK_SKIP_ROWS),Sr=de.getParameter(N.UNPACK_SKIP_IMAGES);de.pixelStorei(N.UNPACK_ROW_LENGTH,_t.width),de.pixelStorei(N.UNPACK_IMAGE_HEIGHT,_t.height),de.pixelStorei(N.UNPACK_SKIP_PIXELS,Oe),de.pixelStorei(N.UNPACK_SKIP_ROWS,Xe),de.pixelStorei(N.UNPACK_SKIP_IMAGES,at);let Kn=y.isDataArrayTexture||y.isData3DTexture,fi=U.isDataArrayTexture||U.isData3DTexture;if(y.isDepthTexture){let ct=Ie.get(y),Pt=Ie.get(U),un=Ie.get(ct.__renderTarget),vt=Ie.get(Pt.__renderTarget);de.bindFramebuffer(N.READ_FRAMEBUFFER,un.__webglFramebuffer),de.bindFramebuffer(N.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Et=0;Et<Ae;Et++)Kn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ie.get(y).__webglTexture,V,at+Et),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ie.get(U).__webglTexture,_e,bt+Et)),N.blitFramebuffer(Oe,Xe,Oe+Le,Xe+xe,Ne,nt,Ne+Le,nt+xe,N.DEPTH_BUFFER_BIT,N.NEAREST);de.bindFramebuffer(N.READ_FRAMEBUFFER,null),de.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||y.isRenderTargetTexture||Ie.has(y)){let ct=Ie.get(y),Pt=Ie.get(U);de.bindFramebuffer(N.READ_FRAMEBUFFER,O),de.bindFramebuffer(N.DRAW_FRAMEBUFFER,G);for(let un=0;un<Ae;un++)Kn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ct.__webglTexture,V,at+un):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ct.__webglTexture,V),fi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pt.__webglTexture,_e,bt+un):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Pt.__webglTexture,_e),V!==0?N.blitFramebuffer(Oe,Xe,Oe+Le,Xe+xe,Ne,nt,Ne+Le,nt+xe,N.COLOR_BUFFER_BIT,N.NEAREST):fi?N.copyTexSubImage3D(De,_e,Ne,nt,bt+un,Oe,Xe,Le,xe):N.copyTexSubImage2D(De,_e,Ne,nt,Oe,Xe,Le,xe);de.bindFramebuffer(N.READ_FRAMEBUFFER,null),de.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else fi?y.isDataTexture||y.isData3DTexture?N.texSubImage3D(De,_e,Ne,nt,bt,Le,xe,Ae,mt,Ft,_t.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(De,_e,Ne,nt,bt,_t.width,_t.height,Ae,mt,_t.data):N.texSubImage3D(De,_e,Ne,nt,bt,Le,xe,Ae,mt,Ft,_t):y.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,_e,Ne,nt,Le,xe,mt,Ft,_t.data):y.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,_e,Ne,nt,_t.width,_t.height,mt,_t.data):N.texSubImage2D(N.TEXTURE_2D,_e,Ne,nt,Le,xe,mt,Ft,_t);de.pixelStorei(N.UNPACK_ROW_LENGTH,qt),de.pixelStorei(N.UNPACK_IMAGE_HEIGHT,dt),de.pixelStorei(N.UNPACK_SKIP_PIXELS,di),de.pixelStorei(N.UNPACK_SKIP_ROWS,Ot),de.pixelStorei(N.UNPACK_SKIP_IMAGES,Sr),_e===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&N.generateMipmap(De),de.unbindTexture()},this.initRenderTarget=function(y){Ie.get(y).__webglFramebuffer===void 0&&ze.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?ze.setTextureCube(y,0):y.isData3DTexture?ze.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?ze.setTexture2DArray(y,0):ze.setTexture2D(y,0),de.unbindTexture()},this.resetState=function(){X=0,z=0,K=null,de.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return on}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};it.enabled=!1;var sn=i=>new Be(i),Ut={uTime:{value:0},uPx:{value:1},uSeed:{value:0},uTop:{value:sn("#000")},uMid:{value:sn("#000")},uHor:{value:sn("#000")},uSun:{value:sn("#fff")},uSunDir:{value:new P(1,.2,0)},uGlow:{value:1},uLight:{value:sn("#fff")},uShade:{value:sn("#888")},uFog:{value:.004},uNight:{value:0},uCloud:{value:0},uDeep:{value:sn("#000")},uSea:{value:sn("#000")},uCrest:{value:sn("#fff")},uShal:{value:sn("#fff")}},Di=`
uniform float uTime,uPx,uSeed,uGlow,uFog,uNight,uCloud;
uniform vec3 uTop,uMid,uHor,uSun,uSunDir,uLight,uShade;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float grain(){return (h21(floor(gl_FragCoord.xy/uPx)+uSeed)-.5)*.02;}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.55+vn(p*2.03+7.1)*.3+vn(p*4.1+3.3)*.15;}
vec3 air(vec3 d,float g){
  float e=max(d.y,0.);
  vec3 col=mix(uHor,uMid,smoothstep(0.,.2,e+0.));
  col=mix(col,uTop,smoothstep(.1,.62,e+0.));
  float a=max(dot(d,uSunDir),0.);
  col=mix(col,uSun,(pow(a,6.)*.35+pow(a,60.)*.4)*uGlow);
  return col;
}
vec3 fogged(vec3 col,vec3 wp,float g){
  vec3 v=wp-cameraPosition; float dist=length(v); v/=dist;
  float f=1.-exp(-pow(dist*uFog,1.6));
  vec3 fd=normalize(vec3(v.x,max(v.y,0.)*.6+.015,v.z));
  return mix(col,air(fd,g),f);
}`;function ln(i={}){let{land:e,city:t,own:n={},...s}=i,r=new er({vertexColors:!0,...s}),a={...n};return e&&Object.assign(a,{uCoast:{value:e.tex},uBox:{value:new ht(...e.box)},uSand:{value:sn(e.sand)},uSnow:{value:e.snow??0},uVar:{value:sn(e.vary)}}),r.userData.u=a,r.defines={...e&&{LANDY:1},...t&&{CITYL:1}},r.customProgramCacheKey=()=>(e?"l":"")+(t?"c":"")+"p",r.onBeforeCompile=o=>{Object.assign(o.uniforms,Ut,a),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWorld;varying vec3 vWN;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vec4 wP=vec4(transformed,1.);vec3 wN=objectNormal;
        #ifdef USE_INSTANCING
        wP=instanceMatrix*wP;wN=mat3(instanceMatrix)*wN;
        #endif
        vWorld=(modelMatrix*wP).xyz;vWN=mat3(modelMatrix)*wN;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vWorld;varying vec3 vWN;
        #ifdef LANDY
        uniform sampler2D uCoast;uniform vec4 uBox;uniform vec3 uSand,uVar;uniform float uSnow;
        #endif
        ${Di}`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 albedo=diffuseColor.rgb;diffuseColor.rgb=vec3(1.);`).replace("#include <opaque_fragment>",`
        float g=grain();vec3 N=normalize(vWN);
        #ifdef LANDY
        if(N.y>.5){
          float n=fbm(vWorld.xz*.045);
          albedo=mix(albedo,uVar,smoothstep(.3,.75,n)*.6);
          vec2 cu=(vWorld.xz-uBox.xy)/(uBox.zw-uBox.xy);
          float cd=texture2D(uCoast,vec2(cu.x,1.-cu.y)).r-.5;
          albedo=mix(uSand,albedo,smoothstep(.01,uSnow<0.?.05:.075,cd+g*.03));
          albedo=mix(albedo,vec3(.95,.97,.96),smoothstep(-34.,-82.,vWorld.z+n*26.-13.+g*16.)*max(uSnow,0.));
        }
        #endif
        float lit=smoothstep(0.,1.,reflectedLight.directDiffuse.r);
        vec3 sh=uShade*(.78+.4*(N.y*.5+.5));
        vec3 outgoing=albedo*mix(sh,uLight,lit);
        #ifdef CITYL
        if(abs(N.y)<.5){vec2 w=vec2(abs(N.x)>.5?vWorld.z:vWorld.x,vWorld.y)*vec2(3.4,3.);
          vec2 f=fract(w);float on=step(.55,h21(floor(w)+3.));float pane=step(.22,f.x)*step(f.x,.78)*step(.25,f.y)*step(f.y,.75);
          float far=smoothstep(130.,50.,length(vWorld-cameraPosition));
          outgoing=mix(outgoing,outgoing*.72,pane*far*(1.-uNight));
          outgoing=mix(outgoing,vec3(1.,.78,.4),pane*on*uNight*far);}
        #endif
        gl_FragColor=vec4(fogged(outgoing,vWorld,g)+g*.6,diffuseColor.a);`).replace("#include <tonemapping_fragment>","").replace("#include <colorspace_fragment>","").replace("#include <fog_fragment>","")},r}function xr(i,e=.35){return new Tt({uniforms:{...Ut,uC:{value:sn(i)},uDay:{value:e}},vertexShader:`varying vec3 vWorld;void main(){vec4 p=vec4(position,1.);
      #ifdef USE_INSTANCING
      p=instanceMatrix*p;
      #endif
      p=modelMatrix*p;vWorld=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`varying vec3 vWorld;uniform vec3 uC;uniform float uDay;${Di}
      void main(){float g=grain();vec3 col=mix(uC*uDay,uC,uNight);gl_FragColor=vec4(mix(fogged(col,vWorld,g),col,uNight*.75),1.);}`})}var zo={uShip:{value:new ht(0,0,-1,0)},uWake:{value:1}};function Jh(i,e){let t=e?70:110,n=e?96:150,s=[0,0,0],r=[];for(let c=1;c<=t;c++){let h=.35*c+Math.pow(c/t,4.2)*1100;for(let d=0;d<n;d++){let u=d/n*Math.PI*2;s.push(Math.cos(u)*h,0,Math.sin(u)*h)}}for(let c=0;c<n;c++)r.push(0,1+(c+1)%n,1+c);for(let c=0;c<t-1;c++)for(let h=0;h<n;h++){let d=1+c*n+h,u=1+c*n+(h+1)%n;r.push(d,u,d+n,u,u+n,d+n)}let a=new pt;a.setAttribute("position",new $e(s,3)),a.setIndex(r);let o=new Tt({uniforms:{...Ut,...zo,uNA:{value:i.na.tex},uNL:{value:i.nl.tex},uBA:{value:new ht(...i.na.box)},uBL:{value:new ht(...i.nl.box)}},vertexShader:`uniform float uTime;varying vec3 vWorld;varying float vH;
      void main(){vec4 w=modelMatrix*vec4(position,1.);
        float k=exp(-length(position.xz)*.012);
        float h=sin(w.x*.55+uTime*.9+sin(w.z*.21)*1.6)*.13+sin(w.x*.23-w.z*.31+uTime*.6)*.12+sin(w.z*.83+w.x*.4+uTime*1.3)*.05;
        w.y+=h*k-.02;vH=h*k;vWorld=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 vWorld;varying float vH;
      uniform vec3 uDeep,uSea,uCrest,uShal;uniform sampler2D uNA,uNL;uniform vec4 uBA,uBL,uShip;uniform float uWake;
      ${Di}
      float swell(vec2 p,float s){vec2 q=p/s;q+=vec2(vn(q*.5+uTime*.04),0.)*1.2;vec2 d=vec2(uTime*.10,uTime*.03);return vn(q*vec2(.5,.95)+d)*.6+vn(q*vec2(1.3,2.1)-d.yx*1.6)*.28+vn(q*vec2(3.1,4.3)+d*2.3)*.12;}
      vec2 slope(vec2 p,float s){float e=.12*s,h=swell(p,s);return vec2(swell(p+vec2(e,0.),s)-h,swell(p+vec2(0.,e),s)-h)/.12;}
      float coast(sampler2D t,vec4 b,vec2 p){vec2 u=(p-b.xy)/(b.zw-b.xy);if(u.x<.004||u.y<.004||u.x>.996||u.y>.996)return 1.;return (.5-texture2D(t,vec2(u.x,1.-u.y)).r)*2.;}
      void main(){
        float g=grain();vec2 p=vWorld.xz;vec3 v=vWorld-cameraPosition;float dist=length(v);v/=dist;
        float lv=max(0.,log2(dist/9.));float l0=floor(lv),f=smoothstep(.2,.8,fract(lv));
        float s0=exp2(l0);
        vec2 sl=mix(slope(p,s0*.9),slope(p,s0*1.8),f);
        vec3 n=normalize(vec3(-sl.x*.34,1.,-sl.y*.34));n=normalize(mix(vec3(0.,1.,0.),n,exp(-dist*.004)*.85+.15));
        /* spiegeling van de lucht, met een zachte glans naar de zon toe */
        float fr=.03+.97*pow(1.-max(dot(n,-v),0.),4.);vec3 r0=reflect(v,n);r0.y=abs(r0.y);
        vec3 body=mix(uDeep,uSea,clamp(.35+sl.x*.35+sl.y*.2+vH*.8,0.,1.));
        vec3 col=mix(body,air(r0,0.),clamp(fr*.8,0.,.85));
        float sp=pow(max(dot(r0,normalize(uSunDir+vec3(0.,.06,0.))),0.),90.);col=mix(col,uSun,min(1.,sp*.75)*uGlow);
        /* kust */
        float d=min(coast(uNA,uBA,p)*14.,coast(uNL,uBL,p)*8.5);
        col=mix(col,uShal,smoothstep(6.,0.,d)*.6);
        col=mix(col,uCrest,smoothstep(.5,.2,d+vn(p*1.5+uTime*.3)*.35)*.7);
        /* kielzog */
        vec2 r=(p-uShip.xy);float fx=dot(r,uShip.zw),fz=dot(r,vec2(-uShip.w,uShip.z)),al=abs(fz);
        if(uWake>.01&&al<40.&&fx<12.){
          float back=-fx-9.,n2=fbm(p*vec2(1.3,1.3)+uTime*.12);
          float trail=smoothstep(1.7+back*.045,.4,al)*step(0.,back)*exp(-back*.035);
          float arm=smoothstep(.55+(9.6-fx)*.03,0.,abs(al-(.35+(10.-fx)*.27)))*step(fx,10.1)*exp(-(10.-fx)*.05);
          float side=smoothstep(.65,.0,abs(al-1.75))*step(-9.4,fx)*step(fx,6.5);
          float fo=max(max(trail,arm),side*.8)*uWake;
          col=mix(col,uCrest,smoothstep(0.,.45,fo-n2*.7+.05)*.8*step(.02,fo));
        }
        
        gl_FragColor=vec4(fogged(col,vWorld,0.)+g*.6,1.);}`}),l=new ut(a,o);return l.frustumCulled=!1,l}function $h(){let i=new Tt({uniforms:Ut,side:Nt,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 vD;${Di}
      void main(){vec3 d=normalize(vD);float g=grain();vec3 col=air(d,0.);
        /* dunne sluierbewolking */
        float az=atan(d.z,d.x);float cl=fbm(vec2(az*2.2+uTime*.003,d.y*9.));
        col=mix(col,mix(uHor,vec3(1.),.4),smoothstep(.45,.85,cl)*smoothstep(.02,.2,d.y)*smoothstep(.75,.25,d.y)*.35*(1.-uNight));
        /* sterren */
        vec2 st=vec2(az*60.,d.y*70.);float s=h21(floor(st));vec2 sf=fract(st)-.5;
        col+=step(.985,s)*smoothstep(.09,0.,length(sf))*smoothstep(.35,1.,uNight)*smoothstep(.05,.3,d.y)*.55;
        col+=g*.8;
        gl_FragColor=vec4(col,1.);}`}),e=new ut(new Zn(1,48,32),i);return e.frustumCulled=!1,e.renderOrder=-10,e}function Qh(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new pt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Kh(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][u]);let m=Kh(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Kh(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Zt:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Yt(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<t;m++){let x=h.getComponent(u,m);o.setComponent(u+d,m,x)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var Ap=new Float64Array(1),X6=new Int32Array(Ap.buffer);function ko(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Xt=class{constructor(){this.parts=[],this.m=new rt,this.stack=[]}at(e,t,n,s=0,r=1,a){return this.stack.push(this.m.clone()),this.m.multiply(new rt().compose(new P(e,t,n),new Dt().setFromAxisAngle(new P(0,1,0),s),new P(r,r,r))),a(this),this.m=this.stack.pop(),this}add(e,t,n=0,s=0,r=0,a=0,o=0,l=0){let c=e.index?e.toNonIndexed():e.clone();for(let f of Object.keys(c.attributes))f!=="position"&&f!=="normal"&&c.deleteAttribute(f);c.applyMatrix4(this.m.clone().multiply(new rt().compose(new P(n,s,r),new Dt().setFromEuler(new xn(a,o,l)),new P(1,1,1))));let h=new Be(t),d=c.attributes.position.count,u=new Float32Array(d*3);for(let f=0;f<d;f++)u[f*3]=h.r,u[f*3+1]=h.g,u[f*3+2]=h.b;return c.setAttribute("color",new Yt(u,3)),this.parts.push(c),this}box(e,t,n,s,r=0,a=0,o=0,l=0){return this.add(new qn(e,t,n),s,r,a+t/2,o,0,l)}cyl(e,t,n,s,r=0,a=0,o=0,l=14){return this.add(new cs(t,e,n,l),s,r,a+n/2,o)}facet(e,t,...n){let s=e.index?e.toNonIndexed():e.clone();return s.computeVertexNormals(),this.add(s,t,...n)}cone(e,t,n,s=0,r=0,a=0,o=6,l=0){return this.facet(new Si(e,t,o),n,s,r+t/2,a,0,l)}beam(e,t,n,s,r,a,o,l){let c=new P(e,t,n),h=new P(s,r,a),d=h.clone().sub(c),u=new qn(o,d.length(),o);return u.applyQuaternion(new Dt().setFromUnitVectors(new P(0,1,0),d.normalize())),c.add(h).multiplyScalar(.5),this.add(u,l,c.x,c.y,c.z)}geo(){let e=Qh(this.parts);return this.parts.forEach(t=>t.dispose()),this.parts=[],e}mesh(e,t=!0){let n=new ut(this.geo(),e);return n.castShadow=t,n.receiveShadow=!0,n}},le={ink:"#1b2a49",red:"#b4553f",sand:"#c9c4b8",cream:"#e9e7e1",white:"#f3f3f0",slate:"#637089",deep:"#2c3f61",mist:"#a9b4c2",brick:"#7c4a40",steel:"#8b97a6",glass:"#c3cdd6"};var Ms=19,wc=3,jh=(i,e,t)=>i+(e-i)*t;function Un(i,e,t,n=new P){let s=Math.max(0,(i-.68)/.32),r=Math.max(0,(.14-i)/.14),a=1-Math.pow(s,3.2),o=1-Math.pow(s,1.55),l=wc/2*jh(o,a,Math.pow(e,1.7))*(1-r*r*(.18+.5*(1-e)));l*=jh(.72,1,Math.min(1,e*3.2));let c=-Ms/2+i*Ms+Math.pow(s,1.5)*1.5*Math.pow(e,1.3)-r*.2*e,h=-.9+e*3.05+Math.pow(s,2.2)*.55*e+r*.15*e;return n.set(c,h,l*t)}function vr(i,e,t=56,n=6,s=0,r=1,a=0,o=!1){let l=[],c=[],h=[],d=new P;for(let f of[1,-1]){let m=l.length/3;for(let x=0;x<=n;x++)for(let p=0;p<=t;p++){let g=s+(r-s)*p/t;Un(g,i+(e-i)*x/n,f,d),l.push(d.x+a*.5,d.y,d.z+a*f),h.push(f>0?p/t:1-p/t,x/n)}for(let x=0;x<n;x++)for(let p=0;p<t;p++){let g=m+x*(t+1)+p,b=g+t+1;f>0?c.push(g,g+1,b,g+1,b+1,b):c.push(g,b,g+1,g+1,b,b+1)}}let u=new pt;return u.setAttribute("position",new $e(l,3)),o&&u.setAttribute("uv",new $e(h,2)),u.setIndex(c),u.computeVertexNormals(),u}function Tc(i,e,t,n=0,s=1){let r=[],a=new P,o=new P,l=new P,c=new P,h=8;for(let u=0;u<h;u++){let f=n+(s-n)*u/h,m=n+(s-n)*(u+1)/h;Un(i,f,-1,a),Un(i,f,1,o),Un(i,m,-1,l),Un(i,m,1,c);for(let x of[a,o,c,a,c,l])r.push(x.x,x.y,x.z)}let d=new pt;d.setAttribute("position",new $e(r,3)),d.computeVertexNormals(),t.add(d,e)}function Ep(i,e,t=.16){let n=[],s=new P,r=new P,a=new P,o=new P,l=40;for(let h=0;h<l;h++){Un(h/l,1,-1,s),Un(h/l,1,1,r),Un((h+1)/l,1,-1,a),Un((h+1)/l,1,1,o);for(let d of[s,r,o,s,o,a])n.push(d.x,d.y-t,d.z*.97)}let c=new pt;c.setAttribute("position",new $e(n,3)),c.computeVertexNormals(),i.add(c,e)}function Rp(i){let e=document.createElement("canvas");e.width=1024,e.height=200;let t=e.getContext("2d");if(i){let r=900*i.height/i.width,a=(200-r)/2;for(let o=0;o<16;o++)t.drawImage(i,62+Math.cos(o/16*6.283)*3.2,a+Math.sin(o/16*6.283)*3.2,900,r);t.globalCompositeOperation="source-in",t.fillStyle="#f3e8d6",t.fillRect(0,0,1024,200)}let n=new Hs(e);return n.anisotropy=8,n}function eu(i){let e=new Vt,t=new Xt;t.add(vr(0,.33),le.brick).add(vr(.33,.345,56,1),le.cream).add(vr(.345,.93),le.ink).add(vr(.93,1,56,1),le.cream),Tc(0,le.brick,t,0,.33),Tc(0,le.ink,t,.33,.93),Tc(0,le.cream,t,.93,1),Ep(t,"#6d625f");let n=-Ms/2+2.5,s=2;t.box(1.3,4.3,2.4,le.white,n,s,0);for(let M=0;M<4;M++)t.box(1.34,.14,2.2,"#3a4f6b",n,s+.65+M*.72,0);t.box(1,.62,3.2,le.white,n+.22,s+4.3,0).box(1.04,.26,3.04,le.ink,n+.24,s+4.46,0).box(1.16,.06,3.3,le.steel,n+.2,s+4.92,0);for(let M of[1,-1]){for(let I=0;I<26;I++)t.box(.025,.26,.025,le.cream,-Ms/2+.4+I*.52,2.14,M*wc*.475);t.box(13.1,.025,.025,le.cream,-Ms/2+6.9,2.4,M*wc*.475),t.box(1.1,.3,.34,le.steel,n-.1,s+1.5,M*1.38).box(.9,.1,.3,le.white,n-.1,s+1.8,M*1.38)}t.box(.08,1.1,.08,le.ink,n,s+5.1,0).box(.1,.1,1,le.cream,n,s+5.75,0).cyl(.22,.22,.3,le.white,n-.3,s+5.1,.8),t.box(.8,3.1,1.1,le.ink,n-1.25,s,0).box(.84,.34,1.14,le.cream,n-1.25,s+2.3,0).box(.5,.4,.3,le.steel,n-1.25,s+3.1,.2).box(.5,.4,.3,le.steel,n-1.25,s+3.1,-.25);let r=Ms/2-.9;t.cyl(.09,.05,2.6,le.cream,r,2.4,0,8).box(.06,.06,.9,le.cream,r,4.2,0).box(.4,.2,.24,le.steel,r-.5,2.3,.4).box(.4,.2,.24,le.steel,r-.5,2.3,-.4),t.box(.12,.95,2.75,le.cream,r-1.35,2.15,0);for(let M of[1,-1])t.box(.08,.26,.07,le.steel,r+.55,1.5,M*.74,M*.7);let a=ln({side:Rt});e.add(t.mesh(a));let o=new ut(vr(.62,.84,30,3,.735,.925,.02,!0),ln({vertexColors:!1,map:Rp(i),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2}));e.add(o);let l=.465,c=.44,h=1.08,d=new Xt;d.box(h,c*.96,l*.95,"#fff");for(let M of[1,-1]){d.box(.03,c*.8,.03,"#ddd",M*h/2,.05,.09).box(.03,c*.8,.03,"#ddd",M*h/2,.05,-.09).box(.02,c*.96,.015,"#ccc",M*h/2,0,0);for(let I=0;I<8;I++)d.box(.05,c*.78,.03,"#eee",-h/2+.14+I*.12,.06,M*l*.475)}let u=[le.red,le.deep,le.deep,le.deep,le.slate,le.slate,le.slate,le.mist,le.mist,le.cream,le.cream,"#46587a"],f=ko(11),m=[],x=[5,6,7,7,6,7,7,6,6,5,4];for(let M=0;M<11;M++)for(let I=0;I<6;I++){let R=x[M]-(f()<.3?1:0)-(M==10&&(I==0||I==5)?9:0)-(M==9&&(I==0||I==5)?1:0);for(let D=0;D<R;D++)m.push([n+1.5+M*1.14,1.98+D*c,(I-2.5)*l])}let p=new Mi(d.geo(),ln(),m.length),g=new rt;m.forEach((M,I)=>{p.setMatrixAt(I,g.makeTranslation(...M)),p.setColorAt(I,new Be(u[Math.floor(f()*u.length)]))}),p.castShadow=p.receiveShadow=!0,e.add(p);let b=new Xt;for(let M=0;M<4;M++)for(let I=-4;I<=4;I++)f()<.8&&b.box(.03,.13,.15,"#fff",n+.67,s+.68+M*.72,I*.25);for(let M=-6;M<=6;M++)b.box(.03,.2,.16,"#fff",n+.77,s+4.49,M*.24);b.box(.12,.12,.12,"#fff",r,5,0).box(.12,.12,.12,"#fff",n,s+6.2,0),e.add(new ut(b.geo(),xr("#ffd27a",.55)));let A=[],S=[],E=26;for(let M of[1,-1]){let I=A.length/3,R=new P;for(let D=0;D<=E;D++){let F=D/E;Un(1-F*.42,.3,M,R);let L=Math.sin(Math.min(1,F*5)*Math.PI*.5)*.62*Math.exp(-F*3.2),O=.08+F*1.5;A.push(R.x+.12,-.1,R.z,R.x,L,R.z+M*O*.55,R.x-.15,-.12,R.z+M*(O+.35))}for(let D=0;D<E;D++)for(let F=0;F<2;F++){let L=I+D*3+F;S.push(L,L+3,L+1,L+1,L+3,L+4)}}let T=new pt;T.setAttribute("position",new $e(A,3)),T.setIndex(S),T.computeVertexNormals();let _=new ut(new Xt().add(T,"#f3fbf6").geo(),ln({side:Rt}));return _.receiveShadow=!0,e.add(_),e.userData.bow=_,e}function tu(){let i=new Xt,e=new Yn([[-1.1,-.42],[.55,-.42],[1.35,0],[.55,.42],[-1.1,.42]].map(s=>new ce(...s))),t=new ii(e,{depth:.5,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:1});t.rotateX(-Math.PI/2),i.add(t,le.ink,0,0,0).box(2.1,.08,.9,le.ink,-.1,.02,0).box(1,.5,.66,le.white,-.1,.55,0).box(.7,.34,.6,le.white,0,1.05,0).box(.74,.18,.62,le.ink,0,1.13,0).box(.85,.07,.72,le.steel,0,1.39,0).cyl(.03,.02,.8,le.ink,-.25,1.4,0,6);let n=new Vt;return n.add(i.mesh(ln())),n.add(new ut(new Xt().box(.1,.1,.1,"#fff",-.25,2.2,0).geo(),xr("#fff3c4",.9))),n}var Ss={land:{can:[[[[-391.46,-58.5],[-390.84,-58.12],[-390.74,-57.37],[-391.08,-56.88],[-392.04,-56.73],[-391.25,-56.36],[-390.54,-57.64],[-389.38,-57.62],[-390.86,-55.73],[-391.61,-54.57],[-392.8,-54.78],[-393.08,-55.45],[-392.35,-55.3],[-392.94,-56.3],[-392.89,-57.54],[-392.21,-58.99]]],[[[-385.37,-39.89],[-384.43,-38.96],[-383.39,-38.28],[-381.93,-37.12],[-381.52,-34.31],[-381.57,-33.41],[-381.28,-32.84],[-380.05,-31.48],[-379.84,-30.77],[-379.78,-28.48],[-379.42,-28.88],[-379.44,-27.79],[-380.36,-27.55],[-381.06,-28.04],[-382.6,-29.53],[-383.38,-30.57],[-382.35,-31.41],[-383.6,-31.73],[-383.92,-31.58],[-384.56,-32.51],[-383.98,-32.72],[-385,-34.28],[-385.75,-34.46],[-385.47,-35.14],[-384.92,-35.24],[-385.36,-36.4],[-385.76,-36.86],[-386.35,-36.79],[-386.26,-37.94],[-387.68,-38.45],[-387.28,-39.75],[-386.62,-39.64],[-386.38,-39.21],[-386.06,-39.9],[-387.54,-40.1],[-387.8,-41.33],[-386.65,-41.4]]],[[[-383.09,-62.87],[-382.88,-63.78],[-383.5,-64.1],[-383.79,-65.22],[-384.37,-65.76],[-385.03,-66.93],[-385.54,-67.11],[-385.28,-67.92],[-385.64,-68.37],[-385.21,-68.95],[-385.72,-69.42],[-385.3,-69.77],[-385.47,-72.92],[-385.64,-75.09],[-385.47,-75.34],[-385.75,-76.8],[-386.31,-77.94],[-386.24,-78.76],[-386.82,-79.95],[-386.49,-81.11],[-386.89,-82.27],[-387.96,-82.21],[-388.77,-82.35],[-388.92,-81.86],[-389.3,-81.96],[-390.07,-80.95],[-390.51,-81.16],[-392.11,-80.86],[-391.78,-82.17],[-392.62,-85.15],[-392.51,-85.65],[-393.02,-86.77],[-392.33,-87.59],[-393.41,-88.11],[-394.22,-87.88],[-394.83,-88.76],[-395.12,-88.55],[-395.79,-89.31],[-378.28,-120.13],[-377.51,-119.51],[-376.87,-119.22],[-375.9,-118.27],[-375.52,-117.28],[-374.97,-116.33],[-374.01,-115.07],[-373.32,-114.43],[-372.45,-113.96],[-371.61,-112.8],[-371.47,-113.26],[-372.03,-113.89],[-371.9,-114.15],[-371.46,-113.96],[-371.78,-114.52],[-371.14,-114.99],[-370.55,-114.69],[-370.08,-115.09],[-369.06,-114.62],[-368.68,-115.23],[-368.16,-114.32],[-368.98,-113.72],[-368.09,-113.74],[-367.2,-113.58],[-366.4,-114.05],[-365.83,-113.77],[-365.84,-114.08],[-365.32,-113.76],[-363.95,-113.96],[-363.51,-113.72],[-363,-114.04],[-362.23,-114.06],[-361.48,-113.54],[-361.02,-113.72],[-360.85,-113.33],[-361.16,-113.06],[-363.63,-112.73],[-365.09,-113.07],[-366.14,-112.61],[-366.75,-112.7],[-368.34,-111.99],[-367.43,-111.28],[-367.06,-112.15],[-365.55,-112.27],[-365.15,-112.64],[-363.99,-112.12],[-364.23,-111.39],[-363.39,-112.05],[-362.68,-112.41],[-361.27,-112.46],[-360.51,-112.35],[-360.53,-111.72],[-359.32,-112.16],[-358.96,-112.56],[-357.88,-112.69],[-358.27,-112.97],[-358.41,-113.48],[-357.94,-113.87],[-357.66,-113.55],[-357.08,-112.3],[-356.92,-110.36],[-356.4,-109.18],[-355.51,-108.41],[-355.08,-108.55],[-355.13,-109.3],[-354.64,-109.88],[-354.47,-109.77],[-353.79,-110.16],[-354.09,-110.4],[-353.28,-110.56],[-353.16,-110.37],[-353.5,-109.24],[-353.15,-108.83],[-354.01,-108.15],[-353.87,-107.88],[-352.71,-107.52],[-351.91,-107.85],[-351.32,-108.64],[-349.84,-108.16],[-349.05,-107.76],[-348.28,-107.1],[-347.49,-105.97],[-346.87,-105.5],[-345.4,-104.75],[-344.38,-103.67],[-343.23,-102.96],[-341.31,-102.09],[-341.51,-102.58],[-340.5,-102.37],[-339.06,-101.19],[-338.28,-99.73],[-338.6,-99.32],[-339.69,-99.6],[-340.41,-99.26],[-340.57,-98.88],[-341.11,-98.58],[-340.69,-98.17],[-339.33,-97.51],[-338.38,-97.17],[-336.32,-96.64],[-334.83,-96.59],[-334.31,-96.7],[-333.83,-96.52],[-332.2,-96.94],[-331.59,-95.86],[-330.69,-95.61],[-330.41,-94.55],[-329.94,-95.03],[-329.05,-93.29],[-329.65,-92.98],[-330.09,-93.21],[-328.41,-90.43],[-328.97,-91.7],[-328.89,-92.52],[-328.66,-92.63],[-327.93,-92.06],[-328.46,-94.02],[-328.39,-94.48],[-328.8,-95.36],[-328.35,-95.92],[-328.33,-96.4],[-327.57,-96.36],[-325.94,-96.61],[-325.84,-97.03],[-324.7,-97.6],[-324.89,-98.03],[-325.82,-97.74],[-326.16,-97.21],[-326.71,-97.36],[-327.09,-97.17],[-327.85,-97.39],[-328.14,-96.86],[-329.04,-96.93],[-329.7,-97.58],[-328.84,-98.57],[-327.35,-98.6],[-325.12,-99.08],[-324.38,-98.64],[-324.2,-98.22],[-324.15,-97.28],[-323.82,-96.77],[-322.97,-96.29],[-322.76,-95.65],[-322.29,-95.48],[-321.04,-95.63],[-319.85,-94.39],[-319.06,-94.01],[-317.97,-93.75],[-316.05,-94.1],[-314.9,-93.91],[-313.66,-93.47],[-312.59,-93.78],[-313.04,-94.32],[-312.89,-94.69],[-311.79,-93.31],[-311,-92.92],[-310.47,-93.29],[-310.53,-93.76],[-311.4,-94.25],[-312.05,-94.02],[-312.57,-94.64],[-312.45,-94.88],[-312.85,-95.74],[-312.14,-95.52],[-311.41,-95.73],[-311.6,-96.23],[-310.51,-95.91],[-310.06,-95.18],[-309.13,-95.33],[-309.67,-94.46],[-308.37,-95.08],[-308.89,-93.04],[-309.16,-92.44],[-308.85,-91.61],[-308.07,-91.68],[-308.19,-91.2],[-307.76,-91.28],[-307.59,-90.55],[-308.21,-90.4],[-308.64,-90.61],[-309.23,-90.53],[-308.45,-89.58],[-308.56,-90.37],[-307.97,-90.21],[-307.49,-90.43],[-307.29,-91.45],[-307.6,-92.74],[-307.9,-93.21],[-307.53,-94.22],[-306.96,-94.43],[-306.52,-94.26],[-305.47,-95.15],[-304.9,-95.77],[-304.09,-96.28],[-304.41,-96.33],[-304.46,-97.24],[-304.79,-97.63],[-305.11,-96.88],[-305.8,-96.75],[-305.93,-97.35],[-305.11,-98.12],[-305.39,-98.19],[-305.38,-98.76],[-304.33,-99.1],[-304.55,-98.43],[-304.02,-98.95],[-304.37,-99.45],[-305.4,-99.25],[-305.97,-99.94],[-306.29,-99.71],[-308.26,-100.66],[-308.93,-101.7],[-308.98,-102.4],[-308.44,-103.1],[-307.88,-103.1],[-307.91,-103.61],[-308.36,-103.43],[-308.91,-104.03],[-308.61,-105.58],[-307.94,-106],[-307.28,-105.73],[-307.01,-106.23],[-307.67,-106.37],[-307.67,-106.61],[-306.64,-107.58],[-305.64,-107.79],[-305.27,-107.08],[-304.49,-107.07],[-304.42,-106.65],[-303.64,-106.05],[-303.16,-105.38],[-303.07,-104.74],[-303.23,-104.01],[-302.29,-103.32],[-301.64,-102.08],[-301.38,-102.27],[-300.96,-101.72],[-301.66,-101.59],[-302.19,-101.91],[-302.5,-101.46],[-301.63,-101.23],[-303.12,-99.96],[-302.47,-100.01],[-301.52,-99.47],[-300.66,-99.89],[-300.5,-99.52],[-299.29,-99.4],[-299.73,-98.64],[-300.41,-98.62],[-299.59,-98],[-299.12,-97.15],[-299.28,-95.77],[-298.64,-94.99],[-298.11,-95.95],[-297.8,-97.71],[-297.29,-98.47],[-296.81,-98.62],[-295.07,-97.08],[-294.62,-95.65],[-294.68,-95.15],[-295.51,-95.19],[-295.41,-93.98],[-295.18,-93.32],[-293.49,-91.27],[-292.3,-92.55],[-292.08,-93.69],[-291.43,-94.63],[-291.14,-95.98],[-291.19,-96.64],[-290.86,-97.17],[-289.79,-97.26],[-290.2,-97.47],[-289.85,-98.32],[-290.76,-98.81],[-290.89,-99.91],[-291.05,-100.25],[-290.96,-100.95],[-290.3,-100.85],[-289.71,-101.05],[-289.05,-101.05],[-288.07,-100.66],[-286.37,-100.79],[-285.95,-100.66],[-286.52,-100.09],[-285.76,-99.86],[-285.45,-99.33],[-285.13,-99.46],[-284.21,-99.28],[-284.05,-99.02],[-284.99,-98.08],[-284.02,-98.07],[-283.78,-97.41],[-284.76,-96.58],[-285.27,-96.71],[-285.82,-96.43],[-285.16,-95.42],[-284.82,-95.55],[-284.9,-94.88],[-284.64,-94.44],[-283.58,-93.58],[-283.28,-93.12],[-283.42,-91.75],[-284.12,-91.29],[-284.6,-90.4],[-285.3,-89.67],[-285.83,-89.49],[-286.38,-88.85],[-286.77,-88.72],[-287.56,-89.81],[-288.08,-89.98],[-288.72,-90.8],[-289.28,-90.97],[-289.27,-90.64],[-288.01,-89.65],[-287.27,-88.38],[-287.39,-88.08],[-288.09,-88.32],[-288.38,-87.87],[-289.7,-88.49],[-290.47,-89.17],[-291.26,-88.95],[-292.26,-88.93],[-292.44,-88.49],[-292.13,-88.15],[-291.07,-87.72],[-291.11,-87.09],[-293.2,-84.46],[-294.41,-84.38],[-295.71,-85.32],[-297.67,-86.49],[-297.84,-86.24],[-299.91,-86.56],[-300.65,-86.49],[-299.96,-86.05],[-299.86,-86.38],[-298.18,-85.98],[-297.72,-85.73],[-296.72,-84.67],[-296.22,-84.31],[-294.82,-84.1],[-293.36,-84.09],[-292.69,-83.89],[-292.67,-83.38],[-293.08,-82.45],[-294.11,-80.77],[-294.47,-79.92],[-295.77,-79.13],[-296.51,-79.55],[-296.3,-79.07],[-297.25,-79.24],[-297.63,-79.81],[-298.11,-79.6],[-297.69,-78.94],[-298.27,-79.02],[-297.97,-78.34],[-298.38,-77.71],[-298.92,-77.79],[-299.44,-77.46],[-300.81,-78],[-302.3,-78.25],[-304.32,-79.2],[-304.8,-79.66],[-304.57,-78.56],[-304.03,-78.46],[-304.23,-78.88],[-302.03,-77.94],[-302.53,-77.4],[-302.21,-77.37],[-301.37,-77.89],[-300.41,-77.16],[-299.31,-76.56],[-299.19,-75.63],[-299.52,-74.98],[-300.62,-74.41],[-301.73,-74.64],[-302.35,-74.47],[-302.13,-73.94],[-301.59,-73.78],[-302.72,-73.4],[-303.14,-72.74],[-302.68,-71.9],[-303.88,-72.7],[-303.41,-72.1],[-303.63,-71.61],[-304.73,-71.03],[-304.22,-70.33],[-305.01,-69.69],[-305.77,-68.51],[-305.93,-67.4],[-306.97,-64.98],[-307.31,-63.12],[-307.39,-60.34],[-307.58,-59.61],[-307.28,-58.85],[-306.42,-58.06],[-306.56,-56.35],[-306.26,-57.7],[-305.93,-58.24],[-304.32,-58.19],[-303.16,-54.16],[-302.71,-52.89],[-302.61,-52.08],[-303.23,-50.67],[-302.47,-50.84],[-299.77,-51.95],[-298.65,-51.9],[-296.91,-50.92],[-295.08,-50.43],[-293.14,-48.91],[-291.94,-47.25],[-288.04,-45.81],[-286.6,-44.62],[-286.85,-43.46],[-286.23,-44.37],[-285.44,-44.33],[-283.69,-44.7],[-281.32,-44.27],[-280.66,-44.28],[-280.01,-43.72],[-279.73,-42.96],[-279.98,-41.01],[-279.85,-40.28],[-279.12,-38.83],[-279.14,-37.94],[-278.91,-36.5],[-279.02,-35.2],[-278.4,-34.63],[-277.15,-32.87],[-277.65,-32.18],[-277.04,-32.33],[-275.55,-31.36],[-274.7,-30.55],[-274.01,-29.05],[-274.04,-28.7],[-273.13,-28.71],[-272.12,-28.13],[-272.18,-29.1],[-271.85,-30.11],[-271.51,-30.4],[-270.71,-29.81],[-270.23,-28.74],[-269.99,-30.05],[-270.72,-30.96],[-270.5,-31.97],[-269.88,-33.3],[-270.18,-34.28],[-270.64,-34.8],[-270.77,-35.76],[-271.29,-36.49],[-272.17,-39.23],[-271.86,-39.8],[-272.07,-40.46],[-272.68,-40.79],[-273.97,-43.15],[-272.38,-44.14],[-271.15,-45.11],[-270.34,-45.94],[-269.02,-47.95],[-268.19,-49.95],[-268.14,-51.02],[-268.45,-53.21],[-269.05,-55.16],[-269.8,-56.62],[-270.52,-57.59],[-271.79,-58.53],[-272.54,-58.86],[-273.74,-59.86],[-273.69,-60.77],[-272.61,-62.9],[-272.87,-63.25],[-272.72,-64.1],[-272.24,-64.2],[-272,-64.7],[-272.12,-65.69],[-273.08,-67.11],[-272.84,-67.7],[-273.43,-67.92],[-273.18,-68.72],[-274.31,-68.53],[-273.65,-70.19],[-273.81,-71.1],[-273.44,-71.63],[-274.4,-72.32],[-274.97,-73.62],[-274.98,-74.61],[-273.79,-75.65],[-272.83,-75.61],[-270.68,-75.13],[-270.37,-74.92],[-269.77,-75.28],[-269.14,-75.2],[-268.29,-74.75],[-268.38,-75.12],[-266.91,-76.44],[-266.65,-76.43],[-264.98,-75.44],[-264.45,-75.25],[-264.55,-74.38],[-264.1,-74.8],[-263.5,-74.56],[-262.93,-73.79],[-262.69,-74.15],[-262.2,-73.96],[-262.46,-73.19],[-261.39,-72.27],[-259.96,-72.17],[-259.11,-72.42],[-258.58,-71.77],[-257.87,-72.08],[-257.5,-72.56],[-257.24,-71.82],[-257.53,-71.23],[-257.53,-70.2],[-257.07,-69.4],[-257.02,-68.81],[-257.53,-68.45],[-258.79,-68.02],[-257.15,-68.23],[-256.45,-67.28],[-256.34,-65.92],[-255.77,-66.03],[-255.56,-65.04],[-255.59,-64.11],[-256.1,-64.29],[-256.74,-63.38],[-255.93,-63.28],[-255.08,-64.3],[-253.95,-64.67],[-253.25,-64.33],[-252.5,-62.9],[-252.65,-61.5],[-253.52,-60.82],[-252.64,-61.22],[-252.43,-61.61],[-252.33,-63.26],[-251.73,-62.8],[-251.54,-63.17],[-250.96,-61.57],[-250.97,-62.51],[-250.09,-63.68],[-249.38,-64.36],[-249.32,-65.15],[-249.03,-65.5],[-248.03,-64.83],[-248.55,-65.74],[-248,-67.14],[-248.09,-68.92],[-248.38,-69.92],[-248.05,-70.49],[-247.97,-71.96],[-247.63,-72.41],[-246.89,-71.94],[-247.38,-71.12],[-246.5,-71.6],[-246.2,-71.31],[-246.01,-70.39],[-245.78,-70.8],[-244.82,-69.78],[-245.12,-69.24],[-244.54,-68.87],[-244.19,-69.21],[-243.86,-68.38],[-244.61,-67.78],[-243.61,-68.31],[-242.67,-67.74],[-242.07,-67.05],[-242.83,-65.87],[-242.26,-65.86],[-241.32,-66.53],[-241.36,-65.24],[-241.57,-64.72],[-240.66,-65.27],[-240.06,-64.68],[-239.11,-64.51],[-238.93,-63.49],[-239.72,-62.58],[-238.96,-62.79],[-238.39,-62.66],[-238.47,-62.06],[-237.68,-62.03],[-236.85,-61.56],[-236.5,-60.24],[-237.94,-59.84],[-238.97,-59.95],[-237.05,-59.38],[-237.52,-58.91],[-236.19,-58.94],[-236.62,-58.23],[-235.87,-58.41],[-235.51,-57.79],[-235.76,-57.48],[-234.64,-57.27],[-234.42,-57.76],[-233.73,-57.37],[-233.17,-57.44],[-233.12,-56.86],[-232.44,-56.35],[-232.75,-54.37],[-232.14,-55.37],[-231.29,-55.99],[-230.99,-55.59],[-230.43,-55.7],[-230.69,-54.33],[-230.09,-55.93],[-229.47,-55.93],[-228.57,-54.87],[-227.67,-54.91],[-226.9,-55.66],[-226.68,-55.28],[-225.27,-54.9],[-225.62,-53.94],[-226.52,-53.44],[-226.95,-52.74],[-227.11,-51.87],[-227.71,-51.59],[-228.66,-50.35],[-229.37,-50.1],[-229.73,-48.91],[-230.36,-48.95],[-229.48,-48.51],[-229.68,-47.45],[-228.92,-48.78],[-228.02,-49.73],[-227.06,-51.58],[-226.01,-52.46],[-226.54,-52.38],[-226.43,-52.93],[-224.68,-53.29],[-223.64,-52.27],[-223.52,-51.91],[-224.05,-51.15],[-223.46,-50.63],[-222.81,-52.1],[-222.05,-52.52],[-221.6,-52.06],[-221.02,-52.12],[-219.77,-50.92],[-219.63,-50.01],[-218.88,-48.68],[-219.86,-47.84],[-218.75,-48.11],[-218.38,-47.6],[-218.89,-47.43],[-218,-47.2],[-217.84,-46.79],[-218.23,-45.68],[-219.62,-42.98],[-220.38,-42.78],[-221.35,-42.18],[-221.76,-41.55],[-222.68,-41.14],[-223.56,-38.43],[-224.17,-36.91],[-224.91,-35.58],[-227.64,-34.4],[-228.52,-33.67],[-229.15,-34.04],[-231.09,-33.72],[-232.24,-33.09],[-233.48,-32.99],[-234.46,-32.53],[-235.3,-32.45],[-236.1,-32.07],[-237.09,-31.98],[-238.98,-30.91],[-239.86,-30.71],[-240.68,-29.53],[-241,-26.59],[-242.55,-25.77],[-243.67,-24.39],[-244.21,-23.47],[-244.86,-21.36],[-245.41,-20.4],[-247.32,-20.68],[-248.98,-20.7],[-248.45,-20.43],[-247.6,-20.56],[-245.85,-20.18],[-245.55,-19.92],[-245.62,-18.73],[-246.57,-16.71],[-246.95,-15.37],[-248.05,-13.61],[-249.51,-12.81],[-251.21,-10.7],[-251.92,-10.21],[-252.8,-7.97],[-253.4,-7.74],[-254.07,-6.69],[-253.79,-6.06],[-254.68,-5.28],[-255.45,-4.25],[-256.61,-3.58],[-258.11,-1.21],[-258.76,-.61],[-259.43,.58],[-260.09,2.56],[-265.26,3.35],[-266.39,4.2],[-265.9,5.7],[-265.37,6.48],[-265.64,6.98],[-268.75,9.28],[-271.55,10.29],[-274.57,12.93],[-275.28,13],[-276.3,12.41],[-276.67,11.83],[-276.61,10.43],[-275.28,8.89],[-275.09,6.94],[-274.56,4.73],[-276.46,-2.76],[-279.4,-4.51],[-279.15,-5.3],[-279.58,-5.79],[-280.52,-5.57],[-281.25,-7.51],[-282.19,-7.04],[-282.81,-7.76],[-283.15,-8.87],[-287.34,-11.34],[-292.48,-14.37],[-293.06,-14.18],[-294.71,-13.08],[-296.54,-13.01],[-296.81,-13.45],[-298.47,-13.37],[-298.72,-13.77],[-300.44,-13.15],[-302.11,-14.34],[-302.72,-14.08],[-302.94,-14.76],[-304.19,-15.53],[-305.15,-15.57],[-305.98,-15.18],[-306.85,-15.77],[-308.27,-16.17],[-308.7,-17.29],[-308.79,-18.59],[-309.52,-18.89],[-309.59,-17.28],[-377.52,-29.56],[-377.73,-30],[-378.19,-29.73],[-378.2,-31],[-377.48,-31.07],[-378.2,-31.38],[-377.52,-32.67],[-378.17,-31.89],[-378.72,-31.8],[-379.43,-32.49],[-379.58,-33.3],[-378.9,-33.05],[-379.11,-34.1],[-379.95,-33.93],[-380.37,-34.24],[-380.76,-35.34],[-380.81,-37.17],[-380.04,-37.89],[-379.81,-38.65],[-380.68,-37.55],[-382.79,-38.21],[-383.8,-38.88],[-383.64,-39.08],[-382.34,-38.94],[-383.45,-39.27],[-383.69,-39.63],[-383.19,-40.95],[-383.66,-40.49],[-384.7,-40.67],[-385.37,-41.49],[-385.72,-42.37],[-385.12,-43.4],[-383.99,-43.98],[-382.59,-43.67],[-384.03,-44.24],[-385.07,-43.6],[-385.22,-44.55],[-384.29,-46.55],[-383.25,-46.9],[-382.58,-46.81],[-382.42,-47.39],[-381.57,-48.03],[-383.42,-46.97],[-384.13,-46.93],[-385.59,-45.23],[-385.57,-46.92],[-384.62,-47.26],[-384.29,-48.1],[-385.06,-47.65],[-383.84,-49.64],[-384.53,-49.54],[-384.37,-50.92],[-384.49,-51.43],[-385.21,-52.29],[-384.84,-53.39],[-384.19,-53.4],[-384.52,-52.89],[-383.97,-52.03],[-383.84,-53.61],[-383.26,-53.73],[-383.52,-54.11],[-384.19,-54.03],[-385.04,-53.47],[-385.6,-52.57],[-386.43,-52.26],[-386.68,-53.74],[-387.29,-54.8],[-386.35,-55.55],[-386,-56.12],[-384.97,-56.12],[-386.01,-56.34],[-386.34,-57.58],[-384,-59.97],[-382.84,-60.83],[-383.16,-61.41],[-383.64,-60.52],[-384.5,-59.7],[-383.88,-60.8],[-383.55,-62.19]]],[[[-324.73,-122.06],[-324.11,-121.96],[-324.03,-121.61],[-324.46,-121.3],[-323.57,-121.45],[-323.11,-121.25],[-322.96,-120.7],[-322.59,-121.01],[-322.77,-121.38],[-322.07,-121.64],[-321.39,-121.39],[-321,-121.11],[-320.9,-120.58],[-321.67,-119.1],[-322.04,-118.85],[-323.64,-118.62],[-324.56,-118.99],[-325.36,-118.95],[-325.9,-119.2],[-325.98,-119.43],[-327.04,-119.08],[-328.58,-119.07],[-329.24,-118.78],[-330.45,-118.61],[-331.64,-118.61],[-332.37,-118.73],[-333.27,-119.09],[-334.13,-119.96],[-333.72,-120.15],[-332.49,-120.19],[-331.74,-120.32],[-330.22,-120.08],[-329.79,-120.14],[-329.03,-120.49],[-330.81,-120.58],[-331.25,-120.91],[-331.82,-120.73],[-332.92,-120.87],[-333.07,-121.33],[-332.35,-121.76],[-332.95,-121.78],[-333.1,-121.99],[-333.45,-121.5],[-333.86,-121.73],[-333.95,-121.17],[-334.9,-121.1],[-335.1,-121.49],[-335.48,-121.53],[-335.83,-121.28],[-336.36,-121.63],[-336.74,-122.12],[-337.49,-122.28],[-338.15,-122.6],[-338.21,-122.88],[-337.46,-123.21],[-335.95,-122.87],[-334.83,-122.95],[-334.47,-123.11],[-335.8,-123.17],[-337.18,-123.51],[-337.01,-123.89],[-336.16,-123.84],[-334.87,-123.61],[-334.16,-123.59],[-336.03,-124.02],[-336.43,-124.27],[-336.27,-124.64],[-335.64,-124.81],[-333.91,-124.3],[-333.99,-124.45],[-335.03,-124.82],[-334.61,-125.24],[-333.77,-125.2],[-333.13,-125.05],[-332.7,-124.8],[-332.34,-124.03],[-331.41,-123.96],[-330.79,-123.67],[-329.79,-122.7],[-330.11,-122.48],[-329.37,-122.25],[-329.15,-121.63],[-328.87,-121.39],[-328.03,-121.24],[-326.12,-120.74],[-325.82,-121.24],[-326.93,-121.91],[-327,-122.11],[-326.37,-122.26],[-326.3,-122.49],[-326.63,-122.84],[-327.37,-123.32],[-327.31,-123.54],[-326.69,-123.71],[-325.84,-124.21],[-325.12,-124.24],[-324.65,-123.93],[-324.9,-123.68],[-324.86,-123.15],[-324.41,-122.5],[-324.82,-122.24]]],[[[-335.84,-113.8],[-334.24,-113.75],[-334.14,-114.14],[-333.61,-114.53],[-332.93,-114.4],[-331.95,-113.87],[-330.9,-113.08],[-331.12,-112.67],[-332.07,-112.16],[-331.78,-111.91],[-331.06,-112.29],[-330.93,-111.95],[-330.28,-112.37],[-329.34,-112.6],[-329.27,-112.9],[-329.74,-113.32],[-329.8,-113.81],[-328.85,-113.55],[-327.67,-112.5],[-327.55,-112.06],[-327.16,-111.67],[-326.84,-109.15],[-326.46,-108.71],[-325.47,-109.15],[-325.37,-109.38],[-325.83,-110.29],[-326.14,-113.44],[-325.63,-113.71],[-325.7,-114.14],[-325.25,-114],[-324.42,-113.43],[-324.13,-113.65],[-323.47,-113.29],[-322.56,-112.57],[-322.06,-111.78],[-321.95,-110.56],[-321.48,-108.71],[-321.01,-107.69],[-321.11,-106.9],[-321.49,-106.26],[-320.68,-104.9],[-319.44,-103.89],[-319.29,-104.36],[-318.87,-103.86],[-317.74,-102.92],[-317.19,-102.8],[-317.11,-102.34],[-316.44,-102.32],[-316.19,-101.89],[-316.24,-100.8],[-316.7,-100.72],[-317.13,-101.3],[-317.4,-100.85],[-318.3,-101.45],[-318.93,-101.09],[-319.04,-100.52],[-319.52,-100.62],[-320.18,-101.12],[-320.37,-101],[-319.79,-100.37],[-319.94,-99.42],[-319.55,-99.84],[-318.78,-100.22],[-318.3,-100.21],[-318.04,-99.9],[-318.23,-99.48],[-317.86,-99.21],[-317.99,-98.54],[-319.78,-98.03],[-320.73,-98.09],[-322.14,-98.69],[-322.53,-98.54],[-323.38,-98.83],[-323.16,-99.37],[-324.75,-99.84],[-325.15,-100.06],[-325.28,-100.86],[-325.66,-101.01],[-326.41,-100.21],[-327.17,-99.7],[-328.73,-99.72],[-329.79,-99.28],[-331.53,-99.13],[-333.82,-99.27],[-336.83,-99.75],[-337.35,-101.12],[-337.2,-102.38],[-338.15,-102.87],[-340.2,-103.43],[-341.54,-104.32],[-342.11,-105.89],[-341.88,-106.81],[-340.91,-106.81],[-337.72,-106.49],[-334.72,-105.48],[-333.07,-105.42],[-333.73,-106.05],[-335.22,-106.96],[-336.12,-107.43],[-337.86,-107.6],[-339.68,-107.94],[-340.16,-108.19],[-341.21,-108.4],[-342.1,-108.74],[-342.91,-109.87],[-343.01,-110.18],[-342.18,-110.53],[-339.7,-110.55],[-338.86,-110.48],[-338.92,-110.8],[-337.94,-110.56],[-338.26,-110.89],[-340.15,-111.04],[-341.63,-111.26],[-342.29,-111.6],[-342.15,-111.87],[-341.42,-112.12],[-342.39,-112.33],[-343.09,-112.69],[-343.2,-112.98],[-342.93,-113.66],[-342.24,-114.08],[-341.59,-114.21],[-341.85,-114.84],[-341.15,-115.32],[-339.62,-115.82],[-338.51,-115.98],[-335.43,-116.22],[-334.81,-115.75],[-334.79,-115.1],[-335.03,-114.48]]],[[[-342.18,-120.41],[-341.73,-120.55],[-341.36,-120.43],[-341.4,-119.91],[-340.38,-120.29],[-339.54,-120.12],[-338.52,-119.54],[-337.07,-117.83],[-336.52,-117.28],[-336.56,-116.72],[-338.22,-116.55],[-339.83,-116.28],[-342.33,-115.83],[-343.28,-115.03],[-343.91,-114.83],[-344.55,-114.92],[-345.5,-113.22],[-345.89,-112.91],[-347.28,-112.94],[-347.64,-113.25],[-348.44,-112.89],[-349.63,-112.69],[-350.02,-112.81],[-350.33,-113.36],[-350.41,-114.11],[-350.75,-115.11],[-352.31,-116.7],[-353.1,-117.01],[-352.8,-117.45],[-351.94,-118.11],[-351.18,-118.4],[-350.8,-119.19],[-350.24,-119.2],[-350.44,-119.78],[-349.49,-120.57],[-348.94,-120.73],[-348.25,-121.28],[-348.72,-122.04],[-348.92,-123.38],[-347.13,-123.03],[-345.92,-122.71],[-344.63,-122.52],[-344.04,-122.3],[-343.13,-121.46],[-342.36,-120.9],[-341.83,-120.68]]],[[[-303.91,-117.17],[-303.8,-116.67],[-303.93,-116.19],[-304.57,-116.06],[-305.62,-116.08],[-306.47,-116.56],[-307.31,-116.7],[-308.34,-117.41],[-307.62,-118.24],[-306.94,-118.7],[-306.04,-118.93],[-305.15,-118.82],[-304.19,-118.1],[-303.84,-117.49]]],[[[-313.56,-114.44],[-312.35,-113.69],[-309.97,-114.01],[-309.45,-113.84],[-309.15,-113.28],[-309.39,-113.06],[-310.06,-112.93],[-309.6,-112.44],[-310.41,-112.17],[-311.43,-111.34],[-311.34,-111.13],[-310.67,-111.41],[-309.98,-111.23],[-309.85,-110.81],[-309.42,-110.47],[-309.51,-110.04],[-308.6,-110.22],[-308.48,-109.54],[-309.05,-109.01],[-308.76,-108.64],[-309.05,-108.14],[-308.85,-107.44],[-309.38,-107.33],[-309.82,-106.96],[-310.39,-106.85],[-311.33,-107.02],[-311.48,-107.63],[-311.73,-107.41],[-311.4,-106.29],[-312.16,-105.88],[-312.94,-106.15],[-313.72,-107.5],[-314.94,-108.9],[-315.52,-109.14],[-315.9,-109.55],[-316.63,-109.6],[-316.95,-110.18],[-317.56,-110.6],[-317.97,-111.24],[-317.66,-111.83],[-317.3,-112.06],[-316.68,-111.97],[-315.92,-110.91],[-315.53,-110.77],[-314.6,-110.87],[-314.4,-111.5],[-313.95,-111.42],[-314.19,-111.94],[-314.56,-112.03],[-314.39,-112.37],[-313.69,-112.15],[-314.1,-112.62],[-315.06,-112.5],[-315.86,-113.06],[-315.62,-113.48],[-315.09,-113.52],[-314.46,-112.99],[-314.55,-113.39],[-314.97,-113.68],[-314.94,-114.13],[-314.29,-114.19],[-313.58,-113.98],[-313.9,-114.29]]],[[[-288.91,-84.37],[-288.41,-85.12],[-287.77,-84.86],[-287.39,-84.32],[-286.13,-84],[-285.76,-83.52],[-284.68,-82.9],[-283.51,-82.49],[-282.94,-81.71],[-282.62,-80.66],[-282.99,-80.18],[-281.97,-80.47],[-281.34,-80.37],[-281.04,-80.63],[-279.91,-79.49],[-281.15,-78.16],[-282.95,-78.76],[-283.74,-78.84],[-283.99,-79.67],[-285.07,-79.94],[-285.18,-80.46],[-286.1,-79.98],[-286.28,-79.01],[-287.28,-78.04],[-287.81,-76.92],[-288.4,-76.43],[-289.38,-76.14],[-289.93,-78.13],[-290.11,-78.31],[-291.54,-78.04],[-292.02,-77.68],[-292.65,-77.73],[-292.63,-78.19],[-292.17,-79.02],[-291.04,-79.92],[-291.37,-81.55],[-291.13,-83.26],[-291.09,-84.81],[-290.89,-85.91],[-290.22,-86.76],[-289.63,-86.34],[-289.34,-85.71],[-289.55,-85.27]]],[[[-309.7,-121.44],[-309.74,-121],[-309.51,-120.65],[-309.66,-119.74],[-310.09,-119.51],[-309.42,-119.22],[-309.35,-118.5],[-309.79,-118.78],[-310.14,-118.54],[-310.13,-118.09],[-309.89,-117.69],[-310.41,-117.94],[-310.3,-117.52],[-311.21,-117.43],[-312.44,-117.63],[-312.75,-117.47],[-313.62,-117.62],[-313.9,-118.26],[-313.45,-118.26],[-314.25,-118.66],[-314.21,-118.82],[-313.58,-118.92],[-312.54,-119.39],[-311.97,-119.47],[-313,-119.5],[-314.87,-119.41],[-315.23,-119.49],[-316.8,-119.39],[-317.14,-119.68],[-315.84,-120.34],[-314.9,-119.89],[-315.2,-120.44],[-315.68,-120.88],[-315.16,-121.2],[-315.99,-121.47],[-315.55,-121.85],[-314.83,-121.7],[-314.48,-121.21],[-313.09,-120.24],[-312.62,-120.25],[-313.18,-120.74],[-312.36,-120.75],[-313.57,-121.12],[-312.94,-121.25],[-313.87,-121.56],[-314.19,-121.81],[-313.45,-122.12],[-312.44,-122.06],[-311.77,-121.55],[-311.38,-121.55],[-311.54,-121.96],[-311.08,-122.15]]],[[[-303.4,-114.6],[-302.4,-114.29],[-302,-114.02],[-301.12,-114.19],[-300.31,-114.14],[-299.22,-113.73],[-299.52,-113.16],[-300.07,-112.66],[-301.09,-111.09],[-301.85,-110.23],[-302.27,-110.12],[-303.71,-110.4],[-305.04,-110.28],[-304.38,-109.98],[-304.08,-109.63],[-304.06,-109.19],[-304.55,-108.66],[-304.83,-107.94],[-306.62,-107.98],[-306.66,-109.51],[-307.08,-110.42],[-307.1,-113.28],[-306.72,-113.44],[-305.88,-113.13],[-306.23,-113.58],[-306.31,-114.13],[-305.34,-114.49],[-304.31,-114.48]]],[[[-310.56,-100.12],[-310.22,-100.21],[-309.66,-99.61],[-308.74,-98.98],[-308.07,-97.57],[-307.64,-97.14],[-307.11,-97.09],[-307.82,-96.79],[-309.05,-95.9],[-310.06,-96.19],[-310.84,-96.25],[-312.07,-97.03],[-312.18,-97.41],[-313.03,-97.45],[-314.03,-97.81],[-314.2,-98.23],[-313.99,-98.56],[-313.08,-98.62],[-312.29,-99.15],[-312.38,-99.99],[-311.77,-99.74],[-311.89,-100.59],[-311.08,-100.91],[-310.49,-100.44]]],[[[-221.38,-17.26],[-220.79,-17.48],[-220.93,-16.32],[-220.12,-16.92],[-219.8,-17.91],[-220.46,-17.63],[-219.88,-19.45],[-219.53,-19.04],[-218.59,-19.2],[-218.21,-18.45],[-219.17,-16.7],[-219.8,-16.2],[-221.32,-15.6],[-221.93,-16.04],[-222.35,-16.93],[-222.44,-17.93],[-222.21,-18.61],[-221.97,-20.93],[-221.52,-22],[-221.12,-22.16],[-220.56,-21.14],[-220.37,-18.64]]],[[[-235.75,-9.43],[-236.23,-9.24],[-236.77,-9.63],[-237.03,-11.02],[-238.03,-11.19],[-239.6,-16.92],[-240.95,-17.74],[-242.28,-16.76],[-242.91,-16.92],[-243.07,-17.56],[-243.59,-17.59],[-244.77,-13.98],[-244.65,-12.82],[-244.93,-11.92],[-244.71,-10.45],[-245.43,-8.72],[-245.27,-8.22],[-245.65,-7.39],[-245.99,-7.65],[-246.8,-7.26],[-247.04,-5.97],[-255.45,-4.25],[-252.76,-6.61],[-252.68,-7.53],[-252.21,-9.28],[-251.26,-10.23],[-250.79,-11.07],[-249.52,-12.57],[-248,-13.45],[-246.38,-15.03],[-244.8,-18.89],[-244.67,-19.56],[-243.79,-21.13],[-242.31,-23.05],[-240.91,-24.43],[-238.88,-26.17],[-237.97,-26.81],[-236.46,-27.48],[-234.72,-27.65],[-233.01,-26.95],[-232.74,-26.52],[-233.52,-26.44],[-232.69,-26.02],[-232.61,-24.84],[-233.22,-24.38],[-233.38,-23.75],[-234.34,-22.54],[-234.88,-22.42],[-236.17,-22.76],[-237.27,-21.92],[-235.37,-21.53],[-234.96,-20.91],[-234.49,-21],[-233.5,-22.01],[-232.62,-21.72],[-232.7,-20.11],[-233.39,-18.71],[-232.13,-18.89],[-232.11,-18.13],[-231.4,-17.37],[-230.41,-15.73],[-228.74,-15.9],[-228.91,-15.2],[-227.81,-14.79],[-227.34,-15.02],[-226.64,-14.68],[-225.12,-15.11],[-225.13,-14.7],[-224.42,-14.8],[-223.41,-16.24],[-223,-15.68],[-222,-15.89],[-221.13,-15.06],[-221.48,-14.6],[-220.3,-14.66],[-221.47,-13.65],[-223.47,-11.59],[-225.24,-10.12],[-226.07,-10.05],[-225.74,-9.52],[-226.23,-9.11],[-227.04,-9.58],[-227.67,-8.49],[-227.37,-8.08],[-227.93,-7.05],[-228.34,-5.7],[-229.32,-4.52],[-229.23,-4.02],[-230.28,-3.76],[-230.94,-4.62],[-231.6,-4.52],[-232.15,-5.84],[-232.17,-6.84],[-231.8,-7.84],[-231.07,-8.9],[-231.47,-8.79],[-229.96,-10.84],[-228.72,-12.05],[-228.57,-11.33],[-227.23,-12.51],[-226.33,-13.03],[-228.22,-12.66],[-230.3,-11.88],[-229.34,-14.24],[-230.01,-13.93],[-230.56,-12.93],[-231.87,-11.26],[-232.61,-10.54],[-233.22,-10.52],[-233.9,-9.61],[-234.98,-9.18]]],[[[-216.37,-44.63],[-216.4,-43.94],[-217.31,-43.3],[-216.69,-42.98],[-216.32,-42.34],[-216.83,-37.68],[-216.73,-36.37],[-216.43,-35.79],[-215.9,-37.46],[-215.85,-38.2],[-215.42,-37.68],[-215.01,-38.21],[-214.06,-38.49],[-214.02,-38.02],[-214.77,-36.86],[-214.32,-36.88],[-214.48,-35.82],[-213.95,-36.31],[-213.5,-36.13],[-212.5,-36.75],[-212.12,-35.6],[-211.7,-36.05],[-210.88,-37.64],[-210.5,-36.87],[-210.25,-37.4],[-209.57,-37.79],[-208.59,-37.65],[-208.18,-36.98],[-208.51,-35.67],[-208.94,-35.01],[-207.68,-35.05],[-207.65,-34.35],[-208.11,-33.65],[-207.02,-34.41],[-206.16,-35.6],[-205.91,-34.51],[-206.69,-33.27],[-206.36,-32.95],[-206.59,-31.41],[-206.11,-30.92],[-205.75,-31.13],[-205.56,-32.77],[-204.78,-33.65],[-204.72,-31.53],[-204.26,-30.8],[-204,-32.39],[-203.32,-31.66],[-203.16,-29.64],[-202.79,-28.47],[-202.87,-27.67],[-203.4,-27.72],[-204.12,-27.24],[-204.79,-29.07],[-205.46,-27.33],[-205.8,-27.46],[-205.92,-29.77],[-206.82,-31.11],[-207.47,-31.32],[-207.55,-29.03],[-208.26,-28.78],[-208.58,-26.43],[-209.66,-25.81],[-210.15,-25.9],[-210.11,-26.58],[-209.42,-27.27],[-209.16,-28.71],[-208.6,-29.51],[-209.93,-29.38],[-209.83,-28.68],[-210.9,-28.38],[-211.34,-29.54],[-211.93,-29.17],[-211.98,-28.6],[-213.57,-27.53],[-216.07,-27.04],[-217.05,-26.68],[-218.79,-25.56],[-219.81,-26.54],[-219.78,-27.15],[-218.78,-29.4],[-218.3,-30.08],[-220.29,-29.36],[-219.85,-30.1],[-219.33,-30.05],[-219.31,-32.28],[-218.59,-32.52],[-218.54,-33.23],[-219.07,-33.16],[-219.32,-33.65],[-219.09,-34.45],[-218.48,-34.44],[-219.12,-35.16],[-219.18,-39.69],[-218.94,-40.19],[-219.07,-41.16],[-218.83,-42.46],[-217.67,-44.25],[-216.78,-44.17]]],[[[-293.09,-104.78],[-292.36,-104.95],[-291.62,-105.35],[-290.76,-105.41],[-290.36,-104.93],[-290.16,-106.66],[-290.26,-107.04],[-291.13,-107.12],[-292.23,-108.06],[-291.37,-108.93],[-290.9,-108.91],[-289.82,-108.46],[-290.64,-109.22],[-290.33,-109.47],[-291.44,-109.53],[-291.94,-110.17],[-291.95,-110.77],[-291.44,-111.23],[-289.87,-110.85],[-289.91,-110.97],[-291.64,-111.5],[-291.76,-111.68],[-291.15,-112.45],[-290.28,-112.89],[-289.32,-112.85],[-289.54,-113.11],[-289.29,-113.34],[-287.73,-113.97],[-286.67,-114.08],[-285.84,-113.87],[-285.35,-112.93],[-284.45,-112.43],[-284.36,-111.83],[-283.82,-111.31],[-285.1,-109.76],[-284.44,-110.31],[-284.19,-110.23],[-284.62,-109.48],[-284.2,-109.19],[-284.56,-108.96],[-284.38,-108.53],[-283.75,-109.39],[-283.36,-109.65],[-283.32,-110.24],[-282.94,-110.43],[-282.7,-110.12],[-282.23,-110.37],[-281.68,-110.06],[-281.59,-109.32],[-280.86,-108.89],[-281.39,-109.54],[-281.25,-110.38],[-280.33,-110.28],[-279.69,-110.05],[-279.42,-110.22],[-280.63,-110.49],[-280.99,-110.92],[-280.84,-111.24],[-279.72,-111.85],[-278.69,-111.96],[-277.55,-111.67],[-276.82,-111.79],[-276.15,-111.61],[-275.64,-110.87],[-276.3,-109.74],[-275.34,-110.51],[-274.33,-110.49],[-274.29,-109.85],[-275.1,-109.31],[-274.78,-109.2],[-274.83,-108.29],[-275.03,-107.66],[-274.67,-108.09],[-274.57,-108.94],[-274.32,-109.28],[-273.48,-109.77],[-273.29,-109.64],[-273.84,-108.47],[-273.21,-109.21],[-272.19,-108.38],[-272.5,-109.18],[-272.02,-109.75],[-271.48,-109.62],[-270.76,-109.73],[-269.98,-109.64],[-269.22,-109.2],[-269.13,-108.88],[-269.46,-108.35],[-270.02,-108.23],[-271.04,-107.07],[-270.54,-107.18],[-270.19,-107.88],[-269.8,-108.07],[-268.89,-108.04],[-268.38,-108.59],[-268.07,-108.32],[-268.09,-107.57],[-268.41,-107.09],[-269.21,-106.54],[-269.6,-105.99],[-269.26,-106.02],[-269.03,-106.51],[-268.68,-106.43],[-268.65,-105.13],[-268.28,-106.8],[-267.75,-107.47],[-266.88,-108.04],[-266.44,-107.94],[-265.6,-108.07],[-264.43,-107.82],[-264.12,-107.45],[-264.73,-106.71],[-265.41,-106.41],[-266.45,-105.43],[-266.18,-105.35],[-265.25,-106.13],[-264.49,-106.36],[-264.71,-105.53],[-264.26,-105.5],[-263.6,-106.99],[-263.16,-106.99],[-262.17,-106.38],[-261.76,-105.87],[-261.68,-105.42],[-262.98,-105.22],[-263.43,-104.65],[-263.89,-104.54],[-264.71,-103.86],[-263.59,-104.37],[-262.78,-104.21],[-261.67,-104.49],[-260.43,-104.15],[-260.49,-103.65],[-261.59,-103.4],[-262.39,-103.49],[-263.44,-103.07],[-263.93,-102.49],[-263.09,-103.04],[-261.9,-102.85],[-261.89,-101.93],[-262.65,-101.95],[-263.27,-101.67],[-264.27,-101.6],[-263.46,-101.44],[-262.57,-101.56],[-261.93,-101.06],[-259.69,-101.27],[-260.1,-100.72],[-259.66,-100.42],[-259.63,-99.86],[-259.33,-100.49],[-258.72,-100.92],[-258.58,-99.28],[-258.08,-100.32],[-258.02,-99.91],[-257.26,-100.17],[-257.11,-99.45],[-256.89,-100.16],[-256.47,-100.68],[-256.19,-100.56],[-256.29,-99.77],[-255.71,-100.14],[-254.7,-99.62],[-254.13,-99.57],[-254.44,-99.21],[-254.16,-98.73],[-255.31,-98.4],[-254.64,-98.24],[-253.79,-98.52],[-253.51,-99.05],[-252.45,-98.83],[-252.58,-97.98],[-253.09,-97.04],[-252.01,-97.87],[-250.99,-98.02],[-250.73,-98.65],[-250.44,-98.64],[-248.91,-97.71],[-249.17,-97.26],[-249.94,-97.48],[-250.27,-97.23],[-249.32,-97],[-249.03,-96.59],[-249.45,-96.21],[-250.71,-96.17],[-250.36,-95.93],[-250.48,-95.54],[-249.34,-95.16],[-250.35,-94.83],[-249.77,-94.22],[-250.02,-93.38],[-250.9,-93.17],[-251.62,-93.71],[-251.39,-93.21],[-251.75,-92.97],[-251.15,-92.93],[-250.7,-91.09],[-250.84,-90.29],[-251.54,-90.8],[-251.94,-90.5],[-252.39,-90.79],[-252.51,-91.66],[-252.69,-90.48],[-254.02,-91.46],[-254.86,-92.63],[-254.17,-93.58],[-253.8,-94.87],[-254.12,-94.65],[-254.49,-93.73],[-254.93,-93.33],[-255.8,-93.03],[-256.13,-93.45],[-257.2,-93.74],[-257.99,-94.59],[-258.86,-94.22],[-258.56,-93.96],[-258.64,-93.44],[-259.77,-93.86],[-259.28,-93.14],[-258.16,-92.53],[-258.68,-91.96],[-259.2,-91.99],[-260.55,-92.74],[-261,-92.43],[-259.98,-92.22],[-259.92,-91.7],[-259.09,-91.28],[-258.96,-90.49],[-258.45,-90.94],[-257.47,-90.4],[-257.75,-90],[-256.61,-89.2],[-256.08,-88.31],[-256.22,-88.91],[-255.33,-88.68],[-255.17,-88.2],[-254.86,-88.93],[-253.43,-88.34],[-253.73,-87.83],[-252.87,-87.72],[-252.97,-87.16],[-253.61,-86.93],[-253.13,-86.83],[-252.59,-86.16],[-251.72,-86.41],[-251.81,-85.94],[-251.39,-85.99],[-250.89,-85.37],[-251.13,-85.18],[-250.58,-83.66],[-250.83,-83.51],[-251.56,-84.52],[-252.35,-85.17],[-251.54,-83.66],[-251.58,-83.36],[-250.6,-82.36],[-250.59,-82.12],[-251.39,-82.07],[-250.93,-81.26],[-251.11,-80.99],[-252.45,-81.77],[-252.59,-81.63],[-253.51,-82.18],[-253.78,-81.78],[-254.46,-82.55],[-254.23,-81.87],[-255.46,-82.45],[-257.18,-83.72],[-256.56,-82.63],[-258.25,-83.41],[-258.99,-83.14],[-257.08,-81.48],[-256.15,-81.41],[-256.18,-81.06],[-255.62,-80.96],[-254.48,-80.26],[-253.76,-80.05],[-252.77,-79.1],[-252.11,-78.9],[-252.29,-78.42],[-251.94,-77.73],[-252.26,-77.46],[-254.77,-77.94],[-256.6,-77.8],[-258.08,-78.12],[-259.26,-79.22],[-259.77,-79.28],[-260.56,-78.99],[-262.69,-79.62],[-263.48,-80.03],[-264.34,-80.81],[-263.45,-81.33],[-264.11,-81.96],[-265.02,-81.77],[-265.17,-82.46],[-265.61,-82.1],[-266,-82.68],[-267.78,-84.02],[-267.59,-84.68],[-268.74,-84.44],[-268.98,-83.87],[-269.16,-84.47],[-269.89,-84.58],[-270.21,-85.12],[-270.69,-84.9],[-270.04,-84.11],[-270.74,-83.59],[-271.55,-83.77],[-271.95,-83.64],[-271.97,-83.12],[-272.59,-82.96],[-273.6,-82.26],[-274.65,-82.24],[-275.62,-82.43],[-276.46,-83.28],[-276.5,-84.52],[-276.18,-85.08],[-275.32,-85.68],[-275.58,-86.15],[-275.42,-86.65],[-273.86,-86.58],[-272.62,-86.25],[-271.95,-85.7],[-272,-85.2],[-271.69,-84.92],[-271.63,-85.57],[-272.53,-86.38],[-272.46,-86.62],[-271.48,-86.67],[-271.32,-87],[-270.18,-87.34],[-269.97,-87.71],[-268.76,-87.95],[-269.31,-88.93],[-269.89,-89.23],[-270.77,-90.07],[-269.16,-92.41],[-268.77,-92.69],[-268.58,-93.87],[-267.94,-94.39],[-267.78,-94.88],[-268.68,-96.19],[-269.83,-97.62],[-270.37,-98.09],[-270.41,-98.45],[-270.92,-98.09],[-271.4,-98.48],[-271.48,-99.4],[-271.98,-99.36],[-271.64,-98.98],[-272.39,-98.84],[-273.47,-100.09],[-273.9,-99.75],[-274.34,-99.86],[-274.56,-99.56],[-275.72,-98.66],[-276.03,-98.63],[-276.16,-99.73],[-275.19,-99.96],[-274.8,-100.49],[-275.09,-101.01],[-276.17,-101.26],[-276.47,-102.07],[-276.78,-101.62],[-277.45,-101.8],[-277.08,-102.18],[-277.37,-102.46],[-278.3,-102.34],[-278.79,-103.64],[-279.61,-103.48],[-280.21,-103.83],[-281.03,-104.57],[-281.42,-104.1],[-281.37,-103.73],[-280.67,-103.55],[-280.31,-102.76],[-281.08,-102.12],[-281.58,-102.05],[-282.51,-102.28],[-284.06,-102.43],[-284.94,-102.34],[-284.17,-102.04],[-283.68,-101.63],[-283.63,-101.22],[-284.75,-101.83],[-285.64,-101.39],[-286.22,-101.41],[-287.33,-101.8],[-288.46,-101.54],[-289.55,-101.59],[-290.19,-101.8],[-291.04,-101.85],[-291.59,-101.55],[-292.49,-101.87],[-293.03,-102.72],[-293.91,-102.67],[-293.72,-102.42],[-294.42,-102.39],[-295.05,-102.11],[-295.89,-102.73],[-296.61,-102.97],[-297.21,-103.76],[-297.64,-104.76],[-296.14,-104.71],[-295.07,-104.46],[-294.02,-104.65],[-295.15,-105.34],[-297.07,-105.53],[-298.28,-106.18],[-298.6,-107.67],[-298.06,-108.36],[-298.3,-108.52],[-298.38,-109.17],[-297.64,-110.44],[-297.52,-111.29],[-296.71,-112.36],[-295.27,-113.4],[-293.87,-113.81],[-292.66,-113.93],[-291.4,-113.89],[-291.17,-113.56],[-292.18,-112.77],[-292.75,-112.1],[-293.5,-110.83],[-293.54,-110.49],[-292.95,-109.56],[-292.92,-108.47],[-292.68,-107.75],[-292.37,-107.35],[-290.7,-106.09],[-291.27,-105.62],[-292.1,-105.35]]],[[[-227.35,-29.51],[-228.33,-29.12],[-230.48,-29.09],[-231.95,-29.41],[-233.02,-30.24],[-234.55,-30.53],[-233.97,-31.22],[-231.82,-31.32],[-230.66,-31.19],[-227.65,-30.27]]],[[[-228.85,-17.22],[-228.65,-17.71],[-227.08,-17.56],[-224.76,-18.6],[-224.32,-18.45],[-225.29,-17.14],[-225,-16.22],[-225.91,-16.04],[-226.7,-17],[-227.11,-16.35],[-228.12,-16.38],[-228.63,-16.97],[-229.55,-16.81],[-229.71,-17.38],[-230.51,-17.49],[-230.59,-18.04],[-230.05,-19.52],[-229.93,-18.27]]],[[[-282.73,-76],[-282.82,-74.79],[-283.58,-73.73],[-284.37,-72.89],[-285.07,-72.93],[-285.66,-72.57],[-286.16,-73.78],[-285.3,-75.54],[-284.52,-75.5],[-284.05,-75.82]]],[[[-274.3,-97.56],[-273.38,-97.4],[-272.89,-94.93],[-273.24,-94.23],[-273.83,-93.82],[-275.36,-93.39],[-275.91,-93.41],[-276.66,-94.84],[-276.62,-95.45],[-276.02,-96.94],[-275.45,-97.35]]],[[[-283.07,-114.27],[-281.22,-114.56],[-279.55,-114.3],[-279.18,-113.9],[-278.79,-113.82],[-278.43,-113.4],[-277.97,-113.23],[-277.56,-112.66],[-278,-112.39],[-280.2,-112.29],[-280.91,-112.14],[-282.1,-111.62],[-282.65,-111.49],[-283.35,-111.75],[-283.86,-112.83],[-284.53,-112.89],[-284.88,-113.19],[-285.01,-114.3],[-284.41,-114.44]]],[[[-321.81,-112.17],[-322.21,-112.45],[-322.86,-113.2],[-322.97,-113.56],[-323.99,-114.27],[-323.43,-114.85],[-321.77,-114.82],[-321.19,-114.67],[-320.55,-114.18],[-320.57,-113.37],[-320.95,-112.84]]]],usa:[[[[-435.66,-119.98],[-435.27,-119.2],[-435.94,-118.47],[-436.21,-117.85],[-437.13,-118.39],[-437.35,-118.19],[-437.84,-119.19],[-438.15,-120.33],[-438.01,-121.33],[-437.13,-120.49],[-436.14,-120.45]]],[[[-421.82,-94.3],[-421.02,-93.71],[-421.43,-93.1],[-421.26,-92.62],[-421.9,-92.46],[-422.63,-93.27],[-422.63,-92.43],[-423.94,-92.8],[-424.85,-92.72],[-425.68,-92.22],[-426.32,-92.51],[-425.41,-92.7],[-425.8,-93.79],[-426.41,-93.05],[-426.5,-93.78],[-426.1,-95.03],[-425.24,-95.54],[-424.21,-95.11],[-424.52,-93.93],[-423.88,-94.88],[-423.56,-94.79],[-423.53,-95.57],[-423.02,-95.38],[-423.11,-94.79],[-422.43,-94.61],[-421.9,-95.12],[-421.56,-94.48]]],[[[-383.09,-62.87],[-383.6,-62.32],[-384.08,-60.61],[-384.89,-59.72],[-386.06,-59.05],[-386.56,-59.44],[-386.38,-60.96],[-385.54,-61.24],[-385.66,-61.55],[-385.15,-63.06],[-385.17,-64.26],[-384.8,-64.51],[-386.66,-64.37],[-387.65,-63.25],[-387.81,-64.17],[-386.3,-65.5],[-386.53,-66.79],[-386.54,-68.37],[-386.87,-68.77],[-386.9,-69.81],[-387.75,-70.78],[-387.41,-71.37],[-387.01,-72.81],[-386.39,-71.94],[-386.8,-73.08],[-386.62,-73.67],[-387.09,-73.58],[-387.26,-74.64],[-386.91,-75.46],[-387.31,-75.4],[-387.91,-76.37],[-387.96,-78.49],[-387.35,-80.8],[-388,-80.14],[-388.77,-76.44],[-389.34,-76.49],[-389.56,-77.31],[-390.16,-77.53],[-389.8,-78.18],[-389.76,-79.13],[-389.48,-80.17],[-390.13,-79.22],[-390.44,-80.17],[-391.04,-80.91],[-391.12,-80.25],[-390.43,-78.62],[-390.51,-77.66],[-391.38,-77.84],[-391.76,-77.65],[-392.91,-79.79],[-393.12,-81.56],[-393.43,-82.4],[-394.67,-84.39],[-395.15,-85.45],[-394.35,-85.71],[-394.11,-86.43],[-393.67,-86.17],[-394.11,-85.18],[-393.47,-85.9],[-393.73,-86.85],[-394.69,-86.51],[-395.54,-86.5],[-396.61,-87.21],[-397.29,-88.32],[-396.8,-88.87],[-397.62,-88.81],[-398.92,-90.12],[-399.58,-90.57],[-401.25,-91.17],[-401.83,-91.54],[-401.78,-92.34],[-402.24,-92.78],[-402.44,-93.43],[-401.72,-94.17],[-402.72,-93.98],[-403.15,-94.13],[-403.83,-94.99],[-403.07,-95.33],[-403.85,-95.87],[-403.75,-96.16],[-404.36,-96.39],[-403.94,-96.65],[-404.15,-97.2],[-403.56,-97.91],[-404.55,-97.84],[-405.36,-98.09],[-405.48,-98.54],[-406.25,-98.54],[-406.26,-98.93],[-405.28,-99.48],[-406.46,-99.36],[-407.08,-98.92],[-407.54,-98.99],[-407.3,-98.33],[-407.96,-97.95],[-407.23,-97.64],[-407.27,-97.27],[-407.84,-97.21],[-408.38,-96.47],[-409.17,-96.14],[-409.94,-96.48],[-410.51,-97.63],[-411.62,-96.75],[-411.47,-97.37],[-412.04,-96.88],[-413.1,-96.77],[-413.74,-97.21],[-415.07,-96.58],[-415.36,-97.05],[-416.56,-97.35],[-416.7,-97.94],[-416.22,-98.21],[-414.82,-98.09],[-414.02,-98.44],[-414.87,-98.51],[-415.37,-99.07],[-415.33,-99.44],[-414.64,-99.98],[-413.66,-100.34],[-412.82,-101.03],[-412.29,-101.92],[-410.1,-101.84],[-409.78,-101.17],[-408.96,-100.69],[-408.22,-99.82],[-408.8,-100.79],[-409.14,-101.89],[-407.84,-102.18],[-407.73,-102.44],[-408.69,-102.17],[-409.61,-102.66],[-409.74,-102.95],[-411.1,-102.86],[-412.06,-103.03],[-412.84,-102.49],[-414.22,-102.36],[-414.49,-101.97],[-415.53,-101.89],[-416.02,-102.5],[-415.86,-101.36],[-416.47,-100.98],[-417.39,-101.28],[-417.4,-100.71],[-418.1,-100.92],[-417.97,-101.2],[-419.27,-100.83],[-419.99,-100.81],[-420.65,-100.25],[-419.89,-98.67],[-420,-98.23],[-420.97,-97.93],[-422.04,-97.91],[-423.25,-97.11],[-424.07,-97.21],[-424.88,-97.63],[-425.91,-97.35],[-426.57,-97.48],[-427.3,-97.19],[-427.72,-97.41],[-429.08,-97.36],[-429.18,-96.96],[-430.16,-96.53],[-430.42,-96.73],[-431.64,-96.68],[-431.96,-96.93],[-432.81,-96.65],[-433.19,-97.07],[-433.59,-96.79],[-434.65,-97.16],[-435.13,-97.01],[-435.07,-96.21],[-435.81,-96.1],[-435.62,-96.61],[-436.49,-96.26],[-438.19,-96.75],[-438.92,-96.37],[-438.41,-97.03],[-439.19,-97.36],[-440.57,-97.31],[-441.3,-97.82],[-441.93,-97.78],[-442.58,-98.33],[-441.9,-99.01],[-442.54,-99.04],[-443.03,-98.69],[-444.29,-98.41],[-444.96,-98.53],[-444.77,-99.43],[-445.47,-98.92],[-446.11,-99.03],[-446.21,-99.76],[-446.65,-99.33],[-447.11,-99.52],[-446.31,-100.18],[-445.5,-99.84],[-442.79,-100.33],[-441.51,-100.22],[-440.41,-99.87],[-439.96,-99.32],[-440.43,-99.15],[-439.38,-97.91],[-439.34,-98.84],[-438.1,-99.46],[-436.58,-99.49],[-435.41,-99.18],[-434.29,-99.28],[-434.02,-98.76],[-433.45,-99.42],[-432.2,-99.76],[-430.59,-99.76],[-430.24,-99.25],[-430.25,-99.96],[-428.73,-101.38],[-428,-101.08],[-428.33,-101.66],[-427.95,-102.23],[-426.25,-102.71],[-424.95,-103.55],[-426.15,-103.17],[-428.17,-103.59],[-428.62,-103.97],[-428.38,-104.89],[-427.87,-105.25],[-427.38,-104.72],[-427.63,-105.52],[-428.67,-105.42],[-429.3,-104.96],[-429.92,-104],[-430.31,-104.48],[-430.08,-105.63],[-430.06,-106.65],[-430.69,-106.7],[-430.76,-108.01],[-431.95,-108.09],[-432.76,-108.42],[-433.35,-108.22],[-434.11,-108.6],[-434.62,-109.24],[-433.56,-109.1],[-433.05,-109.87],[-432.68,-111],[-431.55,-111.65],[-430.56,-113.98],[-430.54,-114.53],[-429.03,-115.35],[-430.97,-114.85],[-431.09,-114.18],[-431.57,-113.87],[-432.93,-114.33],[-434.06,-115.17],[-433.86,-116.03],[-433.77,-117.68],[-434.04,-118.55],[-433.75,-118.76],[-434.1,-119.33],[-432.33,-119.58],[-432.02,-118.35],[-432.55,-118.11],[-431.52,-118.1],[-431.62,-117.23],[-430.71,-117.29],[-431.15,-118.24],[-430.55,-117.94],[-430.61,-118.36],[-431.25,-118.39],[-431.87,-119.01],[-432.65,-120.3],[-431.89,-120.24],[-432.27,-121.3],[-432.83,-121.24],[-432.44,-121.97],[-432.46,-122.56],[-432.06,-122.66],[-432.43,-123.11],[-432.13,-123.62],[-431.5,-123.26],[-431.38,-123.9],[-430.75,-123.48],[-430.24,-124.26],[-428.5,-124.62],[-427.91,-124.09],[-427.13,-125.08],[-426.3,-125.48],[-425.8,-125.18],[-425.8,-125.58],[-424.87,-125.42],[-424.55,-124.74],[-424.43,-123.83],[-423.92,-123.55],[-422.82,-123.52],[-421.65,-123.84],[-421.42,-123.23],[-420.32,-122.47],[-419.11,-122.6],[-418.81,-122.8],[-417.99,-124.3],[-417.94,-125],[-418.22,-125.45],[-417.87,-125.61],[-417.08,-125.18],[-416.47,-125.74],[-416.55,-126.47],[-417.26,-126.44],[-417.6,-126.86],[-418.51,-126.98],[-420.16,-126.9],[-419.88,-127.39],[-420.48,-127.47],[-420.81,-128.64],[-421.61,-129.37],[-422.72,-129.78],[-424.02,-131.72],[-424.07,-132.55],[-423.45,-133],[-423.49,-134.28],[-422.99,-133.76],[-422.15,-133.74],[-423.37,-135.59],[-423.71,-136.73],[-423.59,-137.09],[-422.68,-136.71],[-422.2,-136.75],[-421.74,-136.38],[-420.86,-136.43],[-419.88,-136.07],[-419.41,-135.31],[-419.07,-135.25],[-419.22,-135.81],[-418.29,-135.76],[-417.74,-135.36],[-416.59,-135.03],[-415.58,-134.22],[-417,-133.51],[-416.9,-132.74],[-415.82,-131.8],[-415.55,-131.31],[-414.53,-130.4],[-413.49,-130.6],[-413.17,-129.85],[-412.92,-130.36],[-413.3,-131.06],[-413.75,-131.29],[-413.53,-131.7],[-413.42,-132.6],[-413.67,-133.05],[-413.45,-133.64],[-413,-133.5],[-412.97,-132.65],[-413.39,-131.9],[-413.22,-131.25],[-412.48,-130.66],[-412.2,-129.91],[-411.54,-129.56],[-411.2,-130.02],[-411.76,-130.99],[-412.74,-131.28],[-412.97,-132.23],[-412.74,-132.54],[-411.98,-132.72],[-412.24,-133.31],[-413.62,-134.47],[-414.11,-135.3],[-414.11,-135.77],[-413.58,-137.34],[-414.03,-139.97],[-414.44,-140.94],[-414.46,-141.58],[-414.91,-142.44],[-414.26,-142.12],[-413.09,-142.83],[-412.9,-143.08],[-412.12,-142.22],[-410.51,-141],[-409.74,-140.76],[-408.04,-140.86],[-406.92,-141.57],[-404.3,-141.85],[-404.33,-141.54],[-404.85,-141.63],[-403.3,-140.83],[-401.6,-140.63],[-401.46,-140.4],[-402.15,-139.94],[-401.99,-139.56],[-401.28,-140.08],[-401.46,-140.7],[-399.99,-140.52],[-400.2,-140.12],[-399.78,-140],[-398.47,-139.09],[-396.95,-138.91],[-395.97,-139.08],[-395.41,-139],[-395.65,-138.7],[-394.91,-137.38],[-395.44,-137.27],[-396.01,-137.43],[-395.87,-136.92],[-395.38,-136.78],[-394.44,-136.92],[-394.05,-136.14],[-394.39,-136],[-393.83,-135.18],[-393.33,-135.12],[-392.35,-134.6],[-391.51,-133.76],[-391.32,-133.32],[-391.94,-133.12],[-391.75,-132.57],[-391.22,-132.2],[-391.66,-132.07],[-390.8,-131.3],[-389.88,-131.03],[-389.67,-130.6],[-388.84,-130.3],[-388.07,-129.72],[-387.46,-128.95],[-387.37,-128.48],[-386.99,-128.39],[-386.53,-127.5],[-385.75,-126.8],[-385.28,-126.58],[-384.09,-125.68],[-383.51,-124.7],[-382.76,-124.13],[-382.38,-124.12],[-380.58,-123.34],[-380.01,-122.67],[-379.73,-121.84],[-379.06,-121.06],[-378.85,-120.47],[-378.28,-120.13],[-395.79,-89.31],[-395.12,-88.55],[-394.83,-88.76],[-394.22,-87.88],[-393.41,-88.11],[-392.33,-87.59],[-393.02,-86.77],[-392.51,-85.65],[-392.62,-85.15],[-391.78,-82.17],[-392.11,-80.86],[-390.51,-81.16],[-390.07,-80.95],[-389.3,-81.96],[-388.92,-81.86],[-388.77,-82.35],[-387.96,-82.21],[-386.89,-82.27],[-386.49,-81.11],[-386.82,-79.95],[-386.24,-78.76],[-386.31,-77.94],[-385.75,-76.8],[-385.47,-75.34],[-385.64,-75.09],[-385.47,-72.92],[-385.3,-69.77],[-385.72,-69.42],[-385.21,-68.95],[-385.64,-68.37],[-385.28,-67.92],[-385.54,-67.11],[-385.03,-66.93],[-384.37,-65.76],[-383.79,-65.22],[-383.5,-64.1],[-382.88,-63.78]]],[[[-447.04,-100.05],[-447.55,-99.12],[-448.23,-99.13],[-449.05,-99.88],[-450.53,-100.03],[-450.86,-100.44],[-450.41,-101.11],[-449.04,-101.38],[-448.57,-101.04],[-447.51,-100.83]]],[[[-390.34,-72.83],[-390.75,-70.32],[-391.76,-68.34],[-391.96,-68.89],[-391.87,-69.75],[-391.38,-70.21],[-392,-71.2],[-391.37,-71.84],[-391.56,-72.93],[-392.08,-72.4],[-392.59,-72.36],[-391.97,-73.47],[-390.73,-73.86]]],[[[-388.33,-75.57],[-387.53,-75.1],[-387.52,-73.48],[-387.77,-73.06],[-387.72,-74.76],[-388.04,-74.16],[-387.94,-72.74],[-388.36,-71.82],[-390.02,-71.26],[-389.94,-71.92],[-389.18,-72.87],[-389.23,-73.61],[-388.67,-75.35],[-388.51,-76.42]]],[[[-390.16,-76.84],[-390.07,-76.35],[-390.4,-75.8],[-389.66,-76.04],[-389.14,-75.45],[-389.5,-74.56],[-390.18,-74.51],[-389.68,-74.22],[-390.03,-73.28],[-390.78,-74.48],[-391.01,-74.54],[-391.59,-73.77],[-391.96,-74.07],[-391.86,-75.07],[-392.24,-76.64],[-391.31,-77.3]]],[[[-389.41,-67.74],[-388.73,-67.34],[-388.92,-66.37],[-388.41,-65.7],[-388.23,-64.92],[-388.13,-63.21],[-388.61,-63.95],[-388.19,-62],[-388.89,-60.45],[-389.37,-60.24],[-389.49,-61.27],[-389.8,-61.54],[-389.63,-62.31],[-390.11,-62.13],[-390.21,-63.61],[-389.86,-63.61],[-389.67,-64.42],[-390.17,-64.73],[-390.62,-65.76],[-390.06,-65.56],[-389.51,-65.86],[-389.56,-66.42],[-390.35,-66.36],[-389.68,-66.98]]],[[[-255.45,-4.25],[-247.04,-5.97],[-246.8,-7.26],[-245.99,-7.65],[-245.65,-7.39],[-245.27,-8.22],[-245.43,-8.72],[-244.71,-10.45],[-244.93,-11.92],[-244.65,-12.82],[-244.77,-13.98],[-243.59,-17.59],[-243.07,-17.56],[-242.91,-16.92],[-242.28,-16.76],[-240.95,-17.74],[-239.6,-16.92],[-238.03,-11.19],[-237.03,-11.02],[-236.77,-9.63],[-236.23,-9.24],[-235.75,-9.43],[-235.39,-8.26],[-235.01,-8.11],[-235.38,-7.33],[-235.85,-7.3],[-236.46,-6.54],[-236.95,-6.47],[-237.33,-5.53],[-237.6,-5.93],[-238.49,-5.78],[-238.44,-4.68],[-239.27,-4.84],[-239.38,-5.83],[-239.75,-5.13],[-239.69,-3.65],[-240.94,-2.39],[-241.14,-2.85],[-241.34,-1.82],[-241.83,-2.07],[-242.31,-1.56],[-242.24,-.96],[-242.82,.4],[-243.13,1.7],[-243.16,2.79],[-242.37,3.5],[-242.91,3.94],[-243.28,4.99],[-242.34,5.23],[-241.32,6.88],[-240.64,7.05],[-239.92,6.45],[-239.62,7.04],[-240.84,7.55],[-241.45,8.09],[-241.75,7.37],[-242.82,8.6],[-243.73,7.46],[-243.71,9.29],[-245.7,10.1],[-247.54,10.51],[-249.17,11.99],[-250.65,14.09],[-250.57,14.74],[-249.87,14.62],[-249.66,15.12],[-249.8,17.78],[-250.26,19.35],[-250.68,19.84],[-251.02,21.18],[-251.44,21.48],[-251.43,20.62],[-252.16,20.48],[-253.5,19.49],[-253.43,18.17],[-253.8,18.89],[-253.02,20.32],[-252.83,21.11],[-252.02,22.15],[-251.34,23.41],[-251.94,25.43],[-252.34,27.38],[-252.83,28.36],[-253,29.59],[-253.28,29.14],[-253.2,27.58],[-252.77,26.06],[-253.35,26.08],[-253.74,24.47],[-254.17,24.88],[-254.69,24.61],[-255.02,23.63],[-254.25,23.49],[-255.18,22.91],[-254.91,22.51],[-255.35,21.11],[-254.53,19.58],[-255.12,19.46],[-255.12,20.02],[-255.91,21.06],[-255.94,22.28],[-255.67,24.03],[-255.24,24.67],[-256.03,24.43],[-255.21,25.1],[-255.28,25.53],[-256.65,25.24],[-257.08,24.64],[-257.96,24.99],[-257.15,25.04],[-256.63,25.64],[-255.5,25.91],[-254.52,26.61],[-254.6,27.58],[-254.14,28.88],[-255.15,29.2],[-254.18,29.79],[-254.29,30.5],[-255.36,29.69],[-255.02,30.38],[-254.21,30.92],[-253.02,30.62],[-251.8,33.38],[-252.69,31.67],[-252.69,32.47],[-252.14,33.67],[-253.02,33.37],[-252.93,33.94],[-253.64,34.11],[-254.09,34.69],[-254.72,34.28],[-254.56,35.02],[-252.57,34.63],[-252.41,35.82],[-252.24,34.9],[-251.6,34.78],[-251.43,35.84],[-252.45,37.28],[-253.44,37.26],[-253.65,36.81],[-254.24,37.25],[-254.98,37.25],[-253.43,37.81],[-254.06,39.13],[-255.08,38.58],[-254.42,39.26],[-253.06,38.96],[-252.73,39.14],[-253.73,40.29],[-254.97,40.48],[-256.63,42.57],[-256.97,44.1],[-258.46,44.42],[-259.73,45.43],[-260.48,46.9],[-260.64,47.87],[-262.88,50.58],[-264.23,51.59],[-265.45,53.77],[-266.04,54.12],[-266.31,56.77],[-266.78,57.1],[-266.89,58.49],[-265.49,62.92],[-263.94,65.89],[-262.39,68.08],[-262.53,69.4],[-262.69,67.96],[-263.59,67.08],[-263.1,68.61],[-260.71,73.26],[-260.29,73.73],[-259.74,75.82],[-259.8,78.72],[-260.24,81.05],[-261.47,81.93],[-262.79,82.16],[-262.83,81.41],[-264.02,79.41],[-265.32,78.92],[-266.05,77.11],[-266.71,76.69],[-266.96,75.3],[-267.73,75.47],[-268.33,74.74],[-269.2,72.87],[-268.51,71.5],[-269.18,71.05],[-269.36,72.08],[-270.04,71.61],[-269.68,68.88],[-269.81,67.2],[-270.28,66.56],[-272.2,65.05],[-273.74,63.19],[-274.97,62.54],[-275.85,62.78],[-276.04,63.46],[-277.4,64.13],[-279.12,64.65],[-279.29,63.84],[-280.72,62.71],[-283.12,61.87],[-285.61,62.27],[-284.9,61.84],[-284.97,61.26],[-285.54,61.42],[-285.87,62.28],[-287.56,62.56],[-288.38,60.89],[-288.73,62.29],[-290.59,62.41],[-291.31,62.18],[-292.7,62.52],[-293.57,63.3],[-295.73,62.45],[-296.34,63.46],[-295.53,63.92],[-294.07,63.28],[-294.32,63.98],[-293.55,64.35],[-292.93,63.79],[-292.75,64.73],[-293.97,65.61],[-293.24,66.43],[-291.53,67.29],[-291.98,68.09],[-292.66,67.88],[-294.47,66.3],[-295.07,66.43],[-295.21,67.48],[-295.58,67.81],[-296.17,67.02],[-296.86,67.13],[-297.42,67.73],[-299.26,67.08],[-298.79,66.95],[-299.4,66.14],[-300.03,65.96],[-300.56,65.17],[-301.31,64.79],[-302.55,65.97],[-303.93,65.78],[-305.63,65.01],[-307.39,65.02],[-308.22,64.81],[-308.05,65.34],[-308.76,65.41],[-310.99,66.42],[-310.22,65.89],[-311.07,65.87],[-310.91,65.02],[-311.87,65.19],[-311.46,66.6],[-312.34,67.42],[-312.83,68.26],[-314.86,69.55],[-317.54,69.14],[-316.84,70.22],[-318.21,71.15],[-319.43,71.4],[-319.02,71.64],[-319.54,72.51],[-320.45,72.63],[-320,73.36],[-320.37,74.39],[-320.89,74.8],[-321.71,74.15],[-321.49,74.87],[-320.77,75.13],[-321.09,76.23],[-320.79,78.26],[-319.88,80.49],[-320.65,80.82],[-322.18,80.02],[-323.84,79.63],[-326.67,78.03],[-327,76.69],[-327.65,75.49],[-327.71,73.35],[-328.5,72.52],[-329.24,71.13],[-330.15,69.88],[-330.21,69.14],[-331.11,66.67],[-333.06,64.1],[-333.89,63.28],[-334.51,63.33],[-336.2,62.77],[-337.86,63.55],[-338.6,65.27],[-339.95,66.03],[-342.63,64.06],[-343.79,62.68],[-344.2,61.3],[-344.12,60.69],[-344.82,58.42],[-346.39,56.77],[-347.8,54.79],[-348.18,54.51],[-348.97,53.02],[-354.66,52.05],[-355,53.92],[-364.18,52.22],[-375.22,44.6],[-374.66,43.84],[-382.41,42.64],[-382.63,42.01],[-382.38,40.86],[-382.62,39.23],[-384.02,36.96],[-385.02,36.58],[-384.99,35.37],[-385.98,35.06],[-386.83,34.43],[-387.03,33.72],[-387.86,32.76],[-390.44,31.73],[-390.81,31.14],[-390.13,29.13],[-390.64,28.37],[-390.44,27.74],[-391.34,25.55],[-392.2,22.85],[-391.99,21.83],[-391.41,21.3],[-391.4,20.37],[-392.16,19.89],[-392.53,18.79],[-392.11,16.38],[-391.24,18],[-391.49,15.74],[-390.9,15.58],[-389.47,16.06],[-390.26,15.41],[-390.69,15.53],[-391.56,15.04],[-392.06,16.15],[-392.92,14.83],[-392.9,13.05],[-393.26,12.53],[-393.9,10.63],[-393.59,8.65],[-393.12,7.67],[-393.07,6.58],[-393.72,4.58],[-393.5,3.56],[-392.17,1.85],[-391.4,.23],[-391.3,-1.58],[-390.92,-2.34],[-391.1,-3.04],[-390.57,-4.95],[-390.6,-6.01],[-389.33,-7.97],[-388.31,-9.21],[-386.53,-13.53],[-385.07,-16.67],[-384.77,-17.77],[-384.16,-19.1],[-383.14,-18.93],[-383.44,-19.39],[-384.43,-19.64],[-383.89,-20.93],[-383.9,-20.15],[-383.43,-21.02],[-383.69,-22.03],[-382.89,-22.21],[-383.45,-22.74],[-383.4,-24.4],[-383.2,-25.48],[-383.43,-26.68],[-382.96,-28.68],[-381.51,-27.2],[-379.34,-26.06],[-378.66,-26.09],[-378.72,-24.95],[-379.24,-24.72],[-380.48,-23.53],[-378.37,-25],[-378.86,-24.23],[-379.33,-22.49],[-379.88,-22.87],[-380.64,-22.23],[-379.65,-21.92],[-378.67,-22.62],[-378.16,-24.49],[-377.54,-25.14],[-377.92,-26.25],[-377.58,-26.32],[-377.96,-27.33],[-377.49,-27.36],[-377.25,-28.43],[-377.51,-28.53],[-377.52,-29.56],[-309.59,-17.28],[-309.52,-18.89],[-308.79,-18.59],[-308.7,-17.29],[-308.27,-16.17],[-306.85,-15.77],[-305.98,-15.18],[-305.15,-15.57],[-304.19,-15.53],[-302.94,-14.76],[-302.72,-14.08],[-302.11,-14.34],[-300.44,-13.15],[-298.72,-13.77],[-298.47,-13.37],[-296.81,-13.45],[-296.54,-13.01],[-294.71,-13.08],[-293.06,-14.18],[-292.48,-14.37],[-287.34,-11.34],[-283.15,-8.87],[-282.81,-7.76],[-282.19,-7.04],[-281.25,-7.51],[-280.52,-5.57],[-279.58,-5.79],[-279.15,-5.3],[-279.4,-4.51],[-276.46,-2.76],[-274.56,4.73],[-275.09,6.94],[-275.28,8.89],[-276.61,10.43],[-276.67,11.83],[-276.3,12.41],[-275.28,13],[-274.57,12.93],[-271.55,10.29],[-268.75,9.28],[-265.64,6.98],[-265.37,6.48],[-265.9,5.7],[-266.39,4.2],[-265.26,3.35],[-260.09,2.56],[-259.43,.58],[-258.76,-.61],[-258.11,-1.21],[-256.61,-3.58]]],[[[-246.12,11.53],[-244.48,10.86],[-245.55,11.82],[-247.76,13.32],[-249.69,14.07],[-250.12,13.85],[-249.81,13.13],[-249.05,12.41]]]],nld:[[[[64.98,64.86],[58.57,64.68],[56.91,64.41],[55.13,63.6],[53.36,60.07],[53.59,58.8],[56.56,55.44],[57.03,52.44],[59.29,47.35],[59.52,45.26],[58.57,43.8],[57.03,42.98],[52.29,41.43],[50.03,39.33],[49.09,37.41],[48.02,36.86],[46.48,37.5],[42.56,38.23],[39.36,37.22],[35.56,33.65],[34.26,28.06],[33.31,27.14],[30.46,30.45],[27.26,30.63],[26.43,30.17],[26.08,28.06],[24.3,26.04],[20.26,29.71],[18.72,29.62],[16.82,28.25],[15.88,26.87],[13.86,27.7],[11.96,29.35],[12.67,32.56],[11.61,33.11],[9.35,32.83],[6.74,31.55],[3.9,30.72],[-.49,28.52],[-6.54,30.36],[-10.81,28.15],[-14.25,27.97],[-16.51,26.23],[-18.76,23.38],[-17.1,21.45],[-15.56,20.8],[-9.15,20.43],[-4.41,21.63],[4.01,27.88],[6.15,27.79],[8.4,27.05],[7.22,25.31],[5.08,24.48],[2,22.83],[-.49,20.43],[5.32,19.7],[4.49,18.5],[3.78,16.38],[-2.39,9.08],[-1.32,7.04],[.22,2.78],[2.12,-.75],[3.66,-1.67],[6.27,-4.18],[11.72,-11.64],[15.28,-17.71],[17.89,-24.83],[21.69,-44.81],[22.87,-48.22],[24.65,-52.01],[27.02,-51.25],[28.57,-50.21],[34.26,-53.05],[44.1,-60.47],[46.95,-66.96],[49.8,-69.92],[61.07,-75.86],[67.23,-77.58],[76.84,-78.06],[83.84,-79.12],[92.14,-79.5],[95.34,-75.86],[97.12,-73.17],[100.09,-71.74],[104.71,-70.69],[104.36,-65.43],[104.48,-55.14],[104.12,-53.34],[101.99,-48.97],[99.85,-41.31],[99.26,-36.21],[98.66,-35.18],[89.89,-35.27],[88.7,-34.33],[88.94,-31.97],[87.99,-29.62],[88.35,-27.93],[89.89,-26.05],[92.62,-24.83],[97.12,-24.93],[99.38,-21.55],[98.78,-15.37],[97.48,-12.1],[93.45,-8.37],[89.89,-6.33],[89.06,-5.39],[88.82,-2.98],[91.67,0],[90.72,2.23],[89.65,3.71],[82.3,6.77],[79.21,6.49],[76.96,8.34],[75.06,6.86],[70.67,5.28],[69.13,5.84],[68.18,6.77],[65.45,7.79],[63.56,9.45],[63.56,11.58],[67,17.12],[68.18,18.22],[68.18,20.34],[71.62,26.13],[71.62,30.26],[70.67,33.2],[67.71,40.06],[67.94,42.43],[69.72,43.25],[69.49,44.16],[63.91,48.9],[63.2,49.72],[60.95,49.44],[60.83,51.54],[61.78,52.72],[63.79,53.26],[65.45,54.44],[66.88,56.8]]],[[[6.74,31.55],[6.27,33.56],[5.08,35.76],[.69,38.87],[-3.93,40.97],[-6.19,40.7],[-7.85,39.6],[-8.68,38.5],[-11.17,37.41],[-14.49,36.86],[-18.05,39.14],[-19.35,38.96],[-21.13,36.58],[-22.08,32.01],[-19.59,31.18],[-14.13,30.81],[-9.98,32.46],[-4.53,33.2],[-.26,31],[3.07,32.92]]],[[[76.25,-83.35],[71.62,-81.42],[70.79,-82.39],[74.82,-83.54]]],[[[62.96,-80.46],[56.44,-79.6],[54.19,-80.27],[53.83,-80.85],[55.61,-81.23],[61.18,-81.33]]],[[[35.92,-72.12],[29.75,-68.1],[29.28,-68.68],[33.19,-72.22]]],[[[43.04,-76.43],[39.95,-75.95],[38.53,-76.72],[46,-78.93],[50.63,-79.6],[51.46,-79.31]]],[[[28.57,-59.04],[25.25,-55.14],[23.23,-56.28],[22.75,-57.14],[23.7,-60.19],[28.57,-65.24]]],[[[-2.39,12.87],[.93,15.73],[1.76,17.67],[-2.27,18.77],[-6.66,15.27],[-9.51,16.1],[-10.57,14.44],[-10.57,13.33],[-7.61,12.5]]],[[[89.41,-87.29],[86.45,-87.1],[87.28,-88.55],[90.12,-89.7],[91.67,-89.7]]]],nei:[[[[6.74,31.55],[12.67,32.56],[11.96,29.35],[15.88,26.87],[20.26,29.71],[24.3,26.04],[27.26,30.63],[30.46,30.45],[33.31,27.14],[35.56,33.65],[39.36,37.22],[42.56,38.23],[48.02,36.86],[52.29,41.43],[57.03,42.98],[59.52,45.26],[56.56,55.44],[53.36,60.07],[55.13,63.6],[64.98,64.86],[73.04,72.89],[70.79,75.51],[71.98,77.93],[76.48,80.36],[77.2,87.36],[71.03,91.74],[69.13,97.46],[64.5,95.05],[60.83,99.42],[56.8,107.78],[56.2,113.46],[61.3,121.78],[58.34,127.25],[48.97,128.57],[41.49,120.1],[32.48,114.97],[27.97,114.53],[27.02,108.05],[25.36,105.74],[27.74,96.66],[26.31,95.76],[22.64,98.71],[20.98,103.52],[17.3,105.65],[11.49,106.45],[3.9,104.5],[5.67,98.8],[3.78,96.3],[5.08,91.03],[.81,87.09],[-8.91,86.01],[-11.64,86.91],[-12.95,80.09],[-24.57,76.23],[-25.88,69.47],[-30.03,63.41],[-38.92,66.94],[-44.5,61.7],[-47.46,56.44],[-46.75,54.17],[-49.24,46.8],[-34.89,37.95],[-26.23,33.38],[-22.08,32.01],[-21.13,36.58],[-18.05,39.14],[-14.49,36.86],[-3.93,40.97],[5.08,35.76]]],[[[181.33,227.46],[170.07,220.25],[160.1,221.01],[157.26,218.04],[155.12,218.8],[151.45,215.57],[147.89,215.57],[144.45,219.4],[149.55,222.54],[144.8,224.24],[137.69,223.39],[134.25,224.92],[121.2,225.17],[118.47,224.07],[115.63,220.16],[115.98,215.23],[117.76,208.76],[117.4,200.98],[118.47,196.35],[121.44,190.26],[125.83,172.58],[135.79,160.08],[135.55,155.73],[131.16,153.81],[118.35,151.28],[113.02,146.74],[104.71,148.66],[98.9,148.23],[98.19,145.34],[94.63,143.94],[89.41,146.3],[84.19,138.24],[82.89,134.47],[80.28,132.09],[76.6,131.57],[78.62,121.78],[81.23,118.6],[81.35,113.99],[75.89,111.96],[69.84,104.94],[69.13,97.46],[71.03,91.74],[77.2,87.36],[76.48,80.36],[71.98,77.93],[70.79,75.51],[73.04,72.89],[64.98,64.86],[66.88,56.8],[61.78,52.72],[60.95,49.44],[63.2,49.72],[69.49,44.16],[67.71,40.06],[71.62,30.26],[71.62,26.13],[63.56,11.58],[63.56,9.45],[70.67,5.28],[76.96,8.34],[89.65,3.71],[91.67,0],[88.82,-2.98],[89.06,-5.39],[97.48,-12.1],[99.38,-21.55],[97.12,-24.93],[89.89,-26.05],[87.99,-29.62],[89.89,-35.27],[98.66,-35.18],[101.99,-48.97],[104.48,-55.14],[104.71,-70.69],[99.97,-75.86],[101.75,-85.85],[104.95,-91.34],[107.56,-92.79],[118.95,-93.66],[131.4,-93.27],[136.62,-85.18],[134.72,-80.94],[139.23,-79.69],[142.08,-88.64],[147.41,-83.54],[147.41,-76.91],[148.84,-85.85],[147.77,-92.21],[148.48,-98.3],[151.56,-103.63],[160.7,-101.4],[170.9,-102.57],[174.69,-100.14],[183.35,-88.26],[184.89,-88.26],[174.34,-102.66],[171.25,-104.51],[163.31,-106.45],[160.93,-110.63],[161.05,-125.27],[156.78,-128.21],[152.39,-127.13],[152.51,-133.02],[162.48,-136.95],[162.71,-140.99],[160.1,-144.15],[153.58,-155.43],[153.22,-161.79],[160.93,-161.39],[175.29,-156.22],[184.42,-159],[188.45,-157.32],[193.43,-154.74],[197.7,-148.69],[197.94,-143.36],[192.72,-137.25],[201.74,-138.13],[203.99,-133.61],[208.85,-135.28],[221.07,-128.41],[230.44,-131.94],[232.1,-126.35],[230.2,-120.77],[223.68,-114.82],[227.24,-110.34],[233.4,-111.11],[243.13,-107.52],[245.15,-108.59],[253.09,-116.96],[256.18,-118.72],[266.61,-120.09],[281.92,-136.95],[296.86,-133.71],[300.77,-126.45],[310.62,-118.52],[319.75,-119.21],[322.95,-111.7],[324.38,-102.37],[329.6,-97.63],[337.31,-95.5],[338.61,-85.85],[342.52,-70.78],[340.98,-60.95],[338.49,-56.66],[333.39,-51.53],[333.04,-48.5],[337.19,-43.29],[345.73,-35.83],[349.17,-29.53],[347.03,-20.43],[352.01,-12.2],[352.01,-6.98],[353.56,-5.49],[351.06,3.99],[348.57,7.88],[353.2,18.77],[352.73,24.3],[358.66,27.51],[362.33,38.59],[360.55,46.9],[355.45,59.25],[352.61,61.51],[349.05,59.43],[349.4,56.35],[345.49,51.35],[339.32,49.9],[337.19,51.72],[340.98,57.17],[335.41,59.07],[325.44,64.32],[313.23,67.84],[311.45,71.81],[308.25,71.54],[303.74,73.88],[301.84,77.39],[296.39,78.38],[294.01,82.7],[288.08,81.44],[280.97,83.41],[277.88,85.66],[272.07,94.33],[267.33,87.63],[265.9,89.86],[269.82,98.62],[272.07,101.47],[278,105.92],[279.78,109.03],[275.75,117.01],[279.42,122.05],[283.69,131.13],[289.74,137.8],[293.06,137.72],[300.54,146.39],[307.06,151.37],[310.38,156.6],[313.94,156.43],[318.45,160.61],[322.72,166.08],[321.77,175],[318.09,178.2],[311.92,175.26],[310.97,176.12],[309.31,184.67],[306.47,187.77],[298.52,190.52],[289.74,196.18],[287.96,200.38],[294.37,209.52],[294.37,213.53],[292.47,217.78],[296.98,218.89],[297.69,221.01],[296.39,229.66],[291.88,228.3],[288.68,225.51],[288.32,221.78],[285.47,220.33],[278.83,221.95],[274.92,219.4],[269.82,217.95],[268.99,222.79],[253.57,224.58],[242.89,229.24],[239.81,232.28],[229.37,233.55],[225.81,227.63],[218.7,226.27],[211.22,226.61],[210.28,232.62],[207.31,237.69],[203.04,239.37],[203.63,235.24],[199.24,233.8],[198.18,229.91],[188.81,224.92],[185.49,227.37]]],[[[319.28,-132.14],[319.16,-126.45],[315.48,-129.58],[311.69,-129.58],[309.55,-124.59],[307.89,-124.39],[302.08,-128.9],[301.01,-132.92],[301.72,-141.29],[303.74,-146.62],[306.94,-149.98],[309.79,-150.08],[312.04,-145.33],[316.79,-143.16],[317.97,-140.79],[315.01,-136.76]]],[[[335.76,-107.81],[335.88,-103.34],[326.39,-103.83],[326.28,-110.43],[323.07,-113.94],[323.07,-117.74]]],[[[239.33,-134.1],[234.23,-134],[230.32,-136.85],[232.81,-140.7],[237.67,-138.82]]],[[[141.25,-155.13],[140.89,-162.09],[144.45,-170.66],[143.62,-161.59],[151.92,-161.09],[150.97,-159.6],[142.55,-158.61]]],[[[150.5,-150.87],[146.11,-149.68],[144.92,-152.36],[147.89,-153.64]]]]},places:{nld:{rotterdam:[10.87,2.67],maasvlakte:[1.98,2.14],amsterdam:[28.99,-20.95],westland:[7.25,-1.07],denhaag:[10.21,-5.89],bollen:[17.46,-16.1],alkmaar:[25.04,-34.48],flevo:[50.41,-27.98],friesland:[57,-60.67],groningen:[85,-66.17],twente:[88.3,-17.18],utrecht:[36.24,-5.36],eindhoven:[47.11,28.18],kinderdijk:[21.09,6.41],zeeland:[-5.6,25.54],veluwe:[60.29,-11.8]}},boxNA:[-480,-190,-160,230],boxNL:[-48,-97,122,73]};var Sn=1.1;function Ip(i,e){let t=i.map(s=>{let r=new Yn(s[0].map(([a,o])=>new ce(a,-o)));return r.holes=s.slice(1).map(a=>new bi(a.map(([o,l])=>new ce(o,-l)))),r}),n=new ii(t,{depth:e+.8,bevelEnabled:!0,bevelThickness:.3,bevelSize:.28,bevelOffset:-.28,bevelSegments:1});return n.rotateX(-Math.PI/2),n.translate(0,-1.1,0),n}var Ac=[],Jt=ko(5);function Pp(i,e,t,n){i.cyl(.13,.07,e,le.white,0,0,0,10).box(.5,.22,.22,le.white,0,e-.08,0,n);let s=new P(Math.cos(n)*-.32,e+.03,Math.sin(n)*.32).applyMatrix4(i.m),r=new P().setFromMatrixScale(i.m).x;Ac.push([s.x,s.y,s.z,n+Math.PI,t*r,1+Jt()*.5])}function yr(i,e,t){for(let n of[-1,1])for(let s of[-.6,.6])i.box(.16,2.6,.16,le.slate,e+n*.8,0,t+s);i.box(1.8,.2,1.4,le.slate,e,2.5,t).box(5.6,.2,.22,le.slate,e-.7,3.3,t-.25).box(5.6,.2,.22,le.slate,e-.7,3.3,t+.25).box(.14,1.7,.14,le.slate,e+.4,2.6,t),i.beam(e+.4,4.3,t,e-3.3,3.4,t,.06,le.ink).beam(e+.4,4.3,t,e+2,3.4,t,.06,le.ink).box(.5,.4,.5,le.white,e-1.5,2.95,t).box(.03,1.1,.03,le.ink,e-2.4,2.2,t).box(.42,.3,.9,le.red,e-2.4,1.9,t)}function nu(i,e,t,n,s){let r=[le.deep,le.slate,le.mist,le.cream,le.white,le.red];for(let a=0;a<n;a++)for(let o=0;o<s;o++)for(let l=0;l<1+Jt()*3;l++)i.box(.95,.36,.4,r[Math.floor(Jt()*6)],e+a*1.02-1,l*.37,t+o*.46)}function Vo(i,e,t,n,s,r=.1){for(let a=0;a<e;a++){let o=Jt()*7,l=Math.sqrt(Jt())*t,c=n*(.25+.75*Jt())*(1-l/t*.65),h=.5+Jt()*.55,d=Math.cos(o)*l,u=Math.sin(o)*l,f=s[Math.floor(Jt()*s.length)];i.box(h,c,h*(.8+Jt()*.4),f,d,0,u),Jt()<.4&&i.box(h*.6,c*.18,h*.6,f,d,c,u)}}function Lp(i,e,t,n,s,r,a,o=Sn){let c=[],h=(p,g,b)=>Array.from({length:7},(A,S)=>{let E=(S+Jt()*.5)/7*6.283,T=p*(1-b+Jt()*2*b);return[Math.cos(E)*T,g*(1-b*.4+Jt()*b*.8),Math.sin(E)*T]}),d=h(s,0,.12),u=h(s*.42,n*.58,.16),f=[s*(Jt()-.5)*.15,n,s*(Jt()-.5)*.15],m=[],x=[];for(let p=0;p<7;p++){let g=(p+1)%7;m.push(...d[p],...u[p],...d[g],...d[g],...u[p],...u[g]),(a?x:m).push(...u[p],...f,...u[g])}for(let[p,g]of[[m,r],[x,a]])if(p.length){let b=new pt;b.setAttribute("position",new $e(p,3)),b.computeVertexNormals(),i.add(b,g,e,o,t)}}function iu(i,e){let t=new Vt,n=Ss.land,s=Ss.places,r=(S,E,T,_,M)=>t.add(new Xt().add(Ip(S,E),T).mesh(ln({land:{tex:M.tex,box:M.box,sand:"#dcd9d1",vary:_,snow:0}})));r(n.nld,Sn,"#b9c0b8","#c9cdc4",i.nl),r(n.nei,.7,"#c3c8c2","#ced1ca",i.nl),r(n.can,Sn,"#b9c0c0","#c8cccb",i.na),r(n.usa,Sn,"#c0c3bd","#cccdc6",i.na);let a=new Xt,o=new Xt,l=[le.white,le.cream,le.glass,le.steel,le.mist];a.at(s.nld.maasvlakte[0]+2,Sn,s.nld.maasvlakte[1]+1,0,.8,()=>{yr(a,0,0),yr(a,0,2.4),yr(a,0,-2.4),nu(a,3,-2,5,9)});let[c,h]=s.nld.rotterdam;a.at(c+1.2,Sn,h+1.6,-.25,1.15,()=>{a.box(8,.18,.7,le.white,0,.7,0).beam(-1.3,0,0,-.6,3,0,.34,le.white).beam(-.6,3,0,-1.5,5.2,0,.3,le.white);for(let S=0;S<7;S++)a.beam(-1.45,5-S*.13,0,.6+S*.52,.8,0,.035,le.white);a.beam(-1.5,5.1,0,-3.6,.8,0,.06,le.white)}),o.at(c+2.4,Sn,h-2.4,0,1,()=>Vo(o,15,2.6,4.6,l)),o.at(c+6.5,Sn,h+.6,0,1,()=>Vo(o,9,1.8,3.6,l)),o.at(s.nld.denhaag[0]+2,Sn,s.nld.denhaag[1]-2,0,1,()=>Vo(o,10,1.8,3.4,l));for(let S=0;S<9;S++){let E=-11+S%3*5.4+Math.floor(S/3)*1.6,T=-17-Math.floor(S/3)*7;a.at(E,.1,T,0,1.25,()=>{a.cyl(.3,.3,.9,le.steel,0,-.5,0,10),Pp(a,5.4,2.5,-.35)})}o.at(-252.6,Sn,12.4,0,1,()=>{Vo(o,e?40:64,4.2,9,l),o.box(1.1,8,1.1,le.cream,.4,0,.6).box(.75,1.6,.75,le.cream,.4,8,.6).box(.14,1.8,.14,le.steel,.4,9.6,.6)}),a.at(-226.6,Sn,-9.8,Math.PI,1.05,()=>{yr(a,0,0),yr(a,0,2.6),nu(a,2.6,-.6,4,5)}),t.add(a.mesh(ln()),o.mesh(ln({city:!0})));let d=new Xt;for(let S=0;S<3;S++){let E=new Yn([[-.03,0],[.05,0],[.075,.2],[.015,1],[-.015,1]].map(_=>new ce(..._))),T=new ii(E,{depth:.03,bevelEnabled:!1});T.rotateY(Math.PI/2),d.add(T,le.white,0,0,0,S*2.0944)}d.add(new Zn(.075,10,8),le.steel);let u=new Mi(d.geo(),ln({side:Rt}),Ac.length);u.castShadow=!0,u.frustumCulled=!1,t.add(u);let f=new Dt,m=new Dt,x=new P(1,0,0),p=new P(0,1,0),g=new P,b=new P,A=new rt;return{group:t,tick(S){Ac.forEach((E,T)=>u.setMatrixAt(T,A.compose(g.set(E[0],E[1],E[2]),f.setFromAxisAngle(p,E[3]).multiply(m.setFromAxisAngle(x,S*E[5]+T*1.7)),b.setScalar(E[4])))),u.instanceMatrix.needsUpdate=!0}}}var su=[[-128,9,8],[-136,15,2],[-126,11.5,-13],[-125,2.5,11],[-150,21,-16]].map(i=>new P(...i));function ru(){let i=new Vt,e=new Xt;for(let[a,o,l,c]of[[0,0,2.6,4.4],[3,1.4,1.5,2.6],[-3,.8,1.8,2.8],[.8,3,1.1,2.4]])Lp(e,a,o,l,c,"#4a5668",null,-.4);e.cyl(1.05,.85,2,le.white,0,1.4,0,18).cyl(.86,.76,1.7,le.ink,0,3.4,0,18).cyl(.77,.67,1.7,le.white,0,5.1,0,18).cyl(.67,.58,1.6,le.ink,0,6.8,0,18).cyl(.95,.95,.14,le.ink,0,8.4,0,18).cyl(.9,.9,.06,le.ink,0,8.9,0,18).cyl(.36,.36,.95,"#ffe9a8",0,8.5,0,12).cone(.75,.75,le.ink,0,9.4,0,14).box(1.6,1.1,1.3,le.white,1.8,1.4,.6).box(1.7,.12,1.4,le.ink,1.8,2.5,.6),i.add(e.mesh(ln())),i.add(new ut(new Xt().cyl(.4,.4,.8,"#fff",0,8.55,0).geo(),xr("#ffe9a0",1)));let t={value:0},n=new Si(9,90,40,1,!0);n.translate(0,-45,0),n.rotateZ(Math.PI/2);let s=new Tt({uniforms:{...Ut,uB:t},transparent:!0,depthWrite:!1,blending:ar,side:Rt,vertexShader:"varying float vL;varying vec3 vN,vV;void main(){vL=abs(position.x)/90.;vec4 w=modelMatrix*vec4(position,1.);vN=mat3(modelMatrix)*normal;vV=w.xyz-cameraPosition;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying float vL;varying vec3 vN,vV;uniform float uB;${Di}void main(){float g=grain();float a=pow(abs(dot(normalize(vN),normalize(vV))),1.4);float b=pow(1.-vL,1.6)*a*uB;gl_FragColor=vec4(vec3(1.,.8,.42)*max(0.,b*(1.+g*.6)),1.);}`}),r=new Vt;for(let a of[Math.PI]){let o=new ut(n,s);o.rotation.y=a,r.add(o)}return r.position.y=8.95,r.rotation.z=-.05,i.add(r),i.userData={beams:r,uB:t},i}var Ec={can:[[[[-132.66,54.13],[-132.34,54.11],[-132.19,53.68],[-132.13,54.03],[-131.67,54.14],[-132.01,53.26],[-132.52,53.19],[-132.43,53.35],[-132.85,53.51],[-133.05,53.78],[-133.05,54.16]]],[[[-127.2,50.64],[-125.48,50.32],[-124.64,49.43],[-123.99,49.22],[-123.5,48.58],[-123.29,48.46],[-123.59,48.33],[-124.69,48.6],[-125.12,48.76],[-124.85,49.03],[-125.46,48.94],[-125.83,49.09],[-125.64,49.19],[-126.24,49.44],[-126.55,49.42],[-126.35,49.66],[-126.9,49.94],[-127.12,49.88],[-127.25,50.14],[-127.86,50.13],[-127.91,50.45],[-127.49,50.41],[-127.46,50.58],[-128.06,50.5],[-128.35,50.74],[-127.92,50.86]]],[[[-130.02,55.89],[-130.1,56.11],[-130.41,56.12],[-130.74,56.34],[-131.58,56.6],[-131.82,56.59],[-132.03,57.03],[-133.82,58.71],[-134.3,58.9],[-134.44,59.09],[-134.95,59.29],[-135.05,59.58],[-135.47,59.79],[-136.32,59.6],[-136.58,59.15],[-137.44,58.9],[-137.59,59.23],[-139.19,60.08],[-139.08,60.34],[-139.68,60.33],[-139.97,60.18],[-140.45,60.3],[-141,60.3],[-141,69.65],[-139.98,69.62],[-139.18,69.52],[-138.13,69.15],[-136.72,68.89],[-136.12,68.88],[-135.36,68.7],[-135.88,68.92],[-135.69,69.31],[-135.29,69.31],[-135.14,69.47],[-134.46,69.48],[-134.41,69.68],[-133.88,69.51],[-134.18,69.25],[-133.16,69.43],[-132.84,69.65],[-132.45,69.65],[-131.44,69.92],[-131.14,69.91],[-130.5,70.14],[-129.65,70],[-130.96,69.63],[-131.86,69.55],[-132.33,69.31],[-132.69,69.26],[-133.38,68.89],[-132.71,68.81],[-132.72,69.08],[-131.92,69.29],[-131.79,69.43],[-131.01,69.43],[-130.97,69.21],[-130.35,69.66],[-129.11,69.88],[-128.97,69.71],[-128.28,70.11],[-127.68,70.26],[-128.17,70.42],[-127.99,70.57],[-127.14,70.24],[-126.61,69.73],[-126.06,69.47],[-125.39,69.35],[-125.2,69.83],[-124.44,70.11],[-124.41,69.77],[-124.12,69.69],[-124.48,69.43],[-123.61,69.38],[-123.21,69.54],[-123.03,69.81],[-122.07,69.82],[-120.96,69.66],[-120.29,69.42],[-118.87,69.26],[-118.09,69.04],[-116.06,68.84],[-116.25,68.96],[-115.63,68.97],[-114.62,68.75],[-113.96,68.4],[-114.1,68.27],[-114.76,68.27],[-115.43,67.9],[-115.13,67.82],[-113.68,67.7],[-112.43,67.68],[-110.99,67.79],[-110.1,67.99],[-109.63,67.73],[-109.08,67.71],[-108.82,67.44],[-108.59,67.59],[-107.91,67.16],[-108.5,67.09],[-107.28,66.43],[-107.71,66.74],[-107.62,67],[-107.16,66.88],[-107.97,67.73],[-107.8,68.04],[-106.43,68.2],[-106.4,68.32],[-105.78,68.53],[-105.93,68.64],[-106.46,68.52],[-106.61,68.36],[-107.62,68.33],[-107.73,68.17],[-108.26,68.15],[-108.72,68.3],[-108.31,68.61],[-107.44,68.69],[-106.16,68.92],[-105.68,68.83],[-105.43,68.46],[-104.19,68.03],[-103.47,68.11],[-102.69,67.81],[-101.56,67.69],[-100.46,67.84],[-99.03,67.72],[-98.42,67.83],[-98.63,68.07],[-97.93,67.71],[-97.45,67.62],[-97.21,67.86],[-97.74,67.98],[-98.11,67.9],[-98.65,68.36],[-97.79,68.39],[-97.93,68.52],[-97.27,68.45],[-96.98,68.26],[-96.43,68.31],[-96.72,68.06],[-95.97,68.25],[-96.37,67.51],[-96.17,67.29],[-95.72,67.32],[-95.42,67.01],[-96.36,66.99],[-95.89,66.74],[-95.97,66.95],[-95.35,66.98],[-95.26,67.26],[-95.65,67.74],[-95.46,68.02],[-94.86,68.04],[-93.64,68.63],[-93.88,69],[-94.06,68.78],[-94.48,68.74],[-94.56,68.91],[-94.08,69.14],[-94.25,69.31],[-93.62,69.42],[-93.65,69.52],[-94.27,69.45],[-94.63,69.65],[-94.82,69.58],[-96.05,69.83],[-96.49,70.12],[-96.54,70.33],[-96.23,70.54],[-95.88,70.55],[-96.55,70.81],[-96.41,71.27],[-95.99,71.41],[-95.56,71.34],[-95.41,71.49],[-95.84,71.6],[-95.2,71.9],[-94.56,71.98],[-94.31,71.77],[-93.81,71.77],[-93.76,71.64],[-92.95,71.26],[-92.98,70.85],[-92.39,70.65],[-91.98,70.29],[-92.51,70.1],[-91.98,70.04],[-92.89,69.67],[-92.49,69.68],[-91.91,69.53],[-91.39,69.65],[-91.29,69.54],[-90.55,69.5],[-90.82,69.29],[-91.24,69.29],[-90.74,69.11],[-90.47,68.86],[-90.58,68.48],[-90.2,68.26],[-89.88,68.52],[-89.67,69.02],[-89.06,69.27],[-88.04,68.81],[-87.85,68.27],[-88.35,68.29],[-88.2,67.77],[-87.27,67.18],[-86.54,67.52],[-86.37,67.82],[-85.95,68.07],[-85.52,68.77],[-85.11,68.84],[-84.86,69.07],[-85.39,69.23],[-85.42,69.85],[-84.24,69.83],[-83.67,69.7],[-82.37,69.64],[-82.76,69.49],[-82.15,69.25],[-81.33,69.12],[-81.96,68.88],[-81.38,68.85],[-81.28,68.66],[-81.91,68.46],[-82.55,68.45],[-82.22,68.15],[-82.01,68.17],[-81.98,67.86],[-81.27,67.46],[-81.44,67.09],[-81.87,66.99],[-82.64,66.59],[-83.52,66.37],[-83.92,66.68],[-84.54,66.97],[-84.86,66.94],[-84.18,66.65],[-83.83,66.29],[-84.48,66.18],[-85.19,66.37],[-85.6,66.57],[-86.63,66.53],[-86.59,66.32],[-86,66.19],[-86.04,66.02],[-87.29,65.35],[-87.97,65.35],[-89.75,65.94],[-89.85,65.87],[-91.01,65.97],[-89.79,65.74],[-88.97,65.35],[-87.39,65.26],[-87.03,65.2],[-87.28,64.83],[-88.11,64.18],[-88.82,63.99],[-89.62,64.03],[-89.81,64.18],[-90.17,63.98],[-90.01,63.8],[-90.24,63.64],[-90.81,63.58],[-91.54,63.73],[-92.34,63.79],[-93.43,64.03],[-93.38,63.95],[-92.2,63.71],[-91.84,63.7],[-90.75,63.35],[-90.87,62.95],[-91.45,62.8],[-92.36,62.82],[-91.96,62.64],[-92.55,62.55],[-92.77,62.38],[-92.53,62.17],[-93.58,61.94],[-93.31,61.77],[-94.09,61.3],[-94.15,61.02],[-94.65,60.42],[-94.79,59.95],[-94.72,58.9],[-94.29,58.72],[-94.33,58.3],[-94.06,58.76],[-93.28,58.76],[-92.44,57.27],[-92.72,56.93],[-91.11,57.24],[-90.59,57.22],[-89.79,56.98],[-88.95,56.85],[-88.08,56.47],[-87.56,56.06],[-85.83,55.66],[-85.06,55.29],[-83.91,55.31],[-82.58,55.15],[-82.22,54.81],[-82.42,54.36],[-82.14,53.82],[-82.26,52.96],[-81.57,52.37],[-81.55,52.24],[-80.66,51.76],[-80.48,51.31],[-79.71,51.12],[-79.69,51.35],[-79.34,51.63],[-78.9,51.2],[-78.73,51.5],[-78.98,51.73],[-78.49,52.25],[-78.72,52.63],[-79.11,53.72],[-79,54],[-79.24,54.1],[-79.67,54.7],[-78.91,54.88],[-77.89,55.24],[-77.16,55.66],[-76.65,56.11],[-76.52,56.89],[-76.65,57.38],[-77.16,58.02],[-78.51,58.68],[-78.43,58.9],[-77.76,59.38],[-77.73,59.68],[-77.33,59.8],[-77.31,60.04],[-77.79,60.64],[-77.6,60.82],[-78.18,60.82],[-77.73,61.21],[-77.51,61.56],[-77.95,61.76],[-78.14,62.11],[-78.07,62.36],[-77.37,62.57],[-75.82,62.32],[-75.34,62.31],[-74.63,62.11],[-74.64,62.21],[-73.76,62.47],[-72.63,62.05],[-72.02,61.61],[-71.64,61.62],[-71.85,61.44],[-71.42,61.16],[-70.28,61.07],[-70.09,60.88],[-69.47,61.01],[-69.43,60.81],[-69.76,60.44],[-69.67,60.08],[-70.62,59.98],[-69.81,59.94],[-69.58,59.68],[-69.68,59.34],[-69.4,59.34],[-69.53,58.87],[-69.75,58.94],[-70.16,58.76],[-69.79,58.69],[-69.27,58.88],[-68.7,58.9],[-68.41,58.78],[-68.23,58.4],[-67.75,58.4],[-67.68,57.99],[-67.57,58.21],[-66.61,58.55],[-66.3,58.79],[-65.92,58.57],[-66.04,58.82],[-65.61,59.11],[-65.41,59.8],[-64.93,60.25],[-64.71,60.34],[-64.28,60.06],[-63.75,59.51],[-63.97,59.41],[-63.54,59.33],[-63.51,59.12],[-62.87,58.67],[-63.39,58.45],[-62.61,58.5],[-62.98,58.09],[-62.49,58.15],[-61.9,57.86],[-61.97,57.61],[-62.46,57.46],[-61.85,57.38],[-61.98,57.25],[-61.33,57.01],[-61.37,56.68],[-62.06,56.7],[-61.74,56.53],[-62.01,56.45],[-61.43,56.36],[-61.45,56],[-61,55.86],[-60.83,55.96],[-60.34,55.79],[-60.19,55.48],[-60.62,55.06],[-59.76,55.31],[-59,55.15],[-58.78,54.84],[-58.4,54.77],[-57.96,54.88],[-57.4,54.57],[-57.7,54.39],[-58.15,54.35],[-58.63,54.05],[-59.5,53.83],[-59.82,53.83],[-60.14,53.6],[-60.33,53.27],[-59.32,53.64],[-58.65,53.98],[-58.09,54.09],[-58.19,54.23],[-57.42,54.16],[-57.16,53.76],[-57.49,53.63],[-57.33,53.47],[-56.84,53.74],[-56.46,53.76],[-56.11,53.59],[-55.8,53.21],[-55.8,52.64],[-56.32,52.54],[-55.84,52.51],[-55.69,52.14],[-56.98,51.46],[-57.77,51.43],[-58.44,51.31],[-59.61,50.49],[-60.08,50.25],[-61.29,50.2],[-61.72,50.1],[-61.92,50.23],[-62.71,50.3],[-63.24,50.24],[-63.73,50.3],[-64.87,50.28],[-65.27,50.32],[-66.49,50.21],[-66.94,49.99],[-67.37,49.35],[-68.06,49.26],[-68.93,48.83],[-69.67,48.2],[-70.5,48.35],[-69.77,48.1],[-69.91,47.83],[-70.71,47.14],[-71.27,46.8],[-71.88,46.69],[-72.98,46.21],[-73.47,45.74],[-74.04,45.5],[-73.98,45.35],[-74.71,45],[-75.18,44.9],[-76.46,44.06],[-76.82,43.63],[-78.72,43.62],[-79.17,43.47],[-78.91,42.91],[-79.04,42.8],[-80.25,42.37],[-81.28,42.21],[-82.44,41.68],[-82.69,41.68],[-83.14,41.98],[-83.07,42.3],[-82.55,42.62],[-82.14,43.57],[-82.55,45.35],[-83.59,45.82],[-83.62,46.12],[-83.98,46.08],[-84.19,46.55],[-84.56,46.46],[-84.88,46.9],[-86.43,47.54],[-88.38,48.3],[-89.27,48.02],[-89.99,48.02],[-90.09,48.12],[-90.74,48.11],[-90.84,48.2],[-91.52,48.06],[-93,48.61],[-93.71,48.53],[-94.62,48.74],[-94.86,49.3],[-95.15,49.37],[-95.16,48.99],[-122.79,48.99],[-123.06,48.98],[-123.34,49.46],[-123.89,49.49],[-123.76,49.66],[-123.98,49.88],[-124.28,49.77],[-124.78,50.02],[-125.06,50.51],[-125.96,50.49],[-126.45,50.55],[-126.52,51.06],[-127.06,50.87],[-127.71,51.15],[-127.64,51.48],[-127.85,51.67],[-127.8,52.19],[-127.16,52.39],[-127.19,52.54],[-127.79,52.29],[-128.1,51.79],[-128.36,52.16],[-128.11,52.91],[-128.36,52.83],[-128.65,53.24],[-129.08,53.37],[-129.11,53.64],[-128.54,53.42],[-128.7,53.92],[-129.21,53.64],[-129.56,53.25],[-129.91,53.55],[-130.33,53.72],[-130.04,54.13],[-130.43,54.42],[-129.89,55.16],[-129.56,55.46],[-129.79,55.56],[-129.98,55.36]]],[[[-109.82,78.65],[-109.36,78.49],[-109.39,78.34],[-110.75,78.31],[-111.17,78.39],[-111.43,78.29],[-112.13,78.37],[-113.17,78.28],[-113.15,78.41],[-110.41,78.76]]],[[[-110.46,78.1],[-109.66,78.08],[-109.77,77.96],[-110.86,77.83],[-110.12,77.72],[-110.2,77.53],[-111.95,77.34],[-113.17,77.53],[-113.22,77.9],[-111.21,78.09]]],[[[-115.55,77.36],[-116.29,77.1],[-115.86,76.97],[-116.23,76.87],[-115.94,76.74],[-116.22,76.61],[-117,76.53],[-117.15,76.3],[-117.49,76.27],[-118.02,76.45],[-117.78,76.78],[-118.3,76.74],[-118.79,76.51],[-118.64,76.33],[-119.17,76.13],[-119.52,76.34],[-119.91,75.86],[-120.41,75.83],[-120.77,76.17],[-121.02,76.02],[-121.91,76.03],[-122.4,75.94],[-122.62,76.17],[-122.37,76.4],[-121.61,76.44],[-121,76.69],[-119.09,77.3],[-118,77.38],[-117.28,77.31],[-116.7,77.38],[-116.83,77.53],[-116.21,77.52]]],[[[-108.29,76.06],[-107.85,76.06],[-108.02,75.8],[-107.42,75.91],[-107.08,75.86],[-106.4,76.06],[-105.61,75.93],[-105.48,75.75],[-105.86,75.19],[-106.09,75.09],[-107.15,74.93],[-107.82,75],[-108.36,74.94],[-108.83,75.07],[-109.5,74.88],[-110.54,74.78],[-111.73,74.5],[-113.02,74.4],[-113.67,74.45],[-114.38,74.67],[-114.13,74.77],[-112.84,74.98],[-111.78,75.01],[-111.03,75.23],[-112.25,75.13],[-112.6,75.21],[-112.95,75.11],[-113.71,75.07],[-113.89,75.21],[-113.47,75.42],[-114.01,75.43],[-114.17,75.24],[-114.48,75.29],[-114.45,75.09],[-115.08,74.99],[-115.28,75.1],[-115.73,74.97],[-116.48,75.17],[-117.5,75.2],[-117.15,75.47],[-116.08,75.49],[-115.12,75.71],[-116.03,75.61],[-117.02,75.6],[-116.97,75.75],[-114.99,75.9],[-116.34,75.88],[-116.61,76.07],[-116.21,76.19],[-114.94,76.17],[-115.8,76.25],[-115.58,76.44],[-115,76.5],[-114.19,76.45],[-113.82,76.21],[-113.17,76.26],[-112.7,76.2],[-111.87,75.94],[-112.06,75.83],[-111.51,75.81],[-111.05,75.55],[-109.09,75.51],[-108.95,75.7],[-109.8,75.86],[-109.45,76.02],[-109.71,76.21],[-110.29,76.33],[-109.34,76.76],[-108.83,76.82],[-108.47,76.74],[-108.51,76.44],[-108.12,76.23]]],[[[-114.52,72.59],[-113.5,72.69],[-113.21,72.98],[-112.05,72.89],[-111.27,72.71],[-111.89,72.36],[-111.26,72.46],[-111.14,72.37],[-110.21,72.66],[-110.66,73.01],[-110.01,72.98],[-109.12,72.73],[-108.7,72.5],[-108.21,71.75],[-107.92,71.64],[-107.3,71.9],[-107.7,72.15],[-108.24,73.11],[-108.03,73.35],[-107.11,73.19],[-106.95,73.28],[-105.81,73.01],[-105.41,72.79],[-105.23,72.41],[-104.77,71.87],[-104.38,71.58],[-104.56,71.13],[-103.95,70.76],[-103.1,70.51],[-103.05,70.65],[-101.56,70.14],[-100.97,70.03],[-100.94,69.72],[-101.51,69.83],[-101.65,69.7],[-102.24,69.84],[-102.62,69.55],[-103.36,69.69],[-103.06,69.48],[-103.09,69.21],[-102.45,69.48],[-101.98,69.41],[-101.86,69.02],[-102.89,68.82],[-103.47,68.81],[-104.35,68.93],[-105.1,68.92],[-105.02,69.08],[-106.27,69.19],[-106.66,69.44],[-107.44,69],[-108.37,68.94],[-108.95,68.76],[-109.96,68.63],[-111.31,68.54],[-113.13,68.49],[-113.62,68.84],[-113.69,69.19],[-114.32,69.27],[-115.62,69.28],[-116.54,69.43],[-117.12,69.83],[-117.14,70.1],[-116.55,70.18],[-114.59,70.31],[-112.64,70.23],[-111.63,70.31],[-112.11,70.45],[-113.76,70.69],[-115.99,70.59],[-117.59,70.63],[-118.38,70.97],[-117.94,71.14],[-115.89,71.38],[-115.59,71.55],[-117.72,71.39],[-118.19,71.44],[-117.74,71.66],[-118.87,71.69],[-118.94,71.99],[-118.21,72.26],[-118.48,72.43],[-118.13,72.63],[-117.25,72.91],[-114.64,73.37],[-114.16,73.27],[-114.11,72.86]]],[[[-119.74,74.11],[-119.21,74.2],[-119.13,74.03],[-118.54,74.24],[-117.96,74.27],[-117.2,74.17],[-115.51,73.62],[-115.45,73.44],[-116.48,73.25],[-118.96,72.68],[-119.41,72.36],[-120.18,72.21],[-120.44,71.63],[-120.62,71.51],[-121.47,71.39],[-121.75,71.44],[-122.84,71.1],[-123.39,71.22],[-124.01,71.68],[-125.3,71.97],[-125.84,71.98],[-125.38,72.42],[-124.99,72.59],[-124.93,72.86],[-124.58,72.93],[-124.84,73.08],[-124.42,73.42],[-123.8,73.77],[-124.26,73.95],[-124.7,74.35],[-121.75,74.54],[-121.32,74.53],[-120.56,74.35],[-119.56,74.23]]],[[[-69.49,83.02],[-66.42,82.93],[-66.84,82.82],[-68.47,82.65],[-67.4,82.67],[-65.73,82.84],[-65.3,82.8],[-64.9,82.9],[-64.5,82.78],[-63.64,82.81],[-63.09,82.56],[-63.25,82.45],[-62.48,82.52],[-61.48,82.47],[-61.27,82.28],[-62.18,82.04],[-64.58,81.73],[-66.62,81.62],[-66.92,81.49],[-68.69,81.29],[-68.32,81.26],[-65.73,81.49],[-64.78,81.49],[-65.48,81.29],[-68.63,80.68],[-69.73,80.37],[-70.67,80.51],[-70.26,80.23],[-72.06,80.11],[-70.88,80.12],[-70.76,80],[-71.35,79.91],[-71.39,79.76],[-72.44,79.69],[-74.14,79.88],[-74.66,79.84],[-73.47,79.76],[-73.36,79.5],[-75.5,79.41],[-76.9,79.51],[-76.12,79.33],[-75.09,79.2],[-74.48,79.23],[-74.53,79.05],[-75.23,79.04],[-75.91,79.12],[-77.4,79.06],[-78.58,79.08],[-77.88,78.94],[-76.25,79.01],[-75.79,78.89],[-75.1,78.86],[-74.43,78.72],[-74.88,78.54],[-76.37,78.52],[-75.19,78.33],[-75.87,78.01],[-76.71,77.94],[-78.01,77.95],[-78.08,77.52],[-78.71,77.34],[-80.57,77.32],[-81.65,77.5],[-81.3,77.34],[-82.06,77.3],[-81.84,77.21],[-81.12,77.27],[-80.28,77.15],[-79.34,77.16],[-79.22,76.94],[-78.79,76.88],[-78.29,76.98],[-77.98,76.75],[-78.28,76.57],[-79.51,76.31],[-80.69,76.18],[-81,76.21],[-80.83,76.41],[-81.17,76.51],[-81.82,76.52],[-82.53,76.72],[-82.23,76.47],[-83.89,76.45],[-84.22,76.67],[-84.28,76.36],[-85.14,76.3],[-86.11,76.44],[-86.45,76.58],[-86.68,76.38],[-88.4,76.41],[-89.57,76.49],[-89.5,76.83],[-88.4,77.1],[-86.85,77.17],[-87.78,77.49],[-88.09,77.72],[-87.5,77.87],[-87.02,77.89],[-86.17,77.75],[-85.59,77.46],[-84.74,77.36],[-83.72,77.41],[-82.9,77.73],[-82.7,77.96],[-83.78,77.53],[-85.29,77.56],[-85.55,77.93],[-84.62,78.2],[-85.02,78.31],[-85.42,78.14],[-86.22,78.08],[-85.92,78.34],[-86.91,78.13],[-87.55,78.18],[-87.49,78.42],[-86.81,78.77],[-85.23,78.9],[-83.27,78.77],[-82.44,78.9],[-84.15,78.96],[-84.53,79.1],[-83.58,79.05],[-84.2,79.22],[-85.09,79.61],[-86.03,79.72],[-86.42,79.84],[-86.62,80.12],[-86.31,80.32],[-83.72,80.23],[-82.38,79.91],[-81.86,79.72],[-81.04,79.61],[-80.12,79.67],[-81.01,79.69],[-82.96,80.28],[-82.54,80.38],[-80.98,80.45],[-80.05,80.53],[-79.63,80.65],[-78.39,80.78],[-76.85,80.88],[-78.55,80.92],[-78.29,81.17],[-76.88,81.43],[-77.97,81.33],[-79.31,81.09],[-79.54,80.91],[-80.14,80.76],[-81.01,80.66],[-82.37,80.56],[-82.89,80.58],[-82.22,80.77],[-83.4,80.71],[-84.08,80.56],[-85.31,80.53],[-86.25,80.57],[-86.6,80.66],[-85.25,80.99],[-83.35,81.1],[-83.29,81.15],[-85.78,81.04],[-87.33,80.67],[-87.71,80.66],[-88.92,80.81],[-89.26,80.91],[-88.41,81],[-86.48,81.04],[-84.94,81.29],[-85.87,81.24],[-87.27,81.08],[-89.62,81.03],[-89.95,81.17],[-89.21,81.25],[-89.64,81.3],[-88.89,81.47],[-87.6,81.53],[-88.48,81.57],[-90.31,81.4],[-90.55,81.46],[-89.84,81.61],[-90.63,81.66],[-91.29,81.57],[-91.68,81.64],[-91.22,81.79],[-90.49,81.88],[-89.38,81.92],[-88.57,82.06],[-87.64,82.09],[-87.02,81.96],[-86.63,82.05],[-85.54,81.95],[-85.31,82.04],[-86.58,82.19],[-84.9,82.45],[-83.59,82.33],[-83.01,82.14],[-82.33,82.09],[-82.64,82.25],[-79.43,81.85],[-80.13,82.03],[-82,82.28],[-82.45,82.43],[-81.68,82.52],[-82.12,82.63],[-80.81,82.59],[-81.18,82.75],[-78.75,82.68],[-80.16,82.91],[-79.18,82.93],[-77.62,82.9],[-76.42,82.67],[-76.01,82.54],[-75.57,82.61],[-77.13,83.01],[-75.75,83.05],[-74.41,83.01],[-73.27,82.77],[-72.66,82.72],[-73.44,82.91],[-72.81,83.08],[-71.98,83.1],[-71.42,83.02],[-69.97,83.12]]],[[[-95.49,77.79],[-93.58,77.77],[-93.13,77.66],[-93.52,77.47],[-95.99,77.48],[-96.14,77.71]]],[[[-93.54,75.03],[-93.55,74.69],[-94.7,74.64],[-95.29,74.79],[-95.87,74.83],[-96.6,75.06],[-95.67,75.53],[-95.05,75.62],[-94.43,75.59],[-93.75,75.35]]],[[[-100,73.95],[-99.16,73.73],[-97.58,73.89],[-97,73.67],[-97.6,73.54],[-97.27,73.39],[-97.8,73.29],[-98.44,73],[-97.48,72.99],[-97.08,72.76],[-97.13,72.63],[-96.54,72.7],[-96.44,72.49],[-96.8,72.31],[-96.61,71.83],[-97.58,71.63],[-98.46,71.77],[-98.2,71.44],[-98.66,71.3],[-99.17,71.37],[-99.73,71.76],[-100.59,72.15],[-101.25,72.32],[-101.72,72.32],[-102.71,72.78],[-102.34,73.06],[-101.92,73.06],[-101.35,72.75],[-100.49,72.77],[-100.4,72.98],[-100.1,72.96],[-100.44,73.25],[-101.45,73.43],[-100.98,73.6],[-100.91,73.81],[-99.99,73.79]]],[[[-84.92,65.26],[-84.61,65.45],[-84.08,65.22],[-83.41,65.1],[-82.67,64.78],[-82.05,64.64],[-81.68,64.15],[-81.9,64.03],[-80.83,64.09],[-80.3,63.76],[-81.05,63.46],[-82.38,63.71],[-82.47,63.93],[-83.03,64.02],[-83.07,64.16],[-83.58,64.06],[-83.73,63.81],[-84.31,63.59],[-84.63,63.31],[-85.5,63.14],[-85.81,63.71],[-87.18,63.6],[-86.89,63.92],[-86.25,64.14],[-86.37,64.57],[-85.96,65.7],[-85.55,65.92],[-85.11,65.62],[-85.24,65.51]]],[[[-97.7,76.47],[-97.53,76.18],[-97.6,75.85],[-97.89,75.76],[-97.41,75.67],[-97.34,75.42],[-97.88,75.42],[-97.67,75.13],[-98.57,75.01],[-100.23,75.01],[-100.73,75.35],[-99.59,75.66],[-99.91,75.68],[-102.54,75.51],[-102.8,75.6],[-101.94,75.88],[-101.26,75.76],[-101.87,76.08],[-101.53,76.22],[-102.14,76.28],[-101.86,76.44],[-101.34,76.41],[-101.05,76.25],[-100.02,75.94],[-99.69,75.96],[-100.11,76.12],[-99.54,76.15],[-100.41,76.24],[-99.98,76.31],[-100.89,76.48],[-100.39,76.61],[-99.67,76.62],[-99.17,76.45],[-98.71,76.69]]],[[[-103.43,79.32],[-102.92,79.23],[-102.58,78.88],[-102.39,79.01],[-101.7,79.08],[-101.03,78.91],[-100.92,78.78],[-100.44,78.82],[-99.61,78.58],[-99.75,78.3],[-99.13,78.12],[-99.16,77.86],[-99.96,77.79],[-100.59,77.89],[-101.07,78.19],[-101.83,78.26],[-102.61,78.25],[-102.73,78.37],[-104.32,78.27],[-105,78.52],[-104.73,78.58],[-103.77,78.52],[-104.02,78.63],[-103.37,78.74],[-104.01,78.76],[-104.15,78.99],[-104.82,78.81],[-104.9,79.05],[-105.54,79.03],[-105.39,79.32],[-103.71,79.35]]],[[[-91.89,81.13],[-90.64,80.59],[-89.17,80.48],[-89.2,80.26],[-88.2,80.11],[-88.64,80.39],[-87.67,80.37],[-87.92,80.1],[-87.2,80.04],[-86.98,79.89],[-87.3,79.58],[-86.65,79.65],[-86.01,79.48],[-85.65,79.61],[-85.06,79.33],[-85.29,79.21],[-86.09,79.1],[-87.01,78.9],[-87.62,78.68],[-88.11,78.97],[-88.15,78.48],[-88.74,78.58],[-88.61,78.39],[-88.79,78.19],[-89.1,78.21],[-90.04,78.61],[-89.49,78.17],[-90.14,78.31],[-90.65,78.31],[-90.61,78.15],[-91.9,78.24],[-92.68,78.39],[-92.72,78.49],[-91.87,78.54],[-93.27,78.61],[-93.64,78.75],[-93.16,78.78],[-93.9,78.87],[-94.16,78.99],[-92.68,79.18],[-92.55,79.28],[-91.34,79.36],[-92.25,79.37],[-92.82,79.45],[-93.93,79.29],[-94.41,79.39],[-95.1,79.29],[-95.73,79.42],[-95.66,79.53],[-94.52,79.67],[-96,79.7],[-96.59,79.92],[-96.77,80.14],[-95.78,80.07],[-94.65,80.05],[-94.59,80.2],[-95.41,80.13],[-96.37,80.29],[-95.55,80.37],[-96.15,80.55],[-96.13,80.69],[-95.23,80.69],[-94.89,80.57],[-93.93,80.56],[-94.79,80.75],[-95.51,80.84],[-95.27,81],[-93.83,81.1],[-93.41,81.21],[-94.19,81.24],[-94.22,81.33],[-93.33,81.36],[-92.41,81.28]]],[[[-94.29,76.91],[-93.81,76.91],[-93.21,76.75],[-93.53,76.45],[-92.99,76.62],[-91.79,76.68],[-90.74,76.58],[-90.86,76.44],[-89.29,76.3],[-89.41,76.19],[-90.31,76.16],[-91.26,76.23],[-91.28,76.16],[-90.25,76.05],[-89.2,75.74],[-89.65,75.57],[-88.92,75.45],[-88.85,75.62],[-88.2,75.51],[-87.26,75.62],[-86.81,75.49],[-85.95,75.4],[-86.07,75.5],[-84.61,75.65],[-83.93,75.82],[-83.24,75.75],[-82.15,75.83],[-81.15,75.74],[-81,75.64],[-80.32,75.63],[-80.29,75.49],[-79.66,75.45],[-79.63,75.2],[-80.36,75.05],[-79.4,74.92],[-80.15,74.8],[-80.28,74.58],[-81.23,74.57],[-81.81,74.48],[-82.93,74.57],[-83.1,74.82],[-83.62,74.57],[-86.67,74.49],[-88.42,74.49],[-88.34,74.78],[-89.84,74.55],[-91.13,74.74],[-91.51,74.65],[-91.96,74.79],[-92.43,75.38],[-92.07,75.66],[-92.18,75.85],[-93.09,76.35],[-93.66,76.27],[-95.27,76.26],[-96.04,76.49],[-95.97,76.57],[-96.88,76.74],[-96.4,76.8],[-96.76,76.97],[-95.85,77.07]]],[[[-96.21,78.53],[-95.56,78.52],[-94.89,78.34],[-95.33,78.22],[-94.93,78.11],[-95.09,77.99],[-96.99,77.81],[-97.66,78.09],[-96.94,78.15],[-97.82,78.23],[-98.25,78.43],[-98.06,78.56],[-98.21,78.8],[-96.59,78.69]]],[[[-93.17,74.16],[-92.22,73.97],[-91.09,74.01],[-90.36,73.87],[-91.62,73.03],[-92.12,72.75],[-93.34,72.8],[-94.21,72.76],[-93.77,72.67],[-93.56,72.42],[-94.04,72.03],[-95.19,72.03],[-95.25,72.5],[-95.55,72.78],[-95.63,73.7],[-94.82,73.66],[-95.12,73.99],[-94.48,74.11]]],[[[-97.44,69.64],[-97.24,69.67],[-96.3,69.34],[-95.69,68.74],[-96.4,68.47],[-97.47,68.54],[-98.24,68.74],[-98.32,68.84],[-99.44,68.92],[-99.46,69.13],[-98.91,69.17],[-98.46,69.33],[-98.55,69.57],[-98.16,69.51],[-98.27,69.75],[-97.79,69.86]]],[[[-61.11,45.94],[-61.06,45.7],[-60.7,45.77],[-60.73,45.96],[-60.3,46.31],[-59.87,46.16],[-59.83,45.96],[-60.39,45.65],[-61.29,45.57],[-61.49,45.94],[-60.87,46.8],[-60.41,47],[-60.33,46.74],[-60.58,46.17]]],[[[-67.12,45.17],[-67.47,45.28],[-67.43,45.6],[-67.78,45.7],[-67.81,47.08],[-68.24,47.35],[-68.83,47.2],[-69.24,47.46],[-70.01,46.71],[-70.25,46.25],[-70.3,45.91],[-70.9,45.26],[-71.33,45.29],[-71.52,45.01],[-74.71,45],[-73.56,45.42],[-73.16,46.01],[-71.9,46.63],[-71.26,46.76],[-70.52,47.03],[-68.99,48.28],[-68.24,48.63],[-67.56,48.86],[-66.18,49.21],[-65.52,49.27],[-64.83,49.19],[-64.26,48.92],[-64.35,48.42],[-65.26,48.02],[-65.93,48.19],[-66.43,48.07],[-65.76,47.86],[-65.48,47.69],[-65,47.85],[-64.7,47.73],[-64.91,47.37],[-65.32,47.1],[-64.83,47.06],[-64.91,46.89],[-64.54,46.24],[-63.92,46.17],[-64.06,46.02],[-63.29,45.75],[-62.7,45.74],[-62.48,45.62],[-61.95,45.87],[-61.49,45.69],[-61.03,45.29],[-63.3,44.64],[-63.6,44.68],[-63.76,44.49],[-64,44.65],[-64.86,43.87],[-65.74,43.56],[-66.13,43.81],[-66.1,44.37],[-65.66,44.76],[-64.9,45.12],[-64.33,45.31],[-64.36,45.14],[-63.37,45.36],[-64.09,45.41],[-64.91,45.37],[-64.32,45.84],[-65.89,45.22],[-66.87,45.07]]],[[[-55.46,51.54],[-56.03,51.33],[-55.8,51.03],[-56.7,50.06],[-56.82,49.61],[-56.25,50.09],[-56.16,49.94],[-55.53,50],[-56.04,49.7],[-56.09,49.45],[-55.21,49.48],[-55.24,49.2],[-54.47,49.53],[-54.45,49.33],[-53.96,49.44],[-53.57,49.14],[-54.16,48.79],[-53.7,48.68],[-54.07,48.42],[-53.55,48.48],[-53.06,48.66],[-53.13,48.4],[-53.61,48.21],[-53.86,47.8],[-53.6,47.66],[-53.28,48],[-52.86,48.11],[-53.17,47.65],[-53.12,47.45],[-52.78,47.77],[-52.65,47.55],[-53.11,46.66],[-53.62,46.68],[-53.58,47.13],[-54.07,46.82],[-54.18,46.88],[-53.87,47.39],[-53.99,47.76],[-54.19,47.86],[-54.56,47.37],[-54.86,47.38],[-55.32,46.91],[-55.79,46.87],[-55.84,47.07],[-55.49,47.16],[-54.87,47.57],[-55.37,47.66],[-55.44,47.5],[-55.86,47.53],[-55.86,47.82],[-56.22,47.67],[-56.95,47.57],[-58.33,47.68],[-59.12,47.57],[-59.27,48],[-58.33,48.52],[-59.17,48.52],[-58.71,48.6],[-58.41,49.08],[-57.98,49.23],[-58.21,49.39],[-58.02,49.54],[-57.3,50.7],[-56.75,51.28],[-56.03,51.57]]],[[[-86.59,71.01],[-85.64,71.15],[-85.1,71.15],[-84.87,71],[-84.7,71.63],[-85.25,71.68],[-85.91,71.99],[-85.32,72.23],[-84.35,72.05],[-84.84,72.31],[-85.34,72.42],[-85.64,72.63],[-85.62,72.82],[-85.26,72.95],[-84.28,72.84],[-85.38,73.04],[-85.02,73.34],[-84.42,73.46],[-83.78,73.42],[-83.73,73.58],[-82.66,73.73],[-81.95,73.73],[-81.41,73.63],[-81.15,73.31],[-80.6,73.12],[-80.28,72.75],[-81.23,72.31],[-80.6,72.42],[-80.94,72.21],[-80.69,72.1],[-80.86,71.91],[-80.12,72.21],[-80.04,72.39],[-79.32,72.39],[-79,72.27],[-79.01,72.04],[-78.7,72.35],[-77.73,72.18],[-78.29,72.36],[-78.35,72.6],[-77.57,72.74],[-76.89,72.72],[-76.19,72.57],[-75.29,72.48],[-75.05,72.23],[-75.6,71.92],[-74.9,72.1],[-74.27,72.04],[-74.32,71.84],[-74.7,71.68],[-74.84,71.41],[-74.4,71.67],[-73.71,71.72],[-74.2,71.4],[-73.71,71.59],[-73.18,71.28],[-73.28,71.54],[-72.9,71.68],[-71.64,71.52],[-71.23,71.34],[-71.49,71.11],[-72.01,71.01],[-71.19,70.98],[-70.79,71.1],[-70.76,70.79],[-71.58,70.57],[-71.28,70.5],[-71.43,70.13],[-70.98,70.58],[-69.95,70.85],[-69.17,70.76],[-68.5,70.61],[-68.36,70.48],[-70.06,70.07],[-68.75,70.2],[-69.01,69.98],[-68.74,69.94],[-68.12,70.31],[-67.36,70.03],[-67.22,69.73],[-68.02,69.77],[-69.25,69.51],[-68.51,69.58],[-68.06,69.48],[-67.36,69.47],[-66.69,69.29],[-66.8,69.15],[-67.94,69.25],[-68.62,69.21],[-67.75,69.04],[-67.88,68.78],[-68.32,68.84],[-68.04,68.55],[-66.71,68.45],[-67.03,68.33],[-66.83,68.22],[-66.21,68.28],[-66.39,67.83],[-65.51,67.97],[-65.54,67.77],[-64.98,68.04],[-65.02,67.79],[-64.64,67.84],[-64.16,67.62],[-63.84,67.26],[-63.59,67.38],[-63.04,67.23],[-63.7,66.82],[-62.96,66.95],[-62.38,66.91],[-61.97,67.02],[-61.3,66.65],[-61.86,66.31],[-62.55,66.41],[-62.53,66.23],[-61.99,66.03],[-62.59,66.03],[-62.38,65.83],[-62.66,65.64],[-63.34,65.62],[-63.4,65.12],[-63.61,64.93],[-63.9,65.11],[-64.55,65.12],[-65.11,65.46],[-65.38,65.82],[-64.85,66.02],[-64.45,66.32],[-65,66.08],[-65.82,66],[-66.48,66.28],[-66.79,66.56],[-67.32,66.52],[-67.31,66.3],[-67.87,66.49],[-67.7,66.27],[-67.18,66.03],[-67.83,65.97],[-68.46,66.25],[-68.75,66.2],[-68.22,66.08],[-68.26,65.94],[-67.87,65.77],[-67.91,65.56],[-67.57,65.64],[-67.12,65.44],[-67.33,65.36],[-66.67,64.97],[-65.94,64.89],[-65.27,64.63],[-65.51,64.53],[-65.08,64.44],[-65.35,64.23],[-65.17,64.03],[-64.68,64.03],[-64.51,63.26],[-64.67,63.24],[-65.19,63.76],[-65.07,63.26],[-64.72,62.95],[-65.16,62.93],[-65.18,62.65],[-66.22,63.11],[-66.42,63.03],[-67.18,63.31],[-67.89,63.73],[-67.72,63.42],[-68.49,63.73],[-68.91,63.7],[-68.14,63.17],[-67.68,63.09],[-66.98,62.7],[-66.65,62.6],[-65.98,62.21],[-66.26,61.87],[-67.44,62.15],[-68.38,62.23],[-69.08,62.4],[-69.54,62.74],[-70.23,62.76],[-71.25,63.04],[-71.97,63.43],[-71.46,63.51],[-71.73,63.71],[-72.22,63.71],[-73.44,64.42],[-73.27,64.58],[-73.91,64.58],[-74.91,64.79],[-74.64,64.56],[-75.07,64.46],[-75.71,64.52],[-75.77,64.39],[-76.72,64.24],[-77.79,64.37],[-78.17,64.62],[-78.1,64.94],[-77.36,65.2],[-77.33,65.45],[-76.48,65.37],[-75.83,65.23],[-75.71,65.32],[-73.55,65.48],[-73.74,65.77],[-74.43,66.14],[-73.28,66.68],[-73.03,66.73],[-72.79,67.03],[-72.22,67.26],[-73.31,68.37],[-73.64,68.3],[-73.96,68.58],[-74.42,68.58],[-74.92,68.98],[-75.46,68.96],[-76.59,68.7],[-76.56,69.01],[-75.96,69.03],[-75.67,69.16],[-75.79,69.32],[-76.41,69.44],[-76.51,69.68],[-76.74,69.57],[-77.13,69.65],[-77.02,69.84],[-77.59,69.85],[-77.77,70.24],[-78.28,70.23],[-79.07,70.6],[-79.35,70.37],[-78.93,70.29],[-78.78,70.05],[-79.3,69.9],[-81.1,70.09],[-81.65,70.1],[-80.92,69.85],[-80.92,69.73],[-81.56,69.94],[-82.14,69.84],[-83.15,70.01],[-83.86,69.96],[-85.43,70.11],[-85.78,70.04],[-86.32,70.15],[-86.63,70.4],[-87.17,70.4],[-87.9,70.25],[-88.85,70.52],[-89.46,71.06],[-88.52,71.03],[-87.85,70.94],[-87.18,70.99],[-87.87,71.21],[-89.08,71.29],[-89.84,71.49],[-90.02,71.95],[-89.66,72.16],[-89.86,72.41],[-89.36,72.8],[-89.26,73.07],[-88.71,73.4],[-87.72,73.72],[-86.77,73.83],[-85.11,73.81],[-84.97,73.69],[-86.09,73.26],[-86.67,72.76],[-86.32,72.46],[-86.34,72.12],[-86.04,71.77],[-85.02,71.35],[-85.41,71.23]]],[[[-61.8,49.09],[-62.22,49.08],[-63.04,49.23],[-63.57,49.4],[-63.88,49.66],[-64.44,49.83],[-64.13,49.94],[-62.86,49.71],[-61.82,49.28]]],[[[-63.81,46.47],[-63.68,46.56],[-63.13,46.42],[-62.16,46.49],[-62.02,46.42],[-62.53,46.2],[-62.53,45.98],[-62.88,46],[-63.05,46.27],[-63.28,46.15],[-63.76,46.4],[-64.11,46.42],[-64.39,46.64],[-63.99,47.06],[-64.09,46.78]]],[[[-82,62.96],[-82.12,62.65],[-83.02,62.21],[-83.7,62.16],[-83.9,62.48],[-83.38,62.9]]],[[[-79.54,62.41],[-79.29,62.25],[-79.32,62.03],[-79.67,61.64],[-80.28,61.86],[-80.24,62.15],[-79.87,62.4]]],[[[-75.67,68.32],[-75.15,68.23],[-75.13,67.54],[-75.78,67.28],[-77.01,67.27],[-77.31,67.69],[-76.74,68.23]]],[[[-79.54,73.65],[-78.29,73.67],[-77.21,73.5],[-76.29,73.08],[-76.09,72.88],[-76.4,72.82],[-77.83,72.9],[-79.5,72.76],[-79.94,72.86],[-80.18,73.23],[-80.82,73.38],[-80.82,73.74],[-80.41,73.77]]],[[[-105.29,72.92],[-106.18,73.3],[-106.92,73.48],[-106.61,73.7],[-105.51,73.77],[-104.65,73.61],[-104.58,73.35]]],[[[-102.23,76.02],[-102.05,75.93],[-102.58,75.78],[-103.32,75.77],[-103.04,75.92],[-103.77,75.89],[-103.8,76.04],[-104.35,76.18],[-103.1,76.31],[-102.58,76.28]]],[[[-118.33,75.58],[-118.82,75.52],[-119.39,75.62],[-118.63,75.91],[-117.75,76.11],[-117.63,75.97]]]],usa:[[[[-171.46,63.64],[-170.87,63.59],[-170.43,63.7],[-170.02,63.49],[-169.43,63.35],[-168.72,63.31],[-168.85,63.17],[-169.37,63.17],[-169.68,62.96],[-169.78,63.09],[-170.85,63.44],[-171.4,63.34],[-171.82,63.48],[-171.75,63.7]]],[[[-166.14,60.38],[-165.73,60.31],[-165.59,59.91],[-166.11,59.77],[-167.14,60.01],[-167.44,60.21],[-166.83,60.22]]],[[[-152.9,57.82],[-152.43,57.83],[-152.21,57.58],[-152.41,57.46],[-152.91,57.51],[-152.68,57.34],[-153.27,57.23],[-153.79,56.99],[-154.25,57.14],[-154.26,56.91],[-154.71,57.34],[-154.54,57.56],[-154.03,57.63],[-153.81,57.36],[-153.9,57.82],[-153.53,57.73],[-153.16,57.97]]],[[[-130.02,55.89],[-130.14,55.72],[-130.04,55.3],[-130.22,55.03],[-130.58,54.77],[-130.85,54.81],[-131.05,55.16],[-130.86,55.35],[-130.92,55.74],[-131.14,56],[-131.78,55.88],[-131.98,55.54],[-132.22,55.72],[-131.84,56.16],[-132.49,56.77],[-132.92,57.05],[-133.47,57.17],[-133.56,57.69],[-134.21,58.23],[-134.66,58.38],[-135.13,58.84],[-135.36,59.42],[-135.5,59.2],[-135.05,58.31],[-135.3,58.26],[-135.87,58.39],[-136.15,59.05],[-136.23,58.77],[-136.99,59.04],[-136.88,58.88],[-136.22,58.6],[-136.05,58.38],[-136.58,58.25],[-137.54,58.58],[-138.35,59.09],[-139.8,59.55],[-139.51,59.7],[-139.52,60.02],[-140.22,59.73],[-140.84,59.75],[-141.67,59.97],[-142.94,60.1],[-144.15,60.02],[-144.33,60.19],[-144.9,60.34],[-144.79,60.59],[-145.38,60.39],[-145.9,60.48],[-145.67,60.65],[-146.5,60.7],[-146.58,61.13],[-147.39,60.92],[-148.01,60.97],[-147.75,61.22],[-148.56,60.8],[-148.05,60.57],[-148.2,60.17],[-148.43,59.99],[-148.84,59.95],[-149.4,60.11],[-149.6,59.77],[-150.2,59.57],[-150.58,59.56],[-150.93,59.25],[-151.74,59.19],[-151.85,59.41],[-151.26,59.59],[-151.85,59.78],[-151.31,60.47],[-151.36,60.72],[-150.44,61.02],[-150.11,60.93],[-149.59,60.99],[-150.05,61.17],[-149.95,61.29],[-150.61,61.3],[-151.59,60.98],[-151.75,60.76],[-152.27,60.53],[-152.65,60.24],[-152.76,59.92],[-153.21,59.84],[-154.09,59.36],[-154.18,59.15],[-153.42,58.96],[-153.33,58.86],[-154.02,58.49],[-154.25,58.16],[-155.01,58.02],[-156.48,57.33],[-156.63,57.01],[-157.61,56.63],[-158.41,56.44],[-158.28,56.2],[-158.79,55.99],[-160.05,55.76],[-160.5,55.54],[-161.48,55.4],[-161.46,55.63],[-162.08,55.14],[-162.33,55.05],[-162.54,55.24],[-162.86,54.95],[-163.28,55.12],[-162.91,55.2],[-162.16,55.72],[-161.22,56.02],[-161.01,55.89],[-160.27,55.83],[-160.54,56.01],[-160.3,56.31],[-158.92,56.88],[-158.32,57.3],[-157.74,57.55],[-157.52,58.42],[-157.04,58.77],[-156.81,59.13],[-157.14,58.88],[-158.02,58.64],[-158.5,58.85],[-158.42,59.09],[-158.77,58.9],[-158.79,58.44],[-159.08,58.47],[-159.67,58.91],[-159.92,58.82],[-160.36,59.05],[-161.22,58.8],[-161.36,58.67],[-162.14,58.64],[-161.72,58.79],[-162.03,59.28],[-161.83,59.59],[-162.24,60.18],[-162.42,60.28],[-162.14,60.69],[-162.68,60.27],[-162.57,59.99],[-163.22,59.85],[-163.91,59.81],[-164.66,60.3],[-165.36,60.54],[-164.8,60.89],[-163.73,60.59],[-163.42,60.76],[-163.99,60.86],[-165.18,60.97],[-164.88,61.09],[-165.69,61.3],[-166.17,61.65],[-165.99,61.83],[-165.61,61.87],[-165.71,62.1],[-165.19,62.47],[-164.78,62.48],[-164.84,62.8],[-164.52,63.13],[-164.11,63.26],[-163.36,63.05],[-162.62,63.27],[-162.28,63.53],[-161.97,63.45],[-161.27,63.5],[-160.78,63.82],[-160.99,64.25],[-161.41,64.53],[-160.93,64.58],[-160.89,64.8],[-161.19,64.92],[-161.76,64.82],[-162.81,64.37],[-163.71,64.59],[-164.3,64.58],[-164.9,64.46],[-166.14,64.58],[-166.48,64.73],[-166.41,64.93],[-166.93,65.16],[-166.53,65.15],[-166.2,65.31],[-167.4,65.42],[-168.09,65.66],[-167.08,65.88],[-165.45,66.41],[-164.46,66.59],[-163.73,66.62],[-164.03,66.22],[-163.7,66.08],[-161.82,66.05],[-161.46,66.28],[-161.83,66.37],[-162.19,66.69],[-162.61,66.89],[-162.02,66.78],[-161.91,66.56],[-160.65,66.37],[-160.23,66.42],[-160.26,66.57],[-160.87,66.67],[-161.4,66.55],[-161.86,66.7],[-161.62,66.98],[-161.96,67.05],[-163,67.03],[-163.72,67.2],[-164.12,67.61],[-165.39,68.05],[-166.79,68.36],[-166.38,68.43],[-166.21,68.89],[-165.51,68.87],[-164.3,68.94],[-163.87,69.04],[-163.16,69.39],[-162.95,69.76],[-161.88,70.33],[-162.04,70.18],[-161,70.31],[-160.12,70.59],[-159.86,70.28],[-159.75,70.53],[-160.08,70.64],[-159.31,70.88],[-159,70.8],[-158,70.85],[-157.19,71.09],[-156.47,71.41],[-156.47,71.29],[-155.58,71.12],[-156.15,70.93],[-155.87,70.83],[-155.17,71.1],[-154.79,70.89],[-154.19,70.8],[-153.23,70.93],[-152.23,70.81],[-152.47,70.65],[-151.77,70.56],[-151.94,70.45],[-151.22,70.42],[-150.66,70.51],[-150.4,70.44],[-149.27,70.5],[-148.25,70.36],[-147.7,70.22],[-145.82,70.16],[-145.2,70.01],[-143.22,70.12],[-141.41,69.65],[-141,69.65],[-141,60.3],[-140.45,60.3],[-139.97,60.18],[-139.68,60.33],[-139.08,60.34],[-139.19,60.08],[-137.59,59.23],[-137.44,58.9],[-136.58,59.15],[-136.32,59.6],[-135.47,59.79],[-135.05,59.58],[-134.95,59.29],[-134.44,59.09],[-134.3,58.9],[-133.82,58.71],[-132.03,57.03],[-131.82,56.59],[-131.58,56.6],[-130.74,56.34],[-130.41,56.12],[-130.1,56.11]]],[[[-163.48,54.98],[-163.36,54.74],[-164.07,54.62],[-164.59,54.4],[-164.89,54.61],[-164.53,54.88],[-163.87,55.04]]],[[[-134.97,57.35],[-134.63,56.76],[-134.65,56.23],[-134.98,56.52],[-134.87,56.67],[-135.33,56.82],[-135.2,57.03],[-135.5,57.24],[-135.81,57.01],[-135.79,57.32],[-135.35,57.53]]],[[[-134.68,58.16],[-134.24,58.14],[-134.27,57.88],[-133.94,57.58],[-133.93,57.34],[-134.52,57.04],[-134.49,57.48],[-134.66,57.64]]],[[[-135.73,58.24],[-135.61,57.99],[-135.35,58.12],[-135,58.05],[-134.93,57.48],[-135.5,57.66],[-135.69,57.42],[-136.57,57.97],[-136.32,58.22]]],[[[-133.57,56.34],[-133.2,56.32],[-133.1,56.09],[-132.76,56],[-132.17,55.48],[-132.51,55.59],[-131.98,55.21],[-131.98,54.8],[-132.13,54.71],[-132.78,55.05],[-133.1,55.36],[-133.03,55.59],[-133.68,55.79],[-133.24,55.92],[-133.69,55.94]]],[[[-155.58,19.01],[-155.88,19.07],[-156.05,19.75],[-155.82,20.02],[-155.83,20.28],[-155.2,19.99],[-154.8,19.52]]],[[[-74.71,45],[-71.52,45.01],[-71.33,45.29],[-70.9,45.26],[-70.3,45.91],[-70.25,46.25],[-70.01,46.71],[-69.24,47.46],[-68.83,47.2],[-68.24,47.35],[-67.81,47.08],[-67.78,45.7],[-67.43,45.6],[-67.47,45.28],[-67.12,45.17],[-67.19,44.67],[-67.84,44.58],[-68.06,44.39],[-68.45,44.51],[-68.53,44.26],[-68.96,44.43],[-69.07,44.1],[-69.81,43.77],[-69.96,43.86],[-70.52,43.35],[-70.83,42.83],[-70.61,42.62],[-71.04,42.33],[-70.74,42.23],[-70.52,41.8],[-70,41.83],[-69.95,41.68],[-70.66,41.53],[-70.7,41.72],[-71.17,41.49],[-71.39,41.79],[-71.52,41.38],[-72.92,41.28],[-73.58,41.02],[-74.23,40.61],[-73.96,40.33],[-74.18,39.73],[-74.8,39],[-75.52,39.49],[-75.39,39.09],[-75.04,38.5],[-75.6,37.63],[-76,37.26],[-75.66,37.95],[-75.85,37.97],[-75.89,38.36],[-76.21,38.36],[-76.26,38.6],[-76,38.6],[-76.24,39.19],[-75.87,39.51],[-76.42,39.23],[-76.5,38.53],[-76.46,38.17],[-77.05,38.36],[-76.26,37.89],[-76.26,37.36],[-76.61,37.32],[-76.33,37.15],[-76.4,36.89],[-76,36.91],[-75.88,36.18],[-76.73,35.96],[-75.77,35.9],[-75.78,35.65],[-76.17,35.35],[-76.53,35.51],[-76.97,35.46],[-76.51,35.27],[-76.78,34.99],[-76.36,34.94],[-76.73,34.71],[-77.13,34.71],[-77.75,34.28],[-77.93,33.94],[-78.41,33.92],[-78.84,33.72],[-79.23,33.18],[-80.02,32.62],[-80.47,32.42],[-80.92,31.94],[-81.11,31.88],[-81.29,31.26],[-81.52,30.88],[-81.25,29.79],[-80.9,29.05],[-80.52,28.49],[-80.84,28.76],[-80.75,28.38],[-80.23,27.21],[-80.04,26.57],[-80.16,25.88],[-80.37,25.33],[-81.11,25.14],[-81.37,25.83],[-81.72,25.98],[-82.07,26.89],[-82.29,26.87],[-82.84,27.85],[-82.66,28.49],[-82.65,28.89],[-83.29,29.45],[-83.7,29.93],[-84.04,30.1],[-84.38,29.91],[-85.32,29.68],[-85.36,29.88],[-85.75,30.17],[-86.45,30.4],[-87.79,30.29],[-88.01,30.69],[-88.13,30.37],[-88.9,30.42],[-89.59,30.17],[-90.23,30.38],[-90.41,30.14],[-90.18,30.03],[-89.74,30.17],[-89.35,29.82],[-89.72,29.62],[-89.02,29.2],[-89.35,29.07],[-89.88,29.46],[-90.21,29.1],[-90.38,29.3],[-90.75,29.13],[-91.15,29.32],[-91.89,29.84],[-92.26,29.56],[-93.17,29.78],[-93.94,29.81],[-94.1,29.67],[-94.78,29.55],[-95.27,28.96],[-95.85,28.64],[-96.64,28.71],[-96.42,28.46],[-97.03,28.09],[-97.52,27.31],[-97.44,26.49],[-97.15,25.96],[-97.36,25.87],[-98.28,26.11],[-99.11,26.45],[-99.44,27.04],[-99.51,27.55],[-100.3,28.33],[-100.66,29.07],[-101.57,29.81],[-102.27,29.87],[-102.73,29.64],[-102.89,29.22],[-103.26,29],[-104.11,29.39],[-104.5,29.68],[-104.98,30.65],[-105.52,30.98],[-106.45,31.77],[-108.21,31.78],[-108.22,31.33],[-111.04,31.33],[-114.84,32.51],[-114.72,32.72],[-117.13,32.53],[-117.47,33.3],[-118.08,33.72],[-118.41,33.74],[-118.51,34.02],[-119.14,34.11],[-119.61,34.42],[-120.48,34.47],[-120.65,34.58],[-120.63,35.08],[-120.86,35.36],[-121.88,36.33],[-121.88,36.94],[-122.4,37.21],[-122.51,37.77],[-122.07,37.48],[-122.39,37.96],[-121.72,38.03],[-122.48,38.11],[-122.52,37.83],[-122.93,38.06],[-123.12,38.45],[-123.7,38.91],[-123.89,39.86],[-124.33,40.25],[-124.37,40.49],[-124.13,40.97],[-124.07,41.38],[-124.54,42.81],[-124.15,43.69],[-124.06,44.78],[-123.93,45.58],[-123.91,46.18],[-124.07,46.28],[-124.11,47.04],[-124.38,47.66],[-124.62,47.9],[-124.71,48.38],[-123.98,48.17],[-123.03,48.08],[-122.78,48.14],[-122.58,47.29],[-122.35,47.37],[-122.39,47.82],[-122.24,48.01],[-122.67,48.46],[-122.54,48.76],[-122.79,48.99],[-95.16,48.99],[-95.15,49.37],[-94.86,49.3],[-94.62,48.74],[-93.71,48.53],[-93,48.61],[-91.52,48.06],[-90.84,48.2],[-90.74,48.11],[-90.09,48.12],[-89.99,48.02],[-89.27,48.02],[-88.38,48.3],[-86.43,47.54],[-84.88,46.9],[-84.56,46.46],[-84.19,46.55],[-83.98,46.08],[-83.62,46.12],[-83.59,45.82],[-82.55,45.35],[-82.14,43.57],[-82.55,42.62],[-83.07,42.3],[-83.14,41.98],[-82.69,41.68],[-82.44,41.68],[-81.28,42.21],[-80.25,42.37],[-79.04,42.8],[-78.91,42.91],[-79.17,43.47],[-78.72,43.62],[-76.82,43.63],[-76.46,44.06],[-75.18,44.9]]]],mex:[[[[-117.13,32.53],[-114.72,32.72],[-114.84,32.51],[-111.04,31.33],[-108.22,31.33],[-108.21,31.78],[-106.45,31.77],[-105.52,30.98],[-104.98,30.65],[-104.5,29.68],[-104.11,29.39],[-103.26,29],[-102.89,29.22],[-102.73,29.64],[-102.27,29.87],[-101.57,29.81],[-100.66,29.07],[-100.3,28.33],[-99.51,27.55],[-99.44,27.04],[-99.11,26.45],[-98.28,26.11],[-97.36,25.87],[-97.15,25.96],[-97.22,25.59],[-97.51,25.01],[-97.67,24.39],[-97.86,22.62],[-97.64,21.6],[-97.12,20.62],[-96.46,19.87],[-96.29,19.34],[-95.82,18.75],[-95.18,18.7],[-94.8,18.52],[-94.55,18.17],[-94.19,18.2],[-93.55,18.43],[-92.89,18.47],[-92.71,18.61],[-91.98,18.72],[-91.8,18.47],[-91.27,18.62],[-91.44,18.89],[-90.74,19.35],[-90.69,19.73],[-90.51,19.91],[-90.49,20.56],[-90.35,21.01],[-89.82,21.28],[-88.88,21.41],[-88.13,21.62],[-87.25,21.45],[-87.13,21.62],[-86.82,21.42],[-86.86,20.88],[-87.47,20.1],[-87.43,19.9],[-87.69,19.64],[-87.43,19.58],[-87.85,18.27],[-88.06,18.52],[-88.03,18.84],[-88.3,18.47],[-88.52,18.45],[-88.81,17.96],[-89.16,17.82],[-90.99,17.82],[-90.99,17.25],[-91.41,17.26],[-90.42,16.39],[-90.45,16.07],[-91.74,16.07],[-92.19,15.32],[-92.08,15.07],[-92.23,14.54],[-92.81,15.14],[-93.92,16.05],[-94.66,16.2],[-94.9,16.42],[-95.46,15.98],[-96.51,15.65],[-97.18,15.91],[-97.75,15.97],[-98.52,16.31],[-98.76,16.53],[-99.69,16.72],[-100.03,16.92],[-100.85,17.2],[-101.6,17.65],[-101.85,17.92],[-102.7,18.06],[-103.44,18.33],[-103.91,18.83],[-104.94,19.31],[-105.48,19.98],[-105.67,20.38],[-105.26,20.58],[-105.49,20.78],[-105.24,21.12],[-105.21,21.49],[-105.65,21.99],[-105.79,22.63],[-106.4,23.2],[-107.08,24.02],[-107.95,24.62],[-108.21,24.97],[-108.04,25.04],[-109.2,25.59],[-109.42,26.03],[-109.2,26.3],[-109.48,26.71],[-109.76,26.7],[-109.94,27.08],[-110.48,27.32],[-110.53,27.86],[-111.12,27.97],[-111.68,28.47],[-112.16,29.02],[-112.22,29.27],[-112.74,29.98],[-113.11,30.79],[-113.05,31.18],[-113.62,31.35],[-113.95,31.63],[-114.15,31.51],[-114.93,31.9],[-114.79,31.65],[-114.88,31.16],[-114.76,30.96],[-114.55,30.02],[-113.83,29.44],[-113.5,28.93],[-113.2,28.8],[-112.87,28.42],[-112.73,27.83],[-112.33,27.52],[-112,27.08],[-111.57,26.71],[-111.29,25.79],[-111.03,25.53],[-110.68,24.79],[-110.66,24.34],[-110.37,24.1],[-110.26,24.34],[-110.02,24.17],[-109.42,23.48],[-109.46,23.21],[-109.92,22.89],[-110.09,23.01],[-110.36,23.61],[-111.42,24.33],[-112.07,24.84],[-112.06,25.49],[-112.38,26.21],[-113.02,26.58],[-113.15,26.95],[-113.6,26.72],[-113.84,26.97],[-114.45,27.22],[-114.54,27.43],[-115.04,27.84],[-114.57,27.78],[-114.18,28.01],[-114.05,28.43],[-114.14,28.6],[-114.99,29.38],[-115.67,29.76],[-115.81,30.3],[-115.99,30.41],[-116.06,30.8],[-116.66,31.56],[-116.62,31.85],[-116.85,32]]]],nld:[[[[5.99,50.75],[5.8,50.75],[5.69,50.78],[5.64,50.84],[5.74,50.93],[5.75,50.99],[5.82,51.09],[5.83,51.13],[5.75,51.17],[5.61,51.2],[5.48,51.29],[5.31,51.26],[5.21,51.28],[5.1,51.35],[5.06,51.45],[5.03,51.47],[4.94,51.41],[4.85,51.4],[4.76,51.49],[4.64,51.42],[4.59,51.42],[4.5,51.47],[4.38,51.43],[4.4,51.37],[4.3,51.36],[4.22,51.39],[4.01,51.44],[3.82,51.41],[3.69,51.45],[3.59,51.45],[3.45,51.54],[3.55,51.59],[3.74,51.6],[3.89,51.57],[4.14,51.46],[4.28,51.47],[4.24,51.5],[4.08,51.55],[4.01,51.6],[4.18,51.61],[4.13,51.67],[3.95,51.81],[4.08,51.99],[4.21,52.06],[4.38,52.2],[4.48,52.31],[4.56,52.44],[4.68,52.81],[4.77,52.94],[4.89,52.91],[5.06,52.96],[5.36,53.1],[5.45,53.21],[5.53,53.27],[5.87,53.38],[6.06,53.41],[6.35,53.42],[6.56,53.43],[6.82,53.44],[6.97,53.33],[7.2,53.28],[7.19,53.19],[7.19,53],[7.12,52.89],[7.05,52.75],[7.01,52.63],[6.75,52.63],[6.71,52.62],[6.69,52.53],[6.75,52.46],[6.83,52.44],[6.97,52.44],[7.04,52.38],[7.02,52.27],[6.98,52.21],[6.86,52.14],[6.72,52.08],[6.72,52.04],[6.8,51.98],[6.74,51.91],[6.52,51.85],[6.42,51.86],[6.36,51.82],[6.17,51.88],[6.01,51.83],[5.95,51.8],[5.95,51.76],[6.05,51.66],[6.09,51.6],[6.19,51.49],[6.19,51.41],[6.08,51.22],[6.13,51.15],[5.94,51.04],[5.87,51.05],[5.9,50.98],[6.01,50.95],[6.05,50.91]]],[[[4.22,51.39],[4.17,51.31],[4.04,51.25],[3.9,51.21],[3.83,51.21],[3.76,51.25],[3.58,51.29],[3.47,51.24],[3.38,51.29],[3.35,51.38],[3.43,51.39],[3.59,51.4],[3.72,51.37],[3.88,51.36],[4.01,51.4],[4.11,51.36]]],[[[3.95,51.74],[4.05,51.68],[4.07,51.65],[3.95,51.63],[3.82,51.69],[3.73,51.68],[3.7,51.73],[3.79,51.75]]]],later:[[[[-60.02,8.55],[-59.83,8.31],[-60.03,8.05],[-60.51,7.81],[-60.72,7.5],[-60.63,7.21],[-60.32,7.13],[-60.72,6.77],[-61.14,6.69],[-61.13,6.21],[-61.38,5.91],[-60.74,5.2],[-60.6,5],[-61,4.54],[-62.15,4.1],[-62.71,4.02],[-62.76,3.67],[-62.97,3.59],[-63.29,3.92],[-64.02,3.93],[-64.26,4.14],[-64.82,4.23],[-64.22,3.59],[-64.22,3.21],[-64.05,2.52],[-63.39,2.41],[-63.39,2.22],[-64.04,1.91],[-64.11,1.62],[-65.1,1.11],[-65.55,.69],[-65.72,.98],[-66.3,.75],[-66.88,1.22],[-67.21,2.39],[-67.83,2.89],[-67.31,3.42],[-67.66,3.86],[-67.86,4.51],[-67.83,5.27],[-67.44,6.03],[-67.57,6.24],[-69.43,6.12],[-70.09,6.94],[-70.66,7.08],[-71.01,6.99],[-71.89,6.99],[-72.47,7.52],[-72.42,8.38],[-72.66,8.63],[-72.8,9.11],[-73.36,9.23],[-73.01,9.79],[-72.87,10.49],[-72.45,11.11],[-72.25,11.2],[-71.96,11.67],[-71.32,11.86],[-71.87,11.63],[-71.95,11.41],[-71.6,10.73],[-71.66,10.44],[-72.11,9.82],[-71.69,9.07],[-71.3,9.13],[-71.08,9.35],[-71.05,9.71],[-71.39,10.26],[-71.55,10.78],[-71.47,10.96],[-69.89,11.44],[-69.82,11.67],[-70.19,11.62],[-70.29,11.89],[-70,12.18],[-69.63,11.48],[-68.83,11.43],[-68.4,11.16],[-68.14,10.49],[-66.99,10.61],[-66.25,10.63],[-65.85,10.26],[-65.13,10.07],[-64.85,10.1],[-63.86,10.56],[-64.3,10.64],[-63.5,10.64],[-62.7,10.75],[-61.88,10.74],[-62.38,10.55],[-62.91,10.53],[-62.52,10.18],[-62.32,9.78],[-62.12,9.98],[-61.59,9.89],[-60.79,9.36],[-61.05,9.1],[-61.25,8.6],[-61.62,8.6],[-61.3,8.41],[-60.8,8.59]]],[[[-53.37,-33.74],[-53.79,-34.38],[-54.17,-34.67],[-54.9,-34.93],[-55.67,-34.77],[-56.12,-34.91],[-56.85,-34.68],[-57.17,-34.45],[-57.83,-34.48],[-58.4,-33.91],[-58.36,-33.18],[-58.08,-32.89],[-58.2,-32.47],[-58.19,-31.92],[-57.81,-30.86],[-57.87,-30.59],[-57.61,-30.19],[-57.21,-30.28],[-56.83,-30.11],[-56.18,-30.63],[-56,-31.08],[-55.56,-30.88],[-55.26,-31.22],[-54.59,-31.49],[-54.22,-31.86],[-53.76,-32.06],[-53.6,-32.4],[-53.12,-32.74],[-53.53,-33.17],[-53.54,-33.62]]],[[[-66.13,18.45],[-65.63,18.38],[-65.97,17.98],[-67.2,17.99],[-67.16,18.5]]],[[[-58.85,-51.27],[-57.98,-51.39],[-57.84,-51.71],[-58.68,-51.94],[-58.65,-52.1],[-59.2,-52.02],[-59.07,-52.17],[-59.4,-52.31],[-59.65,-52.14],[-59.57,-51.92],[-59.06,-51.69]]],[[[-60.29,-51.46],[-59.39,-51.36],[-59.27,-51.43],[-59.92,-51.97],[-60.69,-52.19],[-60.96,-52.06],[-60.24,-51.77]]],[[[-54.16,5.36],[-54.45,5.01],[-54.35,4.05],[-53.99,3.59],[-54.19,3.18],[-54.2,2.82],[-54.62,2.33],[-54.98,2.6],[-55.73,2.41],[-55.94,2.52],[-56.13,2.3],[-55.91,2.04],[-56.02,1.84],[-56.48,1.94],[-56.71,2.04],[-57.21,2.88],[-57.3,3.38],[-57.55,3.35],[-57.83,3.68],[-58.06,4.17],[-57.71,4.99],[-57.33,5.02],[-57.2,5.55],[-56.97,5.99],[-55.94,5.8],[-55.83,5.96],[-54.83,5.99],[-54.05,5.81]]],[[[-69.96,-4.24],[-70.8,-4.17],[-70.97,-4.35],[-71.84,-4.5],[-72.89,-5.12],[-72.98,-5.63],[-73.24,-6.1],[-73.14,-6.47],[-73.76,-6.91],[-73.75,-7.34],[-74,-7.56],[-73.55,-8.35],[-72.97,-8.99],[-73.21,-9.41],[-72.38,-9.51],[-72.18,-10],[-71.24,-9.97],[-70.54,-9.44],[-70.64,-9.82],[-70.64,-11.01],[-69.58,-10.95],[-68.69,-12.5],[-68.98,-12.88],[-69.08,-13.68],[-68.88,-14.2],[-69.23,-14.6],[-69.37,-14.96],[-69.17,-15.24],[-69.42,-15.6],[-69.22,-16.15],[-68.91,-16.26],[-69.02,-16.64],[-69.63,-17.2],[-69.51,-17.51],[-69.85,-17.7],[-69.93,-18.21],[-70.42,-18.35],[-71.34,-17.68],[-71.53,-17.3],[-72.11,-17],[-72.47,-16.71],[-73.82,-16.15],[-74.15,-15.91],[-75.11,-15.41],[-75.53,-14.9],[-75.93,-14.63],[-76.38,-13.86],[-76.18,-13.52],[-76.83,-12.35],[-77.15,-12.06],[-77.22,-11.66],[-77.63,-11.29],[-77.74,-10.84],[-78.19,-10.09],[-78.45,-9.37],[-79.01,-8.21],[-79.38,-7.84],[-79.76,-7.07],[-80.11,-6.65],[-81.14,-6.06],[-80.88,-5.76],[-81.34,-4.67],[-81.28,-4.32],[-80.8,-3.73],[-80.33,-3.39],[-80.18,-3.88],[-80.51,-4.07],[-80.38,-4.46],[-80.14,-4.3],[-79.64,-4.46],[-79.33,-4.93],[-79.08,-4.99],[-78.69,-4.56],[-78.68,-4.33],[-78.35,-3.4],[-77.86,-2.98],[-76.68,-2.56],[-76.09,-2.13],[-75.57,-1.53],[-75.41,-.92],[-75.25,-.95],[-75.26,-.55],[-75.63,-.16],[-75.29,-.11],[-74.8,-.2],[-74.42,-.58],[-74.25,-.97],[-73.67,-1.25],[-73.5,-1.69],[-73.2,-1.83],[-73.15,-2.28],[-72.39,-2.43],[-71.75,-2.15],[-71.4,-2.33],[-70.92,-2.22],[-70.09,-2.66],[-70.07,-2.75],[-70.74,-3.78],[-70.34,-3.82]]],[[[-58.16,-20.16],[-57.83,-21],[-57.96,-22.11],[-56.94,-22.27],[-56.4,-22.09],[-55.85,-22.31],[-55.65,-22.81],[-55.42,-23.95],[-55.19,-24.02],[-54.63,-23.81],[-54.24,-24.05],[-54.47,-25.22],[-54.61,-25.58],[-54.68,-26.31],[-54.83,-26.65],[-55.56,-27.15],[-55.79,-27.42],[-56.07,-27.31],[-56.37,-27.54],[-57.39,-27.43],[-58.64,-27.2],[-58.19,-26.63],[-58.2,-26.38],[-57.57,-25.53],[-57.82,-25.14],[-58.37,-24.96],[-59.19,-24.56],[-59.89,-24.09],[-61.03,-23.75],[-61.93,-23.06],[-62.21,-22.61],[-62.65,-22.23],[-62.28,-21.07],[-62.28,-20.56],[-61.92,-20.06],[-61.76,-19.65],[-60.01,-19.3],[-59.09,-19.29],[-58.18,-19.82]]],[[[-77.37,8.66],[-77.48,8.5],[-77.21,8.03],[-77.54,7.57],[-77.7,7.69],[-77.9,7.23],[-78.17,7.54],[-78.42,8.06],[-78.12,8.38],[-79.09,9],[-79.44,9.01],[-79.75,8.6],[-80.37,8.29],[-80.46,8.08],[-80.01,7.5],[-80.44,7.27],[-80.84,7.22],[-81.16,7.85],[-81.22,7.62],[-81.5,7.72],[-81.73,8.14],[-82.23,8.31],[-82.68,8.32],[-82.88,8.07],[-83.02,8.32],[-82.92,8.74],[-82.73,8.92],[-82.94,9.06],[-82.94,9.45],[-82.57,9.58],[-82.24,9.03],[-81.36,8.78],[-80.84,8.89],[-80.13,9.21],[-79.58,9.6],[-78.5,9.41],[-78.08,9.24]]],[[[-83.16,14.99],[-83.3,14.8],[-83.19,14.34],[-83.41,14],[-83.57,13.32],[-83.58,12.67],[-83.75,12.5],[-83.68,12.02],[-83.83,11.86],[-83.65,11.64],[-83.87,11.3],[-83.64,10.92],[-83.81,10.74],[-84.17,10.78],[-84.35,10.98],[-84.91,10.95],[-85.59,11.19],[-85.74,11.06],[-86.47,11.74],[-86.76,12.16],[-87.67,12.9],[-87.34,12.98],[-87.06,12.99],[-86.71,13.31],[-86.73,13.76],[-86.33,13.77],[-86.04,14.05],[-85.79,13.85],[-85.37,14.22],[-84.98,14.75],[-84.54,14.63],[-83.87,14.79],[-83.54,14.98]]],[[[-77.26,18.46],[-76.35,18.15],[-76.21,17.91],[-76.85,17.97],[-77.2,17.71],[-77.77,17.88],[-78.22,18.45],[-77.87,18.52]]],[[[-83.16,14.99],[-83.54,14.98],[-83.87,14.79],[-84.54,14.63],[-84.98,14.75],[-85.37,14.22],[-85.79,13.85],[-86.04,14.05],[-86.33,13.77],[-86.73,13.76],[-86.71,13.31],[-87.06,12.99],[-87.34,12.98],[-87.49,13.35],[-87.81,13.4],[-87.72,13.81],[-88.15,13.99],[-88.45,13.85],[-89.06,14.33],[-89.36,14.42],[-89.22,14.87],[-88.98,15.14],[-88.23,15.73],[-87.62,15.91],[-86.91,15.76],[-86.36,15.78],[-85.78,16],[-85.48,15.9],[-84.97,15.99],[-84.56,15.8],[-84.26,15.82],[-83.76,15.22],[-83.65,15.37]]],[[[-71.78,19.72],[-71.66,19.13],[-71.74,18.73],[-72,18.6],[-71.76,18.34],[-71.77,18.04],[-72.06,18.23],[-72.88,18.15],[-73.38,18.25],[-73.89,18.04],[-74.48,18.45],[-74.23,18.66],[-72.79,18.44],[-72.35,18.67],[-72.81,19.07],[-72.7,19.44],[-73.4,19.66],[-73.32,19.86],[-72.88,19.93],[-72.22,19.74]]],[[[-60.74,5.2],[-61.38,5.91],[-61.13,6.21],[-61.14,6.69],[-60.72,6.77],[-60.32,7.13],[-60.63,7.21],[-60.72,7.5],[-60.51,7.81],[-60.03,8.05],[-59.83,8.31],[-60.02,8.55],[-59.2,8.07],[-58.48,7.33],[-58.61,6.5],[-58.42,6.85],[-57.98,6.79],[-57.54,6.33],[-57.23,6.18],[-57.2,5.55],[-57.33,5.02],[-57.71,4.99],[-58.06,4.17],[-57.83,3.68],[-57.55,3.35],[-57.3,3.38],[-57.21,2.88],[-56.71,2.04],[-56.48,1.94],[-56.84,1.88],[-57.12,2.01],[-57.6,1.7],[-58.34,1.59],[-58.51,1.29],[-58.86,1.2],[-59.23,1.38],[-59.76,1.9],[-59.76,2.27],[-59.99,2.69],[-59.86,3.59],[-59.55,3.93],[-59.7,4.38],[-60.11,4.51],[-59.99,5.08],[-60.14,5.24]]],[[[-92.23,14.54],[-92.08,15.07],[-92.19,15.32],[-91.74,16.07],[-90.45,16.07],[-90.42,16.39],[-91.41,17.26],[-90.99,17.25],[-90.99,17.82],[-89.16,17.82],[-89.24,15.89],[-88.89,15.89],[-88.6,15.95],[-88.23,15.73],[-88.98,15.14],[-89.22,14.87],[-89.36,14.42],[-90.1,13.83],[-90.1,13.74],[-90.61,13.93],[-91.15,13.93],[-91.82,14.23]]],[[[-89.36,14.42],[-89.06,14.33],[-88.45,13.85],[-88.15,13.99],[-87.72,13.81],[-87.81,13.4],[-87.93,13.18],[-88.87,13.28],[-89.28,13.48],[-89.8,13.56],[-90.1,13.74],[-90.1,13.83]]],[[[-75.29,-.11],[-75.63,-.16],[-75.26,-.55],[-75.25,-.95],[-75.41,-.92],[-75.57,-1.53],[-76.09,-2.13],[-76.68,-2.56],[-77.86,-2.98],[-78.35,-3.4],[-78.68,-4.33],[-78.69,-4.56],[-79.08,-4.99],[-79.33,-4.93],[-79.64,-4.46],[-80.14,-4.3],[-80.38,-4.46],[-80.51,-4.07],[-80.18,-3.88],[-80.33,-3.39],[-79.92,-3.09],[-79.73,-2.58],[-80.01,-2.35],[-80.29,-2.71],[-80.96,-2.19],[-80.77,-2.08],[-80.8,-1.38],[-80.9,-1.08],[-80.55,-.85],[-80.48,-.37],[-80.14,-.01],[-80.02,.41],[-80.09,.79],[-79.74,.98],[-78.9,1.21],[-78.86,1.46],[-78.31,1.05],[-77.47,.64],[-77.42,.42],[-76.5,.23],[-76.31,.45],[-75.88,.15]]],[[[-71.77,18.04],[-71.76,18.34],[-72,18.6],[-71.74,18.73],[-71.66,19.13],[-71.78,19.72],[-71.56,19.9],[-70.95,19.91],[-70.13,19.64],[-69.96,19.67],[-69.74,19.3],[-69.32,19.33],[-69.62,19.12],[-68.68,18.9],[-68.34,18.61],[-68.72,18.22],[-68.94,18.41],[-69.77,18.44],[-70.18,18.25],[-70.65,18.34],[-71.03,18.27],[-71.39,17.65]]],[[[-81.84,23.16],[-81.18,23.06],[-80.65,23.1],[-79.68,22.74],[-79.27,22.41],[-78.69,22.37],[-77.64,21.8],[-77.5,21.87],[-76.65,21.28],[-75.6,20.99],[-75.64,20.73],[-74.96,20.67],[-74.17,20.29],[-74.25,20.08],[-75.12,19.9],[-76.16,19.99],[-77.72,19.86],[-77.21,20.3],[-77.23,20.64],[-78,20.71],[-78.49,21.05],[-78.64,21.51],[-79.27,21.56],[-80.23,21.87],[-80.5,22.06],[-80.96,22.05],[-81.82,22.2],[-82.08,22.39],[-81.76,22.47],[-81.9,22.68],[-82.74,22.69],[-83.38,22.22],[-83.93,22.15],[-84.03,21.94],[-84.5,21.78],[-84.33,22.07],[-84.36,22.38],[-84.04,22.67],[-83.26,22.97],[-82.1,23.19]]],[[[-82.57,9.58],[-82.94,9.45],[-82.94,9.06],[-82.73,8.92],[-82.92,8.74],[-83.02,8.32],[-82.88,8.07],[-83.16,8.59],[-83.47,8.71],[-83.29,8.41],[-83.74,8.61],[-83.64,9.03],[-83.9,9.28],[-84.66,9.65],[-84.71,9.9],[-85.26,10.26],[-84.89,9.82],[-85.11,9.58],[-85.63,9.9],[-85.83,10.4],[-85.67,10.74],[-85.91,10.9],[-85.74,11.06],[-85.59,11.19],[-84.91,10.95],[-84.35,10.98],[-84.17,10.78],[-83.81,10.74],[-83.64,10.92],[-83.45,10.47],[-82.78,9.67]]],[[[-71.32,11.86],[-71.96,11.67],[-72.25,11.2],[-72.45,11.11],[-72.87,10.49],[-73.01,9.79],[-73.36,9.23],[-72.8,9.11],[-72.66,8.63],[-72.42,8.38],[-72.47,7.52],[-71.89,6.99],[-71.01,6.99],[-70.66,7.08],[-70.09,6.94],[-69.43,6.12],[-67.57,6.24],[-67.44,6.03],[-67.83,5.27],[-67.86,4.51],[-67.66,3.86],[-67.31,3.42],[-67.83,2.89],[-67.21,2.39],[-66.88,1.22],[-67.09,1.21],[-67.09,1.62],[-67.35,2.09],[-67.5,2.11],[-68.18,1.72],[-69.85,1.71],[-69.85,1.06],[-69.36,1.06],[-69.15,.64],[-69.47,.73],[-70.05,.58],[-70.07,-.14],[-69.67,-.48],[-69.4,-1.2],[-69.96,-4.24],[-70.34,-3.82],[-70.74,-3.78],[-70.07,-2.75],[-70.09,-2.66],[-70.92,-2.22],[-71.4,-2.33],[-71.75,-2.15],[-72.39,-2.43],[-73.15,-2.28],[-73.2,-1.83],[-73.5,-1.69],[-73.67,-1.25],[-74.25,-.97],[-74.42,-.58],[-74.8,-.2],[-75.29,-.11],[-75.88,.15],[-76.31,.45],[-76.5,.23],[-77.42,.42],[-77.47,.64],[-78.31,1.05],[-78.86,1.46],[-79.03,1.62],[-78.79,1.85],[-78.58,1.77],[-78.62,2.31],[-78.12,2.49],[-77.67,2.88],[-77.08,3.91],[-77.36,3.94],[-77.41,4.25],[-77.29,4.72],[-77.4,5.42],[-77.54,5.54],[-77.25,5.78],[-77.47,6.18],[-77.36,6.5],[-77.9,7.23],[-77.7,7.69],[-77.54,7.57],[-77.21,8.03],[-77.48,8.5],[-77.37,8.66],[-76.74,8],[-76.92,8.57],[-76.28,8.99],[-76.14,9.27],[-75.64,9.45],[-75.68,9.73],[-75.45,10.61],[-74.84,11.11],[-74.45,10.99],[-74.4,10.77],[-74.06,11.34],[-73.31,11.3],[-72.72,11.71],[-72.28,11.89],[-72.14,12.19],[-71.71,12.42],[-71.26,12.33],[-71.14,12.05]]],[[[-70.42,-18.35],[-69.93,-18.21],[-69.85,-17.7],[-69.51,-17.51],[-69.31,-17.94],[-69.09,-18.05],[-68.97,-18.97],[-68.46,-19.43],[-68.7,-19.72],[-68.6,-20.05],[-68.74,-20.46],[-68.5,-20.61],[-68.56,-20.9],[-68.2,-21.3],[-67.99,-22.06],[-67.88,-22.82],[-67.2,-22.82],[-67.01,-23],[-67.35,-24.03],[-68.25,-24.39],[-68.56,-24.84],[-68.38,-25.09],[-68.6,-25.49],[-68.41,-26.15],[-68.58,-26.52],[-68.34,-27.03],[-68.85,-27.15],[-69.17,-27.92],[-69.66,-28.41],[-69.83,-29.1],[-70.03,-29.32],[-69.93,-29.77],[-69.96,-30.36],[-70.16,-30.44],[-70.52,-31.15],[-70.58,-31.57],[-70.17,-32.47],[-70.02,-33.27],[-69.82,-33.28],[-69.85,-34.22],[-70.05,-34.3],[-70.29,-34.73],[-70.47,-35.33],[-70.4,-36.06],[-71.06,-36.52],[-71.19,-36.84],[-71.12,-37.12],[-71.17,-37.76],[-71.03,-38.04],[-70.95,-38.74],[-71.43,-38.98],[-71.54,-39.6],[-71.82,-40.18],[-71.7,-40.34],[-71.93,-40.69],[-71.91,-41.65],[-71.76,-42.1],[-72.12,-42.3],[-72.15,-42.99],[-71.78,-43.17],[-71.91,-43.44],[-71.68,-43.93],[-71.82,-44.38],[-71.21,-44.44],[-71.26,-44.76],[-71.96,-44.79],[-71.35,-45.23],[-71.75,-45.58],[-71.63,-45.95],[-71.88,-46.16],[-71.73,-46.71],[-71.94,-46.83],[-71.91,-47.2],[-72.34,-47.49],[-72.52,-47.88],[-72.36,-48.37],[-72.61,-48.52],[-72.61,-48.79],[-72.98,-48.98],[-73.14,-49.3],[-73.46,-49.31],[-73.58,-49.58],[-73.5,-50.12],[-73.15,-50.74],[-72.51,-50.61],[-72.28,-50.91],[-72.41,-51.54],[-71.92,-51.99],[-69.96,-52.01],[-68.46,-52.29],[-68.44,-52.36],[-69.24,-52.21],[-69.62,-52.46],[-70.8,-52.77],[-70.95,-53.23],[-70.99,-53.78],[-71.3,-53.88],[-72.18,-53.63],[-72.3,-53.25],[-71.74,-53.23],[-71.16,-52.85],[-71.39,-52.76],[-72.46,-53.25],[-72.55,-53.46],[-73.05,-53.24],[-72.68,-52.75],[-71.51,-52.61],[-72.64,-52.53],[-73.12,-53.07],[-73.64,-52.84],[-73.24,-52.71],[-74.01,-52.64],[-74.3,-52.12],[-73.83,-52.23],[-73.68,-52.08],[-73.14,-52.13],[-72.69,-51.99],[-72.49,-51.76],[-73.38,-52.07],[-73.65,-51.86],[-74.19,-51.68],[-73.93,-51.62],[-73.9,-51.33],[-74.12,-51.2],[-74.81,-51.06],[-75.09,-50.68],[-74.68,-50.66],[-74.64,-50.36],[-74.19,-50.78],[-73.85,-50.94],[-73.75,-50.54],[-73.98,-50.83],[-74.18,-50.49],[-74.63,-50.19],[-74.34,-49.98],[-74.02,-50.02],[-74.32,-49.78],[-74.29,-49.6],[-73.89,-49.62],[-74.37,-49.4],[-74.34,-48.6],[-74.58,-48],[-73.61,-47.99],[-73.72,-47.66],[-73.94,-47.93],[-74.35,-47.94],[-74.66,-47.7],[-74.16,-47.18],[-74.31,-46.79],[-74.51,-46.89],[-75.15,-46.6],[-75.66,-46.61],[-74.93,-46.16],[-75.07,-45.88],[-74.16,-45.77],[-74.04,-45.42],[-73.82,-45.45],[-74.08,-46.13],[-73.69,-45.86],[-73.81,-46.38],[-73.66,-46.3],[-73.59,-45.78],[-73.73,-45.48],[-73.2,-45.35],[-73.45,-45.24],[-73.36,-44.98],[-72.74,-44.73],[-72.66,-44.44],[-73.27,-44.17],[-73,-43.63],[-73.1,-43.46],[-72.88,-43.05],[-72.78,-42.3],[-72.43,-42.43],[-72.5,-41.98],[-72.82,-41.91],[-72.67,-41.66],[-73.01,-41.54],[-73.24,-41.78],[-73.73,-41.74],[-73.96,-41.12],[-73.67,-40.08],[-73.41,-39.79],[-73.23,-39.22],[-73.48,-38.62],[-73.46,-38.04],[-73.66,-37.7],[-73.6,-37.19],[-73.22,-37.17],[-73.12,-36.69],[-72.87,-36.39],[-72.63,-35.59],[-72.22,-35.1],[-72,-34.17],[-71.66,-33.65],[-71.74,-33.09],[-71.59,-32.97],[-71.42,-32.39],[-71.71,-30.76],[-71.67,-30.33],[-71.4,-30.14],[-71.31,-29.65],[-71.52,-28.93],[-71.19,-28.38],[-71.05,-27.73],[-70.65,-26.33],[-70.71,-25.78],[-70.44,-25.17],[-70.57,-24.64],[-70.49,-23.78],[-70.39,-23.57],[-70.59,-23.37],[-70.56,-23.06],[-70.33,-22.85],[-70.09,-21.49],[-70.2,-20.73],[-70.16,-19.71]]],[[[-68.63,-52.65],[-68.65,-54.85],[-69.49,-54.86],[-69.72,-54.71],[-70.5,-54.81],[-71.44,-54.62],[-71.61,-54.5],[-70.7,-54.35],[-70.87,-53.88],[-70.53,-53.63],[-70.38,-53.99],[-70.63,-54],[-70.17,-54.38],[-69.74,-54.31],[-69.25,-54.56],[-69.04,-54.41],[-69.99,-54.11],[-70.15,-53.76],[-69.35,-53.48],[-69.51,-53.34],[-70.09,-53.42],[-70.46,-53.21],[-69.5,-52.49],[-69.17,-52.67]]],[[[-73.77,-43.35],[-74.12,-43.36],[-74.37,-43.19],[-74.21,-42.88],[-74.04,-41.8],[-73.53,-41.9],[-73.47,-42.47],[-73.79,-42.59],[-73.44,-42.94]]],[[[-74.48,-49.15],[-74.57,-49.99],[-74.76,-50.01],[-74.96,-49.53],[-75.07,-49.85],[-75.55,-49.79],[-75.31,-49.49],[-75.47,-49.36],[-75.09,-49.27],[-75.18,-49.08],[-74.79,-48.7],[-74.57,-48.76]]],[[[-72.92,-53.48],[-72.48,-53.59],[-72.2,-53.81],[-72.56,-54.07],[-72.96,-54.07],[-72.76,-53.86],[-73.31,-53.94],[-73.31,-53.73],[-73.85,-53.55],[-73.45,-53.41]]],[[[-69.7,-54.92],[-68.9,-55.02],[-68.46,-54.96],[-68.6,-55.13],[-68.28,-55.25],[-68.05,-55.64],[-68.89,-55.26],[-69.3,-55.17],[-69.41,-55.44],[-69.98,-55.15]]],[[[-73.73,-44.39],[-73.98,-44.49],[-73.73,-45.12],[-74.1,-45.32],[-74.62,-44.65],[-74.5,-44.47],[-74.1,-44.39],[-73.9,-44.14]]],[[[-66.88,1.22],[-66.3,.75],[-65.72,.98],[-65.55,.69],[-65.1,1.11],[-64.11,1.62],[-64.04,1.91],[-63.39,2.22],[-63.39,2.41],[-64.05,2.52],[-64.22,3.21],[-64.22,3.59],[-64.82,4.23],[-64.26,4.14],[-64.02,3.93],[-63.29,3.92],[-62.97,3.59],[-62.76,3.67],[-62.71,4.02],[-62.15,4.1],[-61,4.54],[-60.6,5],[-60.74,5.2],[-60.14,5.24],[-59.99,5.08],[-60.11,4.51],[-59.7,4.38],[-59.55,3.93],[-59.86,3.59],[-59.99,2.69],[-59.76,2.27],[-59.76,1.9],[-59.23,1.38],[-58.86,1.2],[-58.51,1.29],[-58.34,1.59],[-57.6,1.7],[-57.12,2.01],[-56.84,1.88],[-56.48,1.94],[-56.02,1.84],[-55.91,2.04],[-56.13,2.3],[-55.94,2.52],[-55.73,2.41],[-54.98,2.6],[-54.62,2.33],[-54.13,2.12],[-53.77,2.35],[-52.97,2.18],[-52.7,2.36],[-51.99,3.7],[-51.65,4.06],[-51.55,4.31],[-51.22,4.09],[-51.05,3.28],[-50.68,2.18],[-50.46,1.83],[-49.96,1.66],[-49.9,1.16],[-50.29,.84],[-50.82,.17],[-51.28,-.08],[-51.7,-.76],[-51.72,-1.02],[-52.02,-1.4],[-52.66,-1.55],[-51.95,-1.59],[-50.9,-.94],[-50.69,-1.76],[-50.4,-2.01],[-50,-1.83],[-49.72,-1.93],[-49.32,-1.73],[-49.52,-2.6],[-49.21,-1.92],[-48.71,-1.49],[-48.46,-1.61],[-48.45,-1.15],[-48.12,-.74],[-47.4,-.63],[-46.81,-.78],[-46.62,-.97],[-46.22,-1.03],[-45.46,-1.36],[-45.33,-1.72],[-45.08,-1.47],[-44.65,-1.75],[-44.44,-2.17],[-44.72,-3.14],[-44.44,-2.94],[-44.31,-2.54],[-44.11,-2.49],[-44.19,-2.81],[-43.93,-2.58],[-43.38,-2.38],[-42.94,-2.46],[-42.25,-2.79],[-41.88,-2.75],[-41.32,-2.94],[-40.47,-2.8],[-39.97,-2.86],[-38.48,-3.72],[-38.05,-4.22],[-37.18,-4.91],[-36.59,-5.1],[-35.98,-5.05],[-35.55,-5.13],[-35.24,-5.57],[-34.99,-6.39],[-34.81,-7.29],[-34.84,-7.97],[-35.16,-8.93],[-36.4,-10.48],[-36.94,-10.82],[-37.41,-11.5],[-37.69,-12.1],[-38.24,-12.84],[-38.5,-12.96],[-38.69,-12.62],[-38.85,-12.79],[-38.84,-13.15],[-39.09,-13.59],[-39.01,-14.1],[-39.06,-14.65],[-38.88,-15.86],[-39.22,-17.32],[-39.16,-17.7],[-39.49,-17.99],[-39.74,-18.64],[-39.7,-19.28],[-40,-19.74],[-40.39,-20.57],[-40.79,-20.91],[-41.05,-21.5],[-40.99,-21.92],[-41.12,-22.08],[-41.7,-22.31],[-41.98,-22.58],[-42.04,-22.95],[-42.96,-22.97],[-43.09,-22.72],[-43.22,-22.99],[-43.86,-22.91],[-44.64,-23.06],[-44.57,-23.27],[-44.95,-23.38],[-45.46,-23.8],[-45.97,-23.79],[-46.87,-24.24],[-47.88,-25],[-48.2,-25.42],[-48.4,-25.27],[-48.69,-25.49],[-48.4,-25.6],[-48.54,-25.82],[-48.68,-26.7],[-48.56,-27.2],[-48.62,-28.08],[-48.8,-28.58],[-49.27,-28.87],[-49.75,-29.36],[-50.04,-29.8],[-50.3,-30.43],[-50.62,-30.9],[-51.15,-31.48],[-52.04,-32.12],[-52.06,-31.83],[-51.68,-31.78],[-51.17,-31.34],[-51.16,-31.12],[-50.69,-30.7],[-50.65,-30.24],[-50.93,-30.37],[-51.18,-30.21],[-51.28,-30.75],[-51.46,-31.05],[-51.97,-31.38],[-52.2,-31.89],[-52.13,-32.17],[-52.34,-32.44],[-52.65,-33.14],[-53.37,-33.74],[-53.54,-33.62],[-53.53,-33.17],[-53.12,-32.74],[-53.6,-32.4],[-53.76,-32.06],[-54.22,-31.86],[-54.59,-31.49],[-55.26,-31.22],[-55.56,-30.88],[-56,-31.08],[-56.18,-30.63],[-56.83,-30.11],[-57.21,-30.28],[-57.61,-30.19],[-56.94,-29.59],[-55.73,-28.2],[-55.1,-27.87],[-54.83,-27.55],[-54.33,-27.42],[-53.84,-27.12],[-53.67,-26.23],[-53.89,-25.67],[-54.15,-25.52],[-54.61,-25.58],[-54.47,-25.22],[-54.24,-24.05],[-54.63,-23.81],[-55.19,-24.02],[-55.42,-23.95],[-55.65,-22.81],[-55.85,-22.31],[-56.4,-22.09],[-56.94,-22.27],[-57.96,-22.11],[-57.83,-21],[-58.16,-20.16],[-57.86,-19.98],[-58.13,-19.74],[-57.8,-19.08],[-57.57,-18.28],[-57.83,-17.51],[-58.39,-17.23],[-58.47,-16.65],[-58.34,-16.28],[-58.54,-16.33],[-60.18,-16.27],[-60.24,-15.48],[-60.58,-15.1],[-60.27,-15.09],[-60.3,-14.62],[-60.51,-13.79],[-61.08,-13.49],[-61.79,-13.53],[-62.17,-13.13],[-62.76,-13],[-63.07,-12.67],[-63.59,-12.52],[-64.42,-12.44],[-64.51,-12.25],[-64.99,-11.98],[-65.39,-11.25],[-65.44,-10.59],[-65.31,-10.25],[-65.4,-9.71],[-66.26,-9.83],[-66.73,-9.98],[-67.58,-10.51],[-68.07,-10.7],[-68.4,-11.02],[-69.58,-10.95],[-70.64,-11.01],[-70.64,-9.82],[-70.54,-9.44],[-71.24,-9.97],[-72.18,-10],[-72.38,-9.51],[-73.21,-9.41],[-72.97,-8.99],[-73.55,-8.35],[-74,-7.56],[-73.75,-7.34],[-73.76,-6.91],[-73.14,-6.47],[-73.24,-6.1],[-72.98,-5.63],[-72.89,-5.12],[-71.84,-4.5],[-70.97,-4.35],[-70.8,-4.17],[-69.96,-4.24],[-69.4,-1.2],[-69.67,-.48],[-70.07,-.14],[-70.05,.58],[-69.47,.73],[-69.15,.64],[-69.36,1.06],[-69.85,1.06],[-69.85,1.71],[-68.18,1.72],[-67.5,2.11],[-67.35,2.09],[-67.09,1.62],[-67.09,1.21]]],[[[-49.63,-.23],[-49.12,-.16],[-48.38,-.35],[-48.55,-.85],[-48.93,-1.48],[-49.51,-1.51],[-49.8,-1.79],[-50.51,-1.79],[-50.78,-1.01],[-50.65,-.27],[-50.25,-.12]]],[[[-69.51,-17.51],[-69.63,-17.2],[-69.02,-16.64],[-68.91,-16.26],[-69.22,-16.15],[-69.42,-15.6],[-69.17,-15.24],[-69.37,-14.96],[-69.23,-14.6],[-68.88,-14.2],[-69.08,-13.68],[-68.98,-12.88],[-68.69,-12.5],[-69.58,-10.95],[-68.4,-11.02],[-68.07,-10.7],[-67.58,-10.51],[-66.73,-9.98],[-66.26,-9.83],[-65.4,-9.71],[-65.31,-10.25],[-65.44,-10.59],[-65.39,-11.25],[-64.99,-11.98],[-64.51,-12.25],[-64.42,-12.44],[-63.59,-12.52],[-63.07,-12.67],[-62.76,-13],[-62.17,-13.13],[-61.79,-13.53],[-61.08,-13.49],[-60.51,-13.79],[-60.3,-14.62],[-60.27,-15.09],[-60.58,-15.1],[-60.24,-15.48],[-60.18,-16.27],[-58.54,-16.33],[-58.34,-16.28],[-58.47,-16.65],[-58.39,-17.23],[-57.83,-17.51],[-57.57,-18.28],[-57.8,-19.08],[-58.13,-19.74],[-57.86,-19.98],[-58.16,-20.16],[-58.18,-19.82],[-59.09,-19.29],[-60.01,-19.3],[-61.76,-19.65],[-61.92,-20.06],[-62.28,-20.56],[-62.28,-21.07],[-62.65,-22.23],[-62.84,-22],[-63.82,-22],[-63.97,-22.07],[-64.32,-22.83],[-64.6,-22.23],[-65.06,-22.1],[-65.77,-22.1],[-66.22,-21.8],[-66.36,-22.11],[-66.71,-22.22],[-67.2,-22.82],[-67.88,-22.82],[-67.99,-22.06],[-68.2,-21.3],[-68.56,-20.9],[-68.5,-20.61],[-68.74,-20.46],[-68.6,-20.05],[-68.7,-19.72],[-68.46,-19.43],[-68.97,-18.97],[-69.09,-18.05],[-69.31,-17.94]]],[[[-89.16,17.82],[-88.81,17.96],[-88.52,18.45],[-88.3,18.47],[-88.1,18.12],[-88.27,17.61],[-88.31,16.63],[-88.7,16.25],[-88.89,15.89],[-89.24,15.89]]],[[[-57.61,-30.19],[-57.87,-30.59],[-57.81,-30.86],[-58.19,-31.92],[-58.2,-32.47],[-58.17,-32.96],[-58.42,-33.11],[-58.55,-33.66],[-58.39,-34.19],[-58.52,-34.3],[-58.28,-34.68],[-57.3,-35.19],[-57.16,-35.51],[-57.35,-35.72],[-57.26,-36.14],[-56.7,-36.43],[-56.67,-36.85],[-57.09,-37.45],[-57.4,-37.75],[-57.55,-38.09],[-58.18,-38.44],[-59.83,-38.84],[-61.11,-38.99],[-61.6,-39],[-62.38,-38.85],[-62.3,-39.24],[-62.05,-39.37],[-62.13,-39.83],[-62.29,-39.89],[-62.39,-40.46],[-62.25,-40.67],[-62.39,-40.89],[-62.96,-41.11],[-63.77,-41.15],[-64.85,-40.81],[-65.13,-40.88],[-65.02,-41.57],[-65.06,-41.97],[-64.51,-42.27],[-64.57,-42.42],[-64.1,-42.39],[-64.23,-42.22],[-63.79,-42.11],[-63.6,-42.41],[-63.69,-42.81],[-64.13,-42.86],[-64.32,-42.57],[-64.65,-42.53],[-65.03,-42.76],[-64.32,-42.97],[-64.99,-43.29],[-65.28,-43.63],[-65.24,-44.05],[-65.36,-44.48],[-65.65,-44.66],[-65.64,-45.01],[-66.19,-44.97],[-66.94,-45.26],[-67.56,-45.97],[-67.56,-46.35],[-66.78,-47.01],[-66,-47.09],[-65.74,-47.35],[-65.93,-47.83],[-65.81,-47.94],[-66.39,-48.34],[-67.03,-48.63],[-67.69,-49.25],[-67.78,-49.86],[-68.26,-50.1],[-68.67,-49.75],[-68.42,-50.16],[-68.94,-50.38],[-69.2,-50.99],[-69.06,-51.55],[-68.4,-52.31],[-68.44,-52.36],[-68.46,-52.29],[-69.96,-52.01],[-71.92,-51.99],[-72.41,-51.54],[-72.28,-50.91],[-72.51,-50.61],[-73.15,-50.74],[-73.5,-50.12],[-73.58,-49.58],[-73.46,-49.31],[-73.14,-49.3],[-72.98,-48.98],[-72.61,-48.79],[-72.61,-48.52],[-72.36,-48.37],[-72.52,-47.88],[-72.34,-47.49],[-71.91,-47.2],[-71.94,-46.83],[-71.73,-46.71],[-71.88,-46.16],[-71.63,-45.95],[-71.75,-45.58],[-71.35,-45.23],[-71.96,-44.79],[-71.26,-44.76],[-71.21,-44.44],[-71.82,-44.38],[-71.68,-43.93],[-71.91,-43.44],[-71.78,-43.17],[-72.15,-42.99],[-72.12,-42.3],[-71.76,-42.1],[-71.91,-41.65],[-71.93,-40.69],[-71.7,-40.34],[-71.82,-40.18],[-71.54,-39.6],[-71.43,-38.98],[-70.95,-38.74],[-71.03,-38.04],[-71.17,-37.76],[-71.12,-37.12],[-71.19,-36.84],[-71.06,-36.52],[-70.4,-36.06],[-70.47,-35.33],[-70.29,-34.73],[-70.05,-34.3],[-69.85,-34.22],[-69.82,-33.28],[-70.02,-33.27],[-70.17,-32.47],[-70.58,-31.57],[-70.52,-31.15],[-70.16,-30.44],[-69.96,-30.36],[-69.93,-29.77],[-70.03,-29.32],[-69.83,-29.1],[-69.66,-28.41],[-69.17,-27.92],[-68.85,-27.15],[-68.34,-27.03],[-68.58,-26.52],[-68.41,-26.15],[-68.6,-25.49],[-68.38,-25.09],[-68.56,-24.84],[-68.25,-24.39],[-67.35,-24.03],[-67.01,-23],[-67.2,-22.82],[-66.71,-22.22],[-66.36,-22.11],[-66.22,-21.8],[-65.77,-22.1],[-65.06,-22.1],[-64.6,-22.23],[-64.32,-22.83],[-63.97,-22.07],[-63.82,-22],[-62.84,-22],[-62.65,-22.23],[-62.21,-22.61],[-61.93,-23.06],[-61.03,-23.75],[-59.89,-24.09],[-59.19,-24.56],[-58.37,-24.96],[-57.82,-25.14],[-57.57,-25.53],[-58.2,-26.38],[-58.19,-26.63],[-58.64,-27.2],[-57.39,-27.43],[-56.37,-27.54],[-56.07,-27.31],[-55.79,-27.42],[-55.56,-27.15],[-54.83,-26.65],[-54.68,-26.31],[-54.61,-25.58],[-54.15,-25.52],[-53.89,-25.67],[-53.67,-26.23],[-53.84,-27.12],[-54.33,-27.42],[-54.83,-27.55],[-55.1,-27.87],[-55.73,-28.2],[-56.94,-29.59]]],[[[-68.65,-54.85],[-68.63,-52.65],[-68.34,-52.9],[-68.49,-53.26],[-68.14,-53.32],[-68.01,-53.56],[-67.29,-54.05],[-66.24,-54.53],[-65.18,-54.68],[-65.35,-54.88],[-66.51,-55.03],[-66.93,-54.92],[-68.22,-54.82]]]],rest:[[[[31.29,-22.4],[29.36,-22.19],[28.99,-21.78],[28.05,-21.57],[27.7,-20.53],[26.17,-19.54],[25.26,-17.79],[26.78,-18.04],[27.93,-16.9],[28.76,-16.53],[29.49,-15.7],[30.4,-15.64],[30.44,-15.99],[31.24,-16.02],[32.95,-16.71],[33,-18.31],[32.72,-18.83],[33.01,-19.87],[32.37,-21.33]]],[[[30.4,-15.64],[29.49,-15.7],[28.76,-16.53],[27.93,-16.9],[26.78,-18.04],[25.26,-17.79],[24.27,-17.48],[23.38,-17.64],[22.15,-16.6],[21.98,-15.95],[21.98,-13],[23.96,-12.99],[23.97,-10.87],[24.33,-11.37],[25.32,-11.24],[25.35,-11.62],[26.95,-11.9],[28.36,-12.48],[29.01,-13.37],[29.8,-13.39],[29.8,-12.15],[29.06,-12.35],[28.36,-11.48],[28.64,-10.67],[28.4,-9.22],[28.97,-8.46],[30.75,-8.19],[31.94,-9.05],[32.92,-9.41],[33.66,-10.59],[33.26,-10.89],[33.4,-12.49],[33.02,-12.63],[32.67,-13.61],[33.2,-14.01],[30.23,-14.99]]],[[[53.08,16.65],[52.33,16.29],[52.22,15.66],[51.6,15.34],[49.35,14.64],[48.67,14.05],[45.66,13.34],[45.04,12.82],[43.93,12.62],[43.48,12.84],[42.72,15.65],[42.8,16.37],[43.19,17.36],[45.15,17.43],[47.44,17.11],[48.17,18.16],[49.19,18.62],[51.98,19]]],[[[107.97,21.51],[107.16,20.95],[106.68,21],[106.52,20.29],[105.98,19.94],[105.62,18.97],[107.18,16.9],[108.03,16.33],[108.82,15.38],[109.3,13.86],[108.99,11.34],[106.79,10.12],[106.38,9.56],[104.77,8.6],[105.09,9.9],[104.43,10.41],[105.02,10.89],[105.76,10.99],[106,11.76],[107.39,12.26],[107.61,13.44],[107.33,14.13],[107.52,14.7],[107.4,16.04],[104.72,18.8],[103.9,19.34],[104.93,20.02],[104.05,20.94],[103.1,20.89],[102.13,22.38],[102.43,22.73],[103.01,22.45],[103.91,22.54],[105.27,23.34],[105.84,22.92],[106.78,22.78],[106.66,21.98]]],[[[70.95,42.25],[70.18,41.57],[71.41,41.14],[73.11,40.79],[71.69,40.15],[70.96,40.24],[70.38,40.45],[70.44,41.02],[69.71,40.66],[68.46,39.54],[67.72,39.62],[67.35,39.24],[68.1,38.96],[68.29,38.03],[67.76,37.17],[66.52,37.35],[66.63,37.93],[65.61,38.24],[62.65,39.86],[61.9,41.09],[60.45,41.22],[59.86,42.29],[58.59,42.78],[56.97,41.86],[57.02,41.26],[55.98,41.32],[55.98,44.99],[58.45,45.54],[61.01,44.39],[61.99,43.49],[64.91,43.71],[65.8,42.88],[66.1,42.99],[66.01,42],[66.5,41.99],[66.81,41.14],[67.93,41.2],[68.6,40.66],[69.06,41.37]]],[[[-2.67,51.62],[-3.29,51.39],[-5.26,51.88],[-3.98,52.54],[-4.11,53.22],[-3.17,53.39],[-2.87,54.18],[-3.96,54.78],[-5.14,54.86],[-4.68,55.5],[-4.84,56.05],[-5.77,55.39],[-5.19,56.76],[-6.13,56.72],[-5.56,57.23],[-5.61,57.88],[-5.16,57.88],[-5.07,58.52],[-3.05,58.63],[-4.13,57.58],[-2.08,57.7],[-1.78,57.49],[-2.65,56.32],[-1.65,55.57],[-1.29,54.77],[-.08,54.12],[.35,53.16],[1.75,52.47],[.69,51.39],[1.4,51.18],[.2,50.76],[-1.42,50.9],[-2.04,50.6],[-3.4,50.63],[-5.23,50.02],[-5.34,50.25],[-4.19,51.19],[-3.14,51.21]]],[[[-6.22,54.09],[-7.05,54.41],[-7.36,54.12],[-8.12,54.41],[-7.22,55.09],[-6.13,55.22],[-5.61,54.27]]],[[[56.3,25.65],[56.39,24.98],[55.8,24.87],[55.19,22.7],[52.56,22.93],[51.57,24.29],[51.91,23.99],[53.89,24.08],[56.08,26.06]]],[[[38.21,47.09],[35.83,46.62],[34.85,46.19],[35,45.73],[33.59,46.1],[31.78,46.32],[32.58,46.62],[30.8,46.55],[30.22,45.87],[29.6,45.68],[29.71,45.26],[28.21,45.45],[29.15,46.53],[29.84,46.35],[29.88,46.83],[29.16,47.46],[29.09,47.98],[27.55,48.48],[26.62,48.26],[24.89,47.72],[23.14,48.09],[22.88,47.95],[22.13,48.41],[22.54,49.07],[22.65,49.54],[24.1,50.84],[23.6,51.52],[24.36,51.87],[25.93,51.91],[27.27,51.61],[29.14,51.62],[29.35,51.38],[30.53,51.6],[30.98,52.05],[31.76,52.1],[33.73,52.34],[34.4,51.78],[34.23,51.24],[35.06,51.2],[35.41,50.54],[36.62,50.21],[37.42,50.41],[40.03,49.6],[39.68,49.01],[39.96,48.27],[39.74,47.84],[38.29,47.56]]],[[[33.9,-1],[30.51,-1.07],[29.58,-1.39],[29.94,.82],[31.25,2.04],[30.73,2.46],[30.84,3.49],[31.15,3.79],[32.16,3.53],[33.49,3.76],[33.98,4.22],[34.9,2.48],[34.97,1.64],[33.94,.17]]],[[[55.98,41.32],[57.02,41.26],[56.97,41.86],[58.59,42.78],[59.86,42.29],[60.45,41.22],[61.9,41.09],[62.65,39.86],[65.61,38.24],[66.63,37.93],[66.52,37.35],[65.76,37.57],[64.82,37.13],[64.51,36.34],[63.11,35.82],[62.31,35.17],[61.26,35.62],[61.12,36.64],[60.34,36.64],[59.3,37.51],[56.44,38.25],[55.08,37.9],[53.92,37.34],[53.89,38.86],[53.16,39.27],[53.49,39.91],[52.9,39.91],[52.94,41.04],[53.76,40.67],[54.71,40.89],[53.85,42.09],[52.97,41.98],[52.86,41.21],[52.49,41.78],[54.12,42.33],[55.55,41.26]]],[[[41.51,41.52],[42.79,41.56],[43.44,41.11],[43.71,40.17],[44.77,39.7],[44.82,39.65],[44.02,39.38],[44.43,38.36],[44.21,37.91],[44.76,37.14],[42.77,37.37],[42.36,37.11],[40.71,37.1],[39.36,36.68],[38.19,36.9],[37.43,36.64],[36.66,36.8],[36.64,36.23],[35.89,35.92],[36.05,36.91],[35.39,36.57],[34.6,36.78],[33.69,36.18],[32.79,36.04],[31.35,36.8],[30.65,36.87],[30.39,36.24],[29.69,36.16],[29.04,36.69],[27.53,37.16],[27.23,37.98],[26.29,38.28],[27.1,38.41],[26.68,39.29],[26.11,39.47],[26.74,40.4],[29.05,40.42],[29.85,40.74],[29.32,41.23],[31.25,41.11],[32.3,41.73],[33.38,42.02],[34.75,41.96],[36.05,41.68],[36.51,41.26],[38.38,40.93],[39.43,41.11],[40.26,40.96]]],[[[28.01,41.97],[28.78,40.97],[27.5,40.97],[26.79,40.63],[26.04,40.73],[26.62,41.4],[26.32,41.72],[27.29,42.08]]],[[[11.5,33.18],[11.5,32.41],[10.11,31.46],[10.22,30.78],[9.52,30.23],[9.05,32.07],[7.73,33.27],[7.52,34.08],[8.39,35.2],[8.21,36.49],[8.58,36.94],[9.69,37.34],[10.41,36.73],[11.13,36.87],[10.52,36.32],[11.12,35.24],[10.06,34.21],[10.16,33.85]]],[[[.9,10.99],[.77,10.39],[1.33,10],[1.6,9.05],[1.62,6.22],[1.19,6.09],[.52,6.85],[.69,8.3],[.23,9.46],[.38,10.29],[-.07,11.12]]],[[[125.07,-9.51],[124.92,-8.94],[125.81,-8.49],[127.3,-8.42]]],[[[100.12,20.32],[100.63,19.5],[101.21,19.55],[101.29,18.98],[100.91,17.58],[102.15,18.2],[102.72,17.89],[103.29,18.41],[104.05,18.22],[104.82,17.3],[104.75,16.65],[105.62,15.7],[105.48,14.53],[105.18,14.35],[103.2,14.33],[102.32,13.54],[102.93,11.71],[101.72,12.69],[100.86,12.72],[100.96,13.43],[100.02,13.35],[99.99,12.17],[99.16,10.32],[99.4,9.21],[99.72,9.31],[100.28,8.27],[100.42,7.19],[101.5,6.86],[102.1,6.24],[101.11,5.64],[101.05,6.24],[100.12,6.44],[99.05,7.89],[98.23,8.54],[98.7,10.19],[98.76,10.66],[99.61,11.78],[99.11,13.1],[99.14,13.72],[98.25,14.81],[98.82,16.18],[97.79,17.68],[97.75,18.62],[98.02,19.75],[98.92,19.77],[99.46,20.36]]],[[[32.92,-9.41],[31.94,-9.05],[30.75,-8.19],[30.31,-7.2],[29.71,-6.62],[29.34,-4.98],[29.4,-4.45],[29.72,-4.46],[30.79,-3.28],[30.56,-2.4],[30.81,-1.56],[30.51,-1.07],[33.9,-1],[37.64,-3.05],[37.8,-3.67],[39.22,-4.69],[38.87,-6.33],[39.52,-7.12],[39.3,-8.44],[39.78,-9.91],[40.46,-10.46],[39.99,-10.82],[37.37,-11.71],[35.79,-11.45],[34.96,-11.58],[34.6,-11.04],[34.48,-9.95]]],[[[67.76,37.17],[68.29,38.03],[68.1,38.96],[67.35,39.24],[67.72,39.62],[68.46,39.54],[69.71,40.66],[70.44,41.02],[70.38,40.45],[70.96,40.24],[69.31,39.97],[69.3,39.52],[71.47,39.6],[71.8,39.28],[73.63,39.45],[73.8,38.61],[74.75,38.51],[75.12,37.39],[74.89,37.23],[73.48,37.47],[71.8,36.69],[71.43,37.13],[71.55,37.93],[70.88,38.46],[70.25,37.66],[69.49,37.55],[68.07,36.95]]],[[[121.01,22.62],[120.84,21.92],[120.07,23.15],[120.13,23.65],[121.04,25.03],[121.93,24.97],[121.4,23.17]]],[[[35.89,35.92],[36.64,36.23],[36.66,36.8],[37.43,36.64],[38.19,36.9],[39.36,36.68],[40.71,37.1],[42.36,37.11],[41.42,36.51],[41.19,34.77],[40.69,34.33],[38.77,33.37],[36.82,32.32],[35.79,32.73],[35.87,33.43],[36.59,34.22],[35.98,34.63]]],[[[9.52,47.52],[9.53,47.27],[9.58,47.06],[10.45,46.87],[9.94,46.36],[9.26,46.48],[8.96,45.83],[8.37,46.45],[7.79,45.92],[7.02,45.93],[6.76,46.42],[6.06,46.43],[7,47.32],[7.62,47.59],[8.62,47.77]]],[[[11.39,59.04],[11.68,59.59],[12.49,60.11],[12.3,61],[12.88,61.35],[12.16,61.72],[12.3,62.28],[12,63.29],[12.66,63.94],[13.96,64.01],[13.65,64.58],[14.48,65.3],[14.54,66.13],[16.4,67.06],[16.13,67.43],[17.33,68.1],[17.92,67.97],[18.38,68.56],[19.97,68.36],[20.62,69.04],[22.78,68.39],[23.64,67.95],[23.47,67.45],[23.99,66.81],[23.7,66.48],[24.15,65.81],[22.37,65.84],[21.57,65.41],[21.14,64.81],[21.52,64.46],[20.76,63.87],[17.89,62.83],[17.2,61.72],[17.25,60.7],[17.96,60.59],[18.97,59.76],[18.29,59.11],[16.79,58.59],[16.53,57.07],[16,56.22],[14.72,56.13],[14.18,55.4],[12.89,55.41],[12.42,56.91],[11.27,58.48]]],[[[31.95,-25.96],[32.11,-26.84],[31.96,-27.31],[31.06,-27.11],[30.8,-26.41],[31.42,-25.75]]],[[[33.98,4.22],[33.49,3.76],[32.16,3.53],[31.15,3.79],[30.84,3.49],[29.68,4.59],[28.19,4.35],[27.4,5.11],[26.36,6.64],[25.19,7.52],[24.15,8.67],[24.53,8.89],[25.07,10.29],[25.8,10.42],[26.55,9.53],[27.88,9.6],[28.85,9.33],[30,10.28],[30.74,9.74],[31.22,9.8],[32.41,11.06],[32.07,12.01],[33.2,12.22],[33.17,10.85],[33.89,10.2],[34.08,9.46],[34.09,8.58],[33.23,8.4],[33.01,7.95],[33.67,7.67],[34.71,6.66],[35.27,5.49]]],[[[34.08,9.46],[33.89,10.2],[33.17,10.85],[33.2,12.22],[32.07,12.01],[32.41,11.06],[31.22,9.8],[30.74,9.74],[30,10.28],[28.85,9.33],[27.88,9.6],[26.55,9.53],[25.8,10.42],[25.07,10.29],[24.53,8.89],[24.15,8.67],[23.54,8.82],[23.65,9.82],[22.86,10.92],[22.35,12.66],[21.83,12.79],[22.23,13.33],[23.11,15.7],[23.98,15.78],[23.98,19.5],[23.98,20],[24.98,20],[24.98,22],[36.87,22],[37.21,21.19],[37.25,19.58],[37.47,18.82],[38.61,18],[38.22,17.56],[37.01,17.06],[36.43,15.13],[36.52,14.26],[36.11,12.73],[35.11,11.82],[34.93,10.86],[34.27,10.53]]],[[[79.98,9.81],[80.71,9.37],[81.37,8.43],[81.87,7.29],[81.64,6.43],[80.73,5.98],[80.1,6.15],[79.71,8.07],[80.07,9.1]]],[[[-1.79,43.41],[-1.48,43.07],[1.43,42.6],[1.7,42.5],[3.21,42.43],[3.25,41.94],[2.08,41.29],[1.03,41.06],[-.33,39.52],[.2,38.76],[-.65,38.15],[-.82,37.58],[-1.33,37.56],[-2.19,36.74],[-4.37,36.72],[-5.63,36.03],[-6.49,36.95],[-7.41,37.18],[-7.02,38.05],[-7.34,38.46],[-7,39.06],[-7.54,39.66],[-7.04,39.71],[-6.93,41.01],[-6.21,41.53],[-6.62,41.94],[-8.78,41.94],[-9.24,42.98],[-7.7,43.77],[-7.26,43.6],[-4.52,43.42],[-3.61,43.52]]],[[[126.63,37.78],[127.01,38.24],[128.04,38.31],[128.38,38.62],[129.34,37.27],[129.57,36.05],[129.21,35.18],[128.44,34.87],[127.71,34.96],[126.51,34.35],[126.29,35.15],[126.72,35.77],[126.49,36.69]]],[[[29.36,-22.19],[31.29,-22.4],[31.98,-24.46],[31.95,-25.96],[31.42,-25.75],[30.8,-26.41],[31.06,-27.11],[31.96,-27.31],[32.11,-26.84],[32.88,-26.85],[32.29,-28.62],[31.34,-29.38],[30.29,-30.97],[27.86,-33.05],[26.43,-33.76],[24.83,-34.17],[23.59,-33.99],[22.25,-34.07],[21.79,-34.37],[20.53,-34.46],[19.64,-34.75],[18.47,-33.89],[17.85,-32.83],[18.25,-32.65],[18.21,-31.74],[17.68,-31.02],[16.45,-28.62],[17.06,-28.03],[17.45,-28.7],[19.25,-28.9],[19.98,-28.45],[19.98,-24.78],[20.79,-25.92],[20.74,-26.85],[21.65,-26.85],[22.64,-26.07],[23.27,-25.27],[24.75,-25.82],[25.58,-25.61],[25.91,-24.75],[26.84,-24.24],[26.99,-23.7],[28.21,-22.69]],[[28.74,-30.1],[29.39,-29.27],[28.63,-28.58],[27.74,-28.94],[27.05,-29.66],[27.39,-30.32],[28.02,-30.64]]],[[[41.53,-1.7],[40.98,-.87],[40.96,2.81],[41.88,3.98],[44.03,4.95],[44.94,4.91],[47.98,8],[48.94,9.45],[48.94,11.26],[50.11,11.53],[50.79,11.98],[51.26,11.83],[50.82,9.43],[49.35,6.99],[49.05,6.17],[47.98,4.5],[46.05,2.47],[44.33,1.39],[41.98,-.97]]],[[[48.94,11.26],[48.94,9.45],[47.98,8],[46.92,8.03],[44.02,8.99],[43.48,9.38],[42.66,10.62],[42.92,11],[43.25,11.5],[44.39,10.43],[45.82,10.84],[46.56,10.75],[47.4,11.17]]],[[[22.54,49.07],[22.13,48.41],[20.49,48.53],[19.9,48.13],[17.76,47.77],[17.15,48.01],[16.95,48.6],[18.83,49.51],[19.76,49.2],[21.64,49.41]]],[[[16.52,46.5],[15.64,46.2],[15.34,45.47],[13.58,45.52],[13.72,45.59],[13.7,46.52],[14.5,46.42],[16.09,46.86]]],[[[-10.28,8.48],[-10.65,7.76],[-11.51,6.91],[-12.49,7.39],[-13.15,8.22],[-13.29,9.05],[-12.5,9.86],[-11.21,9.98]]],[[[22.7,44.24],[22.56,43.45],[22.98,43.19],[22.34,42.31],[21.56,42.25],[21.75,42.67],[20.76,43.26],[20.35,42.83],[19.19,43.53],[19.58,44.04],[19.01,44.87],[18.91,45.93],[20.24,46.11],[21.36,44.86]]],[[[-12.28,14.81],[-12.05,13.63],[-11.39,12.94],[-11.39,12.4],[-12.29,12.33],[-13.73,12.67],[-15.2,12.68],[-16.71,12.35],[-16.76,13.06],[-15.83,13.16],[-15.15,13.56],[-13.85,13.33],[-14.93,13.78],[-16.56,13.59],[-17.17,14.64],[-16.54,15.84],[-16.24,16.53],[-14.3,16.58],[-13.56,16.14]]],[[[51.98,19],[49.19,18.62],[48.17,18.16],[47.44,17.11],[45.15,17.43],[43.19,17.36],[42.8,16.37],[42.3,17.44],[41.75,17.88],[40.76,19.75],[39.61,20.52],[39.09,21.31],[39.01,22.77],[38.29,23.91],[37.54,24.29],[37.15,25.29],[35.18,28.04],[34.62,28.15],[34.95,29.35],[36.02,29.19],[36.75,29.87],[37.47,30],[37.98,30.5],[36.96,31.49],[39.14,32.13],[40.37,31.94],[42.08,31.08],[44.69,29.2],[46.53,29.1],[47.43,28.99],[47.67,28.53],[48.44,28.54],[48.8,27.72],[49.98,26.83],[50.03,26.11],[50.81,24.79],[51.27,24.61],[51.57,24.29],[52.56,22.93],[55.19,22.7],[55.64,22],[54.98,20]]],[[[29.58,-1.39],[30.51,-1.07],[30.81,-1.56],[30.56,-2.4],[29.01,-2.72],[28.86,-2.45]]],[[[130.69,42.3],[130.53,42.54],[131.26,43.38],[131.08,44.91],[131.85,45.33],[132.94,45.03],[133.86,46.25],[134.17,47.3],[134.75,47.71],[134.29,48.37],[132.56,47.77],[131,47.69],[130.55,48.86],[129.5,49.39],[128,49.57],[126.92,51.1],[126.31,52.4],[125.65,53.04],[123.61,53.55],[120.98,53.28],[120.1,52.79],[120.66,52.57],[120.68,51.97],[120.07,51.6],[119.16,50.41],[119.26,50.07],[117.87,49.51],[116.68,49.82],[115.27,49.95],[114.3,50.27],[113.06,49.62],[110.83,49.17],[108.61,49.32],[107.95,49.92],[106.71,50.31],[105.38,50.47],[103.63,50.14],[102.29,50.58],[102.11,51.35],[99.92,51.76],[98.89,52.12],[97.95,51.35],[98.28,50.53],[98.1,50.08],[97.21,49.73],[95.85,50.01],[94.61,50.02],[94.25,50.56],[92.35,50.86],[89.64,49.9],[89.01,49.47],[87.81,49.16],[87.32,49.09],[86.62,49.61],[85.21,49.66],[83.36,50.99],[82.49,50.73],[81.47,50.74],[80.88,51.28],[79.99,50.78],[78.48,52.64],[77.7,53.38],[76.57,53.94],[76.84,54.44],[74.45,53.65],[73.37,53.45],[73.68,53.93],[72.27,54.27],[71.09,54.21],[70.74,55.3],[70.18,55.16],[68.98,55.39],[67.69,54.87],[65.48,54.62],[61.93,53.95],[61.33,54.05],[60.98,53.62],[61.97,52.94],[61.05,52.97],[60.98,52.39],[60.06,51.98],[61.36,51.44],[61.39,50.86],[58.88,50.69],[58.36,51.06],[57.44,50.89],[56.49,51.02],[55.8,50.6],[54.64,51.01],[54.65,50.66],[53.34,51.48],[52.33,51.68],[51.35,51.47],[50.79,51.73],[50.25,51.29],[48.62,50.61],[48.84,50.01],[48.43,49.83],[47.71,50.38],[47.33,50.27],[46.8,49.37],[46.66,48.41],[47.29,47.74],[48.11,47.75],[49.23,46.34],[47.53,45.6],[46.76,44.66],[47.36,43.99],[47.46,43.03],[48.57,41.85],[47.86,41.21],[46.43,41.89],[45.73,42.48],[44.87,42.76],[43.96,42.57],[42.42,43.22],[40.65,43.53],[39.98,43.42],[38.72,44.29],[36.65,45.13],[37.65,45.38],[37.93,46],[38.49,46.09],[37.77,46.64],[39.29,47.11],[38.21,47.09],[38.29,47.56],[39.74,47.84],[39.96,48.27],[39.68,49.01],[40.03,49.6],[37.42,50.41],[36.62,50.21],[35.41,50.54],[35.06,51.2],[34.23,51.24],[34.4,51.78],[33.73,52.34],[31.76,52.1],[31.42,53.2],[32.7,53.34],[31.75,53.81],[30.8,54.78],[30.91,55.57],[28.15,56.14],[27.35,57.53],[27.75,57.84],[27.46,58.84],[28.01,59.48],[29.15,60],[28.51,60.68],[27.8,60.54],[29.25,61.29],[31.29,62.57],[31.53,62.89],[30,63.75],[30.5,64.02],[29.6,64.97],[29.9,66.09],[29.09,66.97],[29.98,67.69],[28.69,68.19],[28.96,69.02],[30.87,69.78],[31.98,69.95],[32.94,69.75],[32.38,69.48],[35.86,69.19],[37.73,68.69],[38.43,68.36],[40.97,67.71],[41.36,67.21],[40.52,66.45],[38.4,66.06],[35.51,66.4],[33.48,66.76],[32.93,67.09],[31.89,67.16],[34.79,65.86],[34.41,65.4],[34.87,64.56],[36.37,64],[37.44,63.81],[37.95,64.32],[37.18,64.41],[36.53,64.85],[36.88,65.17],[39.76,64.58],[40.44,64.78],[39.82,65.6],[42.21,66.52],[43.23,66.41],[44.11,66.01],[44.49,66.67],[43.85,67.19],[44.17,68.33],[43.4,68.61],[45.89,68.48],[46.69,67.85],[45.53,67.76],[44.94,67.35],[45.99,66.85],[47.66,66.98],[47.88,67.58],[50.84,68.35],[53.8,69],[53.93,68.44],[54.56,68.27],[56.04,68.65],[57.13,68.55],[59.06,69.01],[59.1,68.44],[60.93,68.99],[60.17,69.59],[61.02,69.85],[63.36,69.68],[67,68.87],[68.37,68.31],[69.14,68.95],[68.54,68.97],[68.01,69.48],[66.8,69.66],[67.29,70.74],[66.92,71.28],[68.27,71.68],[69.04,72.67],[69.64,72.9],[71.5,72.91],[72.81,72.69],[72.63,72.08],[71.87,71.46],[72.58,71.15],[72.47,70.28],[72.68,68.87],[73.55,68.57],[73.15,67.86],[71.55,66.76],[70.72,66.52],[69.88,66.85],[69.19,66.58],[71.92,66.25],[73.79,66.99],[74.77,67.77],[74.58,68.75],[76.46,68.98],[77.24,68.47],[77.18,67.78],[78,68.26],[77.65,68.9],[76,69.24],[73.98,69.11],[73.56,69.71],[74.34,70.58],[73.09,71.44],[73.67,71.85],[74.99,72.15],[74.79,72.81],[75.37,72.8],[75.74,72.3],[75.33,71.34],[77.59,71.17],[78.21,71.27],[76.31,71.6],[76.03,71.91],[78.23,71.95],[77.47,72.19],[79.42,72.38],[81.51,71.75],[82.99,71.75],[82.32,71.26],[82.26,70.54],[83.01,70.9],[83.07,70.28],[83.74,70.55],[83.15,71.1],[83.57,71.6],[82.18,72.24],[80.83,72.49],[80.58,73.57],[83.54,73.67],[86.59,73.89],[85.83,73.49],[87.12,73.62],[87.21,73.88],[85.79,74.65],[86.65,74.68],[87.67,75.13],[90.19,75.59],[93.55,75.85],[92.97,76.08],[96.08,76.08],[96.5,75.89],[98.66,76.24],[99.82,76.14],[98.8,76.48],[100.84,76.53],[100.99,76.99],[103.13,77.63],[104.01,77.73],[106.06,77.39],[104.2,77.1],[107.43,76.93],[106.42,76.51],[108.03,76.72],[111.11,76.72],[113.27,76.25],[113.73,75.45],[112.92,75.02],[109.84,74.32],[108.2,73.69],[106.19,73.31],[107.75,73.17],[110.87,73.73],[109.75,73.72],[110.26,74.02],[112.15,73.71],[112.84,73.96],[113.16,73.46],[115.34,73.7],[118.45,73.59],[118.43,73.25],[119.75,72.98],[123.16,72.95],[123.31,73.53],[124.39,73.75],[126.55,73.33],[127.03,73.55],[128.89,73.19],[129.25,72.7],[128.42,72.53],[129.41,72.32],[128.93,72.08],[127.8,72.43],[129.76,71.12],[131.16,70.74],[132.65,71.93],[133.43,71.49],[134.7,71.39],[135.89,71.63],[137.84,71.23],[138.12,71.57],[139.99,71.49],[139.18,72.16],[139.6,72.5],[141.08,72.59],[140.71,72.89],[146.25,72.44],[144.17,72.26],[145.71,72.21],[145.8,71.75],[147.43,72.34],[149.5,72.16],[149.88,71.84],[149.05,71.8],[151.58,71.29],[152.51,70.83],[155.89,71.1],[158.04,71.04],[159.35,70.79],[160.01,70.31],[159.83,69.78],[160.91,69.61],[161.56,68.9],[161.54,69.38],[162.37,69.65],[166.89,69.5],[167.63,69.74],[168.3,69.27],[169.61,68.79],[171,69.04],[170.16,69.63],[170.49,70.11],[173.73,69.89],[175.75,69.9],[178.85,69.39],[179.87,69.01],[180,68.98],[184.65,67.68],[185.15,67.35],[185.08,66.62],[185.63,66.35],[185.99,66.78],[185.55,67.1],[188.2,66.93],[189.76,66.17],[189.33,65.62],[187.77,65.45],[187.79,65.05],[187,64.88],[186.99,64.3],[184.15,65.01],[183.91,65.47],[182.94,65.61],[181.69,65.48],[180.89,66.35],[180.22,66.02],[180.65,65.52],[180,65.07],[179.83,65.03],[178.52,64.6],[176.06,64.96],[176.73,64.63],[178.23,64.36],[179.57,62.69],[179.12,62.32],[177.29,62.6],[173.62,61.72],[172.39,61.06],[170.61,60.43],[170.35,59.97],[169.23,60.6],[166.96,60.31],[166.33,59.87],[166.35,60.48],[165.09,60.1],[163.41,59.84],[163.27,59.3],[162.14,58.45],[162.47,57.77],[163.23,57.79],[162.8,56.81],[163.34,56.23],[162.09,56.09],[161.73,55.36],[162.1,54.75],[160.77,54.54],[159.84,53.78],[160.02,53.13],[158.61,52.87],[158.1,51.81],[156.75,50.97],[156.1,53.01],[155.56,55.35],[155.98,56.7],[156.98,57.47],[156.79,57.75],[158.21,58.02],[162,60.42],[163.71,60.92],[164.21,62.29],[165.4,62.49],[164.26,62.7],[163.33,62.55],[163.01,61.79],[162.39,61.66],[160.77,60.75],[159.79,60.96],[160.32,61.79],[159.08,61.92],[157.47,61.8],[155.72,60.68],[154.97,60.38],[154.15,59.53],[155.16,59.19],[153.36,59.21],[152.88,58.94],[151.33,58.88],[152.26,59.22],[151.48,59.52],[149.64,59.77],[147.51,59.27],[146.44,59.43],[143.19,59.37],[142.03,59],[140,57.69],[138.66,56.97],[137.69,56.14],[135.26,54.94],[135.85,54.58],[136.8,54.62],[136.72,53.8],[137.09,54.13],[137.84,53.95],[137.22,53.58],[138.57,53.82],[138.7,54.32],[139.71,54.28],[141.4,53.18],[141.17,52.37],[141.49,52.18],[140.69,51.23],[140.52,49.6],[140.17,48.52],[138.59,47.06],[137.69,45.82],[135.87,44.37],[135.13,43.53],[133.16,42.7],[131.8,43.25]]],[[[50.28,80.93],[51.7,80.69],[48.9,80.37],[48.98,80.16],[47.63,80.11],[46.64,80.3]]],[[[67.77,76.24],[61.36,75.32],[59.1,74.51],[56.97,73.37],[54.3,73.35],[53.76,73.77],[54.64,73.96],[56.84,75.35],[57.61,75.34],[58.88,75.86],[60.94,76.07],[61.2,76.28],[62.97,76.24],[64.46,76.38],[67.53,77.01],[68.49,76.93],[68.9,76.57]]],[[[55.32,73.31],[56.43,73.2],[55.36,72.46],[55.3,71.94],[56.04,71.35],[57.62,70.73],[57.15,70.59],[54.6,70.68],[53.38,70.87],[54.16,71.12],[53.37,71.54],[51.81,71.49],[51.58,72.07],[52.25,72.13],[53.37,72.92],[53.36,73.23]]],[[[96.53,81.08],[97.83,80.8],[97.17,80.24],[93.87,80.01],[91.53,80.36],[93.26,80.79],[93.07,80.99],[95.8,81.28]]],[[[97.67,80.16],[97.65,79.76],[98.6,80.05],[100.06,79.78],[99.44,78.83],[97.56,78.83],[94.79,79.09],[94.22,79.4],[93.07,79.5],[94.99,80.1]]],[[[102.88,79.25],[102.41,78.84],[103.67,79.15],[105.14,78.82],[105.31,78.5],[103.72,78.26],[99.29,78.04],[101.2,79.2],[102.28,79.43]]],[[[140.05,75.83],[140.6,75.64],[141.49,76.14],[143.19,75.81],[145.26,75.59],[144.02,75.04],[142.73,75.34],[143,75.66],[142.09,75.66],[142.62,75.13],[139.1,74.66],[137.22,75.12],[137.27,75.75],[138.92,76.2]]],[[[146.8,75.37],[148.43,75.41],[150.11,75.22],[150.65,74.94],[149.6,74.77],[148.09,74.83],[146.15,75.2]]],[[[142.76,54.39],[143.26,53.22],[143.16,52.08],[143.82,50.28],[144.62,48.82],[143.73,49.31],[143.1,49.2],[142.56,47.74],[143.28,46.56],[142.58,46.7],[142.08,45.92],[141.83,46.45],[142.18,48.01],[141.86,48.75],[142.14,49.57],[142.09,51.43],[141.72,51.74],[141.83,53.34],[142.53,53.45]]],[[[-180,71.54],[-178.35,71.53],[-177.82,71.07],[-180,70.99],[-180.12,70.98],[-181.21,70.82],[-181.11,71.23],[-180.12,71.52]]],[[[50.27,69.19],[48.67,68.73],[48.42,69.35],[49.23,69.51]]],[[[63.37,80.7],[62.52,80.82],[65.17,81.14],[65.44,80.93]]],[[[62.17,80.83],[61.05,80.42],[59.34,80.5],[59.59,80.82]]],[[[57.81,81.55],[58.44,81.46],[57.45,81.14],[55.72,81.19]]],[[[54.72,81.12],[57.69,80.79],[55.71,80.64],[54.07,80.81]]],[[[92.68,79.68],[91.13,79.91],[91.42,80.05],[93.8,79.91]]],[[[142.19,73.9],[143.34,73.57],[143.49,73.25],[140.38,73.48],[141.08,73.87]]],[[[60.45,69.94],[60.44,69.73],[58.95,69.89],[58.47,70.27],[59.01,70.47]]],[[[20.96,55.28],[21.23,55.26],[22.57,55.06],[22.76,54.36],[19.6,54.46],[19.97,54.92],[20.9,55.29]]],[[[33.59,46.1],[35,45.73],[35.56,45.31],[36.57,45.39],[36.39,45.07],[35.57,45.12],[33.91,44.39],[33.55,45.1],[32.51,45.4]]],[[[28.21,45.45],[29.71,45.26],[29.05,44.76],[28.59,43.74],[27.09,44.17],[25.5,43.67],[23.23,43.87],[22.7,44.24],[21.36,44.86],[20.24,46.11],[21.04,46.24],[22.29,47.73],[22.88,47.95],[23.14,48.09],[24.89,47.72],[26.62,48.26],[26.98,48.16],[28.24,46.64]]],[[[51.27,24.61],[50.81,24.79],[50.76,25.45],[51.26,26.15],[51.6,25.15]]],[[[-8.78,41.94],[-6.62,41.94],[-6.21,41.53],[-6.93,41.01],[-7.04,39.71],[-7.54,39.66],[-7,39.06],[-7.34,38.46],[-7.02,38.05],[-7.41,37.18],[-9,37.03],[-8.88,38.45],[-9.47,38.73],[-8.66,41.03]]],[[[23.6,51.52],[24.1,50.84],[22.65,49.54],[22.54,49.07],[21.64,49.41],[19.76,49.2],[18.83,49.51],[16.42,50.57],[14.81,50.86],[15.02,51.25],[14.6,51.83],[14.62,52.53],[14.13,52.88],[14.26,53.73],[14.21,53.87],[14.21,53.95],[16.19,54.29],[16.56,54.55],[18.32,54.84],[18.67,54.43],[19.6,54.46],[22.76,54.36],[23.48,53.94],[23.84,52.66],[23.2,52.26]]],[[[121.1,18.62],[122.3,18.4],[122.15,17.66],[122.52,17.12],[122.14,16.19],[121.39,15.32],[121.77,14.17],[122.49,14.32],[123.23,13.75],[123.32,14.06],[123.92,12.94],[123.31,13.04],[122.47,13.89],[122.68,13.25],[121.78,13.94],[120.64,13.81],[120.94,14.65],[120.08,14.85],[119.83,16.33],[120.39,16.22],[120.36,17.64],[120.6,18.51]]],[[[117.31,8.44],[119.02,10.35],[119.5,11.35],[119.68,10.55],[118.78,9.92],[118.44,9.26]]],[[[122.5,11.61],[123.16,11.54],[122.77,10.82],[121.99,10.46],[122.1,11.64]]],[[[123.13,9.06],[122.56,9.48],[122.98,10.89],[123.57,10.78],[123.16,9.86]]],[[[124.57,11.34],[124.93,11.37],[125.25,10.26],[124.78,10.17]]],[[[125.24,12.53],[125.7,11.16],[125.23,11.15],[124.29,12.57]]],[[[120.7,13.48],[121.52,13.13],[121.24,12.22],[120.4,13.52]]],[[[126.01,9.32],[126.32,8.85],[126.58,7.25],[126.19,6.85],[125.82,7.33],[125.4,6.8],[125.67,5.98],[125.29,5.63],[124.21,6.23],[124.21,7.4],[123.49,7.81],[122.5,7.67],[121.96,6.97],[122.13,7.81],[123.44,8.7],[123.75,8.06],[125.5,9.01],[125.52,9.76]]],[[[151.92,-4.3],[152.41,-4.34],[152.14,-5.36],[150.43,-6.28],[149.65,-6.29],[148.34,-5.54],[150.95,-5.42],[151.67,-4.88]]],[[[140.98,-9.12],[140.97,-2.61],[144.53,-3.86],[145.77,-4.82],[145.75,-5.4],[147.8,-6.31],[147.12,-6.72],[147.19,-7.38],[148.13,-8.1],[148.58,-9.05],[149.97,-9.66],[149.87,-10.01],[150.67,-10.26],[150.32,-10.65],[149.75,-10.35],[147.77,-10.07],[146.7,-9.02],[146.03,-8.08],[144.51,-7.57],[143.1,-8.31],[143.37,-8.96],[142.65,-9.33]]],[[[155.96,-6.69],[155.34,-6.72],[154.78,-5.97],[155.09,-5.62]]],[[[76.77,35.66],[77.05,35.11],[75.71,34.5],[74.3,34.77],[73.81,34.32],[73.99,33.24],[74.66,32.52],[75.33,32.28],[74.51,31.71],[74.63,31.04],[73.38,29.93],[72.9,29.03],[72.34,28.75],[71.87,27.96],[70.88,27.71],[70.4,28.02],[69.47,26.8],[70.16,26.47],[70.08,26.07],[70.65,25.42],[71.04,24.4],[69.72,24.17],[68.73,24.27],[68.16,23.86],[67.67,23.81],[67.17,24.76],[66.7,24.86],[66.43,25.58],[64.66,25.18],[61.59,25.2],[61.87,26.24],[63.17,26.67],[62.75,27.27],[62.75,28.25],[61.89,28.55],[60.84,29.86],[62.48,29.41],[64.1,29.39],[66.18,29.84],[66.4,30.91],[68.16,31.8],[68.87,31.63],[69.28,31.94],[69.5,33.02],[70.26,33.29],[69.87,33.9],[71.05,34.05],[70.97,34.53],[71.62,35.18],[71.19,36.04],[72.62,36.83],[74.54,37.02],[75.84,36.65],[76.15,35.83]]],[[[53.08,16.65],[51.98,19],[54.98,20],[55.64,22],[55.19,22.7],[55.8,24.87],[56.39,24.98],[57.22,23.92],[58.58,23.64],[59.8,22.22],[58.47,20.41],[58.1,20.57],[57.71,19.61],[57.81,19.02],[56.66,18.59],[56.27,17.95],[55.48,17.84],[55.06,17.04],[54.07,17]]],[[[20.62,69.04],[19.97,68.36],[18.38,68.56],[17.92,67.97],[17.33,68.1],[16.13,67.43],[16.4,67.06],[14.54,66.13],[14.48,65.3],[13.65,64.58],[13.96,64.01],[12.66,63.94],[12,63.29],[12.3,62.28],[12.16,61.72],[12.88,61.35],[12.3,61],[12.49,60.11],[11.68,59.59],[11.39,59.04],[10.57,59.59],[8.52,58.3],[7.46,58.02],[5.71,58.52],[5.11,59.67],[5.33,61.11],[4.93,61.71],[5.14,62.16],[8.1,63.09],[8.4,63.53],[9.7,63.63],[10.56,64.42],[11.53,64.74],[13.12,66.23],[13.21,66.64],[14.96,67.57],[15.05,67.96],[16.01,68.23],[16.26,67.89],[16.65,68.63],[17.39,68.8],[19.2,69.75],[21.89,70],[21.36,70.23],[23.38,70.25],[24.77,71.01],[25.77,70.85],[25.04,70.11],[26.51,70.91],[26.58,70.41],[28.39,70.98],[28.16,70.29],[29.1,70.86],[30.94,70.27],[29.6,69.98],[30.87,69.78],[28.96,69.02],[29.14,69.67],[27.89,70.06],[26.53,69.91],[25.75,68.99],[24.94,68.59],[23.86,68.81],[22.41,68.72],[21.62,69.27]]],[[[21.61,78.6],[23.12,77.99],[24.9,77.76],[22.8,77.28],[22.73,77.54],[21.05,77.44],[21.65,77.92],[20.36,78.51]]],[[[20.9,80.25],[22.29,80.05],[24.3,80.36],[26.86,80.16],[27.2,79.91],[25.64,79.4],[23.95,79.19],[22.87,79.41],[20.86,79.4],[18.94,79.74],[17.92,80.14]]],[[[16.79,79.91],[17.58,79.88],[19.09,79.16],[20.16,79.15],[21.39,78.74],[19.77,78.62],[18.44,78.03],[16.7,76.58],[14.37,77.23],[14.07,77.56],[17.03,77.8],[14.6,77.77],[13.68,78.03],[16.78,78.35],[16.78,78.66],[13.15,78.24],[11.77,78.72],[12.27,78.9],[11.21,79.13],[10.87,79.8],[12.29,79.71],[13.69,79.86],[13.96,79.34],[14.59,79.8],[16.3,78.98],[15.82,79.68]]],[[[128.38,38.62],[128.04,38.31],[127.01,38.24],[126.63,37.78],[125.77,37.99],[125.36,37.72],[124.69,38.13],[125.31,38.66],[125.36,39.53],[124.36,40],[125.99,40.9],[126.9,41.78],[128.15,41.39],[128.04,41.99],[128.92,42.04],[129.72,42.48],[129.9,43],[130.53,42.54],[130.69,42.3],[129.76,41.71],[129.71,40.86],[127.57,39.78],[127.4,39.21]]],[[[13.61,13.7],[14.06,13.08],[14.63,12.11],[14.56,11.49],[13.89,11.14],[12.4,8.6],[11.86,7.12],[11.15,6.44],[10.61,7.06],[10.14,7],[9.06,6.01],[8.56,4.76],[6.08,4.29],[5.59,4.65],[5.39,5.4],[4.13,6.41],[2.71,6.37],[2.77,9.05],[3.04,9.08],[3.84,10.61],[3.59,11.7],[3.65,12.53],[4.15,13.46],[5.49,13.87],[6.38,13.6],[7.06,13],[7.79,13.34],[8.75,12.91],[9.62,12.81],[10.19,13.27],[11.41,13.35],[12.46,13.09]]],[[[13.61,13.7],[12.46,13.09],[11.41,13.35],[10.19,13.27],[9.62,12.81],[8.75,12.91],[7.79,13.34],[7.06,13],[6.38,13.6],[5.49,13.87],[4.15,13.46],[3.65,12.53],[3.59,11.7],[2.88,12.37],[2.39,11.9],[2.1,12.7],[.99,13.04],[.22,14.91],[1.3,15.27],[3.5,15.36],[3.88,15.75],[4.24,17],[4.23,19.14],[5.84,19.48],[7.48,20.87],[11.97,23.52],[13.48,23.18],[14.23,22.62],[14.98,23],[15.18,21.52],[15.95,20.3],[15.73,19.9],[15.47,16.91],[14.37,15.75],[13.45,14.38]]],[[[173.12,-41.28],[174.3,-41.02],[174.28,-41.74],[172.74,-43.35],[173.07,-43.88],[171.44,-44.14],[170.7,-45.68],[169.69,-46.55],[168.38,-46.61],[167.68,-46.19],[166.73,-46.2],[166.51,-45.81],[167.03,-45.12],[168.37,-44.08],[168.81,-43.99],[171.03,-42.7],[171.49,-41.8],[172.64,-40.52]]],[[[173.27,-34.93],[174.32,-35.25],[174.8,-36.31],[174.72,-36.84],[176.04,-37.6],[177.34,-37.99],[178.01,-37.55],[178.53,-37.69],[177.91,-39.24],[177.41,-39.08],[175.98,-41.21],[175.31,-41.61],[174.64,-41.29],[175.26,-40.29],[173.93,-39.51],[173.8,-39.17],[174.6,-38.79],[174.93,-37.8],[174.19,-36.49],[173.12,-35.21]]],[[[88.11,27.87],[88.06,26.43],[87.29,26.36],[85.29,26.74],[84.09,27.49],[83.29,27.37],[81.85,27.87],[80.07,28.83],[80.55,29.9],[81.01,30.16],[82.04,30.33],[83.58,29.18],[84.1,29.22],[85.12,28.32],[85.95,27.93]]],[[[23.38,-17.64],[24.27,-17.48],[25.26,-17.79],[24.36,-17.98],[23.58,-18.45],[23.3,-18.03],[20.98,-18.32],[20.97,-22],[19.98,-22],[19.98,-24.78],[19.98,-28.45],[19.25,-28.9],[17.45,-28.7],[17.06,-28.03],[16.45,-28.62],[15.34,-27.39],[14.97,-26.32],[14.84,-25.03],[14.5,-24.2],[14.32,-22.19],[13.45,-20.92],[12.46,-18.93],[11.78,-18],[11.74,-17.25],[13.1,-16.97],[13.94,-17.39],[18.4,-17.4],[18.96,-17.8],[21.42,-18]]],[[[31.29,-22.4],[32.37,-21.33],[33.01,-19.87],[32.72,-18.83],[33,-18.31],[32.95,-16.71],[31.24,-16.02],[30.44,-15.99],[30.4,-15.64],[30.23,-14.99],[33.2,-14.01],[33.64,-14.57],[34.33,-14.41],[34.54,-15.3],[34.25,-15.89],[35.29,-17.1],[35.17,-16.56],[35.75,-16.06],[35.85,-14.67],[34.56,-13.36],[34.36,-12.21],[34.96,-11.58],[35.79,-11.45],[37.37,-11.71],[39.99,-10.82],[40.46,-10.46],[40.58,-12.64],[40.56,-15.47],[39.84,-16.44],[39.08,-16.97],[37.24,-17.74],[36.33,-18.79],[34.95,-19.81],[34.98,-20.81],[35.57,-22.96],[35.16,-24.54],[33.35,-25.26],[32.59,-26],[32.88,-26.85],[32.11,-26.84],[31.95,-25.96],[31.98,-24.46]]],[[[-2.22,35.1],[-1.79,34.75],[-1.68,33.32],[-1.06,32.47],[-1.28,32.09],[-2.45,32.13],[-3.83,31.66],[-3.62,31.07],[-4.97,30.47],[-5.45,29.96],[-7.09,29.63],[-8.66,28.72],[-8.69,27.66],[-8.79,27.12],[-9.74,26.86],[-11.39,26.88],[-12.03,26.03],[-12.43,24.83],[-13.89,23.69],[-14.22,22.31],[-14.84,21.45],[-17,21.42],[-15.9,23.84],[-15.04,24.55],[-14.41,26.25],[-13.58,26.74],[-12.95,27.91],[-11.43,28.38],[-10.49,29.06],[-9.67,30.11],[-9.81,31.42],[-9.25,32.57],[-8.6,33.19],[-6.9,33.97],[-5.92,35.79],[-4.84,35.28]]],[[[-8.69,27.66],[-8.69,27.29],[-8.68,26],[-12.02,26],[-12.02,23.47],[-13.03,23],[-13.02,21.33],[-16.97,21.33],[-17.05,20.81],[-17,21.42],[-14.84,21.45],[-14.22,22.31],[-13.89,23.69],[-12.43,24.83],[-12.03,26.03],[-11.39,26.88],[-9.74,26.86],[-8.79,27.12]]],[[[19.19,43.53],[20.35,42.83],[20.06,42.55],[19.65,42.63],[19.34,41.87],[18.52,42.43],[18.44,42.56],[18.44,42.97]]],[[[87.81,49.16],[89.01,49.47],[89.64,49.9],[92.35,50.86],[94.25,50.56],[94.61,50.02],[95.85,50.01],[97.21,49.73],[98.1,50.08],[98.28,50.53],[97.95,51.35],[98.89,52.12],[99.92,51.76],[102.11,51.35],[102.29,50.58],[103.63,50.14],[105.38,50.47],[106.71,50.31],[107.95,49.92],[108.61,49.32],[110.83,49.17],[113.06,49.62],[114.3,50.27],[115.27,49.95],[116.68,49.82],[115.56,47.95],[115.9,47.69],[116.76,47.87],[117.35,47.65],[118.5,47.98],[119.71,47.15],[119.71,46.61],[118.31,46.72],[116.56,46.29],[115.68,45.46],[114.52,45.36],[113.59,44.75],[111.9,45.06],[111.4,44.37],[111.93,43.71],[111.01,43.34],[110.4,42.77],[109.44,42.46],[106.77,42.29],[105.2,41.74],[103.71,41.75],[101.97,42.22],[101.71,42.47],[99.98,42.68],[99.47,42.57],[97.21,42.79],[96.39,42.72],[95.35,44.28],[93.66,44.9],[90.88,45.2],[90.87,46.95],[90.31,47.68],[89.05,48],[87.98,48.55]]],[[[26.62,48.26],[27.55,48.48],[29.09,47.98],[29.16,47.46],[29.88,46.83],[29.84,46.35],[29.15,46.53],[28.21,45.45],[28.24,46.64],[26.98,48.16]]],[[[-12.28,14.81],[-13.56,16.14],[-14.3,16.58],[-16.24,16.53],[-16.54,15.84],[-16.08,17.55],[-16.09,18.52],[-16.52,19.36],[-16.21,20.23],[-16.88,21.09],[-17.05,20.81],[-16.97,21.33],[-13.02,21.33],[-13.03,23],[-12.02,23.47],[-12.02,26],[-8.68,26],[-8.69,27.29],[-4.82,25],[-6.59,24.99],[-5.51,15.5],[-10.7,15.42],[-11.5,15.64]]],[[[-11.39,12.4],[-11.39,12.94],[-12.05,13.63],[-12.28,14.81],[-11.5,15.64],[-10.7,15.42],[-5.51,15.5],[-6.59,24.99],[-4.82,25],[1.15,21.1],[1.69,20.38],[3.2,19.79],[3.11,19.15],[4.23,19.14],[4.24,17],[3.88,15.75],[3.5,15.36],[1.3,15.27],[.22,14.91],[-.76,15.05],[-2.46,14.27],[-3.3,13.28],[-4.05,13.38],[-4.43,12.34],[-5.29,11.83],[-5.52,10.43],[-6.04,10.19],[-6.26,10.72],[-6.96,10.2],[-7.99,10.16],[-8.41,11.39],[-9.04,12.4],[-10.68,11.9]]],[[[100.12,6.44],[101.05,6.24],[101.11,5.64],[102.1,6.24],[103.42,4.85],[103.44,2.93],[104.28,1.42],[103.36,1.55],[101.3,2.89],[100.72,3.97]]],[[[117.58,4.17],[115.9,4.35],[115.45,3.04],[114.79,2.25],[114.54,1.47],[113.62,1.24],[112.94,1.57],[112.19,1.44],[111.77,1],[110.5,.86],[109.66,1.62],[109.63,2.03],[111.1,1.4],[111.24,2.44],[111.73,2.85],[113.04,3.21],[114.07,4.59],[114.61,4.02],[115.03,4.9],[115.14,4.9],[115.56,5.09],[116.75,6.98],[118,6.05],[119.22,5.41],[118.26,4.99],[118.59,4.46]]],[[[33.2,-14.01],[32.67,-13.61],[33.02,-12.63],[33.4,-12.49],[33.26,-10.89],[33.66,-10.59],[32.92,-9.41],[34.48,-9.95],[34.6,-11.04],[34.96,-11.58],[34.36,-12.21],[34.56,-13.36],[35.85,-14.67],[35.75,-16.06],[35.17,-16.56],[35.29,-17.1],[34.25,-15.89],[34.54,-15.3],[34.33,-14.41],[33.64,-14.57]]],[[[49.54,-12.43],[49.94,-13.07],[50.48,-15.39],[50.21,-15.96],[49.65,-15.57],[49.77,-16.81],[49.44,-17.35],[49.36,-18.34],[47.93,-22.39],[47.18,-24.79],[46.73,-25.15],[45.11,-25.54],[44.03,-25],[43.69,-24.36],[43.72,-23.53],[43.27,-22.05],[44.4,-19.92],[43.98,-17.39],[44.48,-16.22],[46.33,-15.71],[47.77,-14.64],[48.04,-13.6],[48.8,-13.27],[48.79,-12.47]]],[[[21.56,42.25],[22.34,42.31],[23.01,41.72],[22.92,41.34],[20.96,40.85],[20.49,41.27],[20.57,41.87]]],[[[22.76,54.36],[22.57,55.06],[21.23,55.26],[21.05,56.07],[22.08,56.41],[24.12,56.26],[24.9,56.4],[26.6,55.67],[26.76,55.29],[25.86,54.92],[25.55,54.33],[24.77,53.97],[23.48,53.94]]],[[[9.52,30.23],[10.22,30.78],[10.11,31.46],[11.5,32.41],[11.5,33.18],[12.28,32.86],[13.28,32.92],[15.18,32.39],[15.5,31.66],[16.12,31.26],[17.35,31.08],[18.94,30.29],[19.71,30.49],[20.15,31.08],[19.93,31.82],[20.37,32.43],[21.63,32.94],[23.09,32.62],[23.29,32.21],[24.68,32.02],[25.15,31.65],[24.7,30.2],[24.98,29.18],[24.98,22],[24.98,20],[23.98,20],[23.98,19.5],[15.98,23.45],[14.98,23],[14.23,22.62],[13.48,23.18],[11.97,23.52],[11.51,24.32],[10.25,24.59],[9.45,26.07],[9.86,26.55],[9.84,28.97],[9.31,30.12]]],[[[-11.51,6.91],[-10.65,7.76],[-10.28,8.48],[-9.52,8.35],[-9.46,7.42],[-8.49,7.56],[-8.6,6.51],[-7.45,5.84],[-7.54,4.35],[-9.13,5.05],[-10.28,6.08]]],[[[28.74,-30.1],[28.02,-30.64],[27.39,-30.32],[27.05,-29.66],[27.74,-28.94],[28.63,-28.58],[29.39,-29.27]]],[[[35.98,34.63],[36.59,34.22],[35.87,33.43],[35.11,33.08]]],[[[26.6,55.67],[24.9,56.4],[24.12,56.26],[22.08,56.41],[21.05,56.07],[21.07,56.82],[21.73,57.57],[22.56,57.72],[23.65,56.97],[24.4,57.33],[24.32,57.87],[25.11,58.06],[26.53,57.53],[27.35,57.53],[28.15,56.14]]],[[[102.13,22.38],[103.1,20.89],[104.05,20.94],[104.93,20.02],[103.9,19.34],[104.72,18.8],[107.4,16.04],[107.52,14.7],[106.82,14.31],[106.5,14.58],[105.9,13.93],[105.18,14.35],[105.48,14.53],[105.62,15.7],[104.75,16.65],[104.82,17.3],[104.05,18.22],[103.29,18.41],[102.72,17.89],[102.15,18.2],[100.91,17.58],[101.29,18.98],[101.21,19.55],[100.63,19.5],[100.12,20.32],[101.14,21.57],[101.73,21.16],[101.67,22.46]]],[[[70.96,40.24],[71.69,40.15],[73.11,40.79],[71.41,41.14],[70.18,41.57],[70.95,42.25],[71.26,42.73],[72.28,42.76],[73.49,42.41],[73.56,43],[74.21,43.24],[75.63,42.81],[76.95,42.97],[79.13,42.78],[80.21,42.19],[78.36,41.37],[78.12,41.08],[76.82,40.98],[76.48,40.45],[75.58,40.61],[73.99,40.04],[73.63,39.45],[71.8,39.28],[71.47,39.6],[69.3,39.52],[69.31,39.97]]],[[[48.44,28.54],[47.67,28.53],[47.43,28.99],[46.53,29.1],[47.15,30],[47.98,29.98]]],[[[20.35,42.83],[20.76,43.26],[21.75,42.67],[21.56,42.25],[20.57,41.87],[20.06,42.55]]],[[[33.9,-1],[33.94,.17],[34.97,1.64],[34.9,2.48],[33.98,4.22],[35.27,5.49],[35.75,5.34],[36.08,4.45],[36.91,4.41],[38.09,3.65],[39.49,3.46],[40.77,4.27],[41.88,3.98],[40.96,2.81],[40.98,-.87],[41.53,-1.7],[40.22,-2.69],[40.12,-3.25],[39.22,-4.69],[37.8,-3.67],[37.64,-3.05]]],[[[70.95,42.25],[69.06,41.37],[68.6,40.66],[67.93,41.2],[66.81,41.14],[66.5,41.99],[66.01,42],[66.1,42.99],[65.8,42.88],[64.91,43.71],[61.99,43.49],[61.01,44.39],[58.45,45.54],[55.98,44.99],[55.98,41.32],[55.55,41.26],[54.12,42.33],[52.49,41.78],[52.6,42.76],[51.3,43.17],[50.41,44.62],[51.06,44.81],[51.42,45.36],[53.2,45.33],[52.77,45.57],[53.13,46.19],[52.92,46.95],[52.09,46.84],[51.18,47.11],[49.23,46.34],[48.11,47.75],[47.29,47.74],[46.66,48.41],[46.8,49.37],[47.33,50.27],[47.71,50.38],[48.43,49.83],[48.84,50.01],[48.62,50.61],[50.25,51.29],[50.79,51.73],[51.35,51.47],[52.33,51.68],[53.34,51.48],[54.65,50.66],[54.64,51.01],[55.8,50.6],[56.49,51.02],[57.44,50.89],[58.36,51.06],[58.88,50.69],[61.39,50.86],[61.36,51.44],[60.06,51.98],[60.98,52.39],[61.05,52.97],[61.97,52.94],[60.98,53.62],[61.33,54.05],[61.93,53.95],[65.48,54.62],[67.69,54.87],[68.98,55.39],[70.18,55.16],[70.74,55.3],[71.09,54.21],[72.27,54.27],[73.68,53.93],[73.37,53.45],[74.45,53.65],[76.84,54.44],[76.57,53.94],[77.7,53.38],[78.48,52.64],[79.99,50.78],[80.88,51.28],[81.47,50.74],[82.49,50.73],[83.36,50.99],[85.21,49.66],[86.62,49.61],[87.32,49.09],[86.55,48.53],[85.75,48.38],[85.66,47.25],[84.79,46.83],[83.19,47.19],[82.32,45.6],[82.48,45.12],[81.69,45.35],[80.06,45.01],[80.46,44.75],[80.35,44.1],[80.79,43.16],[80.16,42.67],[80.21,42.19],[79.13,42.78],[76.95,42.97],[75.63,42.81],[74.21,43.24],[73.56,43],[73.49,42.41],[72.28,42.76],[71.26,42.73]]],[[[35.79,32.73],[36.82,32.32],[38.77,33.37],[39.14,32.13],[36.96,31.49],[37.98,30.5],[37.47,30],[36.75,29.87],[36.02,29.19],[34.95,29.35],[34.97,29.55],[35.45,31.48],[35.55,32.4]]],[[[143.82,44.12],[144.8,43.94],[145.5,43.18],[144.2,42.97],[143.24,42],[141.85,42.58],[140.32,42.33],[141.15,41.81],[140.15,41.42],[139.89,42.65],[140.39,43.3],[141.3,43.2],[141.94,45.51]]],[[[131.18,33.6],[131.9,33.25],[131.34,31.4],[130.69,31.01],[130.2,31.29],[130.19,32.09],[130.64,32.62],[130.38,33.09],[129.83,32.73],[129.58,33.24],[130.95,33.87]]],[[[134.36,34.26],[134.74,33.82],[134.18,33.25],[133.63,33.51],[132.64,32.76],[132.41,33.43],[132.79,33.99]]],[[[141.23,41.37],[141.99,39.79],[141.9,39.11],[140.93,37.95],[140.97,37],[140.63,36.5],[140.87,35.72],[139.92,34.9],[139.25,35.28],[138.9,34.63],[138.58,35.09],[138.19,34.6],[136.89,34.81],[135.92,33.56],[135.45,33.55],[134.74,34.77],[133.14,34.3],[130.92,33.98],[132.92,35.51],[135.18,35.75],[135.68,35.5],[136.7,36.74],[138.32,37.22],[139.4,38.14],[140.04,39.41],[139.74,39.92],[140.39,41.23],[141.12,40.88]]],[[[7.02,45.93],[7.79,45.92],[8.37,46.45],[8.96,45.83],[9.26,46.48],[9.94,46.36],[10.45,46.87],[12.17,47.08],[12.39,46.7],[13.7,46.52],[13.72,45.59],[12.27,45.45],[12.4,44.22],[13.51,43.61],[14.01,42.69],[15.17,41.93],[15.96,41.94],[16.01,41.44],[17.96,40.65],[18.48,40.1],[16.93,40.46],[16.53,39.86],[17.17,39],[15.72,37.94],[16.2,38.76],[15.69,39.99],[13.73,41.24],[12.63,41.47],[10.71,42.94],[10.05,44.02],[8.76,44.42],[7.49,43.77],[7.68,44.08],[6.9,44.34],[6.63,45.12],[7.16,45.4]]],[[[15.58,38.22],[15.1,37.46],[15.11,36.69],[14.5,36.8],[12.44,37.82],[12.74,38.18],[13.68,38]]],[[[9.63,40.88],[9.62,39.35],[8.88,38.91],[8.42,39.21],[8.55,39.84],[8.22,40.91],[9.23,41.26]]],[[[35.87,33.43],[35.79,32.73],[35.55,32.4],[34.95,32.16],[35.45,31.48],[34.97,29.55],[34.9,29.48],[34.25,31.21],[34.48,31.59],[35.11,33.08]]],[[[-7.22,55.09],[-8.12,54.41],[-7.36,54.12],[-7.05,54.41],[-6.22,54.09],[-6.03,52.93],[-6.32,52.25],[-7.53,52.1],[-8.81,51.58],[-9.84,51.48],[-10.39,52.13],[-9.63,52.55],[-9.3,53.1],[-10.12,53.55],[-10.06,54.26],[-8.54,54.24],[-8.76,54.68],[-8.27,55.15]]],[[[42.36,37.11],[42.77,37.37],[44.76,37.14],[45.36,36.02],[46.17,35.82],[46.13,35.13],[45.68,34.8],[45.4,33.97],[46.38,32.93],[47.37,32.42],[47.83,31.79],[47.68,31],[48.54,29.96],[47.98,29.98],[47.15,30],[46.53,29.1],[44.69,29.2],[42.08,31.08],[40.37,31.94],[39.14,32.13],[38.77,33.37],[40.69,34.33],[41.19,34.77],[41.42,36.51]]],[[[53.92,37.34],[55.08,37.9],[56.44,38.25],[59.3,37.51],[60.34,36.64],[61.12,36.64],[61.26,35.62],[60.49,34.09],[60.92,33.51],[60.56,33.14],[60.85,31.48],[61.66,31.38],[61.79,30.83],[60.84,29.86],[61.89,28.55],[62.75,28.25],[62.75,27.27],[63.17,26.67],[61.87,26.24],[61.59,25.2],[59.05,25.42],[57.34,25.79],[56.98,26.91],[56.36,27.2],[54.9,26.56],[53.71,26.73],[52.48,27.62],[51.28,28.13],[50.88,29.06],[50.07,30.2],[49.06,30.31],[48.54,29.96],[47.68,31],[47.83,31.79],[47.37,32.42],[46.38,32.93],[45.4,33.97],[45.68,34.8],[46.13,35.13],[46.17,35.82],[45.36,36.02],[44.76,37.14],[44.21,37.91],[44.43,38.36],[44.02,39.38],[44.82,39.65],[45.57,38.97],[46.11,38.88],[46.49,38.91],[47.77,39.65],[48.32,39.4],[48.02,38.82],[48.87,38.44],[49.08,37.67],[50.13,37.41],[51.12,36.74],[52.19,36.62],[53.97,36.82]]],[[[106.04,-1.67],[106.67,-3.07],[106,-2.83],[105.79,-2.18],[105.13,-2.04],[105.58,-1.53]]],[[[96.49,5.23],[97.45,5.24],[98.31,4.09],[99.73,3.18],[100.89,1.95],[101.05,2.26],[102.47,.78],[103.34,.51],[103.72,-.89],[104.36,-1.04],[104.51,-1.82],[105.58,-2.49],[106.04,-3.11],[105.84,-3.61],[105.82,-5.68],[104.6,-5.91],[103.83,-5.08],[102.54,-4.15],[100.85,-2.14],[100.31,-.83],[99.16,.35],[98.56,1.9],[97.7,2.36],[96.97,3.58],[95.5,4.76],[95.23,5.56]]],[[[122.78,-8.61],[121.65,-8.9],[119.91,-8.86],[119.92,-8.45],[120.61,-8.24],[121.5,-8.59]]],[[[120.01,-9.38],[120.83,-10.04],[120.44,-10.29],[119.18,-9.38]]],[[[118.24,-8.32],[119.13,-8.67],[117.06,-9.1],[116.83,-8.53]]],[[[124.89,1],[124.43,.47],[120.46,.51],[120.01,-.2],[120.67,-1.37],[121.52,-.86],[123.38,-.65],[122.51,-1.35],[121.35,-1.95],[122.4,-3.2],[122.25,-3.62],[122.9,-4.35],[121.92,-4.85],[121.62,-4.09],[120.91,-3.56],[121.05,-2.75],[120.25,-3.05],[120.44,-3.71],[120.28,-5.15],[120.43,-5.59],[119.38,-5.42],[119.62,-4.03],[119.42,-3.47],[118.87,-3.4],[118.78,-2.76],[119.32,-1.93],[119.72,-.09],[120.32,.98],[120.91,1.29],[122.89,.85],[123.85,.84],[124.99,1.7]]],[[[107.37,-6.01],[108.29,-6.26],[108.68,-6.79],[110.43,-6.95],[110.74,-6.47],[112.54,-6.93],[112.79,-7.55],[114.07,-7.63],[114.44,-7.9],[114.58,-8.77],[113.25,-8.29],[112.68,-8.41],[110.61,-8.15],[109.85,-7.83],[108.45,-7.8],[106.45,-7.37],[106.52,-7.05],[105.48,-6.78],[106.07,-5.91]]],[[[109.63,2.03],[109.66,1.62],[110.5,.86],[111.77,1],[112.19,1.44],[112.94,1.57],[113.62,1.24],[114.54,1.47],[114.79,2.25],[115.45,3.04],[115.9,4.35],[117.58,4.17],[117.78,3.69],[117.17,3.64],[118.06,2.32],[117.79,2.03],[118.99,.98],[117.91,1.1],[117.52,.24],[117.58,-.73],[116.28,-1.79],[116.53,-2.51],[115.96,-3.59],[114.7,-4.17],[114.53,-3.38],[113.8,-3.46],[113.04,-2.93],[112.6,-3.4],[111.82,-3.53],[111.82,-3.06],[110.3,-2.99],[110.02,-1.4],[109.27,-.73],[108.95,.36],[109.08,1.5]]],[[[127.73,.85],[128.69,1.57],[128.26,.73],[128.9,.22],[127.98,.47],[127.69,-.24],[127.42,1.25],[127.63,1.84],[128.01,1.33]]],[[[129.75,-2.87],[130.38,-2.99],[130.81,-3.86],[129.84,-3.33],[129.47,-3.45],[127.88,-3.22],[128.2,-2.87]]],[[[126.86,-3.09],[127.23,-3.63],[126.69,-3.82],[126.03,-3.17]]],[[[124.92,-8.94],[125.07,-9.51],[124.43,-10.15],[123.65,-10.31],[124.04,-9.34],[124.44,-9.19]]],[[[138.53,-8.27],[137.69,-8.41],[138.01,-7.64],[138.77,-7.39]]],[[[140.97,-2.61],[140.98,-9.12],[139.94,-8.1],[138.86,-8.14],[139.09,-7.59],[138.6,-6.94],[138.06,-5.47],[135.98,-4.53],[135.19,-4.45],[134.71,-3.95],[133.97,-3.82],[133.65,-3.36],[132.97,-4.09],[132.75,-3.29],[131.97,-2.79],[133.61,-2.55],[133.92,-2.1],[132.31,-2.24],[131.93,-1.56],[131,-1.42],[131.26,-.86],[132.62,-.36],[133.97,-.74],[134.26,-1.36],[134.16,-2.2],[135.04,-3.33],[135.49,-3.34],[136.39,-2.27],[137.81,-1.48],[139.79,-2.35]]],[[[68.16,23.86],[68.73,24.27],[69.72,24.17],[71.04,24.4],[70.65,25.42],[70.08,26.07],[70.16,26.47],[69.47,26.8],[70.4,28.02],[70.88,27.71],[71.87,27.96],[72.34,28.75],[72.9,29.03],[73.38,29.93],[74.63,31.04],[74.51,31.71],[75.33,32.28],[74.66,32.52],[73.99,33.24],[73.81,34.32],[74.3,34.77],[75.71,34.5],[77.05,35.11],[77.8,35.5],[78.28,34.65],[78.97,34.23],[78.8,33.5],[79.22,32.5],[78.39,32.52],[78.74,31.32],[81.01,30.16],[80.55,29.9],[80.07,28.83],[81.85,27.87],[83.29,27.37],[84.09,27.49],[85.29,26.74],[87.29,26.36],[88.06,26.43],[88.11,27.87],[88.62,28.09],[88.89,27.32],[88.86,26.96],[89.77,26.7],[92.05,26.88],[91.63,27.76],[92.66,27.95],[93.21,28.59],[94.62,29.31],[95.42,29.05],[96.04,29.45],[96.6,28.46],[97.32,28.22],[97.04,27.1],[96.06,27.22],[95.13,26.6],[95.13,26.04],[94.13,23.88],[93.31,24.02],[93.37,23.13],[92.97,22],[92.57,21.98],[92.25,23.68],[91.62,22.98],[91.17,23.58],[92.38,25.01],[92.05,25.17],[89.83,25.29],[89.82,25.94],[88.52,26.52],[88.08,25.89],[88.77,25.49],[88.02,24.63],[88.72,24.28],[88.57,23.67],[89.05,22.09],[89.05,21.65],[87.68,21.65],[86.86,21.24],[86.98,20.7],[86.28,19.92],[85.23,19.51],[84.11,18.29],[82.28,16.94],[82.26,16.56],[81.29,16.34],[80.98,15.76],[80.29,15.71],[80.05,15.07],[80.34,13.36],[79.86,11.99],[79.84,10.32],[79.39,10.31],[78.98,9.27],[78.19,8.89],[77.52,8.08],[76.97,8.41],[76.33,9.45],[76.35,9.92],[75.72,11.36],[75.2,12.06],[74.38,14.49],[73.47,16.05],[72.67,19.83],[72.88,20.56],[72.3,22.19],[72.02,21.16],[71.02,20.74],[70.48,20.84],[69.01,22.2],[70.18,22.57],[68.64,23.19]]],[[[-15.54,66.23],[-14.84,65.78],[-13.62,65.52],[-13.6,65.04],[-14.47,64.49],[-18.65,63.41],[-20.2,63.56],[-21.25,63.94],[-22.65,63.83],[-21.65,64.4],[-22.47,64.8],[-24.02,64.86],[-21.89,65.05],[-21.84,65.45],[-22.9,65.58],[-23.9,65.41],[-23.74,66.07],[-22.44,66.07],[-22.43,66.43],[-21.41,66.03],[-21.13,65.27],[-20.36,66.03],[-17.55,65.96],[-15.99,66.51]]],[[[22.13,48.41],[22.88,47.95],[22.29,47.73],[21.04,46.24],[20.24,46.11],[18.91,45.93],[17.81,45.79],[16.52,46.5],[16.09,46.86],[16.55,47.75],[17.15,48.01],[17.76,47.77],[19.9,48.13],[20.49,48.53]]],[[[-16.71,12.35],[-15.2,12.68],[-13.73,12.67],[-13.73,11.74],[-14.68,11.51],[-15.04,10.94],[-15.44,11.94],[-15.82,11.76]]],[[[-10.28,8.48],[-11.21,9.98],[-12.5,9.86],[-13.29,9.05],[-13.69,9.93],[-14.43,10.25],[-15.04,10.94],[-14.68,11.51],[-13.73,11.74],[-13.73,12.67],[-12.29,12.33],[-11.39,12.4],[-10.68,11.9],[-9.04,12.4],[-8.41,11.39],[-7.99,10.16],[-8.14,9.5],[-7.68,8.41],[-8.49,7.56],[-9.46,7.42],[-9.52,8.35]]],[[[23.85,35.53],[26.25,35.05],[24.8,34.93],[23.55,35.42]]],[[[26.32,41.72],[26.62,41.4],[26.04,40.73],[25.1,40.99],[23.76,40.75],[23.31,40.22],[22.63,40.5],[22.59,40.04],[23.29,39.29],[22.6,38.89],[23.97,38.27],[24.05,37.71],[23.03,37.88],[23.49,37.44],[22.73,37.54],[23,37.02],[22.38,36.51],[21.89,36.74],[21.14,37.85],[21.83,38.33],[22.92,37.96],[22.42,38.44],[21.11,38.39],[20,39.71],[20.38,39.8],[20.96,40.85],[22.92,41.34],[24.52,41.55],[25.25,41.24]]],[[[-.07,11.12],[.38,10.29],[.23,9.46],[.69,8.3],[.52,6.85],[1.19,6.09],[-2,4.76],[-3.11,5.09],[-3.09,5.13],[-3.02,5.13],[-2.82,5.15],[-3.23,6.81],[-2.51,8.21],[-2.69,9.48],[-2.83,11]]],[[[9.52,47.52],[8.62,47.77],[7.62,47.59],[7.58,48.06],[8.13,48.97],[6.73,49.16],[6.35,49.45],[6.12,50.12],[5.99,50.75],[5.95,51.76],[6.74,51.91],[7.2,53.28],[7.28,53.68],[8.49,53.51],[8.98,53.93],[8.67,54.9],[9.74,54.83],[11.01,54.38],[11.4,53.95],[12.58,54.47],[13.73,54.15],[14.26,53.73],[14.13,52.88],[14.62,52.53],[14.6,51.83],[15.02,51.25],[14.81,50.86],[14.37,50.9],[12.45,50.35],[12.63,49.46],[13.82,48.77],[12.81,48.16],[13.02,47.48],[12.21,47.72],[10.31,47.31]]],[[[43.44,41.11],[42.79,41.56],[41.51,41.52],[41.76,41.97],[41.49,42.66],[39.98,43.42],[40.65,43.53],[42.42,43.22],[43.96,42.57],[44.87,42.76],[45.73,42.48],[46.43,41.89],[46.46,41.07],[45.28,41.45],[45,41.29]]],[[[-16.56,13.59],[-14.93,13.78],[-13.85,13.33],[-15.15,13.56],[-15.83,13.16],[-16.76,13.06]]],[[[13.29,2.16],[13.28,1.24],[14.18,1.37],[14.43,.9],[13.86,-.2],[14.48,-.62],[14.38,-1.89],[14.09,-2.47],[12.43,-1.93],[12.45,-2.33],[11.6,-2.34],[11.94,-3.32],[11.13,-3.92],[9.3,-1.9],[8.82,-.71],[9.3,-.35],[9.59,1.03],[11.33,1],[11.33,2.17]]],[[[9.48,42.81],[9.56,42.16],[9.19,41.39],[8.57,42.36]]],[[[7.62,47.59],[7,47.32],[6.06,46.43],[6.76,46.42],[7.02,45.93],[7.16,45.4],[6.63,45.12],[6.9,44.34],[7.68,44.08],[7.49,43.77],[7.44,43.75],[7.38,43.73],[6.11,43.07],[4.05,43.59],[3.05,42.91],[3.21,42.43],[1.7,42.5],[1.43,42.6],[-1.48,43.07],[-1.79,43.41],[-1.49,43.56],[-1.03,45.74],[-1.15,46.31],[-1.79,46.52],[-2.43,47.47],[-4.68,48.04],[-4.72,48.54],[-3.23,48.84],[-2.69,48.54],[-1.38,48.65],[-1.86,49.68],[-.16,49.3],[.19,49.7],[1.59,50.25],[1.58,50.74],[2.53,51.1],[4.14,49.98],[5.79,49.54],[6.35,49.45],[6.73,49.16],[8.13,48.97],[7.58,48.06]]],[[[-54.62,2.33],[-53.99,3.59],[-54.35,4.05],[-54.45,5.01],[-54.16,5.36],[-53.85,5.78],[-52.9,5.43],[-51.78,4.57],[-51.65,4.06],[-52.97,2.18]]],[[[164.2,-20.25],[166.94,-22.09],[166.77,-22.38],[164.93,-21.29]]],[[[69.18,-49.11],[70.32,-49.06],[70.12,-49.7],[68.78,-49.65]]],[[[24.15,65.81],[23.7,66.48],[23.99,66.81],[23.47,67.45],[23.64,67.95],[22.78,68.39],[20.62,69.04],[21.62,69.27],[22.41,68.72],[23.86,68.81],[24.94,68.59],[25.75,68.99],[26.53,69.91],[27.89,70.06],[29.14,69.67],[28.96,69.02],[28.69,68.19],[29.98,67.69],[29.09,66.97],[29.9,66.09],[29.6,64.97],[30.5,64.02],[30,63.75],[31.53,62.89],[31.29,62.57],[29.25,61.29],[27.8,60.54],[25.66,60.33],[22.96,59.83],[22.58,60.38],[21.44,60.6],[21.61,61.59],[21.11,62.62],[21.54,63.21],[22.32,63.31],[24.56,64.8],[25.29,64.86],[25.35,65.48]]],[[[180,-16.17],[179.57,-16.75],[178.71,-16.98],[178.59,-16.62]]],[[[178.28,-17.37],[178.67,-18.08],[177.32,-18.08],[177.62,-17.46]]],[[[35.27,5.49],[34.71,6.66],[33.67,7.67],[33.01,7.95],[33.23,8.4],[34.09,8.58],[34.08,9.46],[34.27,10.53],[34.93,10.86],[35.11,11.82],[36.11,12.73],[36.52,14.26],[37.26,14.45],[37.57,14.15],[37.88,14.85],[38.5,14.43],[39.07,14.63],[40.77,14.14],[42.38,12.47],[41.77,11.59],[41.8,10.98],[42.92,11],[42.66,10.62],[43.48,9.38],[44.02,8.99],[46.92,8.03],[47.98,8],[44.94,4.91],[44.03,4.95],[41.88,3.98],[40.77,4.27],[39.49,3.46],[38.09,3.65],[36.91,4.41],[36.08,4.45],[35.75,5.34]]],[[[27.35,57.53],[26.53,57.53],[25.11,58.06],[24.32,57.87],[24.53,58.35],[23.77,58.36],[23.5,59.19],[25.51,59.64],[28.01,59.48],[27.46,58.84],[27.75,57.84]]],[[[36.52,14.26],[36.43,15.13],[37.01,17.06],[38.22,17.56],[38.61,18],[39.3,15.92],[39.79,15.12],[41.18,14.62],[42.4,13.21],[43.12,12.71],[42.38,12.47],[40.77,14.14],[39.07,14.63],[38.5,14.43],[37.88,14.85],[37.57,14.15],[37.26,14.45]]],[[[11.33,2.17],[11.33,1],[9.59,1.03],[9.39,1.14],[9.8,2.3]]],[[[36.87,22],[24.98,22],[24.98,29.18],[24.7,30.2],[25.15,31.65],[27.25,31.38],[28.97,30.86],[30.4,31.46],[31.52,31.46],[32.1,31.09],[34.2,31.32],[34.25,31.21],[34.9,29.48],[34.22,27.76],[33.25,28.57],[32.56,29.97],[32.36,29.63],[32.9,28.56],[33.55,27.9],[33.96,26.65],[35.54,23.92],[35.7,22.95]]],[[[43.25,11.5],[42.92,11],[41.8,10.98],[41.77,11.59],[42.38,12.47],[43.12,12.71],[43.41,12.19],[42.64,11.56]]],[[[-29.95,83.56],[-25.95,83.29],[-26.18,83.22],[-31.99,83.09],[-27,83.07],[-25.12,83.16],[-24.47,82.88],[-22.52,82.79],[-21.52,82.6],[-23.86,82.29],[-29.58,82.16],[-29.81,81.96],[-27.84,82.05],[-25.15,82],[-24.29,81.7],[-23.1,82.01],[-21.34,82.07],[-21.23,81.6],[-23.07,80.93],[-21.93,81.05],[-20.01,81.57],[-17.45,81.4],[-15.55,81.83],[-12.43,81.68],[-11.42,81.48],[-14.5,80.76],[-16.76,80.57],[-15.94,80.43],[-16.87,80.2],[-19.43,80.26],[-20.14,79.8],[-19.28,79.68],[-19.07,79.15],[-20.95,78.55],[-21.75,77.79],[-20.86,77.91],[-19.49,77.72],[-20.68,77.62],[-20.23,77.37],[-18.34,77.21],[-18.51,76.78],[-20.94,76.89],[-21.88,76.57],[-21.42,76.26],[-20.1,76.22],[-19.37,75.39],[-20.99,75.07],[-20.61,74.73],[-19.99,74.98],[-19.37,74.28],[-21.13,74.11],[-22.33,74.29],[-21.99,73.97],[-20.37,73.85],[-20.51,73.49],[-22.19,73.27],[-24.16,73.77],[-26.75,73.12],[-23.9,73.4],[-22.04,72.92],[-22.29,72.12],[-24.07,72.5],[-24.63,73.04],[-26.66,72.72],[-24.77,72.87],[-24.67,72.44],[-21.96,71.74],[-21.52,70.53],[-22.69,70.44],[-23.97,70.65],[-24.56,71.22],[-25.89,71.57],[-25.74,71.18],[-26.72,70.95],[-28.3,71.01],[-28.15,70.66],[-29.04,70.46],[-26.51,70.4],[-27.56,70.12],[-25.53,70.35],[-22.29,70.13],[-23.01,69.81],[-26.48,68.68],[-30.61,68.12],[-32.33,68.44],[-32.16,67.99],[-33.16,67.63],[-34.1,66.73],[-36.38,65.83],[-38,65.71],[-37.29,66.32],[-38.64,65.63],[-40.19,65.52],[-39.58,65.34],[-41.09,65.1],[-40.18,64.48],[-40.78,64.22],[-40.55,63.73],[-42.06,62.69],[-42.72,60.77],[-43.12,60.06],[-44.12,59.83],[-46.05,60.61],[-45.85,61.18],[-46.87,60.82],[-48.21,60.86],[-48.92,61.28],[-49.55,62.23],[-51.47,63.64],[-51.4,64.62],[-51.92,64.22],[-52.35,65.46],[-53.2,65.59],[-52.92,66.24],[-53.61,66.15],[-53.04,66.83],[-53.88,67.14],[-53.15,68.21],[-51.6,68.06],[-51.21,68.33],[-53.38,68.3],[-53.04,68.61],[-51.62,68.53],[-50.29,70.01],[-52.26,70.06],[-54.01,70.42],[-54.16,70.82],[-52.8,70.75],[-51.53,70.44],[-51.38,71.12],[-53.01,71.18],[-53.44,71.58],[-54.69,71.37],[-55.59,71.55],[-55.6,72.45],[-54.74,72.87],[-56.1,73.56],[-55.93,73.9],[-56.71,74.22],[-56.26,74.53],[-58.6,75.38],[-58.52,75.69],[-61.38,76.18],[-63.44,76.34],[-65.46,76.13],[-68.15,76.07],[-69.4,76.44],[-68.22,76.68],[-70.44,76.81],[-70.86,77.17],[-68.59,77.34],[-66.39,77.28],[-66.69,77.68],[-69.35,77.47],[-72.79,78.16],[-72.39,78.5],[-68.99,78.86],[-67.35,79.12],[-65.97,79.13],[-64.54,80.14],[-67.06,80.12],[-66.61,80.53],[-64.51,81],[-63.06,80.89],[-62.99,81.21],[-61.44,81.13],[-61.23,81.7],[-59.9,81.93],[-56.86,81.46],[-59.26,82.01],[-54.73,82.35],[-53.04,81.87],[-53.02,82.32],[-50.9,81.89],[-49.54,81.92],[-50.99,82.46],[-48.86,82.41],[-45.29,81.83],[-44.53,81.85],[-44.24,82.37],[-45.55,82.72],[-41.43,82.78],[-46.14,82.86],[-43.2,83.26],[-41.3,83.1],[-40.36,83.33],[-38.28,83],[-38.75,83.37],[-37.83,83.49],[-32.99,83.6]]],[[[-52.73,69.94],[-52.11,69.49],[-53.58,69.26],[-54.92,69.71],[-54.37,70.32]]],[[[-44.87,82.08],[-46.75,82.35],[-47.27,82.66],[-46.4,82.69],[-44.75,82.4]]],[[[-25.43,70.92],[-25.4,70.65],[-27.9,70.45],[-27.71,70.9],[-25.82,71.04]]],[[[12.57,55.79],[11.86,54.77],[10.98,55.72],[12.58,56.06]]],[[[9.74,54.83],[8.67,54.9],[8.13,55.6],[8.16,56.61],[8.62,57.11],[9.55,57.23],[10.53,57.73],[10.28,56.62],[10.85,56.52],[9.59,55.49]]],[[[18.83,49.51],[16.95,48.6],[14.97,48.98],[14.69,48.6],[13.82,48.77],[12.63,49.46],[12.45,50.35],[14.37,50.9],[14.81,50.86],[16.42,50.57]]],[[[32.71,35.17],[34,35.06],[32.94,34.58],[32.32,34.95]]],[[[13.58,45.52],[15.34,45.47],[15.64,46.2],[16.52,46.5],[17.81,45.79],[18.91,45.93],[19.01,44.87],[18.66,45.08],[16.92,45.28],[15.74,44.77],[17.58,42.94],[16.9,43.39],[15.99,43.52],[15.12,44.26],[14.86,45.08],[14.31,45.34],[13.97,44.84]]],[[[-7.99,10.16],[-6.96,10.2],[-6.26,10.72],[-6.04,10.19],[-5.52,10.43],[-4.33,9.65],[-3.22,9.9],[-2.69,9.48],[-2.51,8.21],[-3.23,6.81],[-2.82,5.15],[-3.02,5.13],[-4.04,5.23],[-5.56,5.09],[-7.54,4.35],[-7.45,5.84],[-8.6,6.51],[-8.49,7.56],[-7.68,8.41],[-8.14,9.5]]],[[[30.75,-8.19],[28.97,-8.46],[28.4,-9.22],[28.64,-10.67],[28.36,-11.48],[29.06,-12.35],[29.8,-12.15],[29.8,-13.39],[29.01,-13.37],[28.36,-12.48],[26.95,-11.9],[25.35,-11.62],[25.32,-11.24],[24.33,-11.37],[23.97,-10.87],[22.28,-11.19],[22.2,-10.04],[21.81,-9.47],[21.75,-7.31],[20.61,-7.28],[20.48,-6.92],[19.53,-7.14],[19.34,-7.97],[17.54,-8.08],[16.98,-7.26],[16.7,-6.16],[16.31,-5.87],[13.07,-5.87],[12.21,-5.76],[12.45,-5.07],[13.07,-4.63],[13.42,-4.84],[14.36,-4.3],[14.78,-4.85],[16.15,-3.46],[16.22,-2.18],[16.98,-1.14],[17.75,-.55],[18.07,2.01],[18.61,3.48],[18.57,4.26],[19.5,5.13],[20.56,4.46],[22.42,4.14],[22.75,4.65],[25.53,5.31],[27.4,5.11],[28.19,4.35],[29.68,4.59],[30.84,3.49],[30.73,2.46],[31.25,2.04],[29.94,.82],[29.58,-1.39],[28.86,-2.45],[29.01,-2.72],[29.4,-4.45],[29.34,-4.98],[29.71,-6.62],[30.31,-7.2]]],[[[11.13,-3.92],[11.94,-3.32],[11.6,-2.34],[12.45,-2.33],[12.43,-1.93],[14.09,-2.47],[14.38,-1.89],[14.48,-.62],[13.86,-.2],[14.43,.9],[14.18,1.37],[13.28,1.24],[13.29,2.16],[15.74,1.92],[16.18,2.27],[16.57,3.46],[17.44,3.68],[18.61,3.48],[18.07,2.01],[17.75,-.55],[16.98,-1.14],[16.22,-2.18],[16.15,-3.46],[14.78,-4.85],[14.36,-4.3],[13.42,-4.84],[13.07,-4.63],[12.02,-5]]],[[[107.97,21.51],[106.66,21.98],[106.78,22.78],[105.84,22.92],[105.27,23.34],[103.91,22.54],[103.01,22.45],[102.43,22.73],[102.13,22.38],[101.67,22.46],[101.73,21.16],[101.14,21.57],[100.22,21.46],[99.92,22.03],[99.19,22.13],[99.34,23.1],[98.86,23.19],[98.83,24.09],[97.63,23.89],[97.53,24.49],[98.17,25.59],[98.62,25.83],[98.65,27.57],[98.3,27.55],[97.66,28.5],[97.32,28.22],[96.6,28.46],[96.04,29.45],[95.42,29.05],[94.62,29.31],[93.21,28.59],[92.66,27.95],[91.63,27.76],[91.6,27.95],[89.54,28.11],[88.89,27.32],[88.62,28.09],[88.11,27.87],[85.95,27.93],[85.12,28.32],[84.1,29.22],[83.58,29.18],[82.04,30.33],[81.01,30.16],[78.74,31.32],[78.39,32.52],[79.22,32.5],[78.8,33.5],[78.97,34.23],[78.28,34.65],[77.8,35.5],[76.77,35.66],[76.15,35.83],[75.84,36.65],[74.54,37.02],[74.89,37.23],[75.12,37.39],[74.75,38.51],[73.8,38.61],[73.63,39.45],[73.99,40.04],[75.58,40.61],[76.48,40.45],[76.82,40.98],[78.12,41.08],[78.36,41.37],[80.21,42.19],[80.16,42.67],[80.79,43.16],[80.35,44.1],[80.46,44.75],[80.06,45.01],[81.69,45.35],[82.48,45.12],[82.32,45.6],[83.19,47.19],[84.79,46.83],[85.66,47.25],[85.75,48.38],[86.55,48.53],[87.32,49.09],[87.81,49.16],[87.98,48.55],[89.05,48],[90.31,47.68],[90.87,46.95],[90.88,45.2],[93.66,44.9],[95.35,44.28],[96.39,42.72],[97.21,42.79],[99.47,42.57],[99.98,42.68],[101.71,42.47],[101.97,42.22],[103.71,41.75],[105.2,41.74],[106.77,42.29],[109.44,42.46],[110.4,42.77],[111.01,43.34],[111.93,43.71],[111.4,44.37],[111.9,45.06],[113.59,44.75],[114.52,45.36],[115.68,45.46],[116.56,46.29],[118.31,46.72],[119.71,46.61],[119.71,47.15],[118.5,47.98],[117.35,47.65],[116.76,47.87],[115.9,47.69],[115.56,47.95],[116.68,49.82],[117.87,49.51],[119.26,50.07],[119.16,50.41],[120.07,51.6],[120.68,51.97],[120.66,52.57],[120.1,52.79],[120.98,53.28],[123.61,53.55],[125.65,53.04],[126.31,52.4],[126.92,51.1],[128,49.57],[129.5,49.39],[130.55,48.86],[131,47.69],[132.56,47.77],[134.29,48.37],[134.75,47.71],[134.17,47.3],[133.86,46.25],[132.94,45.03],[131.85,45.33],[131.08,44.91],[131.26,43.38],[130.53,42.54],[129.9,43],[129.72,42.48],[128.92,42.04],[128.04,41.99],[128.15,41.39],[126.9,41.78],[125.99,40.9],[124.36,40],[123.03,39.67],[121.65,38.86],[121.28,39.39],[122.27,40.54],[121.18,40.9],[120.48,40.23],[119.59,39.9],[118.91,39.17],[117.78,39.13],[117.56,38.62],[118.01,38.18],[118.94,38.04],[118.95,37.33],[119.45,37.13],[120.75,37.83],[121.64,37.46],[122.6,37.43],[122.52,36.95],[120.99,36.6],[119.43,35.3],[119.2,34.75],[120.27,34.27],[120.87,33.02],[121.87,31.7],[120.71,31.98],[121.66,31.32],[121.16,30.3],[122.08,29.87],[121.92,29.13],[121.1,28.29],[119.88,26.33],[119.59,25.37],[119.14,25.41],[118.56,24.58],[116.63,23.35],[116.47,22.95],[114.27,22.54],[114.01,22.51],[113.53,22.25],[113.48,22.2],[112.3,21.74],[110.41,21.34],[110.12,20.26],[109.68,21.13],[109.93,21.48]]],[[[110.89,19.99],[111.01,19.66],[110.45,18.75],[109.52,18.22],[108.7,18.54],[108.69,19.34],[109.31,19.9]]],[[[23.98,19.5],[23.98,15.78],[23.11,15.7],[22.23,13.33],[21.83,12.79],[22.35,12.66],[22.86,10.92],[22.49,11],[20.34,9.13],[19.15,9.02],[18.59,8.06],[17.65,7.98],[16.79,7.55],[16.54,7.86],[15.48,7.52],[15.11,8.56],[13.98,9.69],[14.24,9.98],[15.65,10.01],[15.03,11.11],[15.08,11.85],[14.52,12.98],[14.06,13.08],[13.61,13.7],[13.45,14.38],[14.37,15.75],[15.47,16.91],[15.73,19.9],[15.95,20.3],[15.18,21.52],[14.98,23],[15.98,23.45]]],[[[24.15,8.67],[25.19,7.52],[26.36,6.64],[27.4,5.11],[25.53,5.31],[22.75,4.65],[22.42,4.14],[20.56,4.46],[19.5,5.13],[18.57,4.26],[18.61,3.48],[17.44,3.68],[16.57,3.46],[16.18,2.27],[16.07,2.91],[15.13,3.83],[14.56,5.28],[14.77,6.32],[15.48,7.52],[16.54,7.86],[16.79,7.55],[17.65,7.98],[18.59,8.06],[19.15,9.02],[20.34,9.13],[22.49,11],[22.86,10.92],[23.65,9.82],[23.54,8.82]]],[[[8.56,4.76],[9.06,6.01],[10.14,7],[10.61,7.06],[11.15,6.44],[11.86,7.12],[12.4,8.6],[13.89,11.14],[14.56,11.49],[14.63,12.11],[14.06,13.08],[14.52,12.98],[15.08,11.85],[15.03,11.11],[15.65,10.01],[14.24,9.98],[13.98,9.69],[15.11,8.56],[15.48,7.52],[14.77,6.32],[14.56,5.28],[15.13,3.83],[16.07,2.91],[16.18,2.27],[15.74,1.92],[13.29,2.16],[11.33,2.17],[9.8,2.3],[9.95,3.08],[9.56,3.8]]],[[[107.52,14.7],[107.33,14.13],[107.61,13.44],[107.39,12.26],[106,11.76],[105.76,10.99],[105.02,10.89],[104.43,10.41],[103.15,10.91],[102.93,11.71],[102.32,13.54],[103.2,14.33],[105.18,14.35],[105.9,13.93],[106.5,14.58],[106.82,14.31]]],[[[100.12,20.32],[99.46,20.36],[98.92,19.77],[98.02,19.75],[97.75,18.62],[97.79,17.68],[98.82,16.18],[98.25,14.81],[99.14,13.72],[99.11,13.1],[99.61,11.78],[98.76,10.66],[98.7,10.19],[98.47,10.68],[98.74,11.59],[98.57,13.16],[97.81,14.86],[97.72,16.57],[97.38,16.52],[96.97,17.32],[96.62,16.56],[94.66,15.9],[94.23,16.02],[94.59,17.57],[94.09,18.85],[93.49,19.37],[94,19.44],[93,20.07],[92.32,20.79],[92.57,21.98],[92.97,22],[93.37,23.13],[93.31,24.02],[94.13,23.88],[95.13,26.04],[95.13,26.6],[96.06,27.22],[97.04,27.1],[97.32,28.22],[97.66,28.5],[98.3,27.55],[98.65,27.57],[98.62,25.83],[98.17,25.59],[97.53,24.49],[97.63,23.89],[98.83,24.09],[98.86,23.19],[99.34,23.1],[99.19,22.13],[99.92,22.03],[100.22,21.46],[101.14,21.57]]],[[[30.56,-2.4],[30.79,-3.28],[29.72,-4.46],[29.4,-4.45],[29.01,-2.72]]],[[[.9,10.99],[-.07,11.12],[-2.83,11],[-2.69,9.48],[-3.22,9.9],[-4.33,9.65],[-5.52,10.43],[-5.29,11.83],[-4.43,12.34],[-4.05,13.38],[-3.3,13.28],[-2.46,14.27],[-.76,15.05],[.22,14.91],[.99,13.04],[2.1,12.7],[2.39,11.9],[1.98,11.42]]],[[[28.01,41.97],[27.29,42.08],[26.32,41.72],[25.25,41.24],[24.52,41.55],[22.92,41.34],[23.01,41.72],[22.34,42.31],[22.98,43.19],[22.56,43.45],[22.7,44.24],[23.23,43.87],[25.5,43.67],[27.09,44.17],[28.59,43.74],[27.48,42.47]]],[[[25.26,-17.79],[26.17,-19.54],[27.7,-20.53],[28.05,-21.57],[28.99,-21.78],[29.36,-22.19],[28.21,-22.69],[26.99,-23.7],[26.84,-24.24],[25.91,-24.75],[25.58,-25.61],[24.75,-25.82],[23.27,-25.27],[22.64,-26.07],[21.65,-26.85],[20.74,-26.85],[20.79,-25.92],[19.98,-24.78],[19.98,-22],[20.97,-22],[20.98,-18.32],[23.3,-18.03],[23.58,-18.45],[24.36,-17.98]]],[[[19.19,43.53],[18.44,42.97],[18.44,42.56],[17.67,42.9],[17.58,42.94],[15.74,44.77],[16.92,45.28],[18.66,45.08],[19.01,44.87],[19.58,44.04]]],[[[91.63,27.76],[92.05,26.88],[89.77,26.7],[88.86,26.96],[88.89,27.32],[89.54,28.11],[91.6,27.95]]],[[[1.62,6.22],[1.6,9.05],[1.33,10],[.77,10.39],[.9,10.99],[1.98,11.42],[2.39,11.9],[2.88,12.37],[3.59,11.7],[3.84,10.61],[3.04,9.08],[2.77,9.05],[2.71,6.37]]],[[[4.22,51.39],[4.76,51.49],[5.83,51.13],[5.99,50.75],[6.12,50.12],[5.79,49.54],[4.14,49.98],[2.53,51.1],[3.35,51.38]]],[[[31.76,52.1],[30.98,52.05],[30.53,51.6],[29.35,51.38],[29.14,51.62],[27.27,51.61],[25.93,51.91],[24.36,51.87],[23.6,51.52],[23.2,52.26],[23.84,52.66],[23.48,53.94],[24.77,53.97],[25.55,54.33],[25.86,54.92],[26.76,55.29],[26.6,55.67],[28.15,56.14],[30.91,55.57],[30.8,54.78],[31.75,53.81],[32.7,53.34],[31.42,53.2]]],[[[89.05,22.09],[88.57,23.67],[88.72,24.28],[88.02,24.63],[88.77,25.49],[88.08,25.89],[88.52,26.52],[89.82,25.94],[89.83,25.29],[92.05,25.17],[92.38,25.01],[91.17,23.58],[91.62,22.98],[92.25,23.68],[92.57,21.98],[92.32,20.79],[91.48,22.88],[90.95,22.6],[90.6,23.13],[90.59,22.26],[89.35,21.72]]],[[[48.87,38.44],[48.02,38.82],[48.32,39.4],[47.77,39.65],[46.49,38.91],[46.2,39.59],[45.58,39.98],[45.96,40.23],[45,41.29],[45.28,41.45],[46.46,41.07],[46.43,41.89],[47.86,41.21],[48.57,41.85],[49.23,41.03],[50.37,40.28],[49.55,40.19]]],[[[9.53,47.27],[9.52,47.52],[10.31,47.31],[12.21,47.72],[13.02,47.48],[12.81,48.16],[13.82,48.77],[14.69,48.6],[14.97,48.98],[16.95,48.6],[17.15,48.01],[16.55,47.75],[16.09,46.86],[14.5,46.42],[13.7,46.52],[12.39,46.7],[12.17,47.08],[10.45,46.87],[9.58,47.06]]],[[[143.18,-11.96],[143.75,-14.35],[144.47,-14.23],[145.29,-14.94],[145.43,-16.41],[146.13,-17.64],[146.02,-18.18],[146.48,-19.08],[147.42,-19.38],[148.6,-20.15],[149.45,-21.58],[149.59,-22.26],[150.76,-22.58],[150.84,-23.46],[151.9,-24.2],[153.17,-25.96],[153.12,-27.19],[153.58,-28.24],[152.95,-31.43],[152.47,-32.44],[151.29,-33.58],[150.69,-35.18],[150.2,-35.83],[149.93,-37.53],[148.26,-37.83],[146.86,-38.66],[146.16,-38.87],[145.4,-38.54],[144.89,-37.9],[143.54,-38.82],[142.61,-38.45],[141.43,-38.36],[140.63,-38.03],[139.78,-37.25],[139.86,-36.66],[138.97,-35.58],[138.19,-35.61],[138.49,-34.76],[138.09,-34.17],[137.69,-35.14],[137.49,-34.16],[137.93,-33.58],[137.79,-32.82],[137.24,-33.63],[136.43,-34.03],[135.65,-34.94],[134.79,-33.33],[134.3,-33.17],[134.23,-32.55],[132.76,-31.96],[132.21,-32.01],[131.14,-31.5],[128.95,-31.7],[127.32,-32.26],[125.92,-32.3],[124.13,-33.13],[123.65,-33.84],[122.15,-33.99],[121.41,-33.83],[119.85,-33.97],[118.14,-34.99],[116.52,-34.99],[115.01,-34.26],[114.99,-33.51],[115.68,-33.19],[115.74,-31.89],[115.08,-30.56],[114.96,-29.43],[114.17,-28.08],[114.03,-27.35],[113.33,-26.42],[114.09,-26.39],[114.21,-25.85],[113.42,-24.44],[113.76,-23.42],[113.68,-22.64],[114.12,-21.83],[114.14,-22.48],[114.86,-21.74],[116.71,-20.65],[117.41,-20.72],[120.88,-19.66],[122.36,-18.04],[122.16,-17.31],[122.97,-16.44],[123.56,-17.52],[123.49,-16.49],[124.46,-16.34],[124.44,-15.49],[126.18,-14],[126.9,-13.74],[128.2,-14.75],[129.85,-14.83],[129.38,-14.39],[130.17,-12.96],[131.29,-12.07],[131.44,-12.28],[132.63,-12.04],[132.67,-11.65],[131.81,-11.27],[135.22,-12.22],[135.79,-11.91],[136.26,-12.43],[136.54,-11.96],[136.95,-12.35],[136.46,-13.23],[135.93,-13.3],[135.53,-15],[139.01,-16.9],[140.04,-17.7],[140.83,-17.41],[141.22,-16.65],[141.63,-15.06],[141.47,-13.8],[141.69,-12.35],[142.17,-10.95],[142.46,-10.71]]],[[[145.04,-40.79],[146.32,-41.16],[148.29,-40.95],[148.3,-42.04],[147.98,-43.16],[147.35,-42.93],[146.87,-43.61],[146.04,-43.55],[145.49,-42.93],[144.65,-40.98]]],[[[44.77,39.7],[43.71,40.17],[43.44,41.11],[45,41.29],[45.96,40.23],[45.58,39.98],[46.2,39.59],[46.49,38.91],[46.11,38.88],[45.77,39.38]]],[[[23.97,-10.87],[23.96,-12.99],[21.98,-13],[21.98,-15.95],[22.15,-16.6],[23.38,-17.64],[21.42,-18],[18.96,-17.8],[18.4,-17.4],[13.94,-17.39],[13.1,-16.97],[11.74,-17.25],[11.75,-15.83],[11.97,-15.63],[12.55,-13.44],[13.42,-12.52],[13.85,-11.05],[13,-9.05],[13.38,-8.37],[12.3,-6.09],[13.07,-5.87],[16.31,-5.87],[16.7,-6.16],[16.98,-7.26],[17.54,-8.08],[19.34,-7.97],[19.53,-7.14],[20.48,-6.92],[20.61,-7.28],[21.75,-7.31],[21.81,-9.47],[22.2,-10.04],[22.28,-11.19]]],[[[8.58,36.94],[8.21,36.49],[8.39,35.2],[7.52,34.08],[7.73,33.27],[9.05,32.07],[9.52,30.23],[9.31,30.12],[9.84,28.97],[9.86,26.55],[9.45,26.07],[10.25,24.59],[11.51,24.32],[11.97,23.52],[7.48,20.87],[5.84,19.48],[4.23,19.14],[3.11,19.15],[3.2,19.79],[1.69,20.38],[1.15,21.1],[-4.82,25],[-8.69,27.29],[-8.69,27.66],[-8.66,28.72],[-7.09,29.63],[-5.45,29.96],[-4.97,30.47],[-3.62,31.07],[-3.83,31.66],[-2.45,32.13],[-1.28,32.09],[-1.06,32.47],[-1.68,33.32],[-1.79,34.75],[-2.22,35.1],[1.26,36.52],[2.59,36.6],[3.78,36.9],[5.42,36.68],[6.49,37.09]]],[[[19.34,41.87],[19.65,42.63],[20.06,42.55],[20.57,41.87],[20.49,41.27],[20.96,40.85],[20.38,39.8],[20,39.71],[19.34,40.66],[19.58,41.79]]],[[[66.52,37.35],[67.76,37.17],[68.07,36.95],[69.49,37.55],[70.25,37.66],[70.88,38.46],[71.55,37.93],[71.43,37.13],[71.8,36.69],[73.48,37.47],[74.89,37.23],[74.54,37.02],[72.62,36.83],[71.19,36.04],[71.62,35.18],[70.97,34.53],[71.05,34.05],[69.87,33.9],[70.26,33.29],[69.5,33.02],[69.28,31.94],[68.87,31.63],[68.16,31.8],[66.4,30.91],[66.18,29.84],[64.1,29.39],[62.48,29.41],[60.84,29.86],[61.79,30.83],[61.66,31.38],[60.85,31.48],[60.56,33.14],[60.92,33.51],[60.49,34.09],[61.26,35.62],[62.31,35.17],[63.11,35.82],[64.51,36.34],[64.82,37.13],[65.76,37.57]]]]};var Ni=100,hi=Math.PI/180,Fn=(i,e,t=Ni,n=new P)=>n.set(Math.cos(e*hi)*Math.sin(i*hi)*t,Math.sin(e*hi)*t,Math.cos(e*hi)*Math.cos(i*hi)*t),Go={nld:[4.9,52.2],can:[-79.4,43.7],usa:[-74,40.7],mex:[-99.1,19.4]},au={nld:[8,53],can:[-103,57],usa:[-100,40],mex:[-103,24],later:[-59,-12]};function Np(i,e,t){let n=[],s=[],r=new P,a=(f,m,x)=>{Fn(f[0],f[1],m,r),n.push(r.x,r.y,r.z),x?s.push(x.x,x.y,x.z):s.push(r.x/m,r.y/m,r.z/m)},o=(f,m)=>Math.hypot((f[0]-m[0])*Math.cos((f[1]+m[1])/2*hi),f[1]-m[1]),l=(f,m)=>[(f[0]+m[0])/2,(f[1]+m[1])/2],c=(f,m,x)=>{let p=o(f,m),g=o(m,x),b=o(x,f),A=Math.max(p,g,b);if(A>5)if(A===p){let S=l(f,m);c(f,S,x),c(S,m,x)}else if(A===g){let S=l(m,x);c(f,m,S),c(f,S,x)}else{let S=l(x,f);c(f,m,S),c(S,m,x)}else a(f,e),a(m,e),a(x,e)},h=new P,d=new P;for(let f of i){let m=f.map(p=>p.map(g=>new ce(...g)));_n.isClockWise(m[0])&&m[0].reverse(),m.slice(1).forEach(p=>_n.isClockWise(p)||p.reverse());let x=m.flat().map(p=>[p.x,p.y]);for(let[p,g,b]of _n.triangulateShape(m[0],m.slice(1)))c(x[p],x[g],x[b]);for(let p of m)for(let g=0;g<p.length;g++){let b=p[g].toArray(),A=p[(g+1)%p.length].toArray();Fn(...b,1,r),Fn(...A,1,d),h.subVectors(d,r).cross(r).normalize();let S=h.clone();a(b,t,S),a(A,t,S),a(A,e,S),a(b,t,S),a(A,e,S),a(b,e,S)}}let u=new pt;return u.setAttribute("position",new $e(n,3)),u.setAttribute("normal",new $e(s,3)),u}var Up=(i,e)=>{let t=[],n=new P;for(let r of i)for(let a of r)for(let o=0;o<a.length;o++)for(let l of[a[o],a[(o+1)%a.length]])Fn(l[0],l[1],e,n),t.push(n.x,n.y,n.z);let s=new pt;return s.setAttribute("position",new $e(t,3)),s};function ou(){let i=new Vt,e={value:new P},t={value:new P},n="varying vec3 vP,vN;void main(){vP=position;vN=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",s=(x,p,g={})=>new Tt({uniforms:{uC:{value:new Be(x)},uEye:e,uL:t,...g},vertexShader:n,fragmentShader:`varying vec3 vP,vN;uniform vec3 uC,uEye,uL;${p}`});i.add(new ut(new Zn(Ni,128,96),s("#c6d2df",`uniform vec3 uRim;
    float line(float d,float w){float f=fwidth(d);return 1.-smoothstep(w*f,(w+1.)*f,abs(fract(d-.5)-.5));}
    void main(){vec3 n=normalize(vP),v=normalize(uEye-vP);float l=dot(n,uL)*.5+.5;vec3 c=uC*mix(.80,1.06,smoothstep(.15,1.,l));
      float lat=asin(clamp(n.y,-1.,1.))/${(15*hi).toFixed(6)},lon=atan(n.x,n.z)/${(15*hi).toFixed(6)};
      c=mix(c,uRim,max(line(lat,.1),line(lon,.1)*step(abs(lat),5.))*.38);
      c=mix(c,uRim,pow(1.-max(dot(n,v),0.),3.)*.85);gl_FragColor=vec4(c,1.);}`,{uRim:{value:new Be("#f6f8fa")}})));let r="void main(){vec3 n=normalize(vP),N=normalize(vN),v=normalize(uEye-vP);float top=step(.9,dot(n,N)),l=dot(n,uL)*.5+.5;vec3 c=uC*mix(.86,1.05,smoothstep(.2,1.,l))*mix(.74,1.,top);c=mix(c,vec3(.965,.973,.98),pow(1.-max(dot(n,v),0.),3.5)*.7);gl_FragColor=vec4(c,1.);}",a={},o={rest:"#f7f7f5",later:"#eceef0",can:"#a9bacf",usa:"#a9bacf",mex:"#a9bacf",nld:"#1b2a49"};for(let x in o){let p=a[x]=s(o[x],r);p.side=Rt,p.userData.to=new Be(o[x]),i.add(new ut(Np(Ec[x],Ni+.9,Ni-.2),p)),x!=="nld"&&i.add(new Vs(Up(Ec[x],Ni+.93),new ls({color:x==="rest"||x==="later"?"#c3ccd6":"#f7f8fa"})))}let l={value:new ce(1,1)},c={value:0},h={},d=new P,u=new P;for(let x of["can","usa","mex"]){Fn(...Go.nld,1,d),Fn(...Go[x],1,u);let p=d.angleTo(u),g=96,b=[];for(let R=0;R<=g;R++){let D=R/g,F=d.clone().multiplyScalar(Math.sin((1-D)*p)/Math.sin(p)).addScaledVector(u,Math.sin(D*p)/Math.sin(p));b.push(F.multiplyScalar(Ni+1.4+Math.sin(D*Math.PI)*p*11))}let A=[],S=[],E=[],T=[];b.forEach((R,D)=>{let F=b[Math.min(g,D+1)],L=b[Math.max(0,D-1)],O=F.clone().sub(L);for(let G of[-1,1])A.push(R.x,R.y,R.z),S.push(O.x,O.y,O.z),E.push(D/g,G);D<g&&T.push(D*2,D*2+1,D*2+2,D*2+1,D*2+3,D*2+2)});let _=new pt;_.setAttribute("position",new $e(A,3)),_.setAttribute("dir",new $e(S,3)),_.setAttribute("uv",new $e(E,2)),_.setIndex(T);let M={uOn:{value:0},uDraw:{value:1},uDir:{value:1}},I=new ut(_,new Tt({uniforms:{...M,uRes:l,uT:c},transparent:!0,side:Rt,depthWrite:!1,vertexShader:"attribute vec3 dir;uniform vec2 uRes;uniform float uOn;varying vec2 vU;void main(){vU=uv;vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+dir*.2,1.);vec2 d=normalize((b.xy/b.w-a.xy/a.w)*uRes+1e-6);a.xy+=vec2(-d.y,d.x)*uv.y*mix(1.6,3.4,uOn)/uRes*a.w;gl_Position=a;}",fragmentShader:"varying vec2 vU;uniform float uOn,uDraw,uDir,uT;void main(){float x=uDir>0.?vU.x:1.-vU.x;if(x>uDraw)discard;float e=smoothstep(1.,.55,abs(vU.y));float h=smoothstep(.10,0.,abs(fract(uT*.16)*1.3-.15-x));vec3 c=mix(vec3(.39,.44,.54),vec3(.70,.30,.21),uOn);c=mix(c,vec3(.93,.62,.50),h*uOn);gl_FragColor=vec4(c,e*mix(.55,1.,uOn));}"}));I.renderOrder=3,I.frustumCulled=!1,i.add(I),h[x]=M}let f={};for(let x in Go){let p=new ut(new qs(1.5,32),new as({color:"#b4553f"}));Fn(...Go[x],Ni+1.15,p.position),p.lookAt(p.position.clone().multiplyScalar(2)),i.add(p),f[x]=p}let m={sel:new Be("#2c3f61"),can:new Be(o.can),hov:new Be("#7d93b1")};return{group:i,res:l,tick(x,p,{sel:g,hover:b,dir:A,t:S,time:E}){e.value.copy(x.position),t.value.copy(x.position).normalize().add(new P(-.35,.55,0)).normalize(),c.value=E;let T=1-Math.exp(-p*7);for(let _ of["can","usa","mex"]){a[_].uniforms.uC.value.lerp(g===_?m.sel:b===_?m.hov:m.can,T);let M=h[_];M.uOn.value+=(+(!g||g===_)-M.uOn.value)*T,M.uDraw.value=g?g===_?S:1:S,M.uDir.value=A;let I=!g||g===_?1:.55;f[_].scale.setScalar(f[_].scale.x+(I-f[_].scale.x)*T)}}}}var Rc=[{id:"start",top:"#8ea3ba",mid:"#c0ccd7",hor:"#f0ece5",sun:"#fff5e4",sunAt:[1,.19,-.36],glow:.9,light:[-.75,.55,.5],lt:"#fffaf2",sd:"#7d8da3",fog:.0066,cloud:0,deep:"#29425f",sea:"#6b86a0",crest:"#f4f6f6",shal:"#9fb3bf",night:0,pos:[-22.7,1.9,9.3],look:[0,3.5,.3],rel:1,fov:38,sh:[-.225,.02,.03,.06],size:20,m:{pos:[-29.5,2,10]}},{id:"mist",top:"#b4bfc9",mid:"#c8d0d6",hor:"#e2e6e8",sun:"#f3f4f3",sunAt:[-1,.25,.2],glow:.3,light:[-.5,.7,.4],lt:"#f4f6f6",sd:"#98a5b3",fog:.02,cloud:0,deep:"#6f8294",sea:"#93a4b2",crest:"#eef1f2",shal:"#b0bec7",night:0,pos:[26,9.2,9.9],look:[-20,2.6,-1],rel:1,fov:42,sh:[.25,.06,.04,-.2],size:32,m:{pos:[37.2,11.9,11.2],look:[-20,2.6,1.5]}},{id:"licht",top:"#101a30",mid:"#25375a",hor:"#8093ab",sun:"#e6dccb",sunAt:[-1,.04,-.75],glow:.8,light:[-.6,.5,.55],lt:"#c9d3e0",sd:"#3a4966",fog:.0056,cloud:0,deep:"#101b30",sea:"#2b4060",crest:"#c6d0db",shal:"#4d6480",night:.85,pos:[-97,4.6,34],look:[-131,5.6,-3],fov:42,sh:[.25,.17,.02,-.13],size:40,m:{pos:[-108,5,33]}},{id:"ter-plaatse",top:"#93a9be",mid:"#c3cfd9",hor:"#eeebe5",sun:"#fff6e6",sunAt:[-1,.2,.55],glow:.8,light:[.35,.6,.75],lt:"#fffaf2",sd:"#7c8ca1",fog:.0064,cloud:0,deep:"#2f4a66",sea:"#7189a1",crest:"#f4f6f6",shal:"#a5b7c2",night:0,pos:[17.1,3.4,24.2],look:[-3,3.4,-1],rel:1,fov:42,sh:[.25,.16,.02,-.14],size:32,m:{pos:[17.1,3.9,25]}}],Ho=[[-37,-1],[-92,4],[-118,9],[-226,23]],Cc=[1,1,1,1.04].map(i=>i*Math.PI);var Ui=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),rn=(i,e,t)=>i+(e-i)*t,cn=(i,e,t)=>(t=Ui((t-i)/(e-i)),t*t*(3-2*t)),lu={top:"uTop",mid:"uMid",hor:"uHor",sun:"uSun",lt:"uLight",sd:"uShade",deep:"uDeep",sea:"uSea",crest:"uCrest",shal:"uShal"},cu={fog:"uFog",night:"uNight",cloud:"uCloud",glow:"uGlow"},hu=i=>new Promise((e,t)=>new nr().load(i,n=>{n.generateMipmaps=!1,n.minFilter=Lt,e(n)},void 0,t)),uu=(i,e,t,n,s)=>.5*(2*e+(t-i)*s+(2*i-5*e+4*t-n)*s*s+(3*e-i-3*t+n)*s*s*s),du="#eef1f4";async function f7(i,{base:e="/assets/sea/",logo:t="/assets/logo.svg",small:n=!1,reduced:s=!1}={}){let r=new Fo({canvas:i,antialias:!0,powerPreference:"high-performance"});r.outputColorSpace=vi,r.shadowMap.enabled=!0,r.shadowMap.type=Ai,r.setClearColor(du),r.autoClear=!1;let a=new Image;a.src=t;let[o,l]=await Promise.all([hu(e+"coast-na.png"),hu(e+"coast-nl.png"),a.decode().catch(()=>{})]),c={na:{tex:o,box:Ss.boxNA},nl:{tex:l,box:Ss.boxNL}},h=()=>new Promise(ee=>setTimeout(ee)),d=new yi,u=new kt(40,1,.3,1600),f=new rr("#fff",Math.PI);f.castShadow=!0,f.shadow.mapSize.setScalar(n?1024:2048),f.shadow.bias=-6e-4,f.shadow.normalBias=.04,f.shadow.radius=3,d.add(f,f.target),d.add($h());let m=Jh(c,n);d.add(m),await h();let x=eu(a.width?a:null);d.add(x),await h();let p=iu(c,n),g=ru(),b=tu();g.position.set(-143,0,-12),d.add(p.group,g,b),await h();let A=new yi,S=new kt(26,1,10,900),E=ou();A.add(E.group);let T=new yi,_=new Tt({uniforms:{uC:{value:new Be(du)},uA:{value:0}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform vec3 uC;uniform float uA;void main(){gl_FragColor=vec4(uC,uA);}"}),M=new ut(new wi(2,2),_);M.frustumCulled=!1,T.add(M);let I=1,R=1,D=!1,F=0,L={p:0,hover:null,mouse:[0,0],topics:su,drag:[0,0],demo:{on:!1,c:"mex",dir:1,t:1,x:.5,y:.5,r:.4}};L.globe=!1,L.size=(ee,oe,et)=>{I=ee,R=oe,D=ee/oe<.8,r.setPixelRatio(et),r.setSize(ee,oe,!1),E.res.value.set(ee,oe),Ut.uPx.value=1};let O=new Be,G=new Be,X=new P,z=new P,K=new P,W=new P,Q=[0,0],fe=Rc.length-1,Te=ee=>{let oe=Rc[Ui(ee,0,fe)];return D&&oe.m?{...oe,...oe.m}:oe},qe=ee=>{let oe=Ui(Math.floor(ee),0,Ho.length-2),et=Ui(ee-oe),Ee=be=>Ho[Ui(be,0,Ho.length-1)];return[0,1].map(be=>uu(Ee(oe-1)[be],Ee(oe)[be],Ee(oe+1)[be],Ee(oe+2)[be],et))};function Z(ee,oe,et,Ee){let be=Math.min(Math.floor(ee),fe-1),We=ee-be,q=cn(0,1,We),re=Te(be),se=Te(be+1);Ut.uTime.value=Ee,Ut.uSeed.value=0;for(let Ie in lu)Ut[lu[Ie]].value.copy(O.set(re[Ie])).lerp(G.set(se[Ie]),q);for(let Ie in cu)Ut[cu[Ie]].value=rn(re[Ie],se[Ie],q);Ut.uSunDir.value.set(...re.sunAt).normalize().lerp(X.set(...se.sunAt).normalize(),q),Ut.uSunDir.value.lengthSq()<.05&&(Ut.uSunDir.value.y+=.4),Ut.uSunDir.value.normalize();let[we,ue]=qe(ee),Ve=rn(Cc[be],Cc[be+1],q);x.position.set(we,Math.sin(Ee*.8)*.05,ue),x.rotation.set(Math.sin(Ee*.55)*.008,Ve,Math.sin(Ee*.7)*.006,"YXZ"),zo.uShip.value.set(we,ue,Math.cos(Ve),-Math.sin(Ve)),zo.uWake.value=1-cn(2.6,3,ee)*.55,x.userData.bow.visible=ee<2.8;let Ce=(Ie,ze)=>{let w=Te(Ie),v=w.rel?1:0;return[w[ze][0]+v*we,w[ze][1],w[ze][2]+v*ue]},Ze=We<.5?4*We*We*We:1-Math.pow(-2*We+2,3)/2,tt=rn(We,Ze,.75),ot=Ie=>{let ze=Ce(be-1,Ie),w=Ce(be,Ie),v=Ce(be+1,Ie),B=Ce(be+2,Ie);return[0,1,2].map(te=>rn(rn(w[te],v[te],tt),uu(ze[te],w[te],v[te],B[te],tt),.3))};K.set(...ot("pos")),z.set(...ot("look"));let N=K.distanceTo(z);s||(X.subVectors(K,z).applyAxisAngle(Ht.DEFAULT_UP,-Q[0]*.035),K.copy(z).add(X),K.y+=Q[1]*.015*N),K.y=Math.max(1.1,K.y),u.fov=rn(re.fov,se.fov,q)*(D?1.08:1),u.aspect=I/R,u.position.copy(K);let xt=D?2:0;u.setViewOffset(I,R,rn(re.sh[xt],se.sh[xt],q)*I,-rn(re.sh[xt+1],se.sh[xt+1],q)*R,I,R),u.lookAt(z),u.updateMatrixWorld();let Je=rn(re.size,se.size,q),lt=f.shadow.camera;X.set(...re.light).normalize().lerp(W.set(...se.light).normalize(),q).normalize(),W.copy(z).lerp(K,.15),W.y=0,f.target.position.copy(W),f.position.copy(W).addScaledVector(X,Je*2+30),lt.left=lt.bottom=-Je,lt.right=lt.top=Je,lt.near=1,lt.far=Je*4+80,lt.updateProjectionMatrix(),m.position.set(rn(K.x,z.x,.25),0,rn(K.z,z.z,.25)),p.tick(Ee);let de=cn(1.3,1.8,ee)*(1-cn(2.3,2.7,ee))*.42;g.userData.uB.value=de,g.userData.beams.visible=de>.01,g.userData.beams.rotation.y=.66+Math.sin(Ee*.25)*.3;let gt=cn(2.4,3,ee);b.visible=ee>2.2,b.position.set(we-9+gt*9.6,.12+Math.sin(Ee*1.4)*.06,ue+14-gt*7),b.rotation.set(Math.sin(Ee*1.2)*.03,Math.PI+.7-gt*.3,0,"YXZ"),r.render(d,u)}let ae={lon:-52,lat:28,x:.7,y:.5,r:.4,on:0},Re={can:[-50,34],usa:[-52,29],mex:[-56,24]};function Fe(ee,oe,et,Ee){let be=L.demo,We=D?{x:.5,y:rn(.3,.215,cn(4.2,4.8,ee)),r:rn(.44,.3,cn(4.2,4.8,ee))*I}:{x:.73,y:.53,r:Math.min(.41*R,.25*I)},q=s||!ae.on?1:1-Math.exp(-oe*3.4),re=be.on?{x:be.x,y:be.y,r:be.r}:We,se=be.on?Re[be.c]:ee>4.5?[-55,20]:[-50,30];L.dragging||(L.drag[0]*=1-Math.min(1,oe*1.2)*(be.on?.25:1),L.drag[1]*=1-Math.min(1,oe*1.2)*(be.on?.25:1));for(let Ze of["x","y","r"])ae[Ze]+=(re[Ze]-ae[Ze])*q;ae.lon+=(se[0]-ae.lon)*q,ae.lat+=(se[1]-ae.lat)*q,ae.on=1;let we=ae.lon-L.drag[0]+(s?0:Q[0]*1.6),ue=Ui(ae.lat+L.drag[1]+(s?0:Q[1]*1.2),-60,75),Ve=ae.r*Ee,Ce=101/Math.sin(Math.atan(Ve/(R/2)*Math.tan(13*Math.PI/180)));Fn(we,ue,Ce,S.position),S.fov=26,S.aspect=I/R,S.near=Math.max(1,Ce-130),S.far=Ce+20,S.setViewOffset(I,R,-(ae.x-.5)*I,-(ae.y-.5)*R,I,R),S.lookAt(0,0,0),S.updateMatrixWorld(),E.tick(S,oe,{sel:be.on?be.c:null,hover:L.hover,dir:be.on?be.dir:1,t:be.on?be.t:cn(3.55,4,ee),time:et}),r.clearDepth(),r.render(A,S)}return L.frame=(ee,oe)=>{F=s?+L.demo.on:Ui(F+(L.demo.on?oe*3:-oe*3));let et=Math.max(0,L.p),Ee=s?0:ee,be=1-Math.exp(-oe*3);Q[0]+=(L.mouse[0]-Q[0])*be,Q[1]+=(L.mouse[1]-Q[1])*be;let We=Math.max(cn(3.25,3.6,et),cn(0,.5,F)),q=Math.max(cn(3.5,3.95,et),cn(.4,1,F));r.clear(),We<1&&Z(Math.min(et,fe),ee,oe,Ee),We>0&&(_.uniforms.uA.value=We,r.clearDepth(),r.render(T,u)),L.globe=q>0,q>0?(Fe(et,oe,Ee,.92+.08*q),q<1&&(_.uniforms.uA.value=1-q,r.clearDepth(),r.render(T,u))):ae.on=0},L.project=(ee,oe={})=>(X.copy(ee).project(u),oe.x=(X.x*.5+.5)*I,oe.y=(-X.y*.5+.5)*R,oe.on=X.z<1,oe),L.label=(ee,oe={})=>{let[et,Ee]=au[ee];return Fn(et,Ee,101,X),W.copy(S.position).sub(X),oe.on=W.normalize().dot(z.copy(X).normalize())>.28,X.project(S),oe.x=(X.x*.5+.5)*I,oe.y=(-X.y*.5+.5)*R,oe},L}export{du as PAPER,f7 as createWorld};
/*! For license information please see world-4UVSFSN4.js.LEGAL.txt */
