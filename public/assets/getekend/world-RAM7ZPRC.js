var vh=0,Cl=1,yh=2;var Ri=1,Mh=2,ps=3,di=0,Gt=1,Ht=2,Ci=0,ms=1,or=2,Il=3,Pl=4,Sh=5;var Ii=100,bh=101,wh=102,Th=103,Ah=104,Eh=200,Rh=201,Ch=202,Ih=203,Ll=204,Dl=205,Ph=206,Lh=207,Dh=208,Nh=209,Uh=210,Fh=211,Oh=212,Bh=213,zh=214,sa=0,ra=1,aa=2,es=3,oa=4,la=5,ca=6,ha=7,Wa=0,kh=1,Vh=2,Fn=0,Nl=1,Ul=2,Fl=3,Ol=4,Bl=5,zl=6,kl=7;var Vl=300,Qn=301,fi=302,lr=303,cr=304,ua=1e3,In=1001,da=1002,At=1003,Xa=1004;var Gl=1005;var kt=1006,Gh=1007;var Pi=1008;var sn=1009,Hl=1010,Wl=1011,gs=1012,qa=1013,wn=1014,tn=1015,Tn=1016,Ya=1017,Za=1018,Li=1020,Xl=35902,ql=35899,Yl=1021,Zl=1022,An=1023,Dn=1026,On=1027,Ja=1028,$a=1029,pi=1030,Ka=1031;var Qa=1033,hr=33776,ur=33777,dr=33778,fr=33779,ja=35840,eo=35841,to=35842,no=35843,io=36196,so=37492,ro=37496,ao=37488,oo=37489,pr=37490,lo=37491,co=37808,ho=37809,uo=37810,fo=37811,po=37812,mo=37813,go=37814,_o=37815,xo=37816,vo=37817,yo=37818,Mo=37819,So=37820,bo=37821,wo=36492,To=36494,Ao=36495,Eo=36283,Ro=36284,mr=36285,Co=36286;var Us=2300,fa=2301,ta=2302,xl=2303,vl=2400,yl=2401,Ml=2402;var Hh=3200;var Io=0,Wh=1,jn="",ln="srgb",wi="srgb-linear",Fs="linear",mt="srgb";var na=7680;var Xh=519,qh=512,Yh=513,Zh=514,Jl=515,Jh=516,$h=517,$l=518,Kl=519,Kh=35044;var Ql="300 es",pn=2e3,ts=2001;function hd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var ud={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ud.Float16Array=Float16Array);function dd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ns(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qh(){let i=ns("canvas");return i.style.display="block",i}var Bc={},is=null;function jl(...i){let e="THREE."+i.shift();is?is("log",e,...i):console.log(e,...i)}function jh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=jh(i);let e="THREE."+i.shift();if(is)is("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function qe(...i){i=jh(i);let e="THREE."+i.shift();if(is)is("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Pn(...i){let e=i.join(" ");e in Bc||(Bc[e]=!0,Ye(...i))}function eu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var tu={[sa]:sa,[aa]:ca,[oa]:oa,[es]:la,[ra]:ra,[ca]:aa,[ha]:ha,[la]:es},Nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xo=Math.PI/180,pa=180/Math.PI;function _s(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function fd(i,e){return(i%e+e)%e}function qo(i,e,t){return(1-t)*i+t*e}function Po(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ec(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function md(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ac=class ac{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ac.prototype.isVector2=!0;var ue=ac,Dt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],S=r[a+3];if(d!==S||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+d*S;p<0&&(u=-u,f=-f,g=-g,S=-S,p=-p);let m=1-o;if(p<.9995){let y=Math.acos(p),T=Math.sin(y);m=Math.sin(m*y)/T,o=Math.sin(o*y)/T,l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+S*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+S*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-o*f,e[t+2]=c*g+h*f+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},oc=class oc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yo.copy(this).projectOnVector(e),this.sub(Yo)}reflect(e){return this.sub(Yo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};oc.prototype.isVector3=!0;var P=oc,Yo=new P,zc=new Dt,lc=class lc{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],S=s[0],p=s[3],m=s[6],y=s[1],T=s[4],b=s[7],R=s[2],w=s[5],_=s[8];return r[0]=a*S+o*y+l*R,r[3]=a*p+o*T+l*w,r[6]=a*m+o*b+l*_,r[1]=c*S+h*y+d*R,r[4]=c*p+h*T+d*w,r[7]=c*m+h*b+d*_,r[2]=u*S+f*y+g*R,r[5]=u*p+f*T+g*w,r[8]=u*m+f*b+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return e[0]=d*S,e[1]=(s*c-h*n)*S,e[2]=(o*n-s*a)*S,e[3]=u*S,e[4]=(h*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=f*S,e[7]=(n*l-c*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Pn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zo.makeScale(e,t)),this}rotate(e){return Pn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zo.makeRotation(-e)),this}translate(e,t){return Pn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};lc.prototype.isMatrix3=!0;var Ke=lc,Zo=new Ke,kc=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vc=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gd(){let i={enabled:!0,workingColorSpace:wi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?Fs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wi]:{primaries:e,whitePoint:n,transfer:Fs,toXYZ:kc,fromXYZ:Vc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:kc,fromXYZ:Vc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var st=gd();function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bi,ma=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bi===void 0&&(Bi=ns("canvas")),Bi.width=e.width,Bi.height=e.height;let s=Bi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Bi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ns("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zn(t[n]/255)*255):t[n]=Zn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_d=0,ss=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=_s(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jo(s[a].image)):r.push(Jo(s[a]))}else r=Jo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Jo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ma.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var xd=0,$o=new P,Zt=class i extends Nn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=In,s=In,r=kt,a=Pi,o=An,l=sn,c=i.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=_s(),this.name="",this.source=new ss(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($o).x}get height(){return this.source.getSize($o).y}get depth(){return this.source.getSize($o).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ua:e.x=e.x-Math.floor(e.x);break;case In:e.x=e.x<0?0:1;break;case da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ua:e.y=e.y-Math.floor(e.y);break;case In:e.y=e.y<0?0:1;break;case da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Vl;Zt.DEFAULT_ANISOTROPY=1;var cc=class cc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],S=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-S)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+S)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,b=(f+1)/2,R=(m+1)/2,w=(h+u)/4,_=(d+S)/4,x=(g+p)/4;return T>b&&T>R?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=_/n):b>R?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=x/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=_/r,s=x/r),this.set(n,s,r,t),this}let y=Math.sqrt((p-g)*(p-g)+(d-S)*(d-S)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(d-S)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};cc.prototype.isVector4=!0;var ut=cc,ga=class extends Nn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ss(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends ga{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Os=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _a=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ha=class Ha{constructor(e,t,n,s,r,a,o,l,c,h,d,u,f,g,S,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,f,g,S,p)}set(e,t,n,s,r,a,o,l,c,h,d,u,f,g,S,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=S,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ha().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/zi.setFromMatrixColumn(e,0).length(),r=1/zi.setFromMatrixColumn(e,1).length(),a=1/zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,S=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-S*c,t[9]=-o*l,t[2]=S-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,S=c*d;t[0]=u+S*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=S+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,S=c*d;t[0]=u-S*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=S-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,S=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+S,t[1]=l*d,t[5]=S*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,g=o*l,S=o*c;t[0]=l*h,t[4]=S-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-S*d}else if(e.order==="XZY"){let u=a*l,f=a*c,g=o*l,S=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+S,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=S*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vd,e,yd)}lookAt(e,t,n){let s=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),ti.crossVectors(n,an),ti.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),ti.crossVectors(n,an)),ti.normalize(),Er.crossVectors(an,ti),s[0]=ti.x,s[4]=Er.x,s[8]=an.x,s[1]=ti.y,s[5]=Er.y,s[9]=an.y,s[2]=ti.z,s[6]=Er.z,s[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],S=n[6],p=n[10],m=n[14],y=n[3],T=n[7],b=n[11],R=n[15],w=s[0],_=s[4],x=s[8],I=s[12],C=s[1],E=s[5],O=s[9],N=s[13],k=s[2],G=s[6],$=s[10],z=s[14],se=s[3],K=s[7],ae=s[11],ge=s[15];return r[0]=a*w+o*C+l*k+c*se,r[4]=a*_+o*E+l*G+c*K,r[8]=a*x+o*O+l*$+c*ae,r[12]=a*I+o*N+l*z+c*ge,r[1]=h*w+d*C+u*k+f*se,r[5]=h*_+d*E+u*G+f*K,r[9]=h*x+d*O+u*$+f*ae,r[13]=h*I+d*N+u*z+f*ge,r[2]=g*w+S*C+p*k+m*se,r[6]=g*_+S*E+p*G+m*K,r[10]=g*x+S*O+p*$+m*ae,r[14]=g*I+S*N+p*z+m*ge,r[3]=y*w+T*C+b*k+R*se,r[7]=y*_+T*E+b*G+R*K,r[11]=y*x+T*O+b*$+R*ae,r[15]=y*I+T*N+b*z+R*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],S=e[7],p=e[11],m=e[15],y=l*f-c*u,T=o*f-c*d,b=o*u-l*d,R=a*f-c*h,w=a*u-l*h,_=a*d-o*h;return t*(S*y-p*T+m*b)-n*(g*y-p*R+m*w)+s*(g*T-S*R+m*_)-r*(g*b-S*w+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],S=e[13],p=e[14],m=e[15],y=t*o-n*a,T=t*l-s*a,b=t*c-r*a,R=n*l-s*o,w=n*c-r*o,_=s*c-r*l,x=h*S-d*g,I=h*p-u*g,C=h*m-f*g,E=d*p-u*S,O=d*m-f*S,N=u*m-f*p,k=y*N-T*O+b*E+R*C-w*I+_*x;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/k;return e[0]=(o*N-l*O+c*E)*G,e[1]=(s*O-n*N-r*E)*G,e[2]=(S*_-p*w+m*R)*G,e[3]=(u*w-d*_-f*R)*G,e[4]=(l*C-a*N-c*I)*G,e[5]=(t*N-s*C+r*I)*G,e[6]=(p*b-g*_-m*T)*G,e[7]=(h*_-u*b+f*T)*G,e[8]=(a*O-o*C+c*x)*G,e[9]=(n*C-t*O-r*x)*G,e[10]=(g*w-S*b+m*y)*G,e[11]=(d*b-h*w-f*y)*G,e[12]=(o*I-a*E-l*x)*G,e[13]=(t*E-n*I+s*x)*G,e[14]=(S*T-g*R-p*y)*G,e[15]=(h*R-d*T+u*y)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,S=a*h,p=a*d,m=o*d,y=l*c,T=l*h,b=l*d,R=n.x,w=n.y,_=n.z;return s[0]=(1-(S+m))*R,s[1]=(f+b)*R,s[2]=(g-T)*R,s[3]=0,s[4]=(f-b)*w,s[5]=(1-(u+m))*w,s[6]=(p+y)*w,s[7]=0,s[8]=(g+T)*_,s[9]=(p-y)*_,s[10]=(1-(u+S))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=zi.set(s[0],s[1],s[2]).length(),o=zi.set(s[4],s[5],s[6]).length(),l=zi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),xn.copy(this);let c=1/a,h=1/o,d=1/l;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=d,xn.elements[9]*=d,xn.elements[10]*=d,t.setFromRotationMatrix(xn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=pn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),g,S;if(l)g=r/(a-r),S=a*r/(a-r);else if(o===pn)g=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===ts)g=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=pn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),g,S;if(l)g=1/(a-r),S=a/(a-r);else if(o===pn)g=-2/(a-r),S=-(a+r)/(a-r);else if(o===ts)g=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ha.prototype.isMatrix4=!0;var lt=Ha,zi=new P,xn=new lt,vd=new P(0,0,0),yd=new P(1,1,1),ti=new P,Er=new P,an=new P,Gc=new lt,Hc=new Dt,bn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hc.setFromEuler(this),this.setFromQuaternion(Hc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var Bs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Md=0,Wc=new P,ki=new Dt,Hn=new lt,Rr=new P,As=new P,Sd=new P,bd=new Dt,Xc=new P(1,0,0),qc=new P(0,1,0),Yc=new P(0,0,1),Zc={type:"added"},wd={type:"removed"},Vi={type:"childadded",child:null},Ko={type:"childremoved",child:null},Qo=!0,jo=!0,jt=class i extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new bn,n=new Dt,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new Ke}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=Qo,this.matrixWorldAutoUpdate=jo,this.matrixWorldNeedsUpdate=!1,this.layers=new Bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.multiply(ki),this}rotateOnWorldAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.premultiply(ki),this}rotateX(e){return this.rotateOnAxis(Xc,e)}rotateY(e){return this.rotateOnAxis(qc,e)}rotateZ(e){return this.rotateOnAxis(Yc,e)}translateOnAxis(e,t){return Wc.copy(e).applyQuaternion(this.quaternion),this.position.add(Wc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xc,e)}translateY(e){return this.translateOnAxis(qc,e)}translateZ(e){return this.translateOnAxis(Yc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Rr.copy(e):Rr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(As,Rr,this.up):Hn.lookAt(Rr,As,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),ki.setFromRotationMatrix(Hn),this.quaternion.premultiply(ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zc),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wd),Ko.child=e,this.dispatchEvent(Ko),Ko.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zc),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,e,Sd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,bd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jo=e}};jt.DEFAULT_UP=new P(0,1,0);var Pt=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Td={type:"move"},rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let S of e.hand.values()){let p=t.getJointPose(S,n),m=this._getHandJoint(c,S);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Td)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},nu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vn={h:0,s:0,l:0},vi={h:0,s:0,l:0};function el(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var $e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=fd(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=el(a,r,e+1/3),this.g=el(a,r,e),this.b=el(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=ln){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let n=nu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return st.workingToColorSpace(Yt.copy(this),e),Math.round(rt(Yt.r*255,0,255))*65536+Math.round(rt(Yt.g*255,0,255))*256+Math.round(rt(Yt.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,s=Yt.g,r=Yt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=ln){st.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,s=Yt.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(vn),this.setHSL(vn.h+e,vn.s+t,vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vn),e.getHSL(vi),vn.s===0&&(vn.h=vi.h),vi.s===0&&(vi.h=vn.h);let n=qo(vn.h,vi.h,t),s=qo(vn.s,vi.s,t),r=qo(vn.l,vi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new $e;$e.NAMES=nu;var zs=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yn=new P,Wn=new P,tl=new P,Xn=new P,Gi=new P,Hi=new P,Jc=new P,nl=new P,il=new P,sl=new P,rl=new ut,al=new ut,ol=new ut,ks=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yn.subVectors(e,t),s.cross(yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){yn.subVectors(s,t),Wn.subVectors(n,t),tl.subVectors(e,t);let a=yn.dot(yn),o=yn.dot(Wn),l=yn.dot(tl),c=Wn.dot(Wn),h=Wn.dot(tl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xn.x),l.addScaledVector(a,Xn.y),l.addScaledVector(o,Xn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return rl.setScalar(0),al.setScalar(0),ol.setScalar(0),rl.fromBufferAttribute(e,t),al.fromBufferAttribute(e,n),ol.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(rl,r.x),a.addScaledVector(al,r.y),a.addScaledVector(ol,r.z),a}static isFrontFacing(e,t,n,s){return yn.subVectors(n,t),Wn.subVectors(e,t),yn.cross(Wn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),yn.cross(Wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Gi.subVectors(s,n),Hi.subVectors(r,n),nl.subVectors(e,n);let l=Gi.dot(nl),c=Hi.dot(nl);if(l<=0&&c<=0)return t.copy(n);il.subVectors(e,s);let h=Gi.dot(il),d=Hi.dot(il);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Gi,a);sl.subVectors(e,r);let f=Gi.dot(sl),g=Hi.dot(sl);if(g>=0&&f<=g)return t.copy(r);let S=f*c-l*g;if(S<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Hi,o);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return Jc.subVectors(r,s),o=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(Jc,o);let m=1/(p+S+u);return a=S*m,o=u*m,t.copy(n).addScaledVector(Gi,a).addScaledVector(Hi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Un=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cr.copy(n.boundingBox)),Cr.applyMatrix4(e.matrixWorld),this.union(Cr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Es),Ir.subVectors(this.max,Es),Wi.subVectors(e.a,Es),Xi.subVectors(e.b,Es),qi.subVectors(e.c,Es),!ll(Ad,Wi,Xi,qi,Ir)))return!1;ni.subVectors(Xi,Wi),ii.subVectors(qi,Xi),yi.subVectors(Wi,qi);let t=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-yi.z,yi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,yi.z,0,-yi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-yi.y,yi.x,0];return ll(t,Wi,Xi,qi,Ir)?(Pr.crossVectors(ni,ii),t=[Pr.x,Pr.y,Pr.z],ll(t,Wi,Xi,qi,Ir)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qn=[new P,new P,new P,new P,new P,new P,new P,new P],Mn=new P,Cr=new Un,Wi=new P,Xi=new P,qi=new P,ni=new P,ii=new P,yi=new P,Es=new P,Ir=new P,Pr=new P,Mi=new P,Ad=[1,0,0,0,1,0,0,0,1];function ll(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Mi.fromArray(i,r);let o=s.x*Math.abs(Mi.x)+s.y*Math.abs(Mi.y)+s.z*Math.abs(Mi.z),l=e.dot(Mi),c=t.dot(Mi),h=n.dot(Mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var It=new P,Lr=new ue,Ed=0,Qt=class extends Nn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ed++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Kh,this.updateRanges=[],this.gpuType=tn,this.version=0,this._normalizationScale=e!==void 0?ec(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Lr.fromBufferAttribute(this,t),Lr.applyMatrix3(e),this.setXY(t,Lr.x,Lr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):pd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):md(e,this.array)}};var as=class extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var os=class extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Rd=new Un,Rs=new P,cl=new P,ri=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Rd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rs.subVectors(e,this.center);let t=Rs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Rs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rs.copy(e.center).add(cl)),this.expandByPoint(Rs.copy(e.center).sub(cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Cd=0,fn=new lt,hl=new jt,Yi=new P,on=new Un,Cs=new Un,Rn=new P,Dr=new P,Nr=new P,wt=class i extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hd(e)?os:as)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fn.makeRotationFromQuaternion(e),this.applyMatrix4(fn),this}rotateX(e){return fn.makeRotationX(e),this.applyMatrix4(fn),this}rotateY(e){return fn.makeRotationY(e),this.applyMatrix4(fn),this}rotateZ(e){return fn.makeRotationZ(e),this.applyMatrix4(fn),this}translate(e,t,n){return fn.makeTranslation(e,t,n),this.applyMatrix4(fn),this}scale(e,t,n){return fn.makeScale(e,t,n),this.applyMatrix4(fn),this}lookAt(e){return hl.lookAt(e),hl.updateMatrix(),this.applyMatrix4(hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Dr.addVectors(this.boundingBox.min,on.min),Nr.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Dr),this.boundingBox.expandByPoint(Nr)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Cs.setFromBufferAttribute(o),this.morphTargetsRelative?(Dr.addVectors(on.min,Cs.min),Nr.addVectors(on.max,Cs.max),on.expandByPoint(Dr),on.expandByPoint(Nr)):(on.expandByPoint(Cs.min),on.expandByPoint(Cs.max))}on.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Rn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Rn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Rn.fromBufferAttribute(o,c),l&&(Yi.fromBufferAttribute(e,c),Rn.add(Yi)),s=Math.max(s,n.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Qt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new P,l[I]=new P;let h=new P,d=new P,u=new P,f=new ue,g=new ue,S=new ue,p=new P,m=new P;function y(I,C,E){c[I]=c[C]=c[E]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,E),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,C),S.fromBufferAttribute(r,E),d.sub(h),u.sub(h),g.sub(f),S.sub(f);let O=1/(g.x*S.y-S.x*g.y);isFinite(O)&&(p.copy(d).multiplyScalar(S.y).addScaledVector(u,-g.y).multiplyScalar(O),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-S.x).multiplyScalar(O),o[I].add(p),o[C].add(p),o[E].add(p),l[I].add(m),l[C].add(m),l[E].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let I=0,C=T.length;I<C;++I){let E=T[I],O=E.start,N=E.count;for(let k=O,G=Math.min(e.count,O+N);k<G;k+=3)y(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let b=new P,R=new P,w=new P,_=new P;function x(I){w.fromBufferAttribute(s,I),_.copy(w);let C=o[I];b.copy(C),b.sub(w.multiplyScalar(w.dot(C))).normalize(),b.lengthSq()===0&&(Math.abs(_.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(_,b).normalize()),R.crossVectors(_,C);let O=R.dot(l[I])<0?-1:1;a.setXYZW(I,b.x,b.y,b.z,O)}for(let I=0,C=n.count;I<C;++I)c[I]&&x(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,d=new P;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),S=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rn.fromBufferAttribute(e,t),Rn.normalize(),e.setXYZ(t,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let S=0,p=l.length;S<p;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new Qt(u,h,d)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ul=new P,Id=new P,Pd=new Ke,Sn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ul.subVectors(n,t).cross(Id.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ul),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pd.getNormalMatrix(e),s=this.coplanarPoint(ul).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ld=0,ai=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=ms,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ll,this.blendDst=Dl,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=na,this.stencilZFail=na,this.stencilZPass=na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Sn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Yn=new P,dl=new P,Ur=new P,Fr=new P,xa=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yn.copy(this.origin).addScaledVector(this.direction,t),Yn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){dl.copy(e).add(t).multiplyScalar(.5),Ur.copy(t).sub(e).normalize(),Fr.copy(this.origin).sub(dl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ur),o=Fr.dot(this.direction),l=-Fr.dot(Ur),c=Fr.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let S=1/h;d*=S,u*=S,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(dl).addScaledVector(Ur,u),f}intersectSphere(e,t){if(e.radius<0)return null;Yn.subVectors(e.center,this.origin);let n=Yn.dot(this.direction),s=Yn.dot(Yn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Yn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,S=t.y-a.y,p=t.z-a.z,m=n.x-a.x,y=n.y-a.y,T=n.z-a.z,b=Math.abs(l),R=Math.abs(c),w=Math.abs(h),_,x,I,C,E,O,N,k,G,$,z,se;if(b>=R&&b>=w?(I=l,O=d,G=g,se=m,l>=0?(_=c,x=h,C=u,E=f,N=S,k=p,$=y,z=T):(_=h,x=c,C=f,E=u,N=p,k=S,$=T,z=y)):R>=w?(I=c,O=u,G=S,se=y,c>=0?(_=h,x=l,C=f,E=d,N=p,k=g,$=T,z=m):(_=l,x=h,C=d,E=f,N=g,k=p,$=m,z=T)):(I=h,O=f,G=p,se=T,h>=0?(_=l,x=c,C=d,E=u,N=g,k=S,$=m,z=y):(_=c,x=l,C=u,E=d,N=S,k=g,$=y,z=m)),I===0)return null;let K=_/I,ae=x/I,ge=1/I,Ee=C-K*O,ke=E-ae*O,Q=N-K*G,_e=k-ae*G,Y=$-K*se,te=z-ae*se,Z=Y*_e-te*Q,pe=Ee*te-ke*Y,Be=Q*ke-_e*Ee;if(s){if(Z<0||pe<0||Be<0)return null}else if((Z<0||pe<0||Be<0)&&(Z>0||pe>0||Be>0))return null;let Te=Z+pe+Be;if(Te===0)return null;let Ve=ge*(Z*O+pe*G+Be*se);return(Te>0?Ve<0:Ve>0)?null:this.at(Ve/Te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},va=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$c=new lt,Si=new xa,Or=new ri,Kc=new P,Br=new P,zr=new P,kr=new P,Qc=new P,jc=new P,eh=new P,Vr=new ue,Gr=new ue,Hr=new ue,fl=new ut,Wr=new ut,th=new P,Xr=new P,_t=class extends jt{constructor(e=new wt,t=new va){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Wr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(fl.fromBufferAttribute(a[c],t),o?Wr.addScaledVector(fl,d):Wr.addScaledVector(fl.sub(n),d))}n.add(Wr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(r),Si.copy(e.ray).recast(e.near),!(Or.containsPoint(Si.origin)===!1&&(Si.intersectSphere(Or,Kc)===null||Si.origin.distanceToSquared(Kc)>(e.far-e.near)**2))&&($c.copy(r).invert(),Si.copy(e.ray).applyMatrix4($c),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Si)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,S=u.length;g<S;g++){let p=u[g],m=a[p.materialIndex],y=Math.max(p.start,f.start),T=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let b=y,R=T;b<R;b+=3){let w=o.getX(b),_=o.getX(b+1),x=o.getX(b+2);s=qr(this,m,e,n,c,h,d,w,_,x),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let p=g,m=S;p<m;p+=3){let y=o.getX(p),T=o.getX(p+1),b=o.getX(p+2);s=qr(this,a,e,n,c,h,d,y,T,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,S=u.length;g<S;g++){let p=u[g],m=a[p.materialIndex],y=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let b=y,R=T;b<R;b+=3){let w=b,_=b+1,x=b+2;s=qr(this,m,e,n,c,h,d,w,_,x),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let p=g,m=S;p<m;p+=3){let y=p,T=p+1,b=p+2;s=qr(this,a,e,n,c,h,d,y,T,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Dd(i,e,t,n,s,r,a,o){let l;if(e.side===Gt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===di,o),l===null)return null;Xr.copy(o),Xr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Xr);return c<t.near||c>t.far?null:{distance:c,point:Xr.clone(),object:i}}function qr(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Br),i.getVertexAttribute("position",l,zr),i.getVertexAttribute("position",c,kr);let h=Dd(i,e,t,n,Br,zr,kr,th);if(h){let d=new P;ks.getBarycoord(th,Br,zr,kr,d),s&&(i.getVertexAttribute("uv",o,Vr),i.getVertexAttribute("uv",l,Gr),i.getVertexAttribute("uv",c,Hr),h.uv=new ue().addScaledVector(Vr,d.x).addScaledVector(Gr,d.y).addScaledVector(Hr,d.z)),r&&(i.getVertexAttribute("uv1",o,Vr),i.getVertexAttribute("uv1",l,Gr),i.getVertexAttribute("uv1",c,Hr),h.uv1=new ue().addScaledVector(Vr,d.x).addScaledVector(Gr,d.y).addScaledVector(Hr,d.z)),a&&(i.getVertexAttribute("normal",o,Qc),i.getVertexAttribute("normal",l,jc),i.getVertexAttribute("normal",c,eh),h.normal=new P().addScaledVector(Qc,d.x).addScaledVector(jc,d.y).addScaledVector(eh,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new P,materialIndex:0};ks.getNormal(Br,zr,kr,u.normal),h.face=u,h.barycoord=d}return h}var Vs=class extends Zt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=At,h=At,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ls=class extends Qt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zi=new lt,nh=new lt,Yr=[],ih=new Un,Nd=new lt,Is=new _t,Ps=new ri,oi=class extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Nd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zi),ih.copy(e.boundingBox).applyMatrix4(Zi),this.boundingBox.union(ih)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zi),Ps.copy(e.boundingSphere).applyMatrix4(Zi),this.boundingSphere.union(Ps)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Is.geometry=this.geometry,Is.material=this.material,Is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(n),e.ray.intersectsSphere(Ps)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zi),nh.multiplyMatrices(n,Zi),Is.matrixWorld=nh,Is.raycast(e,Yr);for(let a=0,o=Yr.length;a<o;a++){let l=Yr[a];l.instanceId=r,l.object=this,t.push(l)}Yr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vs(new Float32Array(s*this.count),s,this.count,Ja,tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},bi=new ri,Ud=new ue(.5,.5),Zr=new P,li=class{constructor(e=new Sn,t=new Sn,n=new Sn,s=new Sn,r=new Sn,a=new Sn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],S=r[9],p=r[10],m=r[11],y=r[12],T=r[13],b=r[14],R=r[15];if(s[0].setComponents(c-a,f-h,m-g,R-y).normalize(),s[1].setComponents(c+a,f+h,m+g,R+y).normalize(),s[2].setComponents(c+o,f+d,m+S,R+T).normalize(),s[3].setComponents(c-o,f-d,m-S,R-T).normalize(),n)s[4].setComponents(l,u,p,b).normalize(),s[5].setComponents(c-l,f-u,m-p,R-b).normalize();else if(s[4].setComponents(c-l,f-u,m-p,R-b).normalize(),t===pn)s[5].setComponents(c+l,f+u,m+p,R+b).normalize();else if(t===ts)s[5].setComponents(l,u,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(e){bi.center.set(0,0,0);let t=Ud.distanceTo(e.center);return bi.radius=.7071067811865476+t,bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Zr.x=s.normal.x>0?e.max.x:e.min.x,Zr.y=s.normal.y>0?e.max.y:e.min.y,Zr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sh=new lt,ya=class i{constructor(){this.coordinateSystem=pn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];sh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new li),n[s].setFromProjectionMatrix(sh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new li),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Gs=class extends Zt{constructor(e=[],t=Qn,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hs=class extends Zt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Jn=class extends Zt{constructor(e,t,n=wn,s,r,a,o=At,l=At,c,h=Dn,d=1){if(h!==Dn&&h!==On)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ss(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ws=class extends Jn{constructor(e,t=wn,n=Qn,s,r,a=At,o=At,l,c=Dn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xs=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},en=class i extends wt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(d,2));function g(S,p,m,y,T,b,R,w,_,x,I){let C=b/_,E=R/x,O=b/2,N=R/2,k=w/2,G=_+1,$=x+1,z=0,se=0,K=new P;for(let ae=0;ae<$;ae++){let ge=ae*E-N;for(let Ee=0;Ee<G;Ee++){let ke=Ee*C-O;K[S]=ke*y,K[p]=ge*T,K[m]=k,c.push(K.x,K.y,K.z),K[S]=0,K[p]=0,K[m]=w>0?1:-1,h.push(K.x,K.y,K.z),d.push(Ee/_),d.push(1-ae/x),z+=1}}for(let ae=0;ae<x;ae++)for(let ge=0;ge<_;ge++){let Ee=u+ge+G*ae,ke=u+ge+G*(ae+1),Q=u+(ge+1)+G*(ae+1),_e=u+(ge+1)+G*ae;l.push(Ee,ke,_e),l.push(ke,Q,_e),se+=6}o.addGroup(f,se,I),f+=se,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var mn=class i extends wt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,S=[],p=n/2,m=0;y(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new tt(d,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(f,2));function y(){let b=new P,R=new P,w=0,_=(t-e)/n;for(let x=0;x<=r;x++){let I=[],C=x/r,E=C*(t-e)+e;for(let O=0;O<=s;O++){let N=O/s,k=N*l+o,G=Math.sin(k),$=Math.cos(k);R.x=E*G,R.y=-C*n+p,R.z=E*$,d.push(R.x,R.y,R.z),b.set(G,_,$).normalize(),u.push(b.x,b.y,b.z),f.push(N,1-C),I.push(g++)}S.push(I)}for(let x=0;x<s;x++)for(let I=0;I<r;I++){let C=S[I][x],E=S[I+1][x],O=S[I+1][x+1],N=S[I][x+1];(e>0||I!==0)&&(h.push(C,E,N),w+=3),(t>0||I!==r-1)&&(h.push(E,O,N),w+=3)}c.addGroup(m,w,0),m+=w}function T(b){let R=g,w=new ue,_=new P,x=0,I=b===!0?e:t,C=b===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,p*C,0),u.push(0,C,0),f.push(.5,.5),g++;let E=g;for(let O=0;O<=s;O++){let k=O/s*l+o,G=Math.cos(k),$=Math.sin(k);_.x=I*$,_.y=p*C,_.z=I*G,d.push(_.x,_.y,_.z),u.push(0,C,0),w.x=G*.5+.5,w.y=$*.5*C+.5,f.push(w.x,w.y),g++}for(let O=0;O<s;O++){let N=R+O,k=E+O;b===!0?h.push(k,k+1,N):h.push(k+1,k,N),x+=3}c.addGroup(m,x,b===!0?1:2),m+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$n=class i extends mn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ma=class i extends wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let T=new P,b=new P,R=new P;for(let w=0;w<t.length;w+=3)f(t[w+0],T),f(t[w+1],b),f(t[w+2],R),l(T,b,R,y)}function l(y,T,b,R){let w=R+1,_=[];for(let x=0;x<=w;x++){_[x]=[];let I=y.clone().lerp(b,x/w),C=T.clone().lerp(b,x/w),E=w-x;for(let O=0;O<=E;O++)O===0&&x===w?_[x][O]=I:_[x][O]=I.clone().lerp(C,O/E)}for(let x=0;x<w;x++)for(let I=0;I<2*(w-x)-1;I++){let C=Math.floor(I/2);I%2===0?(u(_[x][C+1]),u(_[x+1][C]),u(_[x][C])):(u(_[x][C+1]),u(_[x+1][C+1]),u(_[x+1][C]))}}function c(y){let T=new P;for(let b=0;b<r.length;b+=3)T.x=r[b+0],T.y=r[b+1],T.z=r[b+2],T.normalize().multiplyScalar(y),r[b+0]=T.x,r[b+1]=T.y,r[b+2]=T.z}function h(){let y=new P;for(let T=0;T<r.length;T+=3){y.x=r[T+0],y.y=r[T+1],y.z=r[T+2];let b=p(y)/2/Math.PI+.5,R=m(y)/Math.PI+.5;a.push(b,1-R)}g(),d()}function d(){for(let y=0;y<a.length;y+=6){let T=a[y+0],b=a[y+2],R=a[y+4],w=Math.max(T,b,R),_=Math.min(T,b,R);w>.9&&_<.1&&(T<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),R<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,T){let b=y*3;T.x=e[b+0],T.y=e[b+1],T.z=e[b+2]}function g(){let y=new P,T=new P,b=new P,R=new P,w=new ue,_=new ue,x=new ue;for(let I=0,C=0;I<r.length;I+=9,C+=6){y.set(r[I+0],r[I+1],r[I+2]),T.set(r[I+3],r[I+4],r[I+5]),b.set(r[I+6],r[I+7],r[I+8]),w.set(a[C+0],a[C+1]),_.set(a[C+2],a[C+3]),x.set(a[C+4],a[C+5]),R.copy(y).add(T).add(b).divideScalar(3);let E=p(R);S(w,C+0,y,E),S(_,C+2,T,E),S(x,C+4,b,E)}}function S(y,T,b,R){R<0&&y.x===1&&(a[T]=y.x-1),b.x===0&&b.z===0&&(a[T]=R/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ue:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],a=[],o=new P,l=new lt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(rt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(rt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},cs=class extends hn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Sa=class extends cs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function tc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var rh=new P,ah=new P,pl=new tc,ml=new tc,gl=new tc,Ti=class extends hn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ah.subVectors(s[0],s[1]).add(s[0]),c=ah);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(rh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=rh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),S=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);S<1e-4&&(S=1),g<1e-4&&(g=S),p<1e-4&&(p=S),pl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,S,p),ml.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,S,p),gl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,S,p)}else this.curveType==="catmullrom"&&(pl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),ml.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),gl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(pl.calc(l),ml.calc(l),gl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function oh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Fd(i,e){let t=1-i;return t*t*e}function Od(i,e){return 2*(1-i)*i*e}function Bd(i,e){return i*i*e}function Ds(i,e,t,n){return Fd(i,e)+Od(i,t)+Bd(i,n)}function zd(i,e){let t=1-i;return t*t*t*e}function kd(i,e){let t=1-i;return 3*t*t*i*e}function Vd(i,e){return 3*(1-i)*i*i*e}function Gd(i,e){return i*i*i*e}function Ns(i,e,t,n,s){return zd(i,e)+kd(i,t)+Vd(i,n)+Gd(i,s)}var qs=class extends hn{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ns(e,s.x,r.x,a.x,o.x),Ns(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ba=class extends hn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ns(e,s.x,r.x,a.x,o.x),Ns(e,s.y,r.y,a.y,o.y),Ns(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ys=class extends hn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends hn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zs=class extends hn{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ds(e,s.x,r.x,a.x),Ds(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends hn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ds(e,s.x,r.x,a.x),Ds(e,s.y,r.y,a.y),Ds(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Js=class extends hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(oh(o,l.x,c.x,h.x,d.x),oh(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},Sl=Object.freeze({__proto__:null,ArcCurve:Sa,CatmullRomCurve3:Ti,CubicBezierCurve:qs,CubicBezierCurve3:ba,EllipseCurve:cs,LineCurve:Ys,LineCurve3:wa,QuadraticBezierCurve:Zs,QuadraticBezierCurve3:Ta,SplineCurve:Js}),Aa=class extends hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Sl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ai=class extends Aa{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ys(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Zs(this.currentPoint.clone(),new ue(e,t),new ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new qs(this.currentPoint.clone(),new ue(e,t),new ue(n,s),new ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Js(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new cs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vt=class extends Ai{constructor(e){super(e),this.uuid=_s(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ai().fromJSON(s))}return this}};function Hd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=iu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Zd(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<s;u+=t){let f=i[u],g=i[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return $s(r,a,t,o,l,c,0),a}function iu(i,e,t,n,s){let r;if(s===af(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=lh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=lh(a/n|0,i[a],i[a+1],r);return r&&hs(r,r.next)&&(Qs(r),r=r.next),r}function Ei(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(hs(t,t.next)||Tt(t.prev,t,t.next)===0)){if(Qs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function $s(i,e,t,n,s,r,a){if(!i)return;!a&&r&&jd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Xd(i,n,s,r):Wd(i)){e.push(l.i,i.i,c.i),Qs(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=qd(Ei(i),e),$s(i,e,t,n,s,r,2)):a===2&&Yd(i,e,t,n,s,r):$s(Ei(i),e,t,n,s,r,1);break}}}function Wd(i){let e=i.prev,t=i,n=i.next;if(Tt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Ls(s,o,r,l,a,c,g.x,g.y)&&Tt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Xd(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Tt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),g=Math.min(h,d,u),S=Math.max(o,l,c),p=Math.max(h,d,u),m=bl(f,g,e,t,n),y=bl(S,p,e,t,n),T=i.prevZ,b=i.nextZ;for(;T&&T.z>=m&&b&&b.z<=y;){if(T.x>=f&&T.x<=S&&T.y>=g&&T.y<=p&&T!==s&&T!==a&&Ls(o,h,l,d,c,u,T.x,T.y)&&Tt(T.prev,T,T.next)>=0||(T=T.prevZ,b.x>=f&&b.x<=S&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&Ls(o,h,l,d,c,u,b.x,b.y)&&Tt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;T&&T.z>=m;){if(T.x>=f&&T.x<=S&&T.y>=g&&T.y<=p&&T!==s&&T!==a&&Ls(o,h,l,d,c,u,T.x,T.y)&&Tt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;b&&b.z<=y;){if(b.x>=f&&b.x<=S&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&Ls(o,h,l,d,c,u,b.x,b.y)&&Tt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function qd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!hs(n,s)&&ru(n,t,t.next,s)&&Ks(n,s)&&Ks(s,n)&&(e.push(n.i,t.i,s.i),Qs(t),Qs(t.next),t=i=s),t=t.next}while(t!==i);return Ei(t)}function Yd(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&nf(a,o)){let l=au(a,o);a=Ei(a,a.next),l=Ei(l,l.next),$s(a,e,t,n,s,r,0),$s(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Zd(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=iu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(tf(c))}s.sort(Jd);for(let r=0;r<s.length;r++)t=$d(s[r],t);return t}function Jd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function $d(i,e){let t=Kd(i,e);if(!t)return e;let n=au(t,i);return Ei(n,n.next),Ei(t,t.next)}function Kd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(hs(i,t))return t;do{if(hs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&su(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Ks(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Qd(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Qd(i,e){return Tt(i.prev,i,e.prev)<0&&Tt(e.next,i,i.next)<0}function jd(i,e,t,n){let s=i;do s.z===0&&(s.z=bl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ef(s)}function ef(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function bl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function tf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function su(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ls(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&su(i,e,t,n,s,r,a,o)}function nf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!sf(i,e)&&(Ks(i,e)&&Ks(e,i)&&rf(i,e)&&(Tt(i.prev,i,e.prev)||Tt(i,e.prev,e))||hs(i,e)&&Tt(i.prev,i,i.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function hs(i,e){return i.x===e.x&&i.y===e.y}function ru(i,e,t,n){let s=$r(Tt(i,e,t)),r=$r(Tt(i,e,n)),a=$r(Tt(t,n,i)),o=$r(Tt(t,n,e));return!!(s!==r&&a!==o||s===0&&Jr(i,t,e)||r===0&&Jr(i,n,e)||a===0&&Jr(t,i,n)||o===0&&Jr(t,e,n))}function Jr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function $r(i){return i>0?1:i<0?-1:0}function sf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ru(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ks(i,e){return Tt(i.prev,i,i.next)<0?Tt(i,e,i.next)>=0&&Tt(i,i.prev,e)>=0:Tt(i,e,i.prev)<0||Tt(i,i.next,e)<0}function rf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function au(i,e){let t=wl(i.i,i.x,i.y),n=wl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function lh(i,e,t,n){let s=wl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function af(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Tl=class{static triangulate(e,t,n=2){return Hd(e,t,n)}},Ln=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ch(e),hh(n,e);let a=e.length;t.forEach(ch);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,hh(n,t[l]);let o=Tl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ch(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function hh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var nn=class i extends wt{constructor(e=new Vt([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new tt(s,3)),this.setAttribute("uv",new tt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:of,T,b=!1,R,w,_,x;if(m){T=m.getSpacedPoints(h),b=!0,u=!1;let B=m.isCatmullRomCurve3?m.closed:!1;R=m.computeFrenetFrames(h,B),w=new P,_=new P,x=new P}u||(p=0,f=0,g=0,S=0);let I=o.extractPoints(c),C=I.shape,E=I.holes;!Ln.isClockWise(C)&&(C=C.reverse());for(let B=0,H=E.length;B<H;B++){let ce=E[B];Ln.isClockWise(ce)&&(E[B]=ce.reverse())}function N(B){let ce=10000000000000001e-36,ne=B[0];for(let me=1;me<=B.length;me++){let Fe=me%B.length,De=B[Fe],We=De.x-ne.x,Je=De.y-ne.y,je=We*We+Je*Je,D=Math.max(Math.abs(De.x),Math.abs(De.y),Math.abs(ne.x),Math.abs(ne.y)),yt=ce*D*D;if(je<=yt){B.splice(Fe,1),me--;continue}ne=De}}N(C),E.forEach(N);let k=E.length,G=C;for(let B=0;B<k;B++){let H=E[B];C=C.concat(H)}function $(B,H,ce){return H||qe("ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(H,ce)}let z=C.length;function se(B,H,ce){let ne,me,Fe,De=B.x-H.x,We=B.y-H.y,Je=ce.x-B.x,je=ce.y-B.y,D=De*De+We*We,yt=De*je-We*Je;if(Math.abs(yt)>Number.EPSILON){let Qe=Math.sqrt(D),ct=Math.sqrt(Je*Je+je*je),ye=H.x-We/Qe,xt=H.y+De/Qe,He=ce.x-je/ct,Xe=ce.y+Je/ct,A=((He-ye)*je-(Xe-xt)*Je)/(De*je-We*Je);ne=ye+De*A-B.x,me=xt+We*A-B.y;let v=ne*ne+me*me;if(v<=2)return new ue(ne,me);Fe=Math.sqrt(v/2)}else{let Qe=!1;De>Number.EPSILON?Je>Number.EPSILON&&(Qe=!0):De<-Number.EPSILON?Je<-Number.EPSILON&&(Qe=!0):Math.sign(We)===Math.sign(je)&&(Qe=!0),Qe?(ne=-We,me=De,Fe=Math.sqrt(D)):(ne=De,me=We,Fe=Math.sqrt(D/2))}return new ue(ne/Fe,me/Fe)}let K=[];for(let B=0,H=G.length,ce=H-1,ne=B+1;B<H;B++,ce++,ne++)ce===H&&(ce=0),ne===H&&(ne=0),K[B]=se(G[B],G[ce],G[ne]);let ae=[],ge,Ee=K.concat();for(let B=0,H=k;B<H;B++){let ce=E[B];ge=[];for(let ne=0,me=ce.length,Fe=me-1,De=ne+1;ne<me;ne++,Fe++,De++)Fe===me&&(Fe=0),De===me&&(De=0),ge[ne]=se(ce[ne],ce[Fe],ce[De]);ae.push(ge),Ee=Ee.concat(ge)}let ke;if(p===0)ke=Ln.triangulateShape(G,E);else{let B=[],H=[];for(let ce=0;ce<p;ce++){let ne=ce/p,me=f*Math.cos(ne*Math.PI/2),Fe=g*Math.sin(ne*Math.PI/2)+S;for(let De=0,We=G.length;De<We;De++){let Je=$(G[De],K[De],Fe);pe(Je.x,Je.y,-me),ne===0&&B.push(Je)}for(let De=0,We=k;De<We;De++){let Je=E[De];ge=ae[De];let je=[];for(let D=0,yt=Je.length;D<yt;D++){let Qe=$(Je[D],ge[D],Fe);pe(Qe.x,Qe.y,-me),ne===0&&je.push(Qe)}ne===0&&H.push(je)}}ke=Ln.triangulateShape(B,H)}let Q=ke.length,_e=g+S;for(let B=0;B<z;B++){let H=u?$(C[B],Ee[B],_e):C[B];b?(_.copy(R.normals[0]).multiplyScalar(H.x),w.copy(R.binormals[0]).multiplyScalar(H.y),x.copy(T[0]).add(_).add(w),pe(x.x,x.y,x.z)):pe(H.x,H.y,0)}for(let B=1;B<=h;B++)for(let H=0;H<z;H++){let ce=u?$(C[H],Ee[H],_e):C[H];b?(_.copy(R.normals[B]).multiplyScalar(ce.x),w.copy(R.binormals[B]).multiplyScalar(ce.y),x.copy(T[B]).add(_).add(w),pe(x.x,x.y,x.z)):pe(ce.x,ce.y,d/h*B)}for(let B=p-1;B>=0;B--){let H=B/p,ce=f*Math.cos(H*Math.PI/2),ne=g*Math.sin(H*Math.PI/2)+S;for(let me=0,Fe=G.length;me<Fe;me++){let De=$(G[me],K[me],ne);pe(De.x,De.y,d+ce)}for(let me=0,Fe=E.length;me<Fe;me++){let De=E[me];ge=ae[me];for(let We=0,Je=De.length;We<Je;We++){let je=$(De[We],ge[We],ne);b?pe(je.x,je.y+T[h-1].y,T[h-1].x+ce):pe(je.x,je.y,d+ce)}}}Y(),te();function Y(){let B=s.length/3;if(u){let H=0,ce=z*H;for(let ne=0;ne<Q;ne++){let me=ke[ne];Be(me[2]+ce,me[1]+ce,me[0]+ce)}H=h+p*2,ce=z*H;for(let ne=0;ne<Q;ne++){let me=ke[ne];Be(me[0]+ce,me[1]+ce,me[2]+ce)}}else{for(let H=0;H<Q;H++){let ce=ke[H];Be(ce[2],ce[1],ce[0])}for(let H=0;H<Q;H++){let ce=ke[H];Be(ce[0]+z*h,ce[1]+z*h,ce[2]+z*h)}}n.addGroup(B,s.length/3-B,0)}function te(){let B=s.length/3,H=0;Z(G,H),H+=G.length;for(let ce=0,ne=E.length;ce<ne;ce++){let me=E[ce];Z(me,H),H+=me.length}n.addGroup(B,s.length/3-B,1)}function Z(B,H){let ce=B.length;for(;--ce>=0;){let ne=ce,me=ce-1;me<0&&(me=B.length-1);for(let Fe=0,De=h+p*2;Fe<De;Fe++){let We=z*Fe,Je=z*(Fe+1),je=H+ne+We,D=H+me+We,yt=H+me+Je,Qe=H+ne+Je;Te(je,D,yt,Qe)}}}function pe(B,H,ce){l.push(B),l.push(H),l.push(ce)}function Be(B,H,ce){Ve(B),Ve(H),Ve(ce);let ne=s.length/3,me=y.generateTopUV(n,s,ne-3,ne-2,ne-1);Se(me[0]),Se(me[1]),Se(me[2])}function Te(B,H,ce,ne){Ve(B),Ve(H),Ve(ne),Ve(H),Ve(ce),Ve(ne);let me=s.length/3,Fe=y.generateSideWallUV(n,s,me-6,me-3,me-2,me-1);Se(Fe[0]),Se(Fe[1]),Se(Fe[3]),Se(Fe[1]),Se(Fe[2]),Se(Fe[3])}function Ve(B){s.push(l[B*3+0]),s.push(l[B*3+1]),s.push(l[B*3+2])}function Se(B){r.push(B.x),r.push(B.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return lf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Sl[s.type]().fromJSON(s)),new i(n,e.options)}},of={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ue(r,a),new ue(o,l),new ue(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],S=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ue(a,1-l),new ue(c,1-d),new ue(u,1-g),new ue(S,1-m)]:[new ue(o,1-l),new ue(h,1-d),new ue(f,1-g),new ue(p,1-m)]}};function lf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var us=class i extends Ma{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var js=class i extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],g=[],S=[],p=[];for(let m=0;m<h;m++){let y=m*u-a;for(let T=0;T<c;T++){let b=T*d-r;g.push(b,-y,0),S.push(0,0,1),p.push(T/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let T=y+c*m,b=y+c*(m+1),R=y+1+c*(m+1),w=y+1+c*m;f.push(T,b,w),f.push(b,R,w)}this.setIndex(f),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(S,3)),this.setAttribute("uv",new tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var er=class i extends wt{constructor(e=new Vt([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new tt(s,3)),this.setAttribute("normal",new tt(r,3)),this.setAttribute("uv",new tt(a,2));function c(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,g=u.holes;Ln.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let y=g[p];Ln.isClockWise(y)===!0&&(g[p]=y.reverse())}let S=Ln.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let y=g[p];f=f.concat(y)}for(let p=0,m=f.length;p<m;p++){let y=f[p];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let p=0,m=S.length;p<m;p++){let y=S[p],T=y[0]+d,b=y[1]+d,R=y[2]+d;n.push(T,b,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return cf(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function cf(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Kn=class i extends wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new P,u=new P,f=[],g=[],S=[],p=[];for(let m=0;m<=n;m++){let y=[],T=m/n,b=a+T*o,R=e*Math.cos(b),w=Math.sqrt(e*e-R*R),_=0;m===0&&a===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let x=0;x<=t;x++){let I=x/t,C=s+I*r;d.x=-w*Math.cos(C),d.y=R,d.z=w*Math.sin(C),g.push(d.x,d.y,d.z),u.copy(d).normalize(),S.push(u.x,u.y,u.z),p.push(I+_,1-T),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let T=h[m][y+1],b=h[m][y],R=h[m+1][y],w=h[m+1][y+1];(m!==0||a>0)&&f.push(T,b,w),(m!==n-1||l<Math.PI)&&f.push(b,R,w)}this.setIndex(f),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(S,3)),this.setAttribute("uv",new tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Di(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(uh(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(uh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Jt(i){let e={};for(let t=0;t<i.length;t++){let n=Di(i[t]);for(let s in n)e[s]=n[s]}return e}function uh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function nc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var ou={clone:Di,merge:Jt},uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,df=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ot=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uf,this.fragmentShader=df,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Di(e.uniforms),this.uniformsGroups=hf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new $e().setHex(s.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new lt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ea=class extends Ot{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var tr=class extends ai{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Io,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Wa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ra=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ca=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ji(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Kr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ci=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ia=class extends ci{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vl,endingEnd:vl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yl:r=e,o=2*t-n;break;case Ml:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yl:a=e,l=2*n-t;break;case Ml:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),S=g*g,p=S*g,m=-u*p+2*u*S-u*g,y=(1+u)*p+(-1.5-2*u)*S+(-.5+u)*g+1,T=(-1-f)*p+(1.5+f)*S+.5*g,b=f*p-f*S;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+y*a[c+R]+T*a[l+R]+b*a[d+R];return r}},Pa=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},La=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Da=class extends ci{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(s-t),S=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*S+a[l+p]*g;return r}let u=o*2,f=e-1;for(let g=0;g!==o;++g){let S=a[c+g],p=a[l+g],m=f*u+g*2,y=d[m],T=d[m+1],b=e*u+g*2,R=h[b],w=h[b+1],_=pf(n,t,y,R,s);r[g]=lu(_,S,T,w,p)}return r}};function lu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function ff(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function pf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=lu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=ff(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ji(t,this.TimeBufferType),this.values=Ji(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ji(e.times,Array),values:Ji(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Kr(e.settings)&&(n.settings={inTangents:Ji(e.settings.inTangents,Array),outTangents:Ji(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new La(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Da(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Us:t=this.InterpolantFactoryMethodDiscrete;break;case fa:t=this.InterpolantFactoryMethodLinear;break;case ta:t=this.InterpolantFactoryMethodSmooth;break;case xl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Us;case this.InterpolantFactoryMethodLinear:return fa;case this.InterpolantFactoryMethodSmooth:return ta;case this.InterpolantFactoryMethodBezier:return xl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Kr(this.settings)&&(dh(this.settings.inTangents,e),dh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Kr(this.settings)&&(fh(this.settings.inTangents,e),fh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&dd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ta,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let S=t[d+g];if(S!==t[u+g]||S!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Kr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function dh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function fh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=fa;var hi=class extends un{constructor(e,t,n){super(e,t,n)}};hi.prototype.ValueTypeName="bool";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=Us;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};Na.prototype.ValueTypeName="color";var Ua=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};Ua.prototype.ValueTypeName="number";var Fa=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Dt.slerpFlat(r,0,a,c-o,a,c,l);return r}},nr=class extends un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Fa(this.times,this.values,this.getValueSize(),e)}};nr.prototype.ValueTypeName="quaternion";nr.prototype.InterpolantFactoryMethodSmooth=void 0;var ui=class extends un{constructor(e,t,n){super(e,t,n)}};ui.prototype.ValueTypeName="string";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=Us;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};Oa.prototype.ValueTypeName="vector";var ia={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(ph(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!ph(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ph(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ba=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cu=new Ba,ds=class{constructor(e){this.manager=e!==void 0?e:cu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ds.DEFAULT_MATERIAL_NAME="__DEFAULT";var $i=new WeakMap,za=class extends ds{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ia.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=$i.get(a);d===void 0&&(d=[],$i.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=ns("img");function l(){h(),t&&t(this);let d=$i.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}$i.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),ia.remove(`image:${e}`);let u=$i.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}$i.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ia.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ir=class extends ds{constructor(e){super(e)}load(e,t,n,s){let r=new Zt,a=new za(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ka=class extends jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var _l=new lt,mh=new P,gh=new P,Va=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new li,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;mh.setFromMatrixPosition(e.matrixWorld),t.position.copy(mh),gh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){_l.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(_l,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ts||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(_l)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Qr=new P,jr=new Dt,Cn=new P,sr=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Qr,jr,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qr,jr,Cn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Qr,jr,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qr,jr,Cn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},si=new P,_h=new ue,xh=new ue,Kt=class extends sr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pa*2*Math.atan(Math.tan(Xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(si.x,si.y).multiplyScalar(-e/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-e/si.z)}getViewSize(e,t){return this.getViewBounds(e,_h,xh),t.subVectors(xh,_h)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var rr=class extends sr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Al=class extends Va{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ar=class extends ka{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new Al}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ki=-90,Qi=1,fs=class extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(Ki,Qi,e,t);s.layers=this.layers,this.add(s);let r=new Kt(Ki,Qi,e,t);r.layers=this.layers,this.add(r);let a=new Kt(Ki,Qi,e,t);a.layers=this.layers,this.add(a);let o=new Kt(Ki,Qi,e,t);o.layers=this.layers,this.add(o);let l=new Kt(Ki,Qi,e,t);l.layers=this.layers,this.add(l);let c=new Kt(Ki,Qi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ga=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ic="\\[\\]\\.:\\/",mf=new RegExp("["+ic+"]","g"),sc="[^"+ic+"]",gf="[^"+ic.replace("\\.","")+"]",_f=/((?:WC+[\/:])*)/.source.replace("WC",sc),xf=/(WCOD+)?/.source.replace("WCOD",gf),vf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sc),yf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sc),Mf=new RegExp("^"+_f+xf+vf+yf+"$"),Sf=["material","materials","bones","map"],ea=["__proto__","constructor","prototype"],El=class{constructor(e,t,n){let s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mf,"")}static parseTrackName(e){let t=Mf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(ea.includes(n)||ea.includes(t.objectIndex)||ea.includes(s)||ea.includes(r)){qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=El;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A2=new Float32Array(1);var hc=class hc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};hc.prototype.isMatrix2=!0;var Rl=hc;function rc(i,e,t,n){let s=bf(n);switch(t){case Yl:return i*e;case Ja:return i*e/s.components*s.byteLength;case $a:return i*e/s.components*s.byteLength;case pi:return i*e*2/s.components*s.byteLength;case Ka:return i*e*2/s.components*s.byteLength;case Zl:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case Qa:return i*e*4/s.components*s.byteLength;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case dr:case fr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eo:case no:return Math.max(i,16)*Math.max(e,8)/4;case ja:case to:return Math.max(i,8)*Math.max(e,8)/2;case io:case so:case ao:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ro:case pr:case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ho:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case uo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case po:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case mo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case go:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _o:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case yo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case So:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case bo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wo:case To:case Ao:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Eo:case Ro:return Math.ceil(i/4)*Math.ceil(e/4)*8;case mr:case Co:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bf(i){switch(i){case sn:case Hl:return{byteLength:1,components:1};case gs:case Wl:case Tn:return{byteLength:2,components:1};case Ya:case Za:return{byteLength:2,components:4};case wn:case qa:case tn:return{byteLength:4,components:1};case Xl:case ql:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Pu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Pf(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let g=1;g<u.length;g++){let S=u[f],p=u[g];p.start<=S.start+S.count+1?S.count=Math.max(S.count,p.start+p.count-S.start):(++f,u[f]=p)}u.length=f+1;for(let g=0,S=u.length;g<S;g++){let p=u[g];i.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Df=`#ifdef USE_ALPHAHASH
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
#endif`,Nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ff=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bf=`#ifdef USE_AOMAP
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
#endif`,zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kf=`#ifdef USE_BATCHING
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
#endif`,Vf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xf=`#ifdef USE_IRIDESCENCE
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
#endif`,qf=`#ifdef USE_BUMPMAP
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tp=`#define PI 3.141592653589793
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
} // validated`,np=`vec3 transformedNormal = objectNormal;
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
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,op="gl_FragColor = linearToOutputTexel( gl_FragColor );",lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_p=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xp=`#ifdef USE_GRADIENTMAP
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
}`,vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bp=`#ifdef USE_ANISOTROPY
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
#endif`,wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rp=`PhysicalMaterial material;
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
#endif`,Cp=`uniform sampler2D dfgLUT;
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
}`,Ip=`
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
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vp=`#if defined( USE_POINTS_UV )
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
#endif`,Gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xp=`#if defined( USE_MORPHCOLORS )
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
#endif`,qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`#ifdef USE_MORPHTARGETS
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
#endif`,Zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$p=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,em=`#ifdef USE_NORMALMAP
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
#endif`,tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,am=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gm=`float getShadowMask() {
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
}`,_m=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xm=`#ifdef USE_SKINNING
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
#endif`,vm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ym=`#ifdef USE_SKINNING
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
#endif`,Mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,Am=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lm=`uniform sampler2D t2D;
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform float backgroundBlurriness;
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`#include <common>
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
}`,Bm=`#if DEPTH_PACKING == 3200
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
}`,zm=`#define DISTANCE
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
}`,km=`#define DISTANCE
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`uniform float scale;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Xm=`#include <common>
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
}`,qm=`uniform vec3 diffuse;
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
}`,Ym=`#define LAMBERT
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
}`,Zm=`#define LAMBERT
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
}`,Jm=`#define MATCAP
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
}`,$m=`#define MATCAP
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
}`,Km=`#define NORMAL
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
}`,Qm=`#define NORMAL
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
}`,jm=`#define PHONG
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
}`,e0=`#define PHONG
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
}`,t0=`#define STANDARD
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
}`,n0=`#define STANDARD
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
}`,i0=`#define TOON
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
}`,s0=`#define TOON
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
}`,r0=`uniform float size;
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
}`,a0=`uniform vec3 diffuse;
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
}`,o0=`#include <common>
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
}`,l0=`uniform vec3 color;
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
}`,c0=`uniform float rotation;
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
}`,h0=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Lf,alphahash_pars_fragment:Df,alphamap_fragment:Nf,alphamap_pars_fragment:Uf,alphatest_fragment:Ff,alphatest_pars_fragment:Of,aomap_fragment:Bf,aomap_pars_fragment:zf,batching_pars_vertex:kf,batching_vertex:Vf,begin_vertex:Gf,beginnormal_vertex:Hf,bsdfs:Wf,iridescence_fragment:Xf,bumpmap_pars_fragment:qf,clipping_planes_fragment:Yf,clipping_planes_pars_fragment:Zf,clipping_planes_pars_vertex:Jf,clipping_planes_vertex:$f,color_fragment:Kf,color_pars_fragment:Qf,color_pars_vertex:jf,color_vertex:ep,common:tp,defaultnormal_vertex:np,displacementmap_pars_vertex:ip,displacementmap_vertex:sp,emissivemap_fragment:rp,emissivemap_pars_fragment:ap,colorspace_fragment:op,colorspace_pars_fragment:lp,envmap_fragment:cp,envmap_common_pars_fragment:hp,envmap_pars_fragment:up,envmap_pars_vertex:dp,envmap_physical_pars_fragment:bp,envmap_vertex:fp,fog_vertex:pp,fog_pars_vertex:mp,fog_fragment:gp,fog_pars_fragment:_p,gradientmap_pars_fragment:xp,lightmap_pars_fragment:vp,lights_lambert_fragment:yp,lights_lambert_pars_fragment:Mp,lights_pars_begin:Sp,lights_toon_fragment:wp,lights_toon_pars_fragment:Tp,lights_phong_fragment:Ap,lights_phong_pars_fragment:Ep,lights_physical_fragment:Rp,lights_physical_pars_fragment:Cp,lights_fragment_begin:Ip,lights_fragment_maps:Pp,lights_fragment_end:Lp,lightprobes_pars_fragment:Dp,logdepthbuf_fragment:Np,logdepthbuf_pars_fragment:Up,logdepthbuf_pars_vertex:Fp,logdepthbuf_vertex:Op,map_fragment:Bp,map_pars_fragment:zp,map_particle_fragment:kp,map_particle_pars_fragment:Vp,metalnessmap_fragment:Gp,metalnessmap_pars_fragment:Hp,morphinstance_vertex:Wp,morphcolor_vertex:Xp,morphnormal_vertex:qp,morphtarget_pars_vertex:Yp,morphtarget_vertex:Zp,normal_fragment_begin:Jp,normal_fragment_maps:$p,normal_pars_fragment:Kp,normal_pars_vertex:Qp,normal_vertex:jp,normalmap_pars_fragment:em,clearcoat_normal_fragment_begin:tm,clearcoat_normal_fragment_maps:nm,clearcoat_pars_fragment:im,iridescence_pars_fragment:sm,opaque_fragment:rm,packing:am,premultiplied_alpha_fragment:om,project_vertex:lm,dithering_fragment:cm,dithering_pars_fragment:hm,roughnessmap_fragment:um,roughnessmap_pars_fragment:dm,shadowmap_pars_fragment:fm,shadowmap_pars_vertex:pm,shadowmap_vertex:mm,shadowmask_pars_fragment:gm,skinbase_vertex:_m,skinning_pars_vertex:xm,skinning_vertex:vm,skinnormal_vertex:ym,specularmap_fragment:Mm,specularmap_pars_fragment:Sm,tonemapping_fragment:bm,tonemapping_pars_fragment:wm,transmission_fragment:Tm,transmission_pars_fragment:Am,uv_pars_fragment:Em,uv_pars_vertex:Rm,uv_vertex:Cm,worldpos_vertex:Im,background_vert:Pm,background_frag:Lm,backgroundCube_vert:Dm,backgroundCube_frag:Nm,cube_vert:Um,cube_frag:Fm,depth_vert:Om,depth_frag:Bm,distance_vert:zm,distance_frag:km,equirect_vert:Vm,equirect_frag:Gm,linedashed_vert:Hm,linedashed_frag:Wm,meshbasic_vert:Xm,meshbasic_frag:qm,meshlambert_vert:Ym,meshlambert_frag:Zm,meshmatcap_vert:Jm,meshmatcap_frag:$m,meshnormal_vert:Km,meshnormal_frag:Qm,meshphong_vert:jm,meshphong_frag:e0,meshphysical_vert:t0,meshphysical_frag:n0,meshtoon_vert:i0,meshtoon_frag:s0,points_vert:r0,points_frag:a0,shadow_vert:o0,shadow_frag:l0,sprite_vert:c0,sprite_frag:h0},xr=class extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Gs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new en(5,5,5),r=new Ot({name:"CubemapFromEquirect",uniforms:Di(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Ci});r.uniforms.tEquirect.value=t;let a=new _t(s,r),o=t.minFilter;return t.minFilter===Pi&&(t.minFilter=kt),new fs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},No=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new fs(1,10,null),this._boxMesh=new _t(new en(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Qn||e.mapping===fi?(this._cubemapMaterial===null&&(this._cubemapMaterial=uu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Uo(i,e,t){return new xr(i,{minFilter:Pi,generateMipmaps:e,type:Tn,colorSpace:wi,depthBuffer:t})}function vs(i,e,t){return new Ot({name:i,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:Gt,blending:Ci,depthTest:!1,depthWrite:!1})}function hu(i){return vs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function uu(i){return vs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var u0=256,du=256,d0=512,fc=class{constructor(e){this._cubeMapGenerator=new No(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Po(6/r),16),u0),o=Math.min(2*a,du),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Uo(a,!1,!1),n.texture.minFilter=kt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=f0());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Qn||e.mapping===fi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Po(s),du),d0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Uo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function f0(){return vs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Re={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},zn={basic:{uniforms:Jt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Jt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Jt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Jt([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Jt([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new $e(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Jt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Jt([Re.points,Re.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Jt([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Jt([Re.common,Re.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Jt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Jt([Re.sprite,Re.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:Jt([Re.common,Re.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:Jt([Re.lights,Re.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};zn.physical={uniforms:Jt([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Lo={r:0,b:0,g:0},p0=new lt,Lu=new Ke;Lu.set(-1,0,0,0,1,0,0,0,1);function m0(i,e,t,n,s,r){let a=new $e(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,g=null;function S(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){let _=w.mapping;(_===Qn||_===fi||_===lr||_===cr)&&R.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(R):w=e.get(w)}return w}function p(R){let w=R.background,_=f.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(R,_));let x=R.backgroundBlurriness;if(_.texture!==w||_.version!==w.pmremVersion||_.blurriness!==x){let I=w.image;if(!(I&&(w.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new fc(i)),_.renderTarget=g.fromTexture(w,x,_.renderTarget),_.texture!==w&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),w.addEventListener("dispose",_.onTextureDispose),_.texture=w),_.version=w.pmremVersion,_.blurriness=x}return _.renderTarget.texture}function m(R){let w=!1,_=S(R);_===null?T(a,o):_&&_.isColor&&(T(_,1),w=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?t.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(R,w){let _=S(w);_&&_.isCubeTexture?(c===void 0&&(c=new _t(new en(1,1,1),new Ot({name:"BackgroundCubeMaterial",uniforms:Di(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(p0.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lu),c.material.toneMapped=st.getTransfer(_.colorSpace)!==mt,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new _t(new js(2,2),new Ot({name:"BackgroundMaterial",uniforms:Di(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=st.getTransfer(_.colorSpace)!==mt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function T(R,w){R.getRGB(Lo,nc(i)),t.buffers.color.setClear(Lo.r,Lo.g,Lo.b,w,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(R,w=1){a.set(R),o=w,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,T(a,o)},render:m,addToRenderList:y,dispose:b}}function g0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(E,O,N,k,G){let $=!1,z=d(E,k,N,O);r!==z&&(r=z,c(r.object)),$=f(E,k,N,G),$&&g(E,k,N,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,b(E,O,N,k),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function d(E,O,N,k){let G=k.wireframe===!0,$=n[O.id];$===void 0&&($={},n[O.id]=$);let z=E.isInstancedMesh===!0?E.id:0,se=$[z];se===void 0&&(se={},$[z]=se);let K=se[N.id];K===void 0&&(K={},se[N.id]=K);let ae=K[G];return ae===void 0&&(ae=u(l()),K[G]=ae),ae}function u(E){let O=[],N=[],k=[];for(let G=0;G<t;G++)O[G]=0,N[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:N,attributeDivisors:k,object:E,attributes:{},index:null}}function f(E,O,N,k){let G=r.attributes,$=O.attributes,z=0,se=N.getAttributes();for(let K in se)if(se[K].location>=0){let ge=G[K],Ee=$[K];if(Ee===void 0&&(K==="instanceMatrix"&&E.instanceMatrix&&(Ee=E.instanceMatrix),K==="instanceColor"&&E.instanceColor&&(Ee=E.instanceColor)),ge===void 0||ge.attribute!==Ee||Ee&&ge.data!==Ee.data)return!0;z++}return r.attributesNum!==z||r.index!==k}function g(E,O,N,k){let G={},$=O.attributes,z=0,se=N.getAttributes();for(let K in se)if(se[K].location>=0){let ge=$[K];ge===void 0&&(K==="instanceMatrix"&&E.instanceMatrix&&(ge=E.instanceMatrix),K==="instanceColor"&&E.instanceColor&&(ge=E.instanceColor));let Ee={};Ee.attribute=ge,ge&&ge.data&&(Ee.data=ge.data),G[K]=Ee,z++}r.attributes=G,r.attributesNum=z,r.index=k}function S(){let E=r.newAttributes;for(let O=0,N=E.length;O<N;O++)E[O]=0}function p(E){m(E,0)}function m(E,O){let N=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;N[E]=1,k[E]===0&&(i.enableVertexAttribArray(E),k[E]=1),G[E]!==O&&(i.vertexAttribDivisor(E,O),G[E]=O)}function y(){let E=r.newAttributes,O=r.enabledAttributes;for(let N=0,k=O.length;N<k;N++)O[N]!==E[N]&&(i.disableVertexAttribArray(N),O[N]=0)}function T(E,O,N,k,G,$,z){z===!0?i.vertexAttribIPointer(E,O,N,G,$):i.vertexAttribPointer(E,O,N,k,G,$)}function b(E,O,N,k){S();let G=k.attributes,$=N.getAttributes(),z=O.defaultAttributeValues;for(let se in $){let K=$[se];if(K.location>=0){let ae=G[se];if(ae===void 0&&(se==="instanceMatrix"&&E.instanceMatrix&&(ae=E.instanceMatrix),se==="instanceColor"&&E.instanceColor&&(ae=E.instanceColor)),ae!==void 0){let ge=ae.normalized,Ee=ae.itemSize,ke=e.get(ae);if(ke===void 0)continue;let Q=ke.buffer,_e=ke.type,Y=ke.bytesPerElement,te=_e===i.INT||_e===i.UNSIGNED_INT||ae.gpuType===qa;if(ae.isInterleavedBufferAttribute){let Z=ae.data,pe=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,Be=ae.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let Te=0;Te<K.locationSize;Te++)m(K.location+Te,Z.meshPerAttribute);E.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Te=0;Te<K.locationSize;Te++)p(K.location+Te);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Te=0;Te<K.locationSize;Te++)T(K.location+Te,Ee/K.locationSize,_e,ge,pe*Y,(Be+Ee/K.locationSize*Te)*Y,te)}else{if(ae.isInstancedBufferAttribute){for(let Z=0;Z<K.locationSize;Z++)m(K.location+Z,ae.meshPerAttribute);E.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Z=0;Z<K.locationSize;Z++)p(K.location+Z);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Z=0;Z<K.locationSize;Z++)T(K.location+Z,Ee/K.locationSize,_e,ge,Ee*Y,Ee/K.locationSize*Z*Y,te)}}else if(z!==void 0){let ge=z[se];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(K.location,ge);break;case 3:i.vertexAttrib3fv(K.location,ge);break;case 4:i.vertexAttrib4fv(K.location,ge);break;default:i.vertexAttrib1fv(K.location,ge)}}}}y()}function R(){I();for(let E in n){let O=n[E];for(let N in O){let k=O[N];for(let G in k){let $=k[G];for(let z in $)h($[z].object),delete $[z];delete k[G]}}delete n[E]}}function w(E){if(n[E.id]===void 0)return;let O=n[E.id];for(let N in O){let k=O[N];for(let G in k){let $=k[G];for(let z in $)h($[z].object),delete $[z];delete k[G]}}delete n[E.id]}function _(E){for(let O in n){let N=n[O];for(let k in N){let G=N[k];if(G[E.id]===void 0)continue;let $=G[E.id];for(let z in $)h($[z].object),delete $[z];delete G[E.id]}}}function x(E){for(let O in n){let N=n[O],k=E.isInstancedMesh===!0?E.id:0,G=N[k];if(G!==void 0){for(let $ in G){let z=G[$];for(let se in z)h(z[se].object),delete z[se];delete G[$]}delete N[k],Object.keys(N).length===0&&delete n[O]}}}function I(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:x,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:p,disableUnusedAttributes:y}}function _0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function x0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==An&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let x=_===Tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==sn&&_!==tn&&!x&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ye("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:b,maxSamples:R,samples:w}}function v0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Sn,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,S=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,T=y*4,b=m.clippingState||null;l.value=b,b=h(g,u,T,f);for(let R=0;R!==T;++R)b[R]=t[R];m.clippingState=b,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let S=d!==null?d.length:0,p=null;if(S!==0){if(p=l.value,g!==!0||p===null){let m=f+S*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,b=f;T!==S;++T,b+=4)a.copy(d[T]).applyMatrix4(y,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,p}}var fu=256,y0=3,M0=20,Du=256,Nu=16,S0=3,b0=new P,w0=new $e,Fo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new No(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=b0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(w0));let p=new fs(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fu,Po(e))}_fromTexture(e,t){e.mapping===Qn||e.mapping===fi?this._setSize(e.image.length===0?fu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Uo(e,!1,!1),n=Math.log2(e)-y0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Uo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=T0(),this._integrationMaterial=A0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Nu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-S0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Du*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=E0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function T0(){return vs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Du}u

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
	`)}function A0(){return vs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nu}},`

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
	`)}function E0(){return vs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${M0}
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
	`)}function R0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===lr||f===cr)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let S=new xr(g.height);return S.fromEquirectangularTexture(i,u),e.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===lr||f===cr,S=f===Qn||f===fi;if(g||S){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Fo(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return g&&y&&y.height>0||S&&y&&l(y)?(n===null&&(n=new Fo(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===lr?u.mapping=Qn:f===cr&&(u.mapping=fi),u}function l(u){let f=0,g=6;for(let S=0;S<g;S++)u[S]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function C0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Pn("WebGLRenderer: "+n+" extension not supported."),s}}}function I0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let S=r.get(g);S&&(e.remove(S),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function h(g){let S=g.attributes;for(let p in S)e.update(S[p],i.ARRAY_BUFFER)}function d(g){let S=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let y=S!==null?S.count:p.count-1,T=p.count>=65535?os:as,b=new T(Math.ceil(y/3)*6,1),R=b.array;if(S!==null){let _=S.array;m=S.version;for(let x=0,I=0;x<y;x+=3){let C=_[x+0],E=_[x+1],O=_[x+2];R[I++]=C,R[I++]=E,R[I++]=E,R[I++]=O,R[I++]=O,R[I++]=C}}else{m=p.version;for(let _=0,x=0;_<y;_+=3){let I=_+0,C=_+1,E=_+2;R[x++]=I,R[x++]=C,R[x++]=C,R[x++]=E,R[x++]=E,R[x++]=I}}b.version=m;let w=r.get(g);w&&e.remove(w),r.set(g,b)}function u(g){let S=r.get(g);if(S){let p=g.index;p!==null&&S.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let S=s[g].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function P0(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let S=0;for(let p=0;p<f;p++)S+=u[p];t.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function L0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function D0(i,e,t){let n=new WeakMap,s=new ut;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let I=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),S===!0&&(T=3);let b=o.attributes.position.count*T,R=1;b>e.maxTextureSize&&(R=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*R*4*d),_=new Os(w,b,R,d);_.type=tn,_.needsUpdate=!0;let x=T*4;for(let C=0;C<d;C++){let E=p[C],O=m[C],N=y[C],k=b*R*4*C;for(let G=0;G<E.count;G++){let $=G*x;f===!0&&(s.fromBufferAttribute(E,G),w[k+$+0]=s.x,w[k+$+1]=s.y,w[k+$+2]=s.z,w[k+$+3]=0),g===!0&&(s.fromBufferAttribute(O,G),w[k+$+4]=s.x,w[k+$+5]=s.y,w[k+$+6]=s.z,w[k+$+7]=0),S===!0&&(s.fromBufferAttribute(N,G),w[k+$+8]=s.x,w[k+$+9]=s.y,w[k+$+10]=s.z,w[k+$+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new ue(b,R)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function N0(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var U0={[Nl]:"LINEAR_TONE_MAPPING",[Ul]:"REINHARD_TONE_MAPPING",[Fl]:"CINEON_TONE_MAPPING",[Ol]:"ACES_FILMIC_TONE_MAPPING",[zl]:"AGX_TONE_MAPPING",[kl]:"NEUTRAL_TONE_MAPPING",[Bl]:"CUSTOM_TONE_MAPPING"};function F0(i,e,t,n,s,r){let a=new cn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new wt;h.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new tt([0,2,0,0,2,0],2));let d=new Ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new _t(h,d),f=new rr(-1,1,1,-1,0,1),g=null,S=null,p=!1,m,y=null,T=[],b=!1,R=performance.now();this.setSize=function(w,_){a.setSize(w,_),o!==null&&o.setSize(w,_),l!==null&&l.setSize(w,_);for(let x=0;x<T.length;x++){let I=T[x];I.setSize&&I.setSize(w,_)}},this.setEffects=function(w){T=w,b=T.length>0&&T[0].isRenderPass===!0;let _=a.width,x=a.height;T.length>0&&o===null&&(o=new cn(_,x,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new cn(_,x,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&T.some(C=>C.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Jn(_,x),r===!0&&(c.format=On,c.type=Li)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let C=0;C<T.length;C++){let E=T[C];E.setSize&&E.setSize(_,x),I&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(w,_){if(p||w.toneMapping===Fn&&T.length===0)return!1;if(y=_,_!==null){let x=_.width,I=_.height;(a.width!==x||a.height!==I)&&this.setSize(x,I)}return b===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Fn,!0},this.hasRenderPass=function(){return b},this.end=function(w){w.toneMapping=m,p=!0;let _=performance.now(),x=(_-R)/1e3;R=_;let I=a,C=o;for(let E=0;E<T.length;E++){let O=T[E];O.enabled!==!1&&(O.render(w,C,I,x),O.needsSwap!==!1&&(I=C,C=C===o?l:o))}if(g!==w.outputColorSpace||S!==w.toneMapping){g=w.outputColorSpace,S=w.toneMapping,d.defines={},st.getTransfer(g)===mt&&(d.defines.SRGB_TRANSFER="");let E=U0[S];E&&(d.defines[E]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,w.setRenderTarget(y),w.render(u,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Uu=new Zt,Fu=new Jn(1,1),Ou=new Ws(1),Bu=new Os,zu=new _a,ku=new Gs,pu=[],mu=[],gu=new Float32Array(16),_u=new Float32Array(9),xu=new Float32Array(4);function ys(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=pu[s];if(r===void 0&&(r=new Float32Array(s),pu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Bo(i,e){let t=mu[e];t===void 0&&(t=new Int32Array(e),mu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function O0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function B0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),Ut(t,e)}}function z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),Ut(t,e)}}function k0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),Ut(t,e)}}function V0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;xu.set(n),i.uniformMatrix2fv(this.addr,!1,xu),Ut(t,n)}}function G0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;_u.set(n),i.uniformMatrix3fv(this.addr,!1,_u),Ut(t,n)}}function H0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;gu.set(n),i.uniformMatrix4fv(this.addr,!1,gu),Ut(t,n)}}function W0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function X0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),Ut(t,e)}}function q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),Ut(t,e)}}function Y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),Ut(t,e)}}function Z0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function J0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),Ut(t,e)}}function $0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),Ut(t,e)}}function K0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),Ut(t,e)}}function zo(i){return i.version===0&&(i.compareFunction=Kl,i.needsUpdate=!0),i}function Q0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=zo(Fu):r=Uu,t.setTexture2D(e||r,s)}function j0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||zu,s)}function e1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=zo(Ou):r=ku,t.setTextureCube(e||r,s)}function t1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Bu,s)}function n1(i){switch(i){case 5126:return O0;case 35664:return B0;case 35665:return z0;case 35666:return k0;case 35674:return V0;case 35675:return G0;case 35676:return H0;case 5124:case 35670:return W0;case 35667:case 35671:return X0;case 35668:case 35672:return q0;case 35669:case 35673:return Y0;case 5125:return Z0;case 36294:return J0;case 36295:return $0;case 36296:return K0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return e1;case 36289:case 36303:case 36311:case 36292:return t1}}function i1(i,e){i.uniform1fv(this.addr,e)}function s1(i,e){let t=ys(e,this.size,2);i.uniform2fv(this.addr,t)}function r1(i,e){let t=ys(e,this.size,3);i.uniform3fv(this.addr,t)}function a1(i,e){let t=ys(e,this.size,4);i.uniform4fv(this.addr,t)}function o1(i,e){let t=ys(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function l1(i,e){let t=ys(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function c1(i,e){let t=ys(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function h1(i,e){i.uniform1iv(this.addr,e)}function u1(i,e){i.uniform2iv(this.addr,e)}function d1(i,e){i.uniform3iv(this.addr,e)}function f1(i,e){i.uniform4iv(this.addr,e)}function p1(i,e){i.uniform1uiv(this.addr,e)}function m1(i,e){i.uniform2uiv(this.addr,e)}function g1(i,e){i.uniform3uiv(this.addr,e)}function _1(i,e){i.uniform4uiv(this.addr,e)}function x1(i,e,t){let n=this.cache,s=e.length,r=Bo(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=zo(Fu):a=Uu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function v1(i,e,t){let n=this.cache,s=e.length,r=Bo(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||zu,r[a])}function y1(i,e,t){let n=this.cache,s=e.length,r=Bo(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=zo(Ou):a=ku;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function M1(i,e,t){let n=this.cache,s=e.length,r=Bo(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Bu,r[a])}function S1(i){switch(i){case 5126:return i1;case 35664:return s1;case 35665:return r1;case 35666:return a1;case 35674:return o1;case 35675:return l1;case 35676:return c1;case 5124:case 35670:return h1;case 35667:case 35671:return u1;case 35668:case 35672:return d1;case 35669:case 35673:return f1;case 5125:return p1;case 36294:return m1;case 36295:return g1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return x1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return y1;case 36289:case 36303:case 36311:case 36292:return M1}}var pc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=n1(t.type)}},mc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=S1(t.type)}},gc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},uc=/(\w+)(\])?(\[|\.)?/g;function vu(i,e){i.seq.push(e),i.map[e.id]=e}function b1(i,e,t){let n=i.name,s=n.length;for(uc.lastIndex=0;;){let r=uc.exec(n),a=uc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){vu(t,c===void 0?new pc(o,i,e):new mc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new gc(o),vu(t,d)),t=d}}}var xs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);b1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function yu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var w1=37297,T1=0;function A1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Mu=new Ke;function E1(i){st._getMatrix(Mu,st.workingColorSpace,i);let e=`mat3( ${Mu.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case Fs:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Su(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+A1(i.getShaderSource(e),o)}else return r}function R1(i,e){let t=E1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var C1={[Nl]:"Linear",[Ul]:"Reinhard",[Fl]:"Cineon",[Ol]:"ACESFilmic",[zl]:"AgX",[kl]:"Neutral",[Bl]:"Custom"};function I1(i,e){let t=C1[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Do=new P;function P1(){st.getLuminanceCoefficients(Do);let i=Do.x.toFixed(4),e=Do.y.toFixed(4),t=Do.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function D1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function N1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function _r(i){return i!==""}function bu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function wu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var U1=/^[ \t]*#include +<([\w\d./]+)>/gm;function _c(i){return i.replace(U1,F1)}function F1(i,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _c(t)}var O1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tu(i){return i.replace(O1,B1)}function B1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Au(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var z1={[Ri]:"SHADOWMAP_TYPE_PCF",[ps]:"SHADOWMAP_TYPE_VSM"};function k1(i){return z1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var V1={[fi]:"ENVMAP_MODE_REFRACTION"};function G1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":V1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var H1={[Wa]:"ENVMAP_BLENDING_MULTIPLY",[kh]:"ENVMAP_BLENDING_MIX",[Vh]:"ENVMAP_BLENDING_ADD"};function W1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":H1[i.combine]||"ENVMAP_BLENDING_NONE"}function X1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=k1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=G1(t),d=W1(t),u=L1(t),f=D1(r),g=s.createProgram(),S,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(_r).join(`
`),S.length>0&&(S+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(_r).join(`
`),p.length>0&&(p+=`
`)):(S=[Au(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),p=[Au(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fn?"#define TONE_MAPPING":"",t.toneMapping!==Fn?nt.tonemapping_pars_fragment:"",t.toneMapping!==Fn?I1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,R1("linearToOutputTexel",t.outputColorSpace),P1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_r).join(`
`)),a=_c(a),a=bu(a,t),a=wu(a,t),o=_c(o),o=bu(o,t),o=wu(o,t),a=Tu(a),o=Tu(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,p=["#define varying in",t.glslVersion===Ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+S+a,T=m+p+o,b=yu(s,s.VERTEX_SHADER,y),R=yu(s,s.FRAGMENT_SHADER,T);s.attachShader(g,b),s.attachShader(g,R),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(C){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(b)||"",N=s.getShaderInfoLog(R)||"",k=E.trim(),G=O.trim(),$=N.trim(),z=!0,se=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,R);else{let K=Su(s,b,"vertex"),ae=Su(s,R,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+K+`
`+ae)}else k!==""?Ye("WebGLProgram: Program Info Log:",k):(G===""||$==="")&&(se=!1);se&&(C.diagnostics={runnable:z,programLog:k,vertexShader:{log:G,prefix:S},fragmentShader:{log:$,prefix:p}})}s.deleteShader(b),s.deleteShader(R),_=new xs(s,g),x=N1(s,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let x;this.getAttributes=function(){return x===void 0&&w(this),x};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,w1)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=T1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=R,this}var q1=0,xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vc(e),t.set(e,n)),n}},vc=class{constructor(e){this.id=q1++,this.code=e,this.usedTimes=0}};function Y1(i){return i===pi||i===pr||i===mr}function Z1(i,e,t,n,s,r){let a=new Bs,o=new xc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,x,I,C,E,O){let N=C.fog,k=E.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=e.get(_.envMap||G,$),se=u[_.type],K=n.precision;_.precision!==null&&(K=n.getMaxPrecision(_.precision),K!==_.precision&&Ye("WebGLProgram.getParameters:",_.precision,"not supported, using",K,"instead."));let ae=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ge=ae!==void 0?ae.length:0,Ee=0;k.morphAttributes.position!==void 0&&(Ee=1),k.morphAttributes.normal!==void 0&&(Ee=2),k.morphAttributes.color!==void 0&&(Ee=3);let ke,Q,_e,Y;if(se){let Ae=zn[se];ke=Ae.vertexShader,Q=Ae.fragmentShader}else{ke=_.vertexShader,Q=_.fragmentShader;let Ae=o.getVertexShaderStage(_),et=o.getFragmentShaderStage(_);o.update(_,Ae,et),_e=Ae.id,Y=et.id}let te=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),pe=E.isInstancedMesh===!0,Be=E.isBatchedMesh===!0,Te=!!_.map,Ve=!!_.matcap,Se=!!z,B=Se&&z.isPMREMTexture===!0,H=!!_.aoMap,ce=!!_.lightMap,ne=!!_.bumpMap&&_.wireframe===!1,me=!!_.normalMap,Fe=!!_.displacementMap,De=!!_.emissiveMap,We=!!_.metalnessMap,Je=!!_.roughnessMap,je=_.anisotropy>0,D=_.clearcoat>0,yt=_.diffuseRoughness>0,Qe=_.dispersion>0,ct=_.retroreflectivity>0,ye=_.iridescence>0,xt=_.sheen>0,He=_.transmission>0,Xe=je&&!!_.anisotropyMap,A=D&&!!_.clearcoatMap,v=D&&!!_.clearcoatNormalMap,W=D&&!!_.clearcoatRoughnessMap,de=yt&&!!_.diffuseRoughnessMap,re=ye&&!!_.iridescenceMap,xe=ye&&!!_.iridescenceThicknessMap,Me=xt&&!!_.sheenColorMap,ee=xt&&!!_.sheenRoughnessMap,ie=!!_.specularMap,ve=!!_.specularColorMap,Pe=!!_.specularIntensityMap,L=He&&!!_.transmissionMap,j=He&&!!_.thicknessMap,he=!!_.gradientMap,V=!!_.alphaMap,oe=_.alphaTest>0,fe=!!_.alphaHash,Ce=!!_.extensions,le=Fn;_.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(le=i.toneMapping);let ze=B?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Le={shaderID:se,shaderType:_.type,shaderName:_.name,vertexShader:ke,fragmentShader:Q,defines:_.defines,customVertexShaderID:_e,customFragmentShaderID:Y,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:K,batching:Be,batchingColor:Be&&E._colorsTexture!==null,instancing:pe,instancingColor:pe&&E.instanceColor!==null,instancingMorph:pe&&E.morphTexture!==null,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Te,matcap:Ve,envMap:Se,envMapMode:Se&&z.mapping,envMapPMREM:B,envMapMaxLod:B?ze.length-1:null,envMapSize:B?ze[0].width:null,aoMap:H,lightMap:ce,bumpMap:ne,normalMap:me,displacementMap:Fe,emissiveMap:De,normalMapObjectSpace:me&&_.normalMapType===Wh,normalMapTangentSpace:me&&_.normalMapType===Io,packedNormalMap:me&&_.normalMapType===Io&&Y1(_.normalMap.format),metalnessMap:We,roughnessMap:Je,anisotropy:je,anisotropyMap:Xe,clearcoat:D,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:W,diffuseRoughness:yt,diffuseRoughnessMap:de,dispersion:Qe,retroreflection:ct,iridescence:ye,iridescenceMap:re,iridescenceThicknessMap:xe,sheen:xt,sheenColorMap:Me,sheenRoughnessMap:ee,specularMap:ie,specularColorMap:ve,specularIntensityMap:Pe,transmission:He,transmissionMap:L,thicknessMap:j,gradientMap:he,opaque:_.transparent===!1&&_.blending===ms&&_.alphaToCoverage===!1,alphaMap:V,alphaTest:oe,alphaHash:fe,combine:_.combine,mapUv:Te&&f(_.map.channel),aoMapUv:H&&f(_.aoMap.channel),lightMapUv:ce&&f(_.lightMap.channel),bumpMapUv:ne&&f(_.bumpMap.channel),normalMapUv:me&&f(_.normalMap.channel),displacementMapUv:Fe&&f(_.displacementMap.channel),emissiveMapUv:De&&f(_.emissiveMap.channel),metalnessMapUv:We&&f(_.metalnessMap.channel),roughnessMapUv:Je&&f(_.roughnessMap.channel),anisotropyMapUv:Xe&&f(_.anisotropyMap.channel),clearcoatMapUv:A&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:re&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ee&&f(_.sheenRoughnessMap.channel),specularMapUv:ie&&f(_.specularMap.channel),specularColorMapUv:ve&&f(_.specularColorMap.channel),specularIntensityMapUv:Pe&&f(_.specularIntensityMap.channel),transmissionMapUv:L&&f(_.transmissionMap.channel),thicknessMapUv:j&&f(_.thicknessMap.channel),alphaMapUv:V&&f(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(me||je),vertexNormals:!!k.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!k.attributes.uv&&(Te||V),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||k.attributes.normal===void 0&&me===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Z,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Ee,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:Te&&_.map.isVideoTexture===!0&&st.getTransfer(_.map.colorSpace)===mt,decodeVideoTextureEmissive:De&&_.emissiveMap.isVideoTexture===!0&&st.getTransfer(_.emissiveMap.colorSpace)===mt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ht,flipSided:_.side===Gt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ce&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&_.extensions.multiDraw===!0||Be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function S(_){let x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)x.push(I),x.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(p(x,_),m(x,_)),x.push(_.customProgramCacheKey),x.join()}function p(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapPMREM),_.push(x.envMapMaxLod),_.push(x.envMapSize),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.diffuseRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.numSunLights),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numSunLightShadows),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbeGrids),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function m(_,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let x=u[_.type],I;if(x){let C=zn[x];I=ou.clone(C.uniforms)}else I=_.uniforms;return I}function T(_,x){let I=h.get(x);return I!==void 0?++I.usedTimes:(I=new X1(i,x,_,s),c.push(I),h.set(x,I)),I}function b(_){if(--_.usedTimes===0){let x=c.indexOf(_);c[x]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:y,acquireProgram:T,releaseProgram:b,releaseShaderCache:R,programs:c,dispose:w}}function J1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function $1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Eu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ru(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,S,p,m){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:p,group:m},i[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=g,y.materialVariant=a(u),y.groupOrder=S,y.renderOrder=u.renderOrder,y.z=p,y.group=m),e++,y}function l(u,f,g,S,p,m,y){y.reversedDepth===!0&&(p=-p);let T=o(u,f,g,S,p,m);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(u,f,g,S,p,m){let y=o(u,f,g,S,p,m);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,f){t.length>1&&t.sort(u||$1),n.length>1&&n.sort(f||Eu),s.length>1&&s.sort(f||Eu)}function d(){for(let u=e,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function K1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Ru,i.set(n,[a])):s>=r.length?(a=new Ru,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Q1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new $e};break;case"SpotLight":t={position:new P,direction:new P,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function j1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var e2=0;function t2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function n2(i){let e=new Q1,t=j1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new lt,a=new lt;function o(c){let h=0,d=0,u=0,f=0,g=0,S=0,p=0,m=0,y=0,T=0,b=0,R=0,w=0,_=0,x=0,I=0;c.sort(t2);for(let E=0,O=c.length;E<O;E++){let N=c[E],k=N.color,G=N.intensity,$=N.distance,z=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===pi?z=N.shadow.map.texture:z=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=k.r*G,d+=k.g*G,u+=k.b*G;else if(N.isSunLight){let se=e.get(N);if(se.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let K=N.shadow,ae=t.get(N);ae.shadowIntensity=K.intensity,ae.shadowBias=K.bias,ae.shadowNormalBias=K.normalBias,ae.shadowRadius=K.radius,ae.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[g]=ae,n.sunShadowMap[g]=z;let ge=K.getViewportCount();for(let Ee=0;Ee<ge;Ee++)n.sunShadowMatrix[S+Ee]=K.getMatrix(Ee),n.sunShadowCascade[S+Ee]=K._cascadeData[Ee];S+=ge,g++}n.sun[f]=se,f++}else if(N.isDirectionalLight){let se=e.get(N);if(se.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let K=N.shadow,ae=t.get(N);ae.shadowIntensity=K.intensity,ae.shadowBias=K.bias,ae.shadowNormalBias=K.normalBias,ae.shadowRadius=K.radius,ae.shadowMapSize=K.mapSize,n.directionalShadow[p]=ae,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=N.shadow.matrix,R++}n.directional[p]=se,p++}else if(N.isSpotLight){let se=e.get(N);se.position.setFromMatrixPosition(N.matrixWorld),se.color.copy(k).multiplyScalar(G),se.distance=$,se.coneCos=Math.cos(N.angle),se.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),se.decay=N.decay,n.spot[y]=se;let K=N.shadow;if(N.map&&(n.spotLightMap[x]=N.map,x++,K.updateMatrices(N),N.castShadow&&I++),n.spotLightMatrix[y]=K.matrix,N.castShadow){let ae=t.get(N);ae.shadowIntensity=K.intensity,ae.shadowBias=K.bias,ae.shadowNormalBias=K.normalBias,ae.shadowRadius=K.radius,ae.shadowMapSize=K.mapSize,n.spotShadow[y]=ae,n.spotShadowMap[y]=z,_++}y++}else if(N.isRectAreaLight){let se=e.get(N);se.color.copy(k).multiplyScalar(G),se.halfWidth.set(N.width*.5,0,0),se.halfHeight.set(0,N.height*.5,0),n.rectArea[T]=se,T++}else if(N.isPointLight){let se=e.get(N);if(se.color.copy(N.color).multiplyScalar(N.intensity),se.distance=N.distance,se.decay=N.decay,N.castShadow){let K=N.shadow,ae=t.get(N);ae.shadowIntensity=K.intensity,ae.shadowBias=K.bias,ae.shadowNormalBias=K.normalBias,ae.shadowRadius=K.radius,ae.shadowMapSize=K.mapSize,ae.shadowCameraNear=K.camera.near,ae.shadowCameraFar=K.camera.far,n.pointShadow[m]=ae,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=N.shadow.matrix,w++}n.point[m]=se,m++}else if(N.isHemisphereLight){let se=e.get(N);se.skyColor.copy(N.color).multiplyScalar(G),se.groundColor.copy(N.groundColor).multiplyScalar(G),n.hemi[b]=se,b++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let C=n.hash;(C.sunLength!==f||C.directionalLength!==p||C.pointLength!==m||C.spotLength!==y||C.rectAreaLength!==T||C.hemiLength!==b||C.numSunShadows!==g||C.numDirectionalShadows!==R||C.numPointShadows!==w||C.numSpotShadows!==_||C.numSpotMaps!==x)&&(n.sun.length=f,n.directional.length=p,n.spot.length=y,n.rectArea.length=T,n.point.length=m,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+x-I,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=I,C.sunLength=f,C.directionalLength=p,C.pointLength=m,C.spotLength=y,C.rectAreaLength=T,C.hemiLength=b,C.numSunShadows=g,C.numDirectionalShadows=R,C.numPointShadows=w,C.numSpotShadows=_,C.numSpotMaps=x,n.version=e2++)}function l(c,h){let d=0,u=0,f=0,g=0,S=0,p=0,m=h.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let b=c[y];if(b.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(m),d++}else if(b.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),u++}else if(b.isSpotLight){let R=n.spot[g];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),g++}else if(b.isRectAreaLight){let R=n.rectArea[S];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),S++}else if(b.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let R=n.hemi[p];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Cu(i){let e=new n2(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function i2(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Cu(i),e.set(s,[o])):r>=a.length?(o=new Cu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var s2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r2=`uniform sampler2D shadow_pass;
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
}`,a2=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],o2=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Iu=new lt,gr=new P,dc=new P;function l2(i,e,t){let n=new li,s=new ue,r=new ue,a=new ut,o=new Ra,l=new Ca,c={},h=t.maxTextureSize,d={[di]:Gt,[Gt]:di,[Ht]:Ht},u=new Ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:s2,fragmentShader:r2}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new wt;g.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new _t(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ri;let m=this.type;this.render=function(w,_,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Mh&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ri);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ci),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let N=m!==this.type;N&&_.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(G=>G.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,G=w.length;k<G;k++){let $=w[k],z=$.shadow;if(z===void 0){Ye("WebGLShadowMap:",$,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let se=z.getFrameExtents();s.multiply(se),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,z.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=K,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===ps){if($.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new cn(s.x,s.y,{format:pi,type:Tn,minFilter:kt,magFilter:kt,generateMipmaps:!1}),z.map.texture.name=$.name+".shadowMap",z.map.depthTexture=new Jn(s.x,s.y,tn),z.map.depthTexture.name=$.name+".shadowMapDepth",z.map.depthTexture.format=Dn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=At,z.map.depthTexture.magFilter=At}else $.isPointLight?(z.map=new xr(s.x),z.map.depthTexture=new Ws(s.x,wn)):(z.map=new cn(s.x,s.y),z.map.depthTexture=new Jn(s.x,s.y,wn)),z.map.depthTexture.name=$.name+".shadowMap",z.map.depthTexture.format=Dn,this.type===Ri?(z.map.depthTexture.compareFunction=K?$l:Jl,z.map.depthTexture.minFilter=kt,z.map.depthTexture.magFilter=kt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=At,z.map.depthTexture.magFilter=At);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let ae=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();$.isPointLight!==!0&&z.updateMatrices($,x);let ge=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:x.layers;for(let Ee=0;Ee<ae;Ee++){let ke=z.getCamera(Ee);if($.isPointLight){let Q=z.camera,_e=z.matrix,Y=$.distance||Q.far;Y!==Q.far&&(Q.far=Y,Q.updateProjectionMatrix()),gr.setFromMatrixPosition($.matrixWorld),Q.position.copy(gr),dc.copy(Q.position),dc.add(a2[Ee]),Q.up.copy(o2[Ee]),Q.lookAt(dc),Q.updateMatrixWorld(),_e.makeTranslation(-gr.x,-gr.y,-gr.z),Iu.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Iu,Q.coordinateSystem,Q.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,Ee),i.clear();else{Ee===0&&(i.setRenderTarget(z.map),i.clear());let Q=z.getViewport(Ee);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),O.viewport(a)}n=z.getFrustum(Ee),b(_,x,ke,$,ge,this.type)}z.isPointLightShadow!==!0&&this.type===ps&&y(z,x),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(I,C,E)};function y(w,_){let x=e.update(S);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new cn(s.x,s.y,{format:pi,type:Tn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,x,u,S,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,x,f,S,null)}function T(w,_,x,I){let C=null,E=x.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)C=E;else if(C=x.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=C.uuid,N=_.uuid,k=c[O];k===void 0&&(k={},c[O]=k);let G=k[N];G===void 0&&(G=C.clone(),k[N]=G,_.addEventListener("dispose",R)),C=G}if(C.visible=_.visible,C.wireframe=_.wireframe,I===ps?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:d[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,x.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=i.properties.get(C);O.light=x}return C}function b(w,_,x,I,C,E){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===ps)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,w.matrixWorld);let k=e.update(w),G=w.material;if(Array.isArray(G)){let $=k.groups;for(let z=0,se=$.length;z<se;z++){let K=$[z],ae=G[K.materialIndex];if(ae&&ae.visible){let ge=T(w,ae,I,E);w.onBeforeShadow(i,w,_,x,k,ge,K),i.renderBufferDirect(x,null,k,ge,w,K),w.onAfterShadow(i,w,_,x,k,ge,K)}}}else if(G.visible){let $=T(w,G,I,E);w.onBeforeShadow(i,w,_,x,k,$,null),i.renderBufferDirect(x,null,k,$,w,null),w.onAfterShadow(i,w,_,x,k,$,null)}}let N=w.children;for(let k=0,G=N.length;k<G;k++)b(N[k],_,x,I,C,E)}function R(w){w.target.removeEventListener("dispose",R);for(let x in c){let I=c[x],C=w.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function c2(i,e){function t(){let L=!1,j=new ut,he=null,V=new ut(0,0,0,0);return{setMask:function(oe){he!==oe&&!L&&(i.colorMask(oe,oe,oe,oe),he=oe)},setLocked:function(oe){L=oe},setClear:function(oe,fe,Ce,le,ze){ze===!0&&(oe*=le,fe*=le,Ce*=le),j.set(oe,fe,Ce,le),V.equals(j)===!1&&(i.clearColor(oe,fe,Ce,le),V.copy(j))},reset:function(){L=!1,he=null,V.set(-1,0,0,0)}}}function n(){let L=!1,j=!1,he=null,V=null,oe=null;return{setReversed:function(fe){if(j!==fe){let Ce=e.get("EXT_clip_control");fe?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),j=fe;let le=oe;oe=null,this.setClear(le)}},getReversed:function(){return j},setTest:function(fe){fe?Z(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(fe){he!==fe&&!L&&(i.depthMask(fe),he=fe)},setFunc:function(fe){if(j&&(fe=tu[fe]),V!==fe){switch(fe){case sa:i.depthFunc(i.NEVER);break;case ra:i.depthFunc(i.ALWAYS);break;case aa:i.depthFunc(i.LESS);break;case es:i.depthFunc(i.LEQUAL);break;case oa:i.depthFunc(i.EQUAL);break;case la:i.depthFunc(i.GEQUAL);break;case ca:i.depthFunc(i.GREATER);break;case ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}V=fe}},setLocked:function(fe){L=fe},setClear:function(fe){oe!==fe&&(oe=fe,j&&(fe=1-fe),i.clearDepth(fe))},reset:function(){L=!1,he=null,V=null,oe=null,j=!1}}}function s(){let L=!1,j=null,he=null,V=null,oe=null,fe=null,Ce=null,le=null,ze=null;return{setTest:function(Le){L||(Le?Z(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(Le){j!==Le&&!L&&(i.stencilMask(Le),j=Le)},setFunc:function(Le,Ae,et){(he!==Le||V!==Ae||oe!==et)&&(i.stencilFunc(Le,Ae,et),he=Le,V=Ae,oe=et)},setOp:function(Le,Ae,et){(fe!==Le||Ce!==Ae||le!==et)&&(i.stencilOp(Le,Ae,et),fe=Le,Ce=Ae,le=et)},setLocked:function(Le){L=Le},setClear:function(Le){ze!==Le&&(i.clearStencil(Le),ze=Le)},reset:function(){L=!1,j=null,he=null,V=null,oe=null,fe=null,Ce=null,le=null,ze=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],S=null,p=!1,m=null,y=null,T=null,b=null,R=null,w=null,_=null,x=new $e(0,0,0),I=0,C=!1,E=null,O=null,N=null,k=null,G=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,se=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(K)[1]),z=se>=1):K.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),z=se>=2);let ae=null,ge={},Ee=i.getParameter(i.SCISSOR_BOX),ke=i.getParameter(i.VIEWPORT),Q=new ut().fromArray(Ee),_e=new ut().fromArray(ke);function Y(L,j,he,V){let oe=new Uint8Array(4),fe=i.createTexture();i.bindTexture(L,fe),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<he;Ce++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,V,0,i.RGBA,i.UNSIGNED_BYTE,oe):i.texImage2D(j+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,oe);return fe}let te={};te[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),te[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),te[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),a.setFunc(es),me(!1),Fe(Cl),Z(i.CULL_FACE),ce(Ci);function Z(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function pe(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Be(L,j){return L===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===j&&u[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),u[i.DRAW_FRAMEBUFFER]=j,u[i.READ_FRAMEBUFFER]=j,!0):u[L]===j?!1:(i.bindFramebuffer(L,j),u[L]=j,!0)}function Te(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),u[L]||null}function Ve(L,j){let he=g,V=!1;if(L){he=f.get(j),he===void 0&&(he=[],f.set(j,he));let oe=L.textures;if(he.length!==oe.length||he[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Ce=oe.length;fe<Ce;fe++)he[fe]=i.COLOR_ATTACHMENT0+fe;he.length=oe.length,V=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,V=!0);V&&i.drawBuffers(he)}function Se(L){return S!==L?(i.useProgram(L),S=L,!0):!1}let B={[Ii]:i.FUNC_ADD,[bh]:i.FUNC_SUBTRACT,[wh]:i.FUNC_REVERSE_SUBTRACT};B[Th]=i.MIN,B[Ah]=i.MAX;let H={[Eh]:i.ZERO,[Rh]:i.ONE,[Ch]:i.SRC_COLOR,[Ll]:i.SRC_ALPHA,[Uh]:i.SRC_ALPHA_SATURATE,[Dh]:i.DST_COLOR,[Ph]:i.DST_ALPHA,[Ih]:i.ONE_MINUS_SRC_COLOR,[Dl]:i.ONE_MINUS_SRC_ALPHA,[Nh]:i.ONE_MINUS_DST_COLOR,[Lh]:i.ONE_MINUS_DST_ALPHA,[Fh]:i.CONSTANT_COLOR,[Oh]:i.ONE_MINUS_CONSTANT_COLOR,[Bh]:i.CONSTANT_ALPHA,[zh]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(L,j,he,V,oe,fe,Ce,le,ze,Le){if(L===Ci){p===!0&&(pe(i.BLEND),p=!1);return}if(p===!1&&(Z(i.BLEND),p=!0),L!==Sh){if(L!==m||Le!==C){if((y!==Ii||R!==Ii)&&(i.blendEquation(i.FUNC_ADD),y=Ii,R=Ii),Le)switch(L){case ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case or:i.blendFunc(i.ONE,i.ONE);break;case Il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qe("WebGLState: Invalid blending: ",L);break}else switch(L){case ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Il:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pl:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",L);break}T=null,b=null,w=null,_=null,x.set(0,0,0),I=0,m=L,C=Le}return}oe=oe||j,fe=fe||he,Ce=Ce||V,(j!==y||oe!==R)&&(i.blendEquationSeparate(B[j],B[oe]),y=j,R=oe),(he!==T||V!==b||fe!==w||Ce!==_)&&(i.blendFuncSeparate(H[he],H[V],H[fe],H[Ce]),T=he,b=V,w=fe,_=Ce),(le.equals(x)===!1||ze!==I)&&(i.blendColor(le.r,le.g,le.b,ze),x.copy(le),I=ze),m=L,C=!1}function ne(L,j){L.side===Ht?pe(i.CULL_FACE):Z(i.CULL_FACE);let he=L.side===Gt;j&&(he=!he),me(he),L.blending===ms&&L.transparent===!1?ce(Ci):ce(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let V=L.stencilWrite;o.setTest(V),V&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),We(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(L){E!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),E=L)}function Fe(L){L!==vh?(Z(i.CULL_FACE),L!==O&&(L===Cl?i.cullFace(i.BACK):L===yh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),O=L}function De(L){L!==N&&(z&&i.lineWidth(L),N=L)}function We(L,j,he){L?(Z(i.POLYGON_OFFSET_FILL),(k!==j||G!==he)&&(k=j,G=he,a.getReversed()&&(j=-j,he=-he),i.polygonOffset(j,he))):pe(i.POLYGON_OFFSET_FILL)}function Je(L){L?Z(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function je(L){L===void 0&&(L=i.TEXTURE0+$-1),ae!==L&&(i.activeTexture(L),ae=L)}function D(L,j,he){he===void 0&&(ae===null?he=i.TEXTURE0+$-1:he=ae);let V=ge[he];V===void 0&&(V={type:void 0,texture:void 0},ge[he]=V),(V.type!==L||V.texture!==j)&&(ae!==he&&(i.activeTexture(he),ae=he),i.bindTexture(L,j||te[L]),V.type=L,V.texture=j)}function yt(){let L=ge[ae];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Qe(){try{i.compressedTexImage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function ct(){try{i.compressedTexImage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function ye(){try{i.texSubImage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function xt(){try{i.texSubImage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function He(){try{i.compressedTexSubImage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function Xe(){try{i.compressedTexSubImage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function A(){try{i.texStorage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function v(){try{i.texStorage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function W(){try{i.texImage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function de(){try{i.texImage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function re(L){return d[L]!==void 0?d[L]:i.getParameter(L)}function xe(L,j){d[L]!==j&&(i.pixelStorei(L,j),d[L]=j)}function Me(L){Q.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Q.copy(L))}function ee(L){_e.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),_e.copy(L))}function ie(L,j){let he=c.get(j);he===void 0&&(he=new WeakMap,c.set(j,he));let V=he.get(L);V===void 0&&(V=i.getUniformBlockIndex(j,L.name),i.uniformBlockBinding(j,V,V),he.set(L,V))}function ve(L,j,he){let oe=c.get(j).get(L);l[oe]!==he&&(i.bindBufferBase(i.UNIFORM_BUFFER,oe,he),l[oe]=he)}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},ae=null,ge={},u={},l={},f=new WeakMap,g=[],S=null,p=!1,m=null,y=null,T=null,b=null,R=null,w=null,_=null,x=new $e(0,0,0),I=0,C=!1,E=null,O=null,N=null,k=null,G=null,Q.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:pe,bindFramebuffer:Be,getBoundFramebuffer:Te,drawBuffers:Ve,useProgram:Se,setBlending:ce,setMaterial:ne,setFlipSided:me,setCullFace:Fe,setLineWidth:De,setPolygonOffset:We,setScissorTest:Je,activeTexture:je,bindTexture:D,unbindTexture:yt,compressedTexImage2D:Qe,compressedTexImage3D:ct,texImage2D:W,texImage3D:de,pixelStorei:xe,getParameter:re,updateUBOMapping:ie,uniformBlockBinding:ve,texStorage2D:A,texStorage3D:v,texSubImage2D:ye,texSubImage3D:xt,compressedTexSubImage2D:He,compressedTexSubImage3D:Xe,scissor:Me,viewport:ee,reset:Pe}}function h2(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,S=new FinalizationRegistry(A=>g.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,v){return p?new OffscreenCanvas(A,v):ns("canvas")}function y(A,v,W){let de=1,re=Xe(A);if((re.width>W||re.height>W)&&(de=W/Math.max(re.width,re.height)),de<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let xe=Math.floor(de*re.width),Me=Math.floor(de*re.height);u===void 0&&(u=m(xe,Me));let ee=v?m(xe,Me):u;return ee.width=xe,ee.height=Me,ee.getContext("2d").drawImage(A,0,0,xe,Me),Ye("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+xe+"x"+Me+")."),ee}else return"data"in A&&Ye("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),A;return A}function T(A){return A.type===tn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function b(A){i.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(A,v,W,de,re,xe=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Me;de&&(Me=e.get("EXT_texture_norm16"),Me||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=v;if(v===i.RED&&(W===i.FLOAT&&(ee=i.R32F),W===i.HALF_FLOAT&&(ee=i.R16F),W===i.UNSIGNED_BYTE&&(ee=i.R8),W===i.UNSIGNED_SHORT&&Me&&(ee=Me.R16_EXT),W===i.SHORT&&Me&&(ee=Me.R16_SNORM_EXT)),v===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.R8UI),W===i.UNSIGNED_SHORT&&(ee=i.R16UI),W===i.UNSIGNED_INT&&(ee=i.R32UI),W===i.BYTE&&(ee=i.R8I),W===i.SHORT&&(ee=i.R16I),W===i.INT&&(ee=i.R32I)),v===i.RG&&(W===i.FLOAT&&(ee=i.RG32F),W===i.HALF_FLOAT&&(ee=i.RG16F),W===i.UNSIGNED_BYTE&&(ee=i.RG8),W===i.UNSIGNED_SHORT&&Me&&(ee=Me.RG16_EXT),W===i.SHORT&&Me&&(ee=Me.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RG8UI),W===i.UNSIGNED_SHORT&&(ee=i.RG16UI),W===i.UNSIGNED_INT&&(ee=i.RG32UI),W===i.BYTE&&(ee=i.RG8I),W===i.SHORT&&(ee=i.RG16I),W===i.INT&&(ee=i.RG32I)),v===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),W===i.UNSIGNED_INT&&(ee=i.RGB32UI),W===i.BYTE&&(ee=i.RGB8I),W===i.SHORT&&(ee=i.RGB16I),W===i.INT&&(ee=i.RGB32I)),v===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),W===i.UNSIGNED_INT&&(ee=i.RGBA32UI),W===i.BYTE&&(ee=i.RGBA8I),W===i.SHORT&&(ee=i.RGBA16I),W===i.INT&&(ee=i.RGBA32I)),v===i.RGB&&(W===i.UNSIGNED_SHORT&&Me&&(ee=Me.RGB16_EXT),W===i.SHORT&&Me&&(ee=Me.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),v===i.RGBA){let ie=xe?Fs:st.getTransfer(re);W===i.FLOAT&&(ee=i.RGBA32F),W===i.HALF_FLOAT&&(ee=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ee=ie===mt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&Me&&(ee=Me.RGBA16_EXT),W===i.SHORT&&Me&&(ee=Me.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function _(A,v){let W;return A?v===null||v===wn||v===Li?W=i.DEPTH24_STENCIL8:v===tn?W=i.DEPTH32F_STENCIL8:v===gs&&(W=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===wn||v===Li?W=i.DEPTH_COMPONENT24:v===tn?W=i.DEPTH_COMPONENT32F:v===gs&&(W=i.DEPTH_COMPONENT16),W}function x(A,v){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==At&&A.minFilter!==kt?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function I(A){let v=new WeakRef(A);n.get(A).__ref=v,g.add(v),S.register(A,v,v)}function C(A){let v=n.get(A).__ref;v!==void 0&&(g.delete(v),S.unregister(v))}function E(A){N(A.target)}function O(A){k(A.target)}function N(A){A.removeEventListener("dispose",E),C(A),$(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function k(A){A.removeEventListener("dispose",O),C(A),se(A)}function G(){for(let A of g){let v=A.deref();v!==void 0&&(v.isRenderTarget===!0?k(v):N(v))}g.clear(),d.clear()}function $(A){let v=n.get(A);if(v.__webglInit===void 0)return;let W=A.source,de=f.get(W);if(de){let re=de[v.__cacheKey];re.usedTimes--,re.usedTimes===0&&z(A),Object.keys(de).length===0&&f.delete(W)}n.remove(A)}function z(A){let v=n.get(A);i.deleteTexture(v.__webglTexture);let W=A.source,de=f.get(W);delete de[v.__cacheKey],a.memory.textures--}function se(A){let v=n.get(A);v.__depthDisposeCallback&&v.__depthDisposeCallback();let W=A.depthTexture;if(W&&W.renderTarget===A&&N(W),A.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(v.__webglFramebuffer[re]))for(let xe=0;xe<v.__webglFramebuffer[re].length;xe++)i.deleteFramebuffer(v.__webglFramebuffer[re][xe]);else i.deleteFramebuffer(v.__webglFramebuffer[re]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[re])}else{if(Array.isArray(v.__webglFramebuffer))for(let re=0;re<v.__webglFramebuffer.length;re++)i.deleteFramebuffer(v.__webglFramebuffer[re]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let re=0;re<v.__webglColorRenderbuffer.length;re++)v.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[re]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let de=A.textures;for(let re=0,xe=de.length;re<xe;re++){let Me=n.get(de[re]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),a.memory.textures--),n.remove(de[re])}n.remove(A)}let K=0;function ae(){K=0}function ge(){return K}function Ee(A){K=A}function ke(){let A=K;return A>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,A}function Q(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function _e(A,v){let W=n.get(A);if(A.isVideoTexture&&xt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&W.__version!==A.version){let de=A.image;if(de===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(W,A,v);return}}else A.isExternalTexture&&(W.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+v)}function Y(A,v){let W=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){ce(W,A,v);return}else A.isExternalTexture&&(W.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+v)}function te(A,v){let W=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){ce(W,A,v);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+v)}function Z(A,v){let W=n.get(A);if(A.version>0&&W.__version!==A.version){ne(W,A,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+v)}let pe={[ua]:i.REPEAT,[In]:i.CLAMP_TO_EDGE,[da]:i.MIRRORED_REPEAT},Be={[At]:i.NEAREST,[Xa]:i.NEAREST_MIPMAP_NEAREST,[Gl]:i.NEAREST_MIPMAP_LINEAR,[kt]:i.LINEAR,[Gh]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},Te={[qh]:i.NEVER,[Kl]:i.ALWAYS,[Yh]:i.LESS,[Jl]:i.LEQUAL,[Zh]:i.EQUAL,[$l]:i.GEQUAL,[Jh]:i.GREATER,[$h]:i.NOTEQUAL};function Ve(A,v){let W=v.magFilter,de=v.minFilter;if(v.type===tn&&v.format!==Dn&&v.format!==On&&e.has("OES_texture_float_linear")===!1&&((W!==At||de!==At&&de!==Xa)&&Pn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=At,de=de!==At&&de!==kt&&v.mipmaps.length>0?Xa:At),i.texParameteri(A,i.TEXTURE_WRAP_S,pe[v.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,pe[v.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,pe[v.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Be[W]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Be[de]),v.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Te[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===At||v.minFilter!==Gl&&v.minFilter!==Pi||v.type===tn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Se(A,v){let W=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",E),I(v));let de=v.source,re=f.get(de);re===void 0&&(re={},f.set(de,re));let xe=Q(v);if(xe!==A.__cacheKey){re[xe]===void 0&&(re[xe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),re[xe].usedTimes++;let Me=re[A.__cacheKey];Me!==void 0&&(re[A.__cacheKey].usedTimes--,Me.usedTimes===0&&z(v)),A.__cacheKey=xe,A.__webglTexture=re[xe].texture}return W}function B(A,v,W){return Math.floor(Math.floor(A/W)/v)}function H(A,v,W,de){let xe=A.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,W,de,v.data);else{xe.sort((Pe,L)=>Pe.start-L.start);let Me=0;for(let Pe=1;Pe<xe.length;Pe++){let L=xe[Me],j=xe[Pe],he=L.start+L.count,V=B(j.start,v.width,4),oe=B(L.start,v.width,4);j.start<=he+1&&V===oe&&B(j.start+j.count-1,v.width,4)===V?L.count=Math.max(L.count,j.start+j.count-L.start):(++Me,xe[Me]=j)}xe.length=Me+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Pe=0,L=xe.length;Pe<L;Pe++){let j=xe[Pe],he=Math.floor(j.start/4),V=Math.ceil(j.count/4),oe=he%v.width,fe=Math.floor(he/v.width),Ce=V,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe),t.texSubImage2D(i.TEXTURE_2D,0,oe,fe,Ce,le,W,de,v.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function ce(A,v,W){let de=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(de=i.TEXTURE_3D);let re=Se(A,v),xe=v.source;t.bindTexture(de,A.__webglTexture,i.TEXTURE0+W);let Me=n.get(xe);if(xe.version!==Me.__version||re===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let le=st.getPrimaries(st.workingColorSpace),ze=v.colorSpace===jn?null:st.getPrimaries(v.colorSpace),Le=v.colorSpace===jn||le===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let ie=y(v.image,!1,s.maxTextureSize);ie=He(v,ie);let ve=r.convert(v.format,v.colorSpace),Pe=r.convert(v.type),L=w(v.internalFormat,ve,Pe,v.normalized,v.colorSpace,v.isVideoTexture);Ve(de,v);let j,he=v.mipmaps,V=v.isVideoTexture!==!0,oe=Me.__version===void 0||re===!0,fe=xe.dataReady,Ce=x(v,ie);if(v.isDepthTexture)L=_(v.format===On,v.type),oe&&(V?t.texStorage2D(i.TEXTURE_2D,1,L,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,L,ie.width,ie.height,0,ve,Pe,null));else if(v.isDataTexture)if(he.length>0){V&&oe&&t.texStorage2D(i.TEXTURE_2D,Ce,L,he[0].width,he[0].height);for(let le=0,ze=he.length;le<ze;le++)j=he[le],V?fe&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,j.width,j.height,ve,Pe,j.data):t.texImage2D(i.TEXTURE_2D,le,L,j.width,j.height,0,ve,Pe,j.data);v.generateMipmaps=!1}else V?(oe&&t.texStorage2D(i.TEXTURE_2D,Ce,L,ie.width,ie.height),fe&&H(v,ie,ve,Pe)):t.texImage2D(i.TEXTURE_2D,0,L,ie.width,ie.height,0,ve,Pe,ie.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){V&&oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,L,he[0].width,he[0].height,ie.depth);for(let le=0,ze=he.length;le<ze;le++)if(j=he[le],v.format!==An)if(ve!==null)if(V){if(fe)if(v.layerUpdates.size>0){let Le=rc(j.width,j.height,v.format,v.type);for(let Ae of v.layerUpdates){let et=j.data.subarray(Ae*Le/j.data.BYTES_PER_ELEMENT,(Ae+1)*Le/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,Ae,j.width,j.height,1,ve,et)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,j.width,j.height,ie.depth,ve,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,L,j.width,j.height,ie.depth,0,j.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,j.width,j.height,ie.depth,ve,Pe,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,L,j.width,j.height,ie.depth,0,ve,Pe,j.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{V&&oe&&t.texStorage2D(i.TEXTURE_2D,Ce,L,he[0].width,he[0].height);for(let le=0,ze=he.length;le<ze;le++)j=he[le],v.format!==An?ve!==null?V?fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,j.width,j.height,ve,j.data):t.compressedTexImage2D(i.TEXTURE_2D,le,L,j.width,j.height,0,j.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?fe&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,j.width,j.height,ve,Pe,j.data):t.texImage2D(i.TEXTURE_2D,le,L,j.width,j.height,0,ve,Pe,j.data)}else if(v.isDataArrayTexture)if(V){if(oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,L,ie.width,ie.height,ie.depth),fe)if(v.layerUpdates.size>0){let le=rc(ie.width,ie.height,v.format,v.type);for(let ze of v.layerUpdates){let Le=ie.data.subarray(ze*le/ie.data.BYTES_PER_ELEMENT,(ze+1)*le/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ze,ie.width,ie.height,1,ve,Pe,Le)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ve,Pe,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,ie.width,ie.height,ie.depth,0,ve,Pe,ie.data);else if(v.isData3DTexture)V?(oe&&t.texStorage3D(i.TEXTURE_3D,Ce,L,ie.width,ie.height,ie.depth),fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ve,Pe,ie.data)):t.texImage3D(i.TEXTURE_3D,0,L,ie.width,ie.height,ie.depth,0,ve,Pe,ie.data);else if(v.isFramebufferTexture){if(oe)if(V)t.texStorage2D(i.TEXTURE_2D,Ce,L,ie.width,ie.height);else{let le=ie.width,ze=ie.height;for(let Le=0;Le<Ce;Le++)t.texImage2D(i.TEXTURE_2D,Le,L,le,ze,0,ve,Pe,null),le>>=1,ze>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let le=i.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),ie.hasAttribute("drawable")||ie.setAttribute("drawable",""),ie.parentNode!==le){le.appendChild(ie),d.add(v),le.onpaint=et=>{let Ct=et.changedElements;for(let gn of d)Ct.includes(gn.image)&&(gn.needsUpdate=!0)},le.requestPaint();return}let ze;try{ze=le.getElementImageDefaultSize(ie)}catch(et){if(et.name!=="InvalidStateError")throw et;le.requestPaint();return}let Le=Math.ceil(ze.width),Ae=Math.ceil(ze.height);if(Le===0||Ae===0)return;(oe||A.__width!==Le||A.__height!==Ae)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Le,Ae,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Le,A.__height=Ae),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ie,{width:Le,height:Ae}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(V&&oe){let le=Xe(he[0]);t.texStorage2D(i.TEXTURE_2D,Ce,L,le.width,le.height)}for(let le=0,ze=he.length;le<ze;le++)j=he[le],V?fe&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,ve,Pe,j):t.texImage2D(i.TEXTURE_2D,le,L,ve,Pe,j);v.generateMipmaps=!1}else if(V){if(oe){let le=Xe(ie);t.texStorage2D(i.TEXTURE_2D,Ce,L,le.width,le.height)}fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Pe,ie)}else t.texImage2D(i.TEXTURE_2D,0,L,ve,Pe,ie);T(v)&&v.mipmapsAutoUpdate===!0&&b(de),Me.__version=xe.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function ne(A,v,W){if(v.image.length!==6)return;let de=Se(A,v),re=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+W);let xe=n.get(re);if(re.version!==xe.__version||de===!0){t.activeTexture(i.TEXTURE0+W);let Me=st.getPrimaries(st.workingColorSpace),ee=v.colorSpace===jn?null:st.getPrimaries(v.colorSpace),ie=v.colorSpace===jn||Me===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ve=v.isCompressedTexture||v.image[0].isCompressedTexture,Pe=v.image[0]&&v.image[0].isDataTexture,L=[];for(let Ae=0;Ae<6;Ae++)!ve&&!Pe?L[Ae]=y(v.image[Ae],!0,s.maxCubemapSize):L[Ae]=Pe?v.image[Ae].image:v.image[Ae],L[Ae]=He(v,L[Ae]);let j=L[0],he=r.convert(v.format,v.colorSpace),V=r.convert(v.type),oe=w(v.internalFormat,he,V,v.normalized,v.colorSpace),fe=v.isVideoTexture!==!0,Ce=xe.__version===void 0||de===!0,le=re.dataReady,ze=x(v,j);Ve(i.TEXTURE_CUBE_MAP,v);let Le;if(v.isDepthTexture){if(oe=_(v.format===On,v.type),Ce)if(fe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,oe,j.width,j.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,oe,j.width,j.height,0,he,V,null)}else if(ve){fe&&Ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,oe,j.width,j.height);for(let Ae=0;Ae<6;Ae++){Le=L[Ae].mipmaps;for(let et=0;et<Le.length;et++){let Ct=Le[et];v.format!==An?he!==null?fe?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et,0,0,Ct.width,Ct.height,he,Ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et,oe,Ct.width,Ct.height,0,Ct.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et,0,0,Ct.width,Ct.height,he,V,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et,oe,Ct.width,Ct.height,0,he,V,Ct.data)}}}else{if(Le=v.mipmaps,fe&&Ce){Le.length>0&&ze++;let Ae=Xe(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,oe,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Pe){fe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,L[Ae].width,L[Ae].height,he,V,L[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,oe,L[Ae].width,L[Ae].height,0,he,V,L[Ae].data);for(let et=0;et<Le.length;et++){let gn=Le[et].image[Ae].image;fe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et+1,0,0,gn.width,gn.height,he,V,gn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et+1,oe,gn.width,gn.height,0,he,V,gn.data)}}else{fe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,he,V,L[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,oe,he,V,L[Ae]);for(let et=0;et<Le.length;et++){let Ct=Le[et];fe?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et+1,0,0,he,V,Ct.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,et+1,oe,he,V,Ct.image[Ae])}}}T(v)&&v.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),xe.__version=re.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function me(A,v,W,de,re,xe){let Me=r.convert(W.format,W.colorSpace),ee=r.convert(W.type),ie=w(W.internalFormat,Me,ee,W.normalized,W.colorSpace),ve=n.get(v),Pe=n.get(W);if(Pe.__renderTarget=v,!ve.__hasExternalTextures){let L=Math.max(1,v.width>>xe),j=Math.max(1,v.height>>xe);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,xe,ie,L,j,v.depth,0,Me,ee,null):t.texImage2D(re,xe,ie,L,j,0,Me,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ye(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,re,Pe.__webglTexture,0,ct(v)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,re,Pe.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(A,v,W){if(i.bindRenderbuffer(i.RENDERBUFFER,A),v.depthBuffer){let de=v.depthTexture,re=de&&de.isDepthTexture?de.type:null,xe=_(v.stencilBuffer,re),Me=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ye(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(v),xe,v.width,v.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(v),xe,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,xe,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,A)}else{let de=v.textures;for(let re=0;re<de.length;re++){let xe=de[re],Me=r.convert(xe.format,xe.colorSpace),ee=r.convert(xe.type),ie=w(xe.internalFormat,Me,ee,xe.normalized,xe.colorSpace);ye(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(v),ie,v.width,v.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(v),ie,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ie,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(A,v,W){let de=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(v.depthTexture);re.__renderTarget=v;let xe=de?v.depthTexture.image[0]:v.depthTexture.image;(!re.__webglTexture||xe.width!==v.width||xe.height!==v.height)&&(xe.width=v.width,xe.height=v.height,v.depthTexture.needsUpdate=!0),de?Z(v.depthTexture,0):_e(v.depthTexture,0);let Me=re.__webglTexture,ee=ct(v),ie=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,ve=v.depthTexture.format===On?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Dn)ye(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ie,Me,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ve,ie,Me,0);else if(v.depthTexture.format===On)ye(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ie,Me,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ve,ie,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(A){let v=n.get(A),W=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let de=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),de){let re=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,de.removeEventListener("dispose",re)};de.addEventListener("dispose",re),v.__depthDisposeCallback=re}v.__boundDepthTexture=de}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(W)for(let de=0;de<6;de++)De(v.__webglFramebuffer[de],A,de);else A.texture.mipmaps.length>0?De(v.__webglFramebuffer[0],A,0):De(v.__webglFramebuffer,A,0);else if(W){v.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[de]),v.__webglDepthbuffer[de]===void 0)v.__webglDepthbuffer[de]=i.createRenderbuffer(),Fe(v.__webglDepthbuffer[de],A,!1);else{let re=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=v.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,xe)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Fe(v.__webglDepthbuffer,A,!1);else{let re=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(A,v,W){let de=n.get(A);v!==void 0&&me(de.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&We(A)}function je(A){let v=A.texture,W=n.get(A),de=n.get(v);A.addEventListener("dispose",O),I(A);let re=A.textures,xe=A.isWebGLCubeRenderTarget===!0,Me=re.length>1;if(Me||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=v.version,a.memory.textures++),xe){W.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(v.mipmaps.length>0){W.__webglFramebuffer[ee]=[];for(let ie=0;ie<v.mipmaps.length;ie++)W.__webglFramebuffer[ee][ie]=i.createFramebuffer()}else W.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(v.mipmaps.length>0){W.__webglFramebuffer=[];for(let ee=0;ee<v.mipmaps.length;ee++)W.__webglFramebuffer[ee]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Me)for(let ee=0,ie=re.length;ee<ie;ee++){let ve=n.get(re[ee]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ye(A)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ee=0;ee<re.length;ee++){let ie=re[ee];W.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ee]);let ve=r.convert(ie.format,ie.colorSpace),Pe=r.convert(ie.type),L=w(ie.internalFormat,ve,Pe,ie.normalized,ie.colorSpace,A.isXRRenderTarget===!0),j=ct(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,L,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,W.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Fe(W.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,v);for(let ee=0;ee<6;ee++)if(v.mipmaps.length>0)for(let ie=0;ie<v.mipmaps.length;ie++)me(W.__webglFramebuffer[ee][ie],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ie);else me(W.__webglFramebuffer[ee],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);T(v)?b(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let ee=0,ie=re.length;ee<ie;ee++){let ve=re[ee],Pe=n.get(ve),L=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(L=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Pe.__webglTexture),Ve(L,ve),me(W.__webglFramebuffer,A,ve,i.COLOR_ATTACHMENT0+ee,L,0),T(ve)&&b(L)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ee=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,de.__webglTexture),Ve(ee,v),v.mipmaps.length>0)for(let ie=0;ie<v.mipmaps.length;ie++)me(W.__webglFramebuffer[ie],A,v,i.COLOR_ATTACHMENT0,ee,ie);else me(W.__webglFramebuffer,A,v,i.COLOR_ATTACHMENT0,ee,0);T(v)?b(ee):v.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&We(A)}function D(A){let v=A.textures;for(let W=0,de=v.length;W<de;W++){let re=v[W];if(T(re)&&re.mipmapsAutoUpdate===!0){let xe=R(A),Me=n.get(re).__webglTexture;t.bindTexture(xe,Me),b(xe),t.unbindTexture()}}}let yt=[];function Qe(A){if(A.samples>0){if(ye(A)===!1){let v=A.textures,W=A.width,de=A.height,re=i.COLOR_BUFFER_BIT,xe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(A),ee=v.length>1;if(ee)for(let ve=0;ve<v.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ve=0;ve<v.length;ve++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ve]);let Pe=n.get(v[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pe,0)}i.blitFramebuffer(0,0,W,de,0,0,W,de,re,i.NEAREST),l===!0&&(yt.length=0,yt.push(i.COLOR_ATTACHMENT0+ve),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&yt.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let ve=0;ve<v.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ve]);let Pe=n.get(v[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,Pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let v=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ct(A){return Math.min(s.maxSamples,A.samples)}function ye(A){let v=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function xt(A){let v=a.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function He(A,v){let W=A.colorSpace,de=A.format,re=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||W!==wi&&W!==jn&&(st.getTransfer(W)===mt?(de!==An||re!==sn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",W)),v}function Xe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=ke,this.resetTextureUnits=ae,this.getTextureUnits=ge,this.setTextureUnits=Ee,this.setTexture2D=_e,this.setTexture2DArray=Y,this.setTexture3D=te,this.setTextureCube=Z,this.rebindTextures=Je,this.setupRenderTarget=je,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ye,this.dispose=G}function u2(i,e){function t(n,s=jn){let r,a=st.getTransfer(s);if(n===sn)return i.UNSIGNED_BYTE;if(n===Ya)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ql)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hl)return i.BYTE;if(n===Wl)return i.SHORT;if(n===gs)return i.UNSIGNED_SHORT;if(n===qa)return i.INT;if(n===wn)return i.UNSIGNED_INT;if(n===tn)return i.FLOAT;if(n===Tn)return i.HALF_FLOAT;if(n===Yl)return i.ALPHA;if(n===Zl)return i.RGB;if(n===An)return i.RGBA;if(n===Dn)return i.DEPTH_COMPONENT;if(n===On)return i.DEPTH_STENCIL;if(n===Ja)return i.RED;if(n===$a)return i.RED_INTEGER;if(n===pi)return i.RG;if(n===Ka)return i.RG_INTEGER;if(n===Qa)return i.RGBA_INTEGER;if(n===hr||n===ur||n===dr||n===fr)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ja||n===eo||n===to||n===no)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===no)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===io||n===so||n===ro||n===ao||n===oo||n===pr||n===lo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===io||n===so)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ro)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ao)return r.COMPRESSED_R11_EAC;if(n===oo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===pr)return r.COMPRESSED_RG11_EAC;if(n===lo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===_o||n===xo||n===vo||n===yo||n===Mo||n===So||n===bo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===co)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ho)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===po)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===go)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_o)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===So)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wo||n===To||n===Ao)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wo)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ao)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Eo||n===Ro||n===mr||n===Co)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Eo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ro)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Co)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Li?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var d2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f2=`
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

}`,yc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ot({vertexShader:d2,fragmentShader:f2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new js(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mc=class extends Nn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,S=typeof XRWebGLBinding<"u",p=new yc,m={},y=t.getContextAttributes(),T=null,b=null,R=[],w=[],_=new ue,x=null,I=null,C=new Kt;C.viewport=new ut;let E=new Kt;E.viewport=new ut;let O=[C,E],N=new Ga,k=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let _e=R[Q];return _e===void 0&&(_e=new rs,R[Q]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(Q){let _e=R[Q];return _e===void 0&&(_e=new rs,R[Q]=_e),_e.getGripSpace()},this.getHand=function(Q){let _e=R[Q];return _e===void 0&&(_e=new rs,R[Q]=_e),_e.getHandSpace()};function $(Q){let _e=w.indexOf(Q.inputSource);if(_e===-1)return;let Y=R[_e];Y!==void 0&&(Y.update(Q.inputSource,Q.frame,c||a),Y.dispatchEvent({type:Q.type,data:Q.inputSource}))}function z(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",se);for(let Q=0;Q<R.length;Q++){let _e=w[Q];_e!==null&&(w[Q]=null,R[Q].disconnect(_e))}k=null,G=null,p.reset();for(let Q in m)delete m[Q];if(e.setRenderTarget(T),f=null,u=null,d=null,s=null,b=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(_.width,_.height,!1),I!==null){let Q=I.camera;Q.fov=I.fov,Q.zoom=I.zoom,Q.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",z),s.addEventListener("inputsourceschange",se),y.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,te=null,Z=null;y.depth&&(Z=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=y.stencil?On:Dn,te=y.stencil?Li:wn);let pe={colorFormat:t.RGBA8,depthFormat:Z,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(pe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new cn(u.textureWidth,u.textureHeight,{format:An,type:sn,depthTexture:new Jn(u.textureWidth,u.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Y={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Y),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new cn(f.framebufferWidth,f.framebufferHeight,{format:An,type:sn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ke.setContext(s),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function se(Q){for(let _e=0;_e<Q.removed.length;_e++){let Y=Q.removed[_e],te=w.indexOf(Y);te>=0&&(w[te]=null,R[te].disconnect(Y))}for(let _e=0;_e<Q.added.length;_e++){let Y=Q.added[_e],te=w.indexOf(Y);if(te===-1){for(let pe=0;pe<R.length;pe++)if(pe>=w.length){w.push(Y),te=pe;break}else if(w[pe]===null){w[pe]=Y,te=pe;break}if(te===-1)break}let Z=R[te];Z&&Z.connect(Y)}}function K(Q,_e){_e===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(_e.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let _e=Q.near,Y=Q.far;p.texture!==null&&(p.depthNear>0&&(_e=p.depthNear),p.depthFar>0&&(Y=p.depthFar)),N.near=E.near=C.near=_e,N.far=E.far=C.far=Y,(k!==N.near||G!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,G=N.far),N.layers.mask=Q.layers.mask|6,C.layers.mask=N.layers.mask&-5,E.layers.mask=N.layers.mask&-3;let te=Q.parent,Z=N.cameras;K(N,te);for(let pe=0;pe<Z.length;pe++)K(Z[pe],te);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&Q.isPerspectiveCamera&&(I={camera:Q,fov:Q.fov,zoom:Q.zoom}),ae(Q,N,te)};function ae(Q,_e,Y){Y===null?Q.matrix.copy(_e.matrixWorld):(Q.matrix.copy(Y.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(_e.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(_e.projectionMatrix),Q.projectionMatrixInverse.copy(_e.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=pa*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(Q){return m[Q]};let ge=null;function Ee(Q,_e){if(h=_e.getViewerPose(c||a),g=_e,h!==null){let Y=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let te=!1;Y.length!==N.cameras.length&&(N.cameras.length=0,te=!0);for(let Te=0;Te<Y.length;Te++){let Ve=Y[Te],Se=null;if(f!==null)Se=f.getViewport(Ve);else{let H=d.getViewSubImage(u,Ve);Se=H.viewport,Te===0&&(e.setRenderTargetTextures(b,H.colorTexture,H.depthStencilTexture),e.setRenderTarget(b))}let B=O[Te];B===void 0&&(B=new Kt,B.layers.enable(Te),B.viewport=new ut,O[Te]=B),B.matrix.fromArray(Ve.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(Ve.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(Se.x,Se.y,Se.width,Se.height),Te===0&&(N.matrix.copy(B.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),te===!0&&N.cameras.push(B)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let Te=d.getDepthInformation(Y[0]);Te&&Te.isValid&&Te.texture&&p.init(Te,s.renderState)}if(Z&&Z.includes("camera-access")&&S){e.state.unbindTexture(),d=n.getBinding();for(let Te=0;Te<Y.length;Te++){let Ve=Y[Te].camera;if(Ve){let Se=m[Ve];Se||(Se=new Xs,m[Ve]=Se);let B=d.getCameraImage(Ve);Se.sourceTexture=B}}}}for(let Y=0;Y<R.length;Y++){let te=w[Y],Z=R[Y];te!==null&&Z!==void 0&&Z.update(te,_e,c||a)}ge&&ge(Q,_e),_e.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_e}),g=null}let ke=new Pu;ke.setAnimationLoop(Ee),this.setAnimationLoop=function(Q){ge=Q},this.dispose=function(){}}},p2=new lt,Vu=new Ke;Vu.set(-1,0,0,0,1,0,0,0,1);function m2(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,nc(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,T,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),S(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,y,T):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Gt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Gt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=e.get(m),T=y.envMap,b=y.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(p2.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Vu),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=T*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Gt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function S(p,m){let y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function g2(i,e,t,n){let s={},r={};function a(y,T){let b=T.program;n.uniformBlockBinding(y,b,s[y.id])}function o(y,T){let b=s[y.id];b===void 0&&(g(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",p));let R=T.program;n.updateUBOMapping(y,R);let w=e.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let T=i.createBuffer(),b=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,b,R),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(y){let T=s[y.id],b=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,_=b.length;w<_;w++){let x=b[w];if(Array.isArray(x))for(let I=0,C=x.length;I<C;I++)h(x[I],w,I,R);else h(x,w,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,T,b,R){if(u(y,T,b,R)===!0){let w=y.__offset,_=y.value;if(Array.isArray(_)){let x=0;for(let I=0;I<_.length;I++){let C=_[I],E=S(C,!0);d(C,y.__data,x),x+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function d(y,T,b){typeof y=="number"||typeof y=="boolean"?T[b]=y:y.isMatrix3?(T[b]=y.elements[0],T[b+1]=y.elements[1],T[b+2]=y.elements[2],T[b+3]=0,T[b+4]=y.elements[3],T[b+5]=y.elements[4],T[b+6]=y.elements[5],T[b+7]=0,T[b+8]=y.elements[6],T[b+9]=y.elements[7],T[b+10]=y.elements[8],T[b+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-b),b):y.toArray(T,b)}function u(y,T,b,R){let w=y.value,_=T+"_"+b;if(Array.isArray(w)){R[_]===void 0&&(R[_]=[]);let x=R[_],I=!1;for(let C=0;C<w.length;C++)f(w[C],x,C)===!0&&(I=!0);return I}return f(w,R,_)}function f(y,T,b){if(T[b]===void 0)return typeof y=="number"||typeof y=="boolean"?T[b]=y:ArrayBuffer.isView(y)?T[b]=y.slice():T[b]=y.clone(),!0;{let R=T[b];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return T[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function g(y){let T=y.uniforms,b=0,R=16;for(let _=0,x=T.length;_<x;_++){let I=Array.isArray(T[_])?T[_]:[T[_]];for(let C=0,E=I.length;C<E;C++){let O=I[C],N=Array.isArray(O.value)?O.value:[O.value],k=Array.isArray(T[_])||Array.isArray(O.value),G=b;for(let z=0,se=N.length;z<se;z++){let K=N[z],ae=S(K,k),ge=b%R,Ee=ge%ae.boundary,ke=ge+Ee;b+=Ee,ke!==0&&R-ke<ae.storage&&(b+=R-ke),z===0&&(G=b),b+=ae.storage}let $=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new $((b-G)/Float32Array.BYTES_PER_ELEMENT),O.__offset=G}}let w=b%R;return w>0&&(b+=R-w),y.__size=b,y.__cache={},this}function S(y,T){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(y){let T=y.target;T.removeEventListener("dispose",p),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var _2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bn=null;function x2(){return Bn===null&&(Bn=new Vs(_2,16,16,pi,Tn),Bn.name="DFG_LUT",Bn.minFilter=kt,Bn.magFilter=kt,Bn.wrapS=In,Bn.wrapT=In,Bn.generateMipmaps=!1,Bn.needsUpdate=!0),Bn}var Oo=class{constructor(e={}){let{canvas:t=Qh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=sn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let S=f,p=new Set([Qa,Ka,$a]),m=new Set([sn,wn,gs,Li,Ya,Za]),y=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,w=null,_=[],x=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,E=!1,O=null,N=null,k=null,G=null;this._outputColorSpace=ln;let $=0,z=0,se=null,K=-1,ae=null,ge=new ut,Ee=new ut,ke=null,Q=new $e(0),_e=0,Y=t.width,te=t.height,Z=1,pe=null,Be=null,Te=new ut(0,0,Y,te),Ve=new ut(0,0,Y,te),Se=!1,B=new li,H=new ya,ce=!1,ne=!1,me=new lt,Fe=new P,De=new ut,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function je(){return se===null?Z:1}let D=n;function yt(M,U){return t.getContext(M,U)}let Qe,ct,ye,xt,He,Xe,A,v,W,de,re,xe,Me,ee,ie,ve,Pe,L,j,he,V,oe,fe;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),D===null){let U="webgl2";if(D=yt(U,M),D===null)throw yt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ce()}catch(M){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),qe("WebGLRenderer: "+M.message),M}function Ce(){Qe=new C0(D),Qe.init(),V=new u2(D,Qe),ct=new x0(D,Qe,e,V),ye=new c2(D,Qe),ct.reversedDepthBuffer&&u&&ye.buffers.depth.setReversed(!0),N=D.createFramebuffer(),k=D.createFramebuffer(),G=D.createFramebuffer(),xt=new L0(D),He=new J1,Xe=new h2(D,Qe,ye,He,ct,V,xt),A=new R0(C),v=new Pf(D),oe=new g0(D,v),W=new I0(D,v,xt,oe),de=new N0(D,W,v,oe,xt),L=new D0(D,ct,Xe),ie=new v0(He),re=new Z1(C,A,Qe,ct,oe,ie),xe=new m2(C,He),Me=new K1,ee=new i2(Qe),Pe=new m0(C,A,ye,de,g,l),ve=new l2(C,de,ct),fe=new g2(D,xt,ct,ye),j=new _0(D,Qe,xt),he=new P0(D,Qe,xt),xt.programs=re.programs,C.capabilities=ct,C.extensions=Qe,C.properties=He,C.renderLists=Me,C.shadowMap=ve,C.state=ye,C.info=xt}S!==sn&&(I=new F0(S,t.width,t.height,o,s,r));let le=new Mc(C,D);this.xr=le,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let M=Qe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Qe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(M){M===void 0||M===Z||(Z=M,this.setSize(Y,te,!1))},this.getSize=function(M){return M.set(Y,te)},this.setSize=function(M,U,J=!0){if(le.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Y=M,te=U,t.width=Math.floor(M*Z),t.height=Math.floor(U*Z),J===!0&&(t.style.width=M+"px",t.style.height=U+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(Y*Z,te*Z).floor()},this.setDrawingBufferSize=function(M,U,J){Y=M,te=U,Z=J,t.width=Math.floor(M*J),t.height=Math.floor(U*J),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,M,U)},this.setEffects=function(M){if(S===sn){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let U=0;U<M.length;U++)if(M[U].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ge)},this.getViewport=function(M){return M.copy(Te)},this.setViewport=function(M,U,J,X){M.isVector4?Te.set(M.x,M.y,M.z,M.w):Te.set(M,U,J,X),ye.viewport(ge.copy(Te).multiplyScalar(je()).round())},this.getScissor=function(M){return M.copy(Ve)},this.setScissor=function(M,U,J,X){M.isVector4?Ve.set(M.x,M.y,M.z,M.w):Ve.set(M,U,J,X),ye.scissor(Ee.copy(Ve).multiplyScalar(je()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(M){ye.setScissorTest(Se=M)},this.setOpaqueSort=function(M){pe=M},this.setTransparentSort=function(M){Be=M},this.getClearColor=function(M){return M.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,J=!0){let X=0;if(M){let q=!1;if(se!==null){let be=se.texture.format;q=p.has(be)}if(q){let be=se.texture.type,Ne=m.has(be),we=Pe.getClearColor(),Ie=Pe.getClearAlpha(),Ge=we.r,Ze=we.g,ot=we.b;Ne?(y[0]=Ge,y[1]=Ze,y[2]=ot,y[3]=Ie,D.clearBufferuiv(D.COLOR,0,y)):(T[0]=Ge,T[1]=Ze,T[2]=ot,T[3]=Ie,D.clearBufferiv(D.COLOR,0,T))}else X|=D.COLOR_BUFFER_BIT}U&&(X|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),O=M},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),I!==null&&I.dispose(),Pe.dispose(),Me.dispose(),ee.dispose(),Xe.dispose(),He.dispose(),A.dispose(),de.dispose(),W.dispose(),oe.dispose(),fe.dispose(),re.dispose(),le.dispose(),le.removeEventListener("sessionstart",Rc),le.removeEventListener("sessionend",Cc),gi.stop()};function ze(M){M.preventDefault(),jl("WebGLRenderer: Context Lost."),E=!0}function Le(){jl("WebGLRenderer: Context Restored."),E=!1;let M=xt.autoReset,U=ve.enabled,J=ve.autoUpdate,X=ve.needsUpdate,q=ve.type;Ce(),xt.autoReset=M,ve.enabled=U,ve.autoUpdate=J,ve.needsUpdate=X,ve.type=q}function Ae(M){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function et(M){let U=M.target;U.removeEventListener("dispose",et),Ct(U)}function Ct(M){gn(M),He.remove(M)}function gn(M){let U=He.get(M).programs;U!==void 0&&(U.forEach(function(J){re.releaseProgram(J)}),(M.isShaderMaterial||M.isNodeMaterial)&&re.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,J,X,q,be){U===null&&(U=We);let Ne=q.isMesh&&q.matrixWorld.determinantAffine()<0,we=od(M,U,J,X,q);ye.setMaterial(X,Ne);let Ie=J.index,Ge=1;if(X.wireframe===!0){if(Ie=W.getWireframeAttribute(J),Ie===void 0)return;Ge=2}let Ze=J.drawRange,ot=J.attributes.position,Oe=Ze.start*Ge,it=(Ze.start+Ze.count)*Ge;be!==null&&(Oe=Math.max(Oe,be.start*Ge),it=Math.min(it,(be.start+be.count)*Ge)),Ie!==null?(Oe=Math.max(Oe,0),it=Math.min(it,Ie.count)):ot!=null&&(Oe=Math.max(Oe,0),it=Math.min(it,ot.count));let Et=it-Oe;if(Et<0||Et===1/0)return;oe.setup(q,X,we,J,Ie);let Mt,vt=j;if(Ie!==null&&(Mt=v.get(Ie),vt=he,vt.setIndex(Mt)),q.isMesh)X.wireframe===!0?(ye.setLineWidth(X.wireframeLinewidth*je()),vt.setMode(D.LINES)):vt.setMode(D.TRIANGLES);else if(q.isLine){let Wt=X.linewidth;Wt===void 0&&(Wt=1),ye.setLineWidth(Wt*je()),q.isLineSegments?vt.setMode(D.LINES):q.isLineLoop?vt.setMode(D.LINE_LOOP):vt.setMode(D.LINE_STRIP)}else q.isPoints?vt.setMode(D.POINTS):q.isSprite&&vt.setMode(D.TRIANGLES);if(q.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))vt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Wt=q._multiDrawStarts,Ue=q._multiDrawCounts,$t=q._multiDrawCount,ft=Ie?v.get(Ie).bytesPerElement:1,_i=He.get(X).currentProgram.getUniforms();for(let Xt=0;Xt<$t;Xt++)_i.setValue(D,"_gl_DrawID",Xt),vt.render(Wt[Xt]/ft,Ue[Xt])}else if(q.isInstancedMesh)vt.renderInstances(Oe,Et,q.count);else if(J.isInstancedBufferGeometry){let Wt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ue=Math.min(J.instanceCount,Wt);vt.renderInstances(Oe,Et,Ue)}else vt.render(Oe,Et)};function Ec(M,U,J,X){O!==null&&M.isNodeMaterial&&O.setObject(X,M),ce===!0&&ie.setState(M,J,!1),M.transparent===!0&&M.side===Ht&&M.forceSinglePass===!1?(M.side=Gt,M.needsUpdate=!0,Ts(M,U,X),M.side=di,M.needsUpdate=!0,Ts(M,U,X),M.side=Ht):Ts(M,U,X)}this.compile=function(M,U,J=null){J===null&&(J=M),O!==null&&O.renderStart(M,U,J),w=ee.get(J),w.init(U),x.push(w),J.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),M!==J&&M.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),ne=this.localClippingEnabled,ce=ie.init(this.clippingPlanes,ne),ce===!0&&ie.setGlobalState(this.clippingPlanes,U),O!==null&&ve.render(w.state.shadowsArray,J,U);let X=new Set;return M.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let be=q.material;if(be)if(Array.isArray(be))for(let Ne=0;Ne<be.length;Ne++){let we=be[Ne];Ec(we,J,U,q),X.add(we)}else Ec(be,J,U,q),X.add(be)}),w=x.pop(),O!==null&&O.renderEnd(),X},this.compileAsync=function(M,U,J=null){let X=this.compile(M,U,J);return new Promise(q=>{function be(){if(X.forEach(function(Ne){let Ie=He.get(Ne).currentProgram;(Ie===void 0||Ie.isReady())&&X.delete(Ne)}),X.size===0){q(M);return}setTimeout(be,10)}Qe.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Ho=null;function rd(M){Ho&&Ho(M)}function Rc(){gi.stop()}function Cc(){gi.start()}let gi=new Pu;gi.setAnimationLoop(rd),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(M){Ho=M,le.setAnimationLoop(M),M===null?gi.stop():gi.start()},le.addEventListener("sessionstart",Rc),le.addEventListener("sessionend",Cc),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;O!==null&&O.renderStart(M,U);let J=le.enabled===!0&&le.isPresenting===!0,X=I!==null&&(se===null||J)&&I.begin(C,se);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(U),U=le.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,U,se),w=ee.get(M,x.length),w.init(U),w.state.textureUnits=Xe.getTextureUnits(),x.push(w),me.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?H.setFromArrayCamera(U):B.setFromProjectionMatrix(me,pn,U.reversedDepth),ne=this.localClippingEnabled,ce=ie.init(this.clippingPlanes,ne),R=Me.get(M,_.length),R.init(),_.push(R),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Ne=C.xr.getDepthSensingMesh();Ne!==null&&Wo(Ne,U,-1/0,C.sortObjects)}Wo(M,U,0,C.sortObjects),R.finish(),O!==null&&O.updateLights(w.state.lightsArray),C.sortObjects===!0&&R.sort(pe,Be),Je=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Je&&Pe.addToRenderList(R,M),this.info.autoReset===!0&&this.info.reset(),ce===!0&&ie.beginShadows();let q=w.state.shadowsArray;if(ve.render(q,M,U),ce===!0&&ie.endShadows(),(X&&I.hasRenderPass())===!1){let Ne=R.opaque,we=R.transmissive;if(w.setupLights(),U.isArrayCamera){let Ie=U.cameras;if(we.length>0)for(let Ge=0,Ze=Ie.length;Ge<Ze;Ge++){let ot=Ie[Ge];Pc(Ne,we,M,ot)}Je&&Pe.render(M);for(let Ge=0,Ze=Ie.length;Ge<Ze;Ge++){let ot=Ie[Ge];Ic(R,M,ot,ot.viewport)}}else we.length>0&&Pc(Ne,we,M,U),Je&&Pe.render(M),Ic(R,M,U)}se!==null&&z===0&&(Xe.updateMultisampleRenderTarget(se),Xe.updateRenderTargetMipmap(se)),X&&I.end(C),M.isScene===!0&&M.onAfterRender(C,M,U),oe.resetDefaultState(),K=-1,ae=null,x.pop(),x.length>0?(w=x[x.length-1],Xe.setTextureUnits(w.state.textureUnits),ce===!0&&ie.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,O!==null&&O.renderEnd()};function Wo(M,U,J,X){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)J=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)w.pushLight(M),M.castShadow&&w.pushShadow(M);else if(M.isSprite){let Ne=U.isArrayCamera?H:B;if(!M.frustumCulled||M.intersectsFrustum(Ne)){X&&De.setFromMatrixPosition(M.matrixWorld).applyMatrix4(me);let we=de.update(M),Ie=M.material;Ie.visible&&R.push(M,we,Ie,J,De.z,null,U)}}else if(M.isMesh||M.isLine||M.isPoints){let Ne=U.isArrayCamera?H:B;if(!M.frustumCulled||M.intersectsFrustum(Ne)){let we=de.update(M),Ie=M.material;if(X&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),De.copy(M.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),De.copy(we.boundingSphere.center)),De.applyMatrix4(M.matrixWorld).applyMatrix4(me)),Array.isArray(Ie)){let Ge=we.groups;for(let Ze=0,ot=Ge.length;Ze<ot;Ze++){let Oe=Ge[Ze],it=Ie[Oe.materialIndex];it&&it.visible&&R.push(M,we,it,J,De.z,Oe,U)}}else Ie.visible&&R.push(M,we,Ie,J,De.z,null,U)}}}let be=M.children;for(let Ne=0,we=be.length;Ne<we;Ne++)Wo(be[Ne],U,J,X)}function Ic(M,U,J,X){let{opaque:q,transmissive:be,transparent:Ne}=M;w.setupLightsView(J),ce===!0&&ie.setGlobalState(C.clippingPlanes,J),X&&ye.viewport(ge.copy(X)),q.length>0&&Tr(q,U,J),be.length>0&&Tr(be,U,J),Ne.length>0&&Tr(Ne,U,J),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Pc(M,U,J,X){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[X.id]===void 0){let Oe=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[X.id]=new cn(1,1,{generateMipmaps:!0,type:Oe?Tn:sn,minFilter:Pi,samples:Math.max(4,ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let be=w.state.transmissionRenderTarget[X.id],Ne=X.viewport||ge;be.setSize(Ne.z*C.transmissionResolutionScale,Ne.w*C.transmissionResolutionScale);let we=C.getRenderTarget(),Ie=C.getActiveCubeFace(),Ge=C.getActiveMipmapLevel();C.setRenderTarget(be),C.getClearColor(Q),_e=C.getClearAlpha(),_e<1&&C.setClearColor(16777215,.5),C.clear(),Je&&Pe.render(J);let Ze=C.toneMapping;C.toneMapping=Fn;let ot=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),w.setupLightsView(X),ce===!0&&ie.setGlobalState(C.clippingPlanes,X),Tr(M,J,X),Xe.updateMultisampleRenderTarget(be),Xe.updateRenderTargetMipmap(be),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let it=0,Et=U.length;it<Et;it++){let Mt=U[it],{object:vt,geometry:Wt,material:Ue,group:$t}=Mt;if(Ue.side===Ht&&vt.layers.test(X.layers)){let ft=Ue.side;Ue.side=Gt,Ue.needsUpdate=!0,Lc(vt,J,X,Wt,Ue,$t),Ue.side=ft,Ue.needsUpdate=!0,Oe=!0}}Oe===!0&&(Xe.updateMultisampleRenderTarget(be),Xe.updateRenderTargetMipmap(be))}C.setRenderTarget(we,Ie,Ge),C.setClearColor(Q,_e),ot!==void 0&&(X.viewport=ot),C.toneMapping=Ze}function Tr(M,U,J){let X=U.isScene===!0?U.overrideMaterial:null;for(let q=0,be=M.length;q<be;q++){let Ne=M[q],{object:we,geometry:Ie,group:Ge}=Ne,Ze=Ne.material;Ze.allowOverride===!0&&X!==null&&(Ze=X),we.layers.test(J.layers)&&Lc(we,U,J,Ie,Ze,Ge)}}function Lc(M,U,J,X,q,be){O!==null&&q.isNodeMaterial&&O.setObject(M,q),M.onBeforeRender(C,U,J,X,q,be),M.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),q.onBeforeRender(C,U,J,X,M,be),q.transparent===!0&&q.side===Ht&&q.forceSinglePass===!1?(q.side=Gt,q.needsUpdate=!0,C.renderBufferDirect(J,U,X,q,M,be),q.side=di,q.needsUpdate=!0,C.renderBufferDirect(J,U,X,q,M,be),q.side=Ht):C.renderBufferDirect(J,U,X,q,M,be),M.onAfterRender(C,U,J,X,q,be)}function Dc(M){let U=0;for(let J of M)J.texture!==null&&U++;return U}function Ts(M,U,J){U.isScene!==!0&&(U=We);let X=He.get(M),q=w.state.lights,be=w.state.shadowsArray,Ne=q.state.version,we=re.getParameters(M,q.state,be,U,J,w.state.lightProbeGridArray),Ie=re.getProgramCacheKey(we),Ge=X.programs;X.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?U.environment:null,X.fog=U.fog;let Ze=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;X.envMap=A.get(M.envMap||X.environment,Ze),X.envMapRotation=X.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,Ge===void 0&&(M.addEventListener("dispose",et),Ge=new Map,X.programs=Ge,X.programVariants=new Map);let ot=Ge.get(Ie);if(ot!==void 0){if(X.currentProgram===ot&&X.lightsStateVersion===Ne)return Uc(M,we),ot}else we.uniforms=re.getUniforms(M),O!==null&&M.isNodeMaterial&&O.build(M,J,we),M.onBeforeCompile(we,C),ot=re.acquireProgram(we,Ie),Ge.set(Ie,ot),X.uniforms=we.uniforms;let Oe=X.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Oe.clippingPlanes=ie.uniform),Uc(M,we),X.needsLights=cd(M),X.lightsStateVersion=Ne,X.needsLights&&(Oe.ambientLightColor.value=q.state.ambient,Oe.sunLights.value=q.state.sun,Oe.sunLightShadows.value=q.state.sunShadow,Oe.directionalLights.value=q.state.directional,Oe.directionalLightShadows.value=q.state.directionalShadow,Oe.spotLights.value=q.state.spot,Oe.spotLightShadows.value=q.state.spotShadow,Oe.rectAreaLights.value=q.state.rectArea,Oe.ltc_1.value=q.state.rectAreaLTC1,Oe.ltc_2.value=q.state.rectAreaLTC2,Oe.pointLights.value=q.state.point,Oe.pointLightShadows.value=q.state.pointShadow,Oe.hemisphereLights.value=q.state.hemi,Oe.sunShadowMatrix.value=q.state.sunShadowMatrix,Oe.sunShadowCascade.value=q.state.sunShadowCascade,Oe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Oe.spotLightMatrix.value=q.state.spotLightMatrix,Oe.spotLightMap.value=q.state.spotLightMap,Oe.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=Dc(w.state.lightProbeGridArray),X.currentProgram=ot,X.uniformsList=null,ot}function ad(M,U,J,X,q){let be=He.get(M),Ne=be.currentProgram.id+","+X+","+q,we=be.programVariants.get(Ne);return we===void 0?(we=Ts(M,U,J),be.programVariants.set(Ne,we)):(be.currentProgram=we,be.uniformsList=null,be.outputColorSpace=X,be.toneMapping=q),we}function Nc(M){if(M.uniformsList===null){let U=M.currentProgram.getUniforms();M.uniformsList=xs.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function Uc(M,U){let J=He.get(M);J.outputColorSpace=U.outputColorSpace,J.batching=U.batching,J.batchingColor=U.batchingColor,J.instancing=U.instancing,J.instancingColor=U.instancingColor,J.instancingMorph=U.instancingMorph,J.skinning=U.skinning,J.morphTargets=U.morphTargets,J.morphNormals=U.morphNormals,J.morphColors=U.morphColors,J.morphTargetsCount=U.morphTargetsCount,J.numClippingPlanes=U.numClippingPlanes,J.numIntersection=U.numClipIntersection,J.vertexAlphas=U.vertexAlphas,J.vertexTangents=U.vertexTangents,J.toneMapping=U.toneMapping}function od(M,U,J,X,q){U.isScene!==!0&&(U=We),Xe.resetTextureUnits();let be=U.fog,Ne=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?U.environment:null,we=se===null?C.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:st.workingColorSpace,Ie=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ge=A.get(X.envMap||Ne,Ie),Ze=X.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ot=!!J.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Oe=!!J.morphAttributes.position,it=!!J.morphAttributes.normal,Et=!!J.morphAttributes.color,Mt=Fn;X.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Mt=C.toneMapping);let vt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Wt=vt!==void 0?vt.length:0,Ue=He.get(X),$t=w.state.lights;if(ce===!0&&(ne===!0||M!==ae)){let St=M===ae&&X.id===K;ie.setState(X,M,St)}let ft=!1,_i=!1;X.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==$t.state.version||q.isBatchedMesh&&Ue.batching===!1||!q.isBatchedMesh&&Ue.batching===!0||q.isBatchedMesh&&Ue.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ue.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ue.instancing===!1||!q.isInstancedMesh&&Ue.instancing===!0||q.isSkinnedMesh&&Ue.skinning===!1||!q.isSkinnedMesh&&Ue.skinning===!0||q.isInstancedMesh&&Ue.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ue.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ue.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ue.instancingMorph===!1&&q.morphTexture!==null||Ue.envMap!==Ge||X.fog===!0&&Ue.fog!==be||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ie.numPlanes||Ue.numIntersection!==ie.numIntersection)||Ue.vertexAlphas!==Ze||Ue.vertexTangents!==ot||Ue.morphTargets!==Oe||Ue.morphNormals!==it||Ue.morphColors!==Et||Ue.morphTargetsCount!==Wt||Ue.numLightProbeGrids!==Dc(w.state.lightProbeGridArray)?ft=!0:(Ue.outputColorSpace!==we||Ue.toneMapping!==Mt)&&(_i=!0):(ft=!0,Ue.__version=X.version);let Xt=Ue.currentProgram;(ft===!0||_i===!0)&&(Xt=_i===!0?ad(X,U,q,we,Mt):Ts(X,U,q),O&&X.isNodeMaterial&&O.onUpdateProgram(X,Xt,Ue));let Ar=!1,ei=!1,xi=!1,ht=Xt.getUniforms(),Ft=Ue.uniforms;if(ye.useProgram(Xt.program)&&(Ar=!0,ei=!0,xi=!0),X.id!==K&&(K=X.id,ei=!0),Ar||ae!==M){ye.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ht.setValue(D,"projectionMatrix",M.projectionMatrix),ht.setValue(D,"viewMatrix",M.matrixWorldInverse);let Lt=ht.map.cameraPosition;Lt!==void 0&&Lt.setValue(D,Fe.setFromMatrixPosition(M.matrixWorld)),ct.logarithmicDepthBuffer&&ht.setValue(D,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ht.setValue(D,"isOrthographic",M.isOrthographicCamera===!0),ae!==M&&(ae=M,ei=!0,xi=!0)}if(Ue.needsLights&&($t.state.sunShadowMap.length>0&&ht.setValue(D,"sunShadowMap",$t.state.sunShadowMap,Xe),$t.state.directionalShadowMap.length>0&&ht.setValue(D,"directionalShadowMap",$t.state.directionalShadowMap,Xe),$t.state.spotShadowMap.length>0&&ht.setValue(D,"spotShadowMap",$t.state.spotShadowMap,Xe),$t.state.pointShadowMap.length>0&&ht.setValue(D,"pointShadowMap",$t.state.pointShadowMap,Xe)),q.isSkinnedMesh){ht.setOptional(D,q,"bindMatrix"),ht.setOptional(D,q,"bindMatrixInverse");let St=q.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),ht.setValue(D,"boneTexture",St.boneTexture,Xe))}q.isBatchedMesh&&(ht.setOptional(D,q,"batchingTexture"),ht.setValue(D,"batchingTexture",q._matricesTexture,Xe),ht.setOptional(D,q,"batchingIdTexture"),ht.setValue(D,"batchingIdTexture",q._indirectTexture,Xe),ht.setOptional(D,q,"batchingColorTexture"),q._colorsTexture!==null&&ht.setValue(D,"batchingColorTexture",q._colorsTexture,Xe));let _n=J.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&L.update(q,J,Xt),(ei||Ue.receiveShadow!==q.receiveShadow)&&(Ue.receiveShadow=q.receiveShadow,ht.setValue(D,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&U.environment!==null&&(Ft.envMapIntensity.value=U.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=x2()),ei){if(ht.setValue(D,"toneMappingExposure",C.toneMappingExposure),Ue.needsLights&&ld(Ft,xi),be&&X.fog===!0&&xe.refreshFogUniforms(Ft,be),xe.refreshMaterialUniforms(Ft,X,Z,te,w.state.transmissionRenderTarget[M.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let St=b,Lt=0;for(let En of w.state.lightProbeGridArray)En.texture!==null&&(St.textures[Lt]=En.texture,St.min[Lt]=En.boundingBox.min,St.max[Lt]=En.boundingBox.max,St.resolution[Lt]=En.resolution,St.intensity[Lt]=En.intensity,Lt++);for(let En in St)St[En].length=Lt;Ft.probesSH.value=St.textures,Ft.probesMin.value=St.min,Ft.probesMax.value=St.max,Ft.probesResolution.value=St.resolution,Ft.probesIntensity.value=St.intensity}xs.upload(D,Nc(Ue),Ft,Xe)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(xs.upload(D,Nc(Ue),Ft,Xe),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ht.setValue(D,"center",q.center),ht.setValue(D,"modelViewMatrix",q.modelViewMatrix),ht.setValue(D,"normalMatrix",q.normalMatrix),ht.setValue(D,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let St=X.uniformsGroups;for(let Lt=0,En=St.length;Lt<En;Lt++){let Oc=St[Lt];fe.update(Oc,Xt),fe.bind(Oc,Xt)}}return Xt}function ld(M,U){M.ambientLightColor.needsUpdate=U,M.sunLights.needsUpdate=U,M.sunLightShadows.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function cd(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(M,U,J){let X=He.get(M);X.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),He.get(M.texture).__webglTexture=U,He.get(M.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:J,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){let J=He.get(M);J.__webglFramebuffer=U,J.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(M,U=0,J=0){se=M,$=U,z=J;let X=null,q=!1,be=!1;if(M){let we=He.get(M);if(we.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(D.FRAMEBUFFER,we.__webglFramebuffer),ge.copy(M.viewport),Ee.copy(M.scissor),ke=M.scissorTest,ye.viewport(ge),ye.scissor(Ee),ye.setScissorTest(ke),K=-1;return}else if(we.__webglFramebuffer===void 0)Xe.setupRenderTarget(M);else if(we.__hasExternalTextures)Xe.rebindTextures(M,He.get(M.texture).__webglTexture,He.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ze=M.depthTexture;if(we.__boundDepthTexture!==Ze){if(Ze!==null&&He.has(Ze)&&(M.width!==Ze.image.width||M.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(M)}}let Ie=M.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(be=!0);let Ge=He.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ge[U])?X=Ge[U][J]:X=Ge[U],q=!0):M.samples>0&&Xe.useMultisampledRTT(M)===!1?X=He.get(M).__webglMultisampledFramebuffer:Array.isArray(Ge)?X=Ge[J]:X=Ge,ge.copy(M.viewport),Ee.copy(M.scissor),ke=M.scissorTest}else ge.copy(Te).multiplyScalar(Z).round(),Ee.copy(Ve).multiplyScalar(Z).round(),ke=Se;if(J!==0&&(X=N),ye.bindFramebuffer(D.FRAMEBUFFER,X)&&ye.drawBuffers(M,X),ye.viewport(ge),ye.scissor(Ee),ye.setScissorTest(ke),q){let we=He.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,we.__webglTexture,J)}else if(be){let we=U;for(let Ie=0;Ie<M.textures.length;Ie++){let Ge=He.get(M.textures[Ie]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ie,Ge.__webglTexture,J,we)}}else if(M!==null&&J!==0){let we=He.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,we.__webglTexture,J)}K=-1};function Fc(M){let U=He.get(M);return(U.__readFormat!==M.format||U.__readType!==M.type)&&(U.__readFormat=M.format,U.__readType=M.type,U.__formatReadable=ct.textureFormatReadable(M.format),U.__typeReadable=ct.textureTypeReadable(M.type)),U}this.readRenderTargetPixels=function(M,U,J,X,q,be,Ne,we=0){if(!(M&&M.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=He.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ie=Ie[Ne]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){let Ge=ye.getBoundFramebuffer(D.READ_FRAMEBUFFER);ye.bindFramebuffer(D.READ_FRAMEBUFFER,Ie);try{let Ze=M.textures[we],ot=Ze.format,Oe=Ze.type;M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+we);let it=Fc(Ze);if(it.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(it.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-X&&J>=0&&J<=M.height-q&&D.readPixels(U,J,X,q,V.convert(ot),V.convert(Oe),be)}finally{ye.bindFramebuffer(D.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(M,U,J,X,q,be,Ne,we=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=He.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ie=Ie[Ne]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(U>=0&&U<=M.width-X&&J>=0&&J<=M.height-q){let Ge=ye.getBoundFramebuffer(D.READ_FRAMEBUFFER);ye.bindFramebuffer(D.READ_FRAMEBUFFER,Ie);let Ze=M.textures[we],ot=Ze.format,Oe=Ze.type;M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+we);let it=Fc(Ze);if(it.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(it.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Et),D.bufferData(D.PIXEL_PACK_BUFFER,be.byteLength,D.STREAM_READ),D.readPixels(U,J,X,q,V.convert(ot),V.convert(Oe),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),ye.bindFramebuffer(D.READ_FRAMEBUFFER,Ge);let Mt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await eu(D,Mt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Et),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,be),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Et),D.deleteSync(Mt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,J=0){let X=Math.pow(2,-J),q=Math.floor(M.image.width*X),be=Math.floor(M.image.height*X),Ne=U!==null?U.x:0,we=U!==null?U.y:0;Xe.setTexture2D(M,0),ye.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,J,0,0,Ne,we,q,be),ye.unbindTexture()},this.copyTextureToTexture=function(M,U,J=null,X=null,q=0,be=0){let Ne,we,Ie,Ge,Ze,ot,Oe,it,Et,Mt=M.isCompressedTexture?M.mipmaps[be]:M.image;if(J!==null)Ne=J.max.x-J.min.x,we=J.max.y-J.min.y,Ie=J.isBox3?J.max.z-J.min.z:1,Ge=J.min.x,Ze=J.min.y,ot=J.isBox3?J.min.z:0;else{let ht=Math.pow(2,-q);Ne=Math.floor(M.width*ht),we=Math.floor(M.height*ht),M.isDataArrayTexture?Ie=Mt.depth:M.isData3DTexture?Ie=Math.floor(Mt.depth*ht):Ie=1,Ge=0,Ze=0,ot=0}X!==null?(Oe=X.x,it=X.y,Et=X.z):(Oe=0,it=0,Et=0);let vt=V.convert(U.format),Wt=V.convert(U.type),Ue;U.isData3DTexture?(Xe.setTexture3D(U,0),Ue=D.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Xe.setTexture2DArray(U,0),Ue=D.TEXTURE_2D_ARRAY):(Xe.setTexture2D(U,0),Ue=D.TEXTURE_2D),ye.activeTexture(D.TEXTURE0),ye.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),ye.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ye.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);let $t=ye.getParameter(D.UNPACK_ROW_LENGTH),ft=ye.getParameter(D.UNPACK_IMAGE_HEIGHT),_i=ye.getParameter(D.UNPACK_SKIP_PIXELS),Xt=ye.getParameter(D.UNPACK_SKIP_ROWS),Ar=ye.getParameter(D.UNPACK_SKIP_IMAGES);ye.pixelStorei(D.UNPACK_ROW_LENGTH,Mt.width),ye.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Mt.height),ye.pixelStorei(D.UNPACK_SKIP_PIXELS,Ge),ye.pixelStorei(D.UNPACK_SKIP_ROWS,Ze),ye.pixelStorei(D.UNPACK_SKIP_IMAGES,ot);let ei=M.isDataArrayTexture||M.isData3DTexture,xi=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){let ht=He.get(M),Ft=He.get(U),_n=He.get(ht.__renderTarget),St=He.get(Ft.__renderTarget);ye.bindFramebuffer(D.READ_FRAMEBUFFER,_n.__webglFramebuffer),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Lt=0;Lt<Ie;Lt++)ei&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,He.get(M).__webglTexture,q,ot+Lt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,He.get(U).__webglTexture,be,Et+Lt)),D.blitFramebuffer(Ge,Ze,Ge+Ne,Ze+we,Oe,it,Oe+Ne,it+we,D.DEPTH_BUFFER_BIT,D.NEAREST);ye.bindFramebuffer(D.READ_FRAMEBUFFER,null),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(q!==0||M.isRenderTargetTexture||He.has(M)){let ht=He.get(M),Ft=He.get(U);ye.bindFramebuffer(D.READ_FRAMEBUFFER,k),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,G);for(let _n=0;_n<Ie;_n++)ei?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ht.__webglTexture,q,ot+_n):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ht.__webglTexture,q),xi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ft.__webglTexture,be,Et+_n):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ft.__webglTexture,be),q!==0?D.blitFramebuffer(Ge,Ze,Ge+Ne,Ze+we,Oe,it,Oe+Ne,it+we,D.COLOR_BUFFER_BIT,D.NEAREST):xi?D.copyTexSubImage3D(Ue,be,Oe,it,Et+_n,Ge,Ze,Ne,we):D.copyTexSubImage2D(Ue,be,Oe,it,Ge,Ze,Ne,we);ye.bindFramebuffer(D.READ_FRAMEBUFFER,null),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else xi?M.isDataTexture||M.isData3DTexture?D.texSubImage3D(Ue,be,Oe,it,Et,Ne,we,Ie,vt,Wt,Mt.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(Ue,be,Oe,it,Et,Mt.width,Mt.height,Ie,vt,Mt.data):D.texSubImage3D(Ue,be,Oe,it,Et,Ne,we,Ie,vt,Wt,Mt):M.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,be,Oe,it,Ne,we,vt,Wt,Mt.data):M.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,be,Oe,it,Mt.width,Mt.height,vt,Mt.data):D.texSubImage2D(D.TEXTURE_2D,be,Oe,it,Ne,we,vt,Wt,Mt);ye.pixelStorei(D.UNPACK_ROW_LENGTH,$t),ye.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ft),ye.pixelStorei(D.UNPACK_SKIP_PIXELS,_i),ye.pixelStorei(D.UNPACK_SKIP_ROWS,Xt),ye.pixelStorei(D.UNPACK_SKIP_IMAGES,Ar),be===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&D.generateMipmap(Ue),ye.unbindTexture()},this.initRenderTarget=function(M){He.get(M).__webglFramebuffer===void 0&&Xe.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Xe.setTextureCube(M,0):M.isData3DTexture?Xe.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Xe.setTexture2DArray(M,0):Xe.setTexture2D(M,0),ye.unbindTexture()},this.resetState=function(){$=0,z=0,se=null,ye.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};st.enabled=!1;var dn=i=>new $e(i),Rt={uTime:{value:0},uPx:{value:1},uSeed:{value:0},uTop:{value:dn("#000")},uMid:{value:dn("#000")},uHor:{value:dn("#000")},uSun:{value:dn("#fff")},uSunDir:{value:new P(1,.2,0)},uSunR:{value:.1},uRays:{value:0},uGlow:{value:1},uLight:{value:dn("#fff")},uShade:{value:dn("#888")},uFog:{value:.004},uNight:{value:0},uCloud:{value:0},uDeep:{value:dn("#000")},uSea:{value:dn("#000")},uCrest:{value:dn("#fff")},uShal:{value:dn("#fff")}},Ui=`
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
}`;function Bt(i={}){let{land:e,city:t,own:n={},...s}=i,r=new tr({vertexColors:!0,...s}),a={uDim:{value:0},uPop:{value:0},...n};return e&&Object.assign(a,{uCoast:{value:e.tex},uBox:{value:new ut(...e.box)},uSand:{value:dn(e.sand)},uSnow:{value:e.snow??0},uVar:{value:dn(e.vary)}}),r.userData.u=a,r.defines={...e&&{LANDY:1},...t&&{CITYL:1}},r.customProgramCacheKey=()=>(e?"l":"")+(t?"c":"")+"p",r.onBeforeCompile=o=>{Object.assign(o.uniforms,Rt,a),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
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
        ${Ui}`).replace("#include <color_fragment>",`#include <color_fragment>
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
void main() {`)},r}function Fi(i,e=.35){return new Ot({uniforms:{...Rt,uC:{value:dn(i)},uDay:{value:e}},vertexShader:`varying vec3 vWorld;void main(){vec4 p=vec4(position,1.);
      #ifdef USE_INSTANCING
      p=instanceMatrix*p;
      #endif
      p=modelMatrix*p;vWorld=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`varying vec3 vWorld;uniform vec3 uC;uniform float uDay;${Ui}
      void main(){float g=grain();vec3 col=mix(uC*uDay,uC,uNight);gl_FragColor=vec4(mix(fogged(col,vWorld,g),col,uNight*.75),1.);}`})}var Ms={uShip:{value:new ut(0,0,-1,0)},uWake:{value:1},uShipS:{value:1}};function Gu(i,e){let t=e?70:110,n=e?96:150,s=[0,0,0],r=[];for(let c=1;c<=t;c++){let h=.35*c+Math.pow(c/t,4.2)*1100;for(let d=0;d<n;d++){let u=d/n*Math.PI*2;s.push(Math.cos(u)*h,0,Math.sin(u)*h)}}for(let c=0;c<n;c++)r.push(0,1+(c+1)%n,1+c);for(let c=0;c<t-1;c++)for(let h=0;h<n;h++){let d=1+c*n+h,u=1+c*n+(h+1)%n;r.push(d,u,d+n,u,u+n,d+n)}let a=new wt;a.setAttribute("position",new tt(s,3)),a.setIndex(r);let o=new Ot({uniforms:{...Rt,...Ms,uNA:{value:i.na.tex},uNL:{value:i.nl.tex},uBA:{value:new ut(...i.na.box)},uBL:{value:new ut(...i.nl.box)}},vertexShader:`uniform float uTime;varying vec3 vWorld;varying float vH;
      void main(){vec4 w=modelMatrix*vec4(position,1.);
        float k=exp(-length(position.xz)*.012);
        float h=sin(w.x*.55+uTime*.9+sin(w.z*.21)*1.6)*.13+sin(w.x*.23-w.z*.31+uTime*.6)*.12+sin(w.z*.83+w.x*.4+uTime*1.3)*.05;
        w.y+=h*k-.02;vH=h*k;vWorld=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 vWorld;varying float vH;
      uniform vec3 uDeep,uSea,uCrest,uShal;uniform sampler2D uNA,uNL;uniform vec4 uBA,uBL,uShip;uniform float uWake,uShipS;
      ${Ui}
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
        gl_FragColor=vec4(fogged(col,vWorld,g),1.);}`}),l=new _t(a,o);return l.frustumCulled=!1,l}function Hu(){let i=new Ot({uniforms:Rt,side:Gt,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 vD;${Ui}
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
        gl_FragColor=vec4(col,1.);}`}),e=new _t(new Kn(1,48,32),i);return e.frustumCulled=!1,e.renderOrder=-10,e}function Xu(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new wt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Wu(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let S=0;S<a[h].length;++S)f.push(a[h][S][u]);let g=Wu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Wu(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?tn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Qt(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<t;g++){let S=h.getComponent(u,g);o.setComponent(u+d,g,S)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var v2=new Float64Array(1),F_=new Int32Array(v2.buffer);function Ss(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var dt=class{constructor(){this.parts=[],this.m=new lt,this.stack=[]}at(e,t,n,s=0,r=1,a){return this.stack.push(this.m.clone()),this.m.multiply(new lt().compose(new P(e,t,n),new Dt().setFromAxisAngle(new P(0,1,0),s),new P(r,r,r))),a(this),this.m=this.stack.pop(),this}add(e,t,n=0,s=0,r=0,a=0,o=0,l=0){let c=e.index?e.toNonIndexed():e.clone();for(let f of Object.keys(c.attributes))f!=="position"&&f!=="normal"&&c.deleteAttribute(f);c.applyMatrix4(this.m.clone().multiply(new lt().compose(new P(n,s,r),new Dt().setFromEuler(new bn(a,o,l)),new P(1,1,1))));let h=new $e(t),d=c.attributes.position.count,u=new Float32Array(d*3);for(let f=0;f<d;f++)u[f*3]=h.r,u[f*3+1]=h.g,u[f*3+2]=h.b;return c.setAttribute("color",new Qt(u,3)),this.parts.push(c),this}box(e,t,n,s,r=0,a=0,o=0,l=0){return this.add(new en(e,t,n),s,r,a+t/2,o,0,l)}cyl(e,t,n,s,r=0,a=0,o=0,l=14){return this.add(new mn(t,e,n,l),s,r,a+n/2,o)}facet(e,t,...n){let s=e.index?e.toNonIndexed():e.clone();return s.computeVertexNormals(),this.add(s,t,...n)}cone(e,t,n,s=0,r=0,a=0,o=6,l=0){return this.facet(new $n(e,t,o),n,s,r+t/2,a,0,l)}beam(e,t,n,s,r,a,o,l){let c=new P(e,t,n),h=new P(s,r,a),d=h.clone().sub(c),u=new en(o,d.length(),o);return u.applyQuaternion(new Dt().setFromUnitVectors(new P(0,1,0),d.normalize())),c.add(h).multiplyScalar(.5),this.add(u,l,c.x,c.y,c.z)}gable(e,t,n,s,r=0,a=0,o=0,l=0){let c=new Vt([new ue(-n/2,0),new ue(n/2,0),new ue(0,t)]),h=new nn(c,{depth:e,bevelEnabled:!1});return h.translate(0,0,-e/2),h.rotateY(Math.PI/2),this.add(h,s,r,a,o,0,l)}geo(){let e=Xu(this.parts);return this.parts.forEach(t=>t.dispose()),this.parts=[],e}mesh(e,t=!0){let n=new _t(this.geo(),e);return n.castShadow=t,n.receiveShadow=!0,n}},F={ink:"#1b2a49",red:"#bf4a33",sun:"#dcab5b",cream:"#f3e8d6",white:"#f7f6f2",teal:"#2f6d78",deep:"#274566",pink:"#c98b74",grass:"#7f9f72",pine:"#2a5550",brick:"#96482f",steel:"#8b9aa8",glass:"#bcd6d6"};var bs=19,bc=3,qu=(i,e,t)=>i+(e-i)*t;function kn(i,e,t,n=new P){let s=Math.max(0,(i-.68)/.32),r=Math.max(0,(.14-i)/.14),a=1-Math.pow(s,3.2),o=1-Math.pow(s,1.55),l=bc/2*qu(o,a,Math.pow(e,1.7))*(1-r*r*(.18+.5*(1-e)));l*=qu(.72,1,Math.min(1,e*3.2));let c=-bs/2+i*bs+Math.pow(s,1.5)*1.5*Math.pow(e,1.3)-r*.2*e,h=-.9+e*3.05+Math.pow(s,2.2)*.55*e+r*.15*e;return n.set(c,h,l*t)}function vr(i,e,t=56,n=6,s=0,r=1,a=0,o=!1){let l=[],c=[],h=[],d=new P;for(let f of[1,-1]){let g=l.length/3;for(let S=0;S<=n;S++)for(let p=0;p<=t;p++){let m=s+(r-s)*p/t;kn(m,i+(e-i)*S/n,f,d),l.push(d.x+a*.5,d.y,d.z+a*f),h.push(f>0?p/t:1-p/t,S/n)}for(let S=0;S<n;S++)for(let p=0;p<t;p++){let m=g+S*(t+1)+p,y=m+t+1;f>0?c.push(m,m+1,y,m+1,y+1,y):c.push(m,y,m+1,m+1,y,y+1)}}let u=new wt;return u.setAttribute("position",new tt(l,3)),o&&u.setAttribute("uv",new tt(h,2)),u.setIndex(c),u.computeVertexNormals(),u}function Sc(i,e,t,n=0,s=1){let r=[],a=new P,o=new P,l=new P,c=new P,h=8;for(let u=0;u<h;u++){let f=n+(s-n)*u/h,g=n+(s-n)*(u+1)/h;kn(i,f,-1,a),kn(i,f,1,o),kn(i,g,-1,l),kn(i,g,1,c);for(let S of[a,o,c,a,c,l])r.push(S.x,S.y,S.z)}let d=new wt;d.setAttribute("position",new tt(r,3)),d.computeVertexNormals(),t.add(d,e)}function y2(i,e,t=.16){let n=[],s=new P,r=new P,a=new P,o=new P,l=40;for(let h=0;h<l;h++){kn(h/l,1,-1,s),kn(h/l,1,1,r),kn((h+1)/l,1,-1,a),kn((h+1)/l,1,1,o);for(let d of[s,r,o,s,o,a])n.push(d.x,d.y-t,d.z*.97)}let c=new wt;c.setAttribute("position",new tt(n,3)),c.computeVertexNormals(),i.add(c,e)}function M2(i){let e=document.createElement("canvas");e.width=1024,e.height=200;let t=e.getContext("2d");if(i){let r=900*i.height/i.width,a=(200-r)/2;for(let o=0;o<16;o++)t.drawImage(i,62+Math.cos(o/16*6.283)*3.2,a+Math.sin(o/16*6.283)*3.2,900,r);t.globalCompositeOperation="source-in",t.fillStyle="#f3e8d6",t.fillRect(0,0,1024,200)}let n=new Hs(e);return n.anisotropy=8,n}function Yu(i){let e=new Pt,t=new dt;t.add(vr(0,.33),F.brick).add(vr(.33,.345,56,1),F.cream).add(vr(.345,.93),F.ink).add(vr(.93,1,56,1),F.cream),Sc(0,F.brick,t,0,.33),Sc(0,F.ink,t,.33,.93),Sc(0,F.cream,t,.93,1),y2(t,"#7d4a3c");let n=-bs/2+2.5,s=2;t.box(1.3,4.3,2.4,F.white,n,s,0);for(let x=0;x<4;x++)t.box(1.34,.14,2.2,"#3a4f6b",n,s+.65+x*.72,0);t.box(1,.62,3.2,F.white,n+.22,s+4.3,0).box(1.04,.26,3.04,F.ink,n+.24,s+4.46,0).box(1.16,.06,3.3,F.steel,n+.2,s+4.92,0);for(let x of[1,-1]){for(let I=0;I<26;I++)t.box(.025,.26,.025,F.cream,-bs/2+.4+I*.52,2.14,x*bc*.475);t.box(13.1,.025,.025,F.cream,-bs/2+6.9,2.4,x*bc*.475),t.box(1.1,.3,.34,F.red,n-.1,s+1.5,x*1.38).box(.9,.1,.3,F.white,n-.1,s+1.8,x*1.38)}t.box(.08,1.1,.08,F.ink,n,s+5.1,0).box(.1,.1,1,F.cream,n,s+5.75,0).cyl(.22,.22,.3,F.white,n-.3,s+5.1,.8),t.box(.8,3.1,1.1,F.ink,n-1.25,s,0).box(.84,.34,1.14,F.cream,n-1.25,s+2.3,0).box(.5,.4,.3,F.steel,n-1.25,s+3.1,.2).box(.5,.4,.3,F.steel,n-1.25,s+3.1,-.25);let r=bs/2-.9;t.cyl(.09,.05,2.6,F.cream,r,2.4,0,8).box(.06,.06,.9,F.cream,r,4.2,0).box(.4,.2,.24,F.steel,r-.5,2.3,.4).box(.4,.2,.24,F.steel,r-.5,2.3,-.4),t.box(.12,.95,2.75,F.cream,r-1.35,2.15,0);for(let x of[1,-1])t.box(.08,.26,.07,F.steel,r+.55,1.5,x*.74,x*.7);let a=Bt({side:Ht});e.add(t.mesh(a));let o=new _t(vr(.62,.84,30,3,.735,.925,.02,!0),Bt({vertexColors:!1,map:M2(i),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2}));e.add(o);let l=.465,c=.44,h=1.08,d=new dt;d.box(h,c*.96,l*.95,"#fff");for(let x of[1,-1]){d.box(.03,c*.8,.03,"#ddd",x*h/2,.05,.09).box(.03,c*.8,.03,"#ddd",x*h/2,.05,-.09).box(.02,c*.96,.015,"#ccc",x*h/2,0,0);for(let I=0;I<8;I++)d.box(.05,c*.78,.03,"#eee",-h/2+.14+I*.12,.06,x*l*.475)}let u=[F.red,F.red,F.brick,F.sun,F.teal,F.deep,F.deep,F.cream,"#637089","#637089","#3f6f93"],f=Ss(11),g=[],S=[5,6,7,7,6,7,7,6,6,5,4];for(let x=0;x<11;x++)for(let I=0;I<6;I++){let C=S[x]-(f()<.3?1:0)-(x==10&&(I==0||I==5)?9:0)-(x==9&&(I==0||I==5)?1:0);for(let E=0;E<C;E++)g.push([n+1.5+x*1.14,1.98+E*c,(I-2.5)*l])}let p=new oi(d.geo(),Bt(),g.length),m=new lt;g.forEach((x,I)=>{p.setMatrixAt(I,m.makeTranslation(...x)),p.setColorAt(I,new $e(u[Math.floor(f()*u.length)]))}),p.castShadow=p.receiveShadow=!0,e.add(p);let y=new dt;for(let x=0;x<4;x++)for(let I=-4;I<=4;I++)f()<.8&&y.box(.03,.13,.15,"#fff",n+.67,s+.68+x*.72,I*.25);for(let x=-6;x<=6;x++)y.box(.03,.2,.16,"#fff",n+.77,s+4.49,x*.24);y.box(.12,.12,.12,"#fff",r,5,0).box(.12,.12,.12,"#fff",n,s+6.2,0),e.add(new _t(y.geo(),Fi("#ffd27a",.55)));let T=[],b=[],R=26;for(let x of[1,-1]){let I=T.length/3,C=new P;for(let E=0;E<=R;E++){let O=E/R;kn(1-O*.42,.3,x,C);let N=Math.sin(Math.min(1,O*5)*Math.PI*.5)*.62*Math.exp(-O*3.2),k=.08+O*1.5;T.push(C.x+.12,-.1,C.z,C.x,N,C.z+x*k*.55,C.x-.15,-.12,C.z+x*(k+.35))}for(let E=0;E<R;E++)for(let O=0;O<2;O++){let N=I+E*3+O;b.push(N,N+3,N+1,N+1,N+3,N+4)}}let w=new wt;w.setAttribute("position",new tt(T,3)),w.setIndex(b),w.computeVertexNormals();let _=new _t(new dt().add(w,"#f3fbf6").geo(),Bt({side:Ht}));return _.receiveShadow=!0,e.add(_),e.userData.bow=_,e}function Zu(){let i=new dt,e=new Vt([[-1.1,-.42],[.55,-.42],[1.35,0],[.55,.42],[-1.1,.42]].map(s=>new ue(...s))),t=new nn(e,{depth:.5,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:1});t.rotateX(-Math.PI/2),i.add(t,F.sun,0,0,0).box(2.1,.08,.9,F.ink,-.1,.02,0).box(1,.5,.66,F.white,-.1,.55,0).box(.7,.34,.6,F.white,0,1.05,0).box(.74,.18,.62,F.ink,0,1.13,0).box(.85,.07,.72,F.red,0,1.39,0).cyl(.03,.02,.8,F.ink,-.25,1.4,0,6).box(.02,.26,.42,F.red,-.25,1.9,.22);let n=new Pt;return n.add(i.mesh(Bt())),n.add(new _t(new dt().box(.1,.1,.1,"#fff",-.25,2.2,0).geo(),Fi("#fff3c4",.9))),n}var Vn={land:{can:[[[[-391.46,-58.5],[-390.84,-58.12],[-390.74,-57.37],[-391.08,-56.88],[-392.04,-56.73],[-391.25,-56.36],[-390.54,-57.64],[-389.38,-57.62],[-390.86,-55.73],[-391.61,-54.57],[-392.8,-54.78],[-393.08,-55.45],[-392.35,-55.3],[-392.94,-56.3],[-392.89,-57.54],[-392.21,-58.99]]],[[[-385.37,-39.89],[-384.43,-38.96],[-383.39,-38.28],[-381.93,-37.12],[-381.52,-34.31],[-381.57,-33.41],[-381.28,-32.84],[-380.05,-31.48],[-379.84,-30.77],[-379.78,-28.48],[-379.42,-28.88],[-379.44,-27.79],[-380.36,-27.55],[-381.06,-28.04],[-382.6,-29.53],[-383.38,-30.57],[-382.35,-31.41],[-383.6,-31.73],[-383.92,-31.58],[-384.56,-32.51],[-383.98,-32.72],[-385,-34.28],[-385.75,-34.46],[-385.47,-35.14],[-384.92,-35.24],[-385.36,-36.4],[-385.76,-36.86],[-386.35,-36.79],[-386.26,-37.94],[-387.68,-38.45],[-387.28,-39.75],[-386.62,-39.64],[-386.38,-39.21],[-386.06,-39.9],[-387.54,-40.1],[-387.8,-41.33],[-386.65,-41.4]]],[[[-383.09,-62.87],[-382.88,-63.78],[-383.5,-64.1],[-383.79,-65.22],[-384.37,-65.76],[-385.03,-66.93],[-385.54,-67.11],[-385.28,-67.92],[-385.64,-68.37],[-385.21,-68.95],[-385.72,-69.42],[-385.3,-69.77],[-385.47,-72.92],[-385.64,-75.09],[-385.47,-75.34],[-385.75,-76.8],[-386.31,-77.94],[-386.24,-78.76],[-386.82,-79.95],[-386.49,-81.11],[-386.89,-82.27],[-387.96,-82.21],[-388.77,-82.35],[-388.92,-81.86],[-389.3,-81.96],[-390.07,-80.95],[-390.51,-81.16],[-392.11,-80.86],[-391.78,-82.17],[-392.62,-85.15],[-392.51,-85.65],[-393.02,-86.77],[-392.33,-87.59],[-393.41,-88.11],[-394.22,-87.88],[-394.83,-88.76],[-395.12,-88.55],[-395.79,-89.31],[-378.28,-120.13],[-377.51,-119.51],[-376.87,-119.22],[-375.9,-118.27],[-375.52,-117.28],[-374.97,-116.33],[-374.01,-115.07],[-373.32,-114.43],[-372.45,-113.96],[-371.61,-112.8],[-371.47,-113.26],[-372.03,-113.89],[-371.9,-114.15],[-371.46,-113.96],[-371.78,-114.52],[-371.14,-114.99],[-370.55,-114.69],[-370.08,-115.09],[-369.06,-114.62],[-368.68,-115.23],[-368.16,-114.32],[-368.98,-113.72],[-368.09,-113.74],[-367.2,-113.58],[-366.4,-114.05],[-365.83,-113.77],[-365.84,-114.08],[-365.32,-113.76],[-363.95,-113.96],[-363.51,-113.72],[-363,-114.04],[-362.23,-114.06],[-361.48,-113.54],[-361.02,-113.72],[-360.85,-113.33],[-361.16,-113.06],[-363.63,-112.73],[-365.09,-113.07],[-366.14,-112.61],[-366.75,-112.7],[-368.34,-111.99],[-367.43,-111.28],[-367.06,-112.15],[-365.55,-112.27],[-365.15,-112.64],[-363.99,-112.12],[-364.23,-111.39],[-363.39,-112.05],[-362.68,-112.41],[-361.27,-112.46],[-360.51,-112.35],[-360.53,-111.72],[-359.32,-112.16],[-358.96,-112.56],[-357.88,-112.69],[-358.27,-112.97],[-358.41,-113.48],[-357.94,-113.87],[-357.66,-113.55],[-357.08,-112.3],[-356.92,-110.36],[-356.4,-109.18],[-355.51,-108.41],[-355.08,-108.55],[-355.13,-109.3],[-354.64,-109.88],[-354.47,-109.77],[-353.79,-110.16],[-354.09,-110.4],[-353.28,-110.56],[-353.16,-110.37],[-353.5,-109.24],[-353.15,-108.83],[-354.01,-108.15],[-353.87,-107.88],[-352.71,-107.52],[-351.91,-107.85],[-351.32,-108.64],[-349.84,-108.16],[-349.05,-107.76],[-348.28,-107.1],[-347.49,-105.97],[-346.87,-105.5],[-345.4,-104.75],[-344.38,-103.67],[-343.23,-102.96],[-341.31,-102.09],[-341.51,-102.58],[-340.5,-102.37],[-339.06,-101.19],[-338.28,-99.73],[-338.6,-99.32],[-339.69,-99.6],[-340.41,-99.26],[-340.57,-98.88],[-341.11,-98.58],[-340.69,-98.17],[-339.33,-97.51],[-338.38,-97.17],[-336.32,-96.64],[-334.83,-96.59],[-334.31,-96.7],[-333.83,-96.52],[-332.2,-96.94],[-331.59,-95.86],[-330.69,-95.61],[-330.41,-94.55],[-329.94,-95.03],[-329.05,-93.29],[-329.65,-92.98],[-330.09,-93.21],[-328.41,-90.43],[-328.97,-91.7],[-328.89,-92.52],[-328.66,-92.63],[-327.93,-92.06],[-328.46,-94.02],[-328.39,-94.48],[-328.8,-95.36],[-328.35,-95.92],[-328.33,-96.4],[-327.57,-96.36],[-325.94,-96.61],[-325.84,-97.03],[-324.7,-97.6],[-324.89,-98.03],[-325.82,-97.74],[-326.16,-97.21],[-326.71,-97.36],[-327.09,-97.17],[-327.85,-97.39],[-328.14,-96.86],[-329.04,-96.93],[-329.7,-97.58],[-328.84,-98.57],[-327.35,-98.6],[-325.12,-99.08],[-324.38,-98.64],[-324.2,-98.22],[-324.15,-97.28],[-323.82,-96.77],[-322.97,-96.29],[-322.76,-95.65],[-322.29,-95.48],[-321.04,-95.63],[-319.85,-94.39],[-319.06,-94.01],[-317.97,-93.75],[-316.05,-94.1],[-314.9,-93.91],[-313.66,-93.47],[-312.59,-93.78],[-313.04,-94.32],[-312.89,-94.69],[-311.79,-93.31],[-311,-92.92],[-310.47,-93.29],[-310.53,-93.76],[-311.4,-94.25],[-312.05,-94.02],[-312.57,-94.64],[-312.45,-94.88],[-312.85,-95.74],[-312.14,-95.52],[-311.41,-95.73],[-311.6,-96.23],[-310.51,-95.91],[-310.06,-95.18],[-309.13,-95.33],[-309.67,-94.46],[-308.37,-95.08],[-308.89,-93.04],[-309.16,-92.44],[-308.85,-91.61],[-308.07,-91.68],[-308.19,-91.2],[-307.76,-91.28],[-307.59,-90.55],[-308.21,-90.4],[-308.64,-90.61],[-309.23,-90.53],[-308.45,-89.58],[-308.56,-90.37],[-307.97,-90.21],[-307.49,-90.43],[-307.29,-91.45],[-307.6,-92.74],[-307.9,-93.21],[-307.53,-94.22],[-306.96,-94.43],[-306.52,-94.26],[-305.47,-95.15],[-304.9,-95.77],[-304.09,-96.28],[-304.41,-96.33],[-304.46,-97.24],[-304.79,-97.63],[-305.11,-96.88],[-305.8,-96.75],[-305.93,-97.35],[-305.11,-98.12],[-305.39,-98.19],[-305.38,-98.76],[-304.33,-99.1],[-304.55,-98.43],[-304.02,-98.95],[-304.37,-99.45],[-305.4,-99.25],[-305.97,-99.94],[-306.29,-99.71],[-308.26,-100.66],[-308.93,-101.7],[-308.98,-102.4],[-308.44,-103.1],[-307.88,-103.1],[-307.91,-103.61],[-308.36,-103.43],[-308.91,-104.03],[-308.61,-105.58],[-307.94,-106],[-307.28,-105.73],[-307.01,-106.23],[-307.67,-106.37],[-307.67,-106.61],[-306.64,-107.58],[-305.64,-107.79],[-305.27,-107.08],[-304.49,-107.07],[-304.42,-106.65],[-303.64,-106.05],[-303.16,-105.38],[-303.07,-104.74],[-303.23,-104.01],[-302.29,-103.32],[-301.64,-102.08],[-301.38,-102.27],[-300.96,-101.72],[-301.66,-101.59],[-302.19,-101.91],[-302.5,-101.46],[-301.63,-101.23],[-303.12,-99.96],[-302.47,-100.01],[-301.52,-99.47],[-300.66,-99.89],[-300.5,-99.52],[-299.29,-99.4],[-299.73,-98.64],[-300.41,-98.62],[-299.59,-98],[-299.12,-97.15],[-299.28,-95.77],[-298.64,-94.99],[-298.11,-95.95],[-297.8,-97.71],[-297.29,-98.47],[-296.81,-98.62],[-295.07,-97.08],[-294.62,-95.65],[-294.68,-95.15],[-295.51,-95.19],[-295.41,-93.98],[-295.18,-93.32],[-293.49,-91.27],[-292.3,-92.55],[-292.08,-93.69],[-291.43,-94.63],[-291.14,-95.98],[-291.19,-96.64],[-290.86,-97.17],[-289.79,-97.26],[-290.2,-97.47],[-289.85,-98.32],[-290.76,-98.81],[-290.89,-99.91],[-291.05,-100.25],[-290.96,-100.95],[-290.3,-100.85],[-289.71,-101.05],[-289.05,-101.05],[-288.07,-100.66],[-286.37,-100.79],[-285.95,-100.66],[-286.52,-100.09],[-285.76,-99.86],[-285.45,-99.33],[-285.13,-99.46],[-284.21,-99.28],[-284.05,-99.02],[-284.99,-98.08],[-284.02,-98.07],[-283.78,-97.41],[-284.76,-96.58],[-285.27,-96.71],[-285.82,-96.43],[-285.16,-95.42],[-284.82,-95.55],[-284.9,-94.88],[-284.64,-94.44],[-283.58,-93.58],[-283.28,-93.12],[-283.42,-91.75],[-284.12,-91.29],[-284.6,-90.4],[-285.3,-89.67],[-285.83,-89.49],[-286.38,-88.85],[-286.77,-88.72],[-287.56,-89.81],[-288.08,-89.98],[-288.72,-90.8],[-289.28,-90.97],[-289.27,-90.64],[-288.01,-89.65],[-287.27,-88.38],[-287.39,-88.08],[-288.09,-88.32],[-288.38,-87.87],[-289.7,-88.49],[-290.47,-89.17],[-291.26,-88.95],[-292.26,-88.93],[-292.44,-88.49],[-292.13,-88.15],[-291.07,-87.72],[-291.11,-87.09],[-293.2,-84.46],[-294.41,-84.38],[-295.71,-85.32],[-297.67,-86.49],[-297.84,-86.24],[-299.91,-86.56],[-300.65,-86.49],[-299.96,-86.05],[-299.86,-86.38],[-298.18,-85.98],[-297.72,-85.73],[-296.72,-84.67],[-296.22,-84.31],[-294.82,-84.1],[-293.36,-84.09],[-292.69,-83.89],[-292.67,-83.38],[-293.08,-82.45],[-294.11,-80.77],[-294.47,-79.92],[-295.77,-79.13],[-296.51,-79.55],[-296.3,-79.07],[-297.25,-79.24],[-297.63,-79.81],[-298.11,-79.6],[-297.69,-78.94],[-298.27,-79.02],[-297.97,-78.34],[-298.38,-77.71],[-298.92,-77.79],[-299.44,-77.46],[-300.81,-78],[-302.3,-78.25],[-304.32,-79.2],[-304.8,-79.66],[-304.57,-78.56],[-304.03,-78.46],[-304.23,-78.88],[-302.03,-77.94],[-302.53,-77.4],[-302.21,-77.37],[-301.37,-77.89],[-300.41,-77.16],[-299.31,-76.56],[-299.19,-75.63],[-299.52,-74.98],[-300.62,-74.41],[-301.73,-74.64],[-302.35,-74.47],[-302.13,-73.94],[-301.59,-73.78],[-302.72,-73.4],[-303.14,-72.74],[-302.68,-71.9],[-303.88,-72.7],[-303.41,-72.1],[-303.63,-71.61],[-304.73,-71.03],[-304.22,-70.33],[-305.01,-69.69],[-305.77,-68.51],[-305.93,-67.4],[-306.97,-64.98],[-307.31,-63.12],[-307.39,-60.34],[-307.58,-59.61],[-307.28,-58.85],[-306.42,-58.06],[-306.56,-56.35],[-306.26,-57.7],[-305.93,-58.24],[-304.32,-58.19],[-303.16,-54.16],[-302.71,-52.89],[-302.61,-52.08],[-303.23,-50.67],[-302.47,-50.84],[-299.77,-51.95],[-298.65,-51.9],[-296.91,-50.92],[-295.08,-50.43],[-293.14,-48.91],[-291.94,-47.25],[-288.04,-45.81],[-286.6,-44.62],[-286.85,-43.46],[-286.23,-44.37],[-285.44,-44.33],[-283.69,-44.7],[-281.32,-44.27],[-280.66,-44.28],[-280.01,-43.72],[-279.73,-42.96],[-279.98,-41.01],[-279.85,-40.28],[-279.12,-38.83],[-279.14,-37.94],[-278.91,-36.5],[-279.02,-35.2],[-278.4,-34.63],[-277.15,-32.87],[-277.65,-32.18],[-277.04,-32.33],[-275.55,-31.36],[-274.7,-30.55],[-274.01,-29.05],[-274.04,-28.7],[-273.13,-28.71],[-272.12,-28.13],[-272.18,-29.1],[-271.85,-30.11],[-271.51,-30.4],[-270.71,-29.81],[-270.23,-28.74],[-269.99,-30.05],[-270.72,-30.96],[-270.5,-31.97],[-269.88,-33.3],[-270.18,-34.28],[-270.64,-34.8],[-270.77,-35.76],[-271.29,-36.49],[-272.17,-39.23],[-271.86,-39.8],[-272.07,-40.46],[-272.68,-40.79],[-273.97,-43.15],[-272.38,-44.14],[-271.15,-45.11],[-270.34,-45.94],[-269.02,-47.95],[-268.19,-49.95],[-268.14,-51.02],[-268.45,-53.21],[-269.05,-55.16],[-269.8,-56.62],[-270.52,-57.59],[-271.79,-58.53],[-272.54,-58.86],[-273.74,-59.86],[-273.69,-60.77],[-272.61,-62.9],[-272.87,-63.25],[-272.72,-64.1],[-272.24,-64.2],[-272,-64.7],[-272.12,-65.69],[-273.08,-67.11],[-272.84,-67.7],[-273.43,-67.92],[-273.18,-68.72],[-274.31,-68.53],[-273.65,-70.19],[-273.81,-71.1],[-273.44,-71.63],[-274.4,-72.32],[-274.97,-73.62],[-274.98,-74.61],[-273.79,-75.65],[-272.83,-75.61],[-270.68,-75.13],[-270.37,-74.92],[-269.77,-75.28],[-269.14,-75.2],[-268.29,-74.75],[-268.38,-75.12],[-266.91,-76.44],[-266.65,-76.43],[-264.98,-75.44],[-264.45,-75.25],[-264.55,-74.38],[-264.1,-74.8],[-263.5,-74.56],[-262.93,-73.79],[-262.69,-74.15],[-262.2,-73.96],[-262.46,-73.19],[-261.39,-72.27],[-259.96,-72.17],[-259.11,-72.42],[-258.58,-71.77],[-257.87,-72.08],[-257.5,-72.56],[-257.24,-71.82],[-257.53,-71.23],[-257.53,-70.2],[-257.07,-69.4],[-257.02,-68.81],[-257.53,-68.45],[-258.79,-68.02],[-257.15,-68.23],[-256.45,-67.28],[-256.34,-65.92],[-255.77,-66.03],[-255.56,-65.04],[-255.59,-64.11],[-256.1,-64.29],[-256.74,-63.38],[-255.93,-63.28],[-255.08,-64.3],[-253.95,-64.67],[-253.25,-64.33],[-252.5,-62.9],[-252.65,-61.5],[-253.52,-60.82],[-252.64,-61.22],[-252.43,-61.61],[-252.33,-63.26],[-251.73,-62.8],[-251.54,-63.17],[-250.96,-61.57],[-250.97,-62.51],[-250.09,-63.68],[-249.38,-64.36],[-249.32,-65.15],[-249.03,-65.5],[-248.03,-64.83],[-248.55,-65.74],[-248,-67.14],[-248.09,-68.92],[-248.38,-69.92],[-248.05,-70.49],[-247.97,-71.96],[-247.63,-72.41],[-246.89,-71.94],[-247.38,-71.12],[-246.5,-71.6],[-246.2,-71.31],[-246.01,-70.39],[-245.78,-70.8],[-244.82,-69.78],[-245.12,-69.24],[-244.54,-68.87],[-244.19,-69.21],[-243.86,-68.38],[-244.61,-67.78],[-243.61,-68.31],[-242.67,-67.74],[-242.07,-67.05],[-242.83,-65.87],[-242.26,-65.86],[-241.32,-66.53],[-241.36,-65.24],[-241.57,-64.72],[-240.66,-65.27],[-240.06,-64.68],[-239.11,-64.51],[-238.93,-63.49],[-239.72,-62.58],[-238.96,-62.79],[-238.39,-62.66],[-238.47,-62.06],[-237.68,-62.03],[-236.85,-61.56],[-236.5,-60.24],[-237.94,-59.84],[-238.97,-59.95],[-237.05,-59.38],[-237.52,-58.91],[-236.19,-58.94],[-236.62,-58.23],[-235.87,-58.41],[-235.51,-57.79],[-235.76,-57.48],[-234.64,-57.27],[-234.42,-57.76],[-233.73,-57.37],[-233.17,-57.44],[-233.12,-56.86],[-232.44,-56.35],[-232.75,-54.37],[-232.14,-55.37],[-231.29,-55.99],[-230.99,-55.59],[-230.43,-55.7],[-230.69,-54.33],[-230.09,-55.93],[-229.47,-55.93],[-228.57,-54.87],[-227.67,-54.91],[-226.9,-55.66],[-226.68,-55.28],[-225.27,-54.9],[-225.62,-53.94],[-226.52,-53.44],[-226.95,-52.74],[-227.11,-51.87],[-227.71,-51.59],[-228.66,-50.35],[-229.37,-50.1],[-229.73,-48.91],[-230.36,-48.95],[-229.48,-48.51],[-229.68,-47.45],[-228.92,-48.78],[-228.02,-49.73],[-227.06,-51.58],[-226.01,-52.46],[-226.54,-52.38],[-226.43,-52.93],[-224.68,-53.29],[-223.64,-52.27],[-223.52,-51.91],[-224.05,-51.15],[-223.46,-50.63],[-222.81,-52.1],[-222.05,-52.52],[-221.6,-52.06],[-221.02,-52.12],[-219.77,-50.92],[-219.63,-50.01],[-218.88,-48.68],[-219.86,-47.84],[-218.75,-48.11],[-218.38,-47.6],[-218.89,-47.43],[-218,-47.2],[-217.84,-46.79],[-218.23,-45.68],[-219.62,-42.98],[-220.38,-42.78],[-221.35,-42.18],[-221.76,-41.55],[-222.68,-41.14],[-223.56,-38.43],[-224.17,-36.91],[-224.91,-35.58],[-227.64,-34.4],[-228.52,-33.67],[-229.15,-34.04],[-231.09,-33.72],[-232.24,-33.09],[-233.48,-32.99],[-234.46,-32.53],[-235.3,-32.45],[-236.1,-32.07],[-237.09,-31.98],[-238.98,-30.91],[-239.86,-30.71],[-240.68,-29.53],[-241,-26.59],[-242.55,-25.77],[-243.67,-24.39],[-244.21,-23.47],[-244.86,-21.36],[-245.41,-20.4],[-247.32,-20.68],[-248.98,-20.7],[-248.45,-20.43],[-247.6,-20.56],[-245.85,-20.18],[-245.55,-19.92],[-245.62,-18.73],[-246.57,-16.71],[-246.95,-15.37],[-248.05,-13.61],[-249.51,-12.81],[-251.21,-10.7],[-251.92,-10.21],[-252.8,-7.97],[-253.4,-7.74],[-254.07,-6.69],[-253.79,-6.06],[-254.68,-5.28],[-255.45,-4.25],[-256.61,-3.58],[-258.11,-1.21],[-258.76,-.61],[-259.43,.58],[-260.09,2.56],[-265.26,3.35],[-266.39,4.2],[-265.9,5.7],[-265.37,6.48],[-265.64,6.98],[-268.75,9.28],[-271.55,10.29],[-274.57,12.93],[-275.28,13],[-276.3,12.41],[-276.67,11.83],[-276.61,10.43],[-275.28,8.89],[-275.09,6.94],[-274.56,4.73],[-276.46,-2.76],[-279.4,-4.51],[-279.15,-5.3],[-279.58,-5.79],[-280.52,-5.57],[-281.25,-7.51],[-282.19,-7.04],[-282.81,-7.76],[-283.15,-8.87],[-287.34,-11.34],[-292.48,-14.37],[-293.06,-14.18],[-294.71,-13.08],[-296.54,-13.01],[-296.81,-13.45],[-298.47,-13.37],[-298.72,-13.77],[-300.44,-13.15],[-302.11,-14.34],[-302.72,-14.08],[-302.94,-14.76],[-304.19,-15.53],[-305.15,-15.57],[-305.98,-15.18],[-306.85,-15.77],[-308.27,-16.17],[-308.7,-17.29],[-308.79,-18.59],[-309.52,-18.89],[-309.59,-17.28],[-377.52,-29.56],[-377.73,-30],[-378.19,-29.73],[-378.2,-31],[-377.48,-31.07],[-378.2,-31.38],[-377.52,-32.67],[-378.17,-31.89],[-378.72,-31.8],[-379.43,-32.49],[-379.58,-33.3],[-378.9,-33.05],[-379.11,-34.1],[-379.95,-33.93],[-380.37,-34.24],[-380.76,-35.34],[-380.81,-37.17],[-380.04,-37.89],[-379.81,-38.65],[-380.68,-37.55],[-382.79,-38.21],[-383.8,-38.88],[-383.64,-39.08],[-382.34,-38.94],[-383.45,-39.27],[-383.69,-39.63],[-383.19,-40.95],[-383.66,-40.49],[-384.7,-40.67],[-385.37,-41.49],[-385.72,-42.37],[-385.12,-43.4],[-383.99,-43.98],[-382.59,-43.67],[-384.03,-44.24],[-385.07,-43.6],[-385.22,-44.55],[-384.29,-46.55],[-383.25,-46.9],[-382.58,-46.81],[-382.42,-47.39],[-381.57,-48.03],[-383.42,-46.97],[-384.13,-46.93],[-385.59,-45.23],[-385.57,-46.92],[-384.62,-47.26],[-384.29,-48.1],[-385.06,-47.65],[-383.84,-49.64],[-384.53,-49.54],[-384.37,-50.92],[-384.49,-51.43],[-385.21,-52.29],[-384.84,-53.39],[-384.19,-53.4],[-384.52,-52.89],[-383.97,-52.03],[-383.84,-53.61],[-383.26,-53.73],[-383.52,-54.11],[-384.19,-54.03],[-385.04,-53.47],[-385.6,-52.57],[-386.43,-52.26],[-386.68,-53.74],[-387.29,-54.8],[-386.35,-55.55],[-386,-56.12],[-384.97,-56.12],[-386.01,-56.34],[-386.34,-57.58],[-384,-59.97],[-382.84,-60.83],[-383.16,-61.41],[-383.64,-60.52],[-384.5,-59.7],[-383.88,-60.8],[-383.55,-62.19]]],[[[-324.73,-122.06],[-324.11,-121.96],[-324.03,-121.61],[-324.46,-121.3],[-323.57,-121.45],[-323.11,-121.25],[-322.96,-120.7],[-322.59,-121.01],[-322.77,-121.38],[-322.07,-121.64],[-321.39,-121.39],[-321,-121.11],[-320.9,-120.58],[-321.67,-119.1],[-322.04,-118.85],[-323.64,-118.62],[-324.56,-118.99],[-325.36,-118.95],[-325.9,-119.2],[-325.98,-119.43],[-327.04,-119.08],[-328.58,-119.07],[-329.24,-118.78],[-330.45,-118.61],[-331.64,-118.61],[-332.37,-118.73],[-333.27,-119.09],[-334.13,-119.96],[-333.72,-120.15],[-332.49,-120.19],[-331.74,-120.32],[-330.22,-120.08],[-329.79,-120.14],[-329.03,-120.49],[-330.81,-120.58],[-331.25,-120.91],[-331.82,-120.73],[-332.92,-120.87],[-333.07,-121.33],[-332.35,-121.76],[-332.95,-121.78],[-333.1,-121.99],[-333.45,-121.5],[-333.86,-121.73],[-333.95,-121.17],[-334.9,-121.1],[-335.1,-121.49],[-335.48,-121.53],[-335.83,-121.28],[-336.36,-121.63],[-336.74,-122.12],[-337.49,-122.28],[-338.15,-122.6],[-338.21,-122.88],[-337.46,-123.21],[-335.95,-122.87],[-334.83,-122.95],[-334.47,-123.11],[-335.8,-123.17],[-337.18,-123.51],[-337.01,-123.89],[-336.16,-123.84],[-334.87,-123.61],[-334.16,-123.59],[-336.03,-124.02],[-336.43,-124.27],[-336.27,-124.64],[-335.64,-124.81],[-333.91,-124.3],[-333.99,-124.45],[-335.03,-124.82],[-334.61,-125.24],[-333.77,-125.2],[-333.13,-125.05],[-332.7,-124.8],[-332.34,-124.03],[-331.41,-123.96],[-330.79,-123.67],[-329.79,-122.7],[-330.11,-122.48],[-329.37,-122.25],[-329.15,-121.63],[-328.87,-121.39],[-328.03,-121.24],[-326.12,-120.74],[-325.82,-121.24],[-326.93,-121.91],[-327,-122.11],[-326.37,-122.26],[-326.3,-122.49],[-326.63,-122.84],[-327.37,-123.32],[-327.31,-123.54],[-326.69,-123.71],[-325.84,-124.21],[-325.12,-124.24],[-324.65,-123.93],[-324.9,-123.68],[-324.86,-123.15],[-324.41,-122.5],[-324.82,-122.24]]],[[[-335.84,-113.8],[-334.24,-113.75],[-334.14,-114.14],[-333.61,-114.53],[-332.93,-114.4],[-331.95,-113.87],[-330.9,-113.08],[-331.12,-112.67],[-332.07,-112.16],[-331.78,-111.91],[-331.06,-112.29],[-330.93,-111.95],[-330.28,-112.37],[-329.34,-112.6],[-329.27,-112.9],[-329.74,-113.32],[-329.8,-113.81],[-328.85,-113.55],[-327.67,-112.5],[-327.55,-112.06],[-327.16,-111.67],[-326.84,-109.15],[-326.46,-108.71],[-325.47,-109.15],[-325.37,-109.38],[-325.83,-110.29],[-326.14,-113.44],[-325.63,-113.71],[-325.7,-114.14],[-325.25,-114],[-324.42,-113.43],[-324.13,-113.65],[-323.47,-113.29],[-322.56,-112.57],[-322.06,-111.78],[-321.95,-110.56],[-321.48,-108.71],[-321.01,-107.69],[-321.11,-106.9],[-321.49,-106.26],[-320.68,-104.9],[-319.44,-103.89],[-319.29,-104.36],[-318.87,-103.86],[-317.74,-102.92],[-317.19,-102.8],[-317.11,-102.34],[-316.44,-102.32],[-316.19,-101.89],[-316.24,-100.8],[-316.7,-100.72],[-317.13,-101.3],[-317.4,-100.85],[-318.3,-101.45],[-318.93,-101.09],[-319.04,-100.52],[-319.52,-100.62],[-320.18,-101.12],[-320.37,-101],[-319.79,-100.37],[-319.94,-99.42],[-319.55,-99.84],[-318.78,-100.22],[-318.3,-100.21],[-318.04,-99.9],[-318.23,-99.48],[-317.86,-99.21],[-317.99,-98.54],[-319.78,-98.03],[-320.73,-98.09],[-322.14,-98.69],[-322.53,-98.54],[-323.38,-98.83],[-323.16,-99.37],[-324.75,-99.84],[-325.15,-100.06],[-325.28,-100.86],[-325.66,-101.01],[-326.41,-100.21],[-327.17,-99.7],[-328.73,-99.72],[-329.79,-99.28],[-331.53,-99.13],[-333.82,-99.27],[-336.83,-99.75],[-337.35,-101.12],[-337.2,-102.38],[-338.15,-102.87],[-340.2,-103.43],[-341.54,-104.32],[-342.11,-105.89],[-341.88,-106.81],[-340.91,-106.81],[-337.72,-106.49],[-334.72,-105.48],[-333.07,-105.42],[-333.73,-106.05],[-335.22,-106.96],[-336.12,-107.43],[-337.86,-107.6],[-339.68,-107.94],[-340.16,-108.19],[-341.21,-108.4],[-342.1,-108.74],[-342.91,-109.87],[-343.01,-110.18],[-342.18,-110.53],[-339.7,-110.55],[-338.86,-110.48],[-338.92,-110.8],[-337.94,-110.56],[-338.26,-110.89],[-340.15,-111.04],[-341.63,-111.26],[-342.29,-111.6],[-342.15,-111.87],[-341.42,-112.12],[-342.39,-112.33],[-343.09,-112.69],[-343.2,-112.98],[-342.93,-113.66],[-342.24,-114.08],[-341.59,-114.21],[-341.85,-114.84],[-341.15,-115.32],[-339.62,-115.82],[-338.51,-115.98],[-335.43,-116.22],[-334.81,-115.75],[-334.79,-115.1],[-335.03,-114.48]]],[[[-342.18,-120.41],[-341.73,-120.55],[-341.36,-120.43],[-341.4,-119.91],[-340.38,-120.29],[-339.54,-120.12],[-338.52,-119.54],[-337.07,-117.83],[-336.52,-117.28],[-336.56,-116.72],[-338.22,-116.55],[-339.83,-116.28],[-342.33,-115.83],[-343.28,-115.03],[-343.91,-114.83],[-344.55,-114.92],[-345.5,-113.22],[-345.89,-112.91],[-347.28,-112.94],[-347.64,-113.25],[-348.44,-112.89],[-349.63,-112.69],[-350.02,-112.81],[-350.33,-113.36],[-350.41,-114.11],[-350.75,-115.11],[-352.31,-116.7],[-353.1,-117.01],[-352.8,-117.45],[-351.94,-118.11],[-351.18,-118.4],[-350.8,-119.19],[-350.24,-119.2],[-350.44,-119.78],[-349.49,-120.57],[-348.94,-120.73],[-348.25,-121.28],[-348.72,-122.04],[-348.92,-123.38],[-347.13,-123.03],[-345.92,-122.71],[-344.63,-122.52],[-344.04,-122.3],[-343.13,-121.46],[-342.36,-120.9],[-341.83,-120.68]]],[[[-303.91,-117.17],[-303.8,-116.67],[-303.93,-116.19],[-304.57,-116.06],[-305.62,-116.08],[-306.47,-116.56],[-307.31,-116.7],[-308.34,-117.41],[-307.62,-118.24],[-306.94,-118.7],[-306.04,-118.93],[-305.15,-118.82],[-304.19,-118.1],[-303.84,-117.49]]],[[[-313.56,-114.44],[-312.35,-113.69],[-309.97,-114.01],[-309.45,-113.84],[-309.15,-113.28],[-309.39,-113.06],[-310.06,-112.93],[-309.6,-112.44],[-310.41,-112.17],[-311.43,-111.34],[-311.34,-111.13],[-310.67,-111.41],[-309.98,-111.23],[-309.85,-110.81],[-309.42,-110.47],[-309.51,-110.04],[-308.6,-110.22],[-308.48,-109.54],[-309.05,-109.01],[-308.76,-108.64],[-309.05,-108.14],[-308.85,-107.44],[-309.38,-107.33],[-309.82,-106.96],[-310.39,-106.85],[-311.33,-107.02],[-311.48,-107.63],[-311.73,-107.41],[-311.4,-106.29],[-312.16,-105.88],[-312.94,-106.15],[-313.72,-107.5],[-314.94,-108.9],[-315.52,-109.14],[-315.9,-109.55],[-316.63,-109.6],[-316.95,-110.18],[-317.56,-110.6],[-317.97,-111.24],[-317.66,-111.83],[-317.3,-112.06],[-316.68,-111.97],[-315.92,-110.91],[-315.53,-110.77],[-314.6,-110.87],[-314.4,-111.5],[-313.95,-111.42],[-314.19,-111.94],[-314.56,-112.03],[-314.39,-112.37],[-313.69,-112.15],[-314.1,-112.62],[-315.06,-112.5],[-315.86,-113.06],[-315.62,-113.48],[-315.09,-113.52],[-314.46,-112.99],[-314.55,-113.39],[-314.97,-113.68],[-314.94,-114.13],[-314.29,-114.19],[-313.58,-113.98],[-313.9,-114.29]]],[[[-288.91,-84.37],[-288.41,-85.12],[-287.77,-84.86],[-287.39,-84.32],[-286.13,-84],[-285.76,-83.52],[-284.68,-82.9],[-283.51,-82.49],[-282.94,-81.71],[-282.62,-80.66],[-282.99,-80.18],[-281.97,-80.47],[-281.34,-80.37],[-281.04,-80.63],[-279.91,-79.49],[-281.15,-78.16],[-282.95,-78.76],[-283.74,-78.84],[-283.99,-79.67],[-285.07,-79.94],[-285.18,-80.46],[-286.1,-79.98],[-286.28,-79.01],[-287.28,-78.04],[-287.81,-76.92],[-288.4,-76.43],[-289.38,-76.14],[-289.93,-78.13],[-290.11,-78.31],[-291.54,-78.04],[-292.02,-77.68],[-292.65,-77.73],[-292.63,-78.19],[-292.17,-79.02],[-291.04,-79.92],[-291.37,-81.55],[-291.13,-83.26],[-291.09,-84.81],[-290.89,-85.91],[-290.22,-86.76],[-289.63,-86.34],[-289.34,-85.71],[-289.55,-85.27]]],[[[-309.7,-121.44],[-309.74,-121],[-309.51,-120.65],[-309.66,-119.74],[-310.09,-119.51],[-309.42,-119.22],[-309.35,-118.5],[-309.79,-118.78],[-310.14,-118.54],[-310.13,-118.09],[-309.89,-117.69],[-310.41,-117.94],[-310.3,-117.52],[-311.21,-117.43],[-312.44,-117.63],[-312.75,-117.47],[-313.62,-117.62],[-313.9,-118.26],[-313.45,-118.26],[-314.25,-118.66],[-314.21,-118.82],[-313.58,-118.92],[-312.54,-119.39],[-311.97,-119.47],[-313,-119.5],[-314.87,-119.41],[-315.23,-119.49],[-316.8,-119.39],[-317.14,-119.68],[-315.84,-120.34],[-314.9,-119.89],[-315.2,-120.44],[-315.68,-120.88],[-315.16,-121.2],[-315.99,-121.47],[-315.55,-121.85],[-314.83,-121.7],[-314.48,-121.21],[-313.09,-120.24],[-312.62,-120.25],[-313.18,-120.74],[-312.36,-120.75],[-313.57,-121.12],[-312.94,-121.25],[-313.87,-121.56],[-314.19,-121.81],[-313.45,-122.12],[-312.44,-122.06],[-311.77,-121.55],[-311.38,-121.55],[-311.54,-121.96],[-311.08,-122.15]]],[[[-303.4,-114.6],[-302.4,-114.29],[-302,-114.02],[-301.12,-114.19],[-300.31,-114.14],[-299.22,-113.73],[-299.52,-113.16],[-300.07,-112.66],[-301.09,-111.09],[-301.85,-110.23],[-302.27,-110.12],[-303.71,-110.4],[-305.04,-110.28],[-304.38,-109.98],[-304.08,-109.63],[-304.06,-109.19],[-304.55,-108.66],[-304.83,-107.94],[-306.62,-107.98],[-306.66,-109.51],[-307.08,-110.42],[-307.1,-113.28],[-306.72,-113.44],[-305.88,-113.13],[-306.23,-113.58],[-306.31,-114.13],[-305.34,-114.49],[-304.31,-114.48]]],[[[-310.56,-100.12],[-310.22,-100.21],[-309.66,-99.61],[-308.74,-98.98],[-308.07,-97.57],[-307.64,-97.14],[-307.11,-97.09],[-307.82,-96.79],[-309.05,-95.9],[-310.06,-96.19],[-310.84,-96.25],[-312.07,-97.03],[-312.18,-97.41],[-313.03,-97.45],[-314.03,-97.81],[-314.2,-98.23],[-313.99,-98.56],[-313.08,-98.62],[-312.29,-99.15],[-312.38,-99.99],[-311.77,-99.74],[-311.89,-100.59],[-311.08,-100.91],[-310.49,-100.44]]],[[[-221.38,-17.26],[-220.79,-17.48],[-220.93,-16.32],[-220.12,-16.92],[-219.8,-17.91],[-220.46,-17.63],[-219.88,-19.45],[-219.53,-19.04],[-218.59,-19.2],[-218.21,-18.45],[-219.17,-16.7],[-219.8,-16.2],[-221.32,-15.6],[-221.93,-16.04],[-222.35,-16.93],[-222.44,-17.93],[-222.21,-18.61],[-221.97,-20.93],[-221.52,-22],[-221.12,-22.16],[-220.56,-21.14],[-220.37,-18.64]]],[[[-235.75,-9.43],[-236.23,-9.24],[-236.77,-9.63],[-237.03,-11.02],[-238.03,-11.19],[-239.6,-16.92],[-240.95,-17.74],[-242.28,-16.76],[-242.91,-16.92],[-243.07,-17.56],[-243.59,-17.59],[-244.77,-13.98],[-244.65,-12.82],[-244.93,-11.92],[-244.71,-10.45],[-245.43,-8.72],[-245.27,-8.22],[-245.65,-7.39],[-245.99,-7.65],[-246.8,-7.26],[-247.04,-5.97],[-255.45,-4.25],[-252.76,-6.61],[-252.68,-7.53],[-252.21,-9.28],[-251.26,-10.23],[-250.79,-11.07],[-249.52,-12.57],[-248,-13.45],[-246.38,-15.03],[-244.8,-18.89],[-244.67,-19.56],[-243.79,-21.13],[-242.31,-23.05],[-240.91,-24.43],[-238.88,-26.17],[-237.97,-26.81],[-236.46,-27.48],[-234.72,-27.65],[-233.01,-26.95],[-232.74,-26.52],[-233.52,-26.44],[-232.69,-26.02],[-232.61,-24.84],[-233.22,-24.38],[-233.38,-23.75],[-234.34,-22.54],[-234.88,-22.42],[-236.17,-22.76],[-237.27,-21.92],[-235.37,-21.53],[-234.96,-20.91],[-234.49,-21],[-233.5,-22.01],[-232.62,-21.72],[-232.7,-20.11],[-233.39,-18.71],[-232.13,-18.89],[-232.11,-18.13],[-231.4,-17.37],[-230.41,-15.73],[-228.74,-15.9],[-228.91,-15.2],[-227.81,-14.79],[-227.34,-15.02],[-226.64,-14.68],[-225.12,-15.11],[-225.13,-14.7],[-224.42,-14.8],[-223.41,-16.24],[-223,-15.68],[-222,-15.89],[-221.13,-15.06],[-221.48,-14.6],[-220.3,-14.66],[-221.47,-13.65],[-223.47,-11.59],[-225.24,-10.12],[-226.07,-10.05],[-225.74,-9.52],[-226.23,-9.11],[-227.04,-9.58],[-227.67,-8.49],[-227.37,-8.08],[-227.93,-7.05],[-228.34,-5.7],[-229.32,-4.52],[-229.23,-4.02],[-230.28,-3.76],[-230.94,-4.62],[-231.6,-4.52],[-232.15,-5.84],[-232.17,-6.84],[-231.8,-7.84],[-231.07,-8.9],[-231.47,-8.79],[-229.96,-10.84],[-228.72,-12.05],[-228.57,-11.33],[-227.23,-12.51],[-226.33,-13.03],[-228.22,-12.66],[-230.3,-11.88],[-229.34,-14.24],[-230.01,-13.93],[-230.56,-12.93],[-231.87,-11.26],[-232.61,-10.54],[-233.22,-10.52],[-233.9,-9.61],[-234.98,-9.18]]],[[[-216.37,-44.63],[-216.4,-43.94],[-217.31,-43.3],[-216.69,-42.98],[-216.32,-42.34],[-216.83,-37.68],[-216.73,-36.37],[-216.43,-35.79],[-215.9,-37.46],[-215.85,-38.2],[-215.42,-37.68],[-215.01,-38.21],[-214.06,-38.49],[-214.02,-38.02],[-214.77,-36.86],[-214.32,-36.88],[-214.48,-35.82],[-213.95,-36.31],[-213.5,-36.13],[-212.5,-36.75],[-212.12,-35.6],[-211.7,-36.05],[-210.88,-37.64],[-210.5,-36.87],[-210.25,-37.4],[-209.57,-37.79],[-208.59,-37.65],[-208.18,-36.98],[-208.51,-35.67],[-208.94,-35.01],[-207.68,-35.05],[-207.65,-34.35],[-208.11,-33.65],[-207.02,-34.41],[-206.16,-35.6],[-205.91,-34.51],[-206.69,-33.27],[-206.36,-32.95],[-206.59,-31.41],[-206.11,-30.92],[-205.75,-31.13],[-205.56,-32.77],[-204.78,-33.65],[-204.72,-31.53],[-204.26,-30.8],[-204,-32.39],[-203.32,-31.66],[-203.16,-29.64],[-202.79,-28.47],[-202.87,-27.67],[-203.4,-27.72],[-204.12,-27.24],[-204.79,-29.07],[-205.46,-27.33],[-205.8,-27.46],[-205.92,-29.77],[-206.82,-31.11],[-207.47,-31.32],[-207.55,-29.03],[-208.26,-28.78],[-208.58,-26.43],[-209.66,-25.81],[-210.15,-25.9],[-210.11,-26.58],[-209.42,-27.27],[-209.16,-28.71],[-208.6,-29.51],[-209.93,-29.38],[-209.83,-28.68],[-210.9,-28.38],[-211.34,-29.54],[-211.93,-29.17],[-211.98,-28.6],[-213.57,-27.53],[-216.07,-27.04],[-217.05,-26.68],[-218.79,-25.56],[-219.81,-26.54],[-219.78,-27.15],[-218.78,-29.4],[-218.3,-30.08],[-220.29,-29.36],[-219.85,-30.1],[-219.33,-30.05],[-219.31,-32.28],[-218.59,-32.52],[-218.54,-33.23],[-219.07,-33.16],[-219.32,-33.65],[-219.09,-34.45],[-218.48,-34.44],[-219.12,-35.16],[-219.18,-39.69],[-218.94,-40.19],[-219.07,-41.16],[-218.83,-42.46],[-217.67,-44.25],[-216.78,-44.17]]],[[[-293.09,-104.78],[-292.36,-104.95],[-291.62,-105.35],[-290.76,-105.41],[-290.36,-104.93],[-290.16,-106.66],[-290.26,-107.04],[-291.13,-107.12],[-292.23,-108.06],[-291.37,-108.93],[-290.9,-108.91],[-289.82,-108.46],[-290.64,-109.22],[-290.33,-109.47],[-291.44,-109.53],[-291.94,-110.17],[-291.95,-110.77],[-291.44,-111.23],[-289.87,-110.85],[-289.91,-110.97],[-291.64,-111.5],[-291.76,-111.68],[-291.15,-112.45],[-290.28,-112.89],[-289.32,-112.85],[-289.54,-113.11],[-289.29,-113.34],[-287.73,-113.97],[-286.67,-114.08],[-285.84,-113.87],[-285.35,-112.93],[-284.45,-112.43],[-284.36,-111.83],[-283.82,-111.31],[-285.1,-109.76],[-284.44,-110.31],[-284.19,-110.23],[-284.62,-109.48],[-284.2,-109.19],[-284.56,-108.96],[-284.38,-108.53],[-283.75,-109.39],[-283.36,-109.65],[-283.32,-110.24],[-282.94,-110.43],[-282.7,-110.12],[-282.23,-110.37],[-281.68,-110.06],[-281.59,-109.32],[-280.86,-108.89],[-281.39,-109.54],[-281.25,-110.38],[-280.33,-110.28],[-279.69,-110.05],[-279.42,-110.22],[-280.63,-110.49],[-280.99,-110.92],[-280.84,-111.24],[-279.72,-111.85],[-278.69,-111.96],[-277.55,-111.67],[-276.82,-111.79],[-276.15,-111.61],[-275.64,-110.87],[-276.3,-109.74],[-275.34,-110.51],[-274.33,-110.49],[-274.29,-109.85],[-275.1,-109.31],[-274.78,-109.2],[-274.83,-108.29],[-275.03,-107.66],[-274.67,-108.09],[-274.57,-108.94],[-274.32,-109.28],[-273.48,-109.77],[-273.29,-109.64],[-273.84,-108.47],[-273.21,-109.21],[-272.19,-108.38],[-272.5,-109.18],[-272.02,-109.75],[-271.48,-109.62],[-270.76,-109.73],[-269.98,-109.64],[-269.22,-109.2],[-269.13,-108.88],[-269.46,-108.35],[-270.02,-108.23],[-271.04,-107.07],[-270.54,-107.18],[-270.19,-107.88],[-269.8,-108.07],[-268.89,-108.04],[-268.38,-108.59],[-268.07,-108.32],[-268.09,-107.57],[-268.41,-107.09],[-269.21,-106.54],[-269.6,-105.99],[-269.26,-106.02],[-269.03,-106.51],[-268.68,-106.43],[-268.65,-105.13],[-268.28,-106.8],[-267.75,-107.47],[-266.88,-108.04],[-266.44,-107.94],[-265.6,-108.07],[-264.43,-107.82],[-264.12,-107.45],[-264.73,-106.71],[-265.41,-106.41],[-266.45,-105.43],[-266.18,-105.35],[-265.25,-106.13],[-264.49,-106.36],[-264.71,-105.53],[-264.26,-105.5],[-263.6,-106.99],[-263.16,-106.99],[-262.17,-106.38],[-261.76,-105.87],[-261.68,-105.42],[-262.98,-105.22],[-263.43,-104.65],[-263.89,-104.54],[-264.71,-103.86],[-263.59,-104.37],[-262.78,-104.21],[-261.67,-104.49],[-260.43,-104.15],[-260.49,-103.65],[-261.59,-103.4],[-262.39,-103.49],[-263.44,-103.07],[-263.93,-102.49],[-263.09,-103.04],[-261.9,-102.85],[-261.89,-101.93],[-262.65,-101.95],[-263.27,-101.67],[-264.27,-101.6],[-263.46,-101.44],[-262.57,-101.56],[-261.93,-101.06],[-259.69,-101.27],[-260.1,-100.72],[-259.66,-100.42],[-259.63,-99.86],[-259.33,-100.49],[-258.72,-100.92],[-258.58,-99.28],[-258.08,-100.32],[-258.02,-99.91],[-257.26,-100.17],[-257.11,-99.45],[-256.89,-100.16],[-256.47,-100.68],[-256.19,-100.56],[-256.29,-99.77],[-255.71,-100.14],[-254.7,-99.62],[-254.13,-99.57],[-254.44,-99.21],[-254.16,-98.73],[-255.31,-98.4],[-254.64,-98.24],[-253.79,-98.52],[-253.51,-99.05],[-252.45,-98.83],[-252.58,-97.98],[-253.09,-97.04],[-252.01,-97.87],[-250.99,-98.02],[-250.73,-98.65],[-250.44,-98.64],[-248.91,-97.71],[-249.17,-97.26],[-249.94,-97.48],[-250.27,-97.23],[-249.32,-97],[-249.03,-96.59],[-249.45,-96.21],[-250.71,-96.17],[-250.36,-95.93],[-250.48,-95.54],[-249.34,-95.16],[-250.35,-94.83],[-249.77,-94.22],[-250.02,-93.38],[-250.9,-93.17],[-251.62,-93.71],[-251.39,-93.21],[-251.75,-92.97],[-251.15,-92.93],[-250.7,-91.09],[-250.84,-90.29],[-251.54,-90.8],[-251.94,-90.5],[-252.39,-90.79],[-252.51,-91.66],[-252.69,-90.48],[-254.02,-91.46],[-254.86,-92.63],[-254.17,-93.58],[-253.8,-94.87],[-254.12,-94.65],[-254.49,-93.73],[-254.93,-93.33],[-255.8,-93.03],[-256.13,-93.45],[-257.2,-93.74],[-257.99,-94.59],[-258.86,-94.22],[-258.56,-93.96],[-258.64,-93.44],[-259.77,-93.86],[-259.28,-93.14],[-258.16,-92.53],[-258.68,-91.96],[-259.2,-91.99],[-260.55,-92.74],[-261,-92.43],[-259.98,-92.22],[-259.92,-91.7],[-259.09,-91.28],[-258.96,-90.49],[-258.45,-90.94],[-257.47,-90.4],[-257.75,-90],[-256.61,-89.2],[-256.08,-88.31],[-256.22,-88.91],[-255.33,-88.68],[-255.17,-88.2],[-254.86,-88.93],[-253.43,-88.34],[-253.73,-87.83],[-252.87,-87.72],[-252.97,-87.16],[-253.61,-86.93],[-253.13,-86.83],[-252.59,-86.16],[-251.72,-86.41],[-251.81,-85.94],[-251.39,-85.99],[-250.89,-85.37],[-251.13,-85.18],[-250.58,-83.66],[-250.83,-83.51],[-251.56,-84.52],[-252.35,-85.17],[-251.54,-83.66],[-251.58,-83.36],[-250.6,-82.36],[-250.59,-82.12],[-251.39,-82.07],[-250.93,-81.26],[-251.11,-80.99],[-252.45,-81.77],[-252.59,-81.63],[-253.51,-82.18],[-253.78,-81.78],[-254.46,-82.55],[-254.23,-81.87],[-255.46,-82.45],[-257.18,-83.72],[-256.56,-82.63],[-258.25,-83.41],[-258.99,-83.14],[-257.08,-81.48],[-256.15,-81.41],[-256.18,-81.06],[-255.62,-80.96],[-254.48,-80.26],[-253.76,-80.05],[-252.77,-79.1],[-252.11,-78.9],[-252.29,-78.42],[-251.94,-77.73],[-252.26,-77.46],[-254.77,-77.94],[-256.6,-77.8],[-258.08,-78.12],[-259.26,-79.22],[-259.77,-79.28],[-260.56,-78.99],[-262.69,-79.62],[-263.48,-80.03],[-264.34,-80.81],[-263.45,-81.33],[-264.11,-81.96],[-265.02,-81.77],[-265.17,-82.46],[-265.61,-82.1],[-266,-82.68],[-267.78,-84.02],[-267.59,-84.68],[-268.74,-84.44],[-268.98,-83.87],[-269.16,-84.47],[-269.89,-84.58],[-270.21,-85.12],[-270.69,-84.9],[-270.04,-84.11],[-270.74,-83.59],[-271.55,-83.77],[-271.95,-83.64],[-271.97,-83.12],[-272.59,-82.96],[-273.6,-82.26],[-274.65,-82.24],[-275.62,-82.43],[-276.46,-83.28],[-276.5,-84.52],[-276.18,-85.08],[-275.32,-85.68],[-275.58,-86.15],[-275.42,-86.65],[-273.86,-86.58],[-272.62,-86.25],[-271.95,-85.7],[-272,-85.2],[-271.69,-84.92],[-271.63,-85.57],[-272.53,-86.38],[-272.46,-86.62],[-271.48,-86.67],[-271.32,-87],[-270.18,-87.34],[-269.97,-87.71],[-268.76,-87.95],[-269.31,-88.93],[-269.89,-89.23],[-270.77,-90.07],[-269.16,-92.41],[-268.77,-92.69],[-268.58,-93.87],[-267.94,-94.39],[-267.78,-94.88],[-268.68,-96.19],[-269.83,-97.62],[-270.37,-98.09],[-270.41,-98.45],[-270.92,-98.09],[-271.4,-98.48],[-271.48,-99.4],[-271.98,-99.36],[-271.64,-98.98],[-272.39,-98.84],[-273.47,-100.09],[-273.9,-99.75],[-274.34,-99.86],[-274.56,-99.56],[-275.72,-98.66],[-276.03,-98.63],[-276.16,-99.73],[-275.19,-99.96],[-274.8,-100.49],[-275.09,-101.01],[-276.17,-101.26],[-276.47,-102.07],[-276.78,-101.62],[-277.45,-101.8],[-277.08,-102.18],[-277.37,-102.46],[-278.3,-102.34],[-278.79,-103.64],[-279.61,-103.48],[-280.21,-103.83],[-281.03,-104.57],[-281.42,-104.1],[-281.37,-103.73],[-280.67,-103.55],[-280.31,-102.76],[-281.08,-102.12],[-281.58,-102.05],[-282.51,-102.28],[-284.06,-102.43],[-284.94,-102.34],[-284.17,-102.04],[-283.68,-101.63],[-283.63,-101.22],[-284.75,-101.83],[-285.64,-101.39],[-286.22,-101.41],[-287.33,-101.8],[-288.46,-101.54],[-289.55,-101.59],[-290.19,-101.8],[-291.04,-101.85],[-291.59,-101.55],[-292.49,-101.87],[-293.03,-102.72],[-293.91,-102.67],[-293.72,-102.42],[-294.42,-102.39],[-295.05,-102.11],[-295.89,-102.73],[-296.61,-102.97],[-297.21,-103.76],[-297.64,-104.76],[-296.14,-104.71],[-295.07,-104.46],[-294.02,-104.65],[-295.15,-105.34],[-297.07,-105.53],[-298.28,-106.18],[-298.6,-107.67],[-298.06,-108.36],[-298.3,-108.52],[-298.38,-109.17],[-297.64,-110.44],[-297.52,-111.29],[-296.71,-112.36],[-295.27,-113.4],[-293.87,-113.81],[-292.66,-113.93],[-291.4,-113.89],[-291.17,-113.56],[-292.18,-112.77],[-292.75,-112.1],[-293.5,-110.83],[-293.54,-110.49],[-292.95,-109.56],[-292.92,-108.47],[-292.68,-107.75],[-292.37,-107.35],[-290.7,-106.09],[-291.27,-105.62],[-292.1,-105.35]]],[[[-227.35,-29.51],[-228.33,-29.12],[-230.48,-29.09],[-231.95,-29.41],[-233.02,-30.24],[-234.55,-30.53],[-233.97,-31.22],[-231.82,-31.32],[-230.66,-31.19],[-227.65,-30.27]]],[[[-228.85,-17.22],[-228.65,-17.71],[-227.08,-17.56],[-224.76,-18.6],[-224.32,-18.45],[-225.29,-17.14],[-225,-16.22],[-225.91,-16.04],[-226.7,-17],[-227.11,-16.35],[-228.12,-16.38],[-228.63,-16.97],[-229.55,-16.81],[-229.71,-17.38],[-230.51,-17.49],[-230.59,-18.04],[-230.05,-19.52],[-229.93,-18.27]]],[[[-282.73,-76],[-282.82,-74.79],[-283.58,-73.73],[-284.37,-72.89],[-285.07,-72.93],[-285.66,-72.57],[-286.16,-73.78],[-285.3,-75.54],[-284.52,-75.5],[-284.05,-75.82]]],[[[-274.3,-97.56],[-273.38,-97.4],[-272.89,-94.93],[-273.24,-94.23],[-273.83,-93.82],[-275.36,-93.39],[-275.91,-93.41],[-276.66,-94.84],[-276.62,-95.45],[-276.02,-96.94],[-275.45,-97.35]]],[[[-283.07,-114.27],[-281.22,-114.56],[-279.55,-114.3],[-279.18,-113.9],[-278.79,-113.82],[-278.43,-113.4],[-277.97,-113.23],[-277.56,-112.66],[-278,-112.39],[-280.2,-112.29],[-280.91,-112.14],[-282.1,-111.62],[-282.65,-111.49],[-283.35,-111.75],[-283.86,-112.83],[-284.53,-112.89],[-284.88,-113.19],[-285.01,-114.3],[-284.41,-114.44]]],[[[-321.81,-112.17],[-322.21,-112.45],[-322.86,-113.2],[-322.97,-113.56],[-323.99,-114.27],[-323.43,-114.85],[-321.77,-114.82],[-321.19,-114.67],[-320.55,-114.18],[-320.57,-113.37],[-320.95,-112.84]]]],usa:[[[[-435.66,-119.98],[-435.27,-119.2],[-435.94,-118.47],[-436.21,-117.85],[-437.13,-118.39],[-437.35,-118.19],[-437.84,-119.19],[-438.15,-120.33],[-438.01,-121.33],[-437.13,-120.49],[-436.14,-120.45]]],[[[-421.82,-94.3],[-421.02,-93.71],[-421.43,-93.1],[-421.26,-92.62],[-421.9,-92.46],[-422.63,-93.27],[-422.63,-92.43],[-423.94,-92.8],[-424.85,-92.72],[-425.68,-92.22],[-426.32,-92.51],[-425.41,-92.7],[-425.8,-93.79],[-426.41,-93.05],[-426.5,-93.78],[-426.1,-95.03],[-425.24,-95.54],[-424.21,-95.11],[-424.52,-93.93],[-423.88,-94.88],[-423.56,-94.79],[-423.53,-95.57],[-423.02,-95.38],[-423.11,-94.79],[-422.43,-94.61],[-421.9,-95.12],[-421.56,-94.48]]],[[[-383.09,-62.87],[-383.6,-62.32],[-384.08,-60.61],[-384.89,-59.72],[-386.06,-59.05],[-386.56,-59.44],[-386.38,-60.96],[-385.54,-61.24],[-385.66,-61.55],[-385.15,-63.06],[-385.17,-64.26],[-384.8,-64.51],[-386.66,-64.37],[-387.65,-63.25],[-387.81,-64.17],[-386.3,-65.5],[-386.53,-66.79],[-386.54,-68.37],[-386.87,-68.77],[-386.9,-69.81],[-387.75,-70.78],[-387.41,-71.37],[-387.01,-72.81],[-386.39,-71.94],[-386.8,-73.08],[-386.62,-73.67],[-387.09,-73.58],[-387.26,-74.64],[-386.91,-75.46],[-387.31,-75.4],[-387.91,-76.37],[-387.96,-78.49],[-387.35,-80.8],[-388,-80.14],[-388.77,-76.44],[-389.34,-76.49],[-389.56,-77.31],[-390.16,-77.53],[-389.8,-78.18],[-389.76,-79.13],[-389.48,-80.17],[-390.13,-79.22],[-390.44,-80.17],[-391.04,-80.91],[-391.12,-80.25],[-390.43,-78.62],[-390.51,-77.66],[-391.38,-77.84],[-391.76,-77.65],[-392.91,-79.79],[-393.12,-81.56],[-393.43,-82.4],[-394.67,-84.39],[-395.15,-85.45],[-394.35,-85.71],[-394.11,-86.43],[-393.67,-86.17],[-394.11,-85.18],[-393.47,-85.9],[-393.73,-86.85],[-394.69,-86.51],[-395.54,-86.5],[-396.61,-87.21],[-397.29,-88.32],[-396.8,-88.87],[-397.62,-88.81],[-398.92,-90.12],[-399.58,-90.57],[-401.25,-91.17],[-401.83,-91.54],[-401.78,-92.34],[-402.24,-92.78],[-402.44,-93.43],[-401.72,-94.17],[-402.72,-93.98],[-403.15,-94.13],[-403.83,-94.99],[-403.07,-95.33],[-403.85,-95.87],[-403.75,-96.16],[-404.36,-96.39],[-403.94,-96.65],[-404.15,-97.2],[-403.56,-97.91],[-404.55,-97.84],[-405.36,-98.09],[-405.48,-98.54],[-406.25,-98.54],[-406.26,-98.93],[-405.28,-99.48],[-406.46,-99.36],[-407.08,-98.92],[-407.54,-98.99],[-407.3,-98.33],[-407.96,-97.95],[-407.23,-97.64],[-407.27,-97.27],[-407.84,-97.21],[-408.38,-96.47],[-409.17,-96.14],[-409.94,-96.48],[-410.51,-97.63],[-411.62,-96.75],[-411.47,-97.37],[-412.04,-96.88],[-413.1,-96.77],[-413.74,-97.21],[-415.07,-96.58],[-415.36,-97.05],[-416.56,-97.35],[-416.7,-97.94],[-416.22,-98.21],[-414.82,-98.09],[-414.02,-98.44],[-414.87,-98.51],[-415.37,-99.07],[-415.33,-99.44],[-414.64,-99.98],[-413.66,-100.34],[-412.82,-101.03],[-412.29,-101.92],[-410.1,-101.84],[-409.78,-101.17],[-408.96,-100.69],[-408.22,-99.82],[-408.8,-100.79],[-409.14,-101.89],[-407.84,-102.18],[-407.73,-102.44],[-408.69,-102.17],[-409.61,-102.66],[-409.74,-102.95],[-411.1,-102.86],[-412.06,-103.03],[-412.84,-102.49],[-414.22,-102.36],[-414.49,-101.97],[-415.53,-101.89],[-416.02,-102.5],[-415.86,-101.36],[-416.47,-100.98],[-417.39,-101.28],[-417.4,-100.71],[-418.1,-100.92],[-417.97,-101.2],[-419.27,-100.83],[-419.99,-100.81],[-420.65,-100.25],[-419.89,-98.67],[-420,-98.23],[-420.97,-97.93],[-422.04,-97.91],[-423.25,-97.11],[-424.07,-97.21],[-424.88,-97.63],[-425.91,-97.35],[-426.57,-97.48],[-427.3,-97.19],[-427.72,-97.41],[-429.08,-97.36],[-429.18,-96.96],[-430.16,-96.53],[-430.42,-96.73],[-431.64,-96.68],[-431.96,-96.93],[-432.81,-96.65],[-433.19,-97.07],[-433.59,-96.79],[-434.65,-97.16],[-435.13,-97.01],[-435.07,-96.21],[-435.81,-96.1],[-435.62,-96.61],[-436.49,-96.26],[-438.19,-96.75],[-438.92,-96.37],[-438.41,-97.03],[-439.19,-97.36],[-440.57,-97.31],[-441.3,-97.82],[-441.93,-97.78],[-442.58,-98.33],[-441.9,-99.01],[-442.54,-99.04],[-443.03,-98.69],[-444.29,-98.41],[-444.96,-98.53],[-444.77,-99.43],[-445.47,-98.92],[-446.11,-99.03],[-446.21,-99.76],[-446.65,-99.33],[-447.11,-99.52],[-446.31,-100.18],[-445.5,-99.84],[-442.79,-100.33],[-441.51,-100.22],[-440.41,-99.87],[-439.96,-99.32],[-440.43,-99.15],[-439.38,-97.91],[-439.34,-98.84],[-438.1,-99.46],[-436.58,-99.49],[-435.41,-99.18],[-434.29,-99.28],[-434.02,-98.76],[-433.45,-99.42],[-432.2,-99.76],[-430.59,-99.76],[-430.24,-99.25],[-430.25,-99.96],[-428.73,-101.38],[-428,-101.08],[-428.33,-101.66],[-427.95,-102.23],[-426.25,-102.71],[-424.95,-103.55],[-426.15,-103.17],[-428.17,-103.59],[-428.62,-103.97],[-428.38,-104.89],[-427.87,-105.25],[-427.38,-104.72],[-427.63,-105.52],[-428.67,-105.42],[-429.3,-104.96],[-429.92,-104],[-430.31,-104.48],[-430.08,-105.63],[-430.06,-106.65],[-430.69,-106.7],[-430.76,-108.01],[-431.95,-108.09],[-432.76,-108.42],[-433.35,-108.22],[-434.11,-108.6],[-434.62,-109.24],[-433.56,-109.1],[-433.05,-109.87],[-432.68,-111],[-431.55,-111.65],[-430.56,-113.98],[-430.54,-114.53],[-429.03,-115.35],[-430.97,-114.85],[-431.09,-114.18],[-431.57,-113.87],[-432.93,-114.33],[-434.06,-115.17],[-433.86,-116.03],[-433.77,-117.68],[-434.04,-118.55],[-433.75,-118.76],[-434.1,-119.33],[-432.33,-119.58],[-432.02,-118.35],[-432.55,-118.11],[-431.52,-118.1],[-431.62,-117.23],[-430.71,-117.29],[-431.15,-118.24],[-430.55,-117.94],[-430.61,-118.36],[-431.25,-118.39],[-431.87,-119.01],[-432.65,-120.3],[-431.89,-120.24],[-432.27,-121.3],[-432.83,-121.24],[-432.44,-121.97],[-432.46,-122.56],[-432.06,-122.66],[-432.43,-123.11],[-432.13,-123.62],[-431.5,-123.26],[-431.38,-123.9],[-430.75,-123.48],[-430.24,-124.26],[-428.5,-124.62],[-427.91,-124.09],[-427.13,-125.08],[-426.3,-125.48],[-425.8,-125.18],[-425.8,-125.58],[-424.87,-125.42],[-424.55,-124.74],[-424.43,-123.83],[-423.92,-123.55],[-422.82,-123.52],[-421.65,-123.84],[-421.42,-123.23],[-420.32,-122.47],[-419.11,-122.6],[-418.81,-122.8],[-417.99,-124.3],[-417.94,-125],[-418.22,-125.45],[-417.87,-125.61],[-417.08,-125.18],[-416.47,-125.74],[-416.55,-126.47],[-417.26,-126.44],[-417.6,-126.86],[-418.51,-126.98],[-420.16,-126.9],[-419.88,-127.39],[-420.48,-127.47],[-420.81,-128.64],[-421.61,-129.37],[-422.72,-129.78],[-424.02,-131.72],[-424.07,-132.55],[-423.45,-133],[-423.49,-134.28],[-422.99,-133.76],[-422.15,-133.74],[-423.37,-135.59],[-423.71,-136.73],[-423.59,-137.09],[-422.68,-136.71],[-422.2,-136.75],[-421.74,-136.38],[-420.86,-136.43],[-419.88,-136.07],[-419.41,-135.31],[-419.07,-135.25],[-419.22,-135.81],[-418.29,-135.76],[-417.74,-135.36],[-416.59,-135.03],[-415.58,-134.22],[-417,-133.51],[-416.9,-132.74],[-415.82,-131.8],[-415.55,-131.31],[-414.53,-130.4],[-413.49,-130.6],[-413.17,-129.85],[-412.92,-130.36],[-413.3,-131.06],[-413.75,-131.29],[-413.53,-131.7],[-413.42,-132.6],[-413.67,-133.05],[-413.45,-133.64],[-413,-133.5],[-412.97,-132.65],[-413.39,-131.9],[-413.22,-131.25],[-412.48,-130.66],[-412.2,-129.91],[-411.54,-129.56],[-411.2,-130.02],[-411.76,-130.99],[-412.74,-131.28],[-412.97,-132.23],[-412.74,-132.54],[-411.98,-132.72],[-412.24,-133.31],[-413.62,-134.47],[-414.11,-135.3],[-414.11,-135.77],[-413.58,-137.34],[-414.03,-139.97],[-414.44,-140.94],[-414.46,-141.58],[-414.91,-142.44],[-414.26,-142.12],[-413.09,-142.83],[-412.9,-143.08],[-412.12,-142.22],[-410.51,-141],[-409.74,-140.76],[-408.04,-140.86],[-406.92,-141.57],[-404.3,-141.85],[-404.33,-141.54],[-404.85,-141.63],[-403.3,-140.83],[-401.6,-140.63],[-401.46,-140.4],[-402.15,-139.94],[-401.99,-139.56],[-401.28,-140.08],[-401.46,-140.7],[-399.99,-140.52],[-400.2,-140.12],[-399.78,-140],[-398.47,-139.09],[-396.95,-138.91],[-395.97,-139.08],[-395.41,-139],[-395.65,-138.7],[-394.91,-137.38],[-395.44,-137.27],[-396.01,-137.43],[-395.87,-136.92],[-395.38,-136.78],[-394.44,-136.92],[-394.05,-136.14],[-394.39,-136],[-393.83,-135.18],[-393.33,-135.12],[-392.35,-134.6],[-391.51,-133.76],[-391.32,-133.32],[-391.94,-133.12],[-391.75,-132.57],[-391.22,-132.2],[-391.66,-132.07],[-390.8,-131.3],[-389.88,-131.03],[-389.67,-130.6],[-388.84,-130.3],[-388.07,-129.72],[-387.46,-128.95],[-387.37,-128.48],[-386.99,-128.39],[-386.53,-127.5],[-385.75,-126.8],[-385.28,-126.58],[-384.09,-125.68],[-383.51,-124.7],[-382.76,-124.13],[-382.38,-124.12],[-380.58,-123.34],[-380.01,-122.67],[-379.73,-121.84],[-379.06,-121.06],[-378.85,-120.47],[-378.28,-120.13],[-395.79,-89.31],[-395.12,-88.55],[-394.83,-88.76],[-394.22,-87.88],[-393.41,-88.11],[-392.33,-87.59],[-393.02,-86.77],[-392.51,-85.65],[-392.62,-85.15],[-391.78,-82.17],[-392.11,-80.86],[-390.51,-81.16],[-390.07,-80.95],[-389.3,-81.96],[-388.92,-81.86],[-388.77,-82.35],[-387.96,-82.21],[-386.89,-82.27],[-386.49,-81.11],[-386.82,-79.95],[-386.24,-78.76],[-386.31,-77.94],[-385.75,-76.8],[-385.47,-75.34],[-385.64,-75.09],[-385.47,-72.92],[-385.3,-69.77],[-385.72,-69.42],[-385.21,-68.95],[-385.64,-68.37],[-385.28,-67.92],[-385.54,-67.11],[-385.03,-66.93],[-384.37,-65.76],[-383.79,-65.22],[-383.5,-64.1],[-382.88,-63.78]]],[[[-447.04,-100.05],[-447.55,-99.12],[-448.23,-99.13],[-449.05,-99.88],[-450.53,-100.03],[-450.86,-100.44],[-450.41,-101.11],[-449.04,-101.38],[-448.57,-101.04],[-447.51,-100.83]]],[[[-390.34,-72.83],[-390.75,-70.32],[-391.76,-68.34],[-391.96,-68.89],[-391.87,-69.75],[-391.38,-70.21],[-392,-71.2],[-391.37,-71.84],[-391.56,-72.93],[-392.08,-72.4],[-392.59,-72.36],[-391.97,-73.47],[-390.73,-73.86]]],[[[-388.33,-75.57],[-387.53,-75.1],[-387.52,-73.48],[-387.77,-73.06],[-387.72,-74.76],[-388.04,-74.16],[-387.94,-72.74],[-388.36,-71.82],[-390.02,-71.26],[-389.94,-71.92],[-389.18,-72.87],[-389.23,-73.61],[-388.67,-75.35],[-388.51,-76.42]]],[[[-390.16,-76.84],[-390.07,-76.35],[-390.4,-75.8],[-389.66,-76.04],[-389.14,-75.45],[-389.5,-74.56],[-390.18,-74.51],[-389.68,-74.22],[-390.03,-73.28],[-390.78,-74.48],[-391.01,-74.54],[-391.59,-73.77],[-391.96,-74.07],[-391.86,-75.07],[-392.24,-76.64],[-391.31,-77.3]]],[[[-389.41,-67.74],[-388.73,-67.34],[-388.92,-66.37],[-388.41,-65.7],[-388.23,-64.92],[-388.13,-63.21],[-388.61,-63.95],[-388.19,-62],[-388.89,-60.45],[-389.37,-60.24],[-389.49,-61.27],[-389.8,-61.54],[-389.63,-62.31],[-390.11,-62.13],[-390.21,-63.61],[-389.86,-63.61],[-389.67,-64.42],[-390.17,-64.73],[-390.62,-65.76],[-390.06,-65.56],[-389.51,-65.86],[-389.56,-66.42],[-390.35,-66.36],[-389.68,-66.98]]],[[[-255.45,-4.25],[-247.04,-5.97],[-246.8,-7.26],[-245.99,-7.65],[-245.65,-7.39],[-245.27,-8.22],[-245.43,-8.72],[-244.71,-10.45],[-244.93,-11.92],[-244.65,-12.82],[-244.77,-13.98],[-243.59,-17.59],[-243.07,-17.56],[-242.91,-16.92],[-242.28,-16.76],[-240.95,-17.74],[-239.6,-16.92],[-238.03,-11.19],[-237.03,-11.02],[-236.77,-9.63],[-236.23,-9.24],[-235.75,-9.43],[-235.39,-8.26],[-235.01,-8.11],[-235.38,-7.33],[-235.85,-7.3],[-236.46,-6.54],[-236.95,-6.47],[-237.33,-5.53],[-237.6,-5.93],[-238.49,-5.78],[-238.44,-4.68],[-239.27,-4.84],[-239.38,-5.83],[-239.75,-5.13],[-239.69,-3.65],[-240.94,-2.39],[-241.14,-2.85],[-241.34,-1.82],[-241.83,-2.07],[-242.31,-1.56],[-242.24,-.96],[-242.82,.4],[-243.13,1.7],[-243.16,2.79],[-242.37,3.5],[-242.91,3.94],[-243.28,4.99],[-242.34,5.23],[-241.32,6.88],[-240.64,7.05],[-239.92,6.45],[-239.62,7.04],[-240.84,7.55],[-241.45,8.09],[-241.75,7.37],[-242.82,8.6],[-243.73,7.46],[-243.71,9.29],[-245.7,10.1],[-247.54,10.51],[-249.17,11.99],[-250.65,14.09],[-250.57,14.74],[-249.87,14.62],[-249.66,15.12],[-249.8,17.78],[-250.26,19.35],[-250.68,19.84],[-251.02,21.18],[-251.44,21.48],[-251.43,20.62],[-252.16,20.48],[-253.5,19.49],[-253.43,18.17],[-253.8,18.89],[-253.02,20.32],[-252.83,21.11],[-252.02,22.15],[-251.34,23.41],[-251.94,25.43],[-252.34,27.38],[-252.83,28.36],[-253,29.59],[-253.28,29.14],[-253.2,27.58],[-252.77,26.06],[-253.35,26.08],[-253.74,24.47],[-254.17,24.88],[-254.69,24.61],[-255.02,23.63],[-254.25,23.49],[-255.18,22.91],[-254.91,22.51],[-255.35,21.11],[-254.53,19.58],[-255.12,19.46],[-255.12,20.02],[-255.91,21.06],[-255.94,22.28],[-255.67,24.03],[-255.24,24.67],[-256.03,24.43],[-255.21,25.1],[-255.28,25.53],[-256.65,25.24],[-257.08,24.64],[-257.96,24.99],[-257.15,25.04],[-256.63,25.64],[-255.5,25.91],[-254.52,26.61],[-254.6,27.58],[-254.14,28.88],[-255.15,29.2],[-254.18,29.79],[-254.29,30.5],[-255.36,29.69],[-255.02,30.38],[-254.21,30.92],[-253.02,30.62],[-251.8,33.38],[-252.69,31.67],[-252.69,32.47],[-252.14,33.67],[-253.02,33.37],[-252.93,33.94],[-253.64,34.11],[-254.09,34.69],[-254.72,34.28],[-254.56,35.02],[-252.57,34.63],[-252.41,35.82],[-252.24,34.9],[-251.6,34.78],[-251.43,35.84],[-252.45,37.28],[-253.44,37.26],[-253.65,36.81],[-254.24,37.25],[-254.98,37.25],[-253.43,37.81],[-254.06,39.13],[-255.08,38.58],[-254.42,39.26],[-253.06,38.96],[-252.73,39.14],[-253.73,40.29],[-254.97,40.48],[-256.63,42.57],[-256.97,44.1],[-258.46,44.42],[-259.73,45.43],[-260.48,46.9],[-260.64,47.87],[-262.88,50.58],[-264.23,51.59],[-265.45,53.77],[-266.04,54.12],[-266.31,56.77],[-266.78,57.1],[-266.89,58.49],[-265.49,62.92],[-263.94,65.89],[-262.39,68.08],[-262.53,69.4],[-262.69,67.96],[-263.59,67.08],[-263.1,68.61],[-260.71,73.26],[-260.29,73.73],[-259.74,75.82],[-259.8,78.72],[-260.24,81.05],[-261.47,81.93],[-262.79,82.16],[-262.83,81.41],[-264.02,79.41],[-265.32,78.92],[-266.05,77.11],[-266.71,76.69],[-266.96,75.3],[-267.73,75.47],[-268.33,74.74],[-269.2,72.87],[-268.51,71.5],[-269.18,71.05],[-269.36,72.08],[-270.04,71.61],[-269.68,68.88],[-269.81,67.2],[-270.28,66.56],[-272.2,65.05],[-273.74,63.19],[-274.97,62.54],[-275.85,62.78],[-276.04,63.46],[-277.4,64.13],[-279.12,64.65],[-279.29,63.84],[-280.72,62.71],[-283.12,61.87],[-285.61,62.27],[-284.9,61.84],[-284.97,61.26],[-285.54,61.42],[-285.87,62.28],[-287.56,62.56],[-288.38,60.89],[-288.73,62.29],[-290.59,62.41],[-291.31,62.18],[-292.7,62.52],[-293.57,63.3],[-295.73,62.45],[-296.34,63.46],[-295.53,63.92],[-294.07,63.28],[-294.32,63.98],[-293.55,64.35],[-292.93,63.79],[-292.75,64.73],[-293.97,65.61],[-293.24,66.43],[-291.53,67.29],[-291.98,68.09],[-292.66,67.88],[-294.47,66.3],[-295.07,66.43],[-295.21,67.48],[-295.58,67.81],[-296.17,67.02],[-296.86,67.13],[-297.42,67.73],[-299.26,67.08],[-298.79,66.95],[-299.4,66.14],[-300.03,65.96],[-300.56,65.17],[-301.31,64.79],[-302.55,65.97],[-303.93,65.78],[-305.63,65.01],[-307.39,65.02],[-308.22,64.81],[-308.05,65.34],[-308.76,65.41],[-310.99,66.42],[-310.22,65.89],[-311.07,65.87],[-310.91,65.02],[-311.87,65.19],[-311.46,66.6],[-312.34,67.42],[-312.83,68.26],[-314.86,69.55],[-317.54,69.14],[-316.84,70.22],[-318.21,71.15],[-319.43,71.4],[-319.02,71.64],[-319.54,72.51],[-320.45,72.63],[-320,73.36],[-320.37,74.39],[-320.89,74.8],[-321.71,74.15],[-321.49,74.87],[-320.77,75.13],[-321.09,76.23],[-320.79,78.26],[-319.88,80.49],[-320.65,80.82],[-322.18,80.02],[-323.84,79.63],[-326.67,78.03],[-327,76.69],[-327.65,75.49],[-327.71,73.35],[-328.5,72.52],[-329.24,71.13],[-330.15,69.88],[-330.21,69.14],[-331.11,66.67],[-333.06,64.1],[-333.89,63.28],[-334.51,63.33],[-336.2,62.77],[-337.86,63.55],[-338.6,65.27],[-339.95,66.03],[-342.63,64.06],[-343.79,62.68],[-344.2,61.3],[-344.12,60.69],[-344.82,58.42],[-346.39,56.77],[-347.8,54.79],[-348.18,54.51],[-348.97,53.02],[-354.66,52.05],[-355,53.92],[-364.18,52.22],[-375.22,44.6],[-374.66,43.84],[-382.41,42.64],[-382.63,42.01],[-382.38,40.86],[-382.62,39.23],[-384.02,36.96],[-385.02,36.58],[-384.99,35.37],[-385.98,35.06],[-386.83,34.43],[-387.03,33.72],[-387.86,32.76],[-390.44,31.73],[-390.81,31.14],[-390.13,29.13],[-390.64,28.37],[-390.44,27.74],[-391.34,25.55],[-392.2,22.85],[-391.99,21.83],[-391.41,21.3],[-391.4,20.37],[-392.16,19.89],[-392.53,18.79],[-392.11,16.38],[-391.24,18],[-391.49,15.74],[-390.9,15.58],[-389.47,16.06],[-390.26,15.41],[-390.69,15.53],[-391.56,15.04],[-392.06,16.15],[-392.92,14.83],[-392.9,13.05],[-393.26,12.53],[-393.9,10.63],[-393.59,8.65],[-393.12,7.67],[-393.07,6.58],[-393.72,4.58],[-393.5,3.56],[-392.17,1.85],[-391.4,.23],[-391.3,-1.58],[-390.92,-2.34],[-391.1,-3.04],[-390.57,-4.95],[-390.6,-6.01],[-389.33,-7.97],[-388.31,-9.21],[-386.53,-13.53],[-385.07,-16.67],[-384.77,-17.77],[-384.16,-19.1],[-383.14,-18.93],[-383.44,-19.39],[-384.43,-19.64],[-383.89,-20.93],[-383.9,-20.15],[-383.43,-21.02],[-383.69,-22.03],[-382.89,-22.21],[-383.45,-22.74],[-383.4,-24.4],[-383.2,-25.48],[-383.43,-26.68],[-382.96,-28.68],[-381.51,-27.2],[-379.34,-26.06],[-378.66,-26.09],[-378.72,-24.95],[-379.24,-24.72],[-380.48,-23.53],[-378.37,-25],[-378.86,-24.23],[-379.33,-22.49],[-379.88,-22.87],[-380.64,-22.23],[-379.65,-21.92],[-378.67,-22.62],[-378.16,-24.49],[-377.54,-25.14],[-377.92,-26.25],[-377.58,-26.32],[-377.96,-27.33],[-377.49,-27.36],[-377.25,-28.43],[-377.51,-28.53],[-377.52,-29.56],[-309.59,-17.28],[-309.52,-18.89],[-308.79,-18.59],[-308.7,-17.29],[-308.27,-16.17],[-306.85,-15.77],[-305.98,-15.18],[-305.15,-15.57],[-304.19,-15.53],[-302.94,-14.76],[-302.72,-14.08],[-302.11,-14.34],[-300.44,-13.15],[-298.72,-13.77],[-298.47,-13.37],[-296.81,-13.45],[-296.54,-13.01],[-294.71,-13.08],[-293.06,-14.18],[-292.48,-14.37],[-287.34,-11.34],[-283.15,-8.87],[-282.81,-7.76],[-282.19,-7.04],[-281.25,-7.51],[-280.52,-5.57],[-279.58,-5.79],[-279.15,-5.3],[-279.4,-4.51],[-276.46,-2.76],[-274.56,4.73],[-275.09,6.94],[-275.28,8.89],[-276.61,10.43],[-276.67,11.83],[-276.3,12.41],[-275.28,13],[-274.57,12.93],[-271.55,10.29],[-268.75,9.28],[-265.64,6.98],[-265.37,6.48],[-265.9,5.7],[-266.39,4.2],[-265.26,3.35],[-260.09,2.56],[-259.43,.58],[-258.76,-.61],[-258.11,-1.21],[-256.61,-3.58]]],[[[-246.12,11.53],[-244.48,10.86],[-245.55,11.82],[-247.76,13.32],[-249.69,14.07],[-250.12,13.85],[-249.81,13.13],[-249.05,12.41]]]],mex:[[[[-382.41,42.64],[-374.66,43.84],[-375.22,44.6],[-364.18,52.22],[-355,53.92],[-354.66,52.05],[-348.97,53.02],[-348.18,54.51],[-347.8,54.79],[-346.39,56.77],[-344.82,58.42],[-344.12,60.69],[-344.2,61.3],[-343.79,62.68],[-342.63,64.06],[-339.95,66.03],[-338.6,65.27],[-337.86,63.55],[-336.2,62.77],[-334.51,63.33],[-333.89,63.28],[-333.06,64.1],[-331.11,66.67],[-330.21,69.14],[-330.15,69.88],[-329.24,71.13],[-328.5,72.52],[-327.71,73.35],[-327.65,75.49],[-327,76.69],[-326.67,78.03],[-323.84,79.63],[-322.18,80.02],[-320.65,80.82],[-319.88,80.49],[-320.25,82.03],[-321.4,84.33],[-322.12,86.88],[-322.74,91.3],[-322.76,92.8],[-323.25,94.07],[-323.02,96.53],[-322.69,98.28],[-322.23,99.15],[-320.98,102.4],[-318.62,105.55],[-318.08,107.7],[-316.97,108.92],[-316.38,110.14],[-313.94,110.45],[-312.47,111.24],[-311.54,112.63],[-310.15,112.58],[-307.67,111.69],[-305.09,111.57],[-304.41,111],[-301.57,110.59],[-300.9,111.58],[-299.86,111.63],[-298.86,110.95],[-299.5,109.89],[-297.67,108.82],[-296.85,108],[-296.69,106.47],[-295.99,105.73],[-295.95,103.12],[-295.48,101.27],[-293.5,100.15],[-290,99.49],[-288.48,98.8],[-287.24,98.57],[-283.93,99.1],[-283.51,98.37],[-282.32,99.12],[-282.08,100.21],[-282.35,101.31],[-283.62,102.91],[-284.47,104.6],[-284.3,105.41],[-285.22,106.51],[-284.21,106.68],[-285.03,108.03],[-284.44,107.88],[-285.3,111.31],[-285.61,112.04],[-286.44,111.05],[-286.4,109.78],[-287.01,110.28],[-287.36,111.29],[-288.23,111.43],[-289.26,113.4],[-290.54,113.42],[-290.62,114.04],[-297.73,114.17],[-297.72,116.43],[-299.36,116.43],[-297.64,117.96],[-296.59,118.58],[-296.27,119.37],[-295.41,119.83],[-295.5,121.09],[-300.63,121.15],[-302.42,124.11],[-301.97,125.08],[-302.61,127.17],[-304.91,124.82],[-309.27,121.14],[-311.06,120.18],[-311.27,120.41],[-309.61,121.27],[-311.45,120.56],[-312.2,120.48],[-313.12,119.6],[-313.62,120.14],[-312.7,120.36],[-314.07,120.52],[-315.41,121.27],[-318.43,122.27],[-319.63,122.38],[-320.79,122.02],[-322.25,121.22],[-324.49,120.87],[-325.96,119.82],[-327.44,119.33],[-328.33,118.36],[-331.92,117.34],[-333.17,116.44],[-336.28,115.04],[-339.04,112.96],[-339.88,111.79],[-343.11,110.88],[-345.85,109.49],[-347.41,107.26],[-349.15,105.97],[-351.06,104.83],[-351.56,103.73],[-352.74,101.88],[-353.2,100.14],[-351.56,99.58],[-351.71,98.85],[-352.32,98.66],[-351.17,97.42],[-350.86,95.94],[-351.61,95.3],[-352.19,93.7],[-351.98,92.33],[-352.34,91.04],[-354.21,88.4],[-354.65,87.28],[-356.15,84.68],[-358.27,82.44],[-357.5,83.03],[-357.36,82.51],[-358.84,81.74],[-359.49,80.12],[-358.84,79.98],[-361.09,77.95],[-361.13,77.47],[-362.02,77.55],[-361.33,76.61],[-362.53,76.98],[-363.08,76.32],[-362.99,75.04],[-361.99,74.08],[-362.1,73.09],[-362.67,72.23],[-363.62,72.09],[-363.97,70.43],[-365.05,69.86],[-365.6,69.08],[-365.81,67.63],[-365.35,66.82],[-366.66,66.45],[-367.26,65.99],[-368.1,64.04],[-368.71,63.54],[-369.29,61.91],[-369.85,60.95],[-369.83,59.88],[-370.27,59.45],[-370.22,58.64],[-370.89,56.57],[-370.88,55.21],[-371.36,52.97],[-370.79,51.43],[-372.5,50.32],[-372.41,49.81],[-373.26,48.91],[-374.03,49.26],[-376.14,47.03],[-375.94,48.18],[-376.74,50.13],[-376.54,51.03],[-376.58,52.98],[-376.9,54.07],[-376.8,55.03],[-374.99,57.98],[-374.38,59.58],[-374.39,60.34],[-373.53,61.08],[-373.42,62.34],[-372.75,62.86],[-372.84,65.41],[-371.74,66.94],[-371.56,68.42],[-371.02,69],[-370.89,70.73],[-370.48,69.96],[-369.86,70.82],[-369.53,73.36],[-369.68,74.76],[-368.99,76.01],[-368.82,77.66],[-368.35,79.25],[-368.71,80.02],[-368.64,81.08],[-367.8,82.26],[-367.24,81.34],[-366.52,82.19],[-365.69,83.91],[-365.68,84.5],[-364.9,85.41],[-365.23,86.46],[-367.15,87.46],[-367.66,86.87],[-367.73,85.45],[-368.17,84.26],[-369.03,83.54],[-370.18,81.76],[-371.34,80.58],[-373.21,78.03],[-373.23,77.17],[-372.59,75.42],[-372.63,73.61],[-373.06,72.24],[-373.94,71.61],[-374.95,70.24],[-375.07,68.67],[-375.62,69.21],[-376.79,69.24],[-377.4,68.05],[-379.21,66.54],[-379.32,65.6],[-380.54,63.98],[-380.58,63.52],[-379.07,64.14],[-378.07,64],[-377.72,64.95],[-377.55,63.52],[-376.69,61.95],[-376.84,61.15],[-378.89,57.28],[-379.41,56.97],[-380.74,55.21],[-380.96,54.26],[-380.62,52.86],[-381.09,52.26],[-380.9,50.61],[-381.48,49.73],[-381.34,48.75],[-382,47],[-381.56,45.86],[-382.12,45.07]]]],cam:[[[[-302.61,127.17],[-301.97,125.08],[-302.42,124.11],[-300.63,121.15],[-295.5,121.09],[-295.41,119.83],[-296.27,119.37],[-296.59,118.58],[-297.64,117.96],[-299.36,116.43],[-297.72,116.43],[-297.73,114.17],[-290.62,114.04],[-290.69,121.69],[-289.33,121.66],[-288.15,122.12],[-288.15,121.38],[-286.66,122.2],[-289.56,124.62],[-290.22,124.92],[-290.51,125.74],[-290.28,126.75],[-291.03,127.52],[-291.75,127.57],[-291.75,128.23],[-293.97,129.87],[-293.93,130.26],[-296.02,129.54],[-298.21,129.58],[-299.15,129.34],[-300.94,128.41]]],[[[-290.62,114.04],[-290.54,113.42],[-289.26,113.4],[-288.23,111.43],[-287.36,111.29],[-287.55,111.75],[-286.7,111.76],[-286.54,112.67],[-287.12,114.74],[-286.84,115.1],[-287.14,116.41],[-287.14,118.63],[-288.07,120.03],[-288.59,120.22],[-289.33,121.66],[-290.69,121.69]]],[[[-266.26,123.75],[-267.77,123.95],[-269.03,124.78],[-270.6,125.14],[-271.66,125.64],[-273.01,125.04],[-273.49,125.31],[-274.9,127.49],[-276.47,129.08],[-277.55,128.35],[-278.66,129.51],[-280.29,129.64],[-280.11,131.38],[-280.92,131.78],[-281.45,132.72],[-282.59,132.82],[-283.28,131.4],[-284.61,131.28],[-284.29,129.65],[-286.08,129.04],[-287.26,129.62],[-287.54,129.13],[-288.91,128.6],[-289.78,127.83],[-291.03,127.52],[-290.28,126.75],[-290.51,125.74],[-290.22,124.92],[-289.56,124.62],[-286.66,122.2],[-286.27,122.3],[-285.28,121.55],[-284.27,121.39],[-283.72,121.83],[-282.93,121.62],[-281.41,121.83],[-279.23,121.62],[-277.02,120.61],[-275.8,120.94],[-273.81,120.44],[-272.11,121.05],[-270.93,120.88],[-268.87,122.23],[-269.69,121.98],[-268.74,123.08],[-268.33,122.46],[-267.19,122.86]]],[[[-291.03,127.52],[-289.78,127.83],[-288.91,128.6],[-287.54,129.13],[-287.26,129.62],[-286.08,129.04],[-284.29,129.65],[-284.61,131.28],[-285.04,132.15],[-286.07,132.25],[-288.89,131.9],[-290.59,131.19],[-292.73,130.92],[-293.93,130.26],[-293.97,129.87],[-291.75,128.23],[-291.75,127.57]]],[[[-266.26,123.75],[-266.77,124.56],[-266.14,126.32],[-266.92,127.74],[-267.31,130.43],[-266.97,131.87],[-266.77,133.93],[-267.26,133.79],[-267.12,132.97],[-267.79,133.67],[-267.3,134.47],[-267.33,135.49],[-267.89,136.17],[-267.08,136.95],[-267.86,138.34],[-267.66,138.98],[-266.79,139.73],[-267.44,140.46],[-268.94,140.43],[-269.75,139.74],[-271.24,139.57],[-272.08,140.05],[-274.96,139.32],[-275.59,139.85],[-276.55,138.87],[-278.75,137.43],[-280.03,135.89],[-281.62,134.89],[-283.92,133.18],[-283.44,132.63],[-282.59,132.82],[-281.45,132.72],[-280.92,131.78],[-280.11,131.38],[-280.29,129.64],[-278.66,129.51],[-277.55,128.35],[-276.47,129.08],[-274.9,127.49],[-273.49,125.31],[-273.01,125.04],[-271.66,125.64],[-270.6,125.14],[-269.03,124.78],[-267.77,123.95]]],[[[-261.81,144.41],[-262.81,144.45],[-263.34,145.05],[-263.2,146.52],[-262.25,146.97],[-262.99,147.72],[-262.64,148.78],[-263.28,149.36],[-262.58,150.22],[-263.72,149.26],[-263.98,148.39],[-265.32,148.06],[-264.46,149.13],[-265.55,149.07],[-266.42,148.51],[-265.96,147.75],[-266.15,146.89],[-267.32,146.07],[-270.66,144.93],[-270.96,143.98],[-273.36,142.79],[-272.87,143.67],[-271.67,144.34],[-272.55,145.32],[-273.47,144.51],[-274.79,144.25],[-275.58,143.41],[-275.78,142.42],[-275.19,141.04],[-276.24,140.52],[-275.59,139.85],[-274.96,139.32],[-272.08,140.05],[-271.24,139.57],[-269.75,139.74],[-268.94,140.43],[-267.44,140.46],[-266.79,139.73],[-265.83,141.38],[-264.32,142.87],[-262.74,144.14]]],[[[-239.48,145.08],[-239.83,145.74],[-238.43,147.31],[-238.84,148.62],[-239.56,149.26],[-240.33,148.9],[-240.9,150.74],[-242.23,149.75],[-243.58,147.98],[-242.46,146.59],[-243.49,146.44],[-243.7,146.87],[-244.29,145.91],[-246.9,144.87],[-248.39,145.03],[-249.36,145.75],[-249.49,146.75],[-250.96,147.87],[-251.98,148.23],[-252.26,149.07],[-250.43,150.4],[-250.09,150.99],[-251.22,151.41],[-251.8,152.05],[-253.52,152.47],[-254.56,150.73],[-255.14,150.26],[-255.3,151.16],[-256.56,150.92],[-257.69,149.47],[-259.55,149.45],[-259.92,149.05],[-261.83,149.2],[-262.6,149.56],[-262.58,150.22],[-263.28,149.36],[-262.64,148.78],[-262.99,147.72],[-262.25,146.97],[-263.2,146.52],[-263.34,145.05],[-262.81,144.45],[-261.81,144.41],[-260.93,144.89],[-260.71,145.71],[-260.15,145.62],[-260.25,146.34],[-259.51,146.63],[-258.25,146.41],[-258.81,145.77],[-257.21,146.79],[-256.38,146.87],[-254.23,146.22],[-253.09,145.34],[-251.39,144.64],[-249.26,142.88],[-246.86,142.89],[-246.47,143.15],[-244.66,142.98],[-242.8,143.36]]],[[[-264.51,90.54],[-262.43,90.45],[-262.06,90.69],[-260.15,90.29],[-259.04,90.81],[-257.97,90.69],[-256.42,91.31],[-254.77,92.48],[-252.6,92.34],[-250.45,93.1],[-248.4,94.08],[-247.93,93.7],[-246.49,94.42],[-247.29,94.67],[-246.62,95.12],[-246.3,94.61],[-244.42,95.57],[-242.95,95.56],[-242.21,95.82],[-240.89,95.69],[-240.34,96.07],[-240.75,96.89],[-240.33,97.14],[-237.75,96.93],[-235.88,97.78],[-234.53,97.9],[-234.69,98.81],[-236.09,99.16],[-237.78,100.11],[-239.41,100.44],[-241.74,100.45],[-244.84,101.35],[-247.51,101.92],[-247.04,100.92],[-245.89,99.85],[-245.62,99.02],[-246.18,98.48],[-249.08,98.63],[-251.11,97.54],[-251.93,95.76],[-252.68,95.44],[-254.31,95.9],[-256.76,95.48],[-258.01,95.1],[-259.09,94.45],[-260.79,94.69],[-261.72,93.92],[-261.79,94.44],[-264.01,94.45],[-265.05,93.79],[-263.91,93.35],[-263.93,92.66],[-264.53,92.53],[-267.6,92.81],[-269.77,94.93],[-271.8,95.41],[-272.08,96.28],[-273.78,97.11],[-273.83,96.48],[-275.04,96.99],[-275.2,96.73],[-273.22,95.84],[-273.45,94.61],[-272.38,93.34],[-269.6,91.85],[-267.48,91.34],[-265.48,90.53]]],[[[-266.5,97.29],[-267.53,97.91],[-268.34,97.88],[-268.03,97.35],[-268.52,96.59],[-268.23,95.94],[-267.2,96.05]]],[[[-223.71,104.96],[-223.94,103.77],[-225.05,102.96],[-224.2,102.23],[-224.66,101.28],[-224.22,100.59],[-225.18,98.37],[-224.5,97.49],[-223.27,97.42],[-222.28,96.92],[-220.97,97.2],[-220.23,97.04],[-218.97,97.31],[-218.36,97.02],[-217.2,98.29],[-215.68,97.81],[-215.56,98.3],[-216.61,98.53],[-216.6,98.9],[-213.79,98.74],[-212.89,98.87],[-211.31,99.68],[-211.52,100.54],[-212.35,101.57],[-213.35,101.04],[-216.52,101.66],[-217.9,102.78],[-218.98,103.18],[-219.72,102.85],[-221.1,103.42],[-221.22,104.29],[-221.95,106.19],[-222.96,105.89]]],[[[-225.18,98.37],[-224.22,100.59],[-224.66,101.28],[-224.2,102.23],[-225.05,102.96],[-223.94,103.77],[-223.71,104.96],[-224.97,104.46],[-226.64,104.85],[-228.01,105.4],[-230.02,105.4],[-231.35,105.92],[-231.76,106.6],[-234.33,105.43],[-234.1,104.67],[-233.53,104.41],[-231.01,104.49],[-227.91,104.23],[-226.43,102.94],[-228.51,101.74],[-228.4,100.2],[-229.84,99.79],[-231.16,99.86],[-231.02,99.02],[-229.44,98.4],[-228.52,98.33],[-226.84,98.62]]]],nld:[[[[64.98,64.86],[58.57,64.68],[56.91,64.41],[55.13,63.6],[53.36,60.07],[53.59,58.8],[56.56,55.44],[57.03,52.44],[59.29,47.35],[59.52,45.26],[58.57,43.8],[57.03,42.98],[52.29,41.43],[50.03,39.33],[49.09,37.41],[48.02,36.86],[46.48,37.5],[42.56,38.23],[39.36,37.22],[35.56,33.65],[34.26,28.06],[33.31,27.14],[30.46,30.45],[27.26,30.63],[26.43,30.17],[26.08,28.06],[24.3,26.04],[20.26,29.71],[18.72,29.62],[16.82,28.25],[15.88,26.87],[13.86,27.7],[11.96,29.35],[12.67,32.56],[11.61,33.11],[9.35,32.83],[6.74,31.55],[3.9,30.72],[-.49,28.52],[-6.54,30.36],[-10.81,28.15],[-14.25,27.97],[-16.51,26.23],[-18.76,23.38],[-17.1,21.45],[-15.56,20.8],[-9.15,20.43],[-4.41,21.63],[4.01,27.88],[6.15,27.79],[8.4,27.05],[7.22,25.31],[5.08,24.48],[2,22.83],[-.49,20.43],[5.32,19.7],[4.49,18.5],[3.78,16.38],[-2.39,9.08],[-1.32,7.04],[.22,2.78],[2.12,-.75],[3.66,-1.67],[6.27,-4.18],[11.72,-11.64],[15.28,-17.71],[17.89,-24.83],[21.69,-44.81],[22.87,-48.22],[24.65,-52.01],[27.02,-51.25],[28.57,-50.21],[34.26,-53.05],[44.1,-60.47],[46.95,-66.96],[49.8,-69.92],[61.07,-75.86],[67.23,-77.58],[76.84,-78.06],[83.84,-79.12],[92.14,-79.5],[95.34,-75.86],[97.12,-73.17],[100.09,-71.74],[104.71,-70.69],[104.36,-65.43],[104.48,-55.14],[104.12,-53.34],[101.99,-48.97],[99.85,-41.31],[99.26,-36.21],[98.66,-35.18],[89.89,-35.27],[88.7,-34.33],[88.94,-31.97],[87.99,-29.62],[88.35,-27.93],[89.89,-26.05],[92.62,-24.83],[97.12,-24.93],[99.38,-21.55],[98.78,-15.37],[97.48,-12.1],[93.45,-8.37],[89.89,-6.33],[89.06,-5.39],[88.82,-2.98],[91.67,0],[90.72,2.23],[89.65,3.71],[82.3,6.77],[79.21,6.49],[76.96,8.34],[75.06,6.86],[70.67,5.28],[69.13,5.84],[68.18,6.77],[65.45,7.79],[63.56,9.45],[63.56,11.58],[67,17.12],[68.18,18.22],[68.18,20.34],[71.62,26.13],[71.62,30.26],[70.67,33.2],[67.71,40.06],[67.94,42.43],[69.72,43.25],[69.49,44.16],[63.91,48.9],[63.2,49.72],[60.95,49.44],[60.83,51.54],[61.78,52.72],[63.79,53.26],[65.45,54.44],[66.88,56.8]]],[[[6.74,31.55],[6.27,33.56],[5.08,35.76],[.69,38.87],[-3.93,40.97],[-6.19,40.7],[-7.85,39.6],[-8.68,38.5],[-11.17,37.41],[-14.49,36.86],[-18.05,39.14],[-19.35,38.96],[-21.13,36.58],[-22.08,32.01],[-19.59,31.18],[-14.13,30.81],[-9.98,32.46],[-4.53,33.2],[-.26,31],[3.07,32.92]]],[[[76.25,-83.35],[71.62,-81.42],[70.79,-82.39],[74.82,-83.54]]],[[[62.96,-80.46],[56.44,-79.6],[54.19,-80.27],[53.83,-80.85],[55.61,-81.23],[61.18,-81.33]]],[[[35.92,-72.12],[29.75,-68.1],[29.28,-68.68],[33.19,-72.22]]],[[[43.04,-76.43],[39.95,-75.95],[38.53,-76.72],[46,-78.93],[50.63,-79.6],[51.46,-79.31]]],[[[28.57,-59.04],[25.25,-55.14],[23.23,-56.28],[22.75,-57.14],[23.7,-60.19],[28.57,-65.24]]],[[[-2.39,12.87],[.93,15.73],[1.76,17.67],[-2.27,18.77],[-6.66,15.27],[-9.51,16.1],[-10.57,14.44],[-10.57,13.33],[-7.61,12.5]]],[[[89.41,-87.29],[86.45,-87.1],[87.28,-88.55],[90.12,-89.7],[91.67,-89.7]]]],nei:[[[[6.74,31.55],[12.67,32.56],[11.96,29.35],[15.88,26.87],[20.26,29.71],[24.3,26.04],[27.26,30.63],[30.46,30.45],[33.31,27.14],[35.56,33.65],[39.36,37.22],[42.56,38.23],[48.02,36.86],[52.29,41.43],[57.03,42.98],[59.52,45.26],[56.56,55.44],[53.36,60.07],[55.13,63.6],[64.98,64.86],[73.04,72.89],[70.79,75.51],[71.98,77.93],[76.48,80.36],[77.2,87.36],[71.03,91.74],[69.13,97.46],[64.5,95.05],[60.83,99.42],[56.8,107.78],[56.2,113.46],[61.3,121.78],[58.34,127.25],[48.97,128.57],[41.49,120.1],[32.48,114.97],[27.97,114.53],[27.02,108.05],[25.36,105.74],[27.74,96.66],[26.31,95.76],[22.64,98.71],[20.98,103.52],[17.3,105.65],[11.49,106.45],[3.9,104.5],[5.67,98.8],[3.78,96.3],[5.08,91.03],[.81,87.09],[-8.91,86.01],[-11.64,86.91],[-12.95,80.09],[-24.57,76.23],[-25.88,69.47],[-30.03,63.41],[-38.92,66.94],[-44.5,61.7],[-47.46,56.44],[-46.75,54.17],[-49.24,46.8],[-34.89,37.95],[-26.23,33.38],[-22.08,32.01],[-21.13,36.58],[-18.05,39.14],[-14.49,36.86],[-3.93,40.97],[5.08,35.76]]],[[[181.33,227.46],[170.07,220.25],[160.1,221.01],[157.26,218.04],[155.12,218.8],[151.45,215.57],[147.89,215.57],[144.45,219.4],[149.55,222.54],[144.8,224.24],[137.69,223.39],[134.25,224.92],[121.2,225.17],[118.47,224.07],[115.63,220.16],[115.98,215.23],[117.76,208.76],[117.4,200.98],[118.47,196.35],[121.44,190.26],[125.83,172.58],[135.79,160.08],[135.55,155.73],[131.16,153.81],[118.35,151.28],[113.02,146.74],[104.71,148.66],[98.9,148.23],[98.19,145.34],[94.63,143.94],[89.41,146.3],[84.19,138.24],[82.89,134.47],[80.28,132.09],[76.6,131.57],[78.62,121.78],[81.23,118.6],[81.35,113.99],[75.89,111.96],[69.84,104.94],[69.13,97.46],[71.03,91.74],[77.2,87.36],[76.48,80.36],[71.98,77.93],[70.79,75.51],[73.04,72.89],[64.98,64.86],[66.88,56.8],[61.78,52.72],[60.95,49.44],[63.2,49.72],[69.49,44.16],[67.71,40.06],[71.62,30.26],[71.62,26.13],[63.56,11.58],[63.56,9.45],[70.67,5.28],[76.96,8.34],[89.65,3.71],[91.67,0],[88.82,-2.98],[89.06,-5.39],[97.48,-12.1],[99.38,-21.55],[97.12,-24.93],[89.89,-26.05],[87.99,-29.62],[89.89,-35.27],[98.66,-35.18],[101.99,-48.97],[104.48,-55.14],[104.71,-70.69],[99.97,-75.86],[101.75,-85.85],[104.95,-91.34],[107.56,-92.79],[118.95,-93.66],[131.4,-93.27],[136.62,-85.18],[134.72,-80.94],[139.23,-79.69],[142.08,-88.64],[147.41,-83.54],[147.41,-76.91],[148.84,-85.85],[147.77,-92.21],[148.48,-98.3],[151.56,-103.63],[160.7,-101.4],[170.9,-102.57],[174.69,-100.14],[183.35,-88.26],[184.89,-88.26],[174.34,-102.66],[171.25,-104.51],[163.31,-106.45],[160.93,-110.63],[161.05,-125.27],[156.78,-128.21],[152.39,-127.13],[152.51,-133.02],[162.48,-136.95],[162.71,-140.99],[160.1,-144.15],[153.58,-155.43],[153.22,-161.79],[160.93,-161.39],[175.29,-156.22],[184.42,-159],[188.45,-157.32],[193.43,-154.74],[197.7,-148.69],[197.94,-143.36],[192.72,-137.25],[201.74,-138.13],[203.99,-133.61],[208.85,-135.28],[221.07,-128.41],[230.44,-131.94],[232.1,-126.35],[230.2,-120.77],[223.68,-114.82],[227.24,-110.34],[233.4,-111.11],[243.13,-107.52],[245.15,-108.59],[253.09,-116.96],[256.18,-118.72],[266.61,-120.09],[281.92,-136.95],[296.86,-133.71],[300.77,-126.45],[310.62,-118.52],[319.75,-119.21],[322.95,-111.7],[324.38,-102.37],[329.6,-97.63],[337.31,-95.5],[338.61,-85.85],[342.52,-70.78],[340.98,-60.95],[338.49,-56.66],[333.39,-51.53],[333.04,-48.5],[337.19,-43.29],[345.73,-35.83],[349.17,-29.53],[347.03,-20.43],[352.01,-12.2],[352.01,-6.98],[353.56,-5.49],[351.06,3.99],[348.57,7.88],[353.2,18.77],[352.73,24.3],[358.66,27.51],[362.33,38.59],[360.55,46.9],[355.45,59.25],[352.61,61.51],[349.05,59.43],[349.4,56.35],[345.49,51.35],[339.32,49.9],[337.19,51.72],[340.98,57.17],[335.41,59.07],[325.44,64.32],[313.23,67.84],[311.45,71.81],[308.25,71.54],[303.74,73.88],[301.84,77.39],[296.39,78.38],[294.01,82.7],[288.08,81.44],[280.97,83.41],[277.88,85.66],[272.07,94.33],[267.33,87.63],[265.9,89.86],[269.82,98.62],[272.07,101.47],[278,105.92],[279.78,109.03],[275.75,117.01],[279.42,122.05],[283.69,131.13],[289.74,137.8],[293.06,137.72],[300.54,146.39],[307.06,151.37],[310.38,156.6],[313.94,156.43],[318.45,160.61],[322.72,166.08],[321.77,175],[318.09,178.2],[311.92,175.26],[310.97,176.12],[309.31,184.67],[306.47,187.77],[298.52,190.52],[289.74,196.18],[287.96,200.38],[294.37,209.52],[294.37,213.53],[292.47,217.78],[296.98,218.89],[297.69,221.01],[296.39,229.66],[291.88,228.3],[288.68,225.51],[288.32,221.78],[285.47,220.33],[278.83,221.95],[274.92,219.4],[269.82,217.95],[268.99,222.79],[253.57,224.58],[242.89,229.24],[239.81,232.28],[229.37,233.55],[225.81,227.63],[218.7,226.27],[211.22,226.61],[210.28,232.62],[207.31,237.69],[203.04,239.37],[203.63,235.24],[199.24,233.8],[198.18,229.91],[188.81,224.92],[185.49,227.37]]],[[[319.28,-132.14],[319.16,-126.45],[315.48,-129.58],[311.69,-129.58],[309.55,-124.59],[307.89,-124.39],[302.08,-128.9],[301.01,-132.92],[301.72,-141.29],[303.74,-146.62],[306.94,-149.98],[309.79,-150.08],[312.04,-145.33],[316.79,-143.16],[317.97,-140.79],[315.01,-136.76]]],[[[335.76,-107.81],[335.88,-103.34],[326.39,-103.83],[326.28,-110.43],[323.07,-113.94],[323.07,-117.74]]],[[[239.33,-134.1],[234.23,-134],[230.32,-136.85],[232.81,-140.7],[237.67,-138.82]]],[[[141.25,-155.13],[140.89,-162.09],[144.45,-170.66],[143.62,-161.59],[151.92,-161.09],[150.97,-159.6],[142.55,-158.61]]],[[[150.5,-150.87],[146.11,-149.68],[144.92,-152.36],[147.89,-153.64]]]]},places:{can:{halifax:[-225.95,-9.71],toronto:[-267.87,2.08],montreal:[-253.09,-7.75],vancouver:[-376.25,-31.88],calgary:[-354.37,-31.85],winnipeg:[-314.2,-22.21],quebec:[-251.04,-20.88],sudbury:[-273.16,-10.26],saskatoon:[-335.91,-34.3],leamington:[-271.82,6.03],label:[-318.86,-51.67]},usa:{newyork:[-252.02,12.63],houston:[-313.74,63.03],miami:[-263.29,74.44],chicago:[-290.26,15.24],sanfrancisco:[-388.25,19.31],boston:[-246.32,3.6],iowa:[-307.32,12.84],kansas:[-322.69,29.3],detroit:[-279.1,11.94],neworleans:[-298.35,59.87],texas:[-330.86,51.73],losangeles:[-380.16,35.91],label:[-322.37,25.03]},mex:{veracruz:[-318.89,107.83],cdmx:[-329.82,105.13],monterrey:[-331.51,81.16],queretaro:[-334.53,98.21],guadalajara:[-345.24,99.51],tijuana:[-379.22,47.57],sonora:[-364.17,59.64],chihuahua:[-349.58,67.28],puebla:[-324.08,111.18],yucatan:[-291.83,103.66],sinaloa:[-355.2,80.72],label:[-338.31,91.27]},nld:{rotterdam:[10.87,2.67],maasvlakte:[1.98,2.14],amsterdam:[28.99,-20.95],westland:[7.25,-1.07],denhaag:[10.21,-5.89],bollen:[17.46,-16.1],alkmaar:[25.04,-34.48],flevo:[50.41,-27.98],friesland:[57,-60.67],groningen:[85,-66.17],twente:[88.3,-17.18],utrecht:[36.24,-5.36],eindhoven:[47.11,28.18],kinderdijk:[21.09,6.41],zeeland:[-5.6,25.54],veluwe:[60.29,-11.8]}},ranges:{rockies:[[-383.83,-81.72,6],[-378.03,-63.54,7],[-369.68,-47.16,8],[-362.23,-35.18,9],[-358.05,-21.76,8],[-352.4,-5.11,7],[-348.03,8.85,7],[-343.51,20.48,8.5],[-344.53,33.33,6]],coast:[[-381.91,-53.83,5],[-378.19,-39.76,6.5],[-375.12,-25.66,6],[-380.87,-10.36,5],[-382.59,18.35,7],[-382.11,26.52,6]],appal:[[-245.9,-3.54,2.6],[-255.15,9.7,2.2],[-263.96,24.98,2.8],[-274.35,38.65,3]],smocc:[[-358.18,60.77,4.5],[-354.03,73.35,5.5],[-348.9,87.5,5],[-345.8,94.93,4]],smori:[[-330.51,86.23,4],[-328.63,94.62,4.4],[-324.3,102.27,3.8]]},boxNA:[-480,-190,-160,230],boxNL:[-48,-97,122,73],rangeNA:14,rangeNL:8};var at=1.1,yr=(i,e,t)=>{let n=!1;for(let s of i)for(let r of s)for(let a=0,o=r.length-1;a<r.length;o=a++)r[a][1]>t!=r[o][1]>t&&e<(r[o][0]-r[a][0])*(t-r[a][1])/(r[o][1]-r[a][1])+r[a][0]&&(n=!n);return n};function b2(i,e){let t=i.map(s=>{let r=new Vt(s[0].map(([a,o])=>new ue(a,-o)));return r.holes=s.slice(1).map(a=>new Ai(a.map(([o,l])=>new ue(o,-l)))),r}),n=new nn(t,{depth:e+.8,bevelEnabled:!0,bevelThickness:.3,bevelSize:.28,bevelOffset:-.28,bevelSegments:1});return n.rotateX(-Math.PI/2),n.translate(0,-1.1,0),n}var mi=[],pt=Ss(5),wc={agri(i,e){for(let t=0;t<4;t++){let n=(t-1.5)*1.15;i.box(4.6,.9,1.1,"#8fcfc6",0,0,n).gable(4.6,.55,1.12,"#b5e0d6",0,.9,n);for(let s=0;s<6;s++)i.box(.05,.95,1.16,F.white,-2.3+s*.92,0,n);e.box(4.3,.1,.8,"#fff",0,.93,n)}for(let t=0;t<5;t++)i.box(4.8,.14,.5,t%2?"#3f8f5b":"#8cc06a",0,0,3.2+t*.62)},energy(i,e,t){for(let[n,s,r]of[[-1.6,-1,1],[.8,.6,1.2],[2.6,-1.8,.9]])i.at(n,0,s,0,r,()=>Ju(i,5.2,2.3,-.6));for(let n=0;n<3;n++)for(let s=0;s<4;s++)i.at(-2.6+s*1.2,.35,2.4+n*.95,0,1,()=>i.add(new en(1.05,.06,.7),"#1f4e79",0,0,0,.5).box(.06,.4,.06,F.steel,0,-.35,0))},industry(i,e){for(let t=0;t<4;t++){let n=(t-1.5)*1.2;i.box(1.18,1.5,3,F.cream,n,0,0);let s=new Vt([[-.59,0],[.59,0],[-.59,.85]].map(a=>new ue(...a))),r=new nn(s,{depth:3,bevelEnabled:!1});r.translate(0,0,-1.5),i.add(r,F.red,n,1.5,0),e.box(.8,.3,.04,"#fff",n,.8,1.51)}for(let t of[-.8,.3])i.cyl(.3,.22,4.2,F.brick,3.1,0,t).cyl(.235,.23,.4,F.white,3.1,3.4,t);i.box(1.6,.9,1.4,F.steel,3,0,1.6)},trade(i,e){Mr(i,0,0),Mr(i,0,2.6),$u(i,2.6,-.6,4,5),e.box(.2,.2,.2,"#fff",-2.6,4.1,0).box(.2,.2,.2,"#fff",-2.6,4.1,2.6)},water(i,e){for(let[t,n,s]of[[-1.7,-.6,1.25],[1.1,-1,1.25],[-.4,1.7,1.05]])i.cyl(s,s,.6,F.white,t,0,n,22).cyl(s*.86,s*.86,.06,"#2aa7b8",t,.58,n,22).box(s*1.8,.1,.12,F.ink,t,.66,n,.6).cyl(.12,.12,.3,F.red,t,.6,n,8);i.cyl(.16,.16,2.8,F.white,2.7,0,1.2,10).cyl(.35,1.05,.9,"#3aa0c0",2.7,2.6,1.2).cyl(1.05,1.05,.5,F.white,2.7,3.5,1.2).cone(1.1,.5,F.red,2.7,4,1.2,14)},health(i,e){i.box(3.4,2.4,1.6,F.white,0,0,-.6).box(1.5,3.4,1.5,F.white,-1.4,0,1).box(1.52,.5,1.52,F.teal,-1.4,3,1).box(3,1,1.7,F.glass,.9,0,1);for(let t=0;t<3;t++)i.box(3.44,.28,1.64,"#5fb3b3",0,.45+t*.7,-.6),e.box(3.1,.16,.03,"#fff",0,.5+t*.7,.23);i.box(.9,.3,.06,F.teal,-1.4,2.1,1.77).box(.3,.9,.06,F.teal,-1.4,1.8,1.77)},tech(i,e){i.box(3.8,.45,3.8,F.ink,0,0,0).box(2.5,.3,2.5,F.teal,0,.45,0).box(1.3,.35,1.3,F.sun,0,.75,0);for(let t=0;t<7;t++){let n=(t-3)*.52;for(let s of[1,-1])i.box(.8,.12,.2,F.sun,s*2.2,.1,n).box(.2,.12,.8,F.sun,n,.1,s*2.2)}e.box(1,.05,1,"#fff",0,1.1,0),i.cyl(.1,.04,4,F.white,2.9,0,-2.6,8).box(.7,.08,.7,F.red,2.9,2.6,-2.6).cyl(.1,.5,.3,F.cream,2.9,3,-2.6),e.box(.16,.16,.16,"#fff",2.9,4,-2.6)}};function Ju(i,e,t,n){i.cyl(.13,.07,e,F.white,0,0,0,10).box(.5,.22,.22,F.white,0,e-.08,0,n);let s=new P(Math.cos(n)*-.32,e+.03,Math.sin(n)*.32).applyMatrix4(i.m),r=new P().setFromMatrixScale(i.m).x;mi.push([s.x,s.y,s.z,n+Math.PI,t*r,1+pt()*.5,0])}function Tc(i,e=F.brick){i.facet(new mn(.42,.75,2,8),e,0,1,0).cyl(1,1,.1,F.cream,0,.75,0,16).facet(new Kn(.47,8,4,0,7,0,1.6),F.ink,0,2,0).box(.3,.5,.05,F.white,0,.1,.7);let t=new P(-.55,2.12,0).applyMatrix4(i.m),n=new P().setFromMatrixScale(i.m).x;mi.push([t.x,t.y,t.z,Math.PI,1.65*n,.55,1])}function Mr(i,e,t){for(let n of[-1,1])for(let s of[-.6,.6])i.box(.16,2.6,.16,F.red,e+n*.8,0,t+s);i.box(1.8,.2,1.4,F.red,e,2.5,t).box(5.6,.2,.22,F.red,e-.7,3.3,t-.25).box(5.6,.2,.22,F.red,e-.7,3.3,t+.25).box(.14,1.7,.14,F.red,e+.4,2.6,t),i.beam(e+.4,4.3,t,e-3.3,3.4,t,.06,F.ink).beam(e+.4,4.3,t,e+2,3.4,t,.06,F.ink).box(.5,.4,.5,F.white,e-1.5,2.95,t).box(.03,1.1,.03,F.ink,e-2.4,2.2,t).box(.42,.3,.9,F.sun,e-2.4,1.9,t)}function $u(i,e,t,n,s){let r=[F.red,F.sun,F.teal,F.cream,F.deep,F.pink];for(let a=0;a<n;a++)for(let o=0;o<s;o++)for(let l=0;l<1+pt()*3;l++)i.box(.95,.36,.4,r[Math.floor(pt()*6)],e+a*1.02-1,l*.37,t+o*.46)}function rn(i,e,t,n,s,r=.1){for(let a=0;a<e;a++){let o=pt()*7,l=Math.sqrt(pt())*t,c=n*(.25+.75*pt())*(1-l/t*.65),h=.5+pt()*.55,d=Math.cos(o)*l,u=Math.sin(o)*l,f=s[Math.floor(pt()*s.length)];i.box(h,c,h*(.8+pt()*.4),f,d,0,u),pt()<.4&&i.box(h*.6,c*.18,h*.6,f,d,c,u)}}function ko(i,e,t,n,s,r,a,o=at){let c=[],h=(p,m,y)=>Array.from({length:7},(T,b)=>{let R=(b+pt()*.5)/7*6.283,w=p*(1-y+pt()*2*y);return[Math.cos(R)*w,m*(1-y*.4+pt()*y*.8),Math.sin(R)*w]}),d=h(s,0,.12),u=h(s*.42,n*.58,.16),f=[s*(pt()-.5)*.15,n,s*(pt()-.5)*.15],g=[],S=[];for(let p=0;p<7;p++){let m=(p+1)%7;g.push(...d[p],...u[p],...d[m],...d[m],...u[p],...u[m]),(a?S:g).push(...u[p],...f,...u[m])}for(let[p,m]of[[g,r],[S,a]])if(p.length){let y=new wt;y.setAttribute("position",new tt(p,3)),y.computeVertexNormals(),i.add(y,m,e,o,t)}}function Oi(i,e,t,n,s,r,a=()=>!0){for(let o=0;o+1<e.length;o++){let[l,c]=[e[o],e[o+1]],h=Math.hypot(c[0]-l[0],c[1]-l[1]),d=Math.max(1,Math.round(h/t));for(let u=0;u<d;u++)for(let f=0;f<2;f++){let g=(u+pt()*.8)/d,S=(l[2]+(c[2]-l[2])*g)*(f?.45+pt()*.3:.7+pt()*.4),p=f?(pt()<.5?-1:1)*(2.5+pt()*2.5):(pt()-.5)*2,m=l[0]+(c[0]-l[0])*g+p,y=l[1]+(c[1]-l[1])*g+(pt()-.5)*2;(!n||yr(n,m,y))&&a(m,y)&&ko(i,m,y,S,S*.72+.8,s,S>4.2?r:null)}}}function Ku(i,e){let t={group:new Pt,countries:{},pins:[],spin:mi},n=Vn.land,s=Vn.places,r=(Y,te,Z,pe,Be,Te,Ve,Se)=>{let B=new Pt,H=[],ce=Bt({land:{tex:Se.tex,box:Se.box,sand:Te,vary:Be,snow:Ve}});H.push(ce);let ne=new dt().add(b2(te,Z),pe).mesh(ce);B.add(ne),t.group.add(B);let me={g:B,mats:H,add(Fe,De){let We=Bt(De);H.push(We);let Je=Fe.mesh(We);return B.add(Je),Je},light(Fe){B.add(new _t(Fe.geo(),Fi("#ffcf78",.8)))}};return t.countries[Y]=me,me},a=r("nld",n.nld,at,"#86a884","#a5b98a","#ead9b4",-1,i.nl);r("nei",n.nei,.7,"#a3b3a0","#b0bca8","#ddd2b4",-1,i.nl);let o=new dt,l=new dt,c=new dt,h=[F.red,F.sun,F.pink,"#efe6d3","#a65368","#c9794e"];for(let[Y,te,Z,pe]of[["bollen",1.25,9,9],["flevo",1.5,11,10],["alkmaar",1.1,7,7]])o.at(s.nld[Y][0],at,s.nld[Y][1],.35,1,()=>{for(let Be=0;Be<pe;Be++)yr(n.nld,s.nld[Y][0]+(Be-pe/2)*te*.9,s.nld[Y][1])&&o.box(te*.82,.22,Z,h[Be%6],(Be-pe/2)*te,0,0)});o.at(s.nld.maasvlakte[0]+2,at,s.nld.maasvlakte[1]+1,0,.8,()=>{Mr(o,0,0),Mr(o,0,2.4),Mr(o,0,-2.4),$u(o,3,-2,5,9)}),o.at(s.nld.westland[0]+2,at,s.nld.westland[1]-3,.4,.62,()=>{wc.agri(o,l),o.at(5.4,0,0,0,1,()=>wc.agri(o,l))});for(let[Y,te,Z]of[[0,0,.85],[2.2,1.6,.75]])o.at(s.nld.kinderdijk[0]-3+Y,at,s.nld.kinderdijk[1]+te,0,Z,()=>Tc(o,Z>1.1?F.brick:"#5b7f4e"));o.at(s.nld.bollen[0]-1,at,s.nld.bollen[1]-7.4,0,.9,()=>Tc(o,"#e9dfca")),o.at(s.nld.friesland[0]-6,at,s.nld.friesland[1]+6,0,1.4,()=>Tc(o,F.brick));for(let Y=0;Y<9;Y++){let te=-11+Y%3*5.4+Math.floor(Y/3)*1.6,Z=-17-Math.floor(Y/3)*7;o.at(te,.1,Z,0,1.25,()=>{o.cyl(.3,.3,.9,F.sun,0,-.5,0,10),Ju(o,5.4,2.5,-.35)})}let[d,u]=s.nld.rotterdam;o.at(d+1.2,at,u+1.6,-.25,1.15,()=>{o.box(8,.18,.7,F.white,0,.7,0).beam(-1.3,0,0,-.6,3,0,.34,F.white).beam(-.6,3,0,-1.5,5.2,0,.3,F.white);for(let Y=0;Y<7;Y++)o.beam(-1.45,5-Y*.13,0,.6+Y*.52,.8,0,.035,F.white);o.beam(-1.5,5.1,0,-3.6,.8,0,.06,F.white),o.box(9,.05,2.4,"#2a8aa0",0,.02,0)}),c.at(d+2.4,at,u-2.4,0,1,()=>rn(c,15,2.6,4.6,[F.white,F.steel,F.cream,"#c9d8d6"])),c.at(d+6.5,at,u+.6,0,1,()=>rn(c,9,1.8,3.6,[F.white,F.steel,F.red]));let f=[F.brick,"#7d3b2c",F.ink,"#c98a4b",F.cream,"#46614f"];for(let Y=0;Y<3;Y++)for(let te=0;te<9;te++){let Z=1.1+pt()*.8,pe=f[Math.floor(pt()*6)],Be=s.nld.amsterdam[0]-1+te*.62,Te=s.nld.amsterdam[1]-2+Y*1.9;c.box(.6,Z,1,pe,Be,at,Te),o.gable(1,.55,.6,"#8b3a2a",Be,at+Z,Te,Math.PI/2).box(.44,.5,.05,F.white,Be,at+Z-.35,Te+.5)}for(let Y=0;Y<2;Y++)o.box(7,.06,.6,"#2a8aa0",s.nld.amsterdam[0]+1.4,at,s.nld.amsterdam[1]-1.05+Y*1.9);c.at(s.nld.utrecht[0],at,s.nld.utrecht[1],0,1,()=>rn(c,12,2.4,2.4,f)),c.at(s.nld.eindhoven[0],at,s.nld.eindhoven[1],0,1,()=>rn(c,14,2.8,3,[F.white,F.steel,F.teal])),c.at(s.nld.denhaag[0]+2,at,s.nld.denhaag[1]-2,0,1,()=>rn(c,10,1.8,3.4,[F.white,F.brick,F.steel])),a.add(o),a.add(c,{city:!0});let g=[],S=(Y,te,Z,pe,Be,Te=at)=>{let Ve=0,Se=0;for(;Ve<te&&Se++<te*12;){let B=Z[0]+pt()*(Z[2]-Z[0]),H=Z[1]+pt()*(Z[3]-Z[1]);yr(Y,B,H)&&(!Be||Be(B,H))&&(g.push([B,Te,H,pe*(.42+pt()*.4),Y===n.can?1:Y===n.usa?2:0]),Ve++)}},[p,m]=s.nld.veluwe;S(n.nld,e?160:380,[p-10,m-9,p+12,m+11],.8),S(n.nld,e?90:260,[30,0,80,50],.7),a.light(l);let y=r("can",n.can,at,"#3f7772","#639088","#e2dcc6",1,i.na),T=r("usa",n.usa,at,"#d9b26a","#cdb979","#f0e0ba",.8,i.na),b=r("mex",n.mex,at,"#bd6248","#cf8560","#efd6a8",0,i.na);r("cam",n.cam,.6,"#aab3a6","#b9bfae","#ded6bd",0,i.na);let R={can:{agri:[-334,-30],energy:[-249,-27],industry:[-279,-17],trade:[-226.6,-9.8],water:[-311,-24],health:[-256,-8.5],tech:[-352,-37]},usa:{agri:[-309,10],energy:[-333,49],industry:[-286,20],trade:[-315,62.5],water:[-294,57],health:[-249,5],tech:[-383,23]},mex:{agri:[-341.5,86.5],energy:[-364,58],industry:[-332.5,95],trade:[-321,105.6],water:[-292,104],health:[-346,65],tech:[-343,97.5]}},w={can:1.05,usa:1.05,mex:.86},_=[];for(let Y of["can","usa","mex"]){let te=t.countries[Y];te.marks={};for(let Z in R[Y]){let[pe,Be]=R[Y][Z],Te=new Pt;_.push([pe,Be,4.6]);let Ve=new dt,Se=new dt,B=mi.length;wc[Z](Ve,Se),Te.position.set(pe,at,Be),Te.scale.setScalar(w[Y]),Te.rotation.y=Z==="trade"?{can:Math.PI,usa:-Math.PI/2,mex:Math.PI}[Y]:.3;let H=Bt();te.mats.push(H);let ce=Ve.mesh(H);Te.add(ce),Se.parts.length&&Te.add(new _t(Se.geo(),Fi("#ffcf78",.8))),te.g.add(Te),te.marks[Z]={g:Te,mt:H,base:w[Y],pop:0,spin:[B,mi.length]};for(let ne=B;ne<mi.length;ne++)mi[ne].parent=Te;t.pins.push({c:Y,s:Z,pos:new P(pe,at+5.2*w[Y],Be)})}}let x=(Y,te)=>!_.some(Z=>Math.hypot(Z[0]-Y,Z[1]-te)<Z[2]),I=Vn.ranges,C=[...n.can,...n.usa];o=new dt,Oi(o,I.rockies,3.6,n.can,"#5a7280","#f8faf9",x),Oi(o,I.coast,3.4,n.can,"#4c6a70","#f8faf9"),y.add(o),o=new dt,Oi(o,I.rockies,3.6,n.usa,"#a5785a","#f8f2e6",x),Oi(o,I.coast,3.4,n.usa,"#987253","#f8f2e6",x),Oi(o,I.appal,2.6,n.usa,"#98985f"),T.add(o),o=new dt,Oi(o,I.smocc,4.2,n.mex,"#8f4638",null,x),Oi(o,I.smori,4,n.mex,"#9a4e3e",null,x),ko(o,-328,111,5,3,"#6b3d44","#f5eee2"),ko(o,-331.4,109.6,4,2.6,"#754247","#f5eee2");for(let Y=0;Y<90;Y++){let te=-352+Y%10*.85,Z=88+Math.floor(Y/10)*.8;yr(n.mex,te,Z)&&x(te,Z)&&o.facet(new $n(.3,.7,5),"#2f9d94",te,at+.3,Z).facet(new $n(.38,.4,5),"#1f8a8c",te,at+.16,Z,0,.6)}b.add(o),o=new dt,o.at(-327.6,at,103.6,0,.8,()=>rn(o,26,3,5,[F.cream,F.pink,F.white,"#f3b562",F.teal])),o.at(-333,at,79,0,.8,()=>rn(o,14,2.2,4,[F.cream,F.white,F.sun])),b.add(o,{city:!0}),o=new dt;let E=["#96a566","#7d9664","#c0925a","#e2c687","#aba86c"];for(let Y=0;Y<8;Y++)for(let te=0;te<6;te++){let Z=-337+Y*3.1,pe=20+te*3.1;pt()<.82&&x(Z,pe)&&o.cyl(1.36,1.36,.12,E[Math.floor(pt()*5)],Z,at-.02,pe,24)}for(let Y=0;Y<9;Y++)for(let te=0;te<4;te++){let Z=-318+Y*3.2,pe=3+te*2.9-6;x(Z,pe)&&yr(n.usa,Z,pe)&&o.box(2.9,.1,2.6,E[Math.floor(pt()*5)],Z,at,pe)}T.add(o),o=new dt,o.at(-252.6,at,12.4,0,1,()=>{rn(o,40,3.4,9,[F.ink,F.steel,F.cream,F.white,"#3b5f78",F.brick]),o.box(1.1,8,1.1,F.cream,.4,0,.6).box(.75,1.6,.75,F.cream,.4,8,.6).box(.14,1.8,.14,F.steel,.4,9.6,.6)}),o.at(-291,at,13.4,0,1,()=>rn(o,14,2,6,[F.ink,F.steel,F.white])),o.at(-380,at,36,0,1,()=>rn(o,16,2.6,4,[F.white,F.cream,F.pink])),o.at(-264.6,at,73,0,1,()=>rn(o,9,1.5,3.4,[F.white,F.pink,F.glass])),o.at(-306,at,58,0,1,()=>rn(o,12,2,4.6,[F.steel,F.white,F.ink])),T.add(o,{city:!0}),o=new dt,o.at(-268,at,.6,0,1,()=>{rn(o,20,2.3,4.6,[F.white,F.steel,F.glass,F.ink]),o.cyl(.26,.1,7,F.white,.3,0,1.4,10).cyl(.3,.6,.4,F.red,.3,5,1.4).cyl(.6,.3,.35,F.white,.3,5.4,1.4)}),o.at(-376,at,-30.5,0,1,()=>rn(o,12,1.7,4,[F.glass,F.white,F.steel])),y.add(o,{city:!0});let O=[[-287,-4.5,7,2,.12],[-283.6,9.5,1.7,5.6,-.05],[-275,2.2,2.8,3.8,.5],[-268.6,10.6,4.4,1.2,-.42],[-262,4.6,3.4,1.1,-.12],[-314,-31,1.7,5,.25],[-343,-73,5,1.7,-.4],[-352,-88,3.6,2.6,.2]];o=new dt;for(let[Y,te,Z,pe,Be]of O){let Te=new Vt,Ve=26;for(let B=0;B<Ve;B++){let H=B/Ve*6.283,ce=1+Math.sin(H*3+Y)*.12+Math.sin(H*5+te)*.07,ne=Math.cos(H)*Z*ce,me=Math.sin(H)*pe*ce;B?Te.lineTo(ne,me):Te.moveTo(ne,me)}let Se=new er(Te);Se.rotateX(-Math.PI/2),o.add(Se,"#3b7a96",Y,at+.05,te,0,Be),_.push([Y,te,Math.max(Z,pe)+.6])}{let Y=o.mesh(Bt({polygonOffset:!0,polygonOffsetFactor:-1}),!1);t.group.add(Y)}let N=(Y,te,Z,pe)=>Y.some(Be=>Math.hypot(Be[0]-te,Be[1]-Z)<pe),k=[...I.rockies,...I.coast];S(n.can,e?1100:2600,[-400,-62,-205,4],1,(Y,te)=>x(Y,te)&&!N(k,Y,te,5)),S(n.usa,e?120:300,[-396,-14,-372,18],1,(Y,te)=>x(Y,te)&&!N(I.coast,Y,te,3)),S(n.usa,e?150:380,[-288,10,-240,52],.8,(Y,te)=>x(Y,te)&&Math.hypot(Y+252,te-12)>5);let G=new dt().cone(.62,1.5,"#fff",0,.25,0,6).cone(.46,1.1,"#fff",0,1,0,6,.5).box(.14,.3,.14,"#7a5a3c").geo(),$=new lt,z=["#2a5550","#36655a","#244a4a","#4a7567"];for(let Y of[0,1,2]){let te=g.filter(Be=>Be[4]===Y),Z=Bt(),pe=new oi(G,Z,te.length);Y&&[y,T][Y-1].mats.push(Z),te.forEach(([Be,Te,Ve,Se],B)=>{pe.setMatrixAt(B,$.makeScale(Se,Se*(1+pt()*.4),Se).setPosition(Be,Te,Ve)),pe.setColorAt(B,new $e(z[B%4]))}),pe.castShadow=!0,pe.receiveShadow=!0,pe.frustumCulled=!1,(Y?[y,T][Y-1].g:t.group).add(pe)}let se=Y=>{let te=new dt;if(Y)for(let Z=0;Z<4;Z++){let pe=Z*Math.PI/2+.4;te.add(new en(.03,1,.05).translate(0,.5,0),F.ink,0,0,0,pe).add(new en(.03,.74,.22).translate(.02,.6,.1),F.cream,0,0,0,pe)}else{for(let Z=0;Z<3;Z++){let pe=new Vt([[-.03,0],[.05,0],[.075,.2],[.015,1],[-.015,1]].map(Te=>new ue(...Te))),Be=new nn(pe,{depth:.03,bevelEnabled:!1});Be.rotateY(Math.PI/2),te.add(Be,F.white,0,0,0,Z*2.0944)}te.add(new Kn(.075,10,8),F.red)}return te.geo()},K=Bt({side:Ht});t.rotors=[0,1].map(Y=>{let te=mi.filter(pe=>pe[6]===Y),Z=new oi(se(Y),K,te.length);return Z.castShadow=!0,Z.frustumCulled=!1,Z.userData.l=te,t.group.add(Z),Z});let ae=new Dt,ge=new Dt,Ee=new P(1,0,0),ke=new P(0,1,0),Q=new P,_e=new P;return t.tick=Y=>{for(let te of t.rotors)te.userData.l.forEach((Z,pe)=>{ae.setFromAxisAngle(ke,-Z[3]*0+Z[3]).multiply(ge.setFromAxisAngle(Ee,Y*Z[5]+pe*1.7)),$.compose(Q.set(Z[0],Z[1],Z[2]),ae,_e.setScalar(Z[4])),Z.parent&&(Z.parent.updateMatrixWorld(),$.premultiply(Z.parent.matrixWorld)),te.setMatrixAt(pe,$)}),te.instanceMatrix.needsUpdate=!0},t}function Qu(){let i=new dt,e=Ss(77),t=[[-122,-13,7],[-158,22,6],[-164,-14,8.5],[-172,34,7],[-178,-30,9],[-106,-28,5],[-136,44,6]];for(let[s,r,a]of t){let o=new us(1,1),l=o.attributes.position,c={};for(let h=0;h<l.count;h++){let d=[0,1,2].map(g=>l.array[h*3+g].toFixed(2)).join(),u=c[d]??(c[d]=.72+e()*.55),f=l.getY(h)*u;l.setXYZ(h,l.getX(h)*u*a*.75,(f>0?Math.pow(f,.8):f*.4)*a,l.getZ(h)*u*a*.6)}o.computeVertexNormals(),i.add(o,"#e9f5f3",s,-.4,r,0,e()*6),i.facet(new us(a*.16,0),"#d6ecec",s+a*.9,.1,r+a*.4)}return{mesh:i.mesh(Bt()),tops:[[-128,9,8],[-136,15,2],[-126,11.5,-13],null,[-125,2.5,11],[-150,21,-16]].map(s=>s&&new P(...s))}}function ju(){let i=new Pt,e=new dt;for(let[a,o,l,c]of[[0,0,2.6,4.4],[3,1.4,1.5,2.6],[-3,.8,1.8,2.8],[.8,3,1.1,2.4]])ko(e,a,o,l,c,"#47616b",null,-.4);e.cyl(1.05,.85,2,F.white,0,1.4,0,18).cyl(.86,.76,1.7,F.red,0,3.4,0,18).cyl(.77,.67,1.7,F.white,0,5.1,0,18).cyl(.67,.58,1.6,F.red,0,6.8,0,18).cyl(.95,.95,.14,F.ink,0,8.4,0,18).cyl(.9,.9,.06,F.ink,0,8.9,0,18).cyl(.36,.36,.95,"#ffe9a8",0,8.5,0,12).cone(.75,.75,F.red,0,9.4,0,14).box(1.6,1.1,1.3,F.white,1.8,1.4,.6).gable(1.7,.6,1.5,F.red,1.8,2.5,.6),i.add(e.mesh(Bt())),i.add(new _t(new dt().cyl(.4,.4,.8,"#fff",0,8.55,0).geo(),Fi("#ffe9a0",1)));let t={value:0},n=new $n(9,90,40,1,!0);n.translate(0,-45,0),n.rotateZ(Math.PI/2);let s=new Ot({uniforms:{...Rt,uB:t},transparent:!0,depthWrite:!1,blending:or,side:Ht,vertexShader:"varying float vL;varying vec3 vN,vV;void main(){vL=abs(position.x)/90.;vec4 w=modelMatrix*vec4(position,1.);vN=mat3(modelMatrix)*normal;vV=w.xyz-cameraPosition;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying float vL;varying vec3 vN,vV;uniform float uB;${Ui}void main(){float g=grain();float a=pow(abs(dot(normalize(vN),normalize(vV))),1.4);float b=pow(1.-vL,1.6)*a*uB;gl_FragColor=vec4(vec3(1.,.8,.42)*max(0.,b*(1.+g*.6)),1.);}`}),r=new Pt;for(let a of[Math.PI]){let o=new _t(n,s);o.rotation.y=a,r.add(o)}return r.position.y=8.95,r.rotation.z=-.05,i.add(r),i.userData={beams:r,uB:t},i}function ed(i){let e=new Pt;e.userData.r=[];for(let{pts:s,main:r}of i){let a=new Ti(s.map(p=>new P(p[0],.55,p[1]))),o=160,l=a.getLength(),c=[],h=[],d=[],u=[];for(let p=0;p<=o;p++){let m=a.getPointAt(p/o),y=a.getTangentAt(p/o);c.push(m.x,m.y,m.z,m.x,m.y,m.z),u.push(-y.z,y.x,y.z,-y.x),h.push(p/o*l,0,p/o*l,1),p<o&&d.push(p*2,p*2+1,p*2+2,p*2+1,p*2+3,p*2+2)}let f=new wt;f.setAttribute("position",new tt(c,3)),f.setAttribute("uv",new tt(h,2)),f.setAttribute("side",new tt(u,2)),f.setIndex(d);let g={uW:{value:.85},uDraw:{value:0},uOn:{value:1},uFlow:{value:1},uFade:{value:1}},S=new _t(f,new Ot({uniforms:{...Rt,...g,uLen:{value:l}},transparent:!0,side:Ht,depthWrite:!1,vertexShader:"varying vec2 vU;attribute vec2 side;uniform float uW;void main(){vU=uv;vec3 p=position;p.xz+=side*uW;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"varying vec2 vU;uniform float uFade,uTime,uDraw,uOn,uW,uFlow,uLen;void main(){float d=fract((vU.x-uTime*3.*uFlow)/(4.*max(1.,uW/1.1)));float a=smoothstep(.0,.04,d)*smoothstep(.62,.58,d);float e=smoothstep(.0,.12,vU.y)*smoothstep(1.,.88,vU.y);a*=step(vU.x,uDraw*uLen)*e;vec3 c=mix(vec3(.96,.93,.87),vec3(.88,.38,.24),uOn);gl_FragColor=vec4(c,a*mix(.75,1.,uOn)*uFade);}"}));S.renderOrder=3,S.frustumCulled=!1,e.add(S),e.userData.r.push({...g,main:r,curve:a,end:s[s.length-1]})}let t=i[0].pts,n={};return["can","usa","mex"].forEach((s,r)=>{n[s]=new Ti([...t,...i[r+1].pts.slice(1)].map(a=>new P(a[0],0,a[1])))}),e.userData.full=n,e}function td(){let i=new Pt,e=Ss(21),t=Bt();for(let[n,s,r,a]of[[-246,22,66,5],[-392,24,74,7],[-408,22,4,6],[-286,26,-112,8],[-352,22,134,6],[-276,22,128,6],[-22,17,-52,5],[30,22,40,5],[66,24,-40,6]]){let o=new dt;for(let c=0;c<6;c++){let h=a*(.45+e()*.4)*(1-Math.abs(c-2.5)*.14);o.add(new Kn(h,18,10,0,Math.PI*2,0,Math.PI/2).scale(1.15,.62,.9),"#fffaf0",(c-2.5)*a*.52,0,(e()-.5)*a*.5)}o.add(new mn(a*.2,a*.2,.01,8),"#fffaf0");let l=o.mesh(t);l.receiveShadow=!1,l.position.set(n,s,r),l.userData.x=n,i.add(l)}return i}var w2=i=>i.cyl(6.6,6.6,.9,F.ink,0,-.3,0,40).cyl(6.15,6.15,.25,F.cream,0,.6,0,40),Sr=(i,e,t,n,s,r)=>{let a=new P(...n),o=new P(...s),l=o.clone().sub(a),c=new mn(t,e,l.length(),20);c.applyQuaternion(new Dt().setFromUnitVectors(new P(0,1,0),l.normalize())),a.add(o).multiplyScalar(.5),i.add(c,r,a.x,a.y,a.z)},T2=[i=>{let e=[0,6,0];for(let[n,s]of[[-3,1.6],[2.6,2.4],[.4,-3.2]])i.beam(...e,n,.8,s,.42,"#6d4a38");let t=n=>[-4.6+n*9.2,5.2+n*3.1,.9-n*1.8];Sr(i,.7,.8,t(0),t(.28),F.ink),Sr(i,.95,1.05,t(.26),t(.6),F.red),Sr(i,1.25,1.35,t(.58),t(1),F.sun),Sr(i,1.5,1.5,t(.95),t(1.02),F.ink),Sr(i,1.2,1.2,t(1.01),t(1.03),F.glass),i.cyl(.7,.5,1,F.ink,0,5.6,0)},i=>{i.box(3,4,3,F.white,-3,.8,-.8).box(3.06,1.3,2.2,"#4a627f",-3,2.7,-.8).box(3.8,.5,3.8,F.red,-3,4.8,-.8),i.box(.8,3,.8,F.ink,-.3,.8,2.1);let e=.42;for(let t=0;t<7;t++){let n=.2+t*.92;i.at(-.3,3.3,2.1,0,1,s=>s.add(new en(.93,.5,.4),t%2?F.white:F.red,n*Math.cos(e),n*Math.sin(e),0,0,0,e))}i.box(3.4,1.5,1.6,F.teal,2.6,.8,-2.2).box(3.4,1.5,1.6,F.sun,2.3,2.3,-2.2)},i=>{i.at(0,.8,0,.25,1,e=>{e.box(6.4,8.2,.4,F.ink,0,0,-.1).box(5.8,7.5,.3,F.white,0,.3,.2),e.box(2.2,.8,.7,F.sun,0,7.6,.15);for(let n=0;n<4;n++)e.box(.7,.7,.12,n<3?F.teal:"#c9d0d6",-2,5.9-n*1.15,.38).box(2.9-n%2*.7,.34,.12,"#8b9aa8",.3-n%2*.35,6.08-n*1.15,.38);let t=new mn(1.05,1.05,.3,18);e.add(t,F.red,1.5,1.7,.45,Math.PI/2)})},i=>{for(let t=0;t<8;t++){let n=t%2?3:5.6,s=new Vt([new ue(0,-.95),new ue(n,0),new ue(0,.95)]),r=new nn(s,{depth:.18,bevelEnabled:!1});r.rotateX(-Math.PI/2),r.rotateY(t*Math.PI/4),i.add(r,t%2?"#a9b4bf":t?F.teal:F.red,0,.86+(t%2?0:.04),0)}i.cyl(.36,.36,8.4,F.ink,0,.8,0).cyl(.6,.1,.8,F.sun,0,9.1,0);let e=(t,n,s)=>{let r=new Vt([new ue(-1,-.75),new ue(3.6,-.75),new ue(4.6,0),new ue(3.6,.75),new ue(-1,.75)]),a=new nn(r,{depth:.35,bevelEnabled:!1});a.translate(0,0,.36),i.add(a,s,0,t,0,0,n)};e(7.6,.35,F.red),e(5.7,Math.PI+.5,F.cream)}];function nd(){let i=new Pt,e=Bt({});return i.userData.items=T2.map(t=>{let n=new dt;w2(n),t(n);let s=n.mesh(e);return s.scale.setScalar(.001),s.visible=!1,s.userData.s=0,i.add(s),s}),i}var ws=[{id:"start",top:"#22375c",mid:"#c26a50",hor:"#f2c394",sun:"#fbe6c4",sunAt:[1,.19,-.36],sunR:.17,rays:.12,glow:.85,light:[-.75,.55,.5],lt:"#ffe9cf",sd:"#5a5f80",fog:.0062,cloud:0,deep:"#14253f",sea:"#2a4a63",crest:"#efcda3",shal:"#5f8f96",night:.15,pos:[-21.7,1.6,8.9],look:[0,3.5,.3],rel:1,fov:40,sh:[-.235,.02,.03,.06],size:20,m:{pos:[-28.5,1.7,9.7],sunR:.12,sunAt:[1,.13,-.42]}},{id:"vertrek",top:"#508796",mid:"#9fbbb9",hor:"#f2e2c5",sun:"#fbf1d3",sunAt:[1,.3,-.5],sunR:.06,rays:0,glow:.8,light:[-.45,.75,.5],lt:"#fcf2df",sd:"#677c89",fog:.0035,cloud:1,deep:"#204d5b",sea:"#316b76",crest:"#e6f1e8",shal:"#89bdb3",night:0,pos:[-46,27,41],look:[16,0,-9],fov:36,sh:[-.21,0,0,-.16],size:75,m:{pos:[-62,40,52]}},{id:"mist",top:"#79878e",mid:"#9aa6aa",hor:"#cbd1ce",sun:"#dfe4df",sunAt:[-1,.25,.2],sunR:.05,rays:0,glow:.4,light:[-.5,.7,.4],lt:"#e5eae6",sd:"#829096",fog:.019,cloud:0,deep:"#4a5c65",sea:"#697c83",crest:"#d5dcda",shal:"#95aaa9",night:.1,pos:[26,9.2,9.9],look:[-20,2.6,-1],rel:1,fov:42,sh:[.25,.06,.04,-.2],size:32,m:{pos:[37.2,11.9,11.2],look:[-20,2.6,1.5]}},{id:"licht",top:"#192a3c",mid:"#2c4f5e",hor:"#d9b68f",sun:"#f8e0ad",sunAt:[-1,.06,-.75],sunR:.07,rays:.08,glow:.9,light:[-.6,.5,.55],lt:"#f9dbb4",sd:"#4c6071",fog:.0055,cloud:.3,deep:"#162a38",sea:"#274958",crest:"#e5ccaa",shal:"#4e7d81",night:.75,pos:[-97,4.6,34],look:[-131,5.6,-3],fov:42,sh:[.25,.17,.02,-.13],size:40,m:{pos:[-108,5,33]}},{id:"koers",top:"#2c4f78",mid:"#4f7699",hor:"#a9c3cd",sun:"#fcf4db",sunAt:[-.8,.5,-.4],sunR:.05,rays:0,glow:.5,light:[-.35,.8,.5],lt:"#fefaf1",sd:"#667a92",fog:.0023,cloud:.8,deep:"#23496f",sea:"#35648f",crest:"#ebf3f2",shal:"#7fb5bc",night:0,pos:[-128,66,78],look:[-236,-4,18],fov:40,sh:[.28,.1,.02,-.03],size:130,m:{pos:[-118,92,96]}},{id:"loods",top:"#40748d",mid:"#91b2b8",hor:"#efddbd",sun:"#fbeec8",sunAt:[-1,.14,.55],sunR:.08,rays:0,glow:1,light:[.35,.6,.75],lt:"#fcefd9",sd:"#677a89",fog:.0062,cloud:1,deep:"#1f4756",sea:"#2f6671",crest:"#f3e9d4",shal:"#86b8b2",night:0,pos:[16.1,3.2,22.9],look:[-3,3.4,-1],rel:1,fov:42,sh:[.25,.16,.02,-.14],size:32,m:{pos:[16.1,3.7,23.6]}},{id:"overzicht",top:"#345d8a",mid:"#86abc0",hor:"#d4e4e5",sun:"#fcf4db",sunAt:[-.8,.5,-.4],sunR:.05,rays:0,glow:.3,light:[-.5,.75,.35],lt:"#fefaf1",sd:"#63778f",fog:9e-4,cloud:0,deep:"#235171",sea:"#32688a",crest:"#ddebeb",shal:"#7ab3b9",night:0,pos:[-292,262,196],look:[-318,0,14],fov:40,sh:[-.17,0,0,-.19],size:170,m:{pos:[-300,450,285],look:[-324,0,12]}},{id:"canada",top:"#577e8f",mid:"#a2bbc0",hor:"#edf1e8",sun:"#fdfae8",sunAt:[.6,.35,-.8],sunR:.05,rays:0,glow:.5,light:[-.6,.55,.5],lt:"#fafaef",sd:"#597183",fog:.0024,cloud:.9,deep:"#1f4454",sea:"#2c5f6d",crest:"#e9f1ee",shal:"#89b6b4",night:0,pos:[-258,88,78],look:[-285,0,-20],fov:40,sh:[-.17,.02,0,-.17],size:95,m:{pos:[-250,128,104],look:[-290,0,-18]}},{id:"vs",top:"#477896",mid:"#9fbabd",hor:"#f0e2bf",sun:"#faf0c5",sunAt:[-.7,.3,-.7],sunR:.06,rays:0,glow:.9,light:[.6,.55,.5],lt:"#fcf3d9",sd:"#7b7586",fog:.002,cloud:.9,deep:"#23526b",sea:"#336f85",crest:"#efefe0",shal:"#8abbb9",night:0,pos:[-298,108,148],look:[-309,0,30],fov:42,sh:[-.17,.02,0,-.17],size:95,m:{pos:[-292,138,176],look:[-308,0,34]}},{id:"mexico",top:"#8d4a48",mid:"#d69372",hor:"#f1d3a4",sun:"#faedbd",sunAt:[-.35,.2,-1],sunR:.1,rays:.08,glow:1,light:[-.65,.5,.45],lt:"#fae8c4",sd:"#755c72",fog:.0042,cloud:0,deep:"#215964",sea:"#2c787a",crest:"#f2e5ca",shal:"#9ecdbc",night:.1,pos:[-298,46,146],look:[-329,0,85],fov:42,sh:[-.17,.02,0,-.17],size:75,m:{pos:[-292,50,160],look:[-330,0,84]}},{id:"demo",top:"#1b2a49",mid:"#35507a",hor:"#8fa6bd",sun:"#fbe6c4",sunAt:[-.8,.5,-.4],sunR:.02,rays:0,glow:.1,light:[-.5,.75,.35],lt:"#f4f1ea",sd:"#4d6288",fog:4e-4,cloud:0,deep:"#1c3157",sea:"#27436e",crest:"#7f9abb",shal:"#4d7295",night:.1,pos:[-150,590,400],look:[-156,0,12],fov:36,sh:[-.23,0,0,-.2],size:330,m:{pos:[-165,950,560],look:[-172,0,12]}},{id:"samen",top:"#172645",mid:"#6a4457",hor:"#e59468",sun:"#fbd3a2",sunAt:[-.8,.13,-.62],sunR:.15,rays:.1,glow:1,light:[.7,.5,.55],lt:"#f7caa2",sd:"#42435a",fog:.0062,cloud:0,deep:"#141d2c",sea:"#253648",crest:"#e4b28d",shal:"#3f5662",night:.8,pos:[21.1,5,18.6],look:[0,3.2,0],rel:1,fov:42,sh:[-.19,0,.02,-.27],size:24,m:{pos:[33.5,6.5,28.5]}},{id:"aanbod",top:"#101625",mid:"#1c283c",hor:"#354e62",sun:"#fbeed0",sunAt:[-.9,.42,.3],sunR:.035,rays:0,glow:.45,light:[.3,.8,.45],lt:"#adc0dc",sd:"#353f58",fog:.008,cloud:.5,deep:"#0f1624",sea:"#1c2b3d",crest:"#9bb2c0",shal:"#354e62",night:1,pos:[42.2,28.1,37.2],look:[-4,1,0],rel:1,fov:44,sh:[0,.62,0,.5],size:34},{id:"aan-boord",top:"#152544",mid:"#3a5474",hor:"#eab183",sun:"#f9e1b4",sunAt:[-1,.14,.5],sunR:.15,rays:.1,glow:1,light:[.7,.5,-.6],lt:"#f8d3ab",sd:"#484c65",fog:.0062,cloud:0,deep:"#152032",sea:"#273e52",crest:"#e9c5a2",shal:"#3f5662",night:1,pos:[21.1,1.5,-10.2],look:[0,3.4,0],rel:1,fov:42,sh:[-.2,.02,0,-.27],size:22,m:{pos:[36,2.4,-14.9],sunR:.14}}],Vo=[[-37,-1],[-46,0],[-92,4],[-118,9],[-142,10],[-226,23],[-233,25],[-233,25],[-236,40],[-300,95],[-60,4],[-190,56],[-176,48],[-160,40]],Ac=[1,1,1,1,1,1.04,1.04,1.04,1.45,1.12,1,2,2,2].map(i=>i*Math.PI),br={can:[[-150,10],[-176,6],[-200,-2],[-215,-5],[-221.5,-8]],usa:[[-150,10],[-182,17],[-214,25],[-236,23],[-246,17.5]],mex:[[-150,10],[-190,34],[-224,62],[-246,82],[-262,92],[-284,88],[-303,95],[-315,104.5]],nl:[[-3,2],[-50,3],[-100,8],[-150,10]]};var Gn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),gt=(i,e,t)=>i+(e-i)*t,zt=(i,e,t)=>(t=Gn((t-i)/(e-i)),t*t*(3-2*t)),Go={top:"uTop",mid:"uMid",hor:"uHor",sun:"uSun",lt:"uLight",sd:"uShade",deep:"uDeep",sea:"uSea",crest:"uCrest",shal:"uShal"},wr={fog:"uFog",night:"uNight",cloud:"uCloud",rays:"uRays",glow:"uGlow",sunR:"uSunR"},id=i=>new Promise((e,t)=>new ir().load(i,n=>{n.generateMipmaps=!1,n.minFilter=kt,e(n)},void 0,t)),sd=(i,e,t,n,s)=>.5*(2*e+(t-i)*s+(2*i-5*e+4*t-n)*s*s+(3*e-i-3*t+n)*s*s*s);async function sx(i,{base:e="/assets/getekend/",logo:t="/assets/logo.svg",small:n=!1,reduced:s=!1}={}){let r=new Oo({canvas:i,antialias:!0,powerPreference:"high-performance"});r.outputColorSpace=wi,r.shadowMap.enabled=!0,r.shadowMap.type=Ri;let a=new Image;a.src=t;let[o,l]=await Promise.all([id(e+"coast-na.png"),id(e+"coast-nl.png"),a.decode().catch(()=>{})]),c={na:{tex:o,box:Vn.boxNA},nl:{tex:l,box:Vn.boxNL}},h=new zs,d=new Kt(40,1,.3,1600),u=new ar("#fff",Math.PI);u.castShadow=!0,u.shadow.mapSize.setScalar(n?1024:2048),u.shadow.bias=-6e-4,u.shadow.normalBias=.04,h.add(u,u.target);let f=()=>new Promise(Se=>setTimeout(Se));h.add(Hu());let g=Gu(c,n);h.add(g),await f();let S=Yu(a.width?a:null);h.add(S),await f();let p=Ku(c,n);h.add(p.group),await f();let m=Qu(),y=ju(),T=Zu(),b=td();y.position.set(-143,0,-12),h.add(m.mesh,y,T,b);let R=ed([{pts:br.nl,main:!0},{pts:br.can},{pts:br.usa},{pts:br.mex}]);h.add(R);let w=nd();h.add(w);let _=1,x=1,I=!1,C=1,E={p:0,lands:p,bergs:m,cam:d,rd:r,scene:h,pick:null,dir:1,mouse:[0,0],renderer:r},O=[0,0];E.places=Vn.places,E.vec=(Se,B,H)=>new P(Se,B,H),E.size=(Se,B,H)=>{_=Se,x=B,C=H,I=Se/B<.8,r.setPixelRatio(H),r.setSize(Se,B,!1),Rt.uPx.value=Math.max(1,Math.round(H*.9))};let N=new $e,k=new $e,G=new P,$=new P,z=new P,se=new P,K=Se=>{let B=ws[Gn(Se,0,ws.length-1)];return I&&B.m?{...B,...B.m}:B},ae=Se=>{let B=Gn(Math.floor(Se),0,Vo.length-2),H=Gn(Se-B),ce=ne=>Vo[Gn(ne,0,Vo.length-1)];return[0,1].map(ne=>sd(ce(B-1)[ne],ce(B)[ne],ce(B+1)[ne],ce(B+2)[ne],H))},ge=ws.find(Se=>Se.id==="demo"),Ee=0,ke=new P,Q=new P,_e=new P,Y=new P,te=new P;E.demo={on:!1,c:"mex",s:"agri",dir:1,phase:"kies",t:0,focus:null},E.STOPS=[.1,.31,.52,.73,1];let Z=new P(Vn.places.nld.rotterdam[0],2,Vn.places.nld.rotterdam[1]);E.stop=(Se,B=new P)=>{let H=E.demo,ce=R.userData.full[H.c];if(Se===4)return H.dir>0?B.copy(p.countries[H.c].marks[H.s].g.position).setY(4):B.copy(Z);let ne=E.STOPS[Se];return ce.getPointAt(H.dir>0?ne:1-ne,B)};let pe=(Se,B)=>Math.max(B,Se/.65*x/(_*(1-2*Math.abs(I?0:E.demo.shift||0)))),Be=new P(.01,.84,.545).normalize(),Te=[-1,1,-1,1];E.piece=(Se,B=new P)=>{if(E.stop(Se,B),Se===4)return B;let H=E.demo,ce=E.STOPS[Se];R.userData.full[H.c].getTangentAt(H.dir>0?ce:1-ce,te);let ne=Math.sign(te.x)*Te[Se]*(6+7*(H.ps||1));return B.x+=-te.z*ne,B.z+=te.x*ne,B};let Ve=(Se,B)=>{let H=E.demo,ce=R.userData.full[H.c],ne=I?{...ge,...ge.m}:ge;if(H.phase==="vaar"){let Fe=H.dir>0?H.t:1-H.t;ce.getPointAt(Gn(Fe),_e),ce.getTangentAt(Gn(Fe),te).multiplyScalar(H.dir),Q.copy(_e).addScaledVector(te,I?6:14),ke.copy(_e).addScaledVector(te,I?-78:-58),ke.y=I?104:62,ke.z+=30}else if(H.phase==="plan"&&H.focus!=null){E.piece(H.focus,Q),H.focus<4&&(Q.y=5);let Fe=H.focus===4?.8:.82;ke.copy(Q).add(_e.set(14,52,56).multiplyScalar(Fe*(I?1.2:1)))}else H.phase==="plan"?(ce.getPointAt(0,_e),ce.getPointAt(1,Y),Q.copy(_e).lerp(Y,.5),Q.z+=H.c==="mex"?-8:4,ke.copy(Q).addScaledVector(Be,pe(Math.abs(_e.x-Y.x)+(I?56:96),380))):(Q.set(I?-170:-172,0,22),ke.copy(Q).addScaledVector(Be,pe(I?372:425,560)));let me=B?1:1-Math.exp(-Se*(H.phase==="vaar"?3.2:2.1));H.pos=(H.pos||ke.clone()).lerp(ke,me),H.look=(H.look||Q.clone()).lerp(Q,me)};return E.frame=(Se,B)=>{Ee=s?+E.demo.on:Gn(Ee+(E.demo.on?B*1.1:-B*1.6));let H=zt(0,1,Ee),ce=1-Math.exp(-B*3);(E.demo.on||Ee)&&Ve(B,s||!E.demo.pos),!Ee&&!E.demo.on&&(E.demo.pos=E.demo.look=null);let ne=Gn(E.p,0,ws.length-1),me=Math.min(Math.floor(ne),ws.length-2),Fe=ne-me,De=zt(0,1,Fe),We=K(me),Je=K(me+1),je=s?0:Se;Rt.uTime.value=je,Rt.uSeed.value=s?0:Math.floor(Se*8)%7*1.37;for(let V in Go)Rt[Go[V]].value.copy(N.set(We[V])).lerp(k.set(Je[V]),De);for(let V in wr)Rt[wr[V]].value=gt(We[V],Je[V],De);if(Rt.uSunDir.value.set(...We.sunAt).normalize().lerp(G.set(...Je.sunAt).normalize(),De),Rt.uSunDir.value.lengthSq()<.05&&(Rt.uSunDir.value.y+=.4),Rt.uSunDir.value.normalize(),H){for(let V in Go)Rt[Go[V]].value.lerp(N.set(ge[V]),H);for(let V in wr)Rt[wr[V]].value=gt(Rt[wr[V]].value,V==="fog"?ge.fog*Math.min(1,480/E.demo.pos.distanceTo(E.demo.look)):ge[V],H)}let[D,yt]=ae(ne),Qe=gt(Ac[me],Ac[me+1],De),ct=je,ye=ne>9.3&&ne<10.6?1+3*zt(9.4,9.9,ne)*(1-zt(10.1,10.5,ne)):1;if(H>.3){let V=E.demo,oe=R.userData.full[V.c],fe=V.phase==="kies"?.04:V.phase==="plan"?.97:Gn(V.t,.01,.985),Ce=V.dir>0?fe:1-fe;oe.getPointAt(Ce,_e),oe.getTangentAt(Ce,te).multiplyScalar(V.dir),D=_e.x,yt=_e.z,Qe=Math.atan2(-te.z,te.x);let le=V.phase==="vaar"?1.5:V.phase==="plan"&&V.focus!=null?1.1:3.6;V.big=gt(V.big||le,le,ce*.8),ye=V.big}S.scale.setScalar(ye),Ms.uShipS.value=ye,S.position.set(D,Math.sin(ct*.8)*.07,yt),S.rotation.set(Math.sin(ct*.55)*.012,Qe,Math.sin(ct*.7)*.009,"YXZ"),Ms.uShip.value.set(D,yt,Math.cos(Qe),-Math.sin(Qe)),Ms.uWake.value=1-zt(5.3,6,ne)*(1-zt(7.4,7.9,ne)),S.userData.bow.visible=Ms.uWake.value>.2;let xt=(V,oe)=>{let fe=K(V),Ce=fe.rel?1:0;return[fe[oe][0]+Ce*D,fe[oe][1],fe[oe][2]+Ce*yt]},He=Fe<.5?4*Fe*Fe*Fe:1-Math.pow(-2*Fe+2,3)/2,Xe=gt(Fe,He,.75),A=V=>{let oe=xt(me-1,V),fe=xt(me,V),Ce=xt(me+1,V),le=xt(me+2,V);return[0,1,2].map(ze=>gt(gt(fe[ze],Ce[ze],Xe),sd(oe[ze],fe[ze],Ce[ze],le[ze],Xe),.3))};z.set(...A("pos")),$.set(...A("look")),H&&(z.lerp(E.demo.pos,H),$.lerp(E.demo.look,H)),z.y=Math.max(z.y,1.1);let v=1-Math.exp(-B*3);O[0]+=(E.mouse[0]-O[0])*v,O[1]+=(E.mouse[1]-O[1])*v;let W=z.distanceTo($);if(s||(G.subVectors(z,$).applyAxisAngle(jt.DEFAULT_UP,-O[0]*.07+Math.sin(Se*.13)*.012),z.copy($).add(G),z.y=Math.max(1,z.y+(O[1]*.03+Math.sin(Se*.21)*.006)*W)),E.pick){let V=p.countries[E.pick.c].marks[E.pick.s].g;E.zoom=Math.min(1,(E.zoom||0)+B*1.1),E.zp=V.position}else E.zoom=Math.max(0,(E.zoom||0)-B*1.4);if(E.zoom>0&&E.zp){let V=zt(0,1,E.zoom);G.copy(E.zp),se.subVectors(z,$).multiplyScalar(I?.5:.42).add(G),z.lerp(se,V),$.lerp(G,V)}d.fov=gt(gt(We.fov,Je.fov,De),ge.fov,H),I&&(d.fov*=1.08),d.aspect=_/x,d.position.copy(z);let de=We.sh,re=Je.sh,xe=I?2:0,Me=gt(de[xe],re[xe],De),ee=gt(de[xe+1],re[xe+1],De);E.zoom&&I&&(ee=gt(ee,-.2,zt(0,1,E.zoom))),Me=gt(Me,I?0:E.demo.shift||0,H),ee=gt(ee,I?-.25:0,H),d.setViewOffset(_,x,Me*_,-ee*x,_,x),d.lookAt($),d.updateMatrixWorld();let ie=E.demo.phase==="vaar"?90:E.demo.focus!=null?70:330,ve=gt(gt(gt(We.size,Je.size,De),ie,H),34,zt(0,1,E.zoom||0)*(We.size>40?1:0)),Pe=u.shadow.camera;G.set(...We.light).normalize().lerp(se.set(...Je.light).normalize(),De).normalize(),se.copy($),ve<60&&se.lerp(z,.15),se.y=0,u.target.position.copy(se),u.position.copy(se).addScaledVector(G,ve*2+30),Pe.left=Pe.bottom=-ve,Pe.right=Pe.top=ve,Pe.near=1,Pe.far=ve*4+80,Pe.updateProjectionMatrix(),g.position.set(gt(z.x,$.x,.25),0,gt(z.z,$.z,.25)),p.tick(je),y.userData.uB.value=zt(1.9,2.6,ne)*(1-zt(3.45,3.9,ne))*.5,y.userData.beams.visible=y.userData.uB.value>.01,y.userData.beams.rotation.y=.66+Math.sin(je*.35)*.4;let L=zt(4.3,5,ne);T.visible=ne>4.1&&ne<6.4&&!H,T.position.set(D-9+L*9.6,.12+Math.sin(ct*1.4)*.08,yt+14-L*7),T.rotation.set(Math.sin(ct*1.2)*.04,Math.PI+.7-L*.3,Math.sin(ct*1.7)*.05,"YXZ"),y.visible=!H&&ne<6;let j=ne>5.4?{7:1,8:2,9:3}[Math.round(ne)]:0;{let V=E.demo,oe=V.focus!=null||V.phase==="vaar"?1:I?3.4:2.7;V.ps=gt(V.ps||oe,oe,ce);let fe=!H&&Math.abs(ne-10)<.42;w.visible=H>.4||fe,w.userData.items.forEach((Ce,le)=>{let ze=fe||H>.4&&!V.compare&&(V.phase==="plan"||V.phase==="vaar"&&V.t>E.STOPS[le]-.06);Ce.userData.s=s?+ze:gt(Ce.userData.s,+ze,1-Math.exp(-B*5));let Le=Ce.userData.s;Ce.visible=Le>.01,Ce.visible&&(E.piece(le,Ce.position),Ce.position.y=Math.sin(je*1.3+le*2)*.18-(1-Le)*6,Ce.scale.setScalar(Math.max(.01,V.ps*Le)),Ce.rotation.y=.1+Math.sin(je*.5+le)*.07)})}R.visible=ne>3.3&&ne<10.6||H>0,R.userData.r.forEach((V,oe)=>{if(V.uDraw.value=oe?zt(3.3+oe*.08,3.75+oe*.08,ne):ne>5.5?1:0,V.uW.value=gt(ne>9.4?gt(.85,2.3,zt(9.4,9.9,ne)):.85,E.demo.phase==="vaar"||E.demo.focus!=null?1:2.1,H),V.uFade.value=ne>9.5?1-zt(10.2,10.6,ne):ne<4.7?1-zt(4.25,4.6,ne):zt(5.4,5.9,ne),H){let fe=E.demo,Ce=oe===0||["","can","usa","mex"][oe]===fe.c;V.uDraw.value=1,V.uFade.value=gt(V.uFade.value,1,H),fe["f"+oe]=gt(fe["f"+oe]??1,Ce?1:fe.phase==="kies"||fe.compare?.55:0,v),V.uFade.value*=gt(1,fe["f"+oe],H),V.uOn.value+=(+Ce-V.uOn.value)*v,V.uFlow.value+=(fe.dir-V.uFlow.value)*v;return}V.uFlow.value+=(E.dir-V.uFlow.value)*v,V.uOn.value+=((!j&&oe!==0||j===oe?1:0)-V.uOn.value)*v}),b.children.forEach((V,oe)=>{V.position.x=V.userData.x+Math.sin(je*.02+oe)*6}),b.visible=ne>.4&&ne<1.7||ne>3.55&&ne<4.5||ne>5.4&&ne<9.5,H&&(b.visible=!1),m.mesh.visible=ne>1&&ne<3.94&&!H,m.mesh.position.y=-9*zt(3.4,3.95,ne);let he=H>.5?E.demo.phase==="kies"||E.demo.compare?null:E.demo.c:ne>6.45&&ne<9.5?["can","usa","mex"][Math.round(ne)-7]:null;for(let V of["can","usa","mex"]){let oe=p.countries[V],fe=!he||he===V||E.hover===V,Ce=fe?0:.8;oe.dim=gt(oe.dim??0,Ce,v),oe.mats.forEach(ze=>{ze.userData.u.uDim.value=oe.dim});let le=E.hover===V||he===V?H>.5?2.2:.9:H>.5&&E.demo.c===V?2.2:0;oe.up=gt(oe.up??0,le,v),oe.g.position.y=oe.up;for(let ze in oe.marks){let Le=oe.marks[ze],Ae=H>.5?E.demo.c===V&&E.demo.s===ze?E.demo.phase==="plan"&&E.demo.focus===4?1.2:4:0:E.pick&&E.pick.c===V&&E.pick.s===ze?1:E.hot===V+ze?.5:0;Le.pop=gt(Le.pop,Ae,v*1.3),Le.g.scale.setScalar(Le.base*(1+Le.pop*.38)),Le.mt.userData.u.uPop.value=Le.pop}}r.render(h,d)},E.project=(Se,B={})=>(G.copy(Se).project(d),B.x=(G.x*.5+.5)*_,B.y=(-G.y*.5+.5)*x,B.on=G.z<1&&Math.abs(G.x)<1.05&&Math.abs(G.y)<1.05,B),E}export{sx as createWorld};
/*! For license information please see world-RAM7ZPRC.js.LEGAL.txt */
