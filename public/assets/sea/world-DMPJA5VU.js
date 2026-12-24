var mh=0,Al=1,gh=2;var Ti=1,_h=2,ds=3,hi=0,Bt=1,zt=2,Ai=0,fs=1,sr=2,El=3,Rl=4,xh=5;var Ei=100,vh=101,yh=102,Mh=103,Sh=104,bh=200,wh=201,Th=202,Ah=203,Cl=204,Il=205,Eh=206,Rh=207,Ch=208,Ih=209,Ph=210,Lh=211,Dh=212,Nh=213,Uh=214,ta=0,na=1,ia=2,Ki=3,sa=4,ra=5,aa=6,oa=7,Ga=0,Fh=1,Oh=2,Un=0,Pl=1,Ll=2,Dl=3,Nl=4,Ul=5,Fl=6,Ol=7;var Bl=300,$n=301,ui=302,rr=303,ar=304,la=1e3,Cn=1001,ca=1002,Tt=1003,Va=1004;var zl=1005;var Ft=1006,Bh=1007;var Ri=1008;var en=1009,kl=1010,Gl=1011,ps=1012,Ha=1013,bn=1014,Qt=1015,wn=1016,Wa=1017,Xa=1018,Ci=1020,Vl=35902,Hl=35899,Wl=1021,Xl=1022,Tn=1023,Ln=1026,Fn=1027,qa=1028,Ya=1029,di=1030,Za=1031;var Ja=1033,or=33776,lr=33777,cr=33778,hr=33779,$a=35840,Ka=35841,Qa=35842,ja=35843,eo=36196,to=37492,no=37496,io=37488,so=37489,ur=37490,ro=37491,ao=37808,oo=37809,lo=37810,co=37811,ho=37812,uo=37813,fo=37814,po=37815,mo=37816,go=37817,_o=37818,xo=37819,vo=37820,yo=37821,Mo=36492,So=36494,bo=36495,wo=36283,To=36284,dr=36285,Ao=36286;var Ls=2300,ha=2301,Qr=2302,ml=2303,gl=2400,_l=2401,xl=2402;var zh=3200;var Eo=0,kh=1,Kn="",rn="srgb",Si="srgb-linear",Ds="linear",mt="srgb";var jr=7680;var Gh=519,Vh=512,Hh=513,Wh=514,ql=515,Xh=516,qh=517,Yl=518,Zl=519,Yh=35044;var Jl="300 es",fn=2e3,Qi=2001;function od(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var ld={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ld.Float16Array=Float16Array);function cd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ji(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zh(){let i=ji("canvas");return i.style.display="block",i}var Nc={},es=null;function $l(...i){let e="THREE."+i.shift();es?es("log",e,...i):console.log(e,...i)}function Jh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qe(...i){i=Jh(i);let e="THREE."+i.shift();if(es)es("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function We(...i){i=Jh(i);let e="THREE."+i.shift();if(es)es("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function In(...i){let e=i.join(" ");e in Nc||(Nc[e]=!0,qe(...i))}function $h(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Kh={[ta]:ta,[ia]:aa,[sa]:sa,[Ki]:ra,[na]:na,[aa]:ia,[oa]:oa,[ra]:Ki},Dn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vo=Math.PI/180,ua=180/Math.PI;function ms(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function hd(i,e){return(i%e+e)%e}function Ho(i,e,t){return(1-t)*i+t*e}function Ro(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Kl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ud(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function dd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ic=class ic{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ic.prototype.isVector2=!0;var de=ic,Ot=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],m=r[a+2],S=r[a+3];if(d!==S||l!==u||c!==f||h!==m){let g=l*u+c*f+h*m+d*S;g<0&&(u=-u,f=-f,m=-m,S=-S,g=-g);let _=1-o;if(g<.9995){let y=Math.acos(g),A=Math.sin(y);_=Math.sin(_*y)/A,o=Math.sin(o*y)/A,l=l*_+u*o,c=c*_+f*o,h=h*_+m*o,d=d*_+S*o}else{l=l*_+u*o,c=c*_+f*o,h=h*_+m*o,d=d*_+S*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*d+l*f-c*u,e[t+1]=l*m+h*u+c*d-o*f,e[t+2]=c*m+h*f+o*u-l*d,e[t+3]=h*m-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},sc=class sc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wo.copy(this).projectOnVector(e),this.sub(Wo)}reflect(e){return this.sub(Wo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};sc.prototype.isVector3=!0;var P=sc,Wo=new P,Uc=new Ot,rc=class rc{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],S=s[0],g=s[3],_=s[6],y=s[1],A=s[4],b=s[7],E=s[2],w=s[5],p=s[8];return r[0]=a*S+o*y+l*E,r[3]=a*g+o*A+l*w,r[6]=a*_+o*b+l*p,r[1]=c*S+h*y+d*E,r[4]=c*g+h*A+d*w,r[7]=c*_+h*b+d*p,r[2]=u*S+f*y+m*E,r[5]=u*g+f*A+m*w,r[8]=u*_+f*b+m*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=t*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/m;return e[0]=d*S,e[1]=(s*c-h*n)*S,e[2]=(o*n-s*a)*S,e[3]=u*S,e[4]=(h*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=f*S,e[7]=(n*l-c*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return In("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xo.makeScale(e,t)),this}rotate(e){return In("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xo.makeRotation(-e)),this}translate(e,t){return In("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};rc.prototype.isMatrix3=!0;var Je=rc,Xo=new Je,Fc=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oc=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fd(){let i={enabled:!0,workingColorSpace:Si,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Kn?Ds:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Si]:{primaries:e,whitePoint:n,transfer:Ds,toXYZ:Fc,fromXYZ:Oc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:Fc,fromXYZ:Oc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var rt=fd();function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $i(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ui,da=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ui===void 0&&(Ui=ji("canvas")),Ui.width=e.width,Ui.height=e.height;let s=Ui.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ui}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ji("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xn(t[n]/255)*255):t[n]=Xn(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pd=0,ts=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=ms(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qo(s[a].image)):r.push(qo(s[a]))}else r=qo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function qo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?da.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var md=0,Yo=new P,Wt=class i extends Dn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Cn,s=Cn,r=Ft,a=Ri,o=Tn,l=en,c=i.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=ms(),this.name="",this.source=new ts(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yo).x}get height(){return this.source.getSize(Yo).y}get depth(){return this.source.getSize(Yo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case la:e.x=e.x-Math.floor(e.x);break;case Cn:e.x=e.x<0?0:1;break;case ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case la:e.y=e.y-Math.floor(e.y);break;case Cn:e.y=e.y<0?0:1;break;case ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Bl;Wt.DEFAULT_ANISOTROPY=1;var ac=class ac{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=at(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],S=l[2],g=l[6],_=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-S)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+S)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,b=(f+1)/2,E=(_+1)/2,w=(h+u)/4,p=(d+S)/4,x=(m+g)/4;return A>b&&A>E?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=w/n,r=p/n):b>E?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=x/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=p/r,s=x/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(d-S)*(d-S)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(d-S)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ac.prototype.isVector4=!0;var ut=ac,fa=class extends Dn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Wt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ts(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends fa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ns=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pa=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ka=class ka{constructor(e,t,n,s,r,a,o,l,c,h,d,u,f,m,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,f,m,S,g)}set(e,t,n,s,r,a,o,l,c,h,d,u,f,m,S,g){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=d,_[14]=u,_[3]=f,_[7]=m,_[11]=S,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ka().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Fi.setFromMatrixColumn(e,0).length(),r=1/Fi.setFromMatrixColumn(e,1).length(),a=1/Fi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,m=o*h,S=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=u-S*c,t[9]=-o*l,t[2]=S-u*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,m=c*h,S=c*d;t[0]=u+S*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=S+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,m=c*h,S=c*d;t[0]=u-S*o,t[4]=-a*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=S-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,m=o*h,S=o*d;t[0]=l*h,t[4]=m*c-f,t[8]=u*c+S,t[1]=l*d,t[5]=S*c+u,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,m=o*l,S=o*c;t[0]=l*h,t[4]=S-u*d,t[8]=m*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+m,t[10]=u-S*d}else if(e.order==="XZY"){let u=a*l,f=a*c,m=o*l,S=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+S,t[5]=a*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*h,t[10]=S*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gd,e,_d)}lookAt(e,t,n){let s=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),jn.crossVectors(n,nn),jn.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),jn.crossVectors(n,nn)),jn.normalize(),wr.crossVectors(nn,jn),s[0]=jn.x,s[4]=wr.x,s[8]=nn.x,s[1]=jn.y,s[5]=wr.y,s[9]=nn.y,s[2]=jn.z,s[6]=wr.z,s[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],S=n[6],g=n[10],_=n[14],y=n[3],A=n[7],b=n[11],E=n[15],w=s[0],p=s[4],x=s[8],C=s[12],R=s[1],U=s[5],F=s[9],L=s[13],O=s[2],G=s[6],K=s[10],H=s[14],Q=s[3],V=s[7],Y=s[11],he=s[15];return r[0]=a*w+o*R+l*O+c*Q,r[4]=a*p+o*U+l*G+c*V,r[8]=a*x+o*F+l*K+c*Y,r[12]=a*C+o*L+l*H+c*he,r[1]=h*w+d*R+u*O+f*Q,r[5]=h*p+d*U+u*G+f*V,r[9]=h*x+d*F+u*K+f*Y,r[13]=h*C+d*L+u*H+f*he,r[2]=m*w+S*R+g*O+_*Q,r[6]=m*p+S*U+g*G+_*V,r[10]=m*x+S*F+g*K+_*Y,r[14]=m*C+S*L+g*H+_*he,r[3]=y*w+A*R+b*O+E*Q,r[7]=y*p+A*U+b*G+E*V,r[11]=y*x+A*F+b*K+E*Y,r[15]=y*C+A*L+b*H+E*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],S=e[7],g=e[11],_=e[15],y=l*f-c*u,A=o*f-c*d,b=o*u-l*d,E=a*f-c*h,w=a*u-l*h,p=a*d-o*h;return t*(S*y-g*A+_*b)-n*(m*y-g*E+_*w)+s*(m*A-S*E+_*p)-r*(m*b-S*w+g*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],S=e[13],g=e[14],_=e[15],y=t*o-n*a,A=t*l-s*a,b=t*c-r*a,E=n*l-s*o,w=n*c-r*o,p=s*c-r*l,x=h*S-d*m,C=h*g-u*m,R=h*_-f*m,U=d*g-u*S,F=d*_-f*S,L=u*_-f*g,O=y*L-A*F+b*U+E*R-w*C+p*x;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/O;return e[0]=(o*L-l*F+c*U)*G,e[1]=(s*F-n*L-r*U)*G,e[2]=(S*p-g*w+_*E)*G,e[3]=(u*w-d*p-f*E)*G,e[4]=(l*R-a*L-c*C)*G,e[5]=(t*L-s*R+r*C)*G,e[6]=(g*b-m*p-_*A)*G,e[7]=(h*p-u*b+f*A)*G,e[8]=(a*F-o*R+c*x)*G,e[9]=(n*R-t*F-r*x)*G,e[10]=(m*w-S*b+_*y)*G,e[11]=(d*b-h*w-f*y)*G,e[12]=(o*C-a*U-l*x)*G,e[13]=(t*U-n*C+s*x)*G,e[14]=(S*A-m*E-g*y)*G,e[15]=(h*E-d*A+u*y)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,S=a*h,g=a*d,_=o*d,y=l*c,A=l*h,b=l*d,E=n.x,w=n.y,p=n.z;return s[0]=(1-(S+_))*E,s[1]=(f+b)*E,s[2]=(m-A)*E,s[3]=0,s[4]=(f-b)*w,s[5]=(1-(u+_))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(m+A)*p,s[9]=(g-y)*p,s[10]=(1-(u+S))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Fi.set(s[0],s[1],s[2]).length(),o=Fi.set(s[4],s[5],s[6]).length(),l=Fi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gn.copy(this);let c=1/a,h=1/o,d=1/l;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=d,gn.elements[9]*=d,gn.elements[10]*=d,t.setFromRotationMatrix(gn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=fn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),m,S;if(l)m=r/(a-r),S=a*r/(a-r);else if(o===fn)m=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Qi)m=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=fn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),m,S;if(l)m=1/(a-r),S=a/(a-r);else if(o===fn)m=-2/(a-r),S=-(a+r)/(a-r);else if(o===Qi)m=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ka.prototype.isMatrix4=!0;var ct=ka,Fi=new P,gn=new ct,gd=new P(0,0,0),_d=new P(1,1,1),jn=new P,wr=new P,nn=new P,Bc=new ct,zc=new Ot,Mn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zc.setFromEuler(this),this.setFromQuaternion(zc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var Us=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xd=0,kc=new P,Oi=new Ot,kn=new ct,Tr=new P,bs=new P,vd=new P,yd=new Ot,Gc=new P(1,0,0),Vc=new P(0,1,0),Hc=new P(0,0,1),Wc={type:"added"},Md={type:"removed"},Bi={type:"childadded",child:null},Zo={type:"childremoved",child:null},Jo=!0,$o=!0,Kt=class i extends Dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new Mn,n=new Ot,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new Je}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=Jo,this.matrixWorldAutoUpdate=$o,this.matrixWorldNeedsUpdate=!1,this.layers=new Us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.premultiply(Oi),this}rotateX(e){return this.rotateOnAxis(Gc,e)}rotateY(e){return this.rotateOnAxis(Vc,e)}rotateZ(e){return this.rotateOnAxis(Hc,e)}translateOnAxis(e,t){return kc.copy(e).applyQuaternion(this.quaternion),this.position.add(kc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gc,e)}translateY(e){return this.translateOnAxis(Vc,e)}translateZ(e){return this.translateOnAxis(Hc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tr.copy(e):Tr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(bs,Tr,this.up):kn.lookAt(Tr,bs,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),Oi.setFromRotationMatrix(kn),this.quaternion.premultiply(Oi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wc),Bi.child=e,this.dispatchEvent(Bi),Bi.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Md),Zo.child=e,this.dispatchEvent(Zo),Zo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wc),Bi.child=e,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,e,vd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,yd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$o}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$o=e}};Kt.DEFAULT_UP=new P(0,1,0);var Dt=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sd={type:"move"},ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let S of e.hand.values()){let g=t.getJointPose(S,n),_=this._getHandJoint(c,S);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_n={h:0,s:0,l:0},_i={h:0,s:0,l:0};function Ko(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=hd(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ko(a,r,e+1/3),this.g=Ko(a,r,e),this.b=Ko(a,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=Qh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}copyLinearToSRGB(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return rt.workingToColorSpace(Ht.copy(this),e),Math.round(at(Ht.r*255,0,255))*65536+Math.round(at(Ht.g*255,0,255))*256+Math.round(at(Ht.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(Ht.copy(this),t);let n=Ht.r,s=Ht.g,r=Ht.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=rn){rt.workingToColorSpace(Ht.copy(this),e);let t=Ht.r,n=Ht.g,s=Ht.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(_n),this.setHSL(_n.h+e,_n.s+t,_n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_n),e.getHSL(_i),_n.s===0&&(_n.h=_i.h),_i.s===0&&(_i.h=_n.h);let n=Ho(_n.h,_i.h,t),s=Ho(_n.s,_i.s,t),r=Ho(_n.l,_i.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new Ze;Ze.NAMES=Qh;var Fs=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xn=new P,Gn=new P,Qo=new P,Vn=new P,zi=new P,ki=new P,Xc=new P,jo=new P,el=new P,tl=new P,nl=new ut,il=new ut,sl=new ut,Os=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),xn.subVectors(e,t),s.cross(xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){xn.subVectors(s,t),Gn.subVectors(n,t),Qo.subVectors(e,t);let a=xn.dot(xn),o=xn.dot(Gn),l=xn.dot(Qo),c=Gn.dot(Gn),h=Gn.dot(Qo),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(a,Vn.y),l.addScaledVector(o,Vn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return nl.setScalar(0),il.setScalar(0),sl.setScalar(0),nl.fromBufferAttribute(e,t),il.fromBufferAttribute(e,n),sl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(nl,r.x),a.addScaledVector(il,r.y),a.addScaledVector(sl,r.z),a}static isFrontFacing(e,t,n,s){return xn.subVectors(n,t),Gn.subVectors(e,t),xn.cross(Gn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),xn.cross(Gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;zi.subVectors(s,n),ki.subVectors(r,n),jo.subVectors(e,n);let l=zi.dot(jo),c=ki.dot(jo);if(l<=0&&c<=0)return t.copy(n);el.subVectors(e,s);let h=zi.dot(el),d=ki.dot(el);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(zi,a);tl.subVectors(e,r);let f=zi.dot(tl),m=ki.dot(tl);if(m>=0&&f<=m)return t.copy(r);let S=f*c-l*m;if(S<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(ki,o);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return Xc.subVectors(r,s),o=(d-h)/(d-h+(f-m)),t.copy(s).addScaledVector(Xc,o);let _=1/(g+S+u);return a=S*_,o=u*_,t.copy(n).addScaledVector(zi,a).addScaledVector(ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ar.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ar.copy(n.boundingBox)),Ar.applyMatrix4(e.matrixWorld),this.union(Ar)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ws),Er.subVectors(this.max,ws),Gi.subVectors(e.a,ws),Vi.subVectors(e.b,ws),Hi.subVectors(e.c,ws),!rl(bd,Gi,Vi,Hi,Er)))return!1;ei.subVectors(Vi,Gi),ti.subVectors(Hi,Vi),xi.subVectors(Gi,Hi);let t=[0,-ei.z,ei.y,0,-ti.z,ti.y,0,-xi.z,xi.y,ei.z,0,-ei.x,ti.z,0,-ti.x,xi.z,0,-xi.x,-ei.y,ei.x,0,-ti.y,ti.x,0,-xi.y,xi.x,0];return rl(t,Gi,Vi,Hi,Er)?(Rr.crossVectors(ei,ti),t=[Rr.x,Rr.y,Rr.z],rl(t,Gi,Vi,Hi,Er)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hn=[new P,new P,new P,new P,new P,new P,new P,new P],vn=new P,Ar=new Nn,Gi=new P,Vi=new P,Hi=new P,ei=new P,ti=new P,xi=new P,ws=new P,Er=new P,Rr=new P,vi=new P,bd=[1,0,0,0,1,0,0,0,1];function rl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){vi.fromArray(i,r);let o=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),l=e.dot(vi),c=t.dot(vi),h=n.dot(vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Rt=new P,Cr=new de,wd=0,$t=class extends Dn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yh,this.updateRanges=[],this.gpuType=Qt,this.version=0,this._normalizationScale=e!==void 0?Kl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Cr.fromBufferAttribute(this,t),Cr.applyMatrix3(e),this.setXY(t,Cr.x,Cr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ud(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):dd(e,this.array)}};var is=class extends $t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ss=class extends $t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends $t{constructor(e,t,n){super(new Float32Array(e),t,n)}},Td=new Nn,Ts=new P,al=new P,ii=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Td.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ts.subVectors(e,this.center);let t=Ts.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ts,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(al.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ts.copy(e.center).add(al)),this.expandByPoint(Ts.copy(e.center).sub(al))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ad=0,dn=new ct,ol=new Kt,Wi=new P,sn=new Nn,As=new Nn,En=new P,Ir=new P,Pr=new P,St=class i extends Dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(od(e)?ss:is)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return ol.lookAt(e),ol.updateMatrix(),this.applyMatrix4(ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new it(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ir.addVectors(this.boundingBox.min,sn.min),Pr.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Ir),this.boundingBox.expandByPoint(Pr)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];As.setFromBufferAttribute(o),this.morphTargetsRelative?(Ir.addVectors(sn.min,As.min),Pr.addVectors(sn.max,As.max),sn.expandByPoint(Ir),sn.expandByPoint(Pr)):(sn.expandByPoint(As.min),sn.expandByPoint(As.max))}sn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)En.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(En));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)En.fromBufferAttribute(o,c),l&&(Wi.fromBufferAttribute(e,c),En.add(Wi)),s=Math.max(s,n.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new $t(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new P,l[C]=new P;let h=new P,d=new P,u=new P,f=new de,m=new de,S=new de,g=new P,_=new P;function y(C,R,U){c[C]=c[R]=c[U]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,U),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,R),S.fromBufferAttribute(r,U),d.sub(h),u.sub(h),m.sub(f),S.sub(f);let F=1/(m.x*S.y-S.x*m.y);isFinite(F)&&(g.copy(d).multiplyScalar(S.y).addScaledVector(u,-m.y).multiplyScalar(F),_.copy(u).multiplyScalar(m.x).addScaledVector(d,-S.x).multiplyScalar(F),o[C].add(g),o[R].add(g),o[U].add(g),l[C].add(_),l[R].add(_),l[U].add(_))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let C=0,R=A.length;C<R;++C){let U=A[C],F=U.start,L=U.count;for(let O=F,G=Math.min(e.count,F+L);O<G;O+=3)y(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let b=new P,E=new P,w=new P,p=new P;function x(C){w.fromBufferAttribute(s,C),p.copy(w);let R=o[C];b.copy(R),b.sub(w.multiplyScalar(w.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(p.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(p,b).normalize()),E.crossVectors(p,R);let F=E.dot(l[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,F)}for(let C=0,R=n.count;C<R;++C)c[C]&&x(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,d=new P;if(e)for(let u=0,f=e.count;u<f;u+=3){let m=e.getX(u+0),S=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)En.fromBufferAttribute(e,t),En.normalize(),e.setXYZ(t,En.x,En.y,En.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let S=0,g=l.length;S<g;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*h;for(let _=0;_<h;_++)u[m++]=c[f++]}return new $t(u,h,d)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ll=new P,Ed=new P,Rd=new Je,yn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ll.subVectors(n,t).cross(Ed.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ll),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rd.getNormalMatrix(e),s=this.coplanarPoint(ll).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Cd=0,si=class extends Dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=fs,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cl,this.blendDst=Il,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jr,this.stencilZFail=jr,this.stencilZPass=jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Wn=new P,cl=new P,Lr=new P,Dr=new P,ma=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){cl.copy(e).add(t).multiplyScalar(.5),Lr.copy(t).sub(e).normalize(),Dr.copy(this.origin).sub(cl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Lr),o=Dr.dot(this.direction),l=-Dr.dot(Lr),c=Dr.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let S=1/h;d*=S,u*=S,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(cl).addScaledVector(Lr,u),f}intersectSphere(e,t){if(e.radius<0)return null;Wn.subVectors(e.center,this.origin);let n=Wn.dot(this.direction),s=Wn.dot(Wn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,m=t.x-a.x,S=t.y-a.y,g=t.z-a.z,_=n.x-a.x,y=n.y-a.y,A=n.z-a.z,b=Math.abs(l),E=Math.abs(c),w=Math.abs(h),p,x,C,R,U,F,L,O,G,K,H,Q;if(b>=E&&b>=w?(C=l,F=d,G=m,Q=_,l>=0?(p=c,x=h,R=u,U=f,L=S,O=g,K=y,H=A):(p=h,x=c,R=f,U=u,L=g,O=S,K=A,H=y)):E>=w?(C=c,F=u,G=S,Q=y,c>=0?(p=h,x=l,R=f,U=d,L=g,O=m,K=A,H=_):(p=l,x=h,R=d,U=f,L=m,O=g,K=_,H=A)):(C=h,F=f,G=g,Q=A,h>=0?(p=l,x=c,R=d,U=u,L=m,O=S,K=_,H=y):(p=c,x=l,R=u,U=d,L=S,O=m,K=y,H=_)),C===0)return null;let V=p/C,Y=x/C,he=1/C,ge=R-V*F,Be=U-Y*F,$=L-V*G,me=O-Y*G,X=K-V*Q,ne=H-Y*Q,q=X*me-ne*$,ce=ge*ne-Be*X,Pe=$*Be-me*ge;if(s){if(q<0||ce<0||Pe<0)return null}else if((q<0||ce<0||Pe<0)&&(q>0||ce>0||Pe>0))return null;let ve=q+ce+Pe;if(ve===0)return null;let ze=he*(q*F+ce*G+Pe*Q);return(ve>0?ze<0:ze>0)?null:this.at(ze/ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ga=class extends si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Ga,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qc=new ct,yi=new ma,Nr=new ii,Yc=new P,Ur=new P,Fr=new P,Or=new P,Zc=new P,Jc=new P,$c=new P,Br=new de,zr=new de,kr=new de,hl=new ut,Gr=new ut,Kc=new P,Vr=new P,_t=class extends Kt{constructor(e=new St,t=new ga){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Gr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(hl.fromBufferAttribute(a[c],t),o?Gr.addScaledVector(hl,d):Gr.addScaledVector(hl.sub(n),d))}n.add(Gr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(r),yi.copy(e.ray).recast(e.near),!(Nr.containsPoint(yi.origin)===!1&&(yi.intersectSphere(Nr,Yc)===null||yi.origin.distanceToSquared(Yc)>(e.far-e.near)**2))&&(qc.copy(r).invert(),yi.copy(e.ray).applyMatrix4(qc),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,S=u.length;m<S;m++){let g=u[m],_=a[g.materialIndex],y=Math.max(g.start,f.start),A=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let b=y,E=A;b<E;b+=3){let w=o.getX(b),p=o.getX(b+1),x=o.getX(b+2);s=Hr(this,_,e,n,c,h,d,w,p,x),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let g=m,_=S;g<_;g+=3){let y=o.getX(g),A=o.getX(g+1),b=o.getX(g+2);s=Hr(this,a,e,n,c,h,d,y,A,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,S=u.length;m<S;m++){let g=u[m],_=a[g.materialIndex],y=Math.max(g.start,f.start),A=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let b=y,E=A;b<E;b+=3){let w=b,p=b+1,x=b+2;s=Hr(this,_,e,n,c,h,d,w,p,x),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let g=m,_=S;g<_;g+=3){let y=g,A=g+1,b=g+2;s=Hr(this,a,e,n,c,h,d,y,A,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Id(i,e,t,n,s,r,a,o){let l;if(e.side===Bt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===hi,o),l===null)return null;Vr.copy(o),Vr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Vr);return c<t.near||c>t.far?null:{distance:c,point:Vr.clone(),object:i}}function Hr(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ur),i.getVertexAttribute("position",l,Fr),i.getVertexAttribute("position",c,Or);let h=Id(i,e,t,n,Ur,Fr,Or,Kc);if(h){let d=new P;Os.getBarycoord(Kc,Ur,Fr,Or,d),s&&(i.getVertexAttribute("uv",o,Br),i.getVertexAttribute("uv",l,zr),i.getVertexAttribute("uv",c,kr),h.uv=new de().addScaledVector(Br,d.x).addScaledVector(zr,d.y).addScaledVector(kr,d.z)),r&&(i.getVertexAttribute("uv1",o,Br),i.getVertexAttribute("uv1",l,zr),i.getVertexAttribute("uv1",c,kr),h.uv1=new de().addScaledVector(Br,d.x).addScaledVector(zr,d.y).addScaledVector(kr,d.z)),a&&(i.getVertexAttribute("normal",o,Zc),i.getVertexAttribute("normal",l,Jc),i.getVertexAttribute("normal",c,$c),h.normal=new P().addScaledVector(Zc,d.x).addScaledVector(Jc,d.y).addScaledVector($c,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new P,materialIndex:0};Os.getNormal(Ur,Fr,Or,u.normal),h.face=u,h.barycoord=d}return h}var Bs=class extends Wt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Tt,h=Tt,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rs=class extends $t{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xi=new ct,Qc=new ct,Wr=[],jc=new Nn,Pd=new ct,Es=new _t,Rs=new ii,ri=class extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Pd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xi),jc.copy(e.boundingBox).applyMatrix4(Xi),this.boundingBox.union(jc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xi),Rs.copy(e.boundingSphere).applyMatrix4(Xi),this.boundingSphere.union(Rs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Es.geometry=this.geometry,Es.material=this.material,Es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rs.copy(this.boundingSphere),Rs.applyMatrix4(n),e.ray.intersectsSphere(Rs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xi),Qc.multiplyMatrices(n,Xi),Es.matrixWorld=Qc,Es.raycast(e,Wr);for(let a=0,o=Wr.length;a<o;a++){let l=Wr[a];l.instanceId=r,l.object=this,t.push(l)}Wr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bs(new Float32Array(s*this.count),s,this.count,qa,Qt));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Mi=new ii,Ld=new de(.5,.5),Xr=new P,ai=class{constructor(e=new yn,t=new yn,n=new yn,s=new yn,r=new yn,a=new yn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],S=r[9],g=r[10],_=r[11],y=r[12],A=r[13],b=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,_-m,E-y).normalize(),s[1].setComponents(c+a,f+h,_+m,E+y).normalize(),s[2].setComponents(c+o,f+d,_+S,E+A).normalize(),s[3].setComponents(c-o,f-d,_-S,E-A).normalize(),n)s[4].setComponents(l,u,g,b).normalize(),s[5].setComponents(c-l,f-u,_-g,E-b).normalize();else if(s[4].setComponents(c-l,f-u,_-g,E-b).normalize(),t===fn)s[5].setComponents(c+l,f+u,_+g,E+b).normalize();else if(t===Qi)s[5].setComponents(l,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){Mi.center.set(0,0,0);let t=Ld.distanceTo(e.center);return Mi.radius=.7071067811865476+t,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Xr.x=s.normal.x>0?e.max.x:e.min.x,Xr.y=s.normal.y>0?e.max.y:e.min.y,Xr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},eh=new ct,_a=class i{constructor(){this.coordinateSystem=fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];eh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ai),n[s].setFromProjectionMatrix(eh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ai),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var zs=class extends Wt{constructor(e=[],t=$n,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ks=class extends Wt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qn=class extends Wt{constructor(e,t,n=bn,s,r,a,o=Tt,l=Tt,c,h=Ln,d=1){if(h!==Ln&&h!==Fn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ts(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Gs=class extends qn{constructor(e,t=bn,n=$n,s,r,a=Tt,o=Tt,l,c=Ln){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Vs=class extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},on=class i extends St{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(d,2));function m(S,g,_,y,A,b,E,w,p,x,C){let R=b/p,U=E/x,F=b/2,L=E/2,O=w/2,G=p+1,K=x+1,H=0,Q=0,V=new P;for(let Y=0;Y<K;Y++){let he=Y*U-L;for(let ge=0;ge<G;ge++){let Be=ge*R-F;V[S]=Be*y,V[g]=he*A,V[_]=O,c.push(V.x,V.y,V.z),V[S]=0,V[g]=0,V[_]=w>0?1:-1,h.push(V.x,V.y,V.z),d.push(ge/p),d.push(1-Y/x),H+=1}}for(let Y=0;Y<x;Y++)for(let he=0;he<p;he++){let ge=u+he+G*Y,Be=u+he+G*(Y+1),$=u+(he+1)+G*(Y+1),me=u+(he+1)+G*Y;l.push(ge,Be,me),l.push(Be,$,me),Q+=6}o.addGroup(f,Q,C),f+=Q,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Yn=class i extends St{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,S=[],g=n/2,_=0;y(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new it(d,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(f,2));function y(){let b=new P,E=new P,w=0,p=(t-e)/n;for(let x=0;x<=r;x++){let C=[],R=x/r,U=R*(t-e)+e;for(let F=0;F<=s;F++){let L=F/s,O=L*l+o,G=Math.sin(O),K=Math.cos(O);E.x=U*G,E.y=-R*n+g,E.z=U*K,d.push(E.x,E.y,E.z),b.set(G,p,K).normalize(),u.push(b.x,b.y,b.z),f.push(L,1-R),C.push(m++)}S.push(C)}for(let x=0;x<s;x++)for(let C=0;C<r;C++){let R=S[C][x],U=S[C+1][x],F=S[C+1][x+1],L=S[C][x+1];(e>0||C!==0)&&(h.push(R,U,L),w+=3),(t>0||C!==r-1)&&(h.push(U,F,L),w+=3)}c.addGroup(_,w,0),_+=w}function A(b){let E=m,w=new de,p=new P,x=0,C=b===!0?e:t,R=b===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,g*R,0),u.push(0,R,0),f.push(.5,.5),m++;let U=m;for(let F=0;F<=s;F++){let O=F/s*l+o,G=Math.cos(O),K=Math.sin(O);p.x=C*K,p.y=g*R,p.z=C*G,d.push(p.x,p.y,p.z),u.push(0,R,0),w.x=G*.5+.5,w.y=K*.5*R+.5,f.push(w.x,w.y),m++}for(let F=0;F<s;F++){let L=E+F,O=U+F;b===!0?h.push(O,O+1,L):h.push(O+1,O,L),x+=3}c.addGroup(_,x,b===!0?1:2),_+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zn=class i extends Yn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xa=class i extends St{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(r.slice(),3)),this.setAttribute("uv",new it(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let A=new P,b=new P,E=new P;for(let w=0;w<t.length;w+=3)f(t[w+0],A),f(t[w+1],b),f(t[w+2],E),l(A,b,E,y)}function l(y,A,b,E){let w=E+1,p=[];for(let x=0;x<=w;x++){p[x]=[];let C=y.clone().lerp(b,x/w),R=A.clone().lerp(b,x/w),U=w-x;for(let F=0;F<=U;F++)F===0&&x===w?p[x][F]=C:p[x][F]=C.clone().lerp(R,F/U)}for(let x=0;x<w;x++)for(let C=0;C<2*(w-x)-1;C++){let R=Math.floor(C/2);C%2===0?(u(p[x][R+1]),u(p[x+1][R]),u(p[x][R])):(u(p[x][R+1]),u(p[x+1][R+1]),u(p[x+1][R]))}}function c(y){let A=new P;for(let b=0;b<r.length;b+=3)A.x=r[b+0],A.y=r[b+1],A.z=r[b+2],A.normalize().multiplyScalar(y),r[b+0]=A.x,r[b+1]=A.y,r[b+2]=A.z}function h(){let y=new P;for(let A=0;A<r.length;A+=3){y.x=r[A+0],y.y=r[A+1],y.z=r[A+2];let b=g(y)/2/Math.PI+.5,E=_(y)/Math.PI+.5;a.push(b,1-E)}m(),d()}function d(){for(let y=0;y<a.length;y+=6){let A=a[y+0],b=a[y+2],E=a[y+4],w=Math.max(A,b,E),p=Math.min(A,b,E);w>.9&&p<.1&&(A<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),E<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,A){let b=y*3;A.x=e[b+0],A.y=e[b+1],A.z=e[b+2]}function m(){let y=new P,A=new P,b=new P,E=new P,w=new de,p=new de,x=new de;for(let C=0,R=0;C<r.length;C+=9,R+=6){y.set(r[C+0],r[C+1],r[C+2]),A.set(r[C+3],r[C+4],r[C+5]),b.set(r[C+6],r[C+7],r[C+8]),w.set(a[R+0],a[R+1]),p.set(a[R+2],a[R+3]),x.set(a[R+4],a[R+5]),E.copy(y).add(A).add(b).divideScalar(3);let U=g(E);S(w,R+0,y,U),S(p,R+2,A,U),S(x,R+4,b,U)}}function S(y,A,b,E){E<0&&y.x===1&&(a[A]=y.x-1),b.x===0&&b.z===0&&(a[A]=E/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function _(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new de:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],a=[],o=new P,l=new ct;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(at(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(at(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},as=class extends ln{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new de){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},va=class extends as{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ql(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var th=new P,nh=new P,ul=new Ql,dl=new Ql,fl=new Ql,os=class extends ln{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(nh.subVectors(s[0],s[1]).add(s[0]),c=nh);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(th.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=th),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),S=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);S<1e-4&&(S=1),m<1e-4&&(m=S),g<1e-4&&(g=S),ul.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,S,g),dl.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,S,g),fl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,S,g)}else this.curveType==="catmullrom"&&(ul.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),dl.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),fl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(ul.calc(l),dl.calc(l),fl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ih(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Dd(i,e){let t=1-i;return t*t*e}function Nd(i,e){return 2*(1-i)*i*e}function Ud(i,e){return i*i*e}function Is(i,e,t,n){return Dd(i,e)+Nd(i,t)+Ud(i,n)}function Fd(i,e){let t=1-i;return t*t*t*e}function Od(i,e){let t=1-i;return 3*t*t*i*e}function Bd(i,e){return 3*(1-i)*i*i*e}function zd(i,e){return i*i*i*e}function Ps(i,e,t,n,s){return Fd(i,e)+Od(i,t)+Bd(i,n)+zd(i,s)}var Hs=class extends ln{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ps(e,s.x,r.x,a.x,o.x),Ps(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ya=class extends ln{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ps(e,s.x,r.x,a.x,o.x),Ps(e,s.y,r.y,a.y,o.y),Ps(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ws=class extends ln{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends ln{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xs=class extends ln{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Is(e,s.x,r.x,a.x),Is(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends ln{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Is(e,s.x,r.x,a.x),Is(e,s.y,r.y,a.y),Is(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qs=class extends ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(ih(o,l.x,c.x,h.x,d.x),ih(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},vl=Object.freeze({__proto__:null,ArcCurve:va,CatmullRomCurve3:os,CubicBezierCurve:Hs,CubicBezierCurve3:ya,EllipseCurve:as,LineCurve:Ws,LineCurve3:Ma,QuadraticBezierCurve:Xs,QuadraticBezierCurve3:Sa,SplineCurve:qs}),ba=class extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new vl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},bi=class extends ba{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ws(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Xs(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Hs(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new qs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new as(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},jt=class extends bi{constructor(e){super(e),this.uuid=ms(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new bi().fromJSON(s))}return this}};function kd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=jh(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Xd(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<s;u+=t){let f=i[u],m=i[u+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Ys(r,a,t,o,l,c,0),a}function jh(i,e,t,n,s){let r;if(s===nf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=sh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=sh(a/n|0,i[a],i[a+1],r);return r&&ls(r,r.next)&&(Js(r),r=r.next),r}function wi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ls(t,t.next)||wt(t.prev,t,t.next)===0)){if(Js(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ys(i,e,t,n,s,r,a){if(!i)return;!a&&r&&$d(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Vd(i,n,s,r):Gd(i)){e.push(l.i,i.i,c.i),Js(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Hd(wi(i),e),Ys(i,e,t,n,s,r,2)):a===2&&Wd(i,e,t,n,s,r):Ys(wi(i),e,t,n,s,r,1);break}}}function Gd(i){let e=i.prev,t=i,n=i.next;if(wt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&Cs(s,o,r,l,a,c,m.x,m.y)&&wt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Vd(i,e,t,n){let s=i.prev,r=i,a=i.next;if(wt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),m=Math.min(h,d,u),S=Math.max(o,l,c),g=Math.max(h,d,u),_=yl(f,m,e,t,n),y=yl(S,g,e,t,n),A=i.prevZ,b=i.nextZ;for(;A&&A.z>=_&&b&&b.z<=y;){if(A.x>=f&&A.x<=S&&A.y>=m&&A.y<=g&&A!==s&&A!==a&&Cs(o,h,l,d,c,u,A.x,A.y)&&wt(A.prev,A,A.next)>=0||(A=A.prevZ,b.x>=f&&b.x<=S&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&Cs(o,h,l,d,c,u,b.x,b.y)&&wt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;A&&A.z>=_;){if(A.x>=f&&A.x<=S&&A.y>=m&&A.y<=g&&A!==s&&A!==a&&Cs(o,h,l,d,c,u,A.x,A.y)&&wt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;b&&b.z<=y;){if(b.x>=f&&b.x<=S&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&Cs(o,h,l,d,c,u,b.x,b.y)&&wt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Hd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ls(n,s)&&tu(n,t,t.next,s)&&Zs(n,s)&&Zs(s,n)&&(e.push(n.i,t.i,s.i),Js(t),Js(t.next),t=i=s),t=t.next}while(t!==i);return wi(t)}function Wd(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&jd(a,o)){let l=nu(a,o);a=wi(a,a.next),l=wi(l,l.next),Ys(a,e,t,n,s,r,0),Ys(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Xd(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=jh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Qd(c))}s.sort(qd);for(let r=0;r<s.length;r++)t=Yd(s[r],t);return t}function qd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Yd(i,e){let t=Zd(i,e);if(!t)return e;let n=nu(t,i);return wi(n,n.next),wi(t,t.next)}function Zd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ls(i,t))return t;do{if(ls(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&eu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Zs(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Jd(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Jd(i,e){return wt(i.prev,i,e.prev)<0&&wt(e.next,i,i.next)<0}function $d(i,e,t,n){let s=i;do s.z===0&&(s.z=yl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Kd(s)}function Kd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function yl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Qd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function eu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Cs(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&eu(i,e,t,n,s,r,a,o)}function jd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ef(i,e)&&(Zs(i,e)&&Zs(e,i)&&tf(i,e)&&(wt(i.prev,i,e.prev)||wt(i,e.prev,e))||ls(i,e)&&wt(i.prev,i,i.next)>0&&wt(e.prev,e,e.next)>0)}function wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ls(i,e){return i.x===e.x&&i.y===e.y}function tu(i,e,t,n){let s=Yr(wt(i,e,t)),r=Yr(wt(i,e,n)),a=Yr(wt(t,n,i)),o=Yr(wt(t,n,e));return!!(s!==r&&a!==o||s===0&&qr(i,t,e)||r===0&&qr(i,n,e)||a===0&&qr(t,i,n)||o===0&&qr(t,e,n))}function qr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Yr(i){return i>0?1:i<0?-1:0}function ef(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&tu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Zs(i,e){return wt(i.prev,i,i.next)<0?wt(i,e,i.next)>=0&&wt(i,i.prev,e)>=0:wt(i,e,i.prev)<0||wt(i,i.next,e)<0}function tf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function nu(i,e){let t=Ml(i.i,i.x,i.y),n=Ml(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function sh(i,e,t,n){let s=Ml(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Js(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ml(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function nf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Sl=class{static triangulate(e,t,n=2){return kd(e,t,n)}},Pn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];rh(e),ah(n,e);let a=e.length;t.forEach(rh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,ah(n,t[l]);let o=Sl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function rh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ah(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Sn=class i extends St{constructor(e=new jt([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new it(s,3)),this.setAttribute("uv",new it(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:sf,A,b=!1,E,w,p,x;if(_){A=_.getSpacedPoints(h),b=!0,u=!1;let J=_.isCatmullRomCurve3?_.closed:!1;E=_.computeFrenetFrames(h,J),w=new P,p=new P,x=new P}u||(g=0,f=0,m=0,S=0);let C=o.extractPoints(c),R=C.shape,U=C.holes;!Pn.isClockWise(R)&&(R=R.reverse());for(let J=0,re=U.length;J<re;J++){let ue=U[J];Pn.isClockWise(ue)&&(U[J]=ue.reverse())}function L(J){let ue=10000000000000001e-36,we=J[0];for(let fe=1;fe<=J.length;fe++){let Ve=fe%J.length,Ne=J[Ve],$e=Ne.x-we.x,Ke=Ne.y-we.y,et=$e*$e+Ke*Ke,D=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(we.x),Math.abs(we.y)),bt=ue*D*D;if(et<=bt){J.splice(Ve,1),fe--;continue}we=Ne}}L(R),U.forEach(L);let O=U.length,G=R;for(let J=0;J<O;J++){let re=U[J];R=R.concat(re)}function K(J,re,ue){return re||We("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(re,ue)}let H=R.length;function Q(J,re,ue){let we,fe,Ve,Ne=J.x-re.x,$e=J.y-re.y,Ke=ue.x-J.x,et=ue.y-J.y,D=Ne*Ne+$e*$e,bt=Ne*et-$e*Ke;if(Math.abs(bt)>Number.EPSILON){let Qe=Math.sqrt(D),Ce=Math.sqrt(Ke*Ke+et*et),se=re.x-$e/Qe,dt=re.y+Ne/Qe,Fe=ue.x-et/Ce,He=ue.y+Ke/Ce,T=((Fe-se)*et-(He-dt)*Ke)/(Ne*et-$e*Ke);we=se+Ne*T-J.x,fe=dt+$e*T-J.y;let v=we*we+fe*fe;if(v<=2)return new de(we,fe);Ve=Math.sqrt(v/2)}else{let Qe=!1;Ne>Number.EPSILON?Ke>Number.EPSILON&&(Qe=!0):Ne<-Number.EPSILON?Ke<-Number.EPSILON&&(Qe=!0):Math.sign($e)===Math.sign(et)&&(Qe=!0),Qe?(we=-$e,fe=Ne,Ve=Math.sqrt(D)):(we=Ne,fe=$e,Ve=Math.sqrt(D/2))}return new de(we/Ve,fe/Ve)}let V=[];for(let J=0,re=G.length,ue=re-1,we=J+1;J<re;J++,ue++,we++)ue===re&&(ue=0),we===re&&(we=0),V[J]=Q(G[J],G[ue],G[we]);let Y=[],he,ge=V.concat();for(let J=0,re=O;J<re;J++){let ue=U[J];he=[];for(let we=0,fe=ue.length,Ve=fe-1,Ne=we+1;we<fe;we++,Ve++,Ne++)Ve===fe&&(Ve=0),Ne===fe&&(Ne=0),he[we]=Q(ue[we],ue[Ve],ue[Ne]);Y.push(he),ge=ge.concat(he)}let Be;if(g===0)Be=Pn.triangulateShape(G,U);else{let J=[],re=[];for(let ue=0;ue<g;ue++){let we=ue/g,fe=f*Math.cos(we*Math.PI/2),Ve=m*Math.sin(we*Math.PI/2)+S;for(let Ne=0,$e=G.length;Ne<$e;Ne++){let Ke=K(G[Ne],V[Ne],Ve);ce(Ke.x,Ke.y,-fe),we===0&&J.push(Ke)}for(let Ne=0,$e=O;Ne<$e;Ne++){let Ke=U[Ne];he=Y[Ne];let et=[];for(let D=0,bt=Ke.length;D<bt;D++){let Qe=K(Ke[D],he[D],Ve);ce(Qe.x,Qe.y,-fe),we===0&&et.push(Qe)}we===0&&re.push(et)}}Be=Pn.triangulateShape(J,re)}let $=Be.length,me=m+S;for(let J=0;J<H;J++){let re=u?K(R[J],ge[J],me):R[J];b?(p.copy(E.normals[0]).multiplyScalar(re.x),w.copy(E.binormals[0]).multiplyScalar(re.y),x.copy(A[0]).add(p).add(w),ce(x.x,x.y,x.z)):ce(re.x,re.y,0)}for(let J=1;J<=h;J++)for(let re=0;re<H;re++){let ue=u?K(R[re],ge[re],me):R[re];b?(p.copy(E.normals[J]).multiplyScalar(ue.x),w.copy(E.binormals[J]).multiplyScalar(ue.y),x.copy(A[J]).add(p).add(w),ce(x.x,x.y,x.z)):ce(ue.x,ue.y,d/h*J)}for(let J=g-1;J>=0;J--){let re=J/g,ue=f*Math.cos(re*Math.PI/2),we=m*Math.sin(re*Math.PI/2)+S;for(let fe=0,Ve=G.length;fe<Ve;fe++){let Ne=K(G[fe],V[fe],we);ce(Ne.x,Ne.y,d+ue)}for(let fe=0,Ve=U.length;fe<Ve;fe++){let Ne=U[fe];he=Y[fe];for(let $e=0,Ke=Ne.length;$e<Ke;$e++){let et=K(Ne[$e],he[$e],we);b?ce(et.x,et.y+A[h-1].y,A[h-1].x+ue):ce(et.x,et.y,d+ue)}}}X(),ne();function X(){let J=s.length/3;if(u){let re=0,ue=H*re;for(let we=0;we<$;we++){let fe=Be[we];Pe(fe[2]+ue,fe[1]+ue,fe[0]+ue)}re=h+g*2,ue=H*re;for(let we=0;we<$;we++){let fe=Be[we];Pe(fe[0]+ue,fe[1]+ue,fe[2]+ue)}}else{for(let re=0;re<$;re++){let ue=Be[re];Pe(ue[2],ue[1],ue[0])}for(let re=0;re<$;re++){let ue=Be[re];Pe(ue[0]+H*h,ue[1]+H*h,ue[2]+H*h)}}n.addGroup(J,s.length/3-J,0)}function ne(){let J=s.length/3,re=0;q(G,re),re+=G.length;for(let ue=0,we=U.length;ue<we;ue++){let fe=U[ue];q(fe,re),re+=fe.length}n.addGroup(J,s.length/3-J,1)}function q(J,re){let ue=J.length;for(;--ue>=0;){let we=ue,fe=ue-1;fe<0&&(fe=J.length-1);for(let Ve=0,Ne=h+g*2;Ve<Ne;Ve++){let $e=H*Ve,Ke=H*(Ve+1),et=re+we+$e,D=re+fe+$e,bt=re+fe+Ke,Qe=re+we+Ke;ve(et,D,bt,Qe)}}}function ce(J,re,ue){l.push(J),l.push(re),l.push(ue)}function Pe(J,re,ue){ze(J),ze(re),ze(ue);let we=s.length/3,fe=y.generateTopUV(n,s,we-3,we-2,we-1);Ge(fe[0]),Ge(fe[1]),Ge(fe[2])}function ve(J,re,ue,we){ze(J),ze(re),ze(we),ze(re),ze(ue),ze(we);let fe=s.length/3,Ve=y.generateSideWallUV(n,s,fe-6,fe-3,fe-2,fe-1);Ge(Ve[0]),Ge(Ve[1]),Ge(Ve[3]),Ge(Ve[1]),Ge(Ve[2]),Ge(Ve[3])}function ze(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function Ge(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return rf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new vl[s.type]().fromJSON(s)),new i(n,e.options)}},sf={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new de(r,a),new de(o,l),new de(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],m=e[s*3+2],S=e[r*3],g=e[r*3+1],_=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new de(a,1-l),new de(c,1-d),new de(u,1-m),new de(S,1-_)]:[new de(o,1-l),new de(h,1-d),new de(f,1-m),new de(g,1-_)]}};function rf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var cs=class i extends xa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var $s=class i extends St{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],m=[],S=[],g=[];for(let _=0;_<h;_++){let y=_*u-a;for(let A=0;A<c;A++){let b=A*d-r;m.push(b,-y,0),S.push(0,0,1),g.push(A/o),g.push(1-_/l)}}for(let _=0;_<l;_++)for(let y=0;y<o;y++){let A=y+c*_,b=y+c*(_+1),E=y+1+c*(_+1),w=y+1+c*_;f.push(A,b,w),f.push(b,E,w)}this.setIndex(f),this.setAttribute("position",new it(m,3)),this.setAttribute("normal",new it(S,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ks=class i extends St{constructor(e=new jt([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new it(s,3)),this.setAttribute("normal",new it(r,3)),this.setAttribute("uv",new it(a,2));function c(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,m=u.holes;Pn.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,_=m.length;g<_;g++){let y=m[g];Pn.isClockWise(y)===!0&&(m[g]=y.reverse())}let S=Pn.triangulateShape(f,m);for(let g=0,_=m.length;g<_;g++){let y=m[g];f=f.concat(y)}for(let g=0,_=f.length;g<_;g++){let y=f[g];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let g=0,_=S.length;g<_;g++){let y=S[g],A=y[0]+d,b=y[1]+d,E=y[2]+d;n.push(A,b,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return af(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function af(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Jn=class i extends St{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new P,u=new P,f=[],m=[],S=[],g=[];for(let _=0;_<=n;_++){let y=[],A=_/n,b=a+A*o,E=e*Math.cos(b),w=Math.sqrt(e*e-E*E),p=0;_===0&&a===0?p=.5/t:_===n&&l===Math.PI&&(p=-.5/t);for(let x=0;x<=t;x++){let C=x/t,R=s+C*r;d.x=-w*Math.cos(R),d.y=E,d.z=w*Math.sin(R),m.push(d.x,d.y,d.z),u.copy(d).normalize(),S.push(u.x,u.y,u.z),g.push(C+p,1-A),y.push(c++)}h.push(y)}for(let _=0;_<n;_++)for(let y=0;y<t;y++){let A=h[_][y+1],b=h[_][y],E=h[_+1][y],w=h[_+1][y+1];(_!==0||a>0)&&f.push(A,b,w),(_!==n-1||l<Math.PI)&&f.push(b,E,w)}this.setIndex(f),this.setAttribute("position",new it(m,3)),this.setAttribute("normal",new it(S,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Ii(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(oh(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(oh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Xt(i){let e={};for(let t=0;t<i.length;t++){let n=Ii(i[t]);for(let s in n)e[s]=n[s]}return e}function oh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function of(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function jl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var iu={clone:Ii,merge:Xt},lf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nt=class extends si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lf,this.fragmentShader=cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ii(e.uniforms),this.uniformsGroups=of(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new de().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ct().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wa=class extends Nt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Qs=class extends si{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eo,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Ga,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ta=class extends si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Aa=class extends si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Zr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var oi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ea=class extends oi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gl,endingEnd:gl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _l:r=e,o=2*t-n;break;case xl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _l:a=e,l=2*n-t;break;case xl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),S=m*m,g=S*m,_=-u*g+2*u*S-u*m,y=(1+u)*g+(-1.5-2*u)*S+(-.5+u)*m+1,A=(-1-f)*g+(1.5+f)*S+.5*m,b=f*g-f*S;for(let E=0;E!==o;++E)r[E]=_*a[h+E]+y*a[c+E]+A*a[l+E]+b*a[d+E];return r}},Ra=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Ca=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ia=class extends oi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-t)/(s-t),S=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*S+a[l+g]*m;return r}let u=o*2,f=e-1;for(let m=0;m!==o;++m){let S=a[c+m],g=a[l+m],_=f*u+m*2,y=d[_],A=d[_+1],b=e*u+m*2,E=h[b],w=h[b+1],p=uf(n,t,y,E,s);r[m]=su(p,S,A,w,g)}return r}};function su(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function hf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function uf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=su(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=hf(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qi(t,this.TimeBufferType),this.values=qi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qi(e.times,Array),values:qi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Zr(e.settings)&&(n.settings={inTangents:qi(e.settings.inTangents,Array),outTangents:qi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ia(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ls:t=this.InterpolantFactoryMethodDiscrete;break;case ha:t=this.InterpolantFactoryMethodLinear;break;case Qr:t=this.InterpolantFactoryMethodSmooth;break;case ml:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ls;case this.InterpolantFactoryMethodLinear:return ha;case this.InterpolantFactoryMethodSmooth:return Qr;case this.InterpolantFactoryMethodBezier:return ml}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Zr(this.settings)&&(lh(this.settings.inTangents,e),lh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Zr(this.settings)&&(ch(this.settings.inTangents,e),ch(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){We("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&cd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let S=t[d+m];if(S!==t[u+m]||S!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Zr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function lh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ch(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=ha;var li=class extends cn{constructor(e,t,n){super(e,t,n)}};li.prototype.ValueTypeName="bool";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=Ls;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};Pa.prototype.ValueTypeName="color";var La=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};La.prototype.ValueTypeName="number";var Da=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ot.slerpFlat(r,0,a,c-o,a,c,l);return r}},js=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Da(this.times,this.values,this.getValueSize(),e)}};js.prototype.ValueTypeName="quaternion";js.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends cn{constructor(e,t,n){super(e,t,n)}};ci.prototype.ValueTypeName="string";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=Ls;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};Na.prototype.ValueTypeName="vector";var ea={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(hh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!hh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function hh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ua=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ru=new Ua,hs=class{constructor(e){this.manager=e!==void 0?e:ru,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};hs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yi=new WeakMap,Fa=class extends hs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ea.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Yi.get(a);d===void 0&&(d=[],Yi.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=ji("img");function l(){h(),t&&t(this);let d=Yi.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Yi.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),ea.remove(`image:${e}`);let u=Yi.get(this)||[];for(let f=0;f<u.length;f++){let m=u[f];m.onError&&m.onError(d)}Yi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ea.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var er=class extends hs{constructor(e){super(e)}load(e,t,n,s){let r=new Wt,a=new Fa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Oa=class extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var pl=new ct,uh=new P,dh=new P,Ba=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=en,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ai,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;uh.setFromMatrixPosition(e.matrixWorld),t.position.copy(uh),dh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){pl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(pl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Qi||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(pl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Jr=new P,$r=new Ot,Rn=new P,tr=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Jr,$r,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jr,$r,Rn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Jr,$r,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jr,$r,Rn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ni=new P,fh=new de,ph=new de,Jt=class extends tr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ua*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ua*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,fh,ph),t.subVectors(ph,fh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var nr=class extends tr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bl=class extends Ba{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ir=class extends Oa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new bl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Zi=-90,Ji=1,us=class extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(Zi,Ji,e,t);s.layers=this.layers,this.add(s);let r=new Jt(Zi,Ji,e,t);r.layers=this.layers,this.add(r);let a=new Jt(Zi,Ji,e,t);a.layers=this.layers,this.add(a);let o=new Jt(Zi,Ji,e,t);o.layers=this.layers,this.add(o);let l=new Jt(Zi,Ji,e,t);l.layers=this.layers,this.add(l);let c=new Jt(Zi,Ji,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},za=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ec="\\[\\]\\.:\\/",df=new RegExp("["+ec+"]","g"),tc="[^"+ec+"]",ff="[^"+ec.replace("\\.","")+"]",pf=/((?:WC+[\/:])*)/.source.replace("WC",tc),mf=/(WCOD+)?/.source.replace("WCOD",ff),gf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tc),_f=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tc),xf=new RegExp("^"+pf+mf+gf+_f+"$"),vf=["material","materials","bones","map"],Kr=["__proto__","constructor","prototype"],wl=class{constructor(e,t,n){let s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(df,"")}static parseTrackName(e){let t=xf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Kr.includes(n)||Kr.includes(t.objectIndex)||Kr.includes(s)||Kr.includes(r)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=wl;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var S2=new Float32Array(1);var oc=class oc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};oc.prototype.isMatrix2=!0;var Tl=oc;function nc(i,e,t,n){let s=yf(n);switch(t){case Wl:return i*e;case qa:return i*e/s.components*s.byteLength;case Ya:return i*e/s.components*s.byteLength;case di:return i*e*2/s.components*s.byteLength;case Za:return i*e*2/s.components*s.byteLength;case Xl:return i*e*3/s.components*s.byteLength;case Tn:return i*e*4/s.components*s.byteLength;case Ja:return i*e*4/s.components*s.byteLength;case or:case lr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cr:case hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ka:case ja:return Math.max(i,16)*Math.max(e,8)/4;case $a:case Qa:return Math.max(i,8)*Math.max(e,8)/2;case eo:case to:case io:case so:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case no:case ur:case ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case lo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case co:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ho:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case uo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case fo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case po:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case mo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case go:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _o:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case vo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case yo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Mo:case So:case bo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case wo:case To:return Math.ceil(i/4)*Math.ceil(e/4)*8;case dr:case Ao:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yf(i){switch(i){case en:case kl:return{byteLength:1,components:1};case ps:case Gl:case wn:return{byteLength:2,components:1};case Wa:case Xa:return{byteLength:2,components:4};case bn:case Ha:case Qt:return{byteLength:4,components:1};case Vl:case Hl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Eu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Rf(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let m=1;m<u.length;m++){let S=u[f],g=u[m];g.start<=S.start+S.count+1?S.count=Math.max(S.count,g.start+g.count-S.start):(++f,u[f]=g)}u.length=f+1;for(let m=0,S=u.length;m<S;m++){let g=u[m];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Cf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,If=`#ifdef USE_ALPHAHASH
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
#endif`,Pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Df=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uf=`#ifdef USE_AOMAP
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
#endif`,Ff=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Of=`#ifdef USE_BATCHING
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
#endif`,Bf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vf=`#ifdef USE_IRIDESCENCE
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
#endif`,Hf=`#ifdef USE_BUMPMAP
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
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qf=`#define PI 3.141592653589793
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
} // validated`,jf=`vec3 transformedNormal = objectNormal;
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
#endif`,ep=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,np=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ip=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sp="gl_FragColor = linearToOutputTexel( gl_FragColor );",rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ap=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lp=`#ifdef USE_ENVMAP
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
#endif`,cp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mp=`#ifdef USE_GRADIENTMAP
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
}`,gp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yp=`#ifdef USE_ANISOTROPY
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
#endif`,Mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tp=`PhysicalMaterial material;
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
#endif`,Ap=`uniform sampler2D dfgLUT;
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
}`,Ep=`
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
#endif`,Rp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ip=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Up=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Op=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bp=`#if defined( USE_POINTS_UV )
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
#endif`,zp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wp=`#ifdef USE_MORPHTARGETS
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
#endif`,Xp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kp=`#ifdef USE_NORMALMAP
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
#endif`,Qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,em=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,im=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fm=`float getShadowMask() {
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
}`,pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mm=`#ifdef USE_SKINNING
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
#endif`,gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sm=`#ifdef USE_TRANSMISSION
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
#endif`,bm=`#ifdef USE_TRANSMISSION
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Em=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cm=`uniform sampler2D t2D;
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pm=`uniform float backgroundBlurriness;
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`#include <common>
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
}`,Um=`#if DEPTH_PACKING == 3200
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
}`,Fm=`#define DISTANCE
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
}`,Om=`#define DISTANCE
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`uniform float scale;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Wm=`#define LAMBERT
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
}`,Xm=`#define LAMBERT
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
}`,qm=`#define MATCAP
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
}`,Ym=`#define MATCAP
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
}`,Zm=`#define NORMAL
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
}`,Jm=`#define NORMAL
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
}`,$m=`#define PHONG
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
}`,Km=`#define PHONG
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
}`,Qm=`#define STANDARD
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
}`,jm=`#define STANDARD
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
}`,e0=`#define TOON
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
}`,t0=`#define TOON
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
}`,n0=`uniform float size;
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
}`,i0=`uniform vec3 diffuse;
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
}`,s0=`#include <common>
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
}`,r0=`uniform vec3 color;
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
}`,a0=`uniform float rotation;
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
}`,o0=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Cf,alphahash_pars_fragment:If,alphamap_fragment:Pf,alphamap_pars_fragment:Lf,alphatest_fragment:Df,alphatest_pars_fragment:Nf,aomap_fragment:Uf,aomap_pars_fragment:Ff,batching_pars_vertex:Of,batching_vertex:Bf,begin_vertex:zf,beginnormal_vertex:kf,bsdfs:Gf,iridescence_fragment:Vf,bumpmap_pars_fragment:Hf,clipping_planes_fragment:Wf,clipping_planes_pars_fragment:Xf,clipping_planes_pars_vertex:qf,clipping_planes_vertex:Yf,color_fragment:Zf,color_pars_fragment:Jf,color_pars_vertex:$f,color_vertex:Kf,common:Qf,defaultnormal_vertex:jf,displacementmap_pars_vertex:ep,displacementmap_vertex:tp,emissivemap_fragment:np,emissivemap_pars_fragment:ip,colorspace_fragment:sp,colorspace_pars_fragment:rp,envmap_fragment:ap,envmap_common_pars_fragment:op,envmap_pars_fragment:lp,envmap_pars_vertex:cp,envmap_physical_pars_fragment:yp,envmap_vertex:hp,fog_vertex:up,fog_pars_vertex:dp,fog_fragment:fp,fog_pars_fragment:pp,gradientmap_pars_fragment:mp,lightmap_pars_fragment:gp,lights_lambert_fragment:_p,lights_lambert_pars_fragment:xp,lights_pars_begin:vp,lights_toon_fragment:Mp,lights_toon_pars_fragment:Sp,lights_phong_fragment:bp,lights_phong_pars_fragment:wp,lights_physical_fragment:Tp,lights_physical_pars_fragment:Ap,lights_fragment_begin:Ep,lights_fragment_maps:Rp,lights_fragment_end:Cp,lightprobes_pars_fragment:Ip,logdepthbuf_fragment:Pp,logdepthbuf_pars_fragment:Lp,logdepthbuf_pars_vertex:Dp,logdepthbuf_vertex:Np,map_fragment:Up,map_pars_fragment:Fp,map_particle_fragment:Op,map_particle_pars_fragment:Bp,metalnessmap_fragment:zp,metalnessmap_pars_fragment:kp,morphinstance_vertex:Gp,morphcolor_vertex:Vp,morphnormal_vertex:Hp,morphtarget_pars_vertex:Wp,morphtarget_vertex:Xp,normal_fragment_begin:qp,normal_fragment_maps:Yp,normal_pars_fragment:Zp,normal_pars_vertex:Jp,normal_vertex:$p,normalmap_pars_fragment:Kp,clearcoat_normal_fragment_begin:Qp,clearcoat_normal_fragment_maps:jp,clearcoat_pars_fragment:em,iridescence_pars_fragment:tm,opaque_fragment:nm,packing:im,premultiplied_alpha_fragment:sm,project_vertex:rm,dithering_fragment:am,dithering_pars_fragment:om,roughnessmap_fragment:lm,roughnessmap_pars_fragment:cm,shadowmap_pars_fragment:hm,shadowmap_pars_vertex:um,shadowmap_vertex:dm,shadowmask_pars_fragment:fm,skinbase_vertex:pm,skinning_pars_vertex:mm,skinning_vertex:gm,skinnormal_vertex:_m,specularmap_fragment:xm,specularmap_pars_fragment:vm,tonemapping_fragment:ym,tonemapping_pars_fragment:Mm,transmission_fragment:Sm,transmission_pars_fragment:bm,uv_pars_fragment:wm,uv_pars_vertex:Tm,uv_vertex:Am,worldpos_vertex:Em,background_vert:Rm,background_frag:Cm,backgroundCube_vert:Im,backgroundCube_frag:Pm,cube_vert:Lm,cube_frag:Dm,depth_vert:Nm,depth_frag:Um,distance_vert:Fm,distance_frag:Om,equirect_vert:Bm,equirect_frag:zm,linedashed_vert:km,linedashed_frag:Gm,meshbasic_vert:Vm,meshbasic_frag:Hm,meshlambert_vert:Wm,meshlambert_frag:Xm,meshmatcap_vert:qm,meshmatcap_frag:Ym,meshnormal_vert:Zm,meshnormal_frag:Jm,meshphong_vert:$m,meshphong_frag:Km,meshphysical_vert:Qm,meshphysical_frag:jm,meshtoon_vert:e0,meshtoon_frag:t0,points_vert:n0,points_frag:i0,shadow_vert:s0,shadow_frag:r0,sprite_vert:a0,sprite_frag:o0},mr=class extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new zs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new on(5,5,5),r=new Nt({name:"CubemapFromEquirect",uniforms:Ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:Ai});r.uniforms.tEquirect.value=t;let a=new _t(s,r),o=t.minFilter;return t.minFilter===Ri&&(t.minFilter=Ft),new us(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Po=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new us(1,10,null),this._boxMesh=new _t(new on(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===$n||e.mapping===ui?(this._cubemapMaterial===null&&(this._cubemapMaterial=ou(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=au(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ou(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=au(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Lo(i,e,t){return new mr(i,{minFilter:Ri,generateMipmaps:e,type:wn,colorSpace:Si,depthBuffer:t})}function _s(i,e,t){return new Nt({name:i,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:Bt,blending:Ai,depthTest:!1,depthWrite:!1})}function au(i){return _s(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ou(i){return _s(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var l0=256,lu=256,c0=512,hc=class{constructor(e){this._cubeMapGenerator=new Po(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ro(6/r),16),l0),o=Math.min(2*a,lu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Lo(a,!1,!1),n.texture.minFilter=Ft);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=h0());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===$n||e.mapping===ui?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ro(s),lu),c0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Lo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function h0(){return _s("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ee={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Bn={basic:{uniforms:Xt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Xt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Xt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Xt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Xt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ze(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Xt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Xt([Ee.points,Ee.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Xt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Xt([Ee.common,Ee.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Xt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Xt([Ee.sprite,Ee.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:Xt([Ee.common,Ee.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:Xt([Ee.lights,Ee.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Bn.physical={uniforms:Xt([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Co={r:0,b:0,g:0},u0=new ct,Ru=new Je;Ru.set(-1,0,0,0,1,0,0,0,1);function d0(i,e,t,n,s,r){let a=new Ze(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,m=null;function S(E){let w=E.isScene===!0?E.background:null;if(w&&w.isTexture){let p=w.mapping;(p===$n||p===ui||p===rr||p===ar)&&E.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(E):w=e.get(w)}return w}function g(E){let w=E.background,p=f.get(E);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(E,p));let x=E.backgroundBlurriness;if(p.texture!==w||p.version!==w.pmremVersion||p.blurriness!==x){let C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new hc(i)),p.renderTarget=m.fromTexture(w,x,p.renderTarget),p.texture!==w&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),w.addEventListener("dispose",p.onTextureDispose),p.texture=w),p.version=w.pmremVersion,p.blurriness=x}return p.renderTarget.texture}function _(E){let w=!1,p=S(E);p===null?A(a,o):p&&p.isColor&&(A(p,1),w=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?t.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(E,w){let p=S(w);p&&p.isCubeTexture?(c===void 0&&(c=new _t(new on(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:Ii(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(u0.makeRotationFromEuler(w.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ru),c.material.toneMapped=rt.getTransfer(p.colorSpace)!==mt,(h!==p||d!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new _t(new $s(2,2),new Nt({name:"BackgroundMaterial",uniforms:Ii(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=rt.getTransfer(p.colorSpace)!==mt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||d!==p.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function A(E,w){E.getRGB(Co,jl(i)),t.buffers.color.setClear(Co.r,Co.g,Co.b,w,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(E,w=1){a.set(E),o=w,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,A(a,o)},render:_,addToRenderList:y,dispose:b}}function f0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(U,F,L,O,G){let K=!1,H=d(U,O,L,F);r!==H&&(r=H,c(r.object)),K=f(U,O,L,G),K&&m(U,O,L,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,b(U,F,L,O),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function d(U,F,L,O){let G=O.wireframe===!0,K=n[F.id];K===void 0&&(K={},n[F.id]=K);let H=U.isInstancedMesh===!0?U.id:0,Q=K[H];Q===void 0&&(Q={},K[H]=Q);let V=Q[L.id];V===void 0&&(V={},Q[L.id]=V);let Y=V[G];return Y===void 0&&(Y=u(l()),V[G]=Y),Y}function u(U){let F=[],L=[],O=[];for(let G=0;G<t;G++)F[G]=0,L[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:L,attributeDivisors:O,object:U,attributes:{},index:null}}function f(U,F,L,O){let G=r.attributes,K=F.attributes,H=0,Q=L.getAttributes();for(let V in Q)if(Q[V].location>=0){let he=G[V],ge=K[V];if(ge===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(ge=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(ge=U.instanceColor)),he===void 0||he.attribute!==ge||ge&&he.data!==ge.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function m(U,F,L,O){let G={},K=F.attributes,H=0,Q=L.getAttributes();for(let V in Q)if(Q[V].location>=0){let he=K[V];he===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(he=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(he=U.instanceColor));let ge={};ge.attribute=he,he&&he.data&&(ge.data=he.data),G[V]=ge,H++}r.attributes=G,r.attributesNum=H,r.index=O}function S(){let U=r.newAttributes;for(let F=0,L=U.length;F<L;F++)U[F]=0}function g(U){_(U,0)}function _(U,F){let L=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;L[U]=1,O[U]===0&&(i.enableVertexAttribArray(U),O[U]=1),G[U]!==F&&(i.vertexAttribDivisor(U,F),G[U]=F)}function y(){let U=r.newAttributes,F=r.enabledAttributes;for(let L=0,O=F.length;L<O;L++)F[L]!==U[L]&&(i.disableVertexAttribArray(L),F[L]=0)}function A(U,F,L,O,G,K,H){H===!0?i.vertexAttribIPointer(U,F,L,G,K):i.vertexAttribPointer(U,F,L,O,G,K)}function b(U,F,L,O){S();let G=O.attributes,K=L.getAttributes(),H=F.defaultAttributeValues;for(let Q in K){let V=K[Q];if(V.location>=0){let Y=G[Q];if(Y===void 0&&(Q==="instanceMatrix"&&U.instanceMatrix&&(Y=U.instanceMatrix),Q==="instanceColor"&&U.instanceColor&&(Y=U.instanceColor)),Y!==void 0){let he=Y.normalized,ge=Y.itemSize,Be=e.get(Y);if(Be===void 0)continue;let $=Be.buffer,me=Be.type,X=Be.bytesPerElement,ne=me===i.INT||me===i.UNSIGNED_INT||Y.gpuType===Ha;if(Y.isInterleavedBufferAttribute){let q=Y.data,ce=q.isInterleavedBuffer===!0?q.stride:q.itemSize,Pe=Y.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let ve=0;ve<V.locationSize;ve++)_(V.location+ve,q.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ve=0;ve<V.locationSize;ve++)g(V.location+ve);i.bindBuffer(i.ARRAY_BUFFER,$);for(let ve=0;ve<V.locationSize;ve++)A(V.location+ve,ge/V.locationSize,me,he,ce*X,(Pe+ge/V.locationSize*ve)*X,ne)}else{if(Y.isInstancedBufferAttribute){for(let q=0;q<V.locationSize;q++)_(V.location+q,Y.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let q=0;q<V.locationSize;q++)g(V.location+q);i.bindBuffer(i.ARRAY_BUFFER,$);for(let q=0;q<V.locationSize;q++)A(V.location+q,ge/V.locationSize,me,he,ge*X,ge/V.locationSize*q*X,ne)}}else if(H!==void 0){let he=H[Q];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(V.location,he);break;case 3:i.vertexAttrib3fv(V.location,he);break;case 4:i.vertexAttrib4fv(V.location,he);break;default:i.vertexAttrib1fv(V.location,he)}}}}y()}function E(){C();for(let U in n){let F=n[U];for(let L in F){let O=F[L];for(let G in O){let K=O[G];for(let H in K)h(K[H].object),delete K[H];delete O[G]}}delete n[U]}}function w(U){if(n[U.id]===void 0)return;let F=n[U.id];for(let L in F){let O=F[L];for(let G in O){let K=O[G];for(let H in K)h(K[H].object),delete K[H];delete O[G]}}delete n[U.id]}function p(U){for(let F in n){let L=n[F];for(let O in L){let G=L[O];if(G[U.id]===void 0)continue;let K=G[U.id];for(let H in K)h(K[H].object),delete K[H];delete G[U.id]}}}function x(U){for(let F in n){let L=n[F],O=U.isInstancedMesh===!0?U.id:0,G=L[O];if(G!==void 0){for(let K in G){let H=G[K];for(let Q in H)h(H[Q].object),delete H[Q];delete G[K]}delete L[O],Object.keys(L).length===0&&delete n[F]}}}function C(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:x,releaseStatesOfProgram:p,initAttributes:S,enableAttribute:g,disableUnusedAttributes:y}}function p0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function m0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Tn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let x=p===wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==en&&p!==Qt&&!x&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:S,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:b,maxSamples:E,samples:w}}function g0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new yn,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,S=d.clipIntersection,g=d.clipShadows,_=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,A=y*4,b=_.clippingState||null;l.value=b,b=h(m,u,A,f);for(let E=0;E!==A;++E)b[E]=t[E];_.clippingState=b,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,m){let S=d!==null?d.length:0,g=null;if(S!==0){if(g=l.value,m!==!0||g===null){let _=f+S*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<_)&&(g=new Float32Array(_));for(let A=0,b=f;A!==S;++A,b+=4)a.copy(d[A]).applyMatrix4(y,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,g}}var cu=256,_0=3,x0=20,Cu=256,Iu=16,v0=3,y0=new P,M0=new Ze,Do=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Po(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=y0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(M0));let g=new us(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cu,Ro(e))}_fromTexture(e,t){e.mapping===$n||e.mapping===ui?this._setSize(e.image.length===0?cu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Lo(e,!1,!1),n=Math.log2(e)-_0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Lo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=S0(),this._integrationMaterial=b0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Iu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-v0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Cu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=w0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function S0(){return _s("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cu}u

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
	`)}function b0(){return _s("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Iu}},`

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
	`)}function w0(){return _s("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${x0}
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
	`)}function T0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===rr||f===ar)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let S=new mr(m.height);return S.fromEquirectangularTexture(i,u),e.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===rr||f===ar,S=f===$n||f===ui;if(m||S){let g=t.get(u),_=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return n===null&&(n=new Do(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return m&&y&&y.height>0||S&&y&&l(y)?(n===null&&(n=new Do(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===rr?u.mapping=$n:f===ar&&(u.mapping=ui),u}function l(u){let f=0,m=6;for(let S=0;S<m;S++)u[S]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function A0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&In("WebGLRenderer: "+n+" extension not supported."),s}}}function E0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let S=r.get(m);S&&(e.remove(S),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function h(m){let S=m.attributes;for(let g in S)e.update(S[g],i.ARRAY_BUFFER)}function d(m){let S=m.index,g=m.attributes.position,_=0;if(g===void 0)return;let y=S!==null?S.count:g.count-1,A=g.count>=65535?ss:is,b=new A(Math.ceil(y/3)*6,1),E=b.array;if(S!==null){let p=S.array;_=S.version;for(let x=0,C=0;x<y;x+=3){let R=p[x+0],U=p[x+1],F=p[x+2];E[C++]=R,E[C++]=U,E[C++]=U,E[C++]=F,E[C++]=F,E[C++]=R}}else{_=g.version;for(let p=0,x=0;p<y;p+=3){let C=p+0,R=p+1,U=p+2;E[x++]=C,E[x++]=R,E[x++]=R,E[x++]=U,E[x++]=U,E[x++]=C}}b.version=_;let w=r.get(m);w&&e.remove(w),r.set(m,b)}function u(m){let S=r.get(m);if(S){let g=m.index;g!==null&&S.version<g.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let S=s[m].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function R0(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let S=0;for(let g=0;g<f;g++)S+=u[g];t.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function C0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function I0(i,e,t){let n=new WeakMap,s=new ut;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let C=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],A=0;f===!0&&(A=1),m===!0&&(A=2),S===!0&&(A=3);let b=o.attributes.position.count*A,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*E*4*d),p=new Ns(w,b,E,d);p.type=Qt,p.needsUpdate=!0;let x=A*4;for(let R=0;R<d;R++){let U=g[R],F=_[R],L=y[R],O=b*E*4*R;for(let G=0;G<U.count;G++){let K=G*x;f===!0&&(s.fromBufferAttribute(U,G),w[O+K+0]=s.x,w[O+K+1]=s.y,w[O+K+2]=s.z,w[O+K+3]=0),m===!0&&(s.fromBufferAttribute(F,G),w[O+K+4]=s.x,w[O+K+5]=s.y,w[O+K+6]=s.z,w[O+K+7]=0),S===!0&&(s.fromBufferAttribute(L,G),w[O+K+8]=s.x,w[O+K+9]=s.y,w[O+K+10]=s.z,w[O+K+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:p,size:new de(b,E)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function P0(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var L0={[Pl]:"LINEAR_TONE_MAPPING",[Ll]:"REINHARD_TONE_MAPPING",[Dl]:"CINEON_TONE_MAPPING",[Nl]:"ACES_FILMIC_TONE_MAPPING",[Fl]:"AGX_TONE_MAPPING",[Ol]:"NEUTRAL_TONE_MAPPING",[Ul]:"CUSTOM_TONE_MAPPING"};function D0(i,e,t,n,s,r){let a=new an(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new St;h.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new it([0,2,0,0,2,0],2));let d=new wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new _t(h,d),f=new nr(-1,1,1,-1,0,1),m=null,S=null,g=!1,_,y=null,A=[],b=!1,E=performance.now();this.setSize=function(w,p){a.setSize(w,p),o!==null&&o.setSize(w,p),l!==null&&l.setSize(w,p);for(let x=0;x<A.length;x++){let C=A[x];C.setSize&&C.setSize(w,p)}},this.setEffects=function(w){A=w,b=A.length>0&&A[0].isRenderPass===!0;let p=a.width,x=a.height;A.length>0&&o===null&&(o=new an(p,x,{type:wn,depthBuffer:!1,stencilBuffer:!1}),l=new an(p,x,{type:wn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&A.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new qn(p,x),r===!0&&(c.format=Fn,c.type=Ci)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<A.length;R++){let U=A[R];U.setSize&&U.setSize(p,x),C&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(w,p){if(g||w.toneMapping===Un&&A.length===0)return!1;if(y=p,p!==null){let x=p.width,C=p.height;(a.width!==x||a.height!==C)&&this.setSize(x,C)}return b===!1&&w.setRenderTarget(a),_=w.toneMapping,w.toneMapping=Un,!0},this.hasRenderPass=function(){return b},this.end=function(w){w.toneMapping=_,g=!0;let p=performance.now(),x=(p-E)/1e3;E=p;let C=a,R=o;for(let U=0;U<A.length;U++){let F=A[U];F.enabled!==!1&&(F.render(w,R,C,x),F.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(m!==w.outputColorSpace||S!==w.toneMapping){m=w.outputColorSpace,S=w.toneMapping,d.defines={},rt.getTransfer(m)===mt&&(d.defines.SRGB_TRANSFER="");let U=L0[S];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(y),w.render(u,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Pu=new Wt,Lu=new qn(1,1),Du=new Gs(1),Nu=new Ns,Uu=new pa,Fu=new zs,hu=[],uu=[],du=new Float32Array(16),fu=new Float32Array(9),pu=new Float32Array(4);function xs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=hu[s];if(r===void 0&&(r=new Float32Array(s),hu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function It(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Pt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Uo(i,e){let t=uu[e];t===void 0&&(t=new Int32Array(e),uu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function N0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function U0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2fv(this.addr,e),Pt(t,e)}}function F0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;i.uniform3fv(this.addr,e),Pt(t,e)}}function O0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4fv(this.addr,e),Pt(t,e)}}function B0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;pu.set(n),i.uniformMatrix2fv(this.addr,!1,pu),Pt(t,n)}}function z0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;fu.set(n),i.uniformMatrix3fv(this.addr,!1,fu),Pt(t,n)}}function k0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;du.set(n),i.uniformMatrix4fv(this.addr,!1,du),Pt(t,n)}}function G0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function V0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2iv(this.addr,e),Pt(t,e)}}function H0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3iv(this.addr,e),Pt(t,e)}}function W0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4iv(this.addr,e),Pt(t,e)}}function X0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2uiv(this.addr,e),Pt(t,e)}}function Y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3uiv(this.addr,e),Pt(t,e)}}function Z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4uiv(this.addr,e),Pt(t,e)}}function Fo(i){return i.version===0&&(i.compareFunction=Zl,i.needsUpdate=!0),i}function J0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fo(Lu):r=Pu,t.setTexture2D(e||r,s)}function $0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Uu,s)}function K0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fo(Du):r=Fu,t.setTextureCube(e||r,s)}function Q0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Nu,s)}function j0(i){switch(i){case 5126:return N0;case 35664:return U0;case 35665:return F0;case 35666:return O0;case 35674:return B0;case 35675:return z0;case 35676:return k0;case 5124:case 35670:return G0;case 35667:case 35671:return V0;case 35668:case 35672:return H0;case 35669:case 35673:return W0;case 5125:return X0;case 36294:return q0;case 36295:return Y0;case 36296:return Z0;case 35678:case 36198:case 36298:case 36306:case 35682:return J0;case 35679:case 36299:case 36307:return $0;case 35680:case 36300:case 36308:case 36293:return K0;case 36289:case 36303:case 36311:case 36292:return Q0}}function e1(i,e){i.uniform1fv(this.addr,e)}function t1(i,e){let t=xs(e,this.size,2);i.uniform2fv(this.addr,t)}function n1(i,e){let t=xs(e,this.size,3);i.uniform3fv(this.addr,t)}function i1(i,e){let t=xs(e,this.size,4);i.uniform4fv(this.addr,t)}function s1(i,e){let t=xs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function r1(i,e){let t=xs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function a1(i,e){let t=xs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function o1(i,e){i.uniform1iv(this.addr,e)}function l1(i,e){i.uniform2iv(this.addr,e)}function c1(i,e){i.uniform3iv(this.addr,e)}function h1(i,e){i.uniform4iv(this.addr,e)}function u1(i,e){i.uniform1uiv(this.addr,e)}function d1(i,e){i.uniform2uiv(this.addr,e)}function f1(i,e){i.uniform3uiv(this.addr,e)}function p1(i,e){i.uniform4uiv(this.addr,e)}function m1(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Fo(Lu):a=Pu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function g1(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Uu,r[a])}function _1(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Fo(Du):a=Fu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function x1(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Nu,r[a])}function v1(i){switch(i){case 5126:return e1;case 35664:return t1;case 35665:return n1;case 35666:return i1;case 35674:return s1;case 35675:return r1;case 35676:return a1;case 5124:case 35670:return o1;case 35667:case 35671:return l1;case 35668:case 35672:return c1;case 35669:case 35673:return h1;case 5125:return u1;case 36294:return d1;case 36295:return f1;case 36296:return p1;case 35678:case 36198:case 36298:case 36306:case 35682:return m1;case 35679:case 36299:case 36307:return g1;case 35680:case 36300:case 36308:case 36293:return _1;case 36289:case 36303:case 36311:case 36292:return x1}}var uc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=j0(t.type)}},dc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=v1(t.type)}},fc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},lc=/(\w+)(\])?(\[|\.)?/g;function mu(i,e){i.seq.push(e),i.map[e.id]=e}function y1(i,e,t){let n=i.name,s=n.length;for(lc.lastIndex=0;;){let r=lc.exec(n),a=lc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){mu(t,c===void 0?new uc(o,i,e):new dc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new fc(o),mu(t,d)),t=d}}}var gs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);y1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function gu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var M1=37297,S1=0;function b1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var _u=new Je;function w1(i){rt._getMatrix(_u,rt.workingColorSpace,i);let e=`mat3( ${_u.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case Ds:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function xu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+b1(i.getShaderSource(e),o)}else return r}function T1(i,e){let t=w1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var A1={[Pl]:"Linear",[Ll]:"Reinhard",[Dl]:"Cineon",[Nl]:"ACESFilmic",[Fl]:"AgX",[Ol]:"Neutral",[Ul]:"Custom"};function E1(i,e){let t=A1[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Io=new P;function R1(){rt.getLuminanceCoefficients(Io);let i=Io.x.toFixed(4),e=Io.y.toFixed(4),t=Io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function I1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function P1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function pr(i){return i!==""}function vu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function yu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var L1=/^[ \t]*#include +<([\w\d./]+)>/gm;function pc(i){return i.replace(L1,D1)}function D1(i,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return pc(t)}var N1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mu(i){return i.replace(N1,U1)}function U1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Su(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var F1={[Ti]:"SHADOWMAP_TYPE_PCF",[ds]:"SHADOWMAP_TYPE_VSM"};function O1(i){return F1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var B1={[ui]:"ENVMAP_MODE_REFRACTION"};function z1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":B1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var k1={[Ga]:"ENVMAP_BLENDING_MULTIPLY",[Fh]:"ENVMAP_BLENDING_MIX",[Oh]:"ENVMAP_BLENDING_ADD"};function G1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":k1[i.combine]||"ENVMAP_BLENDING_NONE"}function V1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=O1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=z1(t),d=G1(t),u=C1(t),f=I1(r),m=s.createProgram(),S,g,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(pr).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(pr).join(`
`),g.length>0&&(g+=`
`)):(S=[Su(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),g=[Su(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Un?"#define TONE_MAPPING":"",t.toneMapping!==Un?nt.tonemapping_pars_fragment:"",t.toneMapping!==Un?E1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,T1("linearToOutputTexel",t.outputColorSpace),R1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pr).join(`
`)),a=pc(a),a=vu(a,t),a=yu(a,t),o=pc(o),o=vu(o,t),o=yu(o,t),a=Mu(a),o=Mu(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",t.glslVersion===Jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=_+S+a,A=_+g+o,b=gu(s,s.VERTEX_SHADER,y),E=gu(s,s.FRAGMENT_SHADER,A);s.attachShader(m,b),s.attachShader(m,E),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(b)||"",L=s.getShaderInfoLog(E)||"",O=U.trim(),G=F.trim(),K=L.trim(),H=!0,Q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,E);else{let V=xu(s,b,"vertex"),Y=xu(s,E,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+V+`
`+Y)}else O!==""?qe("WebGLProgram: Program Info Log:",O):(G===""||K==="")&&(Q=!1);Q&&(R.diagnostics={runnable:H,programLog:O,vertexShader:{log:G,prefix:S},fragmentShader:{log:K,prefix:g}})}s.deleteShader(b),s.deleteShader(E),p=new gs(s,m),x=P1(s,m)}let p;this.getUniforms=function(){return p===void 0&&w(this),p};let x;this.getAttributes=function(){return x===void 0&&w(this),x};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,M1)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=S1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=E,this}var H1=0,mc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gc(e),t.set(e,n)),n}},gc=class{constructor(e){this.id=H1++,this.code=e,this.usedTimes=0}};function W1(i){return i===di||i===ur||i===dr}function X1(i,e,t,n,s,r){let a=new Us,o=new mc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,x,C,R,U,F){let L=R.fog,O=U.geometry,G=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,K=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,H=e.get(p.envMap||G,K),Q=u[p.type],V=n.precision;p.precision!==null&&(V=n.getMaxPrecision(p.precision),V!==p.precision&&qe("WebGLProgram.getParameters:",p.precision,"not supported, using",V,"instead."));let Y=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,he=Y!==void 0?Y.length:0,ge=0;O.morphAttributes.position!==void 0&&(ge=1),O.morphAttributes.normal!==void 0&&(ge=2),O.morphAttributes.color!==void 0&&(ge=3);let Be,$,me,X;if(Q){let Ae=Bn[Q];Be=Ae.vertexShader,$=Ae.fragmentShader}else{Be=p.vertexShader,$=p.fragmentShader;let Ae=o.getVertexShaderStage(p),tt=o.getFragmentShaderStage(p);o.update(p,Ae,tt),me=Ae.id,X=tt.id}let ne=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),ce=U.isInstancedMesh===!0,Pe=U.isBatchedMesh===!0,ve=!!p.map,ze=!!p.matcap,Ge=!!H,J=Ge&&H.isPMREMTexture===!0,re=!!p.aoMap,ue=!!p.lightMap,we=!!p.bumpMap&&p.wireframe===!1,fe=!!p.normalMap,Ve=!!p.displacementMap,Ne=!!p.emissiveMap,$e=!!p.metalnessMap,Ke=!!p.roughnessMap,et=p.anisotropy>0,D=p.clearcoat>0,bt=p.diffuseRoughness>0,Qe=p.dispersion>0,Ce=p.retroreflectivity>0,se=p.iridescence>0,dt=p.sheen>0,Fe=p.transmission>0,He=et&&!!p.anisotropyMap,T=D&&!!p.clearcoatMap,v=D&&!!p.clearcoatNormalMap,z=D&&!!p.clearcoatRoughnessMap,ae=bt&&!!p.diffuseRoughnessMap,ie=se&&!!p.iridescenceMap,_e=se&&!!p.iridescenceThicknessMap,ye=dt&&!!p.sheenColorMap,ee=dt&&!!p.sheenRoughnessMap,te=!!p.specularMap,xe=!!p.specularColorMap,Ie=!!p.specularIntensityMap,I=Fe&&!!p.transmissionMap,j=Fe&&!!p.thicknessMap,oe=!!p.gradientMap,pe=!!p.alphaMap,be=p.alphaTest>0,Te=!!p.alphaHash,Xe=!!p.extensions,le=Un;p.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(le=i.toneMapping);let je=J?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Oe={shaderID:Q,shaderType:p.type,shaderName:p.name,vertexShader:Be,fragmentShader:$,defines:p.defines,customVertexShaderID:me,customFragmentShaderID:X,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:V,batching:Pe,batchingColor:Pe&&U._colorsTexture!==null,instancing:ce,instancingColor:ce&&U.instanceColor!==null,instancingMorph:ce&&U.morphTexture!==null,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:ve,matcap:ze,envMap:Ge,envMapMode:Ge&&H.mapping,envMapPMREM:J,envMapMaxLod:J?je.length-1:null,envMapSize:J?je[0].width:null,aoMap:re,lightMap:ue,bumpMap:we,normalMap:fe,displacementMap:Ve,emissiveMap:Ne,normalMapObjectSpace:fe&&p.normalMapType===kh,normalMapTangentSpace:fe&&p.normalMapType===Eo,packedNormalMap:fe&&p.normalMapType===Eo&&W1(p.normalMap.format),metalnessMap:$e,roughnessMap:Ke,anisotropy:et,anisotropyMap:He,clearcoat:D,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:z,diffuseRoughness:bt,diffuseRoughnessMap:ae,dispersion:Qe,retroreflection:Ce,iridescence:se,iridescenceMap:ie,iridescenceThicknessMap:_e,sheen:dt,sheenColorMap:ye,sheenRoughnessMap:ee,specularMap:te,specularColorMap:xe,specularIntensityMap:Ie,transmission:Fe,transmissionMap:I,thicknessMap:j,gradientMap:oe,opaque:p.transparent===!1&&p.blending===fs&&p.alphaToCoverage===!1,alphaMap:pe,alphaTest:be,alphaHash:Te,combine:p.combine,mapUv:ve&&f(p.map.channel),aoMapUv:re&&f(p.aoMap.channel),lightMapUv:ue&&f(p.lightMap.channel),bumpMapUv:we&&f(p.bumpMap.channel),normalMapUv:fe&&f(p.normalMap.channel),displacementMapUv:Ve&&f(p.displacementMap.channel),emissiveMapUv:Ne&&f(p.emissiveMap.channel),metalnessMapUv:$e&&f(p.metalnessMap.channel),roughnessMapUv:Ke&&f(p.roughnessMap.channel),anisotropyMapUv:He&&f(p.anisotropyMap.channel),clearcoatMapUv:T&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:ee&&f(p.sheenRoughnessMap.channel),specularMapUv:te&&f(p.specularMap.channel),specularColorMapUv:xe&&f(p.specularColorMap.channel),specularIntensityMapUv:Ie&&f(p.specularIntensityMap.channel),transmissionMapUv:I&&f(p.transmissionMap.channel),thicknessMapUv:j&&f(p.thicknessMap.channel),alphaMapUv:pe&&f(p.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(fe||et),vertexNormals:!!O.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(ve||pe),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||O.attributes.normal===void 0&&fe===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:q,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:ge,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:ve&&p.map.isVideoTexture===!0&&rt.getTransfer(p.map.colorSpace)===mt,decodeVideoTextureEmissive:Ne&&p.emissiveMap.isVideoTexture===!0&&rt.getTransfer(p.emissiveMap.colorSpace)===mt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===zt,flipSided:p.side===Bt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Xe&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&p.extensions.multiDraw===!0||Pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function S(p){let x=[];if(p.shaderID?x.push(p.shaderID):(x.push(p.customVertexShaderID),x.push(p.customFragmentShaderID)),p.defines!==void 0)for(let C in p.defines)x.push(C),x.push(p.defines[C]);return p.isRawShaderMaterial===!1&&(g(x,p),_(x,p)),x.push(p.customProgramCacheKey),x.join()}function g(p,x){p.push(x.precision),p.push(x.outputColorSpace),p.push(x.envMapMode),p.push(x.envMapPMREM),p.push(x.envMapMaxLod),p.push(x.envMapSize),p.push(x.mapUv),p.push(x.alphaMapUv),p.push(x.lightMapUv),p.push(x.aoMapUv),p.push(x.bumpMapUv),p.push(x.normalMapUv),p.push(x.displacementMapUv),p.push(x.emissiveMapUv),p.push(x.metalnessMapUv),p.push(x.roughnessMapUv),p.push(x.anisotropyMapUv),p.push(x.clearcoatMapUv),p.push(x.clearcoatNormalMapUv),p.push(x.clearcoatRoughnessMapUv),p.push(x.diffuseRoughnessMapUv),p.push(x.iridescenceMapUv),p.push(x.iridescenceThicknessMapUv),p.push(x.sheenColorMapUv),p.push(x.sheenRoughnessMapUv),p.push(x.specularMapUv),p.push(x.specularColorMapUv),p.push(x.specularIntensityMapUv),p.push(x.transmissionMapUv),p.push(x.thicknessMapUv),p.push(x.combine),p.push(x.fogExp2),p.push(x.sizeAttenuation),p.push(x.morphTargetsCount),p.push(x.numSunLights),p.push(x.numDirLights),p.push(x.numPointLights),p.push(x.numSpotLights),p.push(x.numSpotLightMaps),p.push(x.numHemiLights),p.push(x.numRectAreaLights),p.push(x.numSunLightShadows),p.push(x.numDirLightShadows),p.push(x.numPointLightShadows),p.push(x.numSpotLightShadows),p.push(x.numSpotLightShadowsWithMaps),p.push(x.numLightProbeGrids),p.push(x.shadowMapType),p.push(x.toneMapping),p.push(x.numClippingPlanes),p.push(x.numClipIntersection),p.push(x.depthPacking)}function _(p,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function y(p){let x=u[p.type],C;if(x){let R=Bn[x];C=iu.clone(R.uniforms)}else C=p.uniforms;return C}function A(p,x){let C=h.get(x);return C!==void 0?++C.usedTimes:(C=new V1(i,x,p,s),c.push(C),h.set(x,C)),C}function b(p){if(--p.usedTimes===0){let x=c.indexOf(p);c[x]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function E(p){o.remove(p)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:S,getUniforms:y,acquireProgram:A,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:w}}function q1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Y1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function bu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,S,g,_){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:g,group:_},i[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=m,y.materialVariant=a(u),y.groupOrder=S,y.renderOrder=u.renderOrder,y.z=g,y.group=_),e++,y}function l(u,f,m,S,g,_,y){y.reversedDepth===!0&&(g=-g);let A=o(u,f,m,S,g,_);m.transmission>0?n.push(A):m.transparent===!0?s.push(A):t.push(A)}function c(u,f,m,S,g,_){let y=o(u,f,m,S,g,_);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,f){t.length>1&&t.sort(u||Y1),n.length>1&&n.sort(f||bu),s.length>1&&s.sort(f||bu)}function d(){for(let u=e,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Z1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new wu,i.set(n,[a])):s>=r.length?(a=new wu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function J1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new Ze};break;case"SpotLight":t={position:new P,direction:new P,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function $1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var K1=0;function Q1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function j1(i){let e=new J1,t=$1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new ct,a=new ct;function o(c){let h=0,d=0,u=0,f=0,m=0,S=0,g=0,_=0,y=0,A=0,b=0,E=0,w=0,p=0,x=0,C=0;c.sort(Q1);for(let U=0,F=c.length;U<F;U++){let L=c[U],O=L.color,G=L.intensity,K=L.distance,H=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===di?H=L.shadow.map.texture:H=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=O.r*G,d+=O.g*G,u+=O.b*G;else if(L.isSunLight){let Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,Y=t.get(L);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[m]=Y,n.sunShadowMap[m]=H;let he=V.getViewportCount();for(let ge=0;ge<he;ge++)n.sunShadowMatrix[S+ge]=V.getMatrix(ge),n.sunShadowCascade[S+ge]=V._cascadeData[ge];S+=he,m++}n.sun[f]=Q,f++}else if(L.isDirectionalLight){let Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,Y=t.get(L);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,n.directionalShadow[g]=Y,n.directionalShadowMap[g]=H,n.directionalShadowMatrix[g]=L.shadow.matrix,E++}n.directional[g]=Q,g++}else if(L.isSpotLight){let Q=e.get(L);Q.position.setFromMatrixPosition(L.matrixWorld),Q.color.copy(O).multiplyScalar(G),Q.distance=K,Q.coneCos=Math.cos(L.angle),Q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Q.decay=L.decay,n.spot[y]=Q;let V=L.shadow;if(L.map&&(n.spotLightMap[x]=L.map,x++,V.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[y]=V.matrix,L.castShadow){let Y=t.get(L);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,n.spotShadow[y]=Y,n.spotShadowMap[y]=H,p++}y++}else if(L.isRectAreaLight){let Q=e.get(L);Q.color.copy(O).multiplyScalar(G),Q.halfWidth.set(L.width*.5,0,0),Q.halfHeight.set(0,L.height*.5,0),n.rectArea[A]=Q,A++}else if(L.isPointLight){let Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),Q.distance=L.distance,Q.decay=L.decay,L.castShadow){let V=L.shadow,Y=t.get(L);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,Y.shadowCameraNear=V.camera.near,Y.shadowCameraFar=V.camera.far,n.pointShadow[_]=Y,n.pointShadowMap[_]=H,n.pointShadowMatrix[_]=L.shadow.matrix,w++}n.point[_]=Q,_++}else if(L.isHemisphereLight){let Q=e.get(L);Q.skyColor.copy(L.color).multiplyScalar(G),Q.groundColor.copy(L.groundColor).multiplyScalar(G),n.hemi[b]=Q,b++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==_||R.spotLength!==y||R.rectAreaLength!==A||R.hemiLength!==b||R.numSunShadows!==m||R.numDirectionalShadows!==E||R.numPointShadows!==w||R.numSpotShadows!==p||R.numSpotMaps!==x)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=A,n.point.length=_,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+x-C,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=C,R.sunLength=f,R.directionalLength=g,R.pointLength=_,R.spotLength=y,R.rectAreaLength=A,R.hemiLength=b,R.numSunShadows=m,R.numDirectionalShadows=E,R.numPointShadows=w,R.numSpotShadows=p,R.numSpotMaps=x,n.version=K1++)}function l(c,h){let d=0,u=0,f=0,m=0,S=0,g=0,_=h.matrixWorldInverse;for(let y=0,A=c.length;y<A;y++){let b=c[y];if(b.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(_),d++}else if(b.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),u++}else if(b.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(_),E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),m++}else if(b.isRectAreaLight){let E=n.rectArea[S];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(_),a.identity(),r.copy(b.matrixWorld),r.premultiply(_),a.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),S++}else if(b.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(_),f++}else if(b.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(_),g++}}}return{setup:o,setupView:l,state:n}}function Tu(i){let e=new j1(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function e2(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Tu(i),e.set(s,[o])):r>=a.length?(o=new Tu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var t2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n2=`uniform sampler2D shadow_pass;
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
}`,i2=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],s2=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Au=new ct,fr=new P,cc=new P;function r2(i,e,t){let n=new ai,s=new de,r=new de,a=new ut,o=new Ta,l=new Aa,c={},h=t.maxTextureSize,d={[hi]:Bt,[Bt]:hi,[zt]:zt},u=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:t2,fragmentShader:n2}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new St;m.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new _t(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ti;let _=this.type;this.render=function(w,p,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===_h&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ti);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ai),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=_!==this.type;L&&p.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(G=>G.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,G=w.length;O<G;O++){let K=w[O],H=K.shadow;if(H===void 0){qe("WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Q=H.getFrameExtents();s.multiply(Q),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,H.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=V,H.map===null||L===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ds){if(K.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new an(s.x,s.y,{format:di,type:wn,minFilter:Ft,magFilter:Ft,generateMipmaps:!1}),H.map.texture.name=K.name+".shadowMap",H.map.depthTexture=new qn(s.x,s.y,Qt),H.map.depthTexture.name=K.name+".shadowMapDepth",H.map.depthTexture.format=Ln,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Tt,H.map.depthTexture.magFilter=Tt}else K.isPointLight?(H.map=new mr(s.x),H.map.depthTexture=new Gs(s.x,bn)):(H.map=new an(s.x,s.y),H.map.depthTexture=new qn(s.x,s.y,bn)),H.map.depthTexture.name=K.name+".shadowMap",H.map.depthTexture.format=Ln,this.type===Ti?(H.map.depthTexture.compareFunction=V?Yl:ql,H.map.depthTexture.minFilter=Ft,H.map.depthTexture.magFilter=Ft):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Tt,H.map.depthTexture.magFilter=Tt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let Y=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();K.isPointLight!==!0&&H.updateMatrices(K,x);let he=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:x.layers;for(let ge=0;ge<Y;ge++){let Be=H.getCamera(ge);if(K.isPointLight){let $=H.camera,me=H.matrix,X=K.distance||$.far;X!==$.far&&($.far=X,$.updateProjectionMatrix()),fr.setFromMatrixPosition(K.matrixWorld),$.position.copy(fr),cc.copy($.position),cc.add(i2[ge]),$.up.copy(s2[ge]),$.lookAt(cc),$.updateMatrixWorld(),me.makeTranslation(-fr.x,-fr.y,-fr.z),Au.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Au,$.coordinateSystem,$.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,ge),i.clear();else{ge===0&&(i.setRenderTarget(H.map),i.clear());let $=H.getViewport(ge);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),F.viewport(a)}n=H.getFrustum(ge),b(p,x,Be,K,he,this.type)}H.isPointLightShadow!==!0&&this.type===ds&&y(H,x),H.needsUpdate=!1}_=this.type,g.needsUpdate=!1,i.setRenderTarget(C,R,U)};function y(w,p){let x=e.update(S);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new an(s.x,s.y,{format:di,type:wn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(p,null,x,u,S,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(p,null,x,f,S,null)}function A(w,p,x,C){let R=null,U=x.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)R=U;else if(R=x.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let F=R.uuid,L=p.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let G=O[L];G===void 0&&(G=R.clone(),O[L]=G,p.addEventListener("dispose",E)),R=G}if(R.visible=p.visible,R.wireframe=p.wireframe,C===ds?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:d[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,x.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=x}return R}function b(w,p,x,C,R,U){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&U===ds)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,w.matrixWorld);let O=e.update(w),G=w.material;if(Array.isArray(G)){let K=O.groups;for(let H=0,Q=K.length;H<Q;H++){let V=K[H],Y=G[V.materialIndex];if(Y&&Y.visible){let he=A(w,Y,C,U);w.onBeforeShadow(i,w,p,x,O,he,V),i.renderBufferDirect(x,null,O,he,w,V),w.onAfterShadow(i,w,p,x,O,he,V)}}}else if(G.visible){let K=A(w,G,C,U);w.onBeforeShadow(i,w,p,x,O,K,null),i.renderBufferDirect(x,null,O,K,w,null),w.onAfterShadow(i,w,p,x,O,K,null)}}let L=w.children;for(let O=0,G=L.length;O<G;O++)b(L[O],p,x,C,R,U)}function E(w){w.target.removeEventListener("dispose",E);for(let x in c){let C=c[x],R=w.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function a2(i,e){function t(){let I=!1,j=new ut,oe=null,pe=new ut(0,0,0,0);return{setMask:function(be){oe!==be&&!I&&(i.colorMask(be,be,be,be),oe=be)},setLocked:function(be){I=be},setClear:function(be,Te,Xe,le,je){je===!0&&(be*=le,Te*=le,Xe*=le),j.set(be,Te,Xe,le),pe.equals(j)===!1&&(i.clearColor(be,Te,Xe,le),pe.copy(j))},reset:function(){I=!1,oe=null,pe.set(-1,0,0,0)}}}function n(){let I=!1,j=!1,oe=null,pe=null,be=null;return{setReversed:function(Te){if(j!==Te){let Xe=e.get("EXT_clip_control");Te?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),j=Te;let le=be;be=null,this.setClear(le)}},getReversed:function(){return j},setTest:function(Te){Te?q(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(Te){oe!==Te&&!I&&(i.depthMask(Te),oe=Te)},setFunc:function(Te){if(j&&(Te=Kh[Te]),pe!==Te){switch(Te){case ta:i.depthFunc(i.NEVER);break;case na:i.depthFunc(i.ALWAYS);break;case ia:i.depthFunc(i.LESS);break;case Ki:i.depthFunc(i.LEQUAL);break;case sa:i.depthFunc(i.EQUAL);break;case ra:i.depthFunc(i.GEQUAL);break;case aa:i.depthFunc(i.GREATER);break;case oa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=Te}},setLocked:function(Te){I=Te},setClear:function(Te){be!==Te&&(be=Te,j&&(Te=1-Te),i.clearDepth(Te))},reset:function(){I=!1,oe=null,pe=null,be=null,j=!1}}}function s(){let I=!1,j=null,oe=null,pe=null,be=null,Te=null,Xe=null,le=null,je=null;return{setTest:function(Oe){I||(Oe?q(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(Oe){j!==Oe&&!I&&(i.stencilMask(Oe),j=Oe)},setFunc:function(Oe,Ae,tt){(oe!==Oe||pe!==Ae||be!==tt)&&(i.stencilFunc(Oe,Ae,tt),oe=Oe,pe=Ae,be=tt)},setOp:function(Oe,Ae,tt){(Te!==Oe||Xe!==Ae||le!==tt)&&(i.stencilOp(Oe,Ae,tt),Te=Oe,Xe=Ae,le=tt)},setLocked:function(Oe){I=Oe},setClear:function(Oe){je!==Oe&&(i.clearStencil(Oe),je=Oe)},reset:function(){I=!1,j=null,oe=null,pe=null,be=null,Te=null,Xe=null,le=null,je=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],S=null,g=!1,_=null,y=null,A=null,b=null,E=null,w=null,p=null,x=new Ze(0,0,0),C=0,R=!1,U=null,F=null,L=null,O=null,G=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Q=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=Q>=1):V.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=Q>=2);let Y=null,he={},ge=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),$=new ut().fromArray(ge),me=new ut().fromArray(Be);function X(I,j,oe,pe){let be=new Uint8Array(4),Te=i.createTexture();i.bindTexture(I,Te),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<oe;Xe++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(j+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return Te}let ne={};ne[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(i.DEPTH_TEST),a.setFunc(Ki),fe(!1),Ve(Al),q(i.CULL_FACE),ue(Ai);function q(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function ce(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Pe(I,j){return I===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===j&&u[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),u[i.DRAW_FRAMEBUFFER]=j,u[i.READ_FRAMEBUFFER]=j,!0):u[I]===j?!1:(i.bindFramebuffer(I,j),u[I]=j,!0)}function ve(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),u[I]||null}function ze(I,j){let oe=m,pe=!1;if(I){oe=f.get(j),oe===void 0&&(oe=[],f.set(j,oe));let be=I.textures;if(oe.length!==be.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,Xe=be.length;Te<Xe;Te++)oe[Te]=i.COLOR_ATTACHMENT0+Te;oe.length=be.length,pe=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,pe=!0);pe&&i.drawBuffers(oe)}function Ge(I){return S!==I?(i.useProgram(I),S=I,!0):!1}let J={[Ei]:i.FUNC_ADD,[vh]:i.FUNC_SUBTRACT,[yh]:i.FUNC_REVERSE_SUBTRACT};J[Mh]=i.MIN,J[Sh]=i.MAX;let re={[bh]:i.ZERO,[wh]:i.ONE,[Th]:i.SRC_COLOR,[Cl]:i.SRC_ALPHA,[Ph]:i.SRC_ALPHA_SATURATE,[Ch]:i.DST_COLOR,[Eh]:i.DST_ALPHA,[Ah]:i.ONE_MINUS_SRC_COLOR,[Il]:i.ONE_MINUS_SRC_ALPHA,[Ih]:i.ONE_MINUS_DST_COLOR,[Rh]:i.ONE_MINUS_DST_ALPHA,[Lh]:i.CONSTANT_COLOR,[Dh]:i.ONE_MINUS_CONSTANT_COLOR,[Nh]:i.CONSTANT_ALPHA,[Uh]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(I,j,oe,pe,be,Te,Xe,le,je,Oe){if(I===Ai){g===!0&&(ce(i.BLEND),g=!1);return}if(g===!1&&(q(i.BLEND),g=!0),I!==xh){if(I!==_||Oe!==R){if((y!==Ei||E!==Ei)&&(i.blendEquation(i.FUNC_ADD),y=Ei,E=Ei),Oe)switch(I){case fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sr:i.blendFunc(i.ONE,i.ONE);break;case El:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",I);break}else switch(I){case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case El:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rl:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",I);break}A=null,b=null,w=null,p=null,x.set(0,0,0),C=0,_=I,R=Oe}return}be=be||j,Te=Te||oe,Xe=Xe||pe,(j!==y||be!==E)&&(i.blendEquationSeparate(J[j],J[be]),y=j,E=be),(oe!==A||pe!==b||Te!==w||Xe!==p)&&(i.blendFuncSeparate(re[oe],re[pe],re[Te],re[Xe]),A=oe,b=pe,w=Te,p=Xe),(le.equals(x)===!1||je!==C)&&(i.blendColor(le.r,le.g,le.b,je),x.copy(le),C=je),_=I,R=!1}function we(I,j){I.side===zt?ce(i.CULL_FACE):q(i.CULL_FACE);let oe=I.side===Bt;j&&(oe=!oe),fe(oe),I.blending===fs&&I.transparent===!1?ue(Ai):ue(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let pe=I.stencilWrite;o.setTest(pe),pe&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),$e(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(I){U!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),U=I)}function Ve(I){I!==mh?(q(i.CULL_FACE),I!==F&&(I===Al?i.cullFace(i.BACK):I===gh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),F=I}function Ne(I){I!==L&&(H&&i.lineWidth(I),L=I)}function $e(I,j,oe){I?(q(i.POLYGON_OFFSET_FILL),(O!==j||G!==oe)&&(O=j,G=oe,a.getReversed()&&(j=-j,oe=-oe),i.polygonOffset(j,oe))):ce(i.POLYGON_OFFSET_FILL)}function Ke(I){I?q(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function et(I){I===void 0&&(I=i.TEXTURE0+K-1),Y!==I&&(i.activeTexture(I),Y=I)}function D(I,j,oe){oe===void 0&&(Y===null?oe=i.TEXTURE0+K-1:oe=Y);let pe=he[oe];pe===void 0&&(pe={type:void 0,texture:void 0},he[oe]=pe),(pe.type!==I||pe.texture!==j)&&(Y!==oe&&(i.activeTexture(oe),Y=oe),i.bindTexture(I,j||ne[I]),pe.type=I,pe.texture=j)}function bt(){let I=he[Y];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Qe(){try{i.compressedTexImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function Ce(){try{i.compressedTexImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function se(){try{i.texSubImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function dt(){try{i.texSubImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function Fe(){try{i.compressedTexSubImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function T(){try{i.texStorage2D(...arguments)}catch(I){We("WebGLState:",I)}}function v(){try{i.texStorage3D(...arguments)}catch(I){We("WebGLState:",I)}}function z(){try{i.texImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function ae(){try{i.texImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function ie(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function _e(I,j){d[I]!==j&&(i.pixelStorei(I,j),d[I]=j)}function ye(I){$.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),$.copy(I))}function ee(I){me.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),me.copy(I))}function te(I,j){let oe=c.get(j);oe===void 0&&(oe=new WeakMap,c.set(j,oe));let pe=oe.get(I);pe===void 0&&(pe=i.getUniformBlockIndex(j,I.name),i.uniformBlockBinding(j,pe,pe),oe.set(I,pe))}function xe(I,j,oe){let be=c.get(j).get(I);l[be]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,be,oe),l[be]=oe)}function Ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},Y=null,he={},u={},l={},f=new WeakMap,m=[],S=null,g=!1,_=null,y=null,A=null,b=null,E=null,w=null,p=null,x=new Ze(0,0,0),C=0,R=!1,U=null,F=null,L=null,O=null,G=null,$.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:q,disable:ce,bindFramebuffer:Pe,getBoundFramebuffer:ve,drawBuffers:ze,useProgram:Ge,setBlending:ue,setMaterial:we,setFlipSided:fe,setCullFace:Ve,setLineWidth:Ne,setPolygonOffset:$e,setScissorTest:Ke,activeTexture:et,bindTexture:D,unbindTexture:bt,compressedTexImage2D:Qe,compressedTexImage3D:Ce,texImage2D:z,texImage3D:ae,pixelStorei:_e,getParameter:ie,updateUBOMapping:te,uniformBlockBinding:xe,texStorage2D:T,texStorage3D:v,texSubImage2D:se,texSubImage3D:dt,compressedTexSubImage2D:Fe,compressedTexSubImage3D:He,scissor:ye,viewport:ee,reset:Ie}}function o2(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,S=new FinalizationRegistry(T=>m.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(T,v){return g?new OffscreenCanvas(T,v):ji("canvas")}function y(T,v,z){let ae=1,ie=He(T);if((ie.width>z||ie.height>z)&&(ae=z/Math.max(ie.width,ie.height)),ae<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let _e=Math.floor(ae*ie.width),ye=Math.floor(ae*ie.height);u===void 0&&(u=_(_e,ye));let ee=v?_(_e,ye):u;return ee.width=_e,ee.height=ye,ee.getContext("2d").drawImage(T,0,0,_e,ye),qe("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+_e+"x"+ye+")."),ee}else return"data"in T&&qe("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),T;return T}function A(T){return T.type===Qt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function b(T){i.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(T,v,z,ae,ie,_e=!1){if(T!==null){if(i[T]!==void 0)return i[T];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ye;ae&&(ye=e.get("EXT_texture_norm16"),ye||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=v;if(v===i.RED&&(z===i.FLOAT&&(ee=i.R32F),z===i.HALF_FLOAT&&(ee=i.R16F),z===i.UNSIGNED_BYTE&&(ee=i.R8),z===i.UNSIGNED_SHORT&&ye&&(ee=ye.R16_EXT),z===i.SHORT&&ye&&(ee=ye.R16_SNORM_EXT)),v===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(ee=i.R8UI),z===i.UNSIGNED_SHORT&&(ee=i.R16UI),z===i.UNSIGNED_INT&&(ee=i.R32UI),z===i.BYTE&&(ee=i.R8I),z===i.SHORT&&(ee=i.R16I),z===i.INT&&(ee=i.R32I)),v===i.RG&&(z===i.FLOAT&&(ee=i.RG32F),z===i.HALF_FLOAT&&(ee=i.RG16F),z===i.UNSIGNED_BYTE&&(ee=i.RG8),z===i.UNSIGNED_SHORT&&ye&&(ee=ye.RG16_EXT),z===i.SHORT&&ye&&(ee=ye.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(ee=i.RG8UI),z===i.UNSIGNED_SHORT&&(ee=i.RG16UI),z===i.UNSIGNED_INT&&(ee=i.RG32UI),z===i.BYTE&&(ee=i.RG8I),z===i.SHORT&&(ee=i.RG16I),z===i.INT&&(ee=i.RG32I)),v===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),z===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),z===i.UNSIGNED_INT&&(ee=i.RGB32UI),z===i.BYTE&&(ee=i.RGB8I),z===i.SHORT&&(ee=i.RGB16I),z===i.INT&&(ee=i.RGB32I)),v===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),z===i.UNSIGNED_INT&&(ee=i.RGBA32UI),z===i.BYTE&&(ee=i.RGBA8I),z===i.SHORT&&(ee=i.RGBA16I),z===i.INT&&(ee=i.RGBA32I)),v===i.RGB&&(z===i.UNSIGNED_SHORT&&ye&&(ee=ye.RGB16_EXT),z===i.SHORT&&ye&&(ee=ye.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),v===i.RGBA){let te=_e?Ds:rt.getTransfer(ie);z===i.FLOAT&&(ee=i.RGBA32F),z===i.HALF_FLOAT&&(ee=i.RGBA16F),z===i.UNSIGNED_BYTE&&(ee=te===mt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&ye&&(ee=ye.RGBA16_EXT),z===i.SHORT&&ye&&(ee=ye.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function p(T,v){let z;return T?v===null||v===bn||v===Ci?z=i.DEPTH24_STENCIL8:v===Qt?z=i.DEPTH32F_STENCIL8:v===ps&&(z=i.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===bn||v===Ci?z=i.DEPTH_COMPONENT24:v===Qt?z=i.DEPTH_COMPONENT32F:v===ps&&(z=i.DEPTH_COMPONENT16),z}function x(T,v){return A(T)===!0||T.isFramebufferTexture&&T.minFilter!==Tt&&T.minFilter!==Ft?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function C(T){let v=new WeakRef(T);n.get(T).__ref=v,m.add(v),S.register(T,v,v)}function R(T){let v=n.get(T).__ref;v!==void 0&&(m.delete(v),S.unregister(v))}function U(T){L(T.target)}function F(T){O(T.target)}function L(T){T.removeEventListener("dispose",U),R(T),K(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&d.delete(T)}function O(T){T.removeEventListener("dispose",F),R(T),Q(T)}function G(){for(let T of m){let v=T.deref();v!==void 0&&(v.isRenderTarget===!0?O(v):L(v))}m.clear(),d.clear()}function K(T){let v=n.get(T);if(v.__webglInit===void 0)return;let z=T.source,ae=f.get(z);if(ae){let ie=ae[v.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&H(T),Object.keys(ae).length===0&&f.delete(z)}n.remove(T)}function H(T){let v=n.get(T);i.deleteTexture(v.__webglTexture);let z=T.source,ae=f.get(z);delete ae[v.__cacheKey],a.memory.textures--}function Q(T){let v=n.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();let z=T.depthTexture;if(z&&z.renderTarget===T&&L(z),T.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(v.__webglFramebuffer[ie]))for(let _e=0;_e<v.__webglFramebuffer[ie].length;_e++)i.deleteFramebuffer(v.__webglFramebuffer[ie][_e]);else i.deleteFramebuffer(v.__webglFramebuffer[ie]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[ie])}else{if(Array.isArray(v.__webglFramebuffer))for(let ie=0;ie<v.__webglFramebuffer.length;ie++)i.deleteFramebuffer(v.__webglFramebuffer[ie]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ie=0;ie<v.__webglColorRenderbuffer.length;ie++)v.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[ie]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ae=T.textures;for(let ie=0,_e=ae.length;ie<_e;ie++){let ye=n.get(ae[ie]);ye.__webglTexture&&(i.deleteTexture(ye.__webglTexture),a.memory.textures--),n.remove(ae[ie])}n.remove(T)}let V=0;function Y(){V=0}function he(){return V}function ge(T){V=T}function Be(){let T=V;return T>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,T}function $(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function me(T,v){let z=n.get(T);if(T.isVideoTexture&&dt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&z.__version!==T.version){let ae=T.image;if(ae===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(z,T,v);return}}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+v)}function X(T,v){let z=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){ue(z,T,v);return}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+v)}function ne(T,v){let z=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){ue(z,T,v);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+v)}function q(T,v){let z=n.get(T);if(T.version>0&&z.__version!==T.version){we(z,T,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+v)}let ce={[la]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[ca]:i.MIRRORED_REPEAT},Pe={[Tt]:i.NEAREST,[Va]:i.NEAREST_MIPMAP_NEAREST,[zl]:i.NEAREST_MIPMAP_LINEAR,[Ft]:i.LINEAR,[Bh]:i.LINEAR_MIPMAP_NEAREST,[Ri]:i.LINEAR_MIPMAP_LINEAR},ve={[Vh]:i.NEVER,[Zl]:i.ALWAYS,[Hh]:i.LESS,[ql]:i.LEQUAL,[Wh]:i.EQUAL,[Yl]:i.GEQUAL,[Xh]:i.GREATER,[qh]:i.NOTEQUAL};function ze(T,v){let z=v.magFilter,ae=v.minFilter;if(v.type===Qt&&v.format!==Ln&&v.format!==Fn&&e.has("OES_texture_float_linear")===!1&&((z!==Tt||ae!==Tt&&ae!==Va)&&In("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Tt,ae=ae!==Tt&&ae!==Ft&&v.mipmaps.length>0?Va:Tt),i.texParameteri(T,i.TEXTURE_WRAP_S,ce[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ce[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ce[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Pe[z]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Pe[ae]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ve[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Tt||v.minFilter!==zl&&v.minFilter!==Ri||v.type===Qt&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ge(T,v){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",U),C(v));let ae=v.source,ie=f.get(ae);ie===void 0&&(ie={},f.set(ae,ie));let _e=$(v);if(_e!==T.__cacheKey){ie[_e]===void 0&&(ie[_e]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),ie[_e].usedTimes++;let ye=ie[T.__cacheKey];ye!==void 0&&(ie[T.__cacheKey].usedTimes--,ye.usedTimes===0&&H(v)),T.__cacheKey=_e,T.__webglTexture=ie[_e].texture}return z}function J(T,v,z){return Math.floor(Math.floor(T/z)/v)}function re(T,v,z,ae){let _e=T.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,z,ae,v.data);else{_e.sort((Ie,I)=>Ie.start-I.start);let ye=0;for(let Ie=1;Ie<_e.length;Ie++){let I=_e[ye],j=_e[Ie],oe=I.start+I.count,pe=J(j.start,v.width,4),be=J(I.start,v.width,4);j.start<=oe+1&&pe===be&&J(j.start+j.count-1,v.width,4)===pe?I.count=Math.max(I.count,j.start+j.count-I.start):(++ye,_e[ye]=j)}_e.length=ye+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Ie=0,I=_e.length;Ie<I;Ie++){let j=_e[Ie],oe=Math.floor(j.start/4),pe=Math.ceil(j.count/4),be=oe%v.width,Te=Math.floor(oe/v.width),Xe=pe,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(i.TEXTURE_2D,0,be,Te,Xe,le,z,ae,v.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function ue(T,v,z){let ae=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ae=i.TEXTURE_3D);let ie=Ge(T,v),_e=v.source;t.bindTexture(ae,T.__webglTexture,i.TEXTURE0+z);let ye=n.get(_e);if(_e.version!==ye.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let le=rt.getPrimaries(rt.workingColorSpace),je=v.colorSpace===Kn?null:rt.getPrimaries(v.colorSpace),Oe=v.colorSpace===Kn||le===je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let te=y(v.image,!1,s.maxTextureSize);te=Fe(v,te);let xe=r.convert(v.format,v.colorSpace),Ie=r.convert(v.type),I=w(v.internalFormat,xe,Ie,v.normalized,v.colorSpace,v.isVideoTexture);ze(ae,v);let j,oe=v.mipmaps,pe=v.isVideoTexture!==!0,be=ye.__version===void 0||ie===!0,Te=_e.dataReady,Xe=x(v,te);if(v.isDepthTexture)I=p(v.format===Fn,v.type),be&&(pe?t.texStorage2D(i.TEXTURE_2D,1,I,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,I,te.width,te.height,0,xe,Ie,null));else if(v.isDataTexture)if(oe.length>0){pe&&be&&t.texStorage2D(i.TEXTURE_2D,Xe,I,oe[0].width,oe[0].height);for(let le=0,je=oe.length;le<je;le++)j=oe[le],pe?Te&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,j.width,j.height,xe,Ie,j.data):t.texImage2D(i.TEXTURE_2D,le,I,j.width,j.height,0,xe,Ie,j.data);v.generateMipmaps=!1}else pe?(be&&t.texStorage2D(i.TEXTURE_2D,Xe,I,te.width,te.height),Te&&re(v,te,xe,Ie)):t.texImage2D(i.TEXTURE_2D,0,I,te.width,te.height,0,xe,Ie,te.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){pe&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,I,oe[0].width,oe[0].height,te.depth);for(let le=0,je=oe.length;le<je;le++)if(j=oe[le],v.format!==Tn)if(xe!==null)if(pe){if(Te)if(v.layerUpdates.size>0){let Oe=nc(j.width,j.height,v.format,v.type);for(let Ae of v.layerUpdates){let tt=j.data.subarray(Ae*Oe/j.data.BYTES_PER_ELEMENT,(Ae+1)*Oe/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,Ae,j.width,j.height,1,xe,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,j.width,j.height,te.depth,xe,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,I,j.width,j.height,te.depth,0,j.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,j.width,j.height,te.depth,xe,Ie,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,I,j.width,j.height,te.depth,0,xe,Ie,j.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{pe&&be&&t.texStorage2D(i.TEXTURE_2D,Xe,I,oe[0].width,oe[0].height);for(let le=0,je=oe.length;le<je;le++)j=oe[le],v.format!==Tn?xe!==null?pe?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,j.width,j.height,xe,j.data):t.compressedTexImage2D(i.TEXTURE_2D,le,I,j.width,j.height,0,j.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Te&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,j.width,j.height,xe,Ie,j.data):t.texImage2D(i.TEXTURE_2D,le,I,j.width,j.height,0,xe,Ie,j.data)}else if(v.isDataArrayTexture)if(pe){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,I,te.width,te.height,te.depth),Te)if(v.layerUpdates.size>0){let le=nc(te.width,te.height,v.format,v.type);for(let je of v.layerUpdates){let Oe=te.data.subarray(je*le/te.data.BYTES_PER_ELEMENT,(je+1)*le/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,je,te.width,te.height,1,xe,Ie,Oe)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,xe,Ie,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,te.width,te.height,te.depth,0,xe,Ie,te.data);else if(v.isData3DTexture)pe?(be&&t.texStorage3D(i.TEXTURE_3D,Xe,I,te.width,te.height,te.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,xe,Ie,te.data)):t.texImage3D(i.TEXTURE_3D,0,I,te.width,te.height,te.depth,0,xe,Ie,te.data);else if(v.isFramebufferTexture){if(be)if(pe)t.texStorage2D(i.TEXTURE_2D,Xe,I,te.width,te.height);else{let le=te.width,je=te.height;for(let Oe=0;Oe<Xe;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,I,le,je,0,xe,Ie,null),le>>=1,je>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let le=i.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==le){le.appendChild(te),d.add(v),le.onpaint=tt=>{let Et=tt.changedElements;for(let pn of d)Et.includes(pn.image)&&(pn.needsUpdate=!0)},le.requestPaint();return}let je;try{je=le.getElementImageDefaultSize(te)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;le.requestPaint();return}let Oe=Math.ceil(je.width),Ae=Math.ceil(je.height);if(Oe===0||Ae===0)return;(be||T.__width!==Oe||T.__height!==Ae)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Oe,Ae,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=Oe,T.__height=Ae),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,te,{width:Oe,height:Ae}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(oe.length>0){if(pe&&be){let le=He(oe[0]);t.texStorage2D(i.TEXTURE_2D,Xe,I,le.width,le.height)}for(let le=0,je=oe.length;le<je;le++)j=oe[le],pe?Te&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,xe,Ie,j):t.texImage2D(i.TEXTURE_2D,le,I,xe,Ie,j);v.generateMipmaps=!1}else if(pe){if(be){let le=He(te);t.texStorage2D(i.TEXTURE_2D,Xe,I,le.width,le.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,Ie,te)}else t.texImage2D(i.TEXTURE_2D,0,I,xe,Ie,te);A(v)&&v.mipmapsAutoUpdate===!0&&b(ae),ye.__version=_e.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function we(T,v,z){if(v.image.length!==6)return;let ae=Ge(T,v),ie=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+z);let _e=n.get(ie);if(ie.version!==_e.__version||ae===!0){t.activeTexture(i.TEXTURE0+z);let ye=rt.getPrimaries(rt.workingColorSpace),ee=v.colorSpace===Kn?null:rt.getPrimaries(v.colorSpace),te=v.colorSpace===Kn||ye===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let xe=v.isCompressedTexture||v.image[0].isCompressedTexture,Ie=v.image[0]&&v.image[0].isDataTexture,I=[];for(let Ae=0;Ae<6;Ae++)!xe&&!Ie?I[Ae]=y(v.image[Ae],!0,s.maxCubemapSize):I[Ae]=Ie?v.image[Ae].image:v.image[Ae],I[Ae]=Fe(v,I[Ae]);let j=I[0],oe=r.convert(v.format,v.colorSpace),pe=r.convert(v.type),be=w(v.internalFormat,oe,pe,v.normalized,v.colorSpace),Te=v.isVideoTexture!==!0,Xe=_e.__version===void 0||ae===!0,le=ie.dataReady,je=x(v,j);ze(i.TEXTURE_CUBE_MAP,v);let Oe;if(v.isDepthTexture){if(be=p(v.format===Fn,v.type),Xe)if(Te)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,be,j.width,j.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,be,j.width,j.height,0,oe,pe,null)}else if(xe){Te&&Xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,je,be,j.width,j.height);for(let Ae=0;Ae<6;Ae++){Oe=I[Ae].mipmaps;for(let tt=0;tt<Oe.length;tt++){let Et=Oe[tt];v.format!==Tn?oe!==null?Te?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt,0,0,Et.width,Et.height,oe,Et.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt,be,Et.width,Et.height,0,Et.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt,0,0,Et.width,Et.height,oe,pe,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt,be,Et.width,Et.height,0,oe,pe,Et.data)}}}else{if(Oe=v.mipmaps,Te&&Xe){Oe.length>0&&je++;let Ae=He(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,je,be,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Ie){Te?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,I[Ae].width,I[Ae].height,oe,pe,I[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,be,I[Ae].width,I[Ae].height,0,oe,pe,I[Ae].data);for(let tt=0;tt<Oe.length;tt++){let pn=Oe[tt].image[Ae].image;Te?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt+1,0,0,pn.width,pn.height,oe,pe,pn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt+1,be,pn.width,pn.height,0,oe,pe,pn.data)}}else{Te?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,oe,pe,I[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,be,oe,pe,I[Ae]);for(let tt=0;tt<Oe.length;tt++){let Et=Oe[tt];Te?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt+1,0,0,oe,pe,Et.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,tt+1,be,oe,pe,Et.image[Ae])}}}A(v)&&v.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),_e.__version=ie.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function fe(T,v,z,ae,ie,_e){let ye=r.convert(z.format,z.colorSpace),ee=r.convert(z.type),te=w(z.internalFormat,ye,ee,z.normalized,z.colorSpace),xe=n.get(v),Ie=n.get(z);if(Ie.__renderTarget=v,!xe.__hasExternalTextures){let I=Math.max(1,v.width>>_e),j=Math.max(1,v.height>>_e);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,_e,te,I,j,v.depth,0,ye,ee,null):t.texImage2D(ie,_e,te,I,j,0,ye,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),se(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,ie,Ie.__webglTexture,0,Ce(v)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,ie,Ie.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(T,v,z){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){let ae=v.depthTexture,ie=ae&&ae.isDepthTexture?ae.type:null,_e=p(v.stencilBuffer,ie),ye=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;se(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(v),_e,v.width,v.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(v),_e,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,_e,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,T)}else{let ae=v.textures;for(let ie=0;ie<ae.length;ie++){let _e=ae[ie],ye=r.convert(_e.format,_e.colorSpace),ee=r.convert(_e.type),te=w(_e.internalFormat,ye,ee,_e.normalized,_e.colorSpace);se(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(v),te,v.width,v.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(v),te,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,te,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(T,v,z){let ae=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(v.depthTexture);ie.__renderTarget=v;let _e=ae?v.depthTexture.image[0]:v.depthTexture.image;(!ie.__webglTexture||_e.width!==v.width||_e.height!==v.height)&&(_e.width=v.width,_e.height=v.height,v.depthTexture.needsUpdate=!0),ae?q(v.depthTexture,0):me(v.depthTexture,0);let ye=ie.__webglTexture,ee=Ce(v),te=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,xe=v.depthTexture.format===Fn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Ln)se(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,te,ye,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,xe,te,ye,0);else if(v.depthTexture.format===Fn)se(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,te,ye,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,xe,te,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(T){let v=n.get(T),z=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let ae=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ae){let ie=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ae.removeEventListener("dispose",ie)};ae.addEventListener("dispose",ie),v.__depthDisposeCallback=ie}v.__boundDepthTexture=ae}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(z)for(let ae=0;ae<6;ae++)Ne(v.__webglFramebuffer[ae],T,ae);else T.texture.mipmaps.length>0?Ne(v.__webglFramebuffer[0],T,0):Ne(v.__webglFramebuffer,T,0);else if(z){v.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ae]),v.__webglDepthbuffer[ae]===void 0)v.__webglDepthbuffer[ae]=i.createRenderbuffer(),Ve(v.__webglDepthbuffer[ae],T,!1);else{let ie=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=v.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,_e)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ve(v.__webglDepthbuffer,T,!1);else{let ie=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(T,v,z){let ae=n.get(T);v!==void 0&&fe(ae.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&$e(T)}function et(T){let v=T.texture,z=n.get(T),ae=n.get(v);T.addEventListener("dispose",F),C(T);let ie=T.textures,_e=T.isWebGLCubeRenderTarget===!0,ye=ie.length>1;if(ye||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=v.version,a.memory.textures++),_e){z.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(v.mipmaps.length>0){z.__webglFramebuffer[ee]=[];for(let te=0;te<v.mipmaps.length;te++)z.__webglFramebuffer[ee][te]=i.createFramebuffer()}else z.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(v.mipmaps.length>0){z.__webglFramebuffer=[];for(let ee=0;ee<v.mipmaps.length;ee++)z.__webglFramebuffer[ee]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ye)for(let ee=0,te=ie.length;ee<te;ee++){let xe=n.get(ie[ee]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&se(T)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ee=0;ee<ie.length;ee++){let te=ie[ee];z.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ee]);let xe=r.convert(te.format,te.colorSpace),Ie=r.convert(te.type),I=w(te.internalFormat,xe,Ie,te.normalized,te.colorSpace,T.isXRRenderTarget===!0),j=Ce(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,I,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,z.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ve(z.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),ze(i.TEXTURE_CUBE_MAP,v);for(let ee=0;ee<6;ee++)if(v.mipmaps.length>0)for(let te=0;te<v.mipmaps.length;te++)fe(z.__webglFramebuffer[ee][te],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else fe(z.__webglFramebuffer[ee],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);A(v)?b(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let ee=0,te=ie.length;ee<te;ee++){let xe=ie[ee],Ie=n.get(xe),I=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(I=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,Ie.__webglTexture),ze(I,xe),fe(z.__webglFramebuffer,T,xe,i.COLOR_ATTACHMENT0+ee,I,0),A(xe)&&b(I)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ee=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,ae.__webglTexture),ze(ee,v),v.mipmaps.length>0)for(let te=0;te<v.mipmaps.length;te++)fe(z.__webglFramebuffer[te],T,v,i.COLOR_ATTACHMENT0,ee,te);else fe(z.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,ee,0);A(v)?b(ee):v.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&$e(T)}function D(T){let v=T.textures;for(let z=0,ae=v.length;z<ae;z++){let ie=v[z];if(A(ie)&&ie.mipmapsAutoUpdate===!0){let _e=E(T),ye=n.get(ie).__webglTexture;t.bindTexture(_e,ye),b(_e),t.unbindTexture()}}}let bt=[];function Qe(T){if(T.samples>0){if(se(T)===!1){let v=T.textures,z=T.width,ae=T.height,ie=i.COLOR_BUFFER_BIT,_e=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(T),ee=v.length>1;if(ee)for(let xe=0;xe<v.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let xe=0;xe<v.length;xe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[xe]);let Ie=n.get(v[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,z,ae,0,0,z,ae,ie,i.NEAREST),l===!0&&(bt.length=0,bt.push(i.COLOR_ATTACHMENT0+xe),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&bt.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let xe=0;xe<v.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,ye.__webglColorRenderbuffer[xe]);let Ie=n.get(v[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Ce(T){return Math.min(s.maxSamples,T.samples)}function se(T){let v=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function dt(T){let v=a.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function Fe(T,v){let z=T.colorSpace,ae=T.format,ie=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==Si&&z!==Kn&&(rt.getTransfer(z)===mt?(ae!==Tn||ie!==en)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",z)),v}function He(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Be,this.resetTextureUnits=Y,this.getTextureUnits=he,this.setTextureUnits=ge,this.setTexture2D=me,this.setTexture2DArray=X,this.setTexture3D=ne,this.setTextureCube=q,this.rebindTextures=Ke,this.setupRenderTarget=et,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=se,this.dispose=G}function l2(i,e){function t(n,s=Kn){let r,a=rt.getTransfer(s);if(n===en)return i.UNSIGNED_BYTE;if(n===Wa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kl)return i.BYTE;if(n===Gl)return i.SHORT;if(n===ps)return i.UNSIGNED_SHORT;if(n===Ha)return i.INT;if(n===bn)return i.UNSIGNED_INT;if(n===Qt)return i.FLOAT;if(n===wn)return i.HALF_FLOAT;if(n===Wl)return i.ALPHA;if(n===Xl)return i.RGB;if(n===Tn)return i.RGBA;if(n===Ln)return i.DEPTH_COMPONENT;if(n===Fn)return i.DEPTH_STENCIL;if(n===qa)return i.RED;if(n===Ya)return i.RED_INTEGER;if(n===di)return i.RG;if(n===Za)return i.RG_INTEGER;if(n===Ja)return i.RGBA_INTEGER;if(n===or||n===lr||n===cr||n===hr)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$a||n===Ka||n===Qa||n===ja)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===eo||n===to||n===no||n===io||n===so||n===ur||n===ro)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===eo||n===to)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===no)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===io)return r.COMPRESSED_R11_EAC;if(n===so)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ur)return r.COMPRESSED_RG11_EAC;if(n===ro)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===_o||n===xo||n===vo||n===yo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ao)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===co)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ho)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===po)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===go)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_o)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mo||n===So||n===bo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Mo)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===So)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wo||n===To||n===dr||n===Ao)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===wo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===To)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ao)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ci?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var c2=`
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

}`,_c=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Vs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nt({vertexShader:c2,fragmentShader:h2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new $s(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xc=class extends Dn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,S=typeof XRWebGLBinding<"u",g=new _c,_={},y=t.getContextAttributes(),A=null,b=null,E=[],w=[],p=new de,x=null,C=null,R=new Jt;R.viewport=new ut;let U=new Jt;U.viewport=new ut;let F=[R,U],L=new za,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let me=E[$];return me===void 0&&(me=new ns,E[$]=me),me.getTargetRaySpace()},this.getControllerGrip=function($){let me=E[$];return me===void 0&&(me=new ns,E[$]=me),me.getGripSpace()},this.getHand=function($){let me=E[$];return me===void 0&&(me=new ns,E[$]=me),me.getHandSpace()};function K($){let me=w.indexOf($.inputSource);if(me===-1)return;let X=E[me];X!==void 0&&(X.update($.inputSource,$.frame,c||a),X.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Q);for(let $=0;$<E.length;$++){let me=w[$];me!==null&&(w[$]=null,E[$].disconnect(me))}O=null,G=null,g.reset();for(let $ in _)delete _[$];if(e.setRenderTarget(A),f=null,u=null,d=null,s=null,b=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(p.width,p.height,!1),C!==null){let $=C.camera;$.fov=C.fov,$.zoom=C.zoom,$.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(p),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,ne=null,q=null;y.depth&&(q=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=y.stencil?Fn:Ln,ne=y.stencil?Ci:bn);let ce={colorFormat:t.RGBA8,depthFormat:q,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(ce),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new an(u.textureWidth,u.textureHeight,{format:Tn,type:en,depthTexture:new qn(u.textureWidth,u.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let X={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,X),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new an(f.framebufferWidth,f.framebufferHeight,{format:Tn,type:en,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Be.setContext(s),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q($){for(let me=0;me<$.removed.length;me++){let X=$.removed[me],ne=w.indexOf(X);ne>=0&&(w[ne]=null,E[ne].disconnect(X))}for(let me=0;me<$.added.length;me++){let X=$.added[me],ne=w.indexOf(X);if(ne===-1){for(let ce=0;ce<E.length;ce++)if(ce>=w.length){w.push(X),ne=ce;break}else if(w[ce]===null){w[ce]=X,ne=ce;break}if(ne===-1)break}let q=E[ne];q&&q.connect(X)}}function V($,me){me===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(me.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let me=$.near,X=$.far;g.texture!==null&&(g.depthNear>0&&(me=g.depthNear),g.depthFar>0&&(X=g.depthFar)),L.near=U.near=R.near=me,L.far=U.far=R.far=X,(O!==L.near||G!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,G=L.far),L.layers.mask=$.layers.mask|6,R.layers.mask=L.layers.mask&-5,U.layers.mask=L.layers.mask&-3;let ne=$.parent,q=L.cameras;V(L,ne);for(let ce=0;ce<q.length;ce++)V(q[ce],ne);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&$.isPerspectiveCamera&&(C={camera:$,fov:$.fov,zoom:$.zoom}),Y($,L,ne)};function Y($,me,X){X===null?$.matrix.copy(me.matrixWorld):($.matrix.copy(X.matrixWorld),$.matrix.invert(),$.matrix.multiply(me.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(me.projectionMatrix),$.projectionMatrixInverse.copy(me.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ua*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function($){return _[$]};let he=null;function ge($,me){if(h=me.getViewerPose(c||a),m=me,h!==null){let X=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let ne=!1;X.length!==L.cameras.length&&(L.cameras.length=0,ne=!0);for(let ve=0;ve<X.length;ve++){let ze=X[ve],Ge=null;if(f!==null)Ge=f.getViewport(ze);else{let re=d.getViewSubImage(u,ze);Ge=re.viewport,ve===0&&(e.setRenderTargetTextures(b,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(b))}let J=F[ve];J===void 0&&(J=new Jt,J.layers.enable(ve),J.viewport=new ut,F[ve]=J),J.matrix.fromArray(ze.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(ze.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),ve===0&&(L.matrix.copy(J.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ne===!0&&L.cameras.push(J)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let ve=d.getDepthInformation(X[0]);ve&&ve.isValid&&ve.texture&&g.init(ve,s.renderState)}if(q&&q.includes("camera-access")&&S){e.state.unbindTexture(),d=n.getBinding();for(let ve=0;ve<X.length;ve++){let ze=X[ve].camera;if(ze){let Ge=_[ze];Ge||(Ge=new Vs,_[ze]=Ge);let J=d.getCameraImage(ze);Ge.sourceTexture=J}}}}for(let X=0;X<E.length;X++){let ne=w[X],q=E[X];ne!==null&&q!==void 0&&q.update(ne,me,c||a)}he&&he($,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),m=null}let Be=new Eu;Be.setAnimationLoop(ge),this.setAnimationLoop=function($){he=$},this.dispose=function(){}}},u2=new ct,Ou=new Je;Ou.set(-1,0,0,0,1,0,0,0,1);function d2(i,e){function t(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function n(g,_){_.color.getRGB(g.fogColor.value,jl(i)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,y,A,b){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),d(g,_)):_.isMeshPhongMaterial?(r(g,_),h(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),u(g,_),_.isMeshPhysicalMaterial&&f(g,_,b)):_.isMeshMatcapMaterial?(r(g,_),m(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),S(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&o(g,_)):_.isPointsMaterial?l(g,_,y,A):_.isSpriteMaterial?c(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,t(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,t(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,t(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===Bt&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,t(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===Bt&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,t(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,t(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let y=e.get(_),A=y.envMap,b=y.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(u2.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ou),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,t(_.map,g.mapTransform))}function o(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function l(g,_,y,A){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*y,g.scale.value=A*.5,_.map&&(g.map.value=_.map,t(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,t(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function c(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,t(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,t(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function h(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function d(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function u(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function f(g,_,y){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Bt&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,_){_.matcap&&(g.matcap.value=_.matcap)}function S(g,_){let y=e.get(_).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function f2(i,e,t,n){let s={},r={};function a(y,A){let b=A.program;n.uniformBlockBinding(y,b,s[y.id])}function o(y,A){let b=s[y.id];b===void 0&&(m(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",g));let E=A.program;n.updateUBOMapping(y,E);let w=e.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let A=i.createBuffer(),b=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,b,E),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(y){let A=s[y.id],b=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let w=0,p=b.length;w<p;w++){let x=b[w];if(Array.isArray(x))for(let C=0,R=x.length;C<R;C++)h(x[C],w,C,E);else h(x,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,A,b,E){if(u(y,A,b,E)===!0){let w=y.__offset,p=y.value;if(Array.isArray(p)){let x=0;for(let C=0;C<p.length;C++){let R=p[C],U=S(R,!0);d(R,y.__data,x),x+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function d(y,A,b){typeof y=="number"||typeof y=="boolean"?A[b]=y:y.isMatrix3?(A[b]=y.elements[0],A[b+1]=y.elements[1],A[b+2]=y.elements[2],A[b+3]=0,A[b+4]=y.elements[3],A[b+5]=y.elements[4],A[b+6]=y.elements[5],A[b+7]=0,A[b+8]=y.elements[6],A[b+9]=y.elements[7],A[b+10]=y.elements[8],A[b+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-b),b):y.toArray(A,b)}function u(y,A,b,E){let w=y.value,p=A+"_"+b;if(Array.isArray(w)){E[p]===void 0&&(E[p]=[]);let x=E[p],C=!1;for(let R=0;R<w.length;R++)f(w[R],x,R)===!0&&(C=!0);return C}return f(w,E,p)}function f(y,A,b){if(A[b]===void 0)return typeof y=="number"||typeof y=="boolean"?A[b]=y:ArrayBuffer.isView(y)?A[b]=y.slice():A[b]=y.clone(),!0;{let E=A[b];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return A[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function m(y){let A=y.uniforms,b=0,E=16;for(let p=0,x=A.length;p<x;p++){let C=Array.isArray(A[p])?A[p]:[A[p]];for(let R=0,U=C.length;R<U;R++){let F=C[R],L=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(A[p])||Array.isArray(F.value),G=b;for(let H=0,Q=L.length;H<Q;H++){let V=L[H],Y=S(V,O),he=b%E,ge=he%Y.boundary,Be=he+ge;b+=ge,Be!==0&&E-Be<Y.storage&&(b+=E-Be),H===0&&(G=b),b+=Y.storage}let K=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new K((b-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}let w=b%E;return w>0&&(b+=E-w),y.__size=b,y.__cache={},this}function S(y,A){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(y){let A=y.target;A.removeEventListener("dispose",g),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function _(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:_}}var p2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),On=null;function m2(){return On===null&&(On=new Bs(p2,16,16,di,wn),On.name="DFG_LUT",On.minFilter=Ft,On.magFilter=Ft,On.wrapS=Cn,On.wrapT=Cn,On.generateMipmaps=!1,On.needsUpdate=!0),On}var No=class{constructor(e={}){let{canvas:t=Zh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=en}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let S=f,g=new Set([Ja,Za,Ya]),_=new Set([en,bn,ps,Ci,Wa,Xa]),y=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,w=null,p=[],x=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,F=null,L=null,O=null,G=null;this._outputColorSpace=rn;let K=0,H=0,Q=null,V=-1,Y=null,he=new ut,ge=new ut,Be=null,$=new Ze(0),me=0,X=t.width,ne=t.height,q=1,ce=null,Pe=null,ve=new ut(0,0,X,ne),ze=new ut(0,0,X,ne),Ge=!1,J=new ai,re=new _a,ue=!1,we=!1,fe=new ct,Ve=new P,Ne=new ut,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function et(){return Q===null?q:1}let D=n;function bt(M,N){return t.getContext(M,N)}let Qe,Ce,se,dt,Fe,He,T,v,z,ae,ie,_e,ye,ee,te,xe,Ie,I,j,oe,pe,be,Te;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),D===null){let N="webgl2";if(D=bt(N,M),D===null)throw bt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(M){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),We("WebGLRenderer: "+M.message),M}function Xe(){Qe=new A0(D),Qe.init(),pe=new l2(D,Qe),Ce=new m0(D,Qe,e,pe),se=new a2(D,Qe),Ce.reversedDepthBuffer&&u&&se.buffers.depth.setReversed(!0),L=D.createFramebuffer(),O=D.createFramebuffer(),G=D.createFramebuffer(),dt=new C0(D),Fe=new q1,He=new o2(D,Qe,se,Fe,Ce,pe,dt),T=new T0(R),v=new Rf(D),be=new f0(D,v),z=new E0(D,v,dt,be),ae=new P0(D,z,v,be,dt),I=new I0(D,Ce,He),te=new g0(Fe),ie=new X1(R,T,Qe,Ce,be,te),_e=new d2(R,Fe),ye=new Z1,ee=new e2(Qe),Ie=new d0(R,T,se,ae,m,l),xe=new r2(R,ae,Ce),Te=new f2(D,dt,Ce,se),j=new p0(D,Qe,dt),oe=new R0(D,Qe,dt),dt.programs=ie.programs,R.capabilities=Ce,R.extensions=Qe,R.properties=Fe,R.renderLists=ye,R.shadowMap=xe,R.state=se,R.info=dt}S!==en&&(C=new D0(S,t.width,t.height,o,s,r));let le=new xc(R,D);this.xr=le,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let M=Qe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Qe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(M){M===void 0||M===q||(q=M,this.setSize(X,ne,!1))},this.getSize=function(M){return M.set(X,ne)},this.setSize=function(M,N,Z=!0){if(le.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}X=M,ne=N,t.width=Math.floor(M*q),t.height=Math.floor(N*q),Z===!0&&(t.style.width=M+"px",t.style.height=N+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(X*q,ne*q).floor()},this.setDrawingBufferSize=function(M,N,Z){X=M,ne=N,q=Z,t.width=Math.floor(M*Z),t.height=Math.floor(N*Z),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,M,N)},this.setEffects=function(M){if(S===en){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let N=0;N<M.length;N++)if(M[N].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(he)},this.getViewport=function(M){return M.copy(ve)},this.setViewport=function(M,N,Z,k){M.isVector4?ve.set(M.x,M.y,M.z,M.w):ve.set(M,N,Z,k),se.viewport(he.copy(ve).multiplyScalar(et()).round())},this.getScissor=function(M){return M.copy(ze)},this.setScissor=function(M,N,Z,k){M.isVector4?ze.set(M.x,M.y,M.z,M.w):ze.set(M,N,Z,k),se.scissor(ge.copy(ze).multiplyScalar(et()).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(M){se.setScissorTest(Ge=M)},this.setOpaqueSort=function(M){ce=M},this.setTransparentSort=function(M){Pe=M},this.getClearColor=function(M){return M.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,Z=!0){let k=0;if(M){let W=!1;if(Q!==null){let Me=Q.texture.format;W=g.has(Me)}if(W){let Me=Q.texture.type,Le=_.has(Me),Se=Ie.getClearColor(),Re=Ie.getClearAlpha(),ke=Se.r,Ye=Se.g,lt=Se.b;Le?(y[0]=ke,y[1]=Ye,y[2]=lt,y[3]=Re,D.clearBufferuiv(D.COLOR,0,y)):(A[0]=ke,A[1]=Ye,A[2]=lt,A[3]=Re,D.clearBufferiv(D.COLOR,0,A))}else k|=D.COLOR_BUFFER_BIT}N&&(k|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(k|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&D.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),F=M},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),C!==null&&C.dispose(),Ie.dispose(),ye.dispose(),ee.dispose(),He.dispose(),Fe.dispose(),T.dispose(),ae.dispose(),z.dispose(),be.dispose(),Te.dispose(),ie.dispose(),le.dispose(),le.removeEventListener("sessionstart",wc),le.removeEventListener("sessionend",Tc),pi.stop()};function je(M){M.preventDefault(),$l("WebGLRenderer: Context Lost."),U=!0}function Oe(){$l("WebGLRenderer: Context Restored."),U=!1;let M=dt.autoReset,N=xe.enabled,Z=xe.autoUpdate,k=xe.needsUpdate,W=xe.type;Xe(),dt.autoReset=M,xe.enabled=N,xe.autoUpdate=Z,xe.needsUpdate=k,xe.type=W}function Ae(M){We("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function tt(M){let N=M.target;N.removeEventListener("dispose",tt),Et(N)}function Et(M){pn(M),Fe.remove(M)}function pn(M){let N=Fe.get(M).programs;N!==void 0&&(N.forEach(function(Z){ie.releaseProgram(Z)}),(M.isShaderMaterial||M.isNodeMaterial)&&ie.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,Z,k,W,Me){N===null&&(N=$e);let Le=W.isMesh&&W.matrixWorld.determinantAffine()<0,Se=sd(M,N,Z,k,W);se.setMaterial(k,Le);let Re=Z.index,ke=1;if(k.wireframe===!0){if(Re=z.getWireframeAttribute(Z),Re===void 0)return;ke=2}let Ye=Z.drawRange,lt=Z.attributes.position,Ue=Ye.start*ke,st=(Ye.start+Ye.count)*ke;Me!==null&&(Ue=Math.max(Ue,Me.start*ke),st=Math.min(st,(Me.start+Me.count)*ke)),Re!==null?(Ue=Math.max(Ue,0),st=Math.min(st,Re.count)):lt!=null&&(Ue=Math.max(Ue,0),st=Math.min(st,lt.count));let At=st-Ue;if(At<0||At===1/0)return;be.setup(W,k,Se,Z,Re);let vt,xt=j;if(Re!==null&&(vt=v.get(Re),xt=oe,xt.setIndex(vt)),W.isMesh)k.wireframe===!0?(se.setLineWidth(k.wireframeLinewidth*et()),xt.setMode(D.LINES)):xt.setMode(D.TRIANGLES);else if(W.isLine){let kt=k.linewidth;kt===void 0&&(kt=1),se.setLineWidth(kt*et()),W.isLineSegments?xt.setMode(D.LINES):W.isLineLoop?xt.setMode(D.LINE_LOOP):xt.setMode(D.LINE_STRIP)}else W.isPoints?xt.setMode(D.POINTS):W.isSprite&&xt.setMode(D.TRIANGLES);if(W.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))xt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let kt=W._multiDrawStarts,De=W._multiDrawCounts,Zt=W._multiDrawCount,ft=Re?v.get(Re).bytesPerElement:1,mi=Fe.get(k).currentProgram.getUniforms();for(let Gt=0;Gt<Zt;Gt++)mi.setValue(D,"_gl_DrawID",Gt),xt.render(kt[Gt]/ft,De[Gt])}else if(W.isInstancedMesh)xt.renderInstances(Ue,At,W.count);else if(Z.isInstancedBufferGeometry){let kt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,De=Math.min(Z.instanceCount,kt);xt.renderInstances(Ue,At,De)}else xt.render(Ue,At)};function bc(M,N,Z,k){F!==null&&M.isNodeMaterial&&F.setObject(k,M),ue===!0&&te.setState(M,Z,!1),M.transparent===!0&&M.side===zt&&M.forceSinglePass===!1?(M.side=Bt,M.needsUpdate=!0,Ss(M,N,k),M.side=hi,M.needsUpdate=!0,Ss(M,N,k),M.side=zt):Ss(M,N,k)}this.compile=function(M,N,Z=null){Z===null&&(Z=M),F!==null&&F.renderStart(M,N,Z),w=ee.get(Z),w.init(N),x.push(w),Z.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),M!==Z&&M.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),we=this.localClippingEnabled,ue=te.init(this.clippingPlanes,we),ue===!0&&te.setGlobalState(this.clippingPlanes,N),F!==null&&xe.render(w.state.shadowsArray,Z,N);let k=new Set;return M.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Me=W.material;if(Me)if(Array.isArray(Me))for(let Le=0;Le<Me.length;Le++){let Se=Me[Le];bc(Se,Z,N,W),k.add(Se)}else bc(Me,Z,N,W),k.add(Me)}),w=x.pop(),F!==null&&F.renderEnd(),k},this.compileAsync=function(M,N,Z=null){let k=this.compile(M,N,Z);return new Promise(W=>{function Me(){if(k.forEach(function(Le){let Re=Fe.get(Le).currentProgram;(Re===void 0||Re.isReady())&&k.delete(Le)}),k.size===0){W(M);return}setTimeout(Me,10)}Qe.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let ko=null;function nd(M){ko&&ko(M)}function wc(){pi.stop()}function Tc(){pi.start()}let pi=new Eu;pi.setAnimationLoop(nd),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(M){ko=M,le.setAnimationLoop(M),M===null?pi.stop():pi.start()},le.addEventListener("sessionstart",wc),le.addEventListener("sessionend",Tc),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;F!==null&&F.renderStart(M,N);let Z=le.enabled===!0&&le.isPresenting===!0,k=C!==null&&(Q===null||Z)&&C.begin(R,Q);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(N),N=le.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,N,Q),w=ee.get(M,x.length),w.init(N),w.state.textureUnits=He.getTextureUnits(),x.push(w),fe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?re.setFromArrayCamera(N):J.setFromProjectionMatrix(fe,fn,N.reversedDepth),we=this.localClippingEnabled,ue=te.init(this.clippingPlanes,we),E=ye.get(M,p.length),E.init(),p.push(E),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Le=R.xr.getDepthSensingMesh();Le!==null&&Go(Le,N,-1/0,R.sortObjects)}Go(M,N,0,R.sortObjects),E.finish(),F!==null&&F.updateLights(w.state.lightsArray),R.sortObjects===!0&&E.sort(ce,Pe),Ke=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Ke&&Ie.addToRenderList(E,M),this.info.autoReset===!0&&this.info.reset(),ue===!0&&te.beginShadows();let W=w.state.shadowsArray;if(xe.render(W,M,N),ue===!0&&te.endShadows(),(k&&C.hasRenderPass())===!1){let Le=E.opaque,Se=E.transmissive;if(w.setupLights(),N.isArrayCamera){let Re=N.cameras;if(Se.length>0)for(let ke=0,Ye=Re.length;ke<Ye;ke++){let lt=Re[ke];Ec(Le,Se,M,lt)}Ke&&Ie.render(M);for(let ke=0,Ye=Re.length;ke<Ye;ke++){let lt=Re[ke];Ac(E,M,lt,lt.viewport)}}else Se.length>0&&Ec(Le,Se,M,N),Ke&&Ie.render(M),Ac(E,M,N)}Q!==null&&H===0&&(He.updateMultisampleRenderTarget(Q),He.updateRenderTargetMipmap(Q)),k&&C.end(R),M.isScene===!0&&M.onAfterRender(R,M,N),be.resetDefaultState(),V=-1,Y=null,x.pop(),x.length>0?(w=x[x.length-1],He.setTextureUnits(w.state.textureUnits),ue===!0&&te.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,p.pop(),p.length>0?E=p[p.length-1]:E=null,F!==null&&F.renderEnd()};function Go(M,N,Z,k){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)Z=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)w.pushLight(M),M.castShadow&&w.pushShadow(M);else if(M.isSprite){let Le=N.isArrayCamera?re:J;if(!M.frustumCulled||M.intersectsFrustum(Le)){k&&Ne.setFromMatrixPosition(M.matrixWorld).applyMatrix4(fe);let Se=ae.update(M),Re=M.material;Re.visible&&E.push(M,Se,Re,Z,Ne.z,null,N)}}else if(M.isMesh||M.isLine||M.isPoints){let Le=N.isArrayCamera?re:J;if(!M.frustumCulled||M.intersectsFrustum(Le)){let Se=ae.update(M),Re=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ne.copy(M.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Ne.copy(Se.boundingSphere.center)),Ne.applyMatrix4(M.matrixWorld).applyMatrix4(fe)),Array.isArray(Re)){let ke=Se.groups;for(let Ye=0,lt=ke.length;Ye<lt;Ye++){let Ue=ke[Ye],st=Re[Ue.materialIndex];st&&st.visible&&E.push(M,Se,st,Z,Ne.z,Ue,N)}}else Re.visible&&E.push(M,Se,Re,Z,Ne.z,null,N)}}}let Me=M.children;for(let Le=0,Se=Me.length;Le<Se;Le++)Go(Me[Le],N,Z,k)}function Ac(M,N,Z,k){let{opaque:W,transmissive:Me,transparent:Le}=M;w.setupLightsView(Z),ue===!0&&te.setGlobalState(R.clippingPlanes,Z),k&&se.viewport(he.copy(k)),W.length>0&&Sr(W,N,Z),Me.length>0&&Sr(Me,N,Z),Le.length>0&&Sr(Le,N,Z),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function Ec(M,N,Z,k){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[k.id]===void 0){let Ue=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[k.id]=new an(1,1,{generateMipmaps:!0,type:Ue?wn:en,minFilter:Ri,samples:Math.max(4,Ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let Me=w.state.transmissionRenderTarget[k.id],Le=k.viewport||he;Me.setSize(Le.z*R.transmissionResolutionScale,Le.w*R.transmissionResolutionScale);let Se=R.getRenderTarget(),Re=R.getActiveCubeFace(),ke=R.getActiveMipmapLevel();R.setRenderTarget(Me),R.getClearColor($),me=R.getClearAlpha(),me<1&&R.setClearColor(16777215,.5),R.clear(),Ke&&Ie.render(Z);let Ye=R.toneMapping;R.toneMapping=Un;let lt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),w.setupLightsView(k),ue===!0&&te.setGlobalState(R.clippingPlanes,k),Sr(M,Z,k),He.updateMultisampleRenderTarget(Me),He.updateRenderTargetMipmap(Me),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let st=0,At=N.length;st<At;st++){let vt=N[st],{object:xt,geometry:kt,material:De,group:Zt}=vt;if(De.side===zt&&xt.layers.test(k.layers)){let ft=De.side;De.side=Bt,De.needsUpdate=!0,Rc(xt,Z,k,kt,De,Zt),De.side=ft,De.needsUpdate=!0,Ue=!0}}Ue===!0&&(He.updateMultisampleRenderTarget(Me),He.updateRenderTargetMipmap(Me))}R.setRenderTarget(Se,Re,ke),R.setClearColor($,me),lt!==void 0&&(k.viewport=lt),R.toneMapping=Ye}function Sr(M,N,Z){let k=N.isScene===!0?N.overrideMaterial:null;for(let W=0,Me=M.length;W<Me;W++){let Le=M[W],{object:Se,geometry:Re,group:ke}=Le,Ye=Le.material;Ye.allowOverride===!0&&k!==null&&(Ye=k),Se.layers.test(Z.layers)&&Rc(Se,N,Z,Re,Ye,ke)}}function Rc(M,N,Z,k,W,Me){F!==null&&W.isNodeMaterial&&F.setObject(M,W),M.onBeforeRender(R,N,Z,k,W,Me),M.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),W.onBeforeRender(R,N,Z,k,M,Me),W.transparent===!0&&W.side===zt&&W.forceSinglePass===!1?(W.side=Bt,W.needsUpdate=!0,R.renderBufferDirect(Z,N,k,W,M,Me),W.side=hi,W.needsUpdate=!0,R.renderBufferDirect(Z,N,k,W,M,Me),W.side=zt):R.renderBufferDirect(Z,N,k,W,M,Me),M.onAfterRender(R,N,Z,k,W,Me)}function Cc(M){let N=0;for(let Z of M)Z.texture!==null&&N++;return N}function Ss(M,N,Z){N.isScene!==!0&&(N=$e);let k=Fe.get(M),W=w.state.lights,Me=w.state.shadowsArray,Le=W.state.version,Se=ie.getParameters(M,W.state,Me,N,Z,w.state.lightProbeGridArray),Re=ie.getProgramCacheKey(Se),ke=k.programs;k.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,k.fog=N.fog;let Ye=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;k.envMap=T.get(M.envMap||k.environment,Ye),k.envMapRotation=k.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,ke===void 0&&(M.addEventListener("dispose",tt),ke=new Map,k.programs=ke,k.programVariants=new Map);let lt=ke.get(Re);if(lt!==void 0){if(k.currentProgram===lt&&k.lightsStateVersion===Le)return Pc(M,Se),lt}else Se.uniforms=ie.getUniforms(M),F!==null&&M.isNodeMaterial&&F.build(M,Z,Se),M.onBeforeCompile(Se,R),lt=ie.acquireProgram(Se,Re),ke.set(Re,lt),k.uniforms=Se.uniforms;let Ue=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ue.clippingPlanes=te.uniform),Pc(M,Se),k.needsLights=ad(M),k.lightsStateVersion=Le,k.needsLights&&(Ue.ambientLightColor.value=W.state.ambient,Ue.sunLights.value=W.state.sun,Ue.sunLightShadows.value=W.state.sunShadow,Ue.directionalLights.value=W.state.directional,Ue.directionalLightShadows.value=W.state.directionalShadow,Ue.spotLights.value=W.state.spot,Ue.spotLightShadows.value=W.state.spotShadow,Ue.rectAreaLights.value=W.state.rectArea,Ue.ltc_1.value=W.state.rectAreaLTC1,Ue.ltc_2.value=W.state.rectAreaLTC2,Ue.pointLights.value=W.state.point,Ue.pointLightShadows.value=W.state.pointShadow,Ue.hemisphereLights.value=W.state.hemi,Ue.sunShadowMatrix.value=W.state.sunShadowMatrix,Ue.sunShadowCascade.value=W.state.sunShadowCascade,Ue.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ue.spotLightMatrix.value=W.state.spotLightMatrix,Ue.spotLightMap.value=W.state.spotLightMap,Ue.pointShadowMatrix.value=W.state.pointShadowMatrix),k.numLightProbeGrids=Cc(w.state.lightProbeGridArray),k.currentProgram=lt,k.uniformsList=null,lt}function id(M,N,Z,k,W){let Me=Fe.get(M),Le=Me.currentProgram.id+","+k+","+W,Se=Me.programVariants.get(Le);return Se===void 0?(Se=Ss(M,N,Z),Me.programVariants.set(Le,Se)):(Me.currentProgram=Se,Me.uniformsList=null,Me.outputColorSpace=k,Me.toneMapping=W),Se}function Ic(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=gs.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function Pc(M,N){let Z=Fe.get(M);Z.outputColorSpace=N.outputColorSpace,Z.batching=N.batching,Z.batchingColor=N.batchingColor,Z.instancing=N.instancing,Z.instancingColor=N.instancingColor,Z.instancingMorph=N.instancingMorph,Z.skinning=N.skinning,Z.morphTargets=N.morphTargets,Z.morphNormals=N.morphNormals,Z.morphColors=N.morphColors,Z.morphTargetsCount=N.morphTargetsCount,Z.numClippingPlanes=N.numClippingPlanes,Z.numIntersection=N.numClipIntersection,Z.vertexAlphas=N.vertexAlphas,Z.vertexTangents=N.vertexTangents,Z.toneMapping=N.toneMapping}function sd(M,N,Z,k,W){N.isScene!==!0&&(N=$e),He.resetTextureUnits();let Me=N.fog,Le=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?N.environment:null,Se=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:rt.workingColorSpace,Re=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,ke=T.get(k.envMap||Le,Re),Ye=k.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,lt=!!Z.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ue=!!Z.morphAttributes.position,st=!!Z.morphAttributes.normal,At=!!Z.morphAttributes.color,vt=Un;k.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(vt=R.toneMapping);let xt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,kt=xt!==void 0?xt.length:0,De=Fe.get(k),Zt=w.state.lights;if(ue===!0&&(we===!0||M!==Y)){let yt=M===Y&&k.id===V;te.setState(k,M,yt)}let ft=!1,mi=!1;k.version===De.__version?De.needsLights&&De.lightsStateVersion!==Zt.state.version||W.isBatchedMesh&&De.batching===!1||!W.isBatchedMesh&&De.batching===!0||W.isBatchedMesh&&De.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&De.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&De.instancing===!1||!W.isInstancedMesh&&De.instancing===!0||W.isSkinnedMesh&&De.skinning===!1||!W.isSkinnedMesh&&De.skinning===!0||W.isInstancedMesh&&De.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&De.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&De.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&De.instancingMorph===!1&&W.morphTexture!==null||De.envMap!==ke||k.fog===!0&&De.fog!==Me||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==te.numPlanes||De.numIntersection!==te.numIntersection)||De.vertexAlphas!==Ye||De.vertexTangents!==lt||De.morphTargets!==Ue||De.morphNormals!==st||De.morphColors!==At||De.morphTargetsCount!==kt||De.numLightProbeGrids!==Cc(w.state.lightProbeGridArray)?ft=!0:(De.outputColorSpace!==Se||De.toneMapping!==vt)&&(mi=!0):(ft=!0,De.__version=k.version);let Gt=De.currentProgram;(ft===!0||mi===!0)&&(Gt=mi===!0?id(k,N,W,Se,vt):Ss(k,N,W),F&&k.isNodeMaterial&&F.onUpdateProgram(k,Gt,De));let br=!1,Qn=!1,gi=!1,ht=Gt.getUniforms(),Lt=De.uniforms;if(se.useProgram(Gt.program)&&(br=!0,Qn=!0,gi=!0),k.id!==V&&(V=k.id,Qn=!0),br||Y!==M){se.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ht.setValue(D,"projectionMatrix",M.projectionMatrix),ht.setValue(D,"viewMatrix",M.matrixWorldInverse);let Ct=ht.map.cameraPosition;Ct!==void 0&&Ct.setValue(D,Ve.setFromMatrixPosition(M.matrixWorld)),Ce.logarithmicDepthBuffer&&ht.setValue(D,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&ht.setValue(D,"isOrthographic",M.isOrthographicCamera===!0),Y!==M&&(Y=M,Qn=!0,gi=!0)}if(De.needsLights&&(Zt.state.sunShadowMap.length>0&&ht.setValue(D,"sunShadowMap",Zt.state.sunShadowMap,He),Zt.state.directionalShadowMap.length>0&&ht.setValue(D,"directionalShadowMap",Zt.state.directionalShadowMap,He),Zt.state.spotShadowMap.length>0&&ht.setValue(D,"spotShadowMap",Zt.state.spotShadowMap,He),Zt.state.pointShadowMap.length>0&&ht.setValue(D,"pointShadowMap",Zt.state.pointShadowMap,He)),W.isSkinnedMesh){ht.setOptional(D,W,"bindMatrix"),ht.setOptional(D,W,"bindMatrixInverse");let yt=W.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),ht.setValue(D,"boneTexture",yt.boneTexture,He))}W.isBatchedMesh&&(ht.setOptional(D,W,"batchingTexture"),ht.setValue(D,"batchingTexture",W._matricesTexture,He),ht.setOptional(D,W,"batchingIdTexture"),ht.setValue(D,"batchingIdTexture",W._indirectTexture,He),ht.setOptional(D,W,"batchingColorTexture"),W._colorsTexture!==null&&ht.setValue(D,"batchingColorTexture",W._colorsTexture,He));let mn=Z.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&I.update(W,Z,Gt),(Qn||De.receiveShadow!==W.receiveShadow)&&(De.receiveShadow=W.receiveShadow,ht.setValue(D,"receiveShadow",W.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&N.environment!==null&&(Lt.envMapIntensity.value=N.environmentIntensity),Lt.dfgLUT!==void 0&&(Lt.dfgLUT.value=m2()),Qn){if(ht.setValue(D,"toneMappingExposure",R.toneMappingExposure),De.needsLights&&rd(Lt,gi),Me&&k.fog===!0&&_e.refreshFogUniforms(Lt,Me),_e.refreshMaterialUniforms(Lt,k,q,ne,w.state.transmissionRenderTarget[M.id]),De.needsLights&&De.numLightProbeGrids>0){let yt=b,Ct=0;for(let An of w.state.lightProbeGridArray)An.texture!==null&&(yt.textures[Ct]=An.texture,yt.min[Ct]=An.boundingBox.min,yt.max[Ct]=An.boundingBox.max,yt.resolution[Ct]=An.resolution,yt.intensity[Ct]=An.intensity,Ct++);for(let An in yt)yt[An].length=Ct;Lt.probesSH.value=yt.textures,Lt.probesMin.value=yt.min,Lt.probesMax.value=yt.max,Lt.probesResolution.value=yt.resolution,Lt.probesIntensity.value=yt.intensity}gs.upload(D,Ic(De),Lt,He)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(gs.upload(D,Ic(De),Lt,He),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&ht.setValue(D,"center",W.center),ht.setValue(D,"modelViewMatrix",W.modelViewMatrix),ht.setValue(D,"normalMatrix",W.normalMatrix),ht.setValue(D,"modelMatrix",W.matrixWorld),k.uniformsGroups!==void 0){let yt=k.uniformsGroups;for(let Ct=0,An=yt.length;Ct<An;Ct++){let Dc=yt[Ct];Te.update(Dc,Gt),Te.bind(Dc,Gt)}}return Gt}function rd(M,N){M.ambientLightColor.needsUpdate=N,M.sunLights.needsUpdate=N,M.sunLightShadows.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function ad(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(M,N,Z){let k=Fe.get(M);k.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Fe.get(M.texture).__webglTexture=N,Fe.get(M.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:Z,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){let Z=Fe.get(M);Z.__webglFramebuffer=N,Z.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,Z=0){Q=M,K=N,H=Z;let k=null,W=!1,Me=!1;if(M){let Se=Fe.get(M);if(Se.__useDefaultFramebuffer!==void 0){se.bindFramebuffer(D.FRAMEBUFFER,Se.__webglFramebuffer),he.copy(M.viewport),ge.copy(M.scissor),Be=M.scissorTest,se.viewport(he),se.scissor(ge),se.setScissorTest(Be),V=-1;return}else if(Se.__webglFramebuffer===void 0)He.setupRenderTarget(M);else if(Se.__hasExternalTextures)He.rebindTextures(M,Fe.get(M.texture).__webglTexture,Fe.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ye=M.depthTexture;if(Se.__boundDepthTexture!==Ye){if(Ye!==null&&Fe.has(Ye)&&(M.width!==Ye.image.width||M.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(M)}}let Re=M.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(Me=!0);let ke=Fe.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(ke[N])?k=ke[N][Z]:k=ke[N],W=!0):M.samples>0&&He.useMultisampledRTT(M)===!1?k=Fe.get(M).__webglMultisampledFramebuffer:Array.isArray(ke)?k=ke[Z]:k=ke,he.copy(M.viewport),ge.copy(M.scissor),Be=M.scissorTest}else he.copy(ve).multiplyScalar(q).round(),ge.copy(ze).multiplyScalar(q).round(),Be=Ge;if(Z!==0&&(k=L),se.bindFramebuffer(D.FRAMEBUFFER,k)&&se.drawBuffers(M,k),se.viewport(he),se.scissor(ge),se.setScissorTest(Be),W){let Se=Fe.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,Se.__webglTexture,Z)}else if(Me){let Se=N;for(let Re=0;Re<M.textures.length;Re++){let ke=Fe.get(M.textures[Re]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Re,ke.__webglTexture,Z,Se)}}else if(M!==null&&Z!==0){let Se=Fe.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Se.__webglTexture,Z)}V=-1};function Lc(M){let N=Fe.get(M);return(N.__readFormat!==M.format||N.__readType!==M.type)&&(N.__readFormat=M.format,N.__readType=M.type,N.__formatReadable=Ce.textureFormatReadable(M.format),N.__typeReadable=Ce.textureTypeReadable(M.type)),N}this.readRenderTargetPixels=function(M,N,Z,k,W,Me,Le,Se=0){if(!(M&&M.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Fe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Le!==void 0&&(Re=Re[Le]),Array.isArray(Re)&&(Re=Re[0]),Re){let ke=se.getBoundFramebuffer(D.READ_FRAMEBUFFER);se.bindFramebuffer(D.READ_FRAMEBUFFER,Re);try{let Ye=M.textures[Se],lt=Ye.format,Ue=Ye.type;M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Se);let st=Lc(Ye);if(st.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(st.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-k&&Z>=0&&Z<=M.height-W&&D.readPixels(N,Z,k,W,pe.convert(lt),pe.convert(Ue),Me)}finally{se.bindFramebuffer(D.READ_FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(M,N,Z,k,W,Me,Le,Se=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Fe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Le!==void 0&&(Re=Re[Le]),Array.isArray(Re)&&(Re=Re[0]),Re)if(N>=0&&N<=M.width-k&&Z>=0&&Z<=M.height-W){let ke=se.getBoundFramebuffer(D.READ_FRAMEBUFFER);se.bindFramebuffer(D.READ_FRAMEBUFFER,Re);let Ye=M.textures[Se],lt=Ye.format,Ue=Ye.type;M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Se);let st=Lc(Ye);if(st.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(st.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let At=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,At),D.bufferData(D.PIXEL_PACK_BUFFER,Me.byteLength,D.STREAM_READ),D.readPixels(N,Z,k,W,pe.convert(lt),pe.convert(Ue),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),se.bindFramebuffer(D.READ_FRAMEBUFFER,ke);let vt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await $h(D,vt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,At),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Me),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(At),D.deleteSync(vt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,Z=0){let k=Math.pow(2,-Z),W=Math.floor(M.image.width*k),Me=Math.floor(M.image.height*k),Le=N!==null?N.x:0,Se=N!==null?N.y:0;He.setTexture2D(M,0),se.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,Le,Se,W,Me),se.unbindTexture()},this.copyTextureToTexture=function(M,N,Z=null,k=null,W=0,Me=0){let Le,Se,Re,ke,Ye,lt,Ue,st,At,vt=M.isCompressedTexture?M.mipmaps[Me]:M.image;if(Z!==null)Le=Z.max.x-Z.min.x,Se=Z.max.y-Z.min.y,Re=Z.isBox3?Z.max.z-Z.min.z:1,ke=Z.min.x,Ye=Z.min.y,lt=Z.isBox3?Z.min.z:0;else{let ht=Math.pow(2,-W);Le=Math.floor(M.width*ht),Se=Math.floor(M.height*ht),M.isDataArrayTexture?Re=vt.depth:M.isData3DTexture?Re=Math.floor(vt.depth*ht):Re=1,ke=0,Ye=0,lt=0}k!==null?(Ue=k.x,st=k.y,At=k.z):(Ue=0,st=0,At=0);let xt=pe.convert(N.format),kt=pe.convert(N.type),De;N.isData3DTexture?(He.setTexture3D(N,0),De=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(He.setTexture2DArray(N,0),De=D.TEXTURE_2D_ARRAY):(He.setTexture2D(N,0),De=D.TEXTURE_2D),se.activeTexture(D.TEXTURE0),se.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),se.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),se.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);let Zt=se.getParameter(D.UNPACK_ROW_LENGTH),ft=se.getParameter(D.UNPACK_IMAGE_HEIGHT),mi=se.getParameter(D.UNPACK_SKIP_PIXELS),Gt=se.getParameter(D.UNPACK_SKIP_ROWS),br=se.getParameter(D.UNPACK_SKIP_IMAGES);se.pixelStorei(D.UNPACK_ROW_LENGTH,vt.width),se.pixelStorei(D.UNPACK_IMAGE_HEIGHT,vt.height),se.pixelStorei(D.UNPACK_SKIP_PIXELS,ke),se.pixelStorei(D.UNPACK_SKIP_ROWS,Ye),se.pixelStorei(D.UNPACK_SKIP_IMAGES,lt);let Qn=M.isDataArrayTexture||M.isData3DTexture,gi=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){let ht=Fe.get(M),Lt=Fe.get(N),mn=Fe.get(ht.__renderTarget),yt=Fe.get(Lt.__renderTarget);se.bindFramebuffer(D.READ_FRAMEBUFFER,mn.__webglFramebuffer),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Ct=0;Ct<Re;Ct++)Qn&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Fe.get(M).__webglTexture,W,lt+Ct),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Fe.get(N).__webglTexture,Me,At+Ct)),D.blitFramebuffer(ke,Ye,ke+Le,Ye+Se,Ue,st,Ue+Le,st+Se,D.DEPTH_BUFFER_BIT,D.NEAREST);se.bindFramebuffer(D.READ_FRAMEBUFFER,null),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(W!==0||M.isRenderTargetTexture||Fe.has(M)){let ht=Fe.get(M),Lt=Fe.get(N);se.bindFramebuffer(D.READ_FRAMEBUFFER,O),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,G);for(let mn=0;mn<Re;mn++)Qn?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ht.__webglTexture,W,lt+mn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ht.__webglTexture,W),gi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Lt.__webglTexture,Me,At+mn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Lt.__webglTexture,Me),W!==0?D.blitFramebuffer(ke,Ye,ke+Le,Ye+Se,Ue,st,Ue+Le,st+Se,D.COLOR_BUFFER_BIT,D.NEAREST):gi?D.copyTexSubImage3D(De,Me,Ue,st,At+mn,ke,Ye,Le,Se):D.copyTexSubImage2D(De,Me,Ue,st,ke,Ye,Le,Se);se.bindFramebuffer(D.READ_FRAMEBUFFER,null),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else gi?M.isDataTexture||M.isData3DTexture?D.texSubImage3D(De,Me,Ue,st,At,Le,Se,Re,xt,kt,vt.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(De,Me,Ue,st,At,vt.width,vt.height,Re,xt,vt.data):D.texSubImage3D(De,Me,Ue,st,At,Le,Se,Re,xt,kt,vt):M.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Me,Ue,st,Le,Se,xt,kt,vt.data):M.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Me,Ue,st,vt.width,vt.height,xt,vt.data):D.texSubImage2D(D.TEXTURE_2D,Me,Ue,st,Le,Se,xt,kt,vt);se.pixelStorei(D.UNPACK_ROW_LENGTH,Zt),se.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ft),se.pixelStorei(D.UNPACK_SKIP_PIXELS,mi),se.pixelStorei(D.UNPACK_SKIP_ROWS,Gt),se.pixelStorei(D.UNPACK_SKIP_IMAGES,br),Me===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&D.generateMipmap(De),se.unbindTexture()},this.initRenderTarget=function(M){Fe.get(M).__webglFramebuffer===void 0&&He.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?He.setTextureCube(M,0):M.isData3DTexture?He.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?He.setTexture2DArray(M,0):He.setTexture2D(M,0),se.unbindTexture()},this.resetState=function(){K=0,H=0,Q=null,se.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};rt.enabled=!1;var hn=i=>new Ze(i),Ut={uTime:{value:0},uPx:{value:1},uSeed:{value:0},uTop:{value:hn("#000")},uMid:{value:hn("#000")},uHor:{value:hn("#000")},uSun:{value:hn("#fff")},uSunDir:{value:new P(1,.2,0)},uSunR:{value:.1},uRays:{value:0},uGlow:{value:1},uLight:{value:hn("#fff")},uShade:{value:hn("#888")},uFog:{value:.004},uNight:{value:0},uCloud:{value:0},uDeep:{value:hn("#000")},uSea:{value:hn("#000")},uCrest:{value:hn("#fff")},uShal:{value:hn("#fff")}},Pi=`
uniform float uTime,uPx,uSeed,uSunR,uRays,uGlow,uFog,uNight,uCloud;
uniform vec3 uTop,uMid,uHor,uSun,uSunDir,uLight,uShade;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float grain(){return h21(floor(gl_FragCoord.xy/uPx)+uSeed)-.5;}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.55+vn(p*2.03+7.1)*.3+vn(p*4.1+3.3)*.15;}
vec3 air(vec3 d,float g){
  float e=max(d.y,0.);
  vec3 col=mix(uHor,uMid,smoothstep(0.,.2,e+g*.05));
  col=mix(col,uTop,smoothstep(.1,.62,e+g*.1));
  float a=acos(clamp(dot(d,uSunDir),-1.,1.));
  float q=a*7.+g*.8; float ring=floor(q)/7.;
  col=mix(col,uSun,exp(-mix(a,ring,.65)*4.2)*.62*uGlow);
  return col;
}
vec3 fogged(vec3 col,vec3 wp,float g){
  vec3 v=wp-cameraPosition; float dist=length(v); v/=dist;
  float f=1.-exp(-pow(dist*uFog,1.6));
  vec3 fd=normalize(vec3(v.x,max(v.y,0.)*.6+.015,v.z));
  return mix(col,air(fd,g),clamp(f+g*.07*step(.02,f),0.,1.));
}`;function qt(i={}){let{land:e,city:t,own:n={},...s}=i,r=new Qs({vertexColors:!0,...s}),a={uDim:{value:0},uPop:{value:0},...n};return e&&Object.assign(a,{uCoast:{value:e.tex},uBox:{value:new ut(...e.box)},uSand:{value:hn(e.sand)},uSnow:{value:e.snow??0},uVar:{value:hn(e.vary)}}),r.userData.u=a,r.defines={...e&&{LANDY:1},...t&&{CITYL:1}},r.customProgramCacheKey=()=>(e?"l":"")+(t?"c":"")+"p",r.onBeforeCompile=o=>{Object.assign(o.uniforms,Ut,a),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWorld;varying vec3 vWN;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vec4 wP=vec4(transformed,1.);vec3 wN=objectNormal;
        #ifdef USE_INSTANCING
        wP=instanceMatrix*wP;wN=mat3(instanceMatrix)*wN;
        #endif
        vWorld=(modelMatrix*wP).xyz;vWN=mat3(modelMatrix)*wN;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vWorld;varying vec3 vWN;uniform float uDim,uPop;
        #ifdef LANDY
        uniform sampler2D uCoast;uniform vec4 uBox;uniform vec3 uSand,uVar;uniform float uSnow;
        #endif
        ${Pi}`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 albedo=diffuseColor.rgb;diffuseColor.rgb=vec3(1.);`).replace("#include <opaque_fragment>",`
        float g=grain();vec3 N=normalize(vWN);
        #ifdef LANDY
        if(N.y>.5){
          float n=fbm(vWorld.xz*.045);
          albedo=mix(albedo,uVar,smoothstep(.38,.7,n+g*.22)*.85);
          vec2 cu=(vWorld.xz-uBox.xy)/(uBox.zw-uBox.xy);
          float cd=texture2D(uCoast,vec2(cu.x,1.-cu.y)).r-.5;
          albedo=mix(uSand,albedo,smoothstep(.01,uSnow<0.?.05:.075,cd+g*.03));
          albedo=mix(albedo,vec3(.95,.97,.96),smoothstep(-34.,-82.,vWorld.z+n*26.-13.+g*16.)*max(uSnow,0.));
        }
        #endif
        float lit=smoothstep(.02,.62,reflectedLight.directDiffuse.r+g*.26);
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
void main() {`)},r}function Li(i,e=.35){return new Nt({uniforms:{...Ut,uC:{value:hn(i)},uDay:{value:e}},vertexShader:`varying vec3 vWorld;void main(){vec4 p=vec4(position,1.);
      #ifdef USE_INSTANCING
      p=instanceMatrix*p;
      #endif
      p=modelMatrix*p;vWorld=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`varying vec3 vWorld;uniform vec3 uC;uniform float uDay;${Pi}
      void main(){float g=grain();vec3 col=mix(uC*uDay,uC,uNight);gl_FragColor=vec4(mix(fogged(col,vWorld,g),col,uNight*.75),1.);}`})}var gr={uShip:{value:new ut(0,0,-1,0)},uWake:{value:1}};function Bu(i,e){let t=e?70:110,n=e?96:150,s=[0,0,0],r=[];for(let c=1;c<=t;c++){let h=.35*c+Math.pow(c/t,4.2)*1100;for(let d=0;d<n;d++){let u=d/n*Math.PI*2;s.push(Math.cos(u)*h,0,Math.sin(u)*h)}}for(let c=0;c<n;c++)r.push(0,1+(c+1)%n,1+c);for(let c=0;c<t-1;c++)for(let h=0;h<n;h++){let d=1+c*n+h,u=1+c*n+(h+1)%n;r.push(d,u,d+n,u,u+n,d+n)}let a=new St;a.setAttribute("position",new it(s,3)),a.setIndex(r);let o=new Nt({uniforms:{...Ut,...gr,uNA:{value:i.na.tex},uNL:{value:i.nl.tex},uBA:{value:new ut(...i.na.box)},uBL:{value:new ut(...i.nl.box)}},vertexShader:`uniform float uTime;varying vec3 vWorld;varying float vH;
      void main(){vec4 w=modelMatrix*vec4(position,1.);
        float k=exp(-length(position.xz)*.012);
        float h=sin(w.x*.55+uTime*.9+sin(w.z*.21)*1.6)*.13+sin(w.x*.23-w.z*.31+uTime*.6)*.12+sin(w.z*.83+w.x*.4+uTime*1.3)*.05;
        w.y+=h*k-.02;vH=h*k;vWorld=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 vWorld;varying float vH;
      uniform vec3 uDeep,uSea,uCrest,uShal;uniform sampler2D uNA,uNL;uniform vec4 uBA,uBL,uShip;uniform float uWake;
      ${Pi}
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
        float d=min(coast(uNA,uBA,p)*14.,coast(uNL,uBL,p)*8.5);
        float sh=smoothstep(7.,0.,d+g*2.);
        col=mix(col,uShal,sh*.75);
        float wob=vn(p*.35)*1.8;float ring=fract(d*.42+uTime*.07+wob*.35);
        col=mix(col,uCrest,smoothstep(.12,.0,abs(ring-.5)-.02+d*.018)*step(d,5.5)*.75);
        col=mix(col,uCrest,smoothstep(.55,.35,d+vn(p*1.5+uTime*.3)*.35));
        /* kielzog */
        vec2 r=p-uShip.xy;float fx=dot(r,uShip.zw),fz=dot(r,vec2(-uShip.w,uShip.z)),al=abs(fz);
        if(uWake>.01&&al<40.&&fx<9.){
          float back=-fx-6.5,n2=fbm(p*vec2(1.3,1.3)+uTime*.12);
          float trail=smoothstep(1.7+back*.045,.4,al)*step(0.,back)*exp(-back*.035);
          float arm=smoothstep(.55+(7.-fx)*.03,0.,abs(al-(.35+(7.5-fx)*.3)))*step(fx,7.6)*exp(-(7.5-fx)*.055);
          float side=smoothstep(.65,.0,abs(al-1.75))*step(-7.,fx)*step(fx,5.);
          float fo=max(max(trail,arm),side*.8)*uWake;
          col=mix(col,uCrest,smoothstep(.0,.08,fo-n2*.85+.05+g*.12)*.92*step(.02,fo));
        }
        col=mix(col,col*vec3(.55,.62,.8),uNight*.35);
        gl_FragColor=vec4(fogged(col,vWorld,g),1.);}`}),l=new _t(a,o);return l.frustumCulled=!1,l}function zu(){let i=new Nt({uniforms:Ut,side:Bt,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 vD;${Pi}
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
        gl_FragColor=vec4(col,1.);}`}),e=new _t(new Jn(1,48,32),i);return e.frustumCulled=!1,e.renderOrder=-10,e}function Gu(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new St;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=ku(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let S=0;S<a[h].length;++S)f.push(a[h][S][u]);let m=ku(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function ku(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Qt:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new $t(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<t;m++){let S=h.getComponent(u,m);o.setComponent(u+d,m,S)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var g2=new Float64Array(1),L_=new Int32Array(g2.buffer);function ys(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var gt=class{constructor(){this.parts=[],this.m=new ct,this.stack=[]}at(e,t,n,s=0,r=1,a){return this.stack.push(this.m.clone()),this.m.multiply(new ct().compose(new P(e,t,n),new Ot().setFromAxisAngle(new P(0,1,0),s),new P(r,r,r))),a(this),this.m=this.stack.pop(),this}add(e,t,n=0,s=0,r=0,a=0,o=0,l=0){let c=e.index?e.toNonIndexed():e.clone();for(let f of Object.keys(c.attributes))f!=="position"&&f!=="normal"&&c.deleteAttribute(f);c.applyMatrix4(this.m.clone().multiply(new ct().compose(new P(n,s,r),new Ot().setFromEuler(new Mn(a,o,l)),new P(1,1,1))));let h=new Ze(t),d=c.attributes.position.count,u=new Float32Array(d*3);for(let f=0;f<d;f++)u[f*3]=h.r,u[f*3+1]=h.g,u[f*3+2]=h.b;return c.setAttribute("color",new $t(u,3)),this.parts.push(c),this}box(e,t,n,s,r=0,a=0,o=0,l=0){return this.add(new on(e,t,n),s,r,a+t/2,o,0,l)}cyl(e,t,n,s,r=0,a=0,o=0,l=14){return this.add(new Yn(t,e,n,l),s,r,a+n/2,o)}facet(e,t,...n){let s=e.index?e.toNonIndexed():e.clone();return s.computeVertexNormals(),this.add(s,t,...n)}cone(e,t,n,s=0,r=0,a=0,o=6,l=0){return this.facet(new Zn(e,t,o),n,s,r+t/2,a,0,l)}beam(e,t,n,s,r,a,o,l){let c=new P(e,t,n),h=new P(s,r,a),d=h.clone().sub(c),u=new on(o,d.length(),o);return u.applyQuaternion(new Ot().setFromUnitVectors(new P(0,1,0),d.normalize())),c.add(h).multiplyScalar(.5),this.add(u,l,c.x,c.y,c.z)}gable(e,t,n,s,r=0,a=0,o=0,l=0){let c=new jt([new de(-n/2,0),new de(n/2,0),new de(0,t)]),h=new Sn(c,{depth:e,bevelEnabled:!1});return h.translate(0,0,-e/2),h.rotateY(Math.PI/2),this.add(h,s,r,a,o,0,l)}geo(){let e=Gu(this.parts);return this.parts.forEach(t=>t.dispose()),this.parts=[],e}mesh(e,t=!0){let n=new _t(this.geo(),e);return n.castShadow=t,n.receiveShadow=!0,n}},B={ink:"#14263d",red:"#e8432a",sun:"#f6b93b",cream:"#fff1d6",white:"#fbfaf4",teal:"#1f8a8c",deep:"#0f4c5c",pink:"#f58a7a",grass:"#7fb069",pine:"#1d5b4f",brick:"#b5402a",steel:"#8fa3ab",glass:"#bfe3df"};var Oo=14,_2=3.1,Vu=(i,e,t)=>i+(e-i)*t;function zn(i,e,t,n=new P){let s=Math.max(0,(i-.6)/.4),r=Math.max(0,(.14-i)/.14),a=1-Math.pow(s,3.2),o=1-Math.pow(s,1.55),l=_2/2*Vu(o,a,Math.pow(e,1.7))*(1-r*r*(.18+.5*(1-e)));l*=Vu(.72,1,Math.min(1,e*3.2));let c=-Oo/2+i*Oo+Math.pow(s,1.5)*1.5*Math.pow(e,1.3)-r*.2*e,h=-.9+e*3.05+Math.pow(s,2.2)*.75*e+r*.15*e;return n.set(c,h,l*t)}function _r(i,e,t=56,n=6,s=0,r=1,a=0,o=!1){let l=[],c=[],h=[],d=new P;for(let f of[1,-1]){let m=l.length/3;for(let S=0;S<=n;S++)for(let g=0;g<=t;g++){let _=s+(r-s)*g/t;zn(_,i+(e-i)*S/n,f,d),l.push(d.x+a*.5,d.y,d.z+a*f),h.push(f>0?g/t:1-g/t,S/n)}for(let S=0;S<n;S++)for(let g=0;g<t;g++){let _=m+S*(t+1)+g,y=_+t+1;f>0?c.push(_,_+1,y,_+1,y+1,y):c.push(_,y,_+1,_+1,y,y+1)}}let u=new St;return u.setAttribute("position",new it(l,3)),o&&u.setAttribute("uv",new it(h,2)),u.setIndex(c),u.computeVertexNormals(),u}function vc(i,e,t,n=0,s=1){let r=[],a=new P,o=new P,l=new P,c=new P,h=8;for(let u=0;u<h;u++){let f=n+(s-n)*u/h,m=n+(s-n)*(u+1)/h;zn(i,f,-1,a),zn(i,f,1,o),zn(i,m,-1,l),zn(i,m,1,c);for(let S of[a,o,c,a,c,l])r.push(S.x,S.y,S.z)}let d=new St;d.setAttribute("position",new it(r,3)),d.computeVertexNormals(),t.add(d,e)}function x2(i,e,t=.16){let n=[],s=new P,r=new P,a=new P,o=new P,l=40;for(let h=0;h<l;h++){zn(h/l,1,-1,s),zn(h/l,1,1,r),zn((h+1)/l,1,-1,a),zn((h+1)/l,1,1,o);for(let d of[s,r,o,s,o,a])n.push(d.x,d.y-t,d.z*.97)}let c=new St;c.setAttribute("position",new it(n,3)),c.computeVertexNormals(),i.add(c,e)}function v2(i){let e=document.createElement("canvas");e.width=1024,e.height=160;let t=e.getContext("2d");t.fillStyle="#fff1d6",t.textAlign="center",t.textBaseline="middle",t.font="800 132px Anybody, sans-serif","fontStretch"in t&&(t.fontStretch="expanded"),t.fillText(i,512,88,1e3);let n=new ks(e);return n.anisotropy=8,n}function Hu(){let i=new Dt,e=new gt;e.add(_r(0,.33),B.red).add(_r(.33,.345,56,1),B.cream).add(_r(.345,.93),B.ink).add(_r(.93,1,56,1),B.cream),vc(0,B.red,e,0,.33),vc(0,B.ink,e,.33,.93),vc(0,B.cream,e,.93,1),x2(e,"#a8472f");let t=-Oo/2+2.5,n=2;e.box(1.5,4.3,2.5,B.white,t,n,0);for(let p=0;p<4;p++)e.box(1.54,.16,2.3,"#35566b",t,n+.65+p*.72,0);e.box(1.1,.75,3.5,B.white,t+.3,n+4.3,0).box(1.16,.3,3.3,B.ink,t+.32,n+4.52,0).box(1.4,.1,3.6,B.red,t+.25,n+5.05,0),e.box(.08,1.1,.08,B.ink,t,n+5.1,0).box(.1,.1,1,B.cream,t,n+5.75,0).cyl(.22,.22,.3,B.white,t-.3,n+5.1,.8),e.box(1,3.6,1.3,B.red,t-1.45,n,0).box(1.04,.5,1.34,B.cream,t-1.45,n+2.5,0).box(1.04,.3,1.34,B.ink,t-1.45,n+3.4,0);let s=Oo/2-.9;e.cyl(.09,.05,2.6,B.cream,s,2.4,0,8).box(.06,.06,.9,B.cream,s,4.2,0).box(.5,.28,.3,B.sun,s-.5,2.4,.42).box(.5,.28,.3,B.sun,s-.5,2.4,-.42),e.box(.12,.95,2.75,B.cream,s-1.35,2.15,0);for(let p of[1,-1])e.box(.12,.42,.1,B.steel,s+.72,1.62,p*.62,p*.6).box(.12,.1,.4,B.steel,s+.74,1.6,p*.64,p*.6);let r=qt({side:zt});i.add(e.mesh(r));let a=new _t(_r(.62,.84,30,3,.655,.9,.02,!0),qt({vertexColors:!1,map:v2("BUUREN.AI"),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2}));i.add(a);let o=.485,l=.5,c=1.12,h=new gt;h.box(c,l*.96,o*.95,"#fff");for(let p of[1,-1]){h.box(.03,l*.8,.03,"#ddd",p*c/2,.05,.09).box(.03,l*.8,.03,"#ddd",p*c/2,.05,-.09).box(.02,l*.96,.015,"#ccc",p*c/2,0,0);for(let x=0;x<8;x++)h.box(.05,l*.78,.03,"#eee",-c/2+.14+x*.12,.06,p*o*.475)}let d=[B.red,B.red,B.sun,B.teal,B.teal,B.cream,B.pink,"#2b6f9e",B.deep,B.sun],u=ys(11),f=[],m=[4,6,6,5,6,5,4];for(let p=0;p<7;p++)for(let x=0;x<6;x++){let C=m[p]-(u()<.3?1:0)-(p==6&&(x==0||x==5)?9:0)-(p==5&&(x==0||x==5)?1:0);for(let R=0;R<C;R++)f.push([t+1.55+p*1.2,1.98+R*l,(x-2.5)*o])}let S=new ri(h.geo(),qt(),f.length),g=new ct;f.forEach((p,x)=>{S.setMatrixAt(x,g.makeTranslation(...p)),S.setColorAt(x,new Ze(d[Math.floor(u()*d.length)]))}),S.castShadow=S.receiveShadow=!0,i.add(S);let _=new gt;for(let p=0;p<4;p++)for(let x=-4;x<=4;x++)u()<.8&&_.box(.03,.13,.15,"#fff",t+.775,n+.68+p*.72,x*.25);for(let p=-6;p<=6;p++)_.box(.03,.2,.16,"#fff",t+.9,n+4.57,p*.24);_.box(.12,.12,.12,"#fff",s,5,0).box(.12,.12,.12,"#fff",t,n+6.2,0),i.add(new _t(_.geo(),Li("#ffd27a",.55)));let y=[],A=[],b=26;for(let p of[1,-1]){let x=y.length/3,C=new P;for(let R=0;R<=b;R++){let U=R/b;zn(1-U*.42,.3,p,C);let F=Math.sin(Math.min(1,U*5)*Math.PI*.5)*.62*Math.exp(-U*3.2),L=.08+U*1.5;y.push(C.x+.12,-.1,C.z,C.x,F,C.z+p*L*.55,C.x-.15,-.12,C.z+p*(L+.35))}for(let R=0;R<b;R++)for(let U=0;U<2;U++){let F=x+R*3+U;A.push(F,F+3,F+1,F+1,F+3,F+4)}}let E=new St;E.setAttribute("position",new it(y,3)),E.setIndex(A),E.computeVertexNormals();let w=new _t(new gt().add(E,"#f3fbf6").geo(),qt({side:zt}));return w.receiveShadow=!0,i.add(w),i.userData.bow=w,i}function Wu(){let i=new gt,e=new jt([[-1.1,-.42],[.55,-.42],[1.35,0],[.55,.42],[-1.1,.42]].map(s=>new de(...s))),t=new Sn(e,{depth:.5,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:1});t.rotateX(-Math.PI/2),i.add(t,B.sun,0,0,0).box(2.1,.08,.9,B.ink,-.1,.02,0).box(1,.5,.66,B.white,-.1,.55,0).box(.7,.34,.6,B.white,0,1.05,0).box(.74,.18,.62,B.ink,0,1.13,0).box(.85,.07,.72,B.red,0,1.39,0).cyl(.03,.02,.8,B.ink,-.25,1.4,0,6).box(.02,.26,.42,B.red,-.25,1.9,.22);let n=new Dt;return n.add(i.mesh(qt())),n.add(new _t(new gt().box(.1,.1,.1,"#fff",-.25,2.2,0).geo(),Li("#fff3c4",.9))),n}var Di={land:{can:[[[[-391.46,-58.5],[-390.84,-58.12],[-390.74,-57.37],[-391.08,-56.88],[-392.04,-56.73],[-391.25,-56.36],[-390.54,-57.64],[-389.38,-57.62],[-390.86,-55.73],[-391.61,-54.57],[-392.8,-54.78],[-393.08,-55.45],[-392.35,-55.3],[-392.94,-56.3],[-392.89,-57.54],[-392.21,-58.99]]],[[[-385.37,-39.89],[-384.43,-38.96],[-383.39,-38.28],[-381.93,-37.12],[-381.52,-34.31],[-381.57,-33.41],[-381.28,-32.84],[-380.05,-31.48],[-379.84,-30.77],[-379.78,-28.48],[-379.42,-28.88],[-379.44,-27.79],[-380.36,-27.55],[-381.06,-28.04],[-382.6,-29.53],[-383.38,-30.57],[-382.35,-31.41],[-383.6,-31.73],[-383.92,-31.58],[-384.56,-32.51],[-383.98,-32.72],[-385,-34.28],[-385.75,-34.46],[-385.47,-35.14],[-384.92,-35.24],[-385.36,-36.4],[-385.76,-36.86],[-386.35,-36.79],[-386.26,-37.94],[-387.68,-38.45],[-387.28,-39.75],[-386.62,-39.64],[-386.38,-39.21],[-386.06,-39.9],[-387.54,-40.1],[-387.8,-41.33],[-386.65,-41.4]]],[[[-383.09,-62.87],[-382.88,-63.78],[-383.5,-64.1],[-383.79,-65.22],[-384.37,-65.76],[-385.03,-66.93],[-385.54,-67.11],[-385.28,-67.92],[-385.64,-68.37],[-385.21,-68.95],[-385.72,-69.42],[-385.3,-69.77],[-385.47,-72.92],[-385.64,-75.09],[-385.47,-75.34],[-385.75,-76.8],[-386.31,-77.94],[-386.24,-78.76],[-386.82,-79.95],[-386.49,-81.11],[-386.89,-82.27],[-387.96,-82.21],[-388.77,-82.35],[-388.92,-81.86],[-389.3,-81.96],[-390.07,-80.95],[-390.51,-81.16],[-392.11,-80.86],[-391.78,-82.17],[-392.62,-85.15],[-392.51,-85.65],[-393.02,-86.77],[-392.33,-87.59],[-393.41,-88.11],[-394.22,-87.88],[-394.83,-88.76],[-395.12,-88.55],[-395.79,-89.31],[-378.28,-120.13],[-377.51,-119.51],[-376.87,-119.22],[-375.9,-118.27],[-375.52,-117.28],[-374.97,-116.33],[-374.01,-115.07],[-373.32,-114.43],[-372.45,-113.96],[-371.61,-112.8],[-371.47,-113.26],[-372.03,-113.89],[-371.9,-114.15],[-371.46,-113.96],[-371.78,-114.52],[-371.14,-114.99],[-370.55,-114.69],[-370.08,-115.09],[-369.06,-114.62],[-368.68,-115.23],[-368.16,-114.32],[-368.98,-113.72],[-368.09,-113.74],[-367.2,-113.58],[-366.4,-114.05],[-365.83,-113.77],[-365.84,-114.08],[-365.32,-113.76],[-363.95,-113.96],[-363.51,-113.72],[-363,-114.04],[-362.23,-114.06],[-361.48,-113.54],[-361.02,-113.72],[-360.85,-113.33],[-361.16,-113.06],[-363.63,-112.73],[-365.09,-113.07],[-366.14,-112.61],[-366.75,-112.7],[-368.34,-111.99],[-367.43,-111.28],[-367.06,-112.15],[-365.55,-112.27],[-365.15,-112.64],[-363.99,-112.12],[-364.23,-111.39],[-363.39,-112.05],[-362.68,-112.41],[-361.27,-112.46],[-360.51,-112.35],[-360.53,-111.72],[-359.32,-112.16],[-358.96,-112.56],[-357.88,-112.69],[-358.27,-112.97],[-358.41,-113.48],[-357.94,-113.87],[-357.66,-113.55],[-357.08,-112.3],[-356.92,-110.36],[-356.4,-109.18],[-355.51,-108.41],[-355.08,-108.55],[-355.13,-109.3],[-354.64,-109.88],[-354.47,-109.77],[-353.79,-110.16],[-354.09,-110.4],[-353.28,-110.56],[-353.16,-110.37],[-353.5,-109.24],[-353.15,-108.83],[-354.01,-108.15],[-353.87,-107.88],[-352.71,-107.52],[-351.91,-107.85],[-351.32,-108.64],[-349.84,-108.16],[-349.05,-107.76],[-348.28,-107.1],[-347.49,-105.97],[-346.87,-105.5],[-345.4,-104.75],[-344.38,-103.67],[-343.23,-102.96],[-341.31,-102.09],[-341.51,-102.58],[-340.5,-102.37],[-339.06,-101.19],[-338.28,-99.73],[-338.6,-99.32],[-339.69,-99.6],[-340.41,-99.26],[-340.57,-98.88],[-341.11,-98.58],[-340.69,-98.17],[-339.33,-97.51],[-338.38,-97.17],[-336.32,-96.64],[-334.83,-96.59],[-334.31,-96.7],[-333.83,-96.52],[-332.2,-96.94],[-331.59,-95.86],[-330.69,-95.61],[-330.41,-94.55],[-329.94,-95.03],[-329.05,-93.29],[-329.65,-92.98],[-330.09,-93.21],[-328.41,-90.43],[-328.97,-91.7],[-328.89,-92.52],[-328.66,-92.63],[-327.93,-92.06],[-328.46,-94.02],[-328.39,-94.48],[-328.8,-95.36],[-328.35,-95.92],[-328.33,-96.4],[-327.57,-96.36],[-325.94,-96.61],[-325.84,-97.03],[-324.7,-97.6],[-324.89,-98.03],[-325.82,-97.74],[-326.16,-97.21],[-326.71,-97.36],[-327.09,-97.17],[-327.85,-97.39],[-328.14,-96.86],[-329.04,-96.93],[-329.7,-97.58],[-328.84,-98.57],[-327.35,-98.6],[-325.12,-99.08],[-324.38,-98.64],[-324.2,-98.22],[-324.15,-97.28],[-323.82,-96.77],[-322.97,-96.29],[-322.76,-95.65],[-322.29,-95.48],[-321.04,-95.63],[-319.85,-94.39],[-319.06,-94.01],[-317.97,-93.75],[-316.05,-94.1],[-314.9,-93.91],[-313.66,-93.47],[-312.59,-93.78],[-313.04,-94.32],[-312.89,-94.69],[-311.79,-93.31],[-311,-92.92],[-310.47,-93.29],[-310.53,-93.76],[-311.4,-94.25],[-312.05,-94.02],[-312.57,-94.64],[-312.45,-94.88],[-312.85,-95.74],[-312.14,-95.52],[-311.41,-95.73],[-311.6,-96.23],[-310.51,-95.91],[-310.06,-95.18],[-309.13,-95.33],[-309.67,-94.46],[-308.37,-95.08],[-308.89,-93.04],[-309.16,-92.44],[-308.85,-91.61],[-308.07,-91.68],[-308.19,-91.2],[-307.76,-91.28],[-307.59,-90.55],[-308.21,-90.4],[-308.64,-90.61],[-309.23,-90.53],[-308.45,-89.58],[-308.56,-90.37],[-307.97,-90.21],[-307.49,-90.43],[-307.29,-91.45],[-307.6,-92.74],[-307.9,-93.21],[-307.53,-94.22],[-306.96,-94.43],[-306.52,-94.26],[-305.47,-95.15],[-304.9,-95.77],[-304.09,-96.28],[-304.41,-96.33],[-304.46,-97.24],[-304.79,-97.63],[-305.11,-96.88],[-305.8,-96.75],[-305.93,-97.35],[-305.11,-98.12],[-305.39,-98.19],[-305.38,-98.76],[-304.33,-99.1],[-304.55,-98.43],[-304.02,-98.95],[-304.37,-99.45],[-305.4,-99.25],[-305.97,-99.94],[-306.29,-99.71],[-308.26,-100.66],[-308.93,-101.7],[-308.98,-102.4],[-308.44,-103.1],[-307.88,-103.1],[-307.91,-103.61],[-308.36,-103.43],[-308.91,-104.03],[-308.61,-105.58],[-307.94,-106],[-307.28,-105.73],[-307.01,-106.23],[-307.67,-106.37],[-307.67,-106.61],[-306.64,-107.58],[-305.64,-107.79],[-305.27,-107.08],[-304.49,-107.07],[-304.42,-106.65],[-303.64,-106.05],[-303.16,-105.38],[-303.07,-104.74],[-303.23,-104.01],[-302.29,-103.32],[-301.64,-102.08],[-301.38,-102.27],[-300.96,-101.72],[-301.66,-101.59],[-302.19,-101.91],[-302.5,-101.46],[-301.63,-101.23],[-303.12,-99.96],[-302.47,-100.01],[-301.52,-99.47],[-300.66,-99.89],[-300.5,-99.52],[-299.29,-99.4],[-299.73,-98.64],[-300.41,-98.62],[-299.59,-98],[-299.12,-97.15],[-299.28,-95.77],[-298.64,-94.99],[-298.11,-95.95],[-297.8,-97.71],[-297.29,-98.47],[-296.81,-98.62],[-295.07,-97.08],[-294.62,-95.65],[-294.68,-95.15],[-295.51,-95.19],[-295.41,-93.98],[-295.18,-93.32],[-293.49,-91.27],[-292.3,-92.55],[-292.08,-93.69],[-291.43,-94.63],[-291.14,-95.98],[-291.19,-96.64],[-290.86,-97.17],[-289.79,-97.26],[-290.2,-97.47],[-289.85,-98.32],[-290.76,-98.81],[-290.89,-99.91],[-291.05,-100.25],[-290.96,-100.95],[-290.3,-100.85],[-289.71,-101.05],[-289.05,-101.05],[-288.07,-100.66],[-286.37,-100.79],[-285.95,-100.66],[-286.52,-100.09],[-285.76,-99.86],[-285.45,-99.33],[-285.13,-99.46],[-284.21,-99.28],[-284.05,-99.02],[-284.99,-98.08],[-284.02,-98.07],[-283.78,-97.41],[-284.76,-96.58],[-285.27,-96.71],[-285.82,-96.43],[-285.16,-95.42],[-284.82,-95.55],[-284.9,-94.88],[-284.64,-94.44],[-283.58,-93.58],[-283.28,-93.12],[-283.42,-91.75],[-284.12,-91.29],[-284.6,-90.4],[-285.3,-89.67],[-285.83,-89.49],[-286.38,-88.85],[-286.77,-88.72],[-287.56,-89.81],[-288.08,-89.98],[-288.72,-90.8],[-289.28,-90.97],[-289.27,-90.64],[-288.01,-89.65],[-287.27,-88.38],[-287.39,-88.08],[-288.09,-88.32],[-288.38,-87.87],[-289.7,-88.49],[-290.47,-89.17],[-291.26,-88.95],[-292.26,-88.93],[-292.44,-88.49],[-292.13,-88.15],[-291.07,-87.72],[-291.11,-87.09],[-293.2,-84.46],[-294.41,-84.38],[-295.71,-85.32],[-297.67,-86.49],[-297.84,-86.24],[-299.91,-86.56],[-300.65,-86.49],[-299.96,-86.05],[-299.86,-86.38],[-298.18,-85.98],[-297.72,-85.73],[-296.72,-84.67],[-296.22,-84.31],[-294.82,-84.1],[-293.36,-84.09],[-292.69,-83.89],[-292.67,-83.38],[-293.08,-82.45],[-294.11,-80.77],[-294.47,-79.92],[-295.77,-79.13],[-296.51,-79.55],[-296.3,-79.07],[-297.25,-79.24],[-297.63,-79.81],[-298.11,-79.6],[-297.69,-78.94],[-298.27,-79.02],[-297.97,-78.34],[-298.38,-77.71],[-298.92,-77.79],[-299.44,-77.46],[-300.81,-78],[-302.3,-78.25],[-304.32,-79.2],[-304.8,-79.66],[-304.57,-78.56],[-304.03,-78.46],[-304.23,-78.88],[-302.03,-77.94],[-302.53,-77.4],[-302.21,-77.37],[-301.37,-77.89],[-300.41,-77.16],[-299.31,-76.56],[-299.19,-75.63],[-299.52,-74.98],[-300.62,-74.41],[-301.73,-74.64],[-302.35,-74.47],[-302.13,-73.94],[-301.59,-73.78],[-302.72,-73.4],[-303.14,-72.74],[-302.68,-71.9],[-303.88,-72.7],[-303.41,-72.1],[-303.63,-71.61],[-304.73,-71.03],[-304.22,-70.33],[-305.01,-69.69],[-305.77,-68.51],[-305.93,-67.4],[-306.97,-64.98],[-307.31,-63.12],[-307.39,-60.34],[-307.58,-59.61],[-307.28,-58.85],[-306.42,-58.06],[-306.56,-56.35],[-306.26,-57.7],[-305.93,-58.24],[-304.32,-58.19],[-303.16,-54.16],[-302.71,-52.89],[-302.61,-52.08],[-303.23,-50.67],[-302.47,-50.84],[-299.77,-51.95],[-298.65,-51.9],[-296.91,-50.92],[-295.08,-50.43],[-293.14,-48.91],[-291.94,-47.25],[-288.04,-45.81],[-286.6,-44.62],[-286.85,-43.46],[-286.23,-44.37],[-285.44,-44.33],[-283.69,-44.7],[-281.32,-44.27],[-280.66,-44.28],[-280.01,-43.72],[-279.73,-42.96],[-279.98,-41.01],[-279.85,-40.28],[-279.12,-38.83],[-279.14,-37.94],[-278.91,-36.5],[-279.02,-35.2],[-278.4,-34.63],[-277.15,-32.87],[-277.65,-32.18],[-277.04,-32.33],[-275.55,-31.36],[-274.7,-30.55],[-274.01,-29.05],[-274.04,-28.7],[-273.13,-28.71],[-272.12,-28.13],[-272.18,-29.1],[-271.85,-30.11],[-271.51,-30.4],[-270.71,-29.81],[-270.23,-28.74],[-269.99,-30.05],[-270.72,-30.96],[-270.5,-31.97],[-269.88,-33.3],[-270.18,-34.28],[-270.64,-34.8],[-270.77,-35.76],[-271.29,-36.49],[-272.17,-39.23],[-271.86,-39.8],[-272.07,-40.46],[-272.68,-40.79],[-273.97,-43.15],[-272.38,-44.14],[-271.15,-45.11],[-270.34,-45.94],[-269.02,-47.95],[-268.19,-49.95],[-268.14,-51.02],[-268.45,-53.21],[-269.05,-55.16],[-269.8,-56.62],[-270.52,-57.59],[-271.79,-58.53],[-272.54,-58.86],[-273.74,-59.86],[-273.69,-60.77],[-272.61,-62.9],[-272.87,-63.25],[-272.72,-64.1],[-272.24,-64.2],[-272,-64.7],[-272.12,-65.69],[-273.08,-67.11],[-272.84,-67.7],[-273.43,-67.92],[-273.18,-68.72],[-274.31,-68.53],[-273.65,-70.19],[-273.81,-71.1],[-273.44,-71.63],[-274.4,-72.32],[-274.97,-73.62],[-274.98,-74.61],[-273.79,-75.65],[-272.83,-75.61],[-270.68,-75.13],[-270.37,-74.92],[-269.77,-75.28],[-269.14,-75.2],[-268.29,-74.75],[-268.38,-75.12],[-266.91,-76.44],[-266.65,-76.43],[-264.98,-75.44],[-264.45,-75.25],[-264.55,-74.38],[-264.1,-74.8],[-263.5,-74.56],[-262.93,-73.79],[-262.69,-74.15],[-262.2,-73.96],[-262.46,-73.19],[-261.39,-72.27],[-259.96,-72.17],[-259.11,-72.42],[-258.58,-71.77],[-257.87,-72.08],[-257.5,-72.56],[-257.24,-71.82],[-257.53,-71.23],[-257.53,-70.2],[-257.07,-69.4],[-257.02,-68.81],[-257.53,-68.45],[-258.79,-68.02],[-257.15,-68.23],[-256.45,-67.28],[-256.34,-65.92],[-255.77,-66.03],[-255.56,-65.04],[-255.59,-64.11],[-256.1,-64.29],[-256.74,-63.38],[-255.93,-63.28],[-255.08,-64.3],[-253.95,-64.67],[-253.25,-64.33],[-252.5,-62.9],[-252.65,-61.5],[-253.52,-60.82],[-252.64,-61.22],[-252.43,-61.61],[-252.33,-63.26],[-251.73,-62.8],[-251.54,-63.17],[-250.96,-61.57],[-250.97,-62.51],[-250.09,-63.68],[-249.38,-64.36],[-249.32,-65.15],[-249.03,-65.5],[-248.03,-64.83],[-248.55,-65.74],[-248,-67.14],[-248.09,-68.92],[-248.38,-69.92],[-248.05,-70.49],[-247.97,-71.96],[-247.63,-72.41],[-246.89,-71.94],[-247.38,-71.12],[-246.5,-71.6],[-246.2,-71.31],[-246.01,-70.39],[-245.78,-70.8],[-244.82,-69.78],[-245.12,-69.24],[-244.54,-68.87],[-244.19,-69.21],[-243.86,-68.38],[-244.61,-67.78],[-243.61,-68.31],[-242.67,-67.74],[-242.07,-67.05],[-242.83,-65.87],[-242.26,-65.86],[-241.32,-66.53],[-241.36,-65.24],[-241.57,-64.72],[-240.66,-65.27],[-240.06,-64.68],[-239.11,-64.51],[-238.93,-63.49],[-239.72,-62.58],[-238.96,-62.79],[-238.39,-62.66],[-238.47,-62.06],[-237.68,-62.03],[-236.85,-61.56],[-236.5,-60.24],[-237.94,-59.84],[-238.97,-59.95],[-237.05,-59.38],[-237.52,-58.91],[-236.19,-58.94],[-236.62,-58.23],[-235.87,-58.41],[-235.51,-57.79],[-235.76,-57.48],[-234.64,-57.27],[-234.42,-57.76],[-233.73,-57.37],[-233.17,-57.44],[-233.12,-56.86],[-232.44,-56.35],[-232.75,-54.37],[-232.14,-55.37],[-231.29,-55.99],[-230.99,-55.59],[-230.43,-55.7],[-230.69,-54.33],[-230.09,-55.93],[-229.47,-55.93],[-228.57,-54.87],[-227.67,-54.91],[-226.9,-55.66],[-226.68,-55.28],[-225.27,-54.9],[-225.62,-53.94],[-226.52,-53.44],[-226.95,-52.74],[-227.11,-51.87],[-227.71,-51.59],[-228.66,-50.35],[-229.37,-50.1],[-229.73,-48.91],[-230.36,-48.95],[-229.48,-48.51],[-229.68,-47.45],[-228.92,-48.78],[-228.02,-49.73],[-227.06,-51.58],[-226.01,-52.46],[-226.54,-52.38],[-226.43,-52.93],[-224.68,-53.29],[-223.64,-52.27],[-223.52,-51.91],[-224.05,-51.15],[-223.46,-50.63],[-222.81,-52.1],[-222.05,-52.52],[-221.6,-52.06],[-221.02,-52.12],[-219.77,-50.92],[-219.63,-50.01],[-218.88,-48.68],[-219.86,-47.84],[-218.75,-48.11],[-218.38,-47.6],[-218.89,-47.43],[-218,-47.2],[-217.84,-46.79],[-218.23,-45.68],[-219.62,-42.98],[-220.38,-42.78],[-221.35,-42.18],[-221.76,-41.55],[-222.68,-41.14],[-223.56,-38.43],[-224.17,-36.91],[-224.91,-35.58],[-227.64,-34.4],[-228.52,-33.67],[-229.15,-34.04],[-231.09,-33.72],[-232.24,-33.09],[-233.48,-32.99],[-234.46,-32.53],[-235.3,-32.45],[-236.1,-32.07],[-237.09,-31.98],[-238.98,-30.91],[-239.86,-30.71],[-240.68,-29.53],[-241,-26.59],[-242.55,-25.77],[-243.67,-24.39],[-244.21,-23.47],[-244.86,-21.36],[-245.41,-20.4],[-247.32,-20.68],[-248.98,-20.7],[-248.45,-20.43],[-247.6,-20.56],[-245.85,-20.18],[-245.55,-19.92],[-245.62,-18.73],[-246.57,-16.71],[-246.95,-15.37],[-248.05,-13.61],[-249.51,-12.81],[-251.21,-10.7],[-251.92,-10.21],[-252.8,-7.97],[-253.4,-7.74],[-254.07,-6.69],[-253.79,-6.06],[-254.68,-5.28],[-255.45,-4.25],[-256.61,-3.58],[-258.11,-1.21],[-258.76,-.61],[-259.43,.58],[-260.09,2.56],[-265.26,3.35],[-266.39,4.2],[-265.9,5.7],[-265.37,6.48],[-265.64,6.98],[-268.75,9.28],[-271.55,10.29],[-274.57,12.93],[-275.28,13],[-276.3,12.41],[-276.67,11.83],[-276.61,10.43],[-275.28,8.89],[-275.09,6.94],[-274.56,4.73],[-276.46,-2.76],[-279.4,-4.51],[-279.15,-5.3],[-279.58,-5.79],[-280.52,-5.57],[-281.25,-7.51],[-282.19,-7.04],[-282.81,-7.76],[-283.15,-8.87],[-287.34,-11.34],[-292.48,-14.37],[-293.06,-14.18],[-294.71,-13.08],[-296.54,-13.01],[-296.81,-13.45],[-298.47,-13.37],[-298.72,-13.77],[-300.44,-13.15],[-302.11,-14.34],[-302.72,-14.08],[-302.94,-14.76],[-304.19,-15.53],[-305.15,-15.57],[-305.98,-15.18],[-306.85,-15.77],[-308.27,-16.17],[-308.7,-17.29],[-308.79,-18.59],[-309.52,-18.89],[-309.59,-17.28],[-377.52,-29.56],[-377.73,-30],[-378.19,-29.73],[-378.2,-31],[-377.48,-31.07],[-378.2,-31.38],[-377.52,-32.67],[-378.17,-31.89],[-378.72,-31.8],[-379.43,-32.49],[-379.58,-33.3],[-378.9,-33.05],[-379.11,-34.1],[-379.95,-33.93],[-380.37,-34.24],[-380.76,-35.34],[-380.81,-37.17],[-380.04,-37.89],[-379.81,-38.65],[-380.68,-37.55],[-382.79,-38.21],[-383.8,-38.88],[-383.64,-39.08],[-382.34,-38.94],[-383.45,-39.27],[-383.69,-39.63],[-383.19,-40.95],[-383.66,-40.49],[-384.7,-40.67],[-385.37,-41.49],[-385.72,-42.37],[-385.12,-43.4],[-383.99,-43.98],[-382.59,-43.67],[-384.03,-44.24],[-385.07,-43.6],[-385.22,-44.55],[-384.29,-46.55],[-383.25,-46.9],[-382.58,-46.81],[-382.42,-47.39],[-381.57,-48.03],[-383.42,-46.97],[-384.13,-46.93],[-385.59,-45.23],[-385.57,-46.92],[-384.62,-47.26],[-384.29,-48.1],[-385.06,-47.65],[-383.84,-49.64],[-384.53,-49.54],[-384.37,-50.92],[-384.49,-51.43],[-385.21,-52.29],[-384.84,-53.39],[-384.19,-53.4],[-384.52,-52.89],[-383.97,-52.03],[-383.84,-53.61],[-383.26,-53.73],[-383.52,-54.11],[-384.19,-54.03],[-385.04,-53.47],[-385.6,-52.57],[-386.43,-52.26],[-386.68,-53.74],[-387.29,-54.8],[-386.35,-55.55],[-386,-56.12],[-384.97,-56.12],[-386.01,-56.34],[-386.34,-57.58],[-384,-59.97],[-382.84,-60.83],[-383.16,-61.41],[-383.64,-60.52],[-384.5,-59.7],[-383.88,-60.8],[-383.55,-62.19]]],[[[-324.73,-122.06],[-324.11,-121.96],[-324.03,-121.61],[-324.46,-121.3],[-323.57,-121.45],[-323.11,-121.25],[-322.96,-120.7],[-322.59,-121.01],[-322.77,-121.38],[-322.07,-121.64],[-321.39,-121.39],[-321,-121.11],[-320.9,-120.58],[-321.67,-119.1],[-322.04,-118.85],[-323.64,-118.62],[-324.56,-118.99],[-325.36,-118.95],[-325.9,-119.2],[-325.98,-119.43],[-327.04,-119.08],[-328.58,-119.07],[-329.24,-118.78],[-330.45,-118.61],[-331.64,-118.61],[-332.37,-118.73],[-333.27,-119.09],[-334.13,-119.96],[-333.72,-120.15],[-332.49,-120.19],[-331.74,-120.32],[-330.22,-120.08],[-329.79,-120.14],[-329.03,-120.49],[-330.81,-120.58],[-331.25,-120.91],[-331.82,-120.73],[-332.92,-120.87],[-333.07,-121.33],[-332.35,-121.76],[-332.95,-121.78],[-333.1,-121.99],[-333.45,-121.5],[-333.86,-121.73],[-333.95,-121.17],[-334.9,-121.1],[-335.1,-121.49],[-335.48,-121.53],[-335.83,-121.28],[-336.36,-121.63],[-336.74,-122.12],[-337.49,-122.28],[-338.15,-122.6],[-338.21,-122.88],[-337.46,-123.21],[-335.95,-122.87],[-334.83,-122.95],[-334.47,-123.11],[-335.8,-123.17],[-337.18,-123.51],[-337.01,-123.89],[-336.16,-123.84],[-334.87,-123.61],[-334.16,-123.59],[-336.03,-124.02],[-336.43,-124.27],[-336.27,-124.64],[-335.64,-124.81],[-333.91,-124.3],[-333.99,-124.45],[-335.03,-124.82],[-334.61,-125.24],[-333.77,-125.2],[-333.13,-125.05],[-332.7,-124.8],[-332.34,-124.03],[-331.41,-123.96],[-330.79,-123.67],[-329.79,-122.7],[-330.11,-122.48],[-329.37,-122.25],[-329.15,-121.63],[-328.87,-121.39],[-328.03,-121.24],[-326.12,-120.74],[-325.82,-121.24],[-326.93,-121.91],[-327,-122.11],[-326.37,-122.26],[-326.3,-122.49],[-326.63,-122.84],[-327.37,-123.32],[-327.31,-123.54],[-326.69,-123.71],[-325.84,-124.21],[-325.12,-124.24],[-324.65,-123.93],[-324.9,-123.68],[-324.86,-123.15],[-324.41,-122.5],[-324.82,-122.24]]],[[[-335.84,-113.8],[-334.24,-113.75],[-334.14,-114.14],[-333.61,-114.53],[-332.93,-114.4],[-331.95,-113.87],[-330.9,-113.08],[-331.12,-112.67],[-332.07,-112.16],[-331.78,-111.91],[-331.06,-112.29],[-330.93,-111.95],[-330.28,-112.37],[-329.34,-112.6],[-329.27,-112.9],[-329.74,-113.32],[-329.8,-113.81],[-328.85,-113.55],[-327.67,-112.5],[-327.55,-112.06],[-327.16,-111.67],[-326.84,-109.15],[-326.46,-108.71],[-325.47,-109.15],[-325.37,-109.38],[-325.83,-110.29],[-326.14,-113.44],[-325.63,-113.71],[-325.7,-114.14],[-325.25,-114],[-324.42,-113.43],[-324.13,-113.65],[-323.47,-113.29],[-322.56,-112.57],[-322.06,-111.78],[-321.95,-110.56],[-321.48,-108.71],[-321.01,-107.69],[-321.11,-106.9],[-321.49,-106.26],[-320.68,-104.9],[-319.44,-103.89],[-319.29,-104.36],[-318.87,-103.86],[-317.74,-102.92],[-317.19,-102.8],[-317.11,-102.34],[-316.44,-102.32],[-316.19,-101.89],[-316.24,-100.8],[-316.7,-100.72],[-317.13,-101.3],[-317.4,-100.85],[-318.3,-101.45],[-318.93,-101.09],[-319.04,-100.52],[-319.52,-100.62],[-320.18,-101.12],[-320.37,-101],[-319.79,-100.37],[-319.94,-99.42],[-319.55,-99.84],[-318.78,-100.22],[-318.3,-100.21],[-318.04,-99.9],[-318.23,-99.48],[-317.86,-99.21],[-317.99,-98.54],[-319.78,-98.03],[-320.73,-98.09],[-322.14,-98.69],[-322.53,-98.54],[-323.38,-98.83],[-323.16,-99.37],[-324.75,-99.84],[-325.15,-100.06],[-325.28,-100.86],[-325.66,-101.01],[-326.41,-100.21],[-327.17,-99.7],[-328.73,-99.72],[-329.79,-99.28],[-331.53,-99.13],[-333.82,-99.27],[-336.83,-99.75],[-337.35,-101.12],[-337.2,-102.38],[-338.15,-102.87],[-340.2,-103.43],[-341.54,-104.32],[-342.11,-105.89],[-341.88,-106.81],[-340.91,-106.81],[-337.72,-106.49],[-334.72,-105.48],[-333.07,-105.42],[-333.73,-106.05],[-335.22,-106.96],[-336.12,-107.43],[-337.86,-107.6],[-339.68,-107.94],[-340.16,-108.19],[-341.21,-108.4],[-342.1,-108.74],[-342.91,-109.87],[-343.01,-110.18],[-342.18,-110.53],[-339.7,-110.55],[-338.86,-110.48],[-338.92,-110.8],[-337.94,-110.56],[-338.26,-110.89],[-340.15,-111.04],[-341.63,-111.26],[-342.29,-111.6],[-342.15,-111.87],[-341.42,-112.12],[-342.39,-112.33],[-343.09,-112.69],[-343.2,-112.98],[-342.93,-113.66],[-342.24,-114.08],[-341.59,-114.21],[-341.85,-114.84],[-341.15,-115.32],[-339.62,-115.82],[-338.51,-115.98],[-335.43,-116.22],[-334.81,-115.75],[-334.79,-115.1],[-335.03,-114.48]]],[[[-342.18,-120.41],[-341.73,-120.55],[-341.36,-120.43],[-341.4,-119.91],[-340.38,-120.29],[-339.54,-120.12],[-338.52,-119.54],[-337.07,-117.83],[-336.52,-117.28],[-336.56,-116.72],[-338.22,-116.55],[-339.83,-116.28],[-342.33,-115.83],[-343.28,-115.03],[-343.91,-114.83],[-344.55,-114.92],[-345.5,-113.22],[-345.89,-112.91],[-347.28,-112.94],[-347.64,-113.25],[-348.44,-112.89],[-349.63,-112.69],[-350.02,-112.81],[-350.33,-113.36],[-350.41,-114.11],[-350.75,-115.11],[-352.31,-116.7],[-353.1,-117.01],[-352.8,-117.45],[-351.94,-118.11],[-351.18,-118.4],[-350.8,-119.19],[-350.24,-119.2],[-350.44,-119.78],[-349.49,-120.57],[-348.94,-120.73],[-348.25,-121.28],[-348.72,-122.04],[-348.92,-123.38],[-347.13,-123.03],[-345.92,-122.71],[-344.63,-122.52],[-344.04,-122.3],[-343.13,-121.46],[-342.36,-120.9],[-341.83,-120.68]]],[[[-303.91,-117.17],[-303.8,-116.67],[-303.93,-116.19],[-304.57,-116.06],[-305.62,-116.08],[-306.47,-116.56],[-307.31,-116.7],[-308.34,-117.41],[-307.62,-118.24],[-306.94,-118.7],[-306.04,-118.93],[-305.15,-118.82],[-304.19,-118.1],[-303.84,-117.49]]],[[[-313.56,-114.44],[-312.35,-113.69],[-309.97,-114.01],[-309.45,-113.84],[-309.15,-113.28],[-309.39,-113.06],[-310.06,-112.93],[-309.6,-112.44],[-310.41,-112.17],[-311.43,-111.34],[-311.34,-111.13],[-310.67,-111.41],[-309.98,-111.23],[-309.85,-110.81],[-309.42,-110.47],[-309.51,-110.04],[-308.6,-110.22],[-308.48,-109.54],[-309.05,-109.01],[-308.76,-108.64],[-309.05,-108.14],[-308.85,-107.44],[-309.38,-107.33],[-309.82,-106.96],[-310.39,-106.85],[-311.33,-107.02],[-311.48,-107.63],[-311.73,-107.41],[-311.4,-106.29],[-312.16,-105.88],[-312.94,-106.15],[-313.72,-107.5],[-314.94,-108.9],[-315.52,-109.14],[-315.9,-109.55],[-316.63,-109.6],[-316.95,-110.18],[-317.56,-110.6],[-317.97,-111.24],[-317.66,-111.83],[-317.3,-112.06],[-316.68,-111.97],[-315.92,-110.91],[-315.53,-110.77],[-314.6,-110.87],[-314.4,-111.5],[-313.95,-111.42],[-314.19,-111.94],[-314.56,-112.03],[-314.39,-112.37],[-313.69,-112.15],[-314.1,-112.62],[-315.06,-112.5],[-315.86,-113.06],[-315.62,-113.48],[-315.09,-113.52],[-314.46,-112.99],[-314.55,-113.39],[-314.97,-113.68],[-314.94,-114.13],[-314.29,-114.19],[-313.58,-113.98],[-313.9,-114.29]]],[[[-288.91,-84.37],[-288.41,-85.12],[-287.77,-84.86],[-287.39,-84.32],[-286.13,-84],[-285.76,-83.52],[-284.68,-82.9],[-283.51,-82.49],[-282.94,-81.71],[-282.62,-80.66],[-282.99,-80.18],[-281.97,-80.47],[-281.34,-80.37],[-281.04,-80.63],[-279.91,-79.49],[-281.15,-78.16],[-282.95,-78.76],[-283.74,-78.84],[-283.99,-79.67],[-285.07,-79.94],[-285.18,-80.46],[-286.1,-79.98],[-286.28,-79.01],[-287.28,-78.04],[-287.81,-76.92],[-288.4,-76.43],[-289.38,-76.14],[-289.93,-78.13],[-290.11,-78.31],[-291.54,-78.04],[-292.02,-77.68],[-292.65,-77.73],[-292.63,-78.19],[-292.17,-79.02],[-291.04,-79.92],[-291.37,-81.55],[-291.13,-83.26],[-291.09,-84.81],[-290.89,-85.91],[-290.22,-86.76],[-289.63,-86.34],[-289.34,-85.71],[-289.55,-85.27]]],[[[-309.7,-121.44],[-309.74,-121],[-309.51,-120.65],[-309.66,-119.74],[-310.09,-119.51],[-309.42,-119.22],[-309.35,-118.5],[-309.79,-118.78],[-310.14,-118.54],[-310.13,-118.09],[-309.89,-117.69],[-310.41,-117.94],[-310.3,-117.52],[-311.21,-117.43],[-312.44,-117.63],[-312.75,-117.47],[-313.62,-117.62],[-313.9,-118.26],[-313.45,-118.26],[-314.25,-118.66],[-314.21,-118.82],[-313.58,-118.92],[-312.54,-119.39],[-311.97,-119.47],[-313,-119.5],[-314.87,-119.41],[-315.23,-119.49],[-316.8,-119.39],[-317.14,-119.68],[-315.84,-120.34],[-314.9,-119.89],[-315.2,-120.44],[-315.68,-120.88],[-315.16,-121.2],[-315.99,-121.47],[-315.55,-121.85],[-314.83,-121.7],[-314.48,-121.21],[-313.09,-120.24],[-312.62,-120.25],[-313.18,-120.74],[-312.36,-120.75],[-313.57,-121.12],[-312.94,-121.25],[-313.87,-121.56],[-314.19,-121.81],[-313.45,-122.12],[-312.44,-122.06],[-311.77,-121.55],[-311.38,-121.55],[-311.54,-121.96],[-311.08,-122.15]]],[[[-303.4,-114.6],[-302.4,-114.29],[-302,-114.02],[-301.12,-114.19],[-300.31,-114.14],[-299.22,-113.73],[-299.52,-113.16],[-300.07,-112.66],[-301.09,-111.09],[-301.85,-110.23],[-302.27,-110.12],[-303.71,-110.4],[-305.04,-110.28],[-304.38,-109.98],[-304.08,-109.63],[-304.06,-109.19],[-304.55,-108.66],[-304.83,-107.94],[-306.62,-107.98],[-306.66,-109.51],[-307.08,-110.42],[-307.1,-113.28],[-306.72,-113.44],[-305.88,-113.13],[-306.23,-113.58],[-306.31,-114.13],[-305.34,-114.49],[-304.31,-114.48]]],[[[-310.56,-100.12],[-310.22,-100.21],[-309.66,-99.61],[-308.74,-98.98],[-308.07,-97.57],[-307.64,-97.14],[-307.11,-97.09],[-307.82,-96.79],[-309.05,-95.9],[-310.06,-96.19],[-310.84,-96.25],[-312.07,-97.03],[-312.18,-97.41],[-313.03,-97.45],[-314.03,-97.81],[-314.2,-98.23],[-313.99,-98.56],[-313.08,-98.62],[-312.29,-99.15],[-312.38,-99.99],[-311.77,-99.74],[-311.89,-100.59],[-311.08,-100.91],[-310.49,-100.44]]],[[[-221.38,-17.26],[-220.79,-17.48],[-220.93,-16.32],[-220.12,-16.92],[-219.8,-17.91],[-220.46,-17.63],[-219.88,-19.45],[-219.53,-19.04],[-218.59,-19.2],[-218.21,-18.45],[-219.17,-16.7],[-219.8,-16.2],[-221.32,-15.6],[-221.93,-16.04],[-222.35,-16.93],[-222.44,-17.93],[-222.21,-18.61],[-221.97,-20.93],[-221.52,-22],[-221.12,-22.16],[-220.56,-21.14],[-220.37,-18.64]]],[[[-235.75,-9.43],[-236.23,-9.24],[-236.77,-9.63],[-237.03,-11.02],[-238.03,-11.19],[-239.6,-16.92],[-240.95,-17.74],[-242.28,-16.76],[-242.91,-16.92],[-243.07,-17.56],[-243.59,-17.59],[-244.77,-13.98],[-244.65,-12.82],[-244.93,-11.92],[-244.71,-10.45],[-245.43,-8.72],[-245.27,-8.22],[-245.65,-7.39],[-245.99,-7.65],[-246.8,-7.26],[-247.04,-5.97],[-255.45,-4.25],[-252.76,-6.61],[-252.68,-7.53],[-252.21,-9.28],[-251.26,-10.23],[-250.79,-11.07],[-249.52,-12.57],[-248,-13.45],[-246.38,-15.03],[-244.8,-18.89],[-244.67,-19.56],[-243.79,-21.13],[-242.31,-23.05],[-240.91,-24.43],[-238.88,-26.17],[-237.97,-26.81],[-236.46,-27.48],[-234.72,-27.65],[-233.01,-26.95],[-232.74,-26.52],[-233.52,-26.44],[-232.69,-26.02],[-232.61,-24.84],[-233.22,-24.38],[-233.38,-23.75],[-234.34,-22.54],[-234.88,-22.42],[-236.17,-22.76],[-237.27,-21.92],[-235.37,-21.53],[-234.96,-20.91],[-234.49,-21],[-233.5,-22.01],[-232.62,-21.72],[-232.7,-20.11],[-233.39,-18.71],[-232.13,-18.89],[-232.11,-18.13],[-231.4,-17.37],[-230.41,-15.73],[-228.74,-15.9],[-228.91,-15.2],[-227.81,-14.79],[-227.34,-15.02],[-226.64,-14.68],[-225.12,-15.11],[-225.13,-14.7],[-224.42,-14.8],[-223.41,-16.24],[-223,-15.68],[-222,-15.89],[-221.13,-15.06],[-221.48,-14.6],[-220.3,-14.66],[-221.47,-13.65],[-223.47,-11.59],[-225.24,-10.12],[-226.07,-10.05],[-225.74,-9.52],[-226.23,-9.11],[-227.04,-9.58],[-227.67,-8.49],[-227.37,-8.08],[-227.93,-7.05],[-228.34,-5.7],[-229.32,-4.52],[-229.23,-4.02],[-230.28,-3.76],[-230.94,-4.62],[-231.6,-4.52],[-232.15,-5.84],[-232.17,-6.84],[-231.8,-7.84],[-231.07,-8.9],[-231.47,-8.79],[-229.96,-10.84],[-228.72,-12.05],[-228.57,-11.33],[-227.23,-12.51],[-226.33,-13.03],[-228.22,-12.66],[-230.3,-11.88],[-229.34,-14.24],[-230.01,-13.93],[-230.56,-12.93],[-231.87,-11.26],[-232.61,-10.54],[-233.22,-10.52],[-233.9,-9.61],[-234.98,-9.18]]],[[[-216.37,-44.63],[-216.4,-43.94],[-217.31,-43.3],[-216.69,-42.98],[-216.32,-42.34],[-216.83,-37.68],[-216.73,-36.37],[-216.43,-35.79],[-215.9,-37.46],[-215.85,-38.2],[-215.42,-37.68],[-215.01,-38.21],[-214.06,-38.49],[-214.02,-38.02],[-214.77,-36.86],[-214.32,-36.88],[-214.48,-35.82],[-213.95,-36.31],[-213.5,-36.13],[-212.5,-36.75],[-212.12,-35.6],[-211.7,-36.05],[-210.88,-37.64],[-210.5,-36.87],[-210.25,-37.4],[-209.57,-37.79],[-208.59,-37.65],[-208.18,-36.98],[-208.51,-35.67],[-208.94,-35.01],[-207.68,-35.05],[-207.65,-34.35],[-208.11,-33.65],[-207.02,-34.41],[-206.16,-35.6],[-205.91,-34.51],[-206.69,-33.27],[-206.36,-32.95],[-206.59,-31.41],[-206.11,-30.92],[-205.75,-31.13],[-205.56,-32.77],[-204.78,-33.65],[-204.72,-31.53],[-204.26,-30.8],[-204,-32.39],[-203.32,-31.66],[-203.16,-29.64],[-202.79,-28.47],[-202.87,-27.67],[-203.4,-27.72],[-204.12,-27.24],[-204.79,-29.07],[-205.46,-27.33],[-205.8,-27.46],[-205.92,-29.77],[-206.82,-31.11],[-207.47,-31.32],[-207.55,-29.03],[-208.26,-28.78],[-208.58,-26.43],[-209.66,-25.81],[-210.15,-25.9],[-210.11,-26.58],[-209.42,-27.27],[-209.16,-28.71],[-208.6,-29.51],[-209.93,-29.38],[-209.83,-28.68],[-210.9,-28.38],[-211.34,-29.54],[-211.93,-29.17],[-211.98,-28.6],[-213.57,-27.53],[-216.07,-27.04],[-217.05,-26.68],[-218.79,-25.56],[-219.81,-26.54],[-219.78,-27.15],[-218.78,-29.4],[-218.3,-30.08],[-220.29,-29.36],[-219.85,-30.1],[-219.33,-30.05],[-219.31,-32.28],[-218.59,-32.52],[-218.54,-33.23],[-219.07,-33.16],[-219.32,-33.65],[-219.09,-34.45],[-218.48,-34.44],[-219.12,-35.16],[-219.18,-39.69],[-218.94,-40.19],[-219.07,-41.16],[-218.83,-42.46],[-217.67,-44.25],[-216.78,-44.17]]],[[[-293.09,-104.78],[-292.36,-104.95],[-291.62,-105.35],[-290.76,-105.41],[-290.36,-104.93],[-290.16,-106.66],[-290.26,-107.04],[-291.13,-107.12],[-292.23,-108.06],[-291.37,-108.93],[-290.9,-108.91],[-289.82,-108.46],[-290.64,-109.22],[-290.33,-109.47],[-291.44,-109.53],[-291.94,-110.17],[-291.95,-110.77],[-291.44,-111.23],[-289.87,-110.85],[-289.91,-110.97],[-291.64,-111.5],[-291.76,-111.68],[-291.15,-112.45],[-290.28,-112.89],[-289.32,-112.85],[-289.54,-113.11],[-289.29,-113.34],[-287.73,-113.97],[-286.67,-114.08],[-285.84,-113.87],[-285.35,-112.93],[-284.45,-112.43],[-284.36,-111.83],[-283.82,-111.31],[-285.1,-109.76],[-284.44,-110.31],[-284.19,-110.23],[-284.62,-109.48],[-284.2,-109.19],[-284.56,-108.96],[-284.38,-108.53],[-283.75,-109.39],[-283.36,-109.65],[-283.32,-110.24],[-282.94,-110.43],[-282.7,-110.12],[-282.23,-110.37],[-281.68,-110.06],[-281.59,-109.32],[-280.86,-108.89],[-281.39,-109.54],[-281.25,-110.38],[-280.33,-110.28],[-279.69,-110.05],[-279.42,-110.22],[-280.63,-110.49],[-280.99,-110.92],[-280.84,-111.24],[-279.72,-111.85],[-278.69,-111.96],[-277.55,-111.67],[-276.82,-111.79],[-276.15,-111.61],[-275.64,-110.87],[-276.3,-109.74],[-275.34,-110.51],[-274.33,-110.49],[-274.29,-109.85],[-275.1,-109.31],[-274.78,-109.2],[-274.83,-108.29],[-275.03,-107.66],[-274.67,-108.09],[-274.57,-108.94],[-274.32,-109.28],[-273.48,-109.77],[-273.29,-109.64],[-273.84,-108.47],[-273.21,-109.21],[-272.19,-108.38],[-272.5,-109.18],[-272.02,-109.75],[-271.48,-109.62],[-270.76,-109.73],[-269.98,-109.64],[-269.22,-109.2],[-269.13,-108.88],[-269.46,-108.35],[-270.02,-108.23],[-271.04,-107.07],[-270.54,-107.18],[-270.19,-107.88],[-269.8,-108.07],[-268.89,-108.04],[-268.38,-108.59],[-268.07,-108.32],[-268.09,-107.57],[-268.41,-107.09],[-269.21,-106.54],[-269.6,-105.99],[-269.26,-106.02],[-269.03,-106.51],[-268.68,-106.43],[-268.65,-105.13],[-268.28,-106.8],[-267.75,-107.47],[-266.88,-108.04],[-266.44,-107.94],[-265.6,-108.07],[-264.43,-107.82],[-264.12,-107.45],[-264.73,-106.71],[-265.41,-106.41],[-266.45,-105.43],[-266.18,-105.35],[-265.25,-106.13],[-264.49,-106.36],[-264.71,-105.53],[-264.26,-105.5],[-263.6,-106.99],[-263.16,-106.99],[-262.17,-106.38],[-261.76,-105.87],[-261.68,-105.42],[-262.98,-105.22],[-263.43,-104.65],[-263.89,-104.54],[-264.71,-103.86],[-263.59,-104.37],[-262.78,-104.21],[-261.67,-104.49],[-260.43,-104.15],[-260.49,-103.65],[-261.59,-103.4],[-262.39,-103.49],[-263.44,-103.07],[-263.93,-102.49],[-263.09,-103.04],[-261.9,-102.85],[-261.89,-101.93],[-262.65,-101.95],[-263.27,-101.67],[-264.27,-101.6],[-263.46,-101.44],[-262.57,-101.56],[-261.93,-101.06],[-259.69,-101.27],[-260.1,-100.72],[-259.66,-100.42],[-259.63,-99.86],[-259.33,-100.49],[-258.72,-100.92],[-258.58,-99.28],[-258.08,-100.32],[-258.02,-99.91],[-257.26,-100.17],[-257.11,-99.45],[-256.89,-100.16],[-256.47,-100.68],[-256.19,-100.56],[-256.29,-99.77],[-255.71,-100.14],[-254.7,-99.62],[-254.13,-99.57],[-254.44,-99.21],[-254.16,-98.73],[-255.31,-98.4],[-254.64,-98.24],[-253.79,-98.52],[-253.51,-99.05],[-252.45,-98.83],[-252.58,-97.98],[-253.09,-97.04],[-252.01,-97.87],[-250.99,-98.02],[-250.73,-98.65],[-250.44,-98.64],[-248.91,-97.71],[-249.17,-97.26],[-249.94,-97.48],[-250.27,-97.23],[-249.32,-97],[-249.03,-96.59],[-249.45,-96.21],[-250.71,-96.17],[-250.36,-95.93],[-250.48,-95.54],[-249.34,-95.16],[-250.35,-94.83],[-249.77,-94.22],[-250.02,-93.38],[-250.9,-93.17],[-251.62,-93.71],[-251.39,-93.21],[-251.75,-92.97],[-251.15,-92.93],[-250.7,-91.09],[-250.84,-90.29],[-251.54,-90.8],[-251.94,-90.5],[-252.39,-90.79],[-252.51,-91.66],[-252.69,-90.48],[-254.02,-91.46],[-254.86,-92.63],[-254.17,-93.58],[-253.8,-94.87],[-254.12,-94.65],[-254.49,-93.73],[-254.93,-93.33],[-255.8,-93.03],[-256.13,-93.45],[-257.2,-93.74],[-257.99,-94.59],[-258.86,-94.22],[-258.56,-93.96],[-258.64,-93.44],[-259.77,-93.86],[-259.28,-93.14],[-258.16,-92.53],[-258.68,-91.96],[-259.2,-91.99],[-260.55,-92.74],[-261,-92.43],[-259.98,-92.22],[-259.92,-91.7],[-259.09,-91.28],[-258.96,-90.49],[-258.45,-90.94],[-257.47,-90.4],[-257.75,-90],[-256.61,-89.2],[-256.08,-88.31],[-256.22,-88.91],[-255.33,-88.68],[-255.17,-88.2],[-254.86,-88.93],[-253.43,-88.34],[-253.73,-87.83],[-252.87,-87.72],[-252.97,-87.16],[-253.61,-86.93],[-253.13,-86.83],[-252.59,-86.16],[-251.72,-86.41],[-251.81,-85.94],[-251.39,-85.99],[-250.89,-85.37],[-251.13,-85.18],[-250.58,-83.66],[-250.83,-83.51],[-251.56,-84.52],[-252.35,-85.17],[-251.54,-83.66],[-251.58,-83.36],[-250.6,-82.36],[-250.59,-82.12],[-251.39,-82.07],[-250.93,-81.26],[-251.11,-80.99],[-252.45,-81.77],[-252.59,-81.63],[-253.51,-82.18],[-253.78,-81.78],[-254.46,-82.55],[-254.23,-81.87],[-255.46,-82.45],[-257.18,-83.72],[-256.56,-82.63],[-258.25,-83.41],[-258.99,-83.14],[-257.08,-81.48],[-256.15,-81.41],[-256.18,-81.06],[-255.62,-80.96],[-254.48,-80.26],[-253.76,-80.05],[-252.77,-79.1],[-252.11,-78.9],[-252.29,-78.42],[-251.94,-77.73],[-252.26,-77.46],[-254.77,-77.94],[-256.6,-77.8],[-258.08,-78.12],[-259.26,-79.22],[-259.77,-79.28],[-260.56,-78.99],[-262.69,-79.62],[-263.48,-80.03],[-264.34,-80.81],[-263.45,-81.33],[-264.11,-81.96],[-265.02,-81.77],[-265.17,-82.46],[-265.61,-82.1],[-266,-82.68],[-267.78,-84.02],[-267.59,-84.68],[-268.74,-84.44],[-268.98,-83.87],[-269.16,-84.47],[-269.89,-84.58],[-270.21,-85.12],[-270.69,-84.9],[-270.04,-84.11],[-270.74,-83.59],[-271.55,-83.77],[-271.95,-83.64],[-271.97,-83.12],[-272.59,-82.96],[-273.6,-82.26],[-274.65,-82.24],[-275.62,-82.43],[-276.46,-83.28],[-276.5,-84.52],[-276.18,-85.08],[-275.32,-85.68],[-275.58,-86.15],[-275.42,-86.65],[-273.86,-86.58],[-272.62,-86.25],[-271.95,-85.7],[-272,-85.2],[-271.69,-84.92],[-271.63,-85.57],[-272.53,-86.38],[-272.46,-86.62],[-271.48,-86.67],[-271.32,-87],[-270.18,-87.34],[-269.97,-87.71],[-268.76,-87.95],[-269.31,-88.93],[-269.89,-89.23],[-270.77,-90.07],[-269.16,-92.41],[-268.77,-92.69],[-268.58,-93.87],[-267.94,-94.39],[-267.78,-94.88],[-268.68,-96.19],[-269.83,-97.62],[-270.37,-98.09],[-270.41,-98.45],[-270.92,-98.09],[-271.4,-98.48],[-271.48,-99.4],[-271.98,-99.36],[-271.64,-98.98],[-272.39,-98.84],[-273.47,-100.09],[-273.9,-99.75],[-274.34,-99.86],[-274.56,-99.56],[-275.72,-98.66],[-276.03,-98.63],[-276.16,-99.73],[-275.19,-99.96],[-274.8,-100.49],[-275.09,-101.01],[-276.17,-101.26],[-276.47,-102.07],[-276.78,-101.62],[-277.45,-101.8],[-277.08,-102.18],[-277.37,-102.46],[-278.3,-102.34],[-278.79,-103.64],[-279.61,-103.48],[-280.21,-103.83],[-281.03,-104.57],[-281.42,-104.1],[-281.37,-103.73],[-280.67,-103.55],[-280.31,-102.76],[-281.08,-102.12],[-281.58,-102.05],[-282.51,-102.28],[-284.06,-102.43],[-284.94,-102.34],[-284.17,-102.04],[-283.68,-101.63],[-283.63,-101.22],[-284.75,-101.83],[-285.64,-101.39],[-286.22,-101.41],[-287.33,-101.8],[-288.46,-101.54],[-289.55,-101.59],[-290.19,-101.8],[-291.04,-101.85],[-291.59,-101.55],[-292.49,-101.87],[-293.03,-102.72],[-293.91,-102.67],[-293.72,-102.42],[-294.42,-102.39],[-295.05,-102.11],[-295.89,-102.73],[-296.61,-102.97],[-297.21,-103.76],[-297.64,-104.76],[-296.14,-104.71],[-295.07,-104.46],[-294.02,-104.65],[-295.15,-105.34],[-297.07,-105.53],[-298.28,-106.18],[-298.6,-107.67],[-298.06,-108.36],[-298.3,-108.52],[-298.38,-109.17],[-297.64,-110.44],[-297.52,-111.29],[-296.71,-112.36],[-295.27,-113.4],[-293.87,-113.81],[-292.66,-113.93],[-291.4,-113.89],[-291.17,-113.56],[-292.18,-112.77],[-292.75,-112.1],[-293.5,-110.83],[-293.54,-110.49],[-292.95,-109.56],[-292.92,-108.47],[-292.68,-107.75],[-292.37,-107.35],[-290.7,-106.09],[-291.27,-105.62],[-292.1,-105.35]]],[[[-227.35,-29.51],[-228.33,-29.12],[-230.48,-29.09],[-231.95,-29.41],[-233.02,-30.24],[-234.55,-30.53],[-233.97,-31.22],[-231.82,-31.32],[-230.66,-31.19],[-227.65,-30.27]]],[[[-228.85,-17.22],[-228.65,-17.71],[-227.08,-17.56],[-224.76,-18.6],[-224.32,-18.45],[-225.29,-17.14],[-225,-16.22],[-225.91,-16.04],[-226.7,-17],[-227.11,-16.35],[-228.12,-16.38],[-228.63,-16.97],[-229.55,-16.81],[-229.71,-17.38],[-230.51,-17.49],[-230.59,-18.04],[-230.05,-19.52],[-229.93,-18.27]]],[[[-282.73,-76],[-282.82,-74.79],[-283.58,-73.73],[-284.37,-72.89],[-285.07,-72.93],[-285.66,-72.57],[-286.16,-73.78],[-285.3,-75.54],[-284.52,-75.5],[-284.05,-75.82]]],[[[-274.3,-97.56],[-273.38,-97.4],[-272.89,-94.93],[-273.24,-94.23],[-273.83,-93.82],[-275.36,-93.39],[-275.91,-93.41],[-276.66,-94.84],[-276.62,-95.45],[-276.02,-96.94],[-275.45,-97.35]]],[[[-283.07,-114.27],[-281.22,-114.56],[-279.55,-114.3],[-279.18,-113.9],[-278.79,-113.82],[-278.43,-113.4],[-277.97,-113.23],[-277.56,-112.66],[-278,-112.39],[-280.2,-112.29],[-280.91,-112.14],[-282.1,-111.62],[-282.65,-111.49],[-283.35,-111.75],[-283.86,-112.83],[-284.53,-112.89],[-284.88,-113.19],[-285.01,-114.3],[-284.41,-114.44]]],[[[-321.81,-112.17],[-322.21,-112.45],[-322.86,-113.2],[-322.97,-113.56],[-323.99,-114.27],[-323.43,-114.85],[-321.77,-114.82],[-321.19,-114.67],[-320.55,-114.18],[-320.57,-113.37],[-320.95,-112.84]]]],usa:[[[[-435.66,-119.98],[-435.27,-119.2],[-435.94,-118.47],[-436.21,-117.85],[-437.13,-118.39],[-437.35,-118.19],[-437.84,-119.19],[-438.15,-120.33],[-438.01,-121.33],[-437.13,-120.49],[-436.14,-120.45]]],[[[-421.82,-94.3],[-421.02,-93.71],[-421.43,-93.1],[-421.26,-92.62],[-421.9,-92.46],[-422.63,-93.27],[-422.63,-92.43],[-423.94,-92.8],[-424.85,-92.72],[-425.68,-92.22],[-426.32,-92.51],[-425.41,-92.7],[-425.8,-93.79],[-426.41,-93.05],[-426.5,-93.78],[-426.1,-95.03],[-425.24,-95.54],[-424.21,-95.11],[-424.52,-93.93],[-423.88,-94.88],[-423.56,-94.79],[-423.53,-95.57],[-423.02,-95.38],[-423.11,-94.79],[-422.43,-94.61],[-421.9,-95.12],[-421.56,-94.48]]],[[[-383.09,-62.87],[-383.6,-62.32],[-384.08,-60.61],[-384.89,-59.72],[-386.06,-59.05],[-386.56,-59.44],[-386.38,-60.96],[-385.54,-61.24],[-385.66,-61.55],[-385.15,-63.06],[-385.17,-64.26],[-384.8,-64.51],[-386.66,-64.37],[-387.65,-63.25],[-387.81,-64.17],[-386.3,-65.5],[-386.53,-66.79],[-386.54,-68.37],[-386.87,-68.77],[-386.9,-69.81],[-387.75,-70.78],[-387.41,-71.37],[-387.01,-72.81],[-386.39,-71.94],[-386.8,-73.08],[-386.62,-73.67],[-387.09,-73.58],[-387.26,-74.64],[-386.91,-75.46],[-387.31,-75.4],[-387.91,-76.37],[-387.96,-78.49],[-387.35,-80.8],[-388,-80.14],[-388.77,-76.44],[-389.34,-76.49],[-389.56,-77.31],[-390.16,-77.53],[-389.8,-78.18],[-389.76,-79.13],[-389.48,-80.17],[-390.13,-79.22],[-390.44,-80.17],[-391.04,-80.91],[-391.12,-80.25],[-390.43,-78.62],[-390.51,-77.66],[-391.38,-77.84],[-391.76,-77.65],[-392.91,-79.79],[-393.12,-81.56],[-393.43,-82.4],[-394.67,-84.39],[-395.15,-85.45],[-394.35,-85.71],[-394.11,-86.43],[-393.67,-86.17],[-394.11,-85.18],[-393.47,-85.9],[-393.73,-86.85],[-394.69,-86.51],[-395.54,-86.5],[-396.61,-87.21],[-397.29,-88.32],[-396.8,-88.87],[-397.62,-88.81],[-398.92,-90.12],[-399.58,-90.57],[-401.25,-91.17],[-401.83,-91.54],[-401.78,-92.34],[-402.24,-92.78],[-402.44,-93.43],[-401.72,-94.17],[-402.72,-93.98],[-403.15,-94.13],[-403.83,-94.99],[-403.07,-95.33],[-403.85,-95.87],[-403.75,-96.16],[-404.36,-96.39],[-403.94,-96.65],[-404.15,-97.2],[-403.56,-97.91],[-404.55,-97.84],[-405.36,-98.09],[-405.48,-98.54],[-406.25,-98.54],[-406.26,-98.93],[-405.28,-99.48],[-406.46,-99.36],[-407.08,-98.92],[-407.54,-98.99],[-407.3,-98.33],[-407.96,-97.95],[-407.23,-97.64],[-407.27,-97.27],[-407.84,-97.21],[-408.38,-96.47],[-409.17,-96.14],[-409.94,-96.48],[-410.51,-97.63],[-411.62,-96.75],[-411.47,-97.37],[-412.04,-96.88],[-413.1,-96.77],[-413.74,-97.21],[-415.07,-96.58],[-415.36,-97.05],[-416.56,-97.35],[-416.7,-97.94],[-416.22,-98.21],[-414.82,-98.09],[-414.02,-98.44],[-414.87,-98.51],[-415.37,-99.07],[-415.33,-99.44],[-414.64,-99.98],[-413.66,-100.34],[-412.82,-101.03],[-412.29,-101.92],[-410.1,-101.84],[-409.78,-101.17],[-408.96,-100.69],[-408.22,-99.82],[-408.8,-100.79],[-409.14,-101.89],[-407.84,-102.18],[-407.73,-102.44],[-408.69,-102.17],[-409.61,-102.66],[-409.74,-102.95],[-411.1,-102.86],[-412.06,-103.03],[-412.84,-102.49],[-414.22,-102.36],[-414.49,-101.97],[-415.53,-101.89],[-416.02,-102.5],[-415.86,-101.36],[-416.47,-100.98],[-417.39,-101.28],[-417.4,-100.71],[-418.1,-100.92],[-417.97,-101.2],[-419.27,-100.83],[-419.99,-100.81],[-420.65,-100.25],[-419.89,-98.67],[-420,-98.23],[-420.97,-97.93],[-422.04,-97.91],[-423.25,-97.11],[-424.07,-97.21],[-424.88,-97.63],[-425.91,-97.35],[-426.57,-97.48],[-427.3,-97.19],[-427.72,-97.41],[-429.08,-97.36],[-429.18,-96.96],[-430.16,-96.53],[-430.42,-96.73],[-431.64,-96.68],[-431.96,-96.93],[-432.81,-96.65],[-433.19,-97.07],[-433.59,-96.79],[-434.65,-97.16],[-435.13,-97.01],[-435.07,-96.21],[-435.81,-96.1],[-435.62,-96.61],[-436.49,-96.26],[-438.19,-96.75],[-438.92,-96.37],[-438.41,-97.03],[-439.19,-97.36],[-440.57,-97.31],[-441.3,-97.82],[-441.93,-97.78],[-442.58,-98.33],[-441.9,-99.01],[-442.54,-99.04],[-443.03,-98.69],[-444.29,-98.41],[-444.96,-98.53],[-444.77,-99.43],[-445.47,-98.92],[-446.11,-99.03],[-446.21,-99.76],[-446.65,-99.33],[-447.11,-99.52],[-446.31,-100.18],[-445.5,-99.84],[-442.79,-100.33],[-441.51,-100.22],[-440.41,-99.87],[-439.96,-99.32],[-440.43,-99.15],[-439.38,-97.91],[-439.34,-98.84],[-438.1,-99.46],[-436.58,-99.49],[-435.41,-99.18],[-434.29,-99.28],[-434.02,-98.76],[-433.45,-99.42],[-432.2,-99.76],[-430.59,-99.76],[-430.24,-99.25],[-430.25,-99.96],[-428.73,-101.38],[-428,-101.08],[-428.33,-101.66],[-427.95,-102.23],[-426.25,-102.71],[-424.95,-103.55],[-426.15,-103.17],[-428.17,-103.59],[-428.62,-103.97],[-428.38,-104.89],[-427.87,-105.25],[-427.38,-104.72],[-427.63,-105.52],[-428.67,-105.42],[-429.3,-104.96],[-429.92,-104],[-430.31,-104.48],[-430.08,-105.63],[-430.06,-106.65],[-430.69,-106.7],[-430.76,-108.01],[-431.95,-108.09],[-432.76,-108.42],[-433.35,-108.22],[-434.11,-108.6],[-434.62,-109.24],[-433.56,-109.1],[-433.05,-109.87],[-432.68,-111],[-431.55,-111.65],[-430.56,-113.98],[-430.54,-114.53],[-429.03,-115.35],[-430.97,-114.85],[-431.09,-114.18],[-431.57,-113.87],[-432.93,-114.33],[-434.06,-115.17],[-433.86,-116.03],[-433.77,-117.68],[-434.04,-118.55],[-433.75,-118.76],[-434.1,-119.33],[-432.33,-119.58],[-432.02,-118.35],[-432.55,-118.11],[-431.52,-118.1],[-431.62,-117.23],[-430.71,-117.29],[-431.15,-118.24],[-430.55,-117.94],[-430.61,-118.36],[-431.25,-118.39],[-431.87,-119.01],[-432.65,-120.3],[-431.89,-120.24],[-432.27,-121.3],[-432.83,-121.24],[-432.44,-121.97],[-432.46,-122.56],[-432.06,-122.66],[-432.43,-123.11],[-432.13,-123.62],[-431.5,-123.26],[-431.38,-123.9],[-430.75,-123.48],[-430.24,-124.26],[-428.5,-124.62],[-427.91,-124.09],[-427.13,-125.08],[-426.3,-125.48],[-425.8,-125.18],[-425.8,-125.58],[-424.87,-125.42],[-424.55,-124.74],[-424.43,-123.83],[-423.92,-123.55],[-422.82,-123.52],[-421.65,-123.84],[-421.42,-123.23],[-420.32,-122.47],[-419.11,-122.6],[-418.81,-122.8],[-417.99,-124.3],[-417.94,-125],[-418.22,-125.45],[-417.87,-125.61],[-417.08,-125.18],[-416.47,-125.74],[-416.55,-126.47],[-417.26,-126.44],[-417.6,-126.86],[-418.51,-126.98],[-420.16,-126.9],[-419.88,-127.39],[-420.48,-127.47],[-420.81,-128.64],[-421.61,-129.37],[-422.72,-129.78],[-424.02,-131.72],[-424.07,-132.55],[-423.45,-133],[-423.49,-134.28],[-422.99,-133.76],[-422.15,-133.74],[-423.37,-135.59],[-423.71,-136.73],[-423.59,-137.09],[-422.68,-136.71],[-422.2,-136.75],[-421.74,-136.38],[-420.86,-136.43],[-419.88,-136.07],[-419.41,-135.31],[-419.07,-135.25],[-419.22,-135.81],[-418.29,-135.76],[-417.74,-135.36],[-416.59,-135.03],[-415.58,-134.22],[-417,-133.51],[-416.9,-132.74],[-415.82,-131.8],[-415.55,-131.31],[-414.53,-130.4],[-413.49,-130.6],[-413.17,-129.85],[-412.92,-130.36],[-413.3,-131.06],[-413.75,-131.29],[-413.53,-131.7],[-413.42,-132.6],[-413.67,-133.05],[-413.45,-133.64],[-413,-133.5],[-412.97,-132.65],[-413.39,-131.9],[-413.22,-131.25],[-412.48,-130.66],[-412.2,-129.91],[-411.54,-129.56],[-411.2,-130.02],[-411.76,-130.99],[-412.74,-131.28],[-412.97,-132.23],[-412.74,-132.54],[-411.98,-132.72],[-412.24,-133.31],[-413.62,-134.47],[-414.11,-135.3],[-414.11,-135.77],[-413.58,-137.34],[-414.03,-139.97],[-414.44,-140.94],[-414.46,-141.58],[-414.91,-142.44],[-414.26,-142.12],[-413.09,-142.83],[-412.9,-143.08],[-412.12,-142.22],[-410.51,-141],[-409.74,-140.76],[-408.04,-140.86],[-406.92,-141.57],[-404.3,-141.85],[-404.33,-141.54],[-404.85,-141.63],[-403.3,-140.83],[-401.6,-140.63],[-401.46,-140.4],[-402.15,-139.94],[-401.99,-139.56],[-401.28,-140.08],[-401.46,-140.7],[-399.99,-140.52],[-400.2,-140.12],[-399.78,-140],[-398.47,-139.09],[-396.95,-138.91],[-395.97,-139.08],[-395.41,-139],[-395.65,-138.7],[-394.91,-137.38],[-395.44,-137.27],[-396.01,-137.43],[-395.87,-136.92],[-395.38,-136.78],[-394.44,-136.92],[-394.05,-136.14],[-394.39,-136],[-393.83,-135.18],[-393.33,-135.12],[-392.35,-134.6],[-391.51,-133.76],[-391.32,-133.32],[-391.94,-133.12],[-391.75,-132.57],[-391.22,-132.2],[-391.66,-132.07],[-390.8,-131.3],[-389.88,-131.03],[-389.67,-130.6],[-388.84,-130.3],[-388.07,-129.72],[-387.46,-128.95],[-387.37,-128.48],[-386.99,-128.39],[-386.53,-127.5],[-385.75,-126.8],[-385.28,-126.58],[-384.09,-125.68],[-383.51,-124.7],[-382.76,-124.13],[-382.38,-124.12],[-380.58,-123.34],[-380.01,-122.67],[-379.73,-121.84],[-379.06,-121.06],[-378.85,-120.47],[-378.28,-120.13],[-395.79,-89.31],[-395.12,-88.55],[-394.83,-88.76],[-394.22,-87.88],[-393.41,-88.11],[-392.33,-87.59],[-393.02,-86.77],[-392.51,-85.65],[-392.62,-85.15],[-391.78,-82.17],[-392.11,-80.86],[-390.51,-81.16],[-390.07,-80.95],[-389.3,-81.96],[-388.92,-81.86],[-388.77,-82.35],[-387.96,-82.21],[-386.89,-82.27],[-386.49,-81.11],[-386.82,-79.95],[-386.24,-78.76],[-386.31,-77.94],[-385.75,-76.8],[-385.47,-75.34],[-385.64,-75.09],[-385.47,-72.92],[-385.3,-69.77],[-385.72,-69.42],[-385.21,-68.95],[-385.64,-68.37],[-385.28,-67.92],[-385.54,-67.11],[-385.03,-66.93],[-384.37,-65.76],[-383.79,-65.22],[-383.5,-64.1],[-382.88,-63.78]]],[[[-447.04,-100.05],[-447.55,-99.12],[-448.23,-99.13],[-449.05,-99.88],[-450.53,-100.03],[-450.86,-100.44],[-450.41,-101.11],[-449.04,-101.38],[-448.57,-101.04],[-447.51,-100.83]]],[[[-390.34,-72.83],[-390.75,-70.32],[-391.76,-68.34],[-391.96,-68.89],[-391.87,-69.75],[-391.38,-70.21],[-392,-71.2],[-391.37,-71.84],[-391.56,-72.93],[-392.08,-72.4],[-392.59,-72.36],[-391.97,-73.47],[-390.73,-73.86]]],[[[-388.33,-75.57],[-387.53,-75.1],[-387.52,-73.48],[-387.77,-73.06],[-387.72,-74.76],[-388.04,-74.16],[-387.94,-72.74],[-388.36,-71.82],[-390.02,-71.26],[-389.94,-71.92],[-389.18,-72.87],[-389.23,-73.61],[-388.67,-75.35],[-388.51,-76.42]]],[[[-390.16,-76.84],[-390.07,-76.35],[-390.4,-75.8],[-389.66,-76.04],[-389.14,-75.45],[-389.5,-74.56],[-390.18,-74.51],[-389.68,-74.22],[-390.03,-73.28],[-390.78,-74.48],[-391.01,-74.54],[-391.59,-73.77],[-391.96,-74.07],[-391.86,-75.07],[-392.24,-76.64],[-391.31,-77.3]]],[[[-389.41,-67.74],[-388.73,-67.34],[-388.92,-66.37],[-388.41,-65.7],[-388.23,-64.92],[-388.13,-63.21],[-388.61,-63.95],[-388.19,-62],[-388.89,-60.45],[-389.37,-60.24],[-389.49,-61.27],[-389.8,-61.54],[-389.63,-62.31],[-390.11,-62.13],[-390.21,-63.61],[-389.86,-63.61],[-389.67,-64.42],[-390.17,-64.73],[-390.62,-65.76],[-390.06,-65.56],[-389.51,-65.86],[-389.56,-66.42],[-390.35,-66.36],[-389.68,-66.98]]],[[[-255.45,-4.25],[-247.04,-5.97],[-246.8,-7.26],[-245.99,-7.65],[-245.65,-7.39],[-245.27,-8.22],[-245.43,-8.72],[-244.71,-10.45],[-244.93,-11.92],[-244.65,-12.82],[-244.77,-13.98],[-243.59,-17.59],[-243.07,-17.56],[-242.91,-16.92],[-242.28,-16.76],[-240.95,-17.74],[-239.6,-16.92],[-238.03,-11.19],[-237.03,-11.02],[-236.77,-9.63],[-236.23,-9.24],[-235.75,-9.43],[-235.39,-8.26],[-235.01,-8.11],[-235.38,-7.33],[-235.85,-7.3],[-236.46,-6.54],[-236.95,-6.47],[-237.33,-5.53],[-237.6,-5.93],[-238.49,-5.78],[-238.44,-4.68],[-239.27,-4.84],[-239.38,-5.83],[-239.75,-5.13],[-239.69,-3.65],[-240.94,-2.39],[-241.14,-2.85],[-241.34,-1.82],[-241.83,-2.07],[-242.31,-1.56],[-242.24,-.96],[-242.82,.4],[-243.13,1.7],[-243.16,2.79],[-242.37,3.5],[-242.91,3.94],[-243.28,4.99],[-242.34,5.23],[-241.32,6.88],[-240.64,7.05],[-239.92,6.45],[-239.62,7.04],[-240.84,7.55],[-241.45,8.09],[-241.75,7.37],[-242.82,8.6],[-243.73,7.46],[-243.71,9.29],[-245.7,10.1],[-247.54,10.51],[-249.17,11.99],[-250.65,14.09],[-250.57,14.74],[-249.87,14.62],[-249.66,15.12],[-249.8,17.78],[-250.26,19.35],[-250.68,19.84],[-251.02,21.18],[-251.44,21.48],[-251.43,20.62],[-252.16,20.48],[-253.5,19.49],[-253.43,18.17],[-253.8,18.89],[-253.02,20.32],[-252.83,21.11],[-252.02,22.15],[-251.34,23.41],[-251.94,25.43],[-252.34,27.38],[-252.83,28.36],[-253,29.59],[-253.28,29.14],[-253.2,27.58],[-252.77,26.06],[-253.35,26.08],[-253.74,24.47],[-254.17,24.88],[-254.69,24.61],[-255.02,23.63],[-254.25,23.49],[-255.18,22.91],[-254.91,22.51],[-255.35,21.11],[-254.53,19.58],[-255.12,19.46],[-255.12,20.02],[-255.91,21.06],[-255.94,22.28],[-255.67,24.03],[-255.24,24.67],[-256.03,24.43],[-255.21,25.1],[-255.28,25.53],[-256.65,25.24],[-257.08,24.64],[-257.96,24.99],[-257.15,25.04],[-256.63,25.64],[-255.5,25.91],[-254.52,26.61],[-254.6,27.58],[-254.14,28.88],[-255.15,29.2],[-254.18,29.79],[-254.29,30.5],[-255.36,29.69],[-255.02,30.38],[-254.21,30.92],[-253.02,30.62],[-251.8,33.38],[-252.69,31.67],[-252.69,32.47],[-252.14,33.67],[-253.02,33.37],[-252.93,33.94],[-253.64,34.11],[-254.09,34.69],[-254.72,34.28],[-254.56,35.02],[-252.57,34.63],[-252.41,35.82],[-252.24,34.9],[-251.6,34.78],[-251.43,35.84],[-252.45,37.28],[-253.44,37.26],[-253.65,36.81],[-254.24,37.25],[-254.98,37.25],[-253.43,37.81],[-254.06,39.13],[-255.08,38.58],[-254.42,39.26],[-253.06,38.96],[-252.73,39.14],[-253.73,40.29],[-254.97,40.48],[-256.63,42.57],[-256.97,44.1],[-258.46,44.42],[-259.73,45.43],[-260.48,46.9],[-260.64,47.87],[-262.88,50.58],[-264.23,51.59],[-265.45,53.77],[-266.04,54.12],[-266.31,56.77],[-266.78,57.1],[-266.89,58.49],[-265.49,62.92],[-263.94,65.89],[-262.39,68.08],[-262.53,69.4],[-262.69,67.96],[-263.59,67.08],[-263.1,68.61],[-260.71,73.26],[-260.29,73.73],[-259.74,75.82],[-259.8,78.72],[-260.24,81.05],[-261.47,81.93],[-262.79,82.16],[-262.83,81.41],[-264.02,79.41],[-265.32,78.92],[-266.05,77.11],[-266.71,76.69],[-266.96,75.3],[-267.73,75.47],[-268.33,74.74],[-269.2,72.87],[-268.51,71.5],[-269.18,71.05],[-269.36,72.08],[-270.04,71.61],[-269.68,68.88],[-269.81,67.2],[-270.28,66.56],[-272.2,65.05],[-273.74,63.19],[-274.97,62.54],[-275.85,62.78],[-276.04,63.46],[-277.4,64.13],[-279.12,64.65],[-279.29,63.84],[-280.72,62.71],[-283.12,61.87],[-285.61,62.27],[-284.9,61.84],[-284.97,61.26],[-285.54,61.42],[-285.87,62.28],[-287.56,62.56],[-288.38,60.89],[-288.73,62.29],[-290.59,62.41],[-291.31,62.18],[-292.7,62.52],[-293.57,63.3],[-295.73,62.45],[-296.34,63.46],[-295.53,63.92],[-294.07,63.28],[-294.32,63.98],[-293.55,64.35],[-292.93,63.79],[-292.75,64.73],[-293.97,65.61],[-293.24,66.43],[-291.53,67.29],[-291.98,68.09],[-292.66,67.88],[-294.47,66.3],[-295.07,66.43],[-295.21,67.48],[-295.58,67.81],[-296.17,67.02],[-296.86,67.13],[-297.42,67.73],[-299.26,67.08],[-298.79,66.95],[-299.4,66.14],[-300.03,65.96],[-300.56,65.17],[-301.31,64.79],[-302.55,65.97],[-303.93,65.78],[-305.63,65.01],[-307.39,65.02],[-308.22,64.81],[-308.05,65.34],[-308.76,65.41],[-310.99,66.42],[-310.22,65.89],[-311.07,65.87],[-310.91,65.02],[-311.87,65.19],[-311.46,66.6],[-312.34,67.42],[-312.83,68.26],[-314.86,69.55],[-317.54,69.14],[-316.84,70.22],[-318.21,71.15],[-319.43,71.4],[-319.02,71.64],[-319.54,72.51],[-320.45,72.63],[-320,73.36],[-320.37,74.39],[-320.89,74.8],[-321.71,74.15],[-321.49,74.87],[-320.77,75.13],[-321.09,76.23],[-320.79,78.26],[-319.88,80.49],[-320.65,80.82],[-322.18,80.02],[-323.84,79.63],[-326.67,78.03],[-327,76.69],[-327.65,75.49],[-327.71,73.35],[-328.5,72.52],[-329.24,71.13],[-330.15,69.88],[-330.21,69.14],[-331.11,66.67],[-333.06,64.1],[-333.89,63.28],[-334.51,63.33],[-336.2,62.77],[-337.86,63.55],[-338.6,65.27],[-339.95,66.03],[-342.63,64.06],[-343.79,62.68],[-344.2,61.3],[-344.12,60.69],[-344.82,58.42],[-346.39,56.77],[-347.8,54.79],[-348.18,54.51],[-348.97,53.02],[-354.66,52.05],[-355,53.92],[-364.18,52.22],[-375.22,44.6],[-374.66,43.84],[-382.41,42.64],[-382.63,42.01],[-382.38,40.86],[-382.62,39.23],[-384.02,36.96],[-385.02,36.58],[-384.99,35.37],[-385.98,35.06],[-386.83,34.43],[-387.03,33.72],[-387.86,32.76],[-390.44,31.73],[-390.81,31.14],[-390.13,29.13],[-390.64,28.37],[-390.44,27.74],[-391.34,25.55],[-392.2,22.85],[-391.99,21.83],[-391.41,21.3],[-391.4,20.37],[-392.16,19.89],[-392.53,18.79],[-392.11,16.38],[-391.24,18],[-391.49,15.74],[-390.9,15.58],[-389.47,16.06],[-390.26,15.41],[-390.69,15.53],[-391.56,15.04],[-392.06,16.15],[-392.92,14.83],[-392.9,13.05],[-393.26,12.53],[-393.9,10.63],[-393.59,8.65],[-393.12,7.67],[-393.07,6.58],[-393.72,4.58],[-393.5,3.56],[-392.17,1.85],[-391.4,.23],[-391.3,-1.58],[-390.92,-2.34],[-391.1,-3.04],[-390.57,-4.95],[-390.6,-6.01],[-389.33,-7.97],[-388.31,-9.21],[-386.53,-13.53],[-385.07,-16.67],[-384.77,-17.77],[-384.16,-19.1],[-383.14,-18.93],[-383.44,-19.39],[-384.43,-19.64],[-383.89,-20.93],[-383.9,-20.15],[-383.43,-21.02],[-383.69,-22.03],[-382.89,-22.21],[-383.45,-22.74],[-383.4,-24.4],[-383.2,-25.48],[-383.43,-26.68],[-382.96,-28.68],[-381.51,-27.2],[-379.34,-26.06],[-378.66,-26.09],[-378.72,-24.95],[-379.24,-24.72],[-380.48,-23.53],[-378.37,-25],[-378.86,-24.23],[-379.33,-22.49],[-379.88,-22.87],[-380.64,-22.23],[-379.65,-21.92],[-378.67,-22.62],[-378.16,-24.49],[-377.54,-25.14],[-377.92,-26.25],[-377.58,-26.32],[-377.96,-27.33],[-377.49,-27.36],[-377.25,-28.43],[-377.51,-28.53],[-377.52,-29.56],[-309.59,-17.28],[-309.52,-18.89],[-308.79,-18.59],[-308.7,-17.29],[-308.27,-16.17],[-306.85,-15.77],[-305.98,-15.18],[-305.15,-15.57],[-304.19,-15.53],[-302.94,-14.76],[-302.72,-14.08],[-302.11,-14.34],[-300.44,-13.15],[-298.72,-13.77],[-298.47,-13.37],[-296.81,-13.45],[-296.54,-13.01],[-294.71,-13.08],[-293.06,-14.18],[-292.48,-14.37],[-287.34,-11.34],[-283.15,-8.87],[-282.81,-7.76],[-282.19,-7.04],[-281.25,-7.51],[-280.52,-5.57],[-279.58,-5.79],[-279.15,-5.3],[-279.4,-4.51],[-276.46,-2.76],[-274.56,4.73],[-275.09,6.94],[-275.28,8.89],[-276.61,10.43],[-276.67,11.83],[-276.3,12.41],[-275.28,13],[-274.57,12.93],[-271.55,10.29],[-268.75,9.28],[-265.64,6.98],[-265.37,6.48],[-265.9,5.7],[-266.39,4.2],[-265.26,3.35],[-260.09,2.56],[-259.43,.58],[-258.76,-.61],[-258.11,-1.21],[-256.61,-3.58]]],[[[-246.12,11.53],[-244.48,10.86],[-245.55,11.82],[-247.76,13.32],[-249.69,14.07],[-250.12,13.85],[-249.81,13.13],[-249.05,12.41]]]],mex:[[[[-382.41,42.64],[-374.66,43.84],[-375.22,44.6],[-364.18,52.22],[-355,53.92],[-354.66,52.05],[-348.97,53.02],[-348.18,54.51],[-347.8,54.79],[-346.39,56.77],[-344.82,58.42],[-344.12,60.69],[-344.2,61.3],[-343.79,62.68],[-342.63,64.06],[-339.95,66.03],[-338.6,65.27],[-337.86,63.55],[-336.2,62.77],[-334.51,63.33],[-333.89,63.28],[-333.06,64.1],[-331.11,66.67],[-330.21,69.14],[-330.15,69.88],[-329.24,71.13],[-328.5,72.52],[-327.71,73.35],[-327.65,75.49],[-327,76.69],[-326.67,78.03],[-323.84,79.63],[-322.18,80.02],[-320.65,80.82],[-319.88,80.49],[-320.25,82.03],[-321.4,84.33],[-322.12,86.88],[-322.74,91.3],[-322.76,92.8],[-323.25,94.07],[-323.02,96.53],[-322.69,98.28],[-322.23,99.15],[-320.98,102.4],[-318.62,105.55],[-318.08,107.7],[-316.97,108.92],[-316.38,110.14],[-313.94,110.45],[-312.47,111.24],[-311.54,112.63],[-310.15,112.58],[-307.67,111.69],[-305.09,111.57],[-304.41,111],[-301.57,110.59],[-300.9,111.58],[-299.86,111.63],[-298.86,110.95],[-299.5,109.89],[-297.67,108.82],[-296.85,108],[-296.69,106.47],[-295.99,105.73],[-295.95,103.12],[-295.48,101.27],[-293.5,100.15],[-290,99.49],[-288.48,98.8],[-287.24,98.57],[-283.93,99.1],[-283.51,98.37],[-282.32,99.12],[-282.08,100.21],[-282.35,101.31],[-283.62,102.91],[-284.47,104.6],[-284.3,105.41],[-285.22,106.51],[-284.21,106.68],[-285.03,108.03],[-284.44,107.88],[-285.3,111.31],[-285.61,112.04],[-286.44,111.05],[-286.4,109.78],[-287.01,110.28],[-287.36,111.29],[-288.23,111.43],[-289.26,113.4],[-290.54,113.42],[-290.62,114.04],[-297.73,114.17],[-297.72,116.43],[-299.36,116.43],[-297.64,117.96],[-296.59,118.58],[-296.27,119.37],[-295.41,119.83],[-295.5,121.09],[-300.63,121.15],[-302.42,124.11],[-301.97,125.08],[-302.61,127.17],[-304.91,124.82],[-309.27,121.14],[-311.06,120.18],[-311.27,120.41],[-309.61,121.27],[-311.45,120.56],[-312.2,120.48],[-313.12,119.6],[-313.62,120.14],[-312.7,120.36],[-314.07,120.52],[-315.41,121.27],[-318.43,122.27],[-319.63,122.38],[-320.79,122.02],[-322.25,121.22],[-324.49,120.87],[-325.96,119.82],[-327.44,119.33],[-328.33,118.36],[-331.92,117.34],[-333.17,116.44],[-336.28,115.04],[-339.04,112.96],[-339.88,111.79],[-343.11,110.88],[-345.85,109.49],[-347.41,107.26],[-349.15,105.97],[-351.06,104.83],[-351.56,103.73],[-352.74,101.88],[-353.2,100.14],[-351.56,99.58],[-351.71,98.85],[-352.32,98.66],[-351.17,97.42],[-350.86,95.94],[-351.61,95.3],[-352.19,93.7],[-351.98,92.33],[-352.34,91.04],[-354.21,88.4],[-354.65,87.28],[-356.15,84.68],[-358.27,82.44],[-357.5,83.03],[-357.36,82.51],[-358.84,81.74],[-359.49,80.12],[-358.84,79.98],[-361.09,77.95],[-361.13,77.47],[-362.02,77.55],[-361.33,76.61],[-362.53,76.98],[-363.08,76.32],[-362.99,75.04],[-361.99,74.08],[-362.1,73.09],[-362.67,72.23],[-363.62,72.09],[-363.97,70.43],[-365.05,69.86],[-365.6,69.08],[-365.81,67.63],[-365.35,66.82],[-366.66,66.45],[-367.26,65.99],[-368.1,64.04],[-368.71,63.54],[-369.29,61.91],[-369.85,60.95],[-369.83,59.88],[-370.27,59.45],[-370.22,58.64],[-370.89,56.57],[-370.88,55.21],[-371.36,52.97],[-370.79,51.43],[-372.5,50.32],[-372.41,49.81],[-373.26,48.91],[-374.03,49.26],[-376.14,47.03],[-375.94,48.18],[-376.74,50.13],[-376.54,51.03],[-376.58,52.98],[-376.9,54.07],[-376.8,55.03],[-374.99,57.98],[-374.38,59.58],[-374.39,60.34],[-373.53,61.08],[-373.42,62.34],[-372.75,62.86],[-372.84,65.41],[-371.74,66.94],[-371.56,68.42],[-371.02,69],[-370.89,70.73],[-370.48,69.96],[-369.86,70.82],[-369.53,73.36],[-369.68,74.76],[-368.99,76.01],[-368.82,77.66],[-368.35,79.25],[-368.71,80.02],[-368.64,81.08],[-367.8,82.26],[-367.24,81.34],[-366.52,82.19],[-365.69,83.91],[-365.68,84.5],[-364.9,85.41],[-365.23,86.46],[-367.15,87.46],[-367.66,86.87],[-367.73,85.45],[-368.17,84.26],[-369.03,83.54],[-370.18,81.76],[-371.34,80.58],[-373.21,78.03],[-373.23,77.17],[-372.59,75.42],[-372.63,73.61],[-373.06,72.24],[-373.94,71.61],[-374.95,70.24],[-375.07,68.67],[-375.62,69.21],[-376.79,69.24],[-377.4,68.05],[-379.21,66.54],[-379.32,65.6],[-380.54,63.98],[-380.58,63.52],[-379.07,64.14],[-378.07,64],[-377.72,64.95],[-377.55,63.52],[-376.69,61.95],[-376.84,61.15],[-378.89,57.28],[-379.41,56.97],[-380.74,55.21],[-380.96,54.26],[-380.62,52.86],[-381.09,52.26],[-380.9,50.61],[-381.48,49.73],[-381.34,48.75],[-382,47],[-381.56,45.86],[-382.12,45.07]]]],cam:[[[[-302.61,127.17],[-301.97,125.08],[-302.42,124.11],[-300.63,121.15],[-295.5,121.09],[-295.41,119.83],[-296.27,119.37],[-296.59,118.58],[-297.64,117.96],[-299.36,116.43],[-297.72,116.43],[-297.73,114.17],[-290.62,114.04],[-290.69,121.69],[-289.33,121.66],[-288.15,122.12],[-288.15,121.38],[-286.66,122.2],[-289.56,124.62],[-290.22,124.92],[-290.51,125.74],[-290.28,126.75],[-291.03,127.52],[-291.75,127.57],[-291.75,128.23],[-293.97,129.87],[-293.93,130.26],[-296.02,129.54],[-298.21,129.58],[-299.15,129.34],[-300.94,128.41]]],[[[-290.62,114.04],[-290.54,113.42],[-289.26,113.4],[-288.23,111.43],[-287.36,111.29],[-287.55,111.75],[-286.7,111.76],[-286.54,112.67],[-287.12,114.74],[-286.84,115.1],[-287.14,116.41],[-287.14,118.63],[-288.07,120.03],[-288.59,120.22],[-289.33,121.66],[-290.69,121.69]]],[[[-266.26,123.75],[-267.77,123.95],[-269.03,124.78],[-270.6,125.14],[-271.66,125.64],[-273.01,125.04],[-273.49,125.31],[-274.9,127.49],[-276.47,129.08],[-277.55,128.35],[-278.66,129.51],[-280.29,129.64],[-280.11,131.38],[-280.92,131.78],[-281.45,132.72],[-282.59,132.82],[-283.28,131.4],[-284.61,131.28],[-284.29,129.65],[-286.08,129.04],[-287.26,129.62],[-287.54,129.13],[-288.91,128.6],[-289.78,127.83],[-291.03,127.52],[-290.28,126.75],[-290.51,125.74],[-290.22,124.92],[-289.56,124.62],[-286.66,122.2],[-286.27,122.3],[-285.28,121.55],[-284.27,121.39],[-283.72,121.83],[-282.93,121.62],[-281.41,121.83],[-279.23,121.62],[-277.02,120.61],[-275.8,120.94],[-273.81,120.44],[-272.11,121.05],[-270.93,120.88],[-268.87,122.23],[-269.69,121.98],[-268.74,123.08],[-268.33,122.46],[-267.19,122.86]]],[[[-291.03,127.52],[-289.78,127.83],[-288.91,128.6],[-287.54,129.13],[-287.26,129.62],[-286.08,129.04],[-284.29,129.65],[-284.61,131.28],[-285.04,132.15],[-286.07,132.25],[-288.89,131.9],[-290.59,131.19],[-292.73,130.92],[-293.93,130.26],[-293.97,129.87],[-291.75,128.23],[-291.75,127.57]]],[[[-266.26,123.75],[-266.77,124.56],[-266.14,126.32],[-266.92,127.74],[-267.31,130.43],[-266.97,131.87],[-266.77,133.93],[-267.26,133.79],[-267.12,132.97],[-267.79,133.67],[-267.3,134.47],[-267.33,135.49],[-267.89,136.17],[-267.08,136.95],[-267.86,138.34],[-267.66,138.98],[-266.79,139.73],[-267.44,140.46],[-268.94,140.43],[-269.75,139.74],[-271.24,139.57],[-272.08,140.05],[-274.96,139.32],[-275.59,139.85],[-276.55,138.87],[-278.75,137.43],[-280.03,135.89],[-281.62,134.89],[-283.92,133.18],[-283.44,132.63],[-282.59,132.82],[-281.45,132.72],[-280.92,131.78],[-280.11,131.38],[-280.29,129.64],[-278.66,129.51],[-277.55,128.35],[-276.47,129.08],[-274.9,127.49],[-273.49,125.31],[-273.01,125.04],[-271.66,125.64],[-270.6,125.14],[-269.03,124.78],[-267.77,123.95]]],[[[-261.81,144.41],[-262.81,144.45],[-263.34,145.05],[-263.2,146.52],[-262.25,146.97],[-262.99,147.72],[-262.64,148.78],[-263.28,149.36],[-262.58,150.22],[-263.72,149.26],[-263.98,148.39],[-265.32,148.06],[-264.46,149.13],[-265.55,149.07],[-266.42,148.51],[-265.96,147.75],[-266.15,146.89],[-267.32,146.07],[-270.66,144.93],[-270.96,143.98],[-273.36,142.79],[-272.87,143.67],[-271.67,144.34],[-272.55,145.32],[-273.47,144.51],[-274.79,144.25],[-275.58,143.41],[-275.78,142.42],[-275.19,141.04],[-276.24,140.52],[-275.59,139.85],[-274.96,139.32],[-272.08,140.05],[-271.24,139.57],[-269.75,139.74],[-268.94,140.43],[-267.44,140.46],[-266.79,139.73],[-265.83,141.38],[-264.32,142.87],[-262.74,144.14]]],[[[-239.48,145.08],[-239.83,145.74],[-238.43,147.31],[-238.84,148.62],[-239.56,149.26],[-240.33,148.9],[-240.9,150.74],[-242.23,149.75],[-243.58,147.98],[-242.46,146.59],[-243.49,146.44],[-243.7,146.87],[-244.29,145.91],[-246.9,144.87],[-248.39,145.03],[-249.36,145.75],[-249.49,146.75],[-250.96,147.87],[-251.98,148.23],[-252.26,149.07],[-250.43,150.4],[-250.09,150.99],[-251.22,151.41],[-251.8,152.05],[-253.52,152.47],[-254.56,150.73],[-255.14,150.26],[-255.3,151.16],[-256.56,150.92],[-257.69,149.47],[-259.55,149.45],[-259.92,149.05],[-261.83,149.2],[-262.6,149.56],[-262.58,150.22],[-263.28,149.36],[-262.64,148.78],[-262.99,147.72],[-262.25,146.97],[-263.2,146.52],[-263.34,145.05],[-262.81,144.45],[-261.81,144.41],[-260.93,144.89],[-260.71,145.71],[-260.15,145.62],[-260.25,146.34],[-259.51,146.63],[-258.25,146.41],[-258.81,145.77],[-257.21,146.79],[-256.38,146.87],[-254.23,146.22],[-253.09,145.34],[-251.39,144.64],[-249.26,142.88],[-246.86,142.89],[-246.47,143.15],[-244.66,142.98],[-242.8,143.36]]],[[[-264.51,90.54],[-262.43,90.45],[-262.06,90.69],[-260.15,90.29],[-259.04,90.81],[-257.97,90.69],[-256.42,91.31],[-254.77,92.48],[-252.6,92.34],[-250.45,93.1],[-248.4,94.08],[-247.93,93.7],[-246.49,94.42],[-247.29,94.67],[-246.62,95.12],[-246.3,94.61],[-244.42,95.57],[-242.95,95.56],[-242.21,95.82],[-240.89,95.69],[-240.34,96.07],[-240.75,96.89],[-240.33,97.14],[-237.75,96.93],[-235.88,97.78],[-234.53,97.9],[-234.69,98.81],[-236.09,99.16],[-237.78,100.11],[-239.41,100.44],[-241.74,100.45],[-244.84,101.35],[-247.51,101.92],[-247.04,100.92],[-245.89,99.85],[-245.62,99.02],[-246.18,98.48],[-249.08,98.63],[-251.11,97.54],[-251.93,95.76],[-252.68,95.44],[-254.31,95.9],[-256.76,95.48],[-258.01,95.1],[-259.09,94.45],[-260.79,94.69],[-261.72,93.92],[-261.79,94.44],[-264.01,94.45],[-265.05,93.79],[-263.91,93.35],[-263.93,92.66],[-264.53,92.53],[-267.6,92.81],[-269.77,94.93],[-271.8,95.41],[-272.08,96.28],[-273.78,97.11],[-273.83,96.48],[-275.04,96.99],[-275.2,96.73],[-273.22,95.84],[-273.45,94.61],[-272.38,93.34],[-269.6,91.85],[-267.48,91.34],[-265.48,90.53]]],[[[-266.5,97.29],[-267.53,97.91],[-268.34,97.88],[-268.03,97.35],[-268.52,96.59],[-268.23,95.94],[-267.2,96.05]]],[[[-223.71,104.96],[-223.94,103.77],[-225.05,102.96],[-224.2,102.23],[-224.66,101.28],[-224.22,100.59],[-225.18,98.37],[-224.5,97.49],[-223.27,97.42],[-222.28,96.92],[-220.97,97.2],[-220.23,97.04],[-218.97,97.31],[-218.36,97.02],[-217.2,98.29],[-215.68,97.81],[-215.56,98.3],[-216.61,98.53],[-216.6,98.9],[-213.79,98.74],[-212.89,98.87],[-211.31,99.68],[-211.52,100.54],[-212.35,101.57],[-213.35,101.04],[-216.52,101.66],[-217.9,102.78],[-218.98,103.18],[-219.72,102.85],[-221.1,103.42],[-221.22,104.29],[-221.95,106.19],[-222.96,105.89]]],[[[-225.18,98.37],[-224.22,100.59],[-224.66,101.28],[-224.2,102.23],[-225.05,102.96],[-223.94,103.77],[-223.71,104.96],[-224.97,104.46],[-226.64,104.85],[-228.01,105.4],[-230.02,105.4],[-231.35,105.92],[-231.76,106.6],[-234.33,105.43],[-234.1,104.67],[-233.53,104.41],[-231.01,104.49],[-227.91,104.23],[-226.43,102.94],[-228.51,101.74],[-228.4,100.2],[-229.84,99.79],[-231.16,99.86],[-231.02,99.02],[-229.44,98.4],[-228.52,98.33],[-226.84,98.62]]]],nld:[[[[64.98,64.86],[58.57,64.68],[56.91,64.41],[55.13,63.6],[53.36,60.07],[53.59,58.8],[56.56,55.44],[57.03,52.44],[59.29,47.35],[59.52,45.26],[58.57,43.8],[57.03,42.98],[52.29,41.43],[50.03,39.33],[49.09,37.41],[48.02,36.86],[46.48,37.5],[42.56,38.23],[39.36,37.22],[35.56,33.65],[34.26,28.06],[33.31,27.14],[30.46,30.45],[27.26,30.63],[26.43,30.17],[26.08,28.06],[24.3,26.04],[20.26,29.71],[18.72,29.62],[16.82,28.25],[15.88,26.87],[13.86,27.7],[11.96,29.35],[12.67,32.56],[11.61,33.11],[9.35,32.83],[6.74,31.55],[3.9,30.72],[-.49,28.52],[-6.54,30.36],[-10.81,28.15],[-14.25,27.97],[-16.51,26.23],[-18.76,23.38],[-17.1,21.45],[-15.56,20.8],[-9.15,20.43],[-4.41,21.63],[4.01,27.88],[6.15,27.79],[8.4,27.05],[7.22,25.31],[5.08,24.48],[2,22.83],[-.49,20.43],[5.32,19.7],[4.49,18.5],[3.78,16.38],[-2.39,9.08],[-1.32,7.04],[.22,2.78],[2.12,-.75],[3.66,-1.67],[6.27,-4.18],[11.72,-11.64],[15.28,-17.71],[17.89,-24.83],[21.69,-44.81],[22.87,-48.22],[24.65,-52.01],[27.02,-51.25],[28.57,-50.21],[34.26,-53.05],[44.1,-60.47],[46.95,-66.96],[49.8,-69.92],[61.07,-75.86],[67.23,-77.58],[76.84,-78.06],[83.84,-79.12],[92.14,-79.5],[95.34,-75.86],[97.12,-73.17],[100.09,-71.74],[104.71,-70.69],[104.36,-65.43],[104.48,-55.14],[104.12,-53.34],[101.99,-48.97],[99.85,-41.31],[99.26,-36.21],[98.66,-35.18],[89.89,-35.27],[88.7,-34.33],[88.94,-31.97],[87.99,-29.62],[88.35,-27.93],[89.89,-26.05],[92.62,-24.83],[97.12,-24.93],[99.38,-21.55],[98.78,-15.37],[97.48,-12.1],[93.45,-8.37],[89.89,-6.33],[89.06,-5.39],[88.82,-2.98],[91.67,0],[90.72,2.23],[89.65,3.71],[82.3,6.77],[79.21,6.49],[76.96,8.34],[75.06,6.86],[70.67,5.28],[69.13,5.84],[68.18,6.77],[65.45,7.79],[63.56,9.45],[63.56,11.58],[67,17.12],[68.18,18.22],[68.18,20.34],[71.62,26.13],[71.62,30.26],[70.67,33.2],[67.71,40.06],[67.94,42.43],[69.72,43.25],[69.49,44.16],[63.91,48.9],[63.2,49.72],[60.95,49.44],[60.83,51.54],[61.78,52.72],[63.79,53.26],[65.45,54.44],[66.88,56.8]]],[[[6.74,31.55],[6.27,33.56],[5.08,35.76],[.69,38.87],[-3.93,40.97],[-6.19,40.7],[-7.85,39.6],[-8.68,38.5],[-11.17,37.41],[-14.49,36.86],[-18.05,39.14],[-19.35,38.96],[-21.13,36.58],[-22.08,32.01],[-19.59,31.18],[-14.13,30.81],[-9.98,32.46],[-4.53,33.2],[-.26,31],[3.07,32.92]]],[[[76.25,-83.35],[71.62,-81.42],[70.79,-82.39],[74.82,-83.54]]],[[[62.96,-80.46],[56.44,-79.6],[54.19,-80.27],[53.83,-80.85],[55.61,-81.23],[61.18,-81.33]]],[[[35.92,-72.12],[29.75,-68.1],[29.28,-68.68],[33.19,-72.22]]],[[[43.04,-76.43],[39.95,-75.95],[38.53,-76.72],[46,-78.93],[50.63,-79.6],[51.46,-79.31]]],[[[28.57,-59.04],[25.25,-55.14],[23.23,-56.28],[22.75,-57.14],[23.7,-60.19],[28.57,-65.24]]],[[[-2.39,12.87],[.93,15.73],[1.76,17.67],[-2.27,18.77],[-6.66,15.27],[-9.51,16.1],[-10.57,14.44],[-10.57,13.33],[-7.61,12.5]]],[[[89.41,-87.29],[86.45,-87.1],[87.28,-88.55],[90.12,-89.7],[91.67,-89.7]]]],nei:[[[[6.74,31.55],[12.67,32.56],[11.96,29.35],[15.88,26.87],[20.26,29.71],[24.3,26.04],[27.26,30.63],[30.46,30.45],[33.31,27.14],[35.56,33.65],[39.36,37.22],[42.56,38.23],[48.02,36.86],[52.29,41.43],[57.03,42.98],[59.52,45.26],[56.56,55.44],[53.36,60.07],[55.13,63.6],[64.98,64.86],[73.04,72.89],[70.79,75.51],[71.98,77.93],[76.48,80.36],[77.2,87.36],[71.03,91.74],[69.13,97.46],[64.5,95.05],[60.83,99.42],[56.8,107.78],[56.2,113.46],[61.3,121.78],[58.34,127.25],[48.97,128.57],[41.49,120.1],[32.48,114.97],[27.97,114.53],[27.02,108.05],[25.36,105.74],[27.74,96.66],[26.31,95.76],[22.64,98.71],[20.98,103.52],[17.3,105.65],[11.49,106.45],[3.9,104.5],[5.67,98.8],[3.78,96.3],[5.08,91.03],[.81,87.09],[-8.91,86.01],[-11.64,86.91],[-12.95,80.09],[-24.57,76.23],[-25.88,69.47],[-30.03,63.41],[-38.92,66.94],[-44.5,61.7],[-47.46,56.44],[-46.75,54.17],[-49.24,46.8],[-34.89,37.95],[-26.23,33.38],[-22.08,32.01],[-21.13,36.58],[-18.05,39.14],[-14.49,36.86],[-3.93,40.97],[5.08,35.76]]],[[[181.33,227.46],[170.07,220.25],[160.1,221.01],[157.26,218.04],[155.12,218.8],[151.45,215.57],[147.89,215.57],[144.45,219.4],[149.55,222.54],[144.8,224.24],[137.69,223.39],[134.25,224.92],[121.2,225.17],[118.47,224.07],[115.63,220.16],[115.98,215.23],[117.76,208.76],[117.4,200.98],[118.47,196.35],[121.44,190.26],[125.83,172.58],[135.79,160.08],[135.55,155.73],[131.16,153.81],[118.35,151.28],[113.02,146.74],[104.71,148.66],[98.9,148.23],[98.19,145.34],[94.63,143.94],[89.41,146.3],[84.19,138.24],[82.89,134.47],[80.28,132.09],[76.6,131.57],[78.62,121.78],[81.23,118.6],[81.35,113.99],[75.89,111.96],[69.84,104.94],[69.13,97.46],[71.03,91.74],[77.2,87.36],[76.48,80.36],[71.98,77.93],[70.79,75.51],[73.04,72.89],[64.98,64.86],[66.88,56.8],[61.78,52.72],[60.95,49.44],[63.2,49.72],[69.49,44.16],[67.71,40.06],[71.62,30.26],[71.62,26.13],[63.56,11.58],[63.56,9.45],[70.67,5.28],[76.96,8.34],[89.65,3.71],[91.67,0],[88.82,-2.98],[89.06,-5.39],[97.48,-12.1],[99.38,-21.55],[97.12,-24.93],[89.89,-26.05],[87.99,-29.62],[89.89,-35.27],[98.66,-35.18],[101.99,-48.97],[104.48,-55.14],[104.71,-70.69],[99.97,-75.86],[101.75,-85.85],[104.95,-91.34],[107.56,-92.79],[118.95,-93.66],[131.4,-93.27],[136.62,-85.18],[134.72,-80.94],[139.23,-79.69],[142.08,-88.64],[147.41,-83.54],[147.41,-76.91],[148.84,-85.85],[147.77,-92.21],[148.48,-98.3],[151.56,-103.63],[160.7,-101.4],[170.9,-102.57],[174.69,-100.14],[183.35,-88.26],[184.89,-88.26],[174.34,-102.66],[171.25,-104.51],[163.31,-106.45],[160.93,-110.63],[161.05,-125.27],[156.78,-128.21],[152.39,-127.13],[152.51,-133.02],[162.48,-136.95],[162.71,-140.99],[160.1,-144.15],[153.58,-155.43],[153.22,-161.79],[160.93,-161.39],[175.29,-156.22],[184.42,-159],[188.45,-157.32],[193.43,-154.74],[197.7,-148.69],[197.94,-143.36],[192.72,-137.25],[201.74,-138.13],[203.99,-133.61],[208.85,-135.28],[221.07,-128.41],[230.44,-131.94],[232.1,-126.35],[230.2,-120.77],[223.68,-114.82],[227.24,-110.34],[233.4,-111.11],[243.13,-107.52],[245.15,-108.59],[253.09,-116.96],[256.18,-118.72],[266.61,-120.09],[281.92,-136.95],[296.86,-133.71],[300.77,-126.45],[310.62,-118.52],[319.75,-119.21],[322.95,-111.7],[324.38,-102.37],[329.6,-97.63],[337.31,-95.5],[338.61,-85.85],[342.52,-70.78],[340.98,-60.95],[338.49,-56.66],[333.39,-51.53],[333.04,-48.5],[337.19,-43.29],[345.73,-35.83],[349.17,-29.53],[347.03,-20.43],[352.01,-12.2],[352.01,-6.98],[353.56,-5.49],[351.06,3.99],[348.57,7.88],[353.2,18.77],[352.73,24.3],[358.66,27.51],[362.33,38.59],[360.55,46.9],[355.45,59.25],[352.61,61.51],[349.05,59.43],[349.4,56.35],[345.49,51.35],[339.32,49.9],[337.19,51.72],[340.98,57.17],[335.41,59.07],[325.44,64.32],[313.23,67.84],[311.45,71.81],[308.25,71.54],[303.74,73.88],[301.84,77.39],[296.39,78.38],[294.01,82.7],[288.08,81.44],[280.97,83.41],[277.88,85.66],[272.07,94.33],[267.33,87.63],[265.9,89.86],[269.82,98.62],[272.07,101.47],[278,105.92],[279.78,109.03],[275.75,117.01],[279.42,122.05],[283.69,131.13],[289.74,137.8],[293.06,137.72],[300.54,146.39],[307.06,151.37],[310.38,156.6],[313.94,156.43],[318.45,160.61],[322.72,166.08],[321.77,175],[318.09,178.2],[311.92,175.26],[310.97,176.12],[309.31,184.67],[306.47,187.77],[298.52,190.52],[289.74,196.18],[287.96,200.38],[294.37,209.52],[294.37,213.53],[292.47,217.78],[296.98,218.89],[297.69,221.01],[296.39,229.66],[291.88,228.3],[288.68,225.51],[288.32,221.78],[285.47,220.33],[278.83,221.95],[274.92,219.4],[269.82,217.95],[268.99,222.79],[253.57,224.58],[242.89,229.24],[239.81,232.28],[229.37,233.55],[225.81,227.63],[218.7,226.27],[211.22,226.61],[210.28,232.62],[207.31,237.69],[203.04,239.37],[203.63,235.24],[199.24,233.8],[198.18,229.91],[188.81,224.92],[185.49,227.37]]],[[[319.28,-132.14],[319.16,-126.45],[315.48,-129.58],[311.69,-129.58],[309.55,-124.59],[307.89,-124.39],[302.08,-128.9],[301.01,-132.92],[301.72,-141.29],[303.74,-146.62],[306.94,-149.98],[309.79,-150.08],[312.04,-145.33],[316.79,-143.16],[317.97,-140.79],[315.01,-136.76]]],[[[335.76,-107.81],[335.88,-103.34],[326.39,-103.83],[326.28,-110.43],[323.07,-113.94],[323.07,-117.74]]],[[[239.33,-134.1],[234.23,-134],[230.32,-136.85],[232.81,-140.7],[237.67,-138.82]]],[[[141.25,-155.13],[140.89,-162.09],[144.45,-170.66],[143.62,-161.59],[151.92,-161.09],[150.97,-159.6],[142.55,-158.61]]],[[[150.5,-150.87],[146.11,-149.68],[144.92,-152.36],[147.89,-153.64]]]]},places:{can:{halifax:[-225.95,-9.71],toronto:[-267.87,2.08],montreal:[-253.09,-7.75],vancouver:[-376.25,-31.88],calgary:[-354.37,-31.85],winnipeg:[-314.2,-22.21],quebec:[-251.04,-20.88],sudbury:[-273.16,-10.26],saskatoon:[-335.91,-34.3],leamington:[-271.82,6.03],label:[-318.86,-51.67]},usa:{newyork:[-252.02,12.63],houston:[-313.74,63.03],miami:[-263.29,74.44],chicago:[-290.26,15.24],sanfrancisco:[-388.25,19.31],boston:[-246.32,3.6],iowa:[-307.32,12.84],kansas:[-322.69,29.3],detroit:[-279.1,11.94],neworleans:[-298.35,59.87],texas:[-330.86,51.73],losangeles:[-380.16,35.91],label:[-322.37,25.03]},mex:{veracruz:[-318.89,107.83],cdmx:[-329.82,105.13],monterrey:[-331.51,81.16],queretaro:[-334.53,98.21],guadalajara:[-345.24,99.51],tijuana:[-379.22,47.57],sonora:[-364.17,59.64],chihuahua:[-349.58,67.28],puebla:[-324.08,111.18],yucatan:[-291.83,103.66],sinaloa:[-355.2,80.72],label:[-338.31,91.27]},nld:{rotterdam:[10.87,2.67],maasvlakte:[1.98,2.14],amsterdam:[28.99,-20.95],westland:[7.25,-1.07],denhaag:[10.21,-5.89],bollen:[17.46,-16.1],alkmaar:[25.04,-34.48],flevo:[50.41,-27.98],friesland:[57,-60.67],groningen:[85,-66.17],twente:[88.3,-17.18],utrecht:[36.24,-5.36],eindhoven:[47.11,28.18],kinderdijk:[21.09,6.41],zeeland:[-5.6,25.54],veluwe:[60.29,-11.8]}},ranges:{rockies:[[-383.83,-81.72,6],[-378.03,-63.54,7],[-369.68,-47.16,8],[-362.23,-35.18,9],[-358.05,-21.76,8],[-352.4,-5.11,7],[-348.03,8.85,7],[-343.51,20.48,8.5],[-344.53,33.33,6]],coast:[[-381.91,-53.83,5],[-378.19,-39.76,6.5],[-375.12,-25.66,6],[-380.87,-10.36,5],[-382.59,18.35,7],[-382.11,26.52,6]],appal:[[-245.9,-3.54,2.6],[-255.15,9.7,2.2],[-263.96,24.98,2.8],[-274.35,38.65,3]],smocc:[[-358.18,60.77,4.5],[-354.03,73.35,5.5],[-348.9,87.5,5],[-345.8,94.93,4]],smori:[[-330.51,86.23,4],[-328.63,94.62,4.4],[-324.3,102.27,3.8]]},boxNA:[-480,-190,-160,230],boxNL:[-48,-97,122,73],rangeNA:14,rangeNL:8};var ot=1.1,xr=(i,e,t)=>{let n=!1;for(let s of i)for(let r of s)for(let a=0,o=r.length-1;a<r.length;o=a++)r[a][1]>t!=r[o][1]>t&&e<(r[o][0]-r[a][0])*(t-r[a][1])/(r[o][1]-r[a][1])+r[a][0]&&(n=!n);return n};function M2(i,e){let t=i.map(s=>{let r=new jt(s[0].map(([a,o])=>new de(a,-o)));return r.holes=s.slice(1).map(a=>new bi(a.map(([o,l])=>new de(o,-l)))),r}),n=new Sn(t,{depth:e+.8,bevelEnabled:!0,bevelThickness:.3,bevelSize:.28,bevelOffset:-.28,bevelSegments:1});return n.rotateX(-Math.PI/2),n.translate(0,-1.1,0),n}var fi=[],pt=ys(5),yc={agri(i,e){for(let t=0;t<4;t++){let n=(t-1.5)*1.15;i.box(4.6,.9,1.1,"#8fcfc6",0,0,n).gable(4.6,.55,1.12,"#b5e0d6",0,.9,n);for(let s=0;s<6;s++)i.box(.05,.95,1.16,B.white,-2.3+s*.92,0,n);e.box(4.3,.1,.8,"#fff",0,.93,n)}for(let t=0;t<5;t++)i.box(4.8,.14,.5,t%2?"#3f8f5b":"#8cc06a",0,0,3.2+t*.62)},energy(i,e,t){for(let[n,s,r]of[[-1.6,-1,1],[.8,.6,1.2],[2.6,-1.8,.9]])i.at(n,0,s,0,r,()=>Xu(i,5.2,2.3,-.6));for(let n=0;n<3;n++)for(let s=0;s<4;s++)i.at(-2.6+s*1.2,.35,2.4+n*.95,0,1,()=>i.add(new on(1.05,.06,.7),"#1f4e79",0,0,0,.5).box(.06,.4,.06,B.steel,0,-.35,0))},industry(i,e){for(let t=0;t<4;t++){let n=(t-1.5)*1.2;i.box(1.18,1.5,3,B.cream,n,0,0);let s=new jt([[-.59,0],[.59,0],[-.59,.85]].map(a=>new de(...a))),r=new Sn(s,{depth:3,bevelEnabled:!1});r.translate(0,0,-1.5),i.add(r,B.red,n,1.5,0),e.box(.8,.3,.04,"#fff",n,.8,1.51)}for(let t of[-.8,.3])i.cyl(.3,.22,4.2,B.brick,3.1,0,t).cyl(.235,.23,.4,B.white,3.1,3.4,t);i.box(1.6,.9,1.4,B.steel,3,0,1.6)},trade(i,e){vr(i,0,0),vr(i,0,2.6),qu(i,2.6,-.6,4,5),e.box(.2,.2,.2,"#fff",-2.6,4.1,0).box(.2,.2,.2,"#fff",-2.6,4.1,2.6)},water(i,e){for(let[t,n,s]of[[-1.7,-.6,1.25],[1.1,-1,1.25],[-.4,1.7,1.05]])i.cyl(s,s,.6,B.white,t,0,n,22).cyl(s*.86,s*.86,.06,"#2aa7b8",t,.58,n,22).box(s*1.8,.1,.12,B.ink,t,.66,n,.6).cyl(.12,.12,.3,B.red,t,.6,n,8);i.cyl(.16,.16,2.8,B.white,2.7,0,1.2,10).cyl(.35,1.05,.9,"#3aa0c0",2.7,2.6,1.2).cyl(1.05,1.05,.5,B.white,2.7,3.5,1.2).cone(1.1,.5,B.red,2.7,4,1.2,14)},health(i,e){i.box(3.4,2.4,1.6,B.white,0,0,-.6).box(1.5,3.4,1.5,B.white,-1.4,0,1).box(1.52,.5,1.52,B.teal,-1.4,3,1).box(3,1,1.7,B.glass,.9,0,1);for(let t=0;t<3;t++)i.box(3.44,.28,1.64,"#5fb3b3",0,.45+t*.7,-.6),e.box(3.1,.16,.03,"#fff",0,.5+t*.7,.23);i.box(.9,.3,.06,B.teal,-1.4,2.1,1.77).box(.3,.9,.06,B.teal,-1.4,1.8,1.77)},tech(i,e){i.box(3.8,.45,3.8,B.ink,0,0,0).box(2.5,.3,2.5,B.teal,0,.45,0).box(1.3,.35,1.3,B.sun,0,.75,0);for(let t=0;t<7;t++){let n=(t-3)*.52;for(let s of[1,-1])i.box(.8,.12,.2,B.sun,s*2.2,.1,n).box(.2,.12,.8,B.sun,n,.1,s*2.2)}e.box(1,.05,1,"#fff",0,1.1,0),i.cyl(.1,.04,4,B.white,2.9,0,-2.6,8).box(.7,.08,.7,B.red,2.9,2.6,-2.6).cyl(.1,.5,.3,B.cream,2.9,3,-2.6),e.box(.16,.16,.16,"#fff",2.9,4,-2.6)}};function Xu(i,e,t,n){i.cyl(.13,.07,e,B.white,0,0,0,10).box(.5,.22,.22,B.white,0,e-.08,0,n);let s=new P(Math.cos(n)*-.32,e+.03,Math.sin(n)*.32).applyMatrix4(i.m),r=new P().setFromMatrixScale(i.m).x;fi.push([s.x,s.y,s.z,n+Math.PI,t*r,1+pt()*.5,0])}function Mc(i,e=B.brick){i.facet(new Yn(.42,.75,2,8),e,0,1,0).cyl(1,1,.1,B.cream,0,.75,0,16).facet(new Jn(.47,8,4,0,7,0,1.6),B.ink,0,2,0).box(.3,.5,.05,B.white,0,.1,.7);let t=new P(-.55,2.12,0).applyMatrix4(i.m),n=new P().setFromMatrixScale(i.m).x;fi.push([t.x,t.y,t.z,Math.PI,1.65*n,.55,1])}function vr(i,e,t){for(let n of[-1,1])for(let s of[-.6,.6])i.box(.16,2.6,.16,B.red,e+n*.8,0,t+s);i.box(1.8,.2,1.4,B.red,e,2.5,t).box(5.6,.2,.22,B.red,e-.7,3.3,t-.25).box(5.6,.2,.22,B.red,e-.7,3.3,t+.25).box(.14,1.7,.14,B.red,e+.4,2.6,t),i.beam(e+.4,4.3,t,e-3.3,3.4,t,.06,B.ink).beam(e+.4,4.3,t,e+2,3.4,t,.06,B.ink).box(.5,.4,.5,B.white,e-1.5,2.95,t).box(.03,1.1,.03,B.ink,e-2.4,2.2,t).box(.42,.3,.9,B.sun,e-2.4,1.9,t)}function qu(i,e,t,n,s){let r=[B.red,B.sun,B.teal,B.cream,B.deep,B.pink];for(let a=0;a<n;a++)for(let o=0;o<s;o++)for(let l=0;l<1+pt()*3;l++)i.box(.95,.36,.4,r[Math.floor(pt()*6)],e+a*1.02-1,l*.37,t+o*.46)}function tn(i,e,t,n,s,r=.1){for(let a=0;a<e;a++){let o=pt()*7,l=Math.sqrt(pt())*t,c=n*(.25+.75*pt())*(1-l/t*.65),h=.5+pt()*.55,d=Math.cos(o)*l,u=Math.sin(o)*l,f=s[Math.floor(pt()*s.length)];i.box(h,c,h*(.8+pt()*.4),f,d,0,u),pt()<.4&&i.box(h*.6,c*.18,h*.6,f,d,c,u)}}function Bo(i,e,t,n,s,r,a,o=ot){let c=[],h=(g,_,y)=>Array.from({length:7},(A,b)=>{let E=(b+pt()*.5)/7*6.283,w=g*(1-y+pt()*2*y);return[Math.cos(E)*w,_*(1-y*.4+pt()*y*.8),Math.sin(E)*w]}),d=h(s,0,.12),u=h(s*.42,n*.58,.16),f=[s*(pt()-.5)*.15,n,s*(pt()-.5)*.15],m=[],S=[];for(let g=0;g<7;g++){let _=(g+1)%7;m.push(...d[g],...u[g],...d[_],...d[_],...u[g],...u[_]),(a?S:m).push(...u[g],...f,...u[_])}for(let[g,_]of[[m,r],[S,a]])if(g.length){let y=new St;y.setAttribute("position",new it(g,3)),y.computeVertexNormals(),i.add(y,_,e,o,t)}}function Ni(i,e,t,n,s,r,a=()=>!0){for(let o=0;o+1<e.length;o++){let[l,c]=[e[o],e[o+1]],h=Math.hypot(c[0]-l[0],c[1]-l[1]),d=Math.max(1,Math.round(h/t));for(let u=0;u<d;u++)for(let f=0;f<2;f++){let m=(u+pt()*.8)/d,S=(l[2]+(c[2]-l[2])*m)*(f?.45+pt()*.3:.7+pt()*.4),g=f?(pt()<.5?-1:1)*(2.5+pt()*2.5):(pt()-.5)*2,_=l[0]+(c[0]-l[0])*m+g,y=l[1]+(c[1]-l[1])*m+(pt()-.5)*2;(!n||xr(n,_,y))&&a(_,y)&&Bo(i,_,y,S,S*.72+.8,s,S>4.2?r:null)}}}function Yu(i,e){let t={group:new Dt,countries:{},pins:[],spin:fi},n=Di.land,s=Di.places,r=(X,ne,q,ce,Pe,ve,ze,Ge)=>{let J=new Dt,re=[],ue=qt({land:{tex:Ge.tex,box:Ge.box,sand:ve,vary:Pe,snow:ze}});re.push(ue);let we=new gt().add(M2(ne,q),ce).mesh(ue);J.add(we),t.group.add(J);let fe={g:J,mats:re,add(Ve,Ne){let $e=qt(Ne);re.push($e);let Ke=Ve.mesh($e);return J.add(Ke),Ke},light(Ve){J.add(new _t(Ve.geo(),Li("#ffcf78",.8)))}};return t.countries[X]=fe,fe},a=r("nld",n.nld,ot,"#79b36a","#a9c96b","#f3dca0",-1,i.nl);r("nei",n.nei,.7,"#8fae8b","#a3b893","#e3d3a4",-1,i.nl);let o=new gt,l=new gt,c=new gt,h=[B.red,B.sun,B.pink,"#f4f0e0","#d4356a","#e8772e"];for(let[X,ne,q,ce]of[["bollen",1.25,9,9],["flevo",1.5,11,10],["alkmaar",1.1,7,7]])o.at(s.nld[X][0],ot,s.nld[X][1],.35,1,()=>{for(let Pe=0;Pe<ce;Pe++)xr(n.nld,s.nld[X][0]+(Pe-ce/2)*ne*.9,s.nld[X][1])&&o.box(ne*.82,.22,q,h[Pe%6],(Pe-ce/2)*ne,0,0)});o.at(s.nld.maasvlakte[0]+2,ot,s.nld.maasvlakte[1]+1,0,.8,()=>{vr(o,0,0),vr(o,0,2.4),vr(o,0,-2.4),qu(o,3,-2,5,9)}),o.at(s.nld.westland[0]+2,ot,s.nld.westland[1]-3,.4,.62,()=>{yc.agri(o,l),o.at(5.4,0,0,0,1,()=>yc.agri(o,l))});for(let[X,ne,q]of[[0,0,1.25],[2.6,1.8,1.05],[5.2,3.4,1.15],[1,5,1]])o.at(s.nld.kinderdijk[0]-3+X,ot,s.nld.kinderdijk[1]+ne,0,q,()=>Mc(o,q>1.1?B.brick:"#5b7f4e"));o.at(s.nld.bollen[0]-1,ot,s.nld.bollen[1]-7.4,0,1.3,()=>Mc(o,"#f4ead2")),o.at(s.nld.friesland[0]-6,ot,s.nld.friesland[1]+6,0,1.4,()=>Mc(o,B.brick));for(let X=0;X<9;X++){let ne=-11+X%3*5.4+Math.floor(X/3)*1.6,q=-17-Math.floor(X/3)*7;o.at(ne,.1,q,0,1.25,()=>{o.cyl(.3,.3,.9,B.sun,0,-.5,0,10),Xu(o,5.4,2.5,-.35)})}let[d,u]=s.nld.rotterdam;o.at(d+1.2,ot,u+1.6,-.25,1.15,()=>{o.box(8,.18,.7,B.white,0,.7,0).beam(-1.3,0,0,-.6,3,0,.34,B.white).beam(-.6,3,0,-1.5,5.2,0,.3,B.white);for(let X=0;X<7;X++)o.beam(-1.45,5-X*.13,0,.6+X*.52,.8,0,.035,B.white);o.beam(-1.5,5.1,0,-3.6,.8,0,.06,B.white),o.box(9,.05,2.4,"#2a8aa0",0,.02,0)}),c.at(d+2.4,ot,u-2.4,0,1,()=>tn(c,15,2.6,4.6,[B.white,B.steel,B.cream,"#c9d8d6"])),c.at(d+6.5,ot,u+.6,0,1,()=>tn(c,9,1.8,3.6,[B.white,B.steel,B.red]));let f=[B.brick,"#7d3b2c",B.ink,"#c98a4b",B.cream,"#46614f"];for(let X=0;X<3;X++)for(let ne=0;ne<9;ne++){let q=1.1+pt()*.8,ce=f[Math.floor(pt()*6)],Pe=s.nld.amsterdam[0]-1+ne*.62,ve=s.nld.amsterdam[1]-2+X*1.9;c.box(.6,q,1,ce,Pe,ot,ve),o.gable(1,.55,.6,"#8b3a2a",Pe,ot+q,ve,Math.PI/2).box(.44,.5,.05,B.white,Pe,ot+q-.35,ve+.5)}for(let X=0;X<2;X++)o.box(7,.06,.6,"#2a8aa0",s.nld.amsterdam[0]+1.4,ot,s.nld.amsterdam[1]-1.05+X*1.9);c.at(s.nld.utrecht[0],ot,s.nld.utrecht[1],0,1,()=>tn(c,12,2.4,2.4,f)),c.at(s.nld.eindhoven[0],ot,s.nld.eindhoven[1],0,1,()=>tn(c,14,2.8,3,[B.white,B.steel,B.teal])),c.at(s.nld.denhaag[0]+2,ot,s.nld.denhaag[1]-2,0,1,()=>tn(c,10,1.8,3.4,[B.white,B.brick,B.steel])),a.add(o),a.add(c,{city:!0});let m=[],S=(X,ne,q,ce,Pe,ve=ot)=>{let ze=0,Ge=0;for(;ze<ne&&Ge++<ne*12;){let J=q[0]+pt()*(q[2]-q[0]),re=q[1]+pt()*(q[3]-q[1]);xr(X,J,re)&&(!Pe||Pe(J,re))&&(m.push([J,ve,re,ce*(.7+pt()*.7),X===n.can?1:X===n.usa?2:0]),ze++)}},[g,_]=s.nld.veluwe;S(n.nld,e?90:190,[g-10,_-9,g+12,_+11],.8),S(n.nld,e?50:120,[30,0,80,50],.7),a.light(l);let y=r("can",n.can,ot,"#2f7d6d","#57a183","#e9e2c0",1,i.na),A=r("usa",n.usa,ot,"#edb44b","#d9c25f","#fbe7b2",.8,i.na),b=r("mex",n.mex,ot,"#e2603f","#ee8a4a","#ffdf9e",0,i.na);r("cam",n.cam,.6,"#a9b89a","#bcc4a2","#e8dcb4",0,i.na);let E={can:{agri:[-334,-30],energy:[-249,-27],industry:[-279,-17],trade:[-226.6,-9.8],water:[-311,-24],health:[-256,-8.5],tech:[-352,-37]},usa:{agri:[-309,10],energy:[-333,49],industry:[-286,20],trade:[-315,62.5],water:[-294,57],health:[-249,5],tech:[-383,23]},mex:{agri:[-341.5,86.5],energy:[-364,58],industry:[-332.5,95],trade:[-321,105.6],water:[-292,104],health:[-346,65],tech:[-343,97.5]}},w={can:1.05,usa:1.05,mex:.86},p=[];for(let X of["can","usa","mex"]){let ne=t.countries[X];ne.marks={};for(let q in E[X]){let[ce,Pe]=E[X][q],ve=new Dt;p.push([ce,Pe,4.6]);let ze=new gt,Ge=new gt,J=fi.length;yc[q](ze,Ge),ve.position.set(ce,ot,Pe),ve.scale.setScalar(w[X]),ve.rotation.y=q==="trade"?{can:Math.PI,usa:-Math.PI/2,mex:Math.PI}[X]:.3;let re=qt();ne.mats.push(re);let ue=ze.mesh(re);ve.add(ue),Ge.parts.length&&ve.add(new _t(Ge.geo(),Li("#ffcf78",.8))),ne.g.add(ve),ne.marks[q]={g:ve,mt:re,base:w[X],pop:0,spin:[J,fi.length]};for(let we=J;we<fi.length;we++)fi[we].parent=ve;t.pins.push({c:X,s:q,pos:new P(ce,ot+5.2*w[X],Pe)})}}let x=(X,ne)=>!p.some(q=>Math.hypot(q[0]-X,q[1]-ne)<q[2]),C=Di.ranges,R=[...n.can,...n.usa];o=new gt,Ni(o,C.rockies,3.6,n.can,"#54707a","#fbfdfb",x),Ni(o,C.coast,3.4,n.can,"#456a68","#fbfdfb"),y.add(o),o=new gt,Ni(o,C.rockies,3.6,n.usa,"#b9744a","#fff7e6",x),Ni(o,C.coast,3.4,n.usa,"#a8703f","#fff7e6",x),Ni(o,C.appal,2.6,n.usa,"#8f9a4c"),A.add(o),o=new gt,Ni(o,C.smocc,4.2,n.mex,"#a83a35",null,x),Ni(o,C.smori,4,n.mex,"#b5463a",null,x),Bo(o,-328,111,5,3,"#7d3342","#fff3e2"),Bo(o,-331.4,109.6,4,2.6,"#8f3b40","#fff3e2");for(let X=0;X<90;X++){let ne=-352+X%10*.85,q=88+Math.floor(X/10)*.8;xr(n.mex,ne,q)&&x(ne,q)&&o.facet(new Zn(.3,.7,5),"#2f9d94",ne,ot+.3,q).facet(new Zn(.38,.4,5),"#1f8a8c",ne,ot+.16,q,0,.6)}b.add(o),o=new gt,o.at(-327.6,ot,103.6,0,.8,()=>tn(o,26,3,5,[B.cream,B.pink,B.white,"#f3b562",B.teal])),o.at(-333,ot,79,0,.8,()=>tn(o,14,2.2,4,[B.cream,B.white,B.sun])),b.add(o,{city:!0}),o=new gt;let U=["#8fae4a","#6f9a49","#d08c36","#f3cf72","#b9b24e"];for(let X=0;X<8;X++)for(let ne=0;ne<6;ne++){let q=-337+X*3.1,ce=20+ne*3.1;pt()<.82&&x(q,ce)&&o.cyl(1.36,1.36,.12,U[Math.floor(pt()*5)],q,ot-.02,ce,24)}for(let X=0;X<9;X++)for(let ne=0;ne<4;ne++){let q=-318+X*3.2,ce=3+ne*2.9-6;x(q,ce)&&xr(n.usa,q,ce)&&o.box(2.9,.1,2.6,U[Math.floor(pt()*5)],q,ot,ce)}A.add(o),o=new gt,o.at(-252.6,ot,12.4,0,1,()=>{tn(o,40,3.4,9,[B.ink,B.steel,B.cream,B.white,"#3b5f78",B.brick]),o.box(1.1,8,1.1,B.cream,.4,0,.6).box(.75,1.6,.75,B.cream,.4,8,.6).box(.14,1.8,.14,B.steel,.4,9.6,.6)}),o.at(-291,ot,13.4,0,1,()=>tn(o,14,2,6,[B.ink,B.steel,B.white])),o.at(-380,ot,36,0,1,()=>tn(o,16,2.6,4,[B.white,B.cream,B.pink])),o.at(-264.6,ot,73,0,1,()=>tn(o,9,1.5,3.4,[B.white,B.pink,B.glass])),o.at(-306,ot,58,0,1,()=>tn(o,12,2,4.6,[B.steel,B.white,B.ink])),A.add(o,{city:!0}),o=new gt,o.at(-268,ot,.6,0,1,()=>{tn(o,20,2.3,4.6,[B.white,B.steel,B.glass,B.ink]),o.cyl(.26,.1,7,B.white,.3,0,1.4,10).cyl(.3,.6,.4,B.red,.3,5,1.4).cyl(.6,.3,.35,B.white,.3,5.4,1.4)}),o.at(-376,ot,-30.5,0,1,()=>tn(o,12,1.7,4,[B.glass,B.white,B.steel])),y.add(o,{city:!0});let F=[[-287,-4.5,7,2,.12],[-283.6,9.5,1.7,5.6,-.05],[-275,2.2,2.8,3.8,.5],[-268.6,10.6,4.4,1.2,-.42],[-262,4.6,3.4,1.1,-.12],[-314,-31,1.7,5,.25],[-343,-73,5,1.7,-.4],[-352,-88,3.6,2.6,.2]];o=new gt;for(let[X,ne,q,ce,Pe]of F){let ve=new jt,ze=26;for(let J=0;J<ze;J++){let re=J/ze*6.283,ue=1+Math.sin(re*3+X)*.12+Math.sin(re*5+ne)*.07,we=Math.cos(re)*q*ue,fe=Math.sin(re)*ce*ue;J?ve.lineTo(we,fe):ve.moveTo(we,fe)}let Ge=new Ks(ve);Ge.rotateX(-Math.PI/2),o.add(Ge,"#1b7f9c",X,ot+.05,ne,0,Pe),p.push([X,ne,Math.max(q,ce)+.6])}{let X=o.mesh(qt({polygonOffset:!0,polygonOffsetFactor:-1}),!1);t.group.add(X)}let L=(X,ne,q,ce)=>X.some(Pe=>Math.hypot(Pe[0]-ne,Pe[1]-q)<ce),O=[...C.rockies,...C.coast];S(n.can,e?700:1500,[-400,-62,-205,4],1,(X,ne)=>x(X,ne)&&!L(O,X,ne,5)),S(n.usa,e?90:200,[-396,-14,-372,18],1,(X,ne)=>x(X,ne)&&!L(C.coast,X,ne,3)),S(n.usa,e?120:260,[-288,10,-240,52],.8,(X,ne)=>x(X,ne)&&Math.hypot(X+252,ne-12)>5);let G=new gt().cone(.62,1.5,"#fff",0,.25,0,6).cone(.46,1.1,"#fff",0,1,0,6,.5).box(.14,.3,.14,"#7a5a3c").geo(),K=new ct,H=["#1d5b4f","#2a6f58","#174a47","#3d8060"];for(let X of[0,1,2]){let ne=m.filter(Pe=>Pe[4]===X),q=qt(),ce=new ri(G,q,ne.length);X&&[y,A][X-1].mats.push(q),ne.forEach(([Pe,ve,ze,Ge],J)=>{ce.setMatrixAt(J,K.makeScale(Ge,Ge*(1+pt()*.4),Ge).setPosition(Pe,ve,ze)),ce.setColorAt(J,new Ze(H[J%4]))}),ce.castShadow=!0,ce.receiveShadow=!0,ce.frustumCulled=!1,(X?[y,A][X-1].g:t.group).add(ce)}let Q=X=>{let ne=new gt;if(X)for(let q=0;q<4;q++){let ce=q*Math.PI/2+.4;ne.add(new on(.03,1,.05).translate(0,.5,0),B.ink,0,0,0,ce).add(new on(.03,.74,.22).translate(.02,.6,.1),B.cream,0,0,0,ce)}else{for(let q=0;q<3;q++){let ce=new jt([[-.03,0],[.05,0],[.075,.2],[.015,1],[-.015,1]].map(ve=>new de(...ve))),Pe=new Sn(ce,{depth:.03,bevelEnabled:!1});Pe.rotateY(Math.PI/2),ne.add(Pe,B.white,0,0,0,q*2.0944)}ne.add(new Jn(.075,10,8),B.red)}return ne.geo()},V=qt({side:zt});t.rotors=[0,1].map(X=>{let ne=fi.filter(ce=>ce[6]===X),q=new ri(Q(X),V,ne.length);return q.castShadow=!0,q.frustumCulled=!1,q.userData.l=ne,t.group.add(q),q});let Y=new Ot,he=new Ot,ge=new P(1,0,0),Be=new P(0,1,0),$=new P,me=new P;return t.tick=X=>{for(let ne of t.rotors)ne.userData.l.forEach((q,ce)=>{Y.setFromAxisAngle(Be,-q[3]*0+q[3]).multiply(he.setFromAxisAngle(ge,X*q[5]+ce*1.7)),K.compose($.set(q[0],q[1],q[2]),Y,me.setScalar(q[4])),q.parent&&(q.parent.updateMatrixWorld(),K.premultiply(q.parent.matrixWorld)),ne.setMatrixAt(ce,K)}),ne.instanceMatrix.needsUpdate=!0},t}function Zu(){let i=new gt,e=ys(77),t=[[-122,-13,7],[-158,22,6],[-164,-14,8.5],[-172,34,7],[-178,-30,9],[-106,-28,5],[-136,44,6]];for(let[s,r,a]of t){let o=new cs(1,1),l=o.attributes.position,c={};for(let h=0;h<l.count;h++){let d=[0,1,2].map(m=>l.array[h*3+m].toFixed(2)).join(),u=c[d]??(c[d]=.72+e()*.55),f=l.getY(h)*u;l.setXYZ(h,l.getX(h)*u*a*.75,(f>0?Math.pow(f,.8):f*.4)*a,l.getZ(h)*u*a*.6)}o.computeVertexNormals(),i.add(o,"#e9f5f3",s,-.4,r,0,e()*6),i.facet(new cs(a*.16,0),"#d6ecec",s+a*.9,.1,r+a*.4)}return{mesh:i.mesh(qt()),tops:[[-128,9,8],[-136,15,2],[-126,11.5,-13],null,[-125,2.5,11],[-150,21,-16]].map(s=>s&&new P(...s))}}function Ju(){let i=new Dt,e=new gt;for(let[a,o,l,c]of[[0,0,2.6,4.4],[3,1.4,1.5,2.6],[-3,.8,1.8,2.8],[.8,3,1.1,2.4]])Bo(e,a,o,l,c,"#47616b",null,-.4);e.cyl(1.05,.85,2,B.white,0,1.4,0,18).cyl(.86,.76,1.7,B.red,0,3.4,0,18).cyl(.77,.67,1.7,B.white,0,5.1,0,18).cyl(.67,.58,1.6,B.red,0,6.8,0,18).cyl(.95,.95,.14,B.ink,0,8.4,0,18).cyl(.9,.9,.06,B.ink,0,8.9,0,18).cyl(.36,.36,.95,"#ffe9a8",0,8.5,0,12).cone(.75,.75,B.red,0,9.4,0,14).box(1.6,1.1,1.3,B.white,1.8,1.4,.6).gable(1.7,.6,1.5,B.red,1.8,2.5,.6),i.add(e.mesh(qt())),i.add(new _t(new gt().cyl(.4,.4,.8,"#fff",0,8.55,0).geo(),Li("#ffe9a0",1)));let t={value:0},n=new Zn(9,90,40,1,!0);n.translate(0,-45,0),n.rotateZ(Math.PI/2);let s=new Nt({uniforms:{...Ut,uB:t},transparent:!0,depthWrite:!1,blending:sr,side:zt,vertexShader:"varying float vL;varying vec3 vN,vV;void main(){vL=abs(position.x)/90.;vec4 w=modelMatrix*vec4(position,1.);vN=mat3(modelMatrix)*normal;vV=w.xyz-cameraPosition;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying float vL;varying vec3 vN,vV;uniform float uB;${Pi}void main(){float g=grain();float a=pow(abs(dot(normalize(vN),normalize(vV))),1.4);float b=pow(1.-vL,1.6)*a*uB;gl_FragColor=vec4(vec3(1.,.8,.42)*max(0.,b*(1.+g*.6)),1.);}`}),r=new Dt;for(let a of[Math.PI]){let o=new _t(n,s);o.rotation.y=a,r.add(o)}return r.position.y=8.95,r.rotation.z=-.05,i.add(r),i.userData={beams:r,uB:t},i}function $u(i){let e=new Dt;e.userData.r=[];for(let{pts:t,main:n}of i){let s=new os(t.map(m=>new P(m[0],.55,m[1]))),r=160,a=s.getLength(),o=[],l=[],c=[],h=.85;for(let m=0;m<=r;m++){let S=s.getPointAt(m/r),g=s.getTangentAt(m/r);o.push(S.x-g.z*h,S.y,S.z+g.x*h,S.x+g.z*h,S.y,S.z-g.x*h),l.push(m/r*a,0,m/r*a,1),m<r&&c.push(m*2,m*2+1,m*2+2,m*2+1,m*2+3,m*2+2)}let d=new St;d.setAttribute("position",new it(o,3)),d.setAttribute("uv",new it(l,2)),d.setIndex(c);let u={uDraw:{value:0},uOn:{value:1},uFlow:{value:1},uFade:{value:1}},f=new _t(d,new Nt({uniforms:{...Ut,...u,uLen:{value:a}},transparent:!0,side:zt,depthWrite:!1,vertexShader:"varying vec2 vU;void main(){vU=uv;vec3 p=position;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 vU;uniform float uFade,uTime,uDraw,uOn,uFlow,uLen;void main(){float d=fract((vU.x-uTime*3.*uFlow)/4.);float a=smoothstep(.0,.04,d)*smoothstep(.62,.58,d);float e=smoothstep(.0,.12,vU.y)*smoothstep(1.,.88,vU.y);a*=step(vU.x,uDraw*uLen)*e;vec3 c=mix(vec3(1.,.95,.84),vec3(.96,.3,.16),uOn);gl_FragColor=vec4(c,a*mix(.75,1.,uOn)*uFade);}"}));f.renderOrder=3,f.frustumCulled=!1,e.add(f),e.userData.r.push({...u,main:n,curve:s,end:t[t.length-1]})}return e}function Ku(){let i=new Dt,e=ys(21),t=qt();for(let[n,s,r,a]of[[-246,22,66,5],[-392,24,74,7],[-408,22,4,6],[-286,26,-112,8],[-352,22,134,6],[-276,22,128,6],[-22,17,-52,5],[30,22,40,5],[66,24,-40,6]]){let o=new gt;for(let c=0;c<6;c++){let h=a*(.45+e()*.4)*(1-Math.abs(c-2.5)*.14);o.add(new Jn(h,18,10,0,Math.PI*2,0,Math.PI/2).scale(1.15,.62,.9),"#fffaf0",(c-2.5)*a*.52,0,(e()-.5)*a*.5)}o.add(new Yn(a*.2,a*.2,.01,8),"#fffaf0");let l=o.mesh(t);l.receiveShadow=!1,l.position.set(n,s,r),l.userData.x=n,i.add(l)}return i}var yr=[{id:"start",top:"#d93a22",mid:"#f0683a",hor:"#ffc27a",sun:"#ffe9b8",sunAt:[1,.19,-.36],sunR:.23,rays:.85,glow:1,light:[-.75,.55,.5],lt:"#ffe6c2",sd:"#6e5a72",fog:.0062,cloud:0,deep:"#0d2c3d",sea:"#17505f",crest:"#ffd49a",shal:"#3f8f8c",night:.15,pos:[-17.5,1.5,7.2],look:[0,3.5,.3],rel:1,fov:40,sh:[-.235,.02,.03,.06],size:20,m:{pos:[-23,1.6,7.8],sunR:.15,sunAt:[1,.13,-.42]}},{id:"vertrek",top:"#3f9fb5",mid:"#a4d4cc",hor:"#ffe6b8",sun:"#fff3cf",sunAt:[1,.3,-.5],sunR:.06,rays:0,glow:.8,light:[-.45,.75,.5],lt:"#fff3dc",sd:"#5d7f93",fog:.0035,cloud:1,deep:"#0e5b70",sea:"#1d8391",crest:"#e2f5e6",shal:"#79cdbd",night:0,pos:[-46,27,41],look:[16,0,-9],fov:36,sh:[-.21,0,0,-.16],size:75,m:{pos:[-62,40,52]}},{id:"mist",top:"#7d959c",mid:"#a5b7b8",hor:"#c9d3ce",sun:"#dfe5de",sunAt:[-1,.25,.2],sunR:.05,rays:0,glow:.4,light:[-.5,.7,.4],lt:"#e4ebe6",sd:"#7c939c",fog:.019,cloud:0,deep:"#48666f",sea:"#6b8a90",crest:"#d3dedb",shal:"#8fb0af",night:.1,pos:[21,8.5,8],look:[-20,2.6,-1],rel:1,fov:42,sh:[.25,.06,.04,-.2],size:32,m:{pos:[30,11,9],look:[-20,2.6,1.5]}},{id:"licht",top:"#0f2a45",mid:"#1f5a70",hor:"#f0b878",sun:"#ffe2a6",sunAt:[-1,.06,-.75],sunR:.07,rays:.25,glow:.9,light:[-.6,.5,.55],lt:"#ffdcae",sd:"#41617c",fog:.0055,cloud:.3,deep:"#0c2c40",sea:"#1a5468",crest:"#f7cf98",shal:"#3f8a90",night:.75,pos:[-97,4.6,34],look:[-131,5.6,-3],fov:42,sh:[.25,.17,.02,-.13],size:40,m:{pos:[-108,5,33]}},{id:"koers",top:"#1b62ad",mid:"#5fa6d6",hor:"#d8ecea",sun:"#fff6d8",sunAt:[-.8,.5,-.4],sunR:.05,rays:0,glow:.5,light:[-.35,.8,.5],lt:"#fffaf0",sd:"#5878a0",fog:.0023,cloud:.8,deep:"#0b4d8c",sea:"#1b6db4",crest:"#e8f6f4",shal:"#6cc3cf",night:0,pos:[-128,66,78],look:[-236,-4,18],fov:40,sh:[.28,.1,.02,-.03],size:130,m:{pos:[-118,92,96]}},{id:"loods",top:"#2b86ad",mid:"#93cbd0",hor:"#ffe2ad",sun:"#fff0c4",sunAt:[-1,.14,.55],sunR:.08,rays:.2,glow:1,light:[.35,.6,.75],lt:"#fff0d6",sd:"#5c7b94",fog:.0062,cloud:1,deep:"#0f5468",sea:"#1c7c8a",crest:"#fdeccb",shal:"#77c7bd",night:0,pos:[13,3,18.5],look:[-3,3.4,-1],rel:1,fov:42,sh:[.25,.16,.02,-.14],size:32,m:{pos:[13,3.4,19]}},{id:"overzicht",top:"#1b62ad",mid:"#7fbfe0",hor:"#cfe9ea",sun:"#fff6d8",sunAt:[-.8,.5,-.4],sunR:.05,rays:0,glow:.3,light:[-.5,.75,.35],lt:"#fffaf0",sd:"#56769c",fog:9e-4,cloud:0,deep:"#0b5a8f",sea:"#1877ad",crest:"#d8f0f0",shal:"#66c2cd",night:0,pos:[-292,262,196],look:[-318,0,14],fov:40,sh:[-.17,0,0,-.19],size:170,m:{pos:[-300,450,285],look:[-324,0,12]}},{id:"canada",top:"#4c8fa8",mid:"#a9d3d6",hor:"#eef3e6",sun:"#fffbe6",sunAt:[.6,.35,-.8],sunR:.05,rays:0,glow:.5,light:[-.6,.55,.5],lt:"#fbfbee",sd:"#4c7390",fog:.0024,cloud:.9,deep:"#0f4f66",sea:"#1a7285",crest:"#e6f4ee",shal:"#7cc3c0",night:0,pos:[-258,88,78],look:[-285,0,-20],fov:40,sh:[-.17,.02,0,-.17],size:95,m:{pos:[-250,128,104],look:[-290,0,-18]}},{id:"vs",top:"#3288b8",mid:"#a5d3d2",hor:"#ffe9b0",sun:"#fff3c0",sunAt:[-.7,.3,-.7],sunR:.06,rays:.2,glow:.9,light:[.6,.55,.5],lt:"#fff4d6",sd:"#7a6f8c",fog:.002,cloud:.9,deep:"#0d5f86",sea:"#1b84a6",crest:"#f3f3dc",shal:"#7bcac6",night:0,pos:[-298,108,148],look:[-309,0,30],fov:42,sh:[-.17,.02,0,-.17],size:95,m:{pos:[-292,138,176],look:[-308,0,34]}},{id:"mexico",top:"#e8563c",mid:"#f98f5a",hor:"#ffd88c",sun:"#fff0b8",sunAt:[-.35,.2,-1],sunR:.1,rays:.5,glow:1,light:[-.65,.5,.45],lt:"#ffe9bf",sd:"#7c5578",fog:.0042,cloud:0,deep:"#0c6f7c",sea:"#159a98",crest:"#ffe9bd",shal:"#8fdcc0",night:.1,pos:[-298,46,146],look:[-329,0,85],fov:42,sh:[-.17,.02,0,-.17],size:75,m:{pos:[-292,50,160],look:[-330,0,84]}},{id:"samen",top:"#141d3a",mid:"#5b2f45",hor:"#ff8f52",sun:"#ffd08a",sunAt:[-.8,.13,-.62],sunR:.2,rays:.35,glow:1,light:[.7,.5,.55],lt:"#ffc99a",sd:"#3a3d62",fog:.0062,cloud:0,deep:"#0c1a30",sea:"#1c3852",crest:"#ffae72",shal:"#35596c",night:.8,pos:[17,4.6,15],look:[0,3.2,0],rel:1,fov:42,sh:[-.19,0,.02,-.27],size:24,m:{pos:[27,6,23]}},{id:"aanbod",top:"#0a1226",mid:"#132544",hor:"#28506f",sun:"#fff0cc",sunAt:[-.9,.42,.3],sunR:.035,rays:0,glow:.45,light:[.3,.8,.45],lt:"#a9bfe0",sd:"#2a3a63",fog:.008,cloud:.5,deep:"#081226",sea:"#122a46",crest:"#8fb4cc",shal:"#28506f",night:1,pos:[34,26,30],look:[-4,1,0],rel:1,fov:44,sh:[0,.62,0,.5],size:34},{id:"aan-boord",top:"#101c3c",mid:"#2c4d74",hor:"#ffb074",sun:"#ffe3ae",sunAt:[-1,.14,.5],sunR:.2,rays:.4,glow:1,light:[.7,.5,-.6],lt:"#ffd3a4",sd:"#3f466e",fog:.0062,cloud:0,deep:"#0c1d38",sea:"#1b4160",crest:"#ffc48c",shal:"#35596c",night:1,pos:[17,1.4,-8.2],look:[0,3.4,0],rel:1,fov:42,sh:[-.2,.02,0,-.27],size:22,m:{pos:[29,2.2,-12],sunR:.14}}],zo=[[-37,-1],[-46,0],[-92,4],[-118,9],[-142,10],[-226,23],[-233,25],[-233,25],[-236,40],[-300,95],[-190,56],[-176,48],[-160,40]],Sc=[1,1,1,1,1,1.04,1.04,1.04,1.45,1.12,2,2,2].map(i=>i*Math.PI),Mr={can:[[-150,10],[-176,6],[-200,-2],[-215,-5],[-221.5,-8]],usa:[[-150,10],[-182,17],[-214,25],[-236,23],[-246,17.5]],mex:[[-150,10],[-190,34],[-224,62],[-246,82],[-262,92],[-284,88],[-303,95],[-315,104.5]],nl:[[-3,2],[-50,3],[-100,8],[-150,10]]};var Ms=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Yt=(i,e,t)=>i+(e-i)*t,un=(i,e,t)=>(t=Ms((t-i)/(e-i)),t*t*(3-2*t)),Qu={top:"uTop",mid:"uMid",hor:"uHor",sun:"uSun",lt:"uLight",sd:"uShade",deep:"uDeep",sea:"uSea",crest:"uCrest",shal:"uShal"},ju={fog:"uFog",night:"uNight",cloud:"uCloud",rays:"uRays",glow:"uGlow",sunR:"uSunR"},ed=i=>new Promise((e,t)=>new er().load(i,n=>{n.generateMipmaps=!1,n.minFilter=Ft,e(n)},void 0,t)),td=(i,e,t,n,s)=>.5*(2*e+(t-i)*s+(2*i-5*e+4*t-n)*s*s+(3*e-i-3*t+n)*s*s*s);async function $_(i,{base:e="/assets/sea/",small:t=!1,reduced:n=!1}={}){let s=new No({canvas:i,antialias:!0,powerPreference:"high-performance"});s.outputColorSpace=Si,s.shadowMap.enabled=!0,s.shadowMap.type=Ti;let[r,a]=await Promise.all([ed(e+"coast-na.png"),ed(e+"coast-nl.png")]),o={na:{tex:r,box:Di.boxNA},nl:{tex:a,box:Di.boxNL}},l=new Fs,c=new Jt(40,1,.3,1600),h=new ir("#fff",Math.PI);h.castShadow=!0,h.shadow.mapSize.setScalar(t?1024:2048),h.shadow.bias=-6e-4,h.shadow.normalBias=.04,l.add(h,h.target);let d=()=>new Promise(Q=>setTimeout(Q));l.add(zu());let u=Bu(o,t);l.add(u),await d();let f=Hu();l.add(f),await d();let m=Yu(o,t);l.add(m.group),await d();let S=Zu(),g=Ju(),_=Wu(),y=Ku();g.position.set(-143,0,-12),l.add(S.mesh,g,_,y);let A=$u([{pts:Mr.nl,main:!0},{pts:Mr.can},{pts:Mr.usa},{pts:Mr.mex}]);l.add(A);let b=1,E=1,w=!1,p=1,x={p:0,lands:m,bergs:S,cam:c,rd:s,scene:l,pick:null,dir:1,mouse:[0,0],renderer:s},C=[0,0];x.size=(Q,V,Y)=>{b=Q,E=V,p=Y,w=Q/V<.8,s.setPixelRatio(Y),s.setSize(Q,V,!1),Ut.uPx.value=Math.max(1,Math.round(Y*.9))};let R=new Ze,U=new Ze,F=new P,L=new P,O=new P,G=new P,K=Q=>{let V=yr[Ms(Q,0,yr.length-1)];return w&&V.m?{...V,...V.m}:V},H=Q=>{let V=Ms(Math.floor(Q),0,zo.length-2),Y=Ms(Q-V),he=ge=>zo[Ms(ge,0,zo.length-1)];return[0,1].map(ge=>td(he(V-1)[ge],he(V)[ge],he(V+1)[ge],he(V+2)[ge],Y))};return x.frame=(Q,V)=>{let Y=Ms(x.p,0,yr.length-1),he=Math.min(Math.floor(Y),yr.length-2),ge=Y-he,Be=un(0,1,ge),$=K(he),me=K(he+1),X=n?0:Q;Ut.uTime.value=X,Ut.uSeed.value=n?0:Math.floor(Q*8)%7*1.37;for(let Ce in Qu)Ut[Qu[Ce]].value.copy(R.set($[Ce])).lerp(U.set(me[Ce]),Be);for(let Ce in ju)Ut[ju[Ce]].value=Yt($[Ce],me[Ce],Be);Ut.uSunDir.value.set(...$.sunAt).normalize().lerp(F.set(...me.sunAt).normalize(),Be),Ut.uSunDir.value.lengthSq()<.05&&(Ut.uSunDir.value.y+=.4),Ut.uSunDir.value.normalize();let[ne,q]=H(Y),ce=Yt(Sc[he],Sc[he+1],Be),Pe=X;f.position.set(ne,Math.sin(Pe*.8)*.07,q),f.rotation.set(Math.sin(Pe*.55)*.012,ce,Math.sin(Pe*.7)*.009,"YXZ"),gr.uShip.value.set(ne,q,Math.cos(ce),-Math.sin(ce)),gr.uWake.value=1-un(5.3,6,Y)*(1-un(7.4,7.9,Y)),f.userData.bow.visible=gr.uWake.value>.2;let ve=(Ce,se)=>{let dt=K(Ce),Fe=dt.rel?1:0;return[dt[se][0]+Fe*ne,dt[se][1],dt[se][2]+Fe*q]},ze=ge<.5?4*ge*ge*ge:1-Math.pow(-2*ge+2,3)/2,Ge=Yt(ge,ze,.75),J=Ce=>{let se=ve(he-1,Ce),dt=ve(he,Ce),Fe=ve(he+1,Ce),He=ve(he+2,Ce);return[0,1,2].map(T=>Yt(Yt(dt[T],Fe[T],Ge),td(se[T],dt[T],Fe[T],He[T],Ge),.3))};O.set(...J("pos")),L.set(...J("look")),O.y=Math.max(O.y,1.1);let re=1-Math.exp(-V*3);C[0]+=(x.mouse[0]-C[0])*re,C[1]+=(x.mouse[1]-C[1])*re;let ue=O.distanceTo(L);if(n||(F.subVectors(O,L).applyAxisAngle(Kt.DEFAULT_UP,-C[0]*.07+Math.sin(Q*.13)*.012),O.copy(L).add(F),O.y=Math.max(1,O.y+(C[1]*.03+Math.sin(Q*.21)*.006)*ue)),x.pick){let Ce=m.countries[x.pick.c].marks[x.pick.s].g;x.zoom=Math.min(1,(x.zoom||0)+V*1.1),x.zp=Ce.position}else x.zoom=Math.max(0,(x.zoom||0)-V*1.4);if(x.zoom>0&&x.zp){let Ce=un(0,1,x.zoom);F.copy(x.zp),G.subVectors(O,L).multiplyScalar(w?.5:.42).add(F),O.lerp(G,Ce),L.lerp(F,Ce)}c.fov=Yt($.fov,me.fov,Be),w&&(c.fov*=1.08),c.aspect=b/E,c.position.copy(O);let we=$.sh,fe=me.sh,Ve=w?2:0,Ne=Yt(we[Ve],fe[Ve],Be),$e=Yt(we[Ve+1],fe[Ve+1],Be);x.zoom&&w&&($e=Yt($e,-.2,un(0,1,x.zoom))),c.setViewOffset(b,E,Ne*b,-$e*E,b,E),c.lookAt(L),c.updateMatrixWorld();let Ke=Yt(Yt($.size,me.size,Be),34,un(0,1,x.zoom||0)*($.size>40?1:0)),et=h.shadow.camera;F.set(...$.light).normalize().lerp(G.set(...me.light).normalize(),Be).normalize(),G.copy(L),Ke<60&&G.lerp(O,.15),G.y=0,h.target.position.copy(G),h.position.copy(G).addScaledVector(F,Ke*2+30),et.left=et.bottom=-Ke,et.right=et.top=Ke,et.near=1,et.far=Ke*4+80,et.updateProjectionMatrix(),u.position.set(Yt(O.x,L.x,.25),0,Yt(O.z,L.z,.25)),m.tick(X),g.userData.uB.value=un(1.9,2.6,Y)*(1-un(3.45,3.9,Y))*.5,g.userData.beams.visible=g.userData.uB.value>.01,g.userData.beams.rotation.y=.66+Math.sin(X*.35)*.4;let D=un(4.3,5,Y);_.visible=Y>4.1&&Y<6.4,_.position.set(ne-9+D*9.6,.12+Math.sin(Pe*1.4)*.08,q+14-D*7),_.rotation.set(Math.sin(Pe*1.2)*.04,Math.PI+.7-D*.3,Math.sin(Pe*1.7)*.05,"YXZ");let bt=Y>5.4?{7:1,8:2,9:3}[Math.round(Y)]:0;A.visible=Y>3.3&&Y<9.6,A.userData.r.forEach((Ce,se)=>{Ce.uDraw.value=se?un(3.3+se*.08,3.75+se*.08,Y):Y>5.5?1:0,Ce.uFade.value=Y<4.7?1-un(4.25,4.6,Y):un(5.4,5.9,Y),Ce.uFlow.value+=(x.dir-Ce.uFlow.value)*re,Ce.uOn.value+=((!bt&&se!==0||bt===se?1:0)-Ce.uOn.value)*re}),y.children.forEach((Ce,se)=>{Ce.position.x=Ce.userData.x+Math.sin(X*.02+se)*6}),y.visible=Y>.4&&Y<1.7||Y>3.55&&Y<4.5||Y>5.4&&Y<9.5,S.mesh.visible=Y>1&&Y<3.94,S.mesh.position.y=-9*un(3.4,3.95,Y);let Qe=Y>6.45&&Y<9.5?["can","usa","mex"][Math.round(Y)-7]:null;for(let Ce of["can","usa","mex"]){let se=m.countries[Ce],dt=!Qe||Qe===Ce||x.hover===Ce,Fe=dt?0:.8;se.dim=Yt(se.dim??0,Fe,re),se.mats.forEach(T=>{T.userData.u.uDim.value=se.dim});let He=x.hover===Ce||Qe===Ce?.9:0;se.up=Yt(se.up??0,He,re),se.g.position.y=se.up;for(let T in se.marks){let v=se.marks[T],z=x.pick&&x.pick.c===Ce&&x.pick.s===T?1:x.hot===Ce+T?.5:0;v.pop=Yt(v.pop,z,re*1.3),v.g.scale.setScalar(v.base*(1+v.pop*.38)),v.mt.userData.u.uPop.value=v.pop}}s.render(l,c)},x.project=(Q,V={})=>(F.copy(Q).project(c),V.x=(F.x*.5+.5)*b,V.y=(-F.y*.5+.5)*E,V.on=F.z<1&&Math.abs(F.x)<1.05&&Math.abs(F.y)<1.05,V),x}export{$_ as createWorld};
/*! For license information please see world-DMPJA5VU.js.LEGAL.txt */
