(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Ya="180",ac=0,po=1,oc=2,bl=1,wl=2,kn=3,ni=0,sn=1,zt=2,Vn=0,bi=1,on=2,mo=3,go=4,lc=5,Si=100,cc=101,hc=102,uc=103,fc=104,dc=200,pc=201,mc=202,gc=203,ia=204,sa=205,_c=206,vc=207,Sc=208,Mc=209,xc=210,yc=211,bc=212,wc=213,Ec=214,ra=0,aa=1,oa=2,Zi=3,la=4,ca=5,ha=6,ua=7,Ka=0,Tc=1,Ac=2,ti=0,Rc=1,Cc=2,Pc=3,El=4,Lc=5,Dc=6,Ic=7,Tl=300,$i=301,ji=302,fa=303,da=304,mr=306,vs=1e3,yi=1001,pa=1002,Cn=1003,Uc=1004,Ps=1005,Sn=1006,vr=1007,Jn=1008,Un=1009,Al=1010,Rl=1011,Ss=1012,Za=1013,wi=1014,Gn=1015,Wn=1016,$a=1017,ja=1018,Ms=1020,Cl=35902,Pl=35899,Ll=1021,Dl=1022,Rn=1023,xs=1026,ys=1027,Il=1028,Ja=1029,Ul=1030,Qa=1031,eo=1033,ir=33776,sr=33777,rr=33778,ar=33779,ma=35840,ga=35841,_a=35842,va=35843,Sa=36196,Ma=37492,xa=37496,ya=37808,ba=37809,wa=37810,Ea=37811,Ta=37812,Aa=37813,Ra=37814,Ca=37815,Pa=37816,La=37817,Da=37818,Ia=37819,Ua=37820,Na=37821,Fa=36492,Oa=36494,Ba=36495,za=36283,ka=36284,Ha=36285,Ga=36286,Nc=3200,Fc=3201,to=0,Oc=1,Hn="",ln="srgb",Ji="srgb-linear",cr="linear",Et="srgb",Ai=7680,_o=519,Bc=512,zc=513,kc=514,Nl=515,Hc=516,Gc=517,Vc=518,Wc=519,vo=35044,So="300 es",In=2e3,hr=2001;class ns{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Mo=1234567;const ps=Math.PI/180,bs=180/Math.PI;function is(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]).toLowerCase()}function ut(n,e,t){return Math.max(e,Math.min(t,n))}function no(n,e){return(n%e+e)%e}function Xc(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function qc(n,e,t){return n!==e?(t-n)/(e-n):0}function ms(n,e,t){return(1-t)*n+t*e}function Yc(n,e,t,i){return ms(n,e,1-Math.exp(-t*i))}function Kc(n,e=1){return e-Math.abs(no(n,e*2)-e)}function Zc(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function $c(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function jc(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Jc(n,e){return n+Math.random()*(e-n)}function Qc(n){return n*(.5-Math.random())}function eh(n){n!==void 0&&(Mo=n);let e=Mo+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function th(n){return n*ps}function nh(n){return n*bs}function ih(n){return(n&n-1)===0&&n!==0}function sh(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function rh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ah(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),d=r((e-i)/2),p=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*d,l*p,o*c);break;case"YZY":n.set(l*p,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*p,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function en(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const jt={DEG2RAD:ps,RAD2DEG:bs,generateUUID:is,clamp:ut,euclideanModulo:no,mapLinear:Xc,inverseLerp:qc,lerp:ms,damp:Yc,pingpong:Kc,smoothstep:Zc,smootherstep:$c,randInt:jc,randFloat:Jc,randFloatSpread:Qc,seededRandom:eh,degToRad:th,radToDeg:nh,isPowerOfTwo:ih,ceilPowerOfTwo:sh,floorPowerOfTwo:rh,setQuaternionFromProperEuler:ah,normalize:en,denormalize:Gi};class Qe{constructor(e=0,t=0){Qe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Es{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3];const p=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=p,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(d!==_||l!==p||c!==f||h!==g){let m=1-o;const u=l*p+c*f+h*g+d*_,w=u>=0?1:-1,T=1-u*u;if(T>Number.EPSILON){const I=Math.sqrt(T),P=Math.atan2(I,u*w);m=Math.sin(m*P)/I,o=Math.sin(o*P)/I}const E=o*w;if(l=l*m+p*E,c=c*m+f*E,h=h*m+g*E,d=d*m+_*E,m===1-o){const I=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=I,c*=I,h*=I,d*=I}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],p=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*f-c*p,e[t+1]=l*g+h*p+c*d-o*f,e[t+2]=c*g+h*f+o*p-l*d,e[t+3]=h*g-o*d-l*p-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),p=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*h*d+c*f*g,this._y=c*f*d-p*h*g,this._z=c*h*g+p*f*d,this._w=c*h*d-p*f*g;break;case"YXZ":this._x=p*h*d+c*f*g,this._y=c*f*d-p*h*g,this._z=c*h*g-p*f*d,this._w=c*h*d+p*f*g;break;case"ZXY":this._x=p*h*d-c*f*g,this._y=c*f*d+p*h*g,this._z=c*h*g+p*f*d,this._w=c*h*d-p*f*g;break;case"ZYX":this._x=p*h*d-c*f*g,this._y=c*f*d+p*h*g,this._z=c*h*g-p*f*d,this._w=c*h*d+p*f*g;break;case"YZX":this._x=p*h*d+c*f*g,this._y=c*f*d+p*h*g,this._z=c*h*g-p*f*d,this._w=c*h*d-p*f*g;break;case"XZY":this._x=p*h*d-c*f*g,this._y=c*f*d-p*h*g,this._z=c*h*g+p*f*d,this._w=c*h*d+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],p=i+o+d;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=a*d+this._w*p,this._x=i*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,i=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Sr.copy(this).projectOnVector(e),this.sub(Sr)}reflect(e){return this.sub(Sr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sr=new O,xo=new Es;class rt{constructor(e,t,i,s,r,a,o,l,c){rt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],p=i[2],f=i[5],g=i[8],_=s[0],m=s[3],u=s[6],w=s[1],T=s[4],E=s[7],I=s[2],P=s[5],F=s[8];return r[0]=a*_+o*w+l*I,r[3]=a*m+o*T+l*P,r[6]=a*u+o*E+l*F,r[1]=c*_+h*w+d*I,r[4]=c*m+h*T+d*P,r[7]=c*u+h*E+d*F,r[2]=p*_+f*w+g*I,r[5]=p*m+f*T+g*P,r[8]=p*u+f*E+g*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,p=o*l-h*r,f=c*r-a*l,g=t*d+i*p+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=p*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Mr.makeScale(e,t)),this}rotate(e){return this.premultiply(Mr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Mr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Mr=new rt;function Fl(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ur(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function oh(){const n=ur("canvas");return n.style.display="block",n}const yo={};function ws(n){n in yo||(yo[n]=!0,console.warn(n))}function lh(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const bo=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wo=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ch(){const n={enabled:!0,workingColorSpace:Ji,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Et&&(s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Et&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ws("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ws("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ji]:{primaries:e,whitePoint:i,transfer:cr,toXYZ:bo,fromXYZ:wo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:bo,fromXYZ:wo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),n}const Mt=ch();function Xn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function qi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ri;class hh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ri===void 0&&(Ri=ur("canvas")),Ri.width=e.width,Ri.height=e.height;const s=Ri.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ri}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ur("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Xn(t[i]/255)*255):t[i]=Xn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let uh=0;class io{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:uh++}),this.uuid=is(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xr(s[a].image)):r.push(xr(s[a]))}else r=xr(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function xr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let fh=0;const yr=new O;class rn extends ns{constructor(e=rn.DEFAULT_IMAGE,t=rn.DEFAULT_MAPPING,i=yi,s=yi,r=Sn,a=Jn,o=Rn,l=Un,c=rn.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fh++}),this.uuid=is(),this.name="",this.source=new io(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yr).x}get height(){return this.source.getSize(yr).y}get depth(){return this.source.getSize(yr).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vs:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vs:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Tl;rn.DEFAULT_ANISOTROPY=1;class Ot{constructor(e=0,t=0,i=0,s=1){Ot.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],h=l[4],d=l[8],p=l[1],f=l[5],g=l[9],_=l[2],m=l[6],u=l[10];if(Math.abs(h-p)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,E=(f+1)/2,I=(u+1)/2,P=(h+p)/4,F=(d+_)/4,H=(g+m)/4;return T>E&&T>I?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=P/i,r=F/i):E>I?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=P/s,r=H/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=F/r,s=H/r),this.set(i,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(p-h)*(p-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(d-_)/w,this.z=(p-h)/w,this.w=Math.acos((c+f+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dh extends ns{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new rn(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new io(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pn extends dh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ol extends rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ph extends rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ts{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ls.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ls.copy(i.boundingBox)),Ls.applyMatrix4(e.matrixWorld),this.union(Ls)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(as),Ds.subVectors(this.max,as),Ci.subVectors(e.a,as),Pi.subVectors(e.b,as),Li.subVectors(e.c,as),qn.subVectors(Pi,Ci),Yn.subVectors(Li,Pi),ci.subVectors(Ci,Li);let t=[0,-qn.z,qn.y,0,-Yn.z,Yn.y,0,-ci.z,ci.y,qn.z,0,-qn.x,Yn.z,0,-Yn.x,ci.z,0,-ci.x,-qn.y,qn.x,0,-Yn.y,Yn.x,0,-ci.y,ci.x,0];return!br(t,Ci,Pi,Li,Ds)||(t=[1,0,0,0,1,0,0,0,1],!br(t,Ci,Pi,Li,Ds))?!1:(Is.crossVectors(qn,Yn),t=[Is.x,Is.y,Is.z],br(t,Ci,Pi,Li,Ds))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Nn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Nn=[new O,new O,new O,new O,new O,new O,new O,new O],xn=new O,Ls=new Ts,Ci=new O,Pi=new O,Li=new O,qn=new O,Yn=new O,ci=new O,as=new O,Ds=new O,Is=new O,hi=new O;function br(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){hi.fromArray(n,r);const o=s.x*Math.abs(hi.x)+s.y*Math.abs(hi.y)+s.z*Math.abs(hi.z),l=e.dot(hi),c=t.dot(hi),h=i.dot(hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const mh=new Ts,os=new O,wr=new O;class As{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):mh.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;os.subVectors(e,this.center);const t=os.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(os,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(os.copy(e.center).add(wr)),this.expandByPoint(os.copy(e.center).sub(wr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Fn=new O,Er=new O,Us=new O,Kn=new O,Tr=new O,Ns=new O,Ar=new O;class so{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fn.copy(this.origin).addScaledVector(this.direction,t),Fn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Er.copy(e).add(t).multiplyScalar(.5),Us.copy(t).sub(e).normalize(),Kn.copy(this.origin).sub(Er);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Us),o=Kn.dot(this.direction),l=-Kn.dot(Us),c=Kn.lengthSq(),h=Math.abs(1-a*a);let d,p,f,g;if(h>0)if(d=a*l-o,p=a*o-l,g=r*h,d>=0)if(p>=-g)if(p<=g){const _=1/h;d*=_,p*=_,f=d*(d+a*p+2*o)+p*(a*d+p+2*l)+c}else p=r,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*l)+c;else p<=-g?(d=Math.max(0,-(-a*r+o)),p=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+p*(p+2*l)+c):p<=g?(d=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(d=Math.max(0,-(a*r+o)),p=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+p*(p+2*l)+c);else p=a>0?-r:r,d=Math.max(0,-(a*p+o)),f=-d*d+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Er).addScaledVector(Us,p),f}intersectSphere(e,t){Fn.subVectors(e.center,this.origin);const i=Fn.dot(this.direction),s=Fn.dot(Fn)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-p.z)*d,l=(e.max.z-p.z)*d):(o=(e.max.z-p.z)*d,l=(e.min.z-p.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Fn)!==null}intersectTriangle(e,t,i,s,r){Tr.subVectors(t,e),Ns.subVectors(i,e),Ar.crossVectors(Tr,Ns);let a=this.direction.dot(Ar),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Kn.subVectors(this.origin,e);const l=o*this.direction.dot(Ns.crossVectors(Kn,Ns));if(l<0)return null;const c=o*this.direction.dot(Tr.cross(Kn));if(c<0||l+c>a)return null;const h=-o*Kn.dot(Ar);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Dt{constructor(e,t,i,s,r,a,o,l,c,h,d,p,f,g,_,m){Dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,d,p,f,g,_,m)}set(e,t,i,s,r,a,o,l,c,h,d,p,f,g,_,m){const u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=p,u[3]=f,u[7]=g,u[11]=_,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Di.setFromMatrixColumn(e,0).length(),r=1/Di.setFromMatrixColumn(e,1).length(),a=1/Di.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const p=a*h,f=a*d,g=o*h,_=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=p-_*c,t[9]=-o*l,t[2]=_-p*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const p=l*h,f=l*d,g=c*h,_=c*d;t[0]=p+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=_+p*o,t[10]=a*l}else if(e.order==="ZXY"){const p=l*h,f=l*d,g=c*h,_=c*d;t[0]=p-_*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=_-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const p=a*h,f=a*d,g=o*h,_=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=p*c+_,t[1]=l*d,t[5]=_*c+p,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const p=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-p*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=p-_*d}else if(e.order==="XZY"){const p=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=p*d+_,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=_*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gh,e,_h)}lookAt(e,t,i){const s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Zn.crossVectors(i,fn),Zn.lengthSq()===0&&(Math.abs(i.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Zn.crossVectors(i,fn)),Zn.normalize(),Fs.crossVectors(fn,Zn),s[0]=Zn.x,s[4]=Fs.x,s[8]=fn.x,s[1]=Zn.y,s[5]=Fs.y,s[9]=fn.y,s[2]=Zn.z,s[6]=Fs.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],p=i[9],f=i[13],g=i[2],_=i[6],m=i[10],u=i[14],w=i[3],T=i[7],E=i[11],I=i[15],P=s[0],F=s[4],H=s[8],b=s[12],y=s[1],C=s[5],V=s[9],K=s[13],G=s[2],te=s[6],ne=s[10],le=s[14],J=s[3],ue=s[7],Te=s[11],_e=s[15];return r[0]=a*P+o*y+l*G+c*J,r[4]=a*F+o*C+l*te+c*ue,r[8]=a*H+o*V+l*ne+c*Te,r[12]=a*b+o*K+l*le+c*_e,r[1]=h*P+d*y+p*G+f*J,r[5]=h*F+d*C+p*te+f*ue,r[9]=h*H+d*V+p*ne+f*Te,r[13]=h*b+d*K+p*le+f*_e,r[2]=g*P+_*y+m*G+u*J,r[6]=g*F+_*C+m*te+u*ue,r[10]=g*H+_*V+m*ne+u*Te,r[14]=g*b+_*K+m*le+u*_e,r[3]=w*P+T*y+E*G+I*J,r[7]=w*F+T*C+E*te+I*ue,r[11]=w*H+T*V+E*ne+I*Te,r[15]=w*b+T*K+E*le+I*_e,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],p=e[10],f=e[14],g=e[3],_=e[7],m=e[11],u=e[15];return g*(+r*l*d-s*c*d-r*o*p+i*c*p+s*o*f-i*l*f)+_*(+t*l*f-t*c*p+r*a*p-s*a*f+s*c*h-r*l*h)+m*(+t*c*d-t*o*f-r*a*d+i*a*f+r*o*h-i*c*h)+u*(-s*o*h-t*l*d+t*o*p+s*a*d-i*a*p+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],p=e[10],f=e[11],g=e[12],_=e[13],m=e[14],u=e[15],w=d*m*c-_*p*c+_*l*f-o*m*f-d*l*u+o*p*u,T=g*p*c-h*m*c-g*l*f+a*m*f+h*l*u-a*p*u,E=h*_*c-g*d*c+g*o*f-a*_*f-h*o*u+a*d*u,I=g*d*l-h*_*l-g*o*p+a*_*p+h*o*m-a*d*m,P=t*w+i*T+s*E+r*I;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/P;return e[0]=w*F,e[1]=(_*p*r-d*m*r-_*s*f+i*m*f+d*s*u-i*p*u)*F,e[2]=(o*m*r-_*l*r+_*s*c-i*m*c-o*s*u+i*l*u)*F,e[3]=(d*l*r-o*p*r-d*s*c+i*p*c+o*s*f-i*l*f)*F,e[4]=T*F,e[5]=(h*m*r-g*p*r+g*s*f-t*m*f-h*s*u+t*p*u)*F,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*u-t*l*u)*F,e[7]=(a*p*r-h*l*r+h*s*c-t*p*c-a*s*f+t*l*f)*F,e[8]=E*F,e[9]=(g*d*r-h*_*r-g*i*f+t*_*f+h*i*u-t*d*u)*F,e[10]=(a*_*r-g*o*r+g*i*c-t*_*c-a*i*u+t*o*u)*F,e[11]=(h*o*r-a*d*r-h*i*c+t*d*c+a*i*f-t*o*f)*F,e[12]=I*F,e[13]=(h*_*s-g*d*s+g*i*p-t*_*p-h*i*m+t*d*m)*F,e[14]=(g*o*s-a*_*s-g*i*l+t*_*l+a*i*m-t*o*m)*F,e[15]=(a*d*s-h*o*s+h*i*l-t*d*l-a*i*p+t*o*p)*F,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,p=r*c,f=r*h,g=r*d,_=a*h,m=a*d,u=o*d,w=l*c,T=l*h,E=l*d,I=i.x,P=i.y,F=i.z;return s[0]=(1-(_+u))*I,s[1]=(f+E)*I,s[2]=(g-T)*I,s[3]=0,s[4]=(f-E)*P,s[5]=(1-(p+u))*P,s[6]=(m+w)*P,s[7]=0,s[8]=(g+T)*F,s[9]=(m-w)*F,s[10]=(1-(p+_))*F,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Di.set(s[0],s[1],s[2]).length();const a=Di.set(s[4],s[5],s[6]).length(),o=Di.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],yn.copy(this);const c=1/r,h=1/a,d=1/o;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=d,yn.elements[9]*=d,yn.elements[10]*=d,t.setFromRotationMatrix(yn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=In,l=!1){const c=this.elements,h=2*r/(t-e),d=2*r/(i-s),p=(t+e)/(t-e),f=(i+s)/(i-s);let g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===In)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===hr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=In,l=!1){const c=this.elements,h=2/(t-e),d=2/(i-s),p=-(t+e)/(t-e),f=-(i+s)/(i-s);let g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===In)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===hr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Di=new O,yn=new Dt,gh=new O(0,0,0),_h=new O(1,1,1),Zn=new O,Fs=new O,fn=new O,Eo=new Dt,To=new Es;class Ln{constructor(e=0,t=0,i=0,s=Ln.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],p=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Eo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Eo,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return To.setFromEuler(this),this.setFromQuaternion(To,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ln.DEFAULT_ORDER="XYZ";class Bl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let vh=0;const Ao=new O,Ii=new Es,On=new Dt,Os=new O,ls=new O,Sh=new O,Mh=new Es,Ro=new O(1,0,0),Co=new O(0,1,0),Po=new O(0,0,1),Lo={type:"added"},xh={type:"removed"},Ui={type:"childadded",child:null},Rr={type:"childremoved",child:null};class Ht extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ht.DEFAULT_UP.clone();const e=new O,t=new Ln,i=new Es,s=new O(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dt},normalMatrix:{value:new rt}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=Ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ii.setFromAxisAngle(e,t),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(e,t){return Ii.setFromAxisAngle(e,t),this.quaternion.premultiply(Ii),this}rotateX(e){return this.rotateOnAxis(Ro,e)}rotateY(e){return this.rotateOnAxis(Co,e)}rotateZ(e){return this.rotateOnAxis(Po,e)}translateOnAxis(e,t){return Ao.copy(e).applyQuaternion(this.quaternion),this.position.add(Ao.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ro,e)}translateY(e){return this.translateOnAxis(Co,e)}translateZ(e){return this.translateOnAxis(Po,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Os.copy(e):Os.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(ls,Os,this.up):On.lookAt(Os,ls,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),Ii.setFromRotationMatrix(On),this.quaternion.premultiply(Ii.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lo),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xh),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lo),Ui.child=e,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,e,Sh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,Mh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),p=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Ht.DEFAULT_UP=new O(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new O,Bn=new O,Cr=new O,zn=new O,Ni=new O,Fi=new O,Do=new O,Pr=new O,Lr=new O,Dr=new O,Ir=new Ot,Ur=new Ot,Nr=new Ot;class En{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),bn.subVectors(e,t),s.cross(bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){bn.subVectors(s,t),Bn.subVectors(i,t),Cr.subVectors(e,t);const a=bn.dot(bn),o=bn.dot(Bn),l=bn.dot(Cr),c=Bn.dot(Bn),h=Bn.dot(Cr),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const p=1/d,f=(c*l-o*h)*p,g=(a*h-o*l)*p;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zn.x),l.addScaledVector(a,zn.y),l.addScaledVector(o,zn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ir.setScalar(0),Ur.setScalar(0),Nr.setScalar(0),Ir.fromBufferAttribute(e,t),Ur.fromBufferAttribute(e,i),Nr.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ir,r.x),a.addScaledVector(Ur,r.y),a.addScaledVector(Nr,r.z),a}static isFrontFacing(e,t,i,s){return bn.subVectors(i,t),Bn.subVectors(e,t),bn.cross(Bn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),bn.cross(Bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return En.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return En.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return En.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return En.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return En.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Ni.subVectors(s,i),Fi.subVectors(r,i),Pr.subVectors(e,i);const l=Ni.dot(Pr),c=Fi.dot(Pr);if(l<=0&&c<=0)return t.copy(i);Lr.subVectors(e,s);const h=Ni.dot(Lr),d=Fi.dot(Lr);if(h>=0&&d<=h)return t.copy(s);const p=l*d-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Ni,a);Dr.subVectors(e,r);const f=Ni.dot(Dr),g=Fi.dot(Dr);if(g>=0&&f<=g)return t.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Fi,o);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Do.subVectors(r,s),o=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(Do,o);const u=1/(m+_+p);return a=_*u,o=p*u,t.copy(i).addScaledVector(Ni,a).addScaledVector(Fi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const zl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function Fr(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Se{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Mt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Mt.workingColorSpace){if(e=no(e,1),t=ut(t,0,1),i=ut(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Fr(a,r,e+1/3),this.g=Fr(a,r,e),this.b=Fr(a,r,e-1/3)}return Mt.colorSpaceToWorking(this,s),this}setStyle(e,t=ln){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){const i=zl[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}copyLinearToSRGB(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return Mt.workingToColorSpace(Zt.copy(this),e),Math.round(ut(Zt.r*255,0,255))*65536+Math.round(ut(Zt.g*255,0,255))*256+Math.round(ut(Zt.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(Zt.copy(this),t);const i=Zt.r,s=Zt.g,r=Zt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=ln){Mt.workingToColorSpace(Zt.copy(this),e);const t=Zt.r,i=Zt.g,s=Zt.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(Bs);const i=ms($n.h,Bs.h,t),s=ms($n.s,Bs.s,t),r=ms($n.l,Bs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Zt=new Se;Se.NAMES=zl;let yh=0;class ai extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=is(),this.name="",this.type="Material",this.blending=bi,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ia,this.blendDst=sa,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_o,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==bi&&(i.blending=this.blending),this.side!==ni&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ia&&(i.blendSrc=this.blendSrc),this.blendDst!==sa&&(i.blendDst=this.blendDst),this.blendEquation!==Si&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Zi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_o&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class mt extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Bt=new O,zs=new Qe;let bh=0;class Mn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=vo,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zs.fromBufferAttribute(this,t),zs.applyMatrix3(e),this.setXY(t,zs.x,zs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Gi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=en(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gi(t,this.array)),t}setX(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gi(t,this.array)),t}setY(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gi(t,this.array)),t}setW(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),i=en(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),i=en(i,this.array),s=en(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),i=en(i,this.array),s=en(s,this.array),r=en(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vo&&(e.usage=this.usage),e}}class kl extends Mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Hl extends Mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Nt extends Mn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let wh=0;const _n=new Dt,Or=new Ht,Oi=new O,dn=new Ts,cs=new Ts,Wt=new O;class kt extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fl(e)?Hl:kl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,i){return _n.makeTranslation(e,t,i),this.applyMatrix4(_n),this}scale(e,t,i){return _n.makeScale(e,t,i),this.applyMatrix4(_n),this}lookAt(e){return Or.lookAt(e),Or.updateMatrix(),this.applyMatrix4(Or.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Nt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ts);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new As);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const i=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];cs.setFromBufferAttribute(o),this.morphTargetsRelative?(Wt.addVectors(dn.min,cs.min),dn.expandByPoint(Wt),Wt.addVectors(dn.max,cs.max),dn.expandByPoint(Wt)):(dn.expandByPoint(cs.min),dn.expandByPoint(cs.max))}dn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Wt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Wt.fromBufferAttribute(o,c),l&&(Oi.fromBufferAttribute(e,c),Wt.add(Oi)),s=Math.max(s,i.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let H=0;H<i.count;H++)o[H]=new O,l[H]=new O;const c=new O,h=new O,d=new O,p=new Qe,f=new Qe,g=new Qe,_=new O,m=new O;function u(H,b,y){c.fromBufferAttribute(i,H),h.fromBufferAttribute(i,b),d.fromBufferAttribute(i,y),p.fromBufferAttribute(r,H),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.sub(c),d.sub(c),f.sub(p),g.sub(p);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(C),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),o[H].add(_),o[b].add(_),o[y].add(_),l[H].add(m),l[b].add(m),l[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let H=0,b=w.length;H<b;++H){const y=w[H],C=y.start,V=y.count;for(let K=C,G=C+V;K<G;K+=3)u(e.getX(K+0),e.getX(K+1),e.getX(K+2))}const T=new O,E=new O,I=new O,P=new O;function F(H){I.fromBufferAttribute(s,H),P.copy(I);const b=o[H];T.copy(b),T.sub(I.multiplyScalar(I.dot(b))).normalize(),E.crossVectors(P,b);const C=E.dot(l[H])<0?-1:1;a.setXYZW(H,T.x,T.y,T.z,C)}for(let H=0,b=w.length;H<b;++H){const y=w[H],C=y.start,V=y.count;for(let K=C,G=C+V;K<G;K+=3)F(e.getX(K+0)),F(e.getX(K+1)),F(e.getX(K+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);const s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,d=new O;if(e)for(let p=0,f=e.count;p<f;p+=3){const g=e.getX(p+0),_=e.getX(p+1),m=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=t.count;p<f;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,p=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let u=0;u<h;u++)p[g++]=c[f++]}return new Mn(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new kt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const p=c[h],f=e(p,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,p=c.length;d<p;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],d=r[c];for(let p=0,f=d.length;p<f;p++)h.push(d[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Io=new Dt,ui=new so,ks=new As,Uo=new O,Hs=new O,Gs=new O,Vs=new O,Br=new O,Ws=new O,No=new O,Xs=new O;class ge extends Ht{constructor(e=new kt,t=new mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Ws.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(Br.fromBufferAttribute(d,e),a?Ws.addScaledVector(Br,h):Ws.addScaledVector(Br.sub(t),h))}t.add(Ws)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ks.copy(i.boundingSphere),ks.applyMatrix4(r),ui.copy(e.ray).recast(e.near),!(ks.containsPoint(ui.origin)===!1&&(ui.intersectSphere(ks,Uo)===null||ui.origin.distanceToSquared(Uo)>(e.far-e.near)**2))&&(Io.copy(r).invert(),ui.copy(e.ray).applyMatrix4(Io),!(i.boundingBox!==null&&ui.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ui)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){const m=p[g],u=a[m.materialIndex],w=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let E=w,I=T;E<I;E+=3){const P=o.getX(E),F=o.getX(E+1),H=o.getX(E+2);s=qs(this,u,e,i,c,h,d,P,F,H),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,u=_;m<u;m+=3){const w=o.getX(m),T=o.getX(m+1),E=o.getX(m+2);s=qs(this,a,e,i,c,h,d,w,T,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){const m=p[g],u=a[m.materialIndex],w=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let E=w,I=T;E<I;E+=3){const P=E,F=E+1,H=E+2;s=qs(this,u,e,i,c,h,d,P,F,H),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,u=_;m<u;m+=3){const w=m,T=m+1,E=m+2;s=qs(this,a,e,i,c,h,d,w,T,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Eh(n,e,t,i,s,r,a,o){let l;if(e.side===sn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ni,o),l===null)return null;Xs.copy(o),Xs.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Xs);return c<t.near||c>t.far?null:{distance:c,point:Xs.clone(),object:n}}function qs(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Hs),n.getVertexPosition(l,Gs),n.getVertexPosition(c,Vs);const h=Eh(n,e,t,i,Hs,Gs,Vs,No);if(h){const d=new O;En.getBarycoord(No,Hs,Gs,Vs,d),s&&(h.uv=En.getInterpolatedAttribute(s,o,l,c,d,new Qe)),r&&(h.uv1=En.getInterpolatedAttribute(r,o,l,c,d,new Qe)),a&&(h.normal=En.getInterpolatedAttribute(a,o,l,c,d,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const p={a:o,b:l,c,normal:new O,materialIndex:0};En.getNormal(Hs,Gs,Vs,p.normal),h.face=p,h.barycoord=d}return h}class Tn extends kt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let p=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(d,2));function g(_,m,u,w,T,E,I,P,F,H,b){const y=E/F,C=I/H,V=E/2,K=I/2,G=P/2,te=F+1,ne=H+1;let le=0,J=0;const ue=new O;for(let Te=0;Te<ne;Te++){const _e=Te*C-K;for(let nt=0;nt<te;nt++){const re=nt*y-V;ue[_]=re*w,ue[m]=_e*T,ue[u]=G,c.push(ue.x,ue.y,ue.z),ue[_]=0,ue[m]=0,ue[u]=P>0?1:-1,h.push(ue.x,ue.y,ue.z),d.push(nt/F),d.push(1-Te/H),le+=1}}for(let Te=0;Te<H;Te++)for(let _e=0;_e<F;_e++){const nt=p+_e+te*Te,re=p+_e+te*(Te+1),Re=p+(_e+1)+te*(Te+1),Ie=p+(_e+1)+te*Te;l.push(nt,re,Ie),l.push(re,Re,Ie),J+=6}o.addGroup(f,J,b),f+=J,p+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Qi(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function tn(n){const e={};for(let t=0;t<n.length;t++){const i=Qi(n[t]);for(const s in i)e[s]=i[s]}return e}function Th(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gl(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}const fr={clone:Qi,merge:tn};var Ah=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class nn extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ah,this.fragmentShader=Rh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=Th(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Vl extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const jn=new O,Fo=new Qe,Oo=new Qe;class vn extends Vl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ps*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bs*2*Math.atan(Math.tan(ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,Fo,Oo),t.subVectors(Oo,Fo)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ps*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Bi=-90,zi=1;class Ch extends Ht{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new vn(Bi,zi,e,t);s.layers=this.layers,this.add(s);const r=new vn(Bi,zi,e,t);r.layers=this.layers,this.add(r);const a=new vn(Bi,zi,e,t);a.layers=this.layers,this.add(a);const o=new vn(Bi,zi,e,t);o.layers=this.layers,this.add(o);const l=new vn(Bi,zi,e,t);l.layers=this.layers,this.add(l);const c=new vn(Bi,zi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===In)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===hr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(d,p,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Wl extends rn{constructor(e=[],t=$i,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ph extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Wl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tn(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:Qi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:Vn});r.uniforms.tEquirect.value=t;const a=new ge(s,r),o=t.minFilter;return t.minFilter===Jn&&(t.minFilter=Sn),new Ch(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class dt extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Lh={type:"move"};class zr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),u=this._getHandJoint(c,_);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&p>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lh)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class ro{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Se(e),this.density=t}clone(){return new ro(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Dh extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const kr=new O,Ih=new O,Uh=new rt;class _i{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=kr.subVectors(i,t).cross(Ih.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(kr),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Uh.getNormalMatrix(e),s=this.coplanarPoint(kr).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fi=new As,Nh=new Qe(.5,.5),Ys=new O;class ao{constructor(e=new _i,t=new _i,i=new _i,s=new _i,r=new _i,a=new _i){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=In,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],p=r[6],f=r[7],g=r[8],_=r[9],m=r[10],u=r[11],w=r[12],T=r[13],E=r[14],I=r[15];if(s[0].setComponents(c-a,f-h,u-g,I-w).normalize(),s[1].setComponents(c+a,f+h,u+g,I+w).normalize(),s[2].setComponents(c+o,f+d,u+_,I+T).normalize(),s[3].setComponents(c-o,f-d,u-_,I-T).normalize(),i)s[4].setComponents(l,p,m,E).normalize(),s[5].setComponents(c-l,f-p,u-m,I-E).normalize();else if(s[4].setComponents(c-l,f-p,u-m,I-E).normalize(),t===In)s[5].setComponents(c+l,f+p,u+m,I+E).normalize();else if(t===hr)s[5].setComponents(l,p,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(e){fi.center.set(0,0,0);const t=Nh.distanceTo(e.center);return fi.radius=.7071067811865476+t,fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Ys.x=s.normal.x>0?e.max.x:e.min.x,Ys.y=s.normal.y>0?e.max.y:e.min.y,Ys.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ys)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Vi extends ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const dr=new O,pr=new O,Bo=new Dt,hs=new so,Ks=new As,Hr=new O,zo=new O;class fs extends Ht{constructor(e=new kt,t=new Vi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)dr.fromBufferAttribute(t,s-1),pr.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=dr.distanceTo(pr);e.setAttribute("lineDistance",new Nt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ks.copy(i.boundingSphere),Ks.applyMatrix4(s),Ks.radius+=r,e.ray.intersectsSphere(Ks)===!1)return;Bo.copy(s).invert(),hs.copy(e.ray).applyMatrix4(Bo);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=c){const u=h.getX(_),w=h.getX(_+1),T=Zs(this,e,hs,l,u,w,_);T&&t.push(T)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),u=Zs(this,e,hs,l,_,m,g-1);u&&t.push(u)}}else{const f=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=c){const u=Zs(this,e,hs,l,_,_+1,_);u&&t.push(u)}if(this.isLineLoop){const _=Zs(this,e,hs,l,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Zs(n,e,t,i,s,r,a){const o=n.geometry.attributes.position;if(dr.fromBufferAttribute(o,s),pr.fromBufferAttribute(o,r),t.distanceSqToSegment(dr,pr,Hr,zo)>i)return;Hr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Hr);if(!(c<e.near||c>e.far))return{distance:c,point:zo.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const ko=new O,Ho=new O;class Fh extends fs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)ko.fromBufferAttribute(t,s),Ho.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ko.distanceTo(Ho);e.setAttribute("lineDistance",new Nt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Xl extends ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Go=new Dt,Va=new so,$s=new As,js=new O;class Oh extends Ht{constructor(e=new kt,t=new Xl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$s.copy(i.boundingSphere),$s.applyMatrix4(s),$s.radius+=r,e.ray.intersectsSphere($s)===!1)return;Go.copy(s).invert(),Va.copy(e.ray).applyMatrix4(Go);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const p=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=p,_=f;g<_;g++){const m=c.getX(g);js.fromBufferAttribute(d,m),Vo(js,m,l,s,e,t,this)}}else{const p=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=p,_=f;g<_;g++)js.fromBufferAttribute(d,g),Vo(js,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Vo(n,e,t,i,s,r,a){const o=Va.distanceSqToPoint(n);if(o<t){const l=new O;Va.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Bh extends rn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ql extends rn{constructor(e,t,i=wi,s,r,a,o=Cn,l=Cn,c,h=xs,d=1){if(h!==xs&&h!==ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:t,depth:d};super(p,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new io(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Yl extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Yi extends kt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new O,h=new Qe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=t;d++,p+=3){const f=i+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/e+1)/2,h.y=(a[p+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Nt(a,3)),this.setAttribute("normal",new Nt(o,3)),this.setAttribute("uv",new Nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yi(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Yt extends kt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],p=[],f=[];let g=0;const _=[],m=i/2;let u=0;w(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Nt(d,3)),this.setAttribute("normal",new Nt(p,3)),this.setAttribute("uv",new Nt(f,2));function w(){const E=new O,I=new O;let P=0;const F=(t-e)/i;for(let H=0;H<=r;H++){const b=[],y=H/r,C=y*(t-e)+e;for(let V=0;V<=s;V++){const K=V/s,G=K*l+o,te=Math.sin(G),ne=Math.cos(G);I.x=C*te,I.y=-y*i+m,I.z=C*ne,d.push(I.x,I.y,I.z),E.set(te,F,ne).normalize(),p.push(E.x,E.y,E.z),f.push(K,1-y),b.push(g++)}_.push(b)}for(let H=0;H<s;H++)for(let b=0;b<r;b++){const y=_[b][H],C=_[b+1][H],V=_[b+1][H+1],K=_[b][H+1];(e>0||b!==0)&&(h.push(y,C,K),P+=3),(t>0||b!==r-1)&&(h.push(C,V,K),P+=3)}c.addGroup(u,P,0),u+=P}function T(E){const I=g,P=new Qe,F=new O;let H=0;const b=E===!0?e:t,y=E===!0?1:-1;for(let V=1;V<=s;V++)d.push(0,m*y,0),p.push(0,y,0),f.push(.5,.5),g++;const C=g;for(let V=0;V<=s;V++){const G=V/s*l+o,te=Math.cos(G),ne=Math.sin(G);F.x=b*ne,F.y=m*y,F.z=b*te,d.push(F.x,F.y,F.z),p.push(0,y,0),P.x=te*.5+.5,P.y=ne*.5*y+.5,f.push(P.x,P.y),g++}for(let V=0;V<s;V++){const K=I+V,G=C+V;E===!0?h.push(G,G+1,K):h.push(G+1,G,K),H+=3}c.addGroup(u,H,E===!0?1:2),u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class es extends Yt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new es(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zh{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const h=i[s],p=i[s+1]-h,f=(a-h)/p;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Qe:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new O,s=[],r=[],a=[],o=new O,l=new Dt;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),p<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ut(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ut(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function kh(n,e){const t=1-n;return t*t*e}function Hh(n,e){return 2*(1-n)*n*e}function Gh(n,e){return n*n*e}function Gr(n,e,t,i){return kh(n,e)+Hh(n,t)+Gh(n,i)}class Vh extends zh{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Gr(e,s.x,r.x,a.x),Gr(e,s.y,r.y,a.y),Gr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pt extends kt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=e/o,p=t/l,f=[],g=[],_=[],m=[];for(let u=0;u<h;u++){const w=u*p-a;for(let T=0;T<c;T++){const E=T*d-r;g.push(E,-w,0),_.push(0,0,1),m.push(T/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let w=0;w<o;w++){const T=w+c*u,E=w+c*(u+1),I=w+1+c*(u+1),P=w+1+c*u;f.push(T,E,P),f.push(E,I,P)}this.setIndex(f),this.setAttribute("position",new Nt(g,3)),this.setAttribute("normal",new Nt(_,3)),this.setAttribute("uv",new Nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pt(e.width,e.height,e.widthSegments,e.heightSegments)}}class St extends kt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new O,p=new O,f=[],g=[],_=[],m=[];for(let u=0;u<=i;u++){const w=[],T=u/i;let E=0;u===0&&a===0?E=.5/t:u===i&&l===Math.PI&&(E=-.5/t);for(let I=0;I<=t;I++){const P=I/t;d.x=-e*Math.cos(s+P*r)*Math.sin(a+T*o),d.y=e*Math.cos(a+T*o),d.z=e*Math.sin(s+P*r)*Math.sin(a+T*o),g.push(d.x,d.y,d.z),p.copy(d).normalize(),_.push(p.x,p.y,p.z),m.push(P+E,1-T),w.push(c++)}h.push(w)}for(let u=0;u<i;u++)for(let w=0;w<t;w++){const T=h[u][w+1],E=h[u][w],I=h[u+1][w],P=h[u+1][w+1];(u!==0||a>0)&&f.push(T,E,P),(u!==i-1||l<Math.PI)&&f.push(E,I,P)}this.setIndex(f),this.setAttribute("position",new Nt(g,3)),this.setAttribute("normal",new Nt(_,3)),this.setAttribute("uv",new Nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new St(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class oo extends kt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new O,d=new O,p=new O;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){const _=g/s*r,m=f/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),p.subVectors(d,h).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,u=(s+1)*(f-1)+g,w=(s+1)*f+g;a.push(_,m,w),a.push(m,u,w)}this.setIndex(a),this.setAttribute("position",new Nt(o,3)),this.setAttribute("normal",new Nt(l,3)),this.setAttribute("uv",new Nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class di extends ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class $t extends ai{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=to,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wh extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Xh extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Kl extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class qh extends Kl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Vr=new Dt,Wo=new O,Xo=new O;class Yh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qe(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ao,this._frameExtents=new Qe(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Wo.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wo),Xo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xo),t.updateMatrixWorld(),Vr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vr,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Vr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class lo extends Vl{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Kh extends Yh{constructor(){super(new lo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qo extends Kl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new Kh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Zh extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class $h{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Yo(n,e,t,i){const s=jh(i);switch(t){case Ll:return n*e;case Il:return n*e/s.components*s.byteLength;case Ja:return n*e/s.components*s.byteLength;case Ul:return n*e*2/s.components*s.byteLength;case Qa:return n*e*2/s.components*s.byteLength;case Dl:return n*e*3/s.components*s.byteLength;case Rn:return n*e*4/s.components*s.byteLength;case eo:return n*e*4/s.components*s.byteLength;case ir:case sr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case rr:case ar:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ga:case va:return Math.max(n,16)*Math.max(e,8)/4;case ma:case _a:return Math.max(n,8)*Math.max(e,8)/2;case Sa:case Ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ya:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ba:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case wa:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ea:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ta:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Aa:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ra:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ca:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Pa:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case La:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Da:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ia:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ua:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Na:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Fa:case Oa:case Ba:return Math.ceil(n/4)*Math.ceil(e/4)*16;case za:case ka:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ha:case Ga:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jh(n){switch(n){case Un:case Al:return{byteLength:1,components:1};case Ss:case Rl:case Wn:return{byteLength:2,components:1};case $a:case ja:return{byteLength:2,components:4};case wi:case Za:case Gn:return{byteLength:4,components:1};case Cl:case Pl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ya}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ya);function Zl(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Jh(n){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<d.length;f++){const g=d[p],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,d[p]=_)}d.length=p+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Qh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eu=`#ifdef USE_ALPHAHASH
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
#endif`,tu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,su=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ru=`#ifdef USE_AOMAP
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
#endif`,au=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ou=`#ifdef USE_BATCHING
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
#endif`,lu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fu=`#ifdef USE_IRIDESCENCE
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
#endif`,du=`#ifdef USE_BUMPMAP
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
#endif`,pu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_u=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Su=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yu=`#define PI 3.141592653589793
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
} // validated`,bu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wu=`vec3 transformedNormal = objectNormal;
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
#endif`,Eu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Au=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ru=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lu=`#ifdef USE_ENVMAP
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
#endif`,Du=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Iu=`#ifdef USE_ENVMAP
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
#endif`,Uu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nu=`#ifdef USE_ENVMAP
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
#endif`,Fu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ou=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ku=`#ifdef USE_GRADIENTMAP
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
}`,Hu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wu=`uniform bool receiveShadow;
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
#endif`,Xu=`#ifdef USE_ENVMAP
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
#endif`,qu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ku=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$u=`PhysicalMaterial material;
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
#endif`,ju=`struct PhysicalMaterial {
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
}`,Ju=`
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
#endif`,Qu=`#if defined( RE_IndirectDiffuse )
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
#endif`,ef=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,af=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,of=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cf=`#if defined( USE_POINTS_UV )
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
#endif`,hf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ff=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,df=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mf=`#ifdef USE_MORPHTARGETS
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
#endif`,gf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_f=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yf=`#ifdef USE_NORMALMAP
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
#endif`,bf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ef=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Af=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Df=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,If=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Uf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,Ff=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Of=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bf=`float getShadowMask() {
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
}`,zf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kf=`#ifdef USE_SKINNING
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
#endif`,Hf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gf=`#ifdef USE_SKINNING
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
#endif`,Vf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yf=`#ifdef USE_TRANSMISSION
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
#endif`,Kf=`#ifdef USE_TRANSMISSION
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
#endif`,Zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ed=`uniform sampler2D t2D;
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
}`,td=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,id=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rd=`#include <common>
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
}`,ad=`#if DEPTH_PACKING == 3200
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
}`,od=`#define DISTANCE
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
}`,ld=`#define DISTANCE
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
}`,cd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ud=`uniform float scale;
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
}`,fd=`uniform vec3 diffuse;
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
}`,dd=`#include <common>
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
}`,pd=`uniform vec3 diffuse;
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
}`,md=`#define LAMBERT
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
}`,gd=`#define LAMBERT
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
}`,_d=`#define MATCAP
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
}`,vd=`#define MATCAP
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
}`,Sd=`#define NORMAL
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
}`,Md=`#define NORMAL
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
}`,xd=`#define PHONG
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
}`,yd=`#define PHONG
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
}`,bd=`#define STANDARD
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
}`,wd=`#define STANDARD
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
}`,Ed=`#define TOON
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
}`,Td=`#define TOON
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
}`,Ad=`uniform float size;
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
}`,Rd=`uniform vec3 diffuse;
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
}`,Cd=`#include <common>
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
}`,Pd=`uniform vec3 color;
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
}`,Ld=`uniform float rotation;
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
}`,Dd=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Qh,alphahash_pars_fragment:eu,alphamap_fragment:tu,alphamap_pars_fragment:nu,alphatest_fragment:iu,alphatest_pars_fragment:su,aomap_fragment:ru,aomap_pars_fragment:au,batching_pars_vertex:ou,batching_vertex:lu,begin_vertex:cu,beginnormal_vertex:hu,bsdfs:uu,iridescence_fragment:fu,bumpmap_pars_fragment:du,clipping_planes_fragment:pu,clipping_planes_pars_fragment:mu,clipping_planes_pars_vertex:gu,clipping_planes_vertex:_u,color_fragment:vu,color_pars_fragment:Su,color_pars_vertex:Mu,color_vertex:xu,common:yu,cube_uv_reflection_fragment:bu,defaultnormal_vertex:wu,displacementmap_pars_vertex:Eu,displacementmap_vertex:Tu,emissivemap_fragment:Au,emissivemap_pars_fragment:Ru,colorspace_fragment:Cu,colorspace_pars_fragment:Pu,envmap_fragment:Lu,envmap_common_pars_fragment:Du,envmap_pars_fragment:Iu,envmap_pars_vertex:Uu,envmap_physical_pars_fragment:Xu,envmap_vertex:Nu,fog_vertex:Fu,fog_pars_vertex:Ou,fog_fragment:Bu,fog_pars_fragment:zu,gradientmap_pars_fragment:ku,lightmap_pars_fragment:Hu,lights_lambert_fragment:Gu,lights_lambert_pars_fragment:Vu,lights_pars_begin:Wu,lights_toon_fragment:qu,lights_toon_pars_fragment:Yu,lights_phong_fragment:Ku,lights_phong_pars_fragment:Zu,lights_physical_fragment:$u,lights_physical_pars_fragment:ju,lights_fragment_begin:Ju,lights_fragment_maps:Qu,lights_fragment_end:ef,logdepthbuf_fragment:tf,logdepthbuf_pars_fragment:nf,logdepthbuf_pars_vertex:sf,logdepthbuf_vertex:rf,map_fragment:af,map_pars_fragment:of,map_particle_fragment:lf,map_particle_pars_fragment:cf,metalnessmap_fragment:hf,metalnessmap_pars_fragment:uf,morphinstance_vertex:ff,morphcolor_vertex:df,morphnormal_vertex:pf,morphtarget_pars_vertex:mf,morphtarget_vertex:gf,normal_fragment_begin:_f,normal_fragment_maps:vf,normal_pars_fragment:Sf,normal_pars_vertex:Mf,normal_vertex:xf,normalmap_pars_fragment:yf,clearcoat_normal_fragment_begin:bf,clearcoat_normal_fragment_maps:wf,clearcoat_pars_fragment:Ef,iridescence_pars_fragment:Tf,opaque_fragment:Af,packing:Rf,premultiplied_alpha_fragment:Cf,project_vertex:Pf,dithering_fragment:Lf,dithering_pars_fragment:Df,roughnessmap_fragment:If,roughnessmap_pars_fragment:Uf,shadowmap_pars_fragment:Nf,shadowmap_pars_vertex:Ff,shadowmap_vertex:Of,shadowmask_pars_fragment:Bf,skinbase_vertex:zf,skinning_pars_vertex:kf,skinning_vertex:Hf,skinnormal_vertex:Gf,specularmap_fragment:Vf,specularmap_pars_fragment:Wf,tonemapping_fragment:Xf,tonemapping_pars_fragment:qf,transmission_fragment:Yf,transmission_pars_fragment:Kf,uv_pars_fragment:Zf,uv_pars_vertex:$f,uv_vertex:jf,worldpos_vertex:Jf,background_vert:Qf,background_frag:ed,backgroundCube_vert:td,backgroundCube_frag:nd,cube_vert:id,cube_frag:sd,depth_vert:rd,depth_frag:ad,distanceRGBA_vert:od,distanceRGBA_frag:ld,equirect_vert:cd,equirect_frag:hd,linedashed_vert:ud,linedashed_frag:fd,meshbasic_vert:dd,meshbasic_frag:pd,meshlambert_vert:md,meshlambert_frag:gd,meshmatcap_vert:_d,meshmatcap_frag:vd,meshnormal_vert:Sd,meshnormal_frag:Md,meshphong_vert:xd,meshphong_frag:yd,meshphysical_vert:bd,meshphysical_frag:wd,meshtoon_vert:Ed,meshtoon_frag:Td,points_vert:Ad,points_frag:Rd,shadow_vert:Cd,shadow_frag:Pd,sprite_vert:Ld,sprite_frag:Dd},Ee={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Dn={basic:{uniforms:tn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:tn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Se(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:tn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:tn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:tn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Se(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:tn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:tn([Ee.points,Ee.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:tn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:tn([Ee.common,Ee.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:tn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:tn([Ee.sprite,Ee.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:tn([Ee.common,Ee.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:tn([Ee.lights,Ee.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Dn.physical={uniforms:tn([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};const Js={r:0,b:0,g:0},pi=new Ln,Id=new Dt;function Ud(n,e,t,i,s,r,a){const o=new Se(0);let l=r===!0?0:1,c,h,d=null,p=0,f=null;function g(T){let E=T.isScene===!0?T.background:null;return E&&E.isTexture&&(E=(T.backgroundBlurriness>0?t:e).get(E)),E}function _(T){let E=!1;const I=g(T);I===null?u(o,l):I&&I.isColor&&(u(I,1),E=!0);const P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(T,E){const I=g(E);I&&(I.isCubeTexture||I.mapping===mr)?(h===void 0&&(h=new ge(new Tn(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:Qi(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,F,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),pi.copy(E.backgroundRotation),pi.x*=-1,pi.y*=-1,pi.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Id.makeRotationFromEuler(pi)),h.material.toneMapped=Mt.getTransfer(I.colorSpace)!==Et,(d!==I||p!==I.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=I,p=I.version,f=n.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new ge(new Pt(2,2),new nn({name:"BackgroundMaterial",uniforms:Qi(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Mt.getTransfer(I.colorSpace)!==Et,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(d!==I||p!==I.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=I,p=I.version,f=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function u(T,E){T.getRGB(Js,Gl(n)),i.buffers.color.setClear(Js.r,Js.g,Js.b,E,a)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,E=1){o.set(T),l=E,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,u(o,l)},render:_,addToRenderList:m,dispose:w}}function Nd(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null);let r=s,a=!1;function o(y,C,V,K,G){let te=!1;const ne=d(K,V,C);r!==ne&&(r=ne,c(r.object)),te=f(y,K,V,G),te&&g(y,K,V,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(te||a)&&(a=!1,E(y,C,V,K),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function d(y,C,V){const K=V.wireframe===!0;let G=i[y.id];G===void 0&&(G={},i[y.id]=G);let te=G[C.id];te===void 0&&(te={},G[C.id]=te);let ne=te[K];return ne===void 0&&(ne=p(l()),te[K]=ne),ne}function p(y){const C=[],V=[],K=[];for(let G=0;G<t;G++)C[G]=0,V[G]=0,K[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:V,attributeDivisors:K,object:y,attributes:{},index:null}}function f(y,C,V,K){const G=r.attributes,te=C.attributes;let ne=0;const le=V.getAttributes();for(const J in le)if(le[J].location>=0){const Te=G[J];let _e=te[J];if(_e===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(_e=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(_e=y.instanceColor)),Te===void 0||Te.attribute!==_e||_e&&Te.data!==_e.data)return!0;ne++}return r.attributesNum!==ne||r.index!==K}function g(y,C,V,K){const G={},te=C.attributes;let ne=0;const le=V.getAttributes();for(const J in le)if(le[J].location>=0){let Te=te[J];Te===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(Te=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(Te=y.instanceColor));const _e={};_e.attribute=Te,Te&&Te.data&&(_e.data=Te.data),G[J]=_e,ne++}r.attributes=G,r.attributesNum=ne,r.index=K}function _(){const y=r.newAttributes;for(let C=0,V=y.length;C<V;C++)y[C]=0}function m(y){u(y,0)}function u(y,C){const V=r.newAttributes,K=r.enabledAttributes,G=r.attributeDivisors;V[y]=1,K[y]===0&&(n.enableVertexAttribArray(y),K[y]=1),G[y]!==C&&(n.vertexAttribDivisor(y,C),G[y]=C)}function w(){const y=r.newAttributes,C=r.enabledAttributes;for(let V=0,K=C.length;V<K;V++)C[V]!==y[V]&&(n.disableVertexAttribArray(V),C[V]=0)}function T(y,C,V,K,G,te,ne){ne===!0?n.vertexAttribIPointer(y,C,V,G,te):n.vertexAttribPointer(y,C,V,K,G,te)}function E(y,C,V,K){_();const G=K.attributes,te=V.getAttributes(),ne=C.defaultAttributeValues;for(const le in te){const J=te[le];if(J.location>=0){let ue=G[le];if(ue===void 0&&(le==="instanceMatrix"&&y.instanceMatrix&&(ue=y.instanceMatrix),le==="instanceColor"&&y.instanceColor&&(ue=y.instanceColor)),ue!==void 0){const Te=ue.normalized,_e=ue.itemSize,nt=e.get(ue);if(nt===void 0)continue;const re=nt.buffer,Re=nt.type,Ie=nt.bytesPerElement,Z=Re===n.INT||Re===n.UNSIGNED_INT||ue.gpuType===Za;if(ue.isInterleavedBufferAttribute){const ie=ue.data,de=ie.stride,ze=ue.offset;if(ie.isInstancedInterleavedBuffer){for(let Ce=0;Ce<J.locationSize;Ce++)u(J.location+Ce,ie.meshPerAttribute);y.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ce=0;Ce<J.locationSize;Ce++)m(J.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,re);for(let Ce=0;Ce<J.locationSize;Ce++)T(J.location+Ce,_e/J.locationSize,Re,Te,de*Ie,(ze+_e/J.locationSize*Ce)*Ie,Z)}else{if(ue.isInstancedBufferAttribute){for(let ie=0;ie<J.locationSize;ie++)u(J.location+ie,ue.meshPerAttribute);y.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ie=0;ie<J.locationSize;ie++)m(J.location+ie);n.bindBuffer(n.ARRAY_BUFFER,re);for(let ie=0;ie<J.locationSize;ie++)T(J.location+ie,_e/J.locationSize,Re,Te,_e*Ie,_e/J.locationSize*ie*Ie,Z)}}else if(ne!==void 0){const Te=ne[le];if(Te!==void 0)switch(Te.length){case 2:n.vertexAttrib2fv(J.location,Te);break;case 3:n.vertexAttrib3fv(J.location,Te);break;case 4:n.vertexAttrib4fv(J.location,Te);break;default:n.vertexAttrib1fv(J.location,Te)}}}}w()}function I(){H();for(const y in i){const C=i[y];for(const V in C){const K=C[V];for(const G in K)h(K[G].object),delete K[G];delete C[V]}delete i[y]}}function P(y){if(i[y.id]===void 0)return;const C=i[y.id];for(const V in C){const K=C[V];for(const G in K)h(K[G].object),delete K[G];delete C[V]}delete i[y.id]}function F(y){for(const C in i){const V=i[C];if(V[y.id]===void 0)continue;const K=V[y.id];for(const G in K)h(K[G].object),delete K[G];delete V[y.id]}}function H(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:H,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:P,releaseStatesOfProgram:F,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function Fd(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),t.update(h,i,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];t.update(f,i,1)}function l(c,h,d,p){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,p,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*p[_];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Od(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const F=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(F){return!(F!==Rn&&i.convert(F)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(F){const H=F===Wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==Un&&i.convert(F)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==Gn&&!H)}function l(F){if(F==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:E,vertexTextures:I,maxSamples:P}}function Bd(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new _i,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const f=d.length!==0||p||i!==0||s;return s=p,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){t=h(d,p,0)},this.setState=function(d,p,f){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,u=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const w=r?0:i,T=w*4;let E=u.clippingState||null;l.value=E,E=h(g,p,T,f);for(let I=0;I!==T;++I)E[I]=t[I];u.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,p,f,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const u=f+_*4,w=p.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<u)&&(m=new Float32Array(u));for(let T=0,E=f;T!==_;++T,E+=4)a.copy(d[T]).applyMatrix4(w,o),a.normal.toArray(m,E),m[E+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function zd(n){let e=new WeakMap;function t(a,o){return o===fa?a.mapping=$i:o===da&&(a.mapping=ji),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===fa||o===da)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Ph(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const Xi=4,Ko=[.125,.215,.35,.446,.526,.582],Mi=20,Wr=new lo,Zo=new Se;let Xr=null,qr=0,Yr=0,Kr=!1;const vi=(1+Math.sqrt(5))/2,ki=1/vi,$o=[new O(-vi,ki,0),new O(vi,ki,0),new O(-ki,0,vi),new O(ki,0,vi),new O(0,vi,-ki),new O(0,vi,ki),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],kd=new O;class jo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=kd}=r;Xr=this._renderer.getRenderTarget(),qr=this._renderer.getActiveCubeFace(),Yr=this._renderer.getActiveMipmapLevel(),Kr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=el(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xr,qr,Yr),this._renderer.xr.enabled=Kr,e.scissorTest=!1,Qs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$i||e.mapping===ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xr=this._renderer.getRenderTarget(),qr=this._renderer.getActiveCubeFace(),Yr=this._renderer.getActiveMipmapLevel(),Kr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:Wn,format:Rn,colorSpace:Ji,depthBuffer:!1},s=Jo(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jo(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hd(r)),this._blurMaterial=Gd(r,e,t)}return s}_compileMaterial(e){const t=new ge(this._lodPlanes[0],e);this._renderer.compile(t,Wr)}_sceneToCubeUV(e,t,i,s,r){const l=new vn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,f=d.toneMapping;d.getClearColor(Zo),d.toneMapping=ti,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const _=new mt({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),m=new ge(new Tn,_);let u=!1;const w=e.background;w?w.isColor&&(_.color.copy(w),e.background=null,u=!0):(_.color.copy(Zo),u=!0);for(let T=0;T<6;T++){const E=T%3;E===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):E===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));const I=this._cubeSize;Qs(s,E*I,T>2?I:0,I,I),d.setRenderTarget(s),u&&d.render(m,l),d.render(e,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=p,e.background=w}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===$i||e.mapping===ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=el()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qo());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new ge(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Qs(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Wr)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=$o[(s-r-1)%$o.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new ge(this._lodPlanes[s],c),p=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Mi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Mi;m>Mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Mi}`);const u=[];let w=0;for(let F=0;F<Mi;++F){const H=F/_,b=Math.exp(-H*H/2);u.push(b),F===0?w+=b:F<m&&(w+=2*b)}for(let F=0;F<u.length;F++)u[F]=u[F]/w;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=u,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:T}=this;p.dTheta.value=g,p.mipInt.value=T-i;const E=this._sizeLods[s],I=3*E*(s>T-Xi?s-T+Xi:0),P=4*(this._cubeSize-E);Qs(t,I,P,3*E,2*E),l.setRenderTarget(t),l.render(d,Wr)}}function Hd(n){const e=[],t=[],i=[];let s=n;const r=n-Xi+1+Ko.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Xi?l=Ko[a-n+Xi-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,d=1+c,p=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,_=3,m=2,u=1,w=new Float32Array(_*g*f),T=new Float32Array(m*g*f),E=new Float32Array(u*g*f);for(let P=0;P<f;P++){const F=P%3*2/3-1,H=P>2?0:-1,b=[F,H,0,F+2/3,H,0,F+2/3,H+1,0,F,H,0,F+2/3,H+1,0,F,H+1,0];w.set(b,_*g*P),T.set(p,m*g*P);const y=[P,P,P,P,P,P];E.set(y,u*g*P)}const I=new kt;I.setAttribute("position",new Mn(w,_)),I.setAttribute("uv",new Mn(T,m)),I.setAttribute("faceIndex",new Mn(E,u)),e.push(I),s>Xi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Jo(n,e,t){const i=new Pn(n,e,t);return i.texture.mapping=mr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qs(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Gd(n,e,t){const i=new Float32Array(Mi),s=new O(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:co(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Qo(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:co(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function el(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:co(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function co(){return`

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
	`}function Vd(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===fa||l===da,h=l===$i||l===ji;if(c||h){let d=e.get(o);const p=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new jo(n)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new jo(n)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Wd(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&ws("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Xd(n,e,t,i){const s={},r=new WeakMap;function a(d){const p=d.target;p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id];const f=r.get(p);f&&(e.remove(f),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(d,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,t.memory.geometries++),p}function l(d){const p=d.attributes;for(const f in p)e.update(p[f],n.ARRAY_BUFFER)}function c(d){const p=[],f=d.index,g=d.attributes.position;let _=0;if(f!==null){const w=f.array;_=f.version;for(let T=0,E=w.length;T<E;T+=3){const I=w[T+0],P=w[T+1],F=w[T+2];p.push(I,P,P,F,F,I)}}else if(g!==void 0){const w=g.array;_=g.version;for(let T=0,E=w.length/3-1;T<E;T+=3){const I=T+0,P=T+1,F=T+2;p.push(I,P,P,F,F,I)}}else return;const m=new(Fl(p)?Hl:kl)(p,1);m.version=_;const u=r.get(d);u&&e.remove(u),r.set(d,m)}function h(d){const p=r.get(d);if(p){const f=d.index;f!==null&&p.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function qd(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){n.drawElements(i,f,r,p*a),t.update(f,i,1)}function c(p,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,p*a,g),t.update(f,i,g))}function h(p,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,p,0,g);let m=0;for(let u=0;u<g;u++)m+=f[u];t.update(m,i,1)}function d(p,f,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<p.length;u++)c(p[u]/a,f[u],_[u]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,p,0,_,0,g);let u=0;for(let w=0;w<g;w++)u+=f[w]*_[w];t.update(u,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Yd(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Kd(n,e,t){const i=new WeakMap,s=new Ot;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let p=i.get(o);if(p===void 0||p.count!==d){let y=function(){H.dispose(),i.delete(o),o.removeEventListener("dispose",y)};var f=y;p!==void 0&&p.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],w=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let E=0;g===!0&&(E=1),_===!0&&(E=2),m===!0&&(E=3);let I=o.attributes.position.count*E,P=1;I>e.maxTextureSize&&(P=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const F=new Float32Array(I*P*4*d),H=new Ol(F,I,P,d);H.type=Gn,H.needsUpdate=!0;const b=E*4;for(let C=0;C<d;C++){const V=u[C],K=w[C],G=T[C],te=I*P*4*C;for(let ne=0;ne<V.count;ne++){const le=ne*b;g===!0&&(s.fromBufferAttribute(V,ne),F[te+le+0]=s.x,F[te+le+1]=s.y,F[te+le+2]=s.z,F[te+le+3]=0),_===!0&&(s.fromBufferAttribute(K,ne),F[te+le+4]=s.x,F[te+le+5]=s.y,F[te+le+6]=s.z,F[te+le+7]=0),m===!0&&(s.fromBufferAttribute(G,ne),F[te+le+8]=s.x,F[te+le+9]=s.y,F[te+le+10]=s.z,F[te+le+11]=G.itemSize===4?s.w:1)}}p={count:d,texture:H,size:new Qe(I,P)},i.set(o,p),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function Zd(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const $l=new rn,tl=new ql(1,1),jl=new Ol,Jl=new ph,Ql=new Wl,nl=[],il=[],sl=new Float32Array(16),rl=new Float32Array(9),al=new Float32Array(4);function ss(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=nl[s];if(r===void 0&&(r=new Float32Array(s),nl[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Gt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Vt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function gr(n,e){let t=il[e];t===void 0&&(t=new Int32Array(e),il[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function $d(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function jd(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2fv(this.addr,e),Vt(t,e)}}function Jd(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;n.uniform3fv(this.addr,e),Vt(t,e)}}function Qd(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4fv(this.addr,e),Vt(t,e)}}function ep(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,i))return;al.set(i),n.uniformMatrix2fv(this.addr,!1,al),Vt(t,i)}}function tp(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,i))return;rl.set(i),n.uniformMatrix3fv(this.addr,!1,rl),Vt(t,i)}}function np(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,i))return;sl.set(i),n.uniformMatrix4fv(this.addr,!1,sl),Vt(t,i)}}function ip(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function sp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2iv(this.addr,e),Vt(t,e)}}function rp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3iv(this.addr,e),Vt(t,e)}}function ap(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4iv(this.addr,e),Vt(t,e)}}function op(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function lp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2uiv(this.addr,e),Vt(t,e)}}function cp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3uiv(this.addr,e),Vt(t,e)}}function hp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4uiv(this.addr,e),Vt(t,e)}}function up(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(tl.compareFunction=Nl,r=tl):r=$l,t.setTexture2D(e||r,s)}function fp(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Jl,s)}function dp(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Ql,s)}function pp(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||jl,s)}function mp(n){switch(n){case 5126:return $d;case 35664:return jd;case 35665:return Jd;case 35666:return Qd;case 35674:return ep;case 35675:return tp;case 35676:return np;case 5124:case 35670:return ip;case 35667:case 35671:return sp;case 35668:case 35672:return rp;case 35669:case 35673:return ap;case 5125:return op;case 36294:return lp;case 36295:return cp;case 36296:return hp;case 35678:case 36198:case 36298:case 36306:case 35682:return up;case 35679:case 36299:case 36307:return fp;case 35680:case 36300:case 36308:case 36293:return dp;case 36289:case 36303:case 36311:case 36292:return pp}}function gp(n,e){n.uniform1fv(this.addr,e)}function _p(n,e){const t=ss(e,this.size,2);n.uniform2fv(this.addr,t)}function vp(n,e){const t=ss(e,this.size,3);n.uniform3fv(this.addr,t)}function Sp(n,e){const t=ss(e,this.size,4);n.uniform4fv(this.addr,t)}function Mp(n,e){const t=ss(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function xp(n,e){const t=ss(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function yp(n,e){const t=ss(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function bp(n,e){n.uniform1iv(this.addr,e)}function wp(n,e){n.uniform2iv(this.addr,e)}function Ep(n,e){n.uniform3iv(this.addr,e)}function Tp(n,e){n.uniform4iv(this.addr,e)}function Ap(n,e){n.uniform1uiv(this.addr,e)}function Rp(n,e){n.uniform2uiv(this.addr,e)}function Cp(n,e){n.uniform3uiv(this.addr,e)}function Pp(n,e){n.uniform4uiv(this.addr,e)}function Lp(n,e,t){const i=this.cache,s=e.length,r=gr(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||$l,r[a])}function Dp(n,e,t){const i=this.cache,s=e.length,r=gr(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Jl,r[a])}function Ip(n,e,t){const i=this.cache,s=e.length,r=gr(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ql,r[a])}function Up(n,e,t){const i=this.cache,s=e.length,r=gr(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||jl,r[a])}function Np(n){switch(n){case 5126:return gp;case 35664:return _p;case 35665:return vp;case 35666:return Sp;case 35674:return Mp;case 35675:return xp;case 35676:return yp;case 5124:case 35670:return bp;case 35667:case 35671:return wp;case 35668:case 35672:return Ep;case 35669:case 35673:return Tp;case 5125:return Ap;case 36294:return Rp;case 36295:return Cp;case 36296:return Pp;case 35678:case 36198:case 36298:case 36306:case 35682:return Lp;case 35679:case 36299:case 36307:return Dp;case 35680:case 36300:case 36308:case 36293:return Ip;case 36289:case 36303:case 36311:case 36292:return Up}}class Fp{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=mp(t.type)}}class Op{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Np(t.type)}}class Bp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Zr=/(\w+)(\])?(\[|\.)?/g;function ol(n,e){n.seq.push(e),n.map[e.id]=e}function zp(n,e,t){const i=n.name,s=i.length;for(Zr.lastIndex=0;;){const r=Zr.exec(i),a=Zr.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ol(t,c===void 0?new Fp(o,n,e):new Op(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Bp(o),ol(t,d)),t=d}}}class or{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);zp(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function ll(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const kp=37297;let Hp=0;function Gp(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const cl=new rt;function Vp(n){Mt._getMatrix(cl,Mt.workingColorSpace,n);const e=`mat3( ${cl.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(n)){case cr:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function hl(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Gp(n.getShaderSource(e),o)}else return r}function Wp(n,e){const t=Vp(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Xp(n,e){let t;switch(e){case Rc:t="Linear";break;case Cc:t="Reinhard";break;case Pc:t="Cineon";break;case El:t="ACESFilmic";break;case Dc:t="AgX";break;case Ic:t="Neutral";break;case Lc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const er=new O;function qp(){Mt.getLuminanceCoefficients(er);const n=er.x.toFixed(4),e=er.y.toFixed(4),t=er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yp(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ds).join(`
`)}function Kp(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Zp(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ds(n){return n!==""}function ul(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fl(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const $p=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wa(n){return n.replace($p,Jp)}const jp=new Map;function Jp(n,e){let t=at[e];if(t===void 0){const i=jp.get(e);if(i!==void 0)t=at[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Wa(t)}const Qp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dl(n){return n.replace(Qp,e0)}function e0(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pl(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function t0(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===bl?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===wl?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===kn&&(e="SHADOWMAP_TYPE_VSM"),e}function n0(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case $i:case ji:e="ENVMAP_TYPE_CUBE";break;case mr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function i0(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ji&&(e="ENVMAP_MODE_REFRACTION"),e}function s0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ka:e="ENVMAP_BLENDING_MULTIPLY";break;case Tc:e="ENVMAP_BLENDING_MIX";break;case Ac:e="ENVMAP_BLENDING_ADD";break}return e}function r0(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function a0(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=t0(t),c=n0(t),h=i0(t),d=s0(t),p=r0(t),f=Yp(t),g=Kp(r),_=s.createProgram();let m,u,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ds).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ds).join(`
`),u.length>0&&(u+=`
`)):(m=[pl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ds).join(`
`),u=[pl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?at.tonemapping_pars_fragment:"",t.toneMapping!==ti?Xp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,Wp("linearToOutputTexel",t.outputColorSpace),qp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ds).join(`
`)),a=Wa(a),a=ul(a,t),a=fl(a,t),o=Wa(o),o=ul(o,t),o=fl(o,t),a=dl(a),o=dl(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===So?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===So?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const T=w+m+a,E=w+u+o,I=ll(s,s.VERTEX_SHADER,T),P=ll(s,s.FRAGMENT_SHADER,E);s.attachShader(_,I),s.attachShader(_,P),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function F(C){if(n.debug.checkShaderErrors){const V=s.getProgramInfoLog(_)||"",K=s.getShaderInfoLog(I)||"",G=s.getShaderInfoLog(P)||"",te=V.trim(),ne=K.trim(),le=G.trim();let J=!0,ue=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,I,P);else{const Te=hl(s,I,"vertex"),_e=hl(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+te+`
`+Te+`
`+_e)}else te!==""?console.warn("THREE.WebGLProgram: Program Info Log:",te):(ne===""||le==="")&&(ue=!1);ue&&(C.diagnostics={runnable:J,programLog:te,vertexShader:{log:ne,prefix:m},fragmentShader:{log:le,prefix:u}})}s.deleteShader(I),s.deleteShader(P),H=new or(s,_),b=Zp(s,_)}let H;this.getUniforms=function(){return H===void 0&&F(this),H};let b;this.getAttributes=function(){return b===void 0&&F(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,kp)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hp++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=P,this}let o0=0;class l0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new c0(e),t.set(e,i)),i}}class c0{constructor(e){this.id=o0++,this.code=e,this.usedTimes=0}}function h0(n,e,t,i,s,r,a){const o=new Bl,l=new l0,c=new Set,h=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,C,V,K){const G=V.fog,te=K.geometry,ne=b.isMeshStandardMaterial?V.environment:null,le=(b.isMeshStandardMaterial?t:e).get(b.envMap||ne),J=le&&le.mapping===mr?le.image.height:null,ue=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const Te=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,_e=Te!==void 0?Te.length:0;let nt=0;te.morphAttributes.position!==void 0&&(nt=1),te.morphAttributes.normal!==void 0&&(nt=2),te.morphAttributes.color!==void 0&&(nt=3);let re,Re,Ie,Z;if(ue){const _t=Dn[ue];re=_t.vertexShader,Re=_t.fragmentShader}else re=b.vertexShader,Re=b.fragmentShader,l.update(b),Ie=l.getVertexShaderID(b),Z=l.getFragmentShaderID(b);const ie=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),ze=K.isInstancedMesh===!0,Ce=K.isBatchedMesh===!0,Ke=!!b.map,ot=!!b.matcap,R=!!le,it=!!b.aoMap,Ye=!!b.lightMap,Ge=!!b.bumpMap,Le=!!b.normalMap,xt=!!b.displacementMap,Ne=!!b.emissiveMap,Ze=!!b.metalnessMap,yt=!!b.roughnessMap,bt=b.anisotropy>0,A=b.clearcoat>0,v=b.dispersion>0,X=b.iridescence>0,se=b.sheen>0,ce=b.transmission>0,ee=bt&&!!b.anisotropyMap,Oe=A&&!!b.clearcoatMap,ve=A&&!!b.clearcoatNormalMap,Fe=A&&!!b.clearcoatRoughnessMap,ke=X&&!!b.iridescenceMap,he=X&&!!b.iridescenceThicknessMap,ye=se&&!!b.sheenColorMap,Je=se&&!!b.sheenRoughnessMap,He=!!b.specularMap,be=!!b.specularColorMap,st=!!b.specularIntensityMap,z=ce&&!!b.transmissionMap,me=ce&&!!b.thicknessMap,xe=!!b.gradientMap,Ue=!!b.alphaMap,pe=b.alphaTest>0,oe=!!b.alphaHash,De=!!b.extensions;let tt=ti;b.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(tt=n.toneMapping);const gt={shaderID:ue,shaderType:b.type,shaderName:b.name,vertexShader:re,fragmentShader:Re,defines:b.defines,customVertexShaderID:Ie,customFragmentShaderID:Z,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Ce,batchingColor:Ce&&K._colorsTexture!==null,instancing:ze,instancingColor:ze&&K.instanceColor!==null,instancingMorph:ze&&K.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Ji,alphaToCoverage:!!b.alphaToCoverage,map:Ke,matcap:ot,envMap:R,envMapMode:R&&le.mapping,envMapCubeUVHeight:J,aoMap:it,lightMap:Ye,bumpMap:Ge,normalMap:Le,displacementMap:p&&xt,emissiveMap:Ne,normalMapObjectSpace:Le&&b.normalMapType===Oc,normalMapTangentSpace:Le&&b.normalMapType===to,metalnessMap:Ze,roughnessMap:yt,anisotropy:bt,anisotropyMap:ee,clearcoat:A,clearcoatMap:Oe,clearcoatNormalMap:ve,clearcoatRoughnessMap:Fe,dispersion:v,iridescence:X,iridescenceMap:ke,iridescenceThicknessMap:he,sheen:se,sheenColorMap:ye,sheenRoughnessMap:Je,specularMap:He,specularColorMap:be,specularIntensityMap:st,transmission:ce,transmissionMap:z,thicknessMap:me,gradientMap:xe,opaque:b.transparent===!1&&b.blending===bi&&b.alphaToCoverage===!1,alphaMap:Ue,alphaTest:pe,alphaHash:oe,combine:b.combine,mapUv:Ke&&_(b.map.channel),aoMapUv:it&&_(b.aoMap.channel),lightMapUv:Ye&&_(b.lightMap.channel),bumpMapUv:Ge&&_(b.bumpMap.channel),normalMapUv:Le&&_(b.normalMap.channel),displacementMapUv:xt&&_(b.displacementMap.channel),emissiveMapUv:Ne&&_(b.emissiveMap.channel),metalnessMapUv:Ze&&_(b.metalnessMap.channel),roughnessMapUv:yt&&_(b.roughnessMap.channel),anisotropyMapUv:ee&&_(b.anisotropyMap.channel),clearcoatMapUv:Oe&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:ve&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:he&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Je&&_(b.sheenRoughnessMap.channel),specularMapUv:He&&_(b.specularMap.channel),specularColorMapUv:be&&_(b.specularColorMap.channel),specularIntensityMapUv:st&&_(b.specularIntensityMap.channel),transmissionMapUv:z&&_(b.transmissionMap.channel),thicknessMapUv:me&&_(b.thicknessMap.channel),alphaMapUv:Ue&&_(b.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(Le||bt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!te.attributes.uv&&(Ke||Ue),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:de,skinning:K.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:nt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:tt,decodeVideoTexture:Ke&&b.map.isVideoTexture===!0&&Mt.getTransfer(b.map.colorSpace)===Et,decodeVideoTextureEmissive:Ne&&b.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(b.emissiveMap.colorSpace)===Et,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===zt,flipSided:b.side===sn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:De&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&b.extensions.multiDraw===!0||Ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt}function u(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const C in b.defines)y.push(C),y.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(w(y,b),T(y,b),y.push(n.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function w(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function T(b,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),b.push(o.mask)}function E(b){const y=g[b.type];let C;if(y){const V=Dn[y];C=fr.clone(V.uniforms)}else C=b.uniforms;return C}function I(b,y){let C;for(let V=0,K=h.length;V<K;V++){const G=h[V];if(G.cacheKey===y){C=G,++C.usedTimes;break}}return C===void 0&&(C=new a0(n,y,b,r),h.push(C)),C}function P(b){if(--b.usedTimes===0){const y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function F(b){l.remove(b)}function H(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:E,acquireProgram:I,releaseProgram:P,releaseShaderCache:F,programs:h,dispose:H}}function u0(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function f0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function ml(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function gl(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d,p,f,g,_,m){let u=n[e];return u===void 0?(u={id:d.id,object:d,geometry:p,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},n[e]=u):(u.id=d.id,u.object=d,u.geometry=p,u.material=f,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=_,u.group=m),e++,u}function o(d,p,f,g,_,m){const u=a(d,p,f,g,_,m);f.transmission>0?i.push(u):f.transparent===!0?s.push(u):t.push(u)}function l(d,p,f,g,_,m){const u=a(d,p,f,g,_,m);f.transmission>0?i.unshift(u):f.transparent===!0?s.unshift(u):t.unshift(u)}function c(d,p){t.length>1&&t.sort(d||f0),i.length>1&&i.sort(p||ml),s.length>1&&s.sort(p||ml)}function h(){for(let d=e,p=n.length;d<p;d++){const f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function d0(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new gl,n.set(i,[a])):s>=r.length?(a=new gl,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function p0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Se};break;case"SpotLight":t={position:new O,direction:new O,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function m0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let g0=0;function _0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function v0(n){const e=new p0,t=m0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);const s=new O,r=new Dt,a=new Dt;function o(c){let h=0,d=0,p=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,g=0,_=0,m=0,u=0,w=0,T=0,E=0,I=0,P=0,F=0;c.sort(_0);for(let b=0,y=c.length;b<y;b++){const C=c[b],V=C.color,K=C.intensity,G=C.distance,te=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=V.r*K,d+=V.g*K,p+=V.b*K;else if(C.isLightProbe){for(let ne=0;ne<9;ne++)i.probe[ne].addScaledVector(C.sh.coefficients[ne],K);F++}else if(C.isDirectionalLight){const ne=e.get(C);if(ne.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const le=C.shadow,J=t.get(C);J.shadowIntensity=le.intensity,J.shadowBias=le.bias,J.shadowNormalBias=le.normalBias,J.shadowRadius=le.radius,J.shadowMapSize=le.mapSize,i.directionalShadow[f]=J,i.directionalShadowMap[f]=te,i.directionalShadowMatrix[f]=C.shadow.matrix,w++}i.directional[f]=ne,f++}else if(C.isSpotLight){const ne=e.get(C);ne.position.setFromMatrixPosition(C.matrixWorld),ne.color.copy(V).multiplyScalar(K),ne.distance=G,ne.coneCos=Math.cos(C.angle),ne.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),ne.decay=C.decay,i.spot[_]=ne;const le=C.shadow;if(C.map&&(i.spotLightMap[I]=C.map,I++,le.updateMatrices(C),C.castShadow&&P++),i.spotLightMatrix[_]=le.matrix,C.castShadow){const J=t.get(C);J.shadowIntensity=le.intensity,J.shadowBias=le.bias,J.shadowNormalBias=le.normalBias,J.shadowRadius=le.radius,J.shadowMapSize=le.mapSize,i.spotShadow[_]=J,i.spotShadowMap[_]=te,E++}_++}else if(C.isRectAreaLight){const ne=e.get(C);ne.color.copy(V).multiplyScalar(K),ne.halfWidth.set(C.width*.5,0,0),ne.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=ne,m++}else if(C.isPointLight){const ne=e.get(C);if(ne.color.copy(C.color).multiplyScalar(C.intensity),ne.distance=C.distance,ne.decay=C.decay,C.castShadow){const le=C.shadow,J=t.get(C);J.shadowIntensity=le.intensity,J.shadowBias=le.bias,J.shadowNormalBias=le.normalBias,J.shadowRadius=le.radius,J.shadowMapSize=le.mapSize,J.shadowCameraNear=le.camera.near,J.shadowCameraFar=le.camera.far,i.pointShadow[g]=J,i.pointShadowMap[g]=te,i.pointShadowMatrix[g]=C.shadow.matrix,T++}i.point[g]=ne,g++}else if(C.isHemisphereLight){const ne=e.get(C);ne.skyColor.copy(C.color).multiplyScalar(K),ne.groundColor.copy(C.groundColor).multiplyScalar(K),i.hemi[u]=ne,u++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=p;const H=i.hash;(H.directionalLength!==f||H.pointLength!==g||H.spotLength!==_||H.rectAreaLength!==m||H.hemiLength!==u||H.numDirectionalShadows!==w||H.numPointShadows!==T||H.numSpotShadows!==E||H.numSpotMaps!==I||H.numLightProbes!==F)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=u,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=E+I-P,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=F,H.directionalLength=f,H.pointLength=g,H.spotLength=_,H.rectAreaLength=m,H.hemiLength=u,H.numDirectionalShadows=w,H.numPointShadows=T,H.numSpotShadows=E,H.numSpotMaps=I,H.numLightProbes=F,i.version=g0++)}function l(c,h){let d=0,p=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let u=0,w=c.length;u<w;u++){const T=c[u];if(T.isDirectionalLight){const E=i.directional[d];E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),d++}else if(T.isSpotLight){const E=i.spot[f];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),f++}else if(T.isRectAreaLight){const E=i.rectArea[g];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),g++}else if(T.isPointLight){const E=i.point[p];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(m),p++}else if(T.isHemisphereLight){const E=i.hemi[_];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function _l(n){const e=new v0(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function S0(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new _l(n),e.set(s,[o])):r>=a.length?(o=new _l(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const M0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x0=`uniform sampler2D shadow_pass;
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
}`;function y0(n,e,t){let i=new ao;const s=new Qe,r=new Qe,a=new Ot,o=new Wh({depthPacking:Fc}),l=new Xh,c={},h=t.maxTextureSize,d={[ni]:sn,[sn]:ni,[zt]:zt},p=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:M0,fragmentShader:x0}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const g=new kt;g.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ge(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bl;let u=this.type;this.render=function(P,F,H){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;const b=n.getRenderTarget(),y=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),V=n.state;V.setBlending(Vn),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const K=u!==kn&&this.type===kn,G=u===kn&&this.type!==kn;for(let te=0,ne=P.length;te<ne;te++){const le=P[te],J=le.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",le,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);const ue=J.getFrameExtents();if(s.multiply(ue),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ue.x),s.x=r.x*ue.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ue.y),s.y=r.y*ue.y,J.mapSize.y=r.y)),J.map===null||K===!0||G===!0){const _e=this.type!==kn?{minFilter:Cn,magFilter:Cn}:{};J.map!==null&&J.map.dispose(),J.map=new Pn(s.x,s.y,_e),J.map.texture.name=le.name+".shadowMap",J.camera.updateProjectionMatrix()}n.setRenderTarget(J.map),n.clear();const Te=J.getViewportCount();for(let _e=0;_e<Te;_e++){const nt=J.getViewport(_e);a.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),V.viewport(a),J.updateMatrices(le,_e),i=J.getFrustum(),E(F,H,J.camera,le,this.type)}J.isPointLightShadow!==!0&&this.type===kn&&w(J,H),J.needsUpdate=!1}u=this.type,m.needsUpdate=!1,n.setRenderTarget(b,y,C)};function w(P,F){const H=e.update(_);p.defines.VSM_SAMPLES!==P.blurSamples&&(p.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Pn(s.x,s.y)),p.uniforms.shadow_pass.value=P.map.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(F,null,H,p,_,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(F,null,H,f,_,null)}function T(P,F,H,b){let y=null;const C=H.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(C!==void 0)y=C;else if(y=H.isPointLight===!0?l:o,n.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){const V=y.uuid,K=F.uuid;let G=c[V];G===void 0&&(G={},c[V]=G);let te=G[K];te===void 0&&(te=y.clone(),G[K]=te,F.addEventListener("dispose",I)),y=te}if(y.visible=F.visible,y.wireframe=F.wireframe,b===kn?y.side=F.shadowSide!==null?F.shadowSide:F.side:y.side=F.shadowSide!==null?F.shadowSide:d[F.side],y.alphaMap=F.alphaMap,y.alphaTest=F.alphaToCoverage===!0?.5:F.alphaTest,y.map=F.map,y.clipShadows=F.clipShadows,y.clippingPlanes=F.clippingPlanes,y.clipIntersection=F.clipIntersection,y.displacementMap=F.displacementMap,y.displacementScale=F.displacementScale,y.displacementBias=F.displacementBias,y.wireframeLinewidth=F.wireframeLinewidth,y.linewidth=F.linewidth,H.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const V=n.properties.get(y);V.light=H}return y}function E(P,F,H,b,y){if(P.visible===!1)return;if(P.layers.test(F.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&y===kn)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,P.matrixWorld);const K=e.update(P),G=P.material;if(Array.isArray(G)){const te=K.groups;for(let ne=0,le=te.length;ne<le;ne++){const J=te[ne],ue=G[J.materialIndex];if(ue&&ue.visible){const Te=T(P,ue,b,y);P.onBeforeShadow(n,P,F,H,K,Te,J),n.renderBufferDirect(H,null,K,Te,P,J),P.onAfterShadow(n,P,F,H,K,Te,J)}}}else if(G.visible){const te=T(P,G,b,y);P.onBeforeShadow(n,P,F,H,K,te,null),n.renderBufferDirect(H,null,K,te,P,null),P.onAfterShadow(n,P,F,H,K,te,null)}}const V=P.children;for(let K=0,G=V.length;K<G;K++)E(V[K],F,H,b,y)}function I(P){P.target.removeEventListener("dispose",I);for(const H in c){const b=c[H],y=P.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}const b0={[ra]:aa,[oa]:ha,[la]:ua,[Zi]:ca,[aa]:ra,[ha]:oa,[ua]:la,[ca]:Zi};function w0(n,e){function t(){let z=!1;const me=new Ot;let xe=null;const Ue=new Ot(0,0,0,0);return{setMask:function(pe){xe!==pe&&!z&&(n.colorMask(pe,pe,pe,pe),xe=pe)},setLocked:function(pe){z=pe},setClear:function(pe,oe,De,tt,gt){gt===!0&&(pe*=tt,oe*=tt,De*=tt),me.set(pe,oe,De,tt),Ue.equals(me)===!1&&(n.clearColor(pe,oe,De,tt),Ue.copy(me))},reset:function(){z=!1,xe=null,Ue.set(-1,0,0,0)}}}function i(){let z=!1,me=!1,xe=null,Ue=null,pe=null;return{setReversed:function(oe){if(me!==oe){const De=e.get("EXT_clip_control");oe?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),me=oe;const tt=pe;pe=null,this.setClear(tt)}},getReversed:function(){return me},setTest:function(oe){oe?ie(n.DEPTH_TEST):de(n.DEPTH_TEST)},setMask:function(oe){xe!==oe&&!z&&(n.depthMask(oe),xe=oe)},setFunc:function(oe){if(me&&(oe=b0[oe]),Ue!==oe){switch(oe){case ra:n.depthFunc(n.NEVER);break;case aa:n.depthFunc(n.ALWAYS);break;case oa:n.depthFunc(n.LESS);break;case Zi:n.depthFunc(n.LEQUAL);break;case la:n.depthFunc(n.EQUAL);break;case ca:n.depthFunc(n.GEQUAL);break;case ha:n.depthFunc(n.GREATER);break;case ua:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ue=oe}},setLocked:function(oe){z=oe},setClear:function(oe){pe!==oe&&(me&&(oe=1-oe),n.clearDepth(oe),pe=oe)},reset:function(){z=!1,xe=null,Ue=null,pe=null,me=!1}}}function s(){let z=!1,me=null,xe=null,Ue=null,pe=null,oe=null,De=null,tt=null,gt=null;return{setTest:function(_t){z||(_t?ie(n.STENCIL_TEST):de(n.STENCIL_TEST))},setMask:function(_t){me!==_t&&!z&&(n.stencilMask(_t),me=_t)},setFunc:function(_t,U,D){(xe!==_t||Ue!==U||pe!==D)&&(n.stencilFunc(_t,U,D),xe=_t,Ue=U,pe=D)},setOp:function(_t,U,D){(oe!==_t||De!==U||tt!==D)&&(n.stencilOp(_t,U,D),oe=_t,De=U,tt=D)},setLocked:function(_t){z=_t},setClear:function(_t){gt!==_t&&(n.clearStencil(_t),gt=_t)},reset:function(){z=!1,me=null,xe=null,Ue=null,pe=null,oe=null,De=null,tt=null,gt=null}}}const r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},d={},p=new WeakMap,f=[],g=null,_=!1,m=null,u=null,w=null,T=null,E=null,I=null,P=null,F=new Se(0,0,0),H=0,b=!1,y=null,C=null,V=null,K=null,G=null;const te=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ne=!1,le=0;const J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(J)[1]),ne=le>=1):J.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),ne=le>=2);let ue=null,Te={};const _e=n.getParameter(n.SCISSOR_BOX),nt=n.getParameter(n.VIEWPORT),re=new Ot().fromArray(_e),Re=new Ot().fromArray(nt);function Ie(z,me,xe,Ue){const pe=new Uint8Array(4),oe=n.createTexture();n.bindTexture(z,oe),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let De=0;De<xe;De++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(me,0,n.RGBA,1,1,Ue,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(me+De,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return oe}const Z={};Z[n.TEXTURE_2D]=Ie(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=Ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=Ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=Ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(n.DEPTH_TEST),a.setFunc(Zi),Ge(!1),Le(po),ie(n.CULL_FACE),it(Vn);function ie(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function de(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function ze(z,me){return d[z]!==me?(n.bindFramebuffer(z,me),d[z]=me,z===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=me),z===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=me),!0):!1}function Ce(z,me){let xe=f,Ue=!1;if(z){xe=p.get(me),xe===void 0&&(xe=[],p.set(me,xe));const pe=z.textures;if(xe.length!==pe.length||xe[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,De=pe.length;oe<De;oe++)xe[oe]=n.COLOR_ATTACHMENT0+oe;xe.length=pe.length,Ue=!0}}else xe[0]!==n.BACK&&(xe[0]=n.BACK,Ue=!0);Ue&&n.drawBuffers(xe)}function Ke(z){return g!==z?(n.useProgram(z),g=z,!0):!1}const ot={[Si]:n.FUNC_ADD,[cc]:n.FUNC_SUBTRACT,[hc]:n.FUNC_REVERSE_SUBTRACT};ot[uc]=n.MIN,ot[fc]=n.MAX;const R={[dc]:n.ZERO,[pc]:n.ONE,[mc]:n.SRC_COLOR,[ia]:n.SRC_ALPHA,[xc]:n.SRC_ALPHA_SATURATE,[Sc]:n.DST_COLOR,[_c]:n.DST_ALPHA,[gc]:n.ONE_MINUS_SRC_COLOR,[sa]:n.ONE_MINUS_SRC_ALPHA,[Mc]:n.ONE_MINUS_DST_COLOR,[vc]:n.ONE_MINUS_DST_ALPHA,[yc]:n.CONSTANT_COLOR,[bc]:n.ONE_MINUS_CONSTANT_COLOR,[wc]:n.CONSTANT_ALPHA,[Ec]:n.ONE_MINUS_CONSTANT_ALPHA};function it(z,me,xe,Ue,pe,oe,De,tt,gt,_t){if(z===Vn){_===!0&&(de(n.BLEND),_=!1);return}if(_===!1&&(ie(n.BLEND),_=!0),z!==lc){if(z!==m||_t!==b){if((u!==Si||E!==Si)&&(n.blendEquation(n.FUNC_ADD),u=Si,E=Si),_t)switch(z){case bi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case on:n.blendFunc(n.ONE,n.ONE);break;case mo:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case go:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case bi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case on:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case mo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case go:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}w=null,T=null,I=null,P=null,F.set(0,0,0),H=0,m=z,b=_t}return}pe=pe||me,oe=oe||xe,De=De||Ue,(me!==u||pe!==E)&&(n.blendEquationSeparate(ot[me],ot[pe]),u=me,E=pe),(xe!==w||Ue!==T||oe!==I||De!==P)&&(n.blendFuncSeparate(R[xe],R[Ue],R[oe],R[De]),w=xe,T=Ue,I=oe,P=De),(tt.equals(F)===!1||gt!==H)&&(n.blendColor(tt.r,tt.g,tt.b,gt),F.copy(tt),H=gt),m=z,b=!1}function Ye(z,me){z.side===zt?de(n.CULL_FACE):ie(n.CULL_FACE);let xe=z.side===sn;me&&(xe=!xe),Ge(xe),z.blending===bi&&z.transparent===!1?it(Vn):it(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);const Ue=z.stencilWrite;o.setTest(Ue),Ue&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ne(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):de(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(z){y!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),y=z)}function Le(z){z!==ac?(ie(n.CULL_FACE),z!==C&&(z===po?n.cullFace(n.BACK):z===oc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):de(n.CULL_FACE),C=z}function xt(z){z!==V&&(ne&&n.lineWidth(z),V=z)}function Ne(z,me,xe){z?(ie(n.POLYGON_OFFSET_FILL),(K!==me||G!==xe)&&(n.polygonOffset(me,xe),K=me,G=xe)):de(n.POLYGON_OFFSET_FILL)}function Ze(z){z?ie(n.SCISSOR_TEST):de(n.SCISSOR_TEST)}function yt(z){z===void 0&&(z=n.TEXTURE0+te-1),ue!==z&&(n.activeTexture(z),ue=z)}function bt(z,me,xe){xe===void 0&&(ue===null?xe=n.TEXTURE0+te-1:xe=ue);let Ue=Te[xe];Ue===void 0&&(Ue={type:void 0,texture:void 0},Te[xe]=Ue),(Ue.type!==z||Ue.texture!==me)&&(ue!==xe&&(n.activeTexture(xe),ue=xe),n.bindTexture(z,me||Z[z]),Ue.type=z,Ue.texture=me)}function A(){const z=Te[ue];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function se(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ce(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ee(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ve(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Fe(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ke(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function he(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ye(z){re.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),re.copy(z))}function Je(z){Re.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),Re.copy(z))}function He(z,me){let xe=c.get(me);xe===void 0&&(xe=new WeakMap,c.set(me,xe));let Ue=xe.get(z);Ue===void 0&&(Ue=n.getUniformBlockIndex(me,z.name),xe.set(z,Ue))}function be(z,me){const Ue=c.get(me).get(z);l.get(me)!==Ue&&(n.uniformBlockBinding(me,Ue,z.__bindingPointIndex),l.set(me,Ue))}function st(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ue=null,Te={},d={},p=new WeakMap,f=[],g=null,_=!1,m=null,u=null,w=null,T=null,E=null,I=null,P=null,F=new Se(0,0,0),H=0,b=!1,y=null,C=null,V=null,K=null,G=null,re.set(0,0,n.canvas.width,n.canvas.height),Re.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:de,bindFramebuffer:ze,drawBuffers:Ce,useProgram:Ke,setBlending:it,setMaterial:Ye,setFlipSided:Ge,setCullFace:Le,setLineWidth:xt,setPolygonOffset:Ne,setScissorTest:Ze,activeTexture:yt,bindTexture:bt,unbindTexture:A,compressedTexImage2D:v,compressedTexImage3D:X,texImage2D:ke,texImage3D:he,updateUBOMapping:He,uniformBlockBinding:be,texStorage2D:ve,texStorage3D:Fe,texSubImage2D:se,texSubImage3D:ce,compressedTexSubImage2D:ee,compressedTexSubImage3D:Oe,scissor:ye,viewport:Je,reset:st}}function E0(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qe,h=new WeakMap;let d;const p=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,v){return f?new OffscreenCanvas(A,v):ur("canvas")}function _(A,v,X){let se=1;const ce=bt(A);if((ce.width>X||ce.height>X)&&(se=X/Math.max(ce.width,ce.height)),se<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const ee=Math.floor(se*ce.width),Oe=Math.floor(se*ce.height);d===void 0&&(d=g(ee,Oe));const ve=v?g(ee,Oe):d;return ve.width=ee,ve.height=Oe,ve.getContext("2d").drawImage(A,0,0,ee,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ee+"x"+Oe+")."),ve}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),A;return A}function m(A){return A.generateMipmaps}function u(A){n.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(A,v,X,se,ce=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ee=v;if(v===n.RED&&(X===n.FLOAT&&(ee=n.R32F),X===n.HALF_FLOAT&&(ee=n.R16F),X===n.UNSIGNED_BYTE&&(ee=n.R8)),v===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.R8UI),X===n.UNSIGNED_SHORT&&(ee=n.R16UI),X===n.UNSIGNED_INT&&(ee=n.R32UI),X===n.BYTE&&(ee=n.R8I),X===n.SHORT&&(ee=n.R16I),X===n.INT&&(ee=n.R32I)),v===n.RG&&(X===n.FLOAT&&(ee=n.RG32F),X===n.HALF_FLOAT&&(ee=n.RG16F),X===n.UNSIGNED_BYTE&&(ee=n.RG8)),v===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RG8UI),X===n.UNSIGNED_SHORT&&(ee=n.RG16UI),X===n.UNSIGNED_INT&&(ee=n.RG32UI),X===n.BYTE&&(ee=n.RG8I),X===n.SHORT&&(ee=n.RG16I),X===n.INT&&(ee=n.RG32I)),v===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),X===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),X===n.UNSIGNED_INT&&(ee=n.RGB32UI),X===n.BYTE&&(ee=n.RGB8I),X===n.SHORT&&(ee=n.RGB16I),X===n.INT&&(ee=n.RGB32I)),v===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),X===n.UNSIGNED_INT&&(ee=n.RGBA32UI),X===n.BYTE&&(ee=n.RGBA8I),X===n.SHORT&&(ee=n.RGBA16I),X===n.INT&&(ee=n.RGBA32I)),v===n.RGB&&(X===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),v===n.RGBA){const Oe=ce?cr:Mt.getTransfer(se);X===n.FLOAT&&(ee=n.RGBA32F),X===n.HALF_FLOAT&&(ee=n.RGBA16F),X===n.UNSIGNED_BYTE&&(ee=Oe===Et?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function E(A,v){let X;return A?v===null||v===wi||v===Ms?X=n.DEPTH24_STENCIL8:v===Gn?X=n.DEPTH32F_STENCIL8:v===Ss&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===wi||v===Ms?X=n.DEPTH_COMPONENT24:v===Gn?X=n.DEPTH_COMPONENT32F:v===Ss&&(X=n.DEPTH_COMPONENT16),X}function I(A,v){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Cn&&A.minFilter!==Sn?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function P(A){const v=A.target;v.removeEventListener("dispose",P),H(v),v.isVideoTexture&&h.delete(v)}function F(A){const v=A.target;v.removeEventListener("dispose",F),y(v)}function H(A){const v=i.get(A);if(v.__webglInit===void 0)return;const X=A.source,se=p.get(X);if(se){const ce=se[v.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&b(A),Object.keys(se).length===0&&p.delete(X)}i.remove(A)}function b(A){const v=i.get(A);n.deleteTexture(v.__webglTexture);const X=A.source,se=p.get(X);delete se[v.__cacheKey],a.memory.textures--}function y(A){const v=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(v.__webglFramebuffer[se]))for(let ce=0;ce<v.__webglFramebuffer[se].length;ce++)n.deleteFramebuffer(v.__webglFramebuffer[se][ce]);else n.deleteFramebuffer(v.__webglFramebuffer[se]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[se])}else{if(Array.isArray(v.__webglFramebuffer))for(let se=0;se<v.__webglFramebuffer.length;se++)n.deleteFramebuffer(v.__webglFramebuffer[se]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let se=0;se<v.__webglColorRenderbuffer.length;se++)v.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[se]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const X=A.textures;for(let se=0,ce=X.length;se<ce;se++){const ee=i.get(X[se]);ee.__webglTexture&&(n.deleteTexture(ee.__webglTexture),a.memory.textures--),i.remove(X[se])}i.remove(A)}let C=0;function V(){C=0}function K(){const A=C;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),C+=1,A}function G(A){const v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function te(A,v){const X=i.get(A);if(A.isVideoTexture&&Ze(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&X.__version!==A.version){const se=A.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(X,A,v);return}}else A.isExternalTexture&&(X.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+v)}function ne(A,v){const X=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){Z(X,A,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+v)}function le(A,v){const X=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){Z(X,A,v);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+v)}function J(A,v){const X=i.get(A);if(A.version>0&&X.__version!==A.version){ie(X,A,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+v)}const ue={[vs]:n.REPEAT,[yi]:n.CLAMP_TO_EDGE,[pa]:n.MIRRORED_REPEAT},Te={[Cn]:n.NEAREST,[Uc]:n.NEAREST_MIPMAP_NEAREST,[Ps]:n.NEAREST_MIPMAP_LINEAR,[Sn]:n.LINEAR,[vr]:n.LINEAR_MIPMAP_NEAREST,[Jn]:n.LINEAR_MIPMAP_LINEAR},_e={[Bc]:n.NEVER,[Wc]:n.ALWAYS,[zc]:n.LESS,[Nl]:n.LEQUAL,[kc]:n.EQUAL,[Vc]:n.GEQUAL,[Hc]:n.GREATER,[Gc]:n.NOTEQUAL};function nt(A,v){if(v.type===Gn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Sn||v.magFilter===vr||v.magFilter===Ps||v.magFilter===Jn||v.minFilter===Sn||v.minFilter===vr||v.minFilter===Ps||v.minFilter===Jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,ue[v.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,ue[v.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,ue[v.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Te[v.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Te[v.minFilter]),v.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,_e[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Cn||v.minFilter!==Ps&&v.minFilter!==Jn||v.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function re(A,v){let X=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",P));const se=v.source;let ce=p.get(se);ce===void 0&&(ce={},p.set(se,ce));const ee=G(v);if(ee!==A.__cacheKey){ce[ee]===void 0&&(ce[ee]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ce[ee].usedTimes++;const Oe=ce[A.__cacheKey];Oe!==void 0&&(ce[A.__cacheKey].usedTimes--,Oe.usedTimes===0&&b(v)),A.__cacheKey=ee,A.__webglTexture=ce[ee].texture}return X}function Re(A,v,X){return Math.floor(Math.floor(A/X)/v)}function Ie(A,v,X,se){const ee=A.updateRanges;if(ee.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,X,se,v.data);else{ee.sort((he,ye)=>he.start-ye.start);let Oe=0;for(let he=1;he<ee.length;he++){const ye=ee[Oe],Je=ee[he],He=ye.start+ye.count,be=Re(Je.start,v.width,4),st=Re(ye.start,v.width,4);Je.start<=He+1&&be===st&&Re(Je.start+Je.count-1,v.width,4)===be?ye.count=Math.max(ye.count,Je.start+Je.count-ye.start):(++Oe,ee[Oe]=Je)}ee.length=Oe+1;const ve=n.getParameter(n.UNPACK_ROW_LENGTH),Fe=n.getParameter(n.UNPACK_SKIP_PIXELS),ke=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let he=0,ye=ee.length;he<ye;he++){const Je=ee[he],He=Math.floor(Je.start/4),be=Math.ceil(Je.count/4),st=He%v.width,z=Math.floor(He/v.width),me=be,xe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,st),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),t.texSubImage2D(n.TEXTURE_2D,0,st,z,me,xe,X,se,v.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ve),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Fe),n.pixelStorei(n.UNPACK_SKIP_ROWS,ke)}}function Z(A,v,X){let se=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(se=n.TEXTURE_3D);const ce=re(A,v),ee=v.source;t.bindTexture(se,A.__webglTexture,n.TEXTURE0+X);const Oe=i.get(ee);if(ee.version!==Oe.__version||ce===!0){t.activeTexture(n.TEXTURE0+X);const ve=Mt.getPrimaries(Mt.workingColorSpace),Fe=v.colorSpace===Hn?null:Mt.getPrimaries(v.colorSpace),ke=v.colorSpace===Hn||ve===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let he=_(v.image,!1,s.maxTextureSize);he=yt(v,he);const ye=r.convert(v.format,v.colorSpace),Je=r.convert(v.type);let He=T(v.internalFormat,ye,Je,v.colorSpace,v.isVideoTexture);nt(se,v);let be;const st=v.mipmaps,z=v.isVideoTexture!==!0,me=Oe.__version===void 0||ce===!0,xe=ee.dataReady,Ue=I(v,he);if(v.isDepthTexture)He=E(v.format===ys,v.type),me&&(z?t.texStorage2D(n.TEXTURE_2D,1,He,he.width,he.height):t.texImage2D(n.TEXTURE_2D,0,He,he.width,he.height,0,ye,Je,null));else if(v.isDataTexture)if(st.length>0){z&&me&&t.texStorage2D(n.TEXTURE_2D,Ue,He,st[0].width,st[0].height);for(let pe=0,oe=st.length;pe<oe;pe++)be=st[pe],z?xe&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,be.width,be.height,ye,Je,be.data):t.texImage2D(n.TEXTURE_2D,pe,He,be.width,be.height,0,ye,Je,be.data);v.generateMipmaps=!1}else z?(me&&t.texStorage2D(n.TEXTURE_2D,Ue,He,he.width,he.height),xe&&Ie(v,he,ye,Je)):t.texImage2D(n.TEXTURE_2D,0,He,he.width,he.height,0,ye,Je,he.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){z&&me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,He,st[0].width,st[0].height,he.depth);for(let pe=0,oe=st.length;pe<oe;pe++)if(be=st[pe],v.format!==Rn)if(ye!==null)if(z){if(xe)if(v.layerUpdates.size>0){const De=Yo(be.width,be.height,v.format,v.type);for(const tt of v.layerUpdates){const gt=be.data.subarray(tt*De/be.data.BYTES_PER_ELEMENT,(tt+1)*De/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,tt,be.width,be.height,1,ye,gt)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,be.width,be.height,he.depth,ye,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,He,be.width,be.height,he.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?xe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,be.width,be.height,he.depth,ye,Je,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,He,be.width,be.height,he.depth,0,ye,Je,be.data)}else{z&&me&&t.texStorage2D(n.TEXTURE_2D,Ue,He,st[0].width,st[0].height);for(let pe=0,oe=st.length;pe<oe;pe++)be=st[pe],v.format!==Rn?ye!==null?z?xe&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,be.width,be.height,ye,be.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,He,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?xe&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,be.width,be.height,ye,Je,be.data):t.texImage2D(n.TEXTURE_2D,pe,He,be.width,be.height,0,ye,Je,be.data)}else if(v.isDataArrayTexture)if(z){if(me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,He,he.width,he.height,he.depth),xe)if(v.layerUpdates.size>0){const pe=Yo(he.width,he.height,v.format,v.type);for(const oe of v.layerUpdates){const De=he.data.subarray(oe*pe/he.data.BYTES_PER_ELEMENT,(oe+1)*pe/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,oe,he.width,he.height,1,ye,Je,De)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,ye,Je,he.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,He,he.width,he.height,he.depth,0,ye,Je,he.data);else if(v.isData3DTexture)z?(me&&t.texStorage3D(n.TEXTURE_3D,Ue,He,he.width,he.height,he.depth),xe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,ye,Je,he.data)):t.texImage3D(n.TEXTURE_3D,0,He,he.width,he.height,he.depth,0,ye,Je,he.data);else if(v.isFramebufferTexture){if(me)if(z)t.texStorage2D(n.TEXTURE_2D,Ue,He,he.width,he.height);else{let pe=he.width,oe=he.height;for(let De=0;De<Ue;De++)t.texImage2D(n.TEXTURE_2D,De,He,pe,oe,0,ye,Je,null),pe>>=1,oe>>=1}}else if(st.length>0){if(z&&me){const pe=bt(st[0]);t.texStorage2D(n.TEXTURE_2D,Ue,He,pe.width,pe.height)}for(let pe=0,oe=st.length;pe<oe;pe++)be=st[pe],z?xe&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,ye,Je,be):t.texImage2D(n.TEXTURE_2D,pe,He,ye,Je,be);v.generateMipmaps=!1}else if(z){if(me){const pe=bt(he);t.texStorage2D(n.TEXTURE_2D,Ue,He,pe.width,pe.height)}xe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,Je,he)}else t.texImage2D(n.TEXTURE_2D,0,He,ye,Je,he);m(v)&&u(se),Oe.__version=ee.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function ie(A,v,X){if(v.image.length!==6)return;const se=re(A,v),ce=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+X);const ee=i.get(ce);if(ce.version!==ee.__version||se===!0){t.activeTexture(n.TEXTURE0+X);const Oe=Mt.getPrimaries(Mt.workingColorSpace),ve=v.colorSpace===Hn?null:Mt.getPrimaries(v.colorSpace),Fe=v.colorSpace===Hn||Oe===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);const ke=v.isCompressedTexture||v.image[0].isCompressedTexture,he=v.image[0]&&v.image[0].isDataTexture,ye=[];for(let oe=0;oe<6;oe++)!ke&&!he?ye[oe]=_(v.image[oe],!0,s.maxCubemapSize):ye[oe]=he?v.image[oe].image:v.image[oe],ye[oe]=yt(v,ye[oe]);const Je=ye[0],He=r.convert(v.format,v.colorSpace),be=r.convert(v.type),st=T(v.internalFormat,He,be,v.colorSpace),z=v.isVideoTexture!==!0,me=ee.__version===void 0||se===!0,xe=ce.dataReady;let Ue=I(v,Je);nt(n.TEXTURE_CUBE_MAP,v);let pe;if(ke){z&&me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,st,Je.width,Je.height);for(let oe=0;oe<6;oe++){pe=ye[oe].mipmaps;for(let De=0;De<pe.length;De++){const tt=pe[De];v.format!==Rn?He!==null?z?xe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De,0,0,tt.width,tt.height,He,tt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De,st,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De,0,0,tt.width,tt.height,He,be,tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De,st,tt.width,tt.height,0,He,be,tt.data)}}}else{if(pe=v.mipmaps,z&&me){pe.length>0&&Ue++;const oe=bt(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,st,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(he){z?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ye[oe].width,ye[oe].height,He,be,ye[oe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,st,ye[oe].width,ye[oe].height,0,He,be,ye[oe].data);for(let De=0;De<pe.length;De++){const gt=pe[De].image[oe].image;z?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De+1,0,0,gt.width,gt.height,He,be,gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De+1,st,gt.width,gt.height,0,He,be,gt.data)}}else{z?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,He,be,ye[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,st,He,be,ye[oe]);for(let De=0;De<pe.length;De++){const tt=pe[De];z?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De+1,0,0,He,be,tt.image[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,De+1,st,He,be,tt.image[oe])}}}m(v)&&u(n.TEXTURE_CUBE_MAP),ee.__version=ce.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function de(A,v,X,se,ce,ee){const Oe=r.convert(X.format,X.colorSpace),ve=r.convert(X.type),Fe=T(X.internalFormat,Oe,ve,X.colorSpace),ke=i.get(v),he=i.get(X);if(he.__renderTarget=v,!ke.__hasExternalTextures){const ye=Math.max(1,v.width>>ee),Je=Math.max(1,v.height>>ee);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,ee,Fe,ye,Je,v.depth,0,Oe,ve,null):t.texImage2D(ce,ee,Fe,ye,Je,0,Oe,ve,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),Ne(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ce,he.__webglTexture,0,xt(v)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ce,he.__webglTexture,ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ze(A,v,X){if(n.bindRenderbuffer(n.RENDERBUFFER,A),v.depthBuffer){const se=v.depthTexture,ce=se&&se.isDepthTexture?se.type:null,ee=E(v.stencilBuffer,ce),Oe=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=xt(v);Ne(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve,ee,v.width,v.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,ee,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ee,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Oe,n.RENDERBUFFER,A)}else{const se=v.textures;for(let ce=0;ce<se.length;ce++){const ee=se[ce],Oe=r.convert(ee.format,ee.colorSpace),ve=r.convert(ee.type),Fe=T(ee.internalFormat,Oe,ve,ee.colorSpace),ke=xt(v);X&&Ne(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,Fe,v.width,v.height):Ne(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke,Fe,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Fe,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(A,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const se=i.get(v.depthTexture);se.__renderTarget=v,(!se.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),te(v.depthTexture,0);const ce=se.__webglTexture,ee=xt(v);if(v.depthTexture.format===xs)Ne(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0);else if(v.depthTexture.format===ys)Ne(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Ke(A){const v=i.get(A),X=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){const se=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),se){const ce=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,se.removeEventListener("dispose",ce)};se.addEventListener("dispose",ce),v.__depthDisposeCallback=ce}v.__boundDepthTexture=se}if(A.depthTexture&&!v.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");const se=A.texture.mipmaps;se&&se.length>0?Ce(v.__webglFramebuffer[0],A):Ce(v.__webglFramebuffer,A)}else if(X){v.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[se]),v.__webglDepthbuffer[se]===void 0)v.__webglDepthbuffer[se]=n.createRenderbuffer(),ze(v.__webglDepthbuffer[se],A,!1);else{const ce=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=v.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,ee)}}else{const se=A.texture.mipmaps;if(se&&se.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),ze(v.__webglDepthbuffer,A,!1);else{const ce=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,ee)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(A,v,X){const se=i.get(A);v!==void 0&&de(se.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Ke(A)}function R(A){const v=A.texture,X=i.get(A),se=i.get(v);A.addEventListener("dispose",F);const ce=A.textures,ee=A.isWebGLCubeRenderTarget===!0,Oe=ce.length>1;if(Oe||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=v.version,a.memory.textures++),ee){X.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(v.mipmaps&&v.mipmaps.length>0){X.__webglFramebuffer[ve]=[];for(let Fe=0;Fe<v.mipmaps.length;Fe++)X.__webglFramebuffer[ve][Fe]=n.createFramebuffer()}else X.__webglFramebuffer[ve]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){X.__webglFramebuffer=[];for(let ve=0;ve<v.mipmaps.length;ve++)X.__webglFramebuffer[ve]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Oe)for(let ve=0,Fe=ce.length;ve<Fe;ve++){const ke=i.get(ce[ve]);ke.__webglTexture===void 0&&(ke.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&Ne(A)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ve=0;ve<ce.length;ve++){const Fe=ce[ve];X.__webglColorRenderbuffer[ve]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[ve]);const ke=r.convert(Fe.format,Fe.colorSpace),he=r.convert(Fe.type),ye=T(Fe.internalFormat,ke,he,Fe.colorSpace,A.isXRRenderTarget===!0),Je=xt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Je,ye,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,X.__webglColorRenderbuffer[ve])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),ze(X.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ee){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),nt(n.TEXTURE_CUBE_MAP,v);for(let ve=0;ve<6;ve++)if(v.mipmaps&&v.mipmaps.length>0)for(let Fe=0;Fe<v.mipmaps.length;Fe++)de(X.__webglFramebuffer[ve][Fe],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Fe);else de(X.__webglFramebuffer[ve],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);m(v)&&u(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let ve=0,Fe=ce.length;ve<Fe;ve++){const ke=ce[ve],he=i.get(ke);let ye=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ye=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ye,he.__webglTexture),nt(ye,ke),de(X.__webglFramebuffer,A,ke,n.COLOR_ATTACHMENT0+ve,ye,0),m(ke)&&u(ye)}t.unbindTexture()}else{let ve=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ve=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,se.__webglTexture),nt(ve,v),v.mipmaps&&v.mipmaps.length>0)for(let Fe=0;Fe<v.mipmaps.length;Fe++)de(X.__webglFramebuffer[Fe],A,v,n.COLOR_ATTACHMENT0,ve,Fe);else de(X.__webglFramebuffer,A,v,n.COLOR_ATTACHMENT0,ve,0);m(v)&&u(ve),t.unbindTexture()}A.depthBuffer&&Ke(A)}function it(A){const v=A.textures;for(let X=0,se=v.length;X<se;X++){const ce=v[X];if(m(ce)){const ee=w(A),Oe=i.get(ce).__webglTexture;t.bindTexture(ee,Oe),u(ee),t.unbindTexture()}}}const Ye=[],Ge=[];function Le(A){if(A.samples>0){if(Ne(A)===!1){const v=A.textures,X=A.width,se=A.height;let ce=n.COLOR_BUFFER_BIT;const ee=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Oe=i.get(A),ve=v.length>1;if(ve)for(let ke=0;ke<v.length;ke++)t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);const Fe=A.texture.mipmaps;Fe&&Fe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let ke=0;ke<v.length;ke++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),ve){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[ke]);const he=i.get(v[ke]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,he,0)}n.blitFramebuffer(0,0,X,se,0,0,X,se,ce,n.NEAREST),l===!0&&(Ye.length=0,Ge.length=0,Ye.push(n.COLOR_ATTACHMENT0+ke),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ye.push(ee),Ge.push(ee),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ge)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ye))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ve)for(let ke=0;ke<v.length;ke++){t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[ke]);const he=i.get(v[ke]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,he,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const v=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function xt(A){return Math.min(s.maxSamples,A.samples)}function Ne(A){const v=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ze(A){const v=a.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function yt(A,v){const X=A.colorSpace,se=A.format,ce=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||X!==Ji&&X!==Hn&&(Mt.getTransfer(X)===Et?(se!==Rn||ce!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),v}function bt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=V,this.setTexture2D=te,this.setTexture2DArray=ne,this.setTexture3D=le,this.setTextureCube=J,this.rebindTextures=ot,this.setupRenderTarget=R,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Ne}function T0(n,e){function t(i,s=Hn){let r;const a=Mt.getTransfer(s);if(i===Un)return n.UNSIGNED_BYTE;if(i===$a)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ja)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Pl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Al)return n.BYTE;if(i===Rl)return n.SHORT;if(i===Ss)return n.UNSIGNED_SHORT;if(i===Za)return n.INT;if(i===wi)return n.UNSIGNED_INT;if(i===Gn)return n.FLOAT;if(i===Wn)return n.HALF_FLOAT;if(i===Ll)return n.ALPHA;if(i===Dl)return n.RGB;if(i===Rn)return n.RGBA;if(i===xs)return n.DEPTH_COMPONENT;if(i===ys)return n.DEPTH_STENCIL;if(i===Il)return n.RED;if(i===Ja)return n.RED_INTEGER;if(i===Ul)return n.RG;if(i===Qa)return n.RG_INTEGER;if(i===eo)return n.RGBA_INTEGER;if(i===ir||i===sr||i===rr||i===ar)if(a===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ma||i===ga||i===_a||i===va)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Sa||i===Ma||i===xa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Sa||i===Ma)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xa)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ya||i===ba||i===wa||i===Ea||i===Ta||i===Aa||i===Ra||i===Ca||i===Pa||i===La||i===Da||i===Ia||i===Ua||i===Na)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ya)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ba)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wa)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ea)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ta)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Aa)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ra)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ca)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pa)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===La)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Da)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ia)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ua)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Na)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fa||i===Oa||i===Ba)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Fa)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ba)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===za||i===ka||i===Ha||i===Ga)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===za)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ka)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ga)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ms?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const A0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R0=`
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

}`;class C0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Yl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new nn({vertexShader:A0,fragmentShader:R0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ge(new Pt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class P0 extends ns{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,p=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new C0,u={},w=t.getContextAttributes();let T=null,E=null;const I=[],P=[],F=new Qe;let H=null;const b=new vn;b.viewport=new Ot;const y=new vn;y.viewport=new Ot;const C=[b,y],V=new Zh;let K=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ie=I[Z];return ie===void 0&&(ie=new zr,I[Z]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Z){let ie=I[Z];return ie===void 0&&(ie=new zr,I[Z]=ie),ie.getGripSpace()},this.getHand=function(Z){let ie=I[Z];return ie===void 0&&(ie=new zr,I[Z]=ie),ie.getHandSpace()};function te(Z){const ie=P.indexOf(Z.inputSource);if(ie===-1)return;const de=I[ie];de!==void 0&&(de.update(Z.inputSource,Z.frame,c||a),de.dispatchEvent({type:Z.type,data:Z.inputSource}))}function ne(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",ne),s.removeEventListener("inputsourceschange",le);for(let Z=0;Z<I.length;Z++){const ie=P[Z];ie!==null&&(P[Z]=null,I[Z].disconnect(ie))}K=null,G=null,m.reset();for(const Z in u)delete u[Z];e.setRenderTarget(T),f=null,p=null,d=null,s=null,E=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(H),e.setSize(F.width,F.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",ne),s.addEventListener("inputsourceschange",le),w.xrCompatible!==!0&&await t.makeXRCompatible(),H=e.getPixelRatio(),e.getSize(F),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,ze=null,Ce=null;w.depth&&(Ce=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=w.stencil?ys:xs,ze=w.stencil?Ms:wi);const Ke={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(Ke),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),E=new Pn(p.textureWidth,p.textureHeight,{format:Rn,type:Un,depthTexture:new ql(p.textureWidth,p.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const de={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new Pn(f.framebufferWidth,f.framebufferHeight,{format:Rn,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ie.setContext(s),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function le(Z){for(let ie=0;ie<Z.removed.length;ie++){const de=Z.removed[ie],ze=P.indexOf(de);ze>=0&&(P[ze]=null,I[ze].disconnect(de))}for(let ie=0;ie<Z.added.length;ie++){const de=Z.added[ie];let ze=P.indexOf(de);if(ze===-1){for(let Ke=0;Ke<I.length;Ke++)if(Ke>=P.length){P.push(de),ze=Ke;break}else if(P[Ke]===null){P[Ke]=de,ze=Ke;break}if(ze===-1)break}const Ce=I[ze];Ce&&Ce.connect(de)}}const J=new O,ue=new O;function Te(Z,ie,de){J.setFromMatrixPosition(ie.matrixWorld),ue.setFromMatrixPosition(de.matrixWorld);const ze=J.distanceTo(ue),Ce=ie.projectionMatrix.elements,Ke=de.projectionMatrix.elements,ot=Ce[14]/(Ce[10]-1),R=Ce[14]/(Ce[10]+1),it=(Ce[9]+1)/Ce[5],Ye=(Ce[9]-1)/Ce[5],Ge=(Ce[8]-1)/Ce[0],Le=(Ke[8]+1)/Ke[0],xt=ot*Ge,Ne=ot*Le,Ze=ze/(-Ge+Le),yt=Ze*-Ge;if(ie.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(yt),Z.translateZ(Ze),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ce[10]===-1)Z.projectionMatrix.copy(ie.projectionMatrix),Z.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const bt=ot+Ze,A=R+Ze,v=xt-yt,X=Ne+(ze-yt),se=it*R/A*bt,ce=Ye*R/A*bt;Z.projectionMatrix.makePerspective(v,X,se,ce,bt,A),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function _e(Z,ie){ie===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ie.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ie=Z.near,de=Z.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(de=m.depthFar)),V.near=y.near=b.near=ie,V.far=y.far=b.far=de,(K!==V.near||G!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),K=V.near,G=V.far),V.layers.mask=Z.layers.mask|6,b.layers.mask=V.layers.mask&3,y.layers.mask=V.layers.mask&5;const ze=Z.parent,Ce=V.cameras;_e(V,ze);for(let Ke=0;Ke<Ce.length;Ke++)_e(Ce[Ke],ze);Ce.length===2?Te(V,b,y):V.projectionMatrix.copy(b.projectionMatrix),nt(Z,V,ze)};function nt(Z,ie,de){de===null?Z.matrix.copy(ie.matrixWorld):(Z.matrix.copy(de.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ie.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ie.projectionMatrix),Z.projectionMatrixInverse.copy(ie.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=bs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(Z){l=Z,p!==null&&(p.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(Z){return u[Z]};let re=null;function Re(Z,ie){if(h=ie.getViewerPose(c||a),g=ie,h!==null){const de=h.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let ze=!1;de.length!==V.cameras.length&&(V.cameras.length=0,ze=!0);for(let R=0;R<de.length;R++){const it=de[R];let Ye=null;if(f!==null)Ye=f.getViewport(it);else{const Le=d.getViewSubImage(p,it);Ye=Le.viewport,R===0&&(e.setRenderTargetTextures(E,Le.colorTexture,Le.depthStencilTexture),e.setRenderTarget(E))}let Ge=C[R];Ge===void 0&&(Ge=new vn,Ge.layers.enable(R),Ge.viewport=new Ot,C[R]=Ge),Ge.matrix.fromArray(it.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(it.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),R===0&&(V.matrix.copy(Ge.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),ze===!0&&V.cameras.push(Ge)}const Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();const R=d.getDepthInformation(de[0]);R&&R.isValid&&R.texture&&m.init(R,s.renderState)}if(Ce&&Ce.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let R=0;R<de.length;R++){const it=de[R].camera;if(it){let Ye=u[it];Ye||(Ye=new Yl,u[it]=Ye);const Ge=d.getCameraImage(it);Ye.sourceTexture=Ge}}}}for(let de=0;de<I.length;de++){const ze=P[de],Ce=I[de];ze!==null&&Ce!==void 0&&Ce.update(ze,ie,c||a)}re&&re(Z,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),g=null}const Ie=new Zl;Ie.setAnimationLoop(Re),this.setAnimationLoop=function(Z){re=Z},this.dispose=function(){}}}const mi=new Ln,L0=new Dt;function D0(n,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,Gl(n)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,w,T,E){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),p(m,u),u.isMeshPhysicalMaterial&&f(m,u,E)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),_(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,w,T):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===sn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===sn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const w=e.get(u),T=w.envMap,E=w.envMapRotation;T&&(m.envMap.value=T,mi.copy(E),mi.x*=-1,mi.y*=-1,mi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),m.envMapRotation.value.setFromMatrix4(L0.makeRotationFromEuler(mi)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,w,T){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*w,m.scale.value=T*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function p(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function f(m,u,w){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===sn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function _(m,u){const w=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function I0(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,T){const E=T.program;i.uniformBlockBinding(w,E)}function c(w,T){let E=s[w.id];E===void 0&&(g(w),E=h(w),s[w.id]=E,w.addEventListener("dispose",m));const I=T.program;i.updateUBOMapping(w,I);const P=e.render.frame;r[w.id]!==P&&(p(w),r[w.id]=P)}function h(w){const T=d();w.__bindingPointIndex=T;const E=n.createBuffer(),I=w.__size,P=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,I,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,E),E}function d(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(w){const T=s[w.id],E=w.uniforms,I=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let P=0,F=E.length;P<F;P++){const H=Array.isArray(E[P])?E[P]:[E[P]];for(let b=0,y=H.length;b<y;b++){const C=H[b];if(f(C,P,b,I)===!0){const V=C.__offset,K=Array.isArray(C.value)?C.value:[C.value];let G=0;for(let te=0;te<K.length;te++){const ne=K[te],le=_(ne);typeof ne=="number"||typeof ne=="boolean"?(C.__data[0]=ne,n.bufferSubData(n.UNIFORM_BUFFER,V+G,C.__data)):ne.isMatrix3?(C.__data[0]=ne.elements[0],C.__data[1]=ne.elements[1],C.__data[2]=ne.elements[2],C.__data[3]=0,C.__data[4]=ne.elements[3],C.__data[5]=ne.elements[4],C.__data[6]=ne.elements[5],C.__data[7]=0,C.__data[8]=ne.elements[6],C.__data[9]=ne.elements[7],C.__data[10]=ne.elements[8],C.__data[11]=0):(ne.toArray(C.__data,G),G+=le.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(w,T,E,I){const P=w.value,F=T+"_"+E;if(I[F]===void 0)return typeof P=="number"||typeof P=="boolean"?I[F]=P:I[F]=P.clone(),!0;{const H=I[F];if(typeof P=="number"||typeof P=="boolean"){if(H!==P)return I[F]=P,!0}else if(H.equals(P)===!1)return H.copy(P),!0}return!1}function g(w){const T=w.uniforms;let E=0;const I=16;for(let F=0,H=T.length;F<H;F++){const b=Array.isArray(T[F])?T[F]:[T[F]];for(let y=0,C=b.length;y<C;y++){const V=b[y],K=Array.isArray(V.value)?V.value:[V.value];for(let G=0,te=K.length;G<te;G++){const ne=K[G],le=_(ne),J=E%I,ue=J%le.boundary,Te=J+ue;E+=ue,Te!==0&&I-Te<le.storage&&(E+=I-Te),V.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=E,E+=le.storage}}}const P=E%I;return P>0&&(E+=I-P),w.__size=E,w.__cache={},this}function _(w){const T={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(T.boundary=4,T.storage=4):w.isVector2?(T.boundary=8,T.storage=8):w.isVector3||w.isColor?(T.boundary=16,T.storage=12):w.isVector4?(T.boundary=16,T.storage=16):w.isMatrix3?(T.boundary=48,T.storage=48):w.isMatrix4?(T.boundary=64,T.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),T}function m(w){const T=w.target;T.removeEventListener("dispose",m);const E=a.indexOf(T.__bindingPointIndex);a.splice(E,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function u(){for(const w in s)n.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:u}}class U0{constructor(e={}){const{canvas:t=oh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,u=null;const w=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let I=!1;this._outputColorSpace=ln;let P=0,F=0,H=null,b=-1,y=null;const C=new Ot,V=new Ot;let K=null;const G=new Se(0);let te=0,ne=t.width,le=t.height,J=1,ue=null,Te=null;const _e=new Ot(0,0,ne,le),nt=new Ot(0,0,ne,le);let re=!1;const Re=new ao;let Ie=!1,Z=!1;const ie=new Dt,de=new O,ze=new Ot,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ke=!1;function ot(){return H===null?J:1}let R=i;function it(S,k){return t.getContext(S,k)}try{const S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ya}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",pe,!1),R===null){const k="webgl2";if(R=it(k,S),R===null)throw it(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ye,Ge,Le,xt,Ne,Ze,yt,bt,A,v,X,se,ce,ee,Oe,ve,Fe,ke,he,ye,Je,He,be,st;function z(){Ye=new Wd(R),Ye.init(),He=new T0(R,Ye),Ge=new Od(R,Ye,e,He),Le=new w0(R,Ye),Ge.reversedDepthBuffer&&p&&Le.buffers.depth.setReversed(!0),xt=new Yd(R),Ne=new u0,Ze=new E0(R,Ye,Le,Ne,Ge,He,xt),yt=new zd(E),bt=new Vd(E),A=new Jh(R),be=new Nd(R,A),v=new Xd(R,A,xt,be),X=new Zd(R,v,A,xt),he=new Kd(R,Ge,Ze),ve=new Bd(Ne),se=new h0(E,yt,bt,Ye,Ge,be,ve),ce=new D0(E,Ne),ee=new d0,Oe=new S0(Ye),ke=new Ud(E,yt,bt,Le,X,f,l),Fe=new y0(E,X,Ge),st=new I0(R,xt,Ge,Le),ye=new Fd(R,Ye,xt),Je=new qd(R,Ye,xt),xt.programs=se.programs,E.capabilities=Ge,E.extensions=Ye,E.properties=Ne,E.renderLists=ee,E.shadowMap=Fe,E.state=Le,E.info=xt}z();const me=new P0(E,R);this.xr=me,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const S=Ye.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Ye.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(S){S!==void 0&&(J=S,this.setSize(ne,le,!1))},this.getSize=function(S){return S.set(ne,le)},this.setSize=function(S,k,Y=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ne=S,le=k,t.width=Math.floor(S*J),t.height=Math.floor(k*J),Y===!0&&(t.style.width=S+"px",t.style.height=k+"px"),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(ne*J,le*J).floor()},this.setDrawingBufferSize=function(S,k,Y){ne=S,le=k,J=Y,t.width=Math.floor(S*Y),t.height=Math.floor(k*Y),this.setViewport(0,0,S,k)},this.getCurrentViewport=function(S){return S.copy(C)},this.getViewport=function(S){return S.copy(_e)},this.setViewport=function(S,k,Y,$){S.isVector4?_e.set(S.x,S.y,S.z,S.w):_e.set(S,k,Y,$),Le.viewport(C.copy(_e).multiplyScalar(J).round())},this.getScissor=function(S){return S.copy(nt)},this.setScissor=function(S,k,Y,$){S.isVector4?nt.set(S.x,S.y,S.z,S.w):nt.set(S,k,Y,$),Le.scissor(V.copy(nt).multiplyScalar(J).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(S){Le.setScissorTest(re=S)},this.setOpaqueSort=function(S){ue=S},this.setTransparentSort=function(S){Te=S},this.getClearColor=function(S){return S.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(S=!0,k=!0,Y=!0){let $=0;if(S){let W=!1;if(H!==null){const fe=H.texture.format;W=fe===eo||fe===Qa||fe===Ja}if(W){const fe=H.texture.type,Me=fe===Un||fe===wi||fe===Ss||fe===Ms||fe===$a||fe===ja,Ae=ke.getClearColor(),we=ke.getClearAlpha(),We=Ae.r,qe=Ae.g,Xe=Ae.b;Me?(g[0]=We,g[1]=qe,g[2]=Xe,g[3]=we,R.clearBufferuiv(R.COLOR,0,g)):(_[0]=We,_[1]=qe,_[2]=Xe,_[3]=we,R.clearBufferiv(R.COLOR,0,_))}else $|=R.COLOR_BUFFER_BIT}k&&($|=R.DEPTH_BUFFER_BIT),Y&&($|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),ke.dispose(),ee.dispose(),Oe.dispose(),Ne.dispose(),yt.dispose(),bt.dispose(),X.dispose(),be.dispose(),st.dispose(),se.dispose(),me.dispose(),me.removeEventListener("sessionstart",D),me.removeEventListener("sessionend",B),N.stop()};function xe(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const S=xt.autoReset,k=Fe.enabled,Y=Fe.autoUpdate,$=Fe.needsUpdate,W=Fe.type;z(),xt.autoReset=S,Fe.enabled=k,Fe.autoUpdate=Y,Fe.needsUpdate=$,Fe.type=W}function pe(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function oe(S){const k=S.target;k.removeEventListener("dispose",oe),De(k)}function De(S){tt(S),Ne.remove(S)}function tt(S){const k=Ne.get(S).programs;k!==void 0&&(k.forEach(function(Y){se.releaseProgram(Y)}),S.isShaderMaterial&&se.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,Y,$,W,fe){k===null&&(k=Ce);const Me=W.isMesh&&W.matrixWorld.determinant()<0,Ae=lt(S,k,Y,$,W);Le.setMaterial($,Me);let we=Y.index,We=1;if($.wireframe===!0){if(we=v.getWireframeAttribute(Y),we===void 0)return;We=2}const qe=Y.drawRange,Xe=Y.attributes.position;let ht=qe.start*We,wt=(qe.start+qe.count)*We;fe!==null&&(ht=Math.max(ht,fe.start*We),wt=Math.min(wt,(fe.start+fe.count)*We)),we!==null?(ht=Math.max(ht,0),wt=Math.min(wt,we.count)):Xe!=null&&(ht=Math.max(ht,0),wt=Math.min(wt,Xe.count));const Ft=wt-ht;if(Ft<0||Ft===1/0)return;be.setup(W,$,Ae,Y,we);let Ct,At=ye;if(we!==null&&(Ct=A.get(we),At=Je,At.setIndex(Ct)),W.isMesh)$.wireframe===!0?(Le.setLineWidth($.wireframeLinewidth*ot()),At.setMode(R.LINES)):At.setMode(R.TRIANGLES);else if(W.isLine){let je=$.linewidth;je===void 0&&(je=1),Le.setLineWidth(je*ot()),W.isLineSegments?At.setMode(R.LINES):W.isLineLoop?At.setMode(R.LINE_LOOP):At.setMode(R.LINE_STRIP)}else W.isPoints?At.setMode(R.POINTS):W.isSprite&&At.setMode(R.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ws("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),At.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Ye.get("WEBGL_multi_draw"))At.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const je=W._multiDrawStarts,It=W._multiDrawCounts,vt=W._multiDrawCount,hn=we?A.get(we).bytesPerElement:1,Ti=Ne.get($).currentProgram.getUniforms();for(let un=0;un<vt;un++)Ti.setValue(R,"_gl_DrawID",un),At.render(je[un]/hn,It[un])}else if(W.isInstancedMesh)At.renderInstances(ht,Ft,W.count);else if(Y.isInstancedBufferGeometry){const je=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,It=Math.min(Y.instanceCount,je);At.renderInstances(ht,Ft,It)}else At.render(ht,Ft)};function gt(S,k,Y){S.transparent===!0&&S.side===zt&&S.forceSinglePass===!1?(S.side=sn,S.needsUpdate=!0,ae(S,k,Y),S.side=ni,S.needsUpdate=!0,ae(S,k,Y),S.side=zt):ae(S,k,Y)}this.compile=function(S,k,Y=null){Y===null&&(Y=S),u=Oe.get(Y),u.init(k),T.push(u),Y.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(u.pushLight(W),W.castShadow&&u.pushShadow(W))}),S!==Y&&S.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(u.pushLight(W),W.castShadow&&u.pushShadow(W))}),u.setupLights();const $=new Set;return S.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const fe=W.material;if(fe)if(Array.isArray(fe))for(let Me=0;Me<fe.length;Me++){const Ae=fe[Me];gt(Ae,Y,W),$.add(Ae)}else gt(fe,Y,W),$.add(fe)}),u=T.pop(),$},this.compileAsync=function(S,k,Y=null){const $=this.compile(S,k,Y);return new Promise(W=>{function fe(){if($.forEach(function(Me){Ne.get(Me).currentProgram.isReady()&&$.delete(Me)}),$.size===0){W(S);return}setTimeout(fe,10)}Ye.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let _t=null;function U(S){_t&&_t(S)}function D(){N.stop()}function B(){N.start()}const N=new Zl;N.setAnimationLoop(U),typeof self<"u"&&N.setContext(self),this.setAnimationLoop=function(S){_t=S,me.setAnimationLoop(S),S===null?N.stop():N.start()},me.addEventListener("sessionstart",D),me.addEventListener("sessionend",B),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(k),k=me.getCamera()),S.isScene===!0&&S.onBeforeRender(E,S,k,H),u=Oe.get(S,T.length),u.init(k),T.push(u),ie.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Re.setFromProjectionMatrix(ie,In,k.reversedDepth),Z=this.localClippingEnabled,Ie=ve.init(this.clippingPlanes,Z),m=ee.get(S,w.length),m.init(),w.push(m),me.enabled===!0&&me.isPresenting===!0){const fe=E.xr.getDepthSensingMesh();fe!==null&&M(fe,k,-1/0,E.sortObjects)}M(S,k,0,E.sortObjects),m.finish(),E.sortObjects===!0&&m.sort(ue,Te),Ke=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Ke&&ke.addToRenderList(m,S),this.info.render.frame++,Ie===!0&&ve.beginShadows();const Y=u.state.shadowsArray;Fe.render(Y,S,k),Ie===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,W=m.transmissive;if(u.setupLights(),k.isArrayCamera){const fe=k.cameras;if(W.length>0)for(let Me=0,Ae=fe.length;Me<Ae;Me++){const we=fe[Me];L($,W,S,we)}Ke&&ke.render(S);for(let Me=0,Ae=fe.length;Me<Ae;Me++){const we=fe[Me];x(m,S,we,we.viewport)}}else W.length>0&&L($,W,S,k),Ke&&ke.render(S),x(m,S,k);H!==null&&F===0&&(Ze.updateMultisampleRenderTarget(H),Ze.updateRenderTargetMipmap(H)),S.isScene===!0&&S.onAfterRender(E,S,k),be.resetDefaultState(),b=-1,y=null,T.pop(),T.length>0?(u=T[T.length-1],Ie===!0&&ve.setGlobalState(E.clippingPlanes,u.state.camera)):u=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function M(S,k,Y,$){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)u.pushLight(S),S.castShadow&&u.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Re.intersectsSprite(S)){$&&ze.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ie);const Me=X.update(S),Ae=S.material;Ae.visible&&m.push(S,Me,Ae,Y,ze.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Re.intersectsObject(S))){const Me=X.update(S),Ae=S.material;if($&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ze.copy(S.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),ze.copy(Me.boundingSphere.center)),ze.applyMatrix4(S.matrixWorld).applyMatrix4(ie)),Array.isArray(Ae)){const we=Me.groups;for(let We=0,qe=we.length;We<qe;We++){const Xe=we[We],ht=Ae[Xe.materialIndex];ht&&ht.visible&&m.push(S,Me,ht,Y,ze.z,Xe)}}else Ae.visible&&m.push(S,Me,Ae,Y,ze.z,null)}}const fe=S.children;for(let Me=0,Ae=fe.length;Me<Ae;Me++)M(fe[Me],k,Y,$)}function x(S,k,Y,$){const W=S.opaque,fe=S.transmissive,Me=S.transparent;u.setupLightsView(Y),Ie===!0&&ve.setGlobalState(E.clippingPlanes,Y),$&&Le.viewport(C.copy($)),W.length>0&&q(W,k,Y),fe.length>0&&q(fe,k,Y),Me.length>0&&q(Me,k,Y),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function L(S,k,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[$.id]===void 0&&(u.state.transmissionRenderTarget[$.id]=new Pn(1,1,{generateMipmaps:!0,type:Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float")?Wn:Un,minFilter:Jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Mt.workingColorSpace}));const fe=u.state.transmissionRenderTarget[$.id],Me=$.viewport||C;fe.setSize(Me.z*E.transmissionResolutionScale,Me.w*E.transmissionResolutionScale);const Ae=E.getRenderTarget(),we=E.getActiveCubeFace(),We=E.getActiveMipmapLevel();E.setRenderTarget(fe),E.getClearColor(G),te=E.getClearAlpha(),te<1&&E.setClearColor(16777215,.5),E.clear(),Ke&&ke.render(Y);const qe=E.toneMapping;E.toneMapping=ti;const Xe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),u.setupLightsView($),Ie===!0&&ve.setGlobalState(E.clippingPlanes,$),q(S,Y,$),Ze.updateMultisampleRenderTarget(fe),Ze.updateRenderTargetMipmap(fe),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let wt=0,Ft=k.length;wt<Ft;wt++){const Ct=k[wt],At=Ct.object,je=Ct.geometry,It=Ct.material,vt=Ct.group;if(It.side===zt&&At.layers.test($.layers)){const hn=It.side;It.side=sn,It.needsUpdate=!0,j(At,Y,$,je,It,vt),It.side=hn,It.needsUpdate=!0,ht=!0}}ht===!0&&(Ze.updateMultisampleRenderTarget(fe),Ze.updateRenderTargetMipmap(fe))}E.setRenderTarget(Ae,we,We),E.setClearColor(G,te),Xe!==void 0&&($.viewport=Xe),E.toneMapping=qe}function q(S,k,Y){const $=k.isScene===!0?k.overrideMaterial:null;for(let W=0,fe=S.length;W<fe;W++){const Me=S[W],Ae=Me.object,we=Me.geometry,We=Me.group;let qe=Me.material;qe.allowOverride===!0&&$!==null&&(qe=$),Ae.layers.test(Y.layers)&&j(Ae,k,Y,we,qe,We)}}function j(S,k,Y,$,W,fe){S.onBeforeRender(E,k,Y,$,W,fe),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),W.onBeforeRender(E,k,Y,$,S,fe),W.transparent===!0&&W.side===zt&&W.forceSinglePass===!1?(W.side=sn,W.needsUpdate=!0,E.renderBufferDirect(Y,k,$,W,S,fe),W.side=ni,W.needsUpdate=!0,E.renderBufferDirect(Y,k,$,W,S,fe),W.side=zt):E.renderBufferDirect(Y,k,$,W,S,fe),S.onAfterRender(E,k,Y,$,W,fe)}function ae(S,k,Y){k.isScene!==!0&&(k=Ce);const $=Ne.get(S),W=u.state.lights,fe=u.state.shadowsArray,Me=W.state.version,Ae=se.getParameters(S,W.state,fe,k,Y),we=se.getProgramCacheKey(Ae);let We=$.programs;$.environment=S.isMeshStandardMaterial?k.environment:null,$.fog=k.fog,$.envMap=(S.isMeshStandardMaterial?bt:yt).get(S.envMap||$.environment),$.envMapRotation=$.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,We===void 0&&(S.addEventListener("dispose",oe),We=new Map,$.programs=We);let qe=We.get(we);if(qe!==void 0){if($.currentProgram===qe&&$.lightsStateVersion===Me)return Ve(S,Ae),qe}else Ae.uniforms=se.getUniforms(S),S.onBeforeCompile(Ae,E),qe=se.acquireProgram(Ae,we),We.set(we,qe),$.uniforms=Ae.uniforms;const Xe=$.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Xe.clippingPlanes=ve.uniform),Ve(S,Ae),$.needsLights=$e(S),$.lightsStateVersion=Me,$.needsLights&&(Xe.ambientLightColor.value=W.state.ambient,Xe.lightProbe.value=W.state.probe,Xe.directionalLights.value=W.state.directional,Xe.directionalLightShadows.value=W.state.directionalShadow,Xe.spotLights.value=W.state.spot,Xe.spotLightShadows.value=W.state.spotShadow,Xe.rectAreaLights.value=W.state.rectArea,Xe.ltc_1.value=W.state.rectAreaLTC1,Xe.ltc_2.value=W.state.rectAreaLTC2,Xe.pointLights.value=W.state.point,Xe.pointLightShadows.value=W.state.pointShadow,Xe.hemisphereLights.value=W.state.hemi,Xe.directionalShadowMap.value=W.state.directionalShadowMap,Xe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Xe.spotShadowMap.value=W.state.spotShadowMap,Xe.spotLightMatrix.value=W.state.spotLightMatrix,Xe.spotLightMap.value=W.state.spotLightMap,Xe.pointShadowMap.value=W.state.pointShadowMap,Xe.pointShadowMatrix.value=W.state.pointShadowMatrix),$.currentProgram=qe,$.uniformsList=null,qe}function Q(S){if(S.uniformsList===null){const k=S.currentProgram.getUniforms();S.uniformsList=or.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function Ve(S,k){const Y=Ne.get(S);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function lt(S,k,Y,$,W){k.isScene!==!0&&(k=Ce),Ze.resetTextureUnits();const fe=k.fog,Me=$.isMeshStandardMaterial?k.environment:null,Ae=H===null?E.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Ji,we=($.isMeshStandardMaterial?bt:yt).get($.envMap||Me),We=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,qe=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Xe=!!Y.morphAttributes.position,ht=!!Y.morphAttributes.normal,wt=!!Y.morphAttributes.color;let Ft=ti;$.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ft=E.toneMapping);const Ct=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,At=Ct!==void 0?Ct.length:0,je=Ne.get($),It=u.state.lights;if(Ie===!0&&(Z===!0||S!==y)){const Qt=S===y&&$.id===b;ve.setState($,S,Qt)}let vt=!1;$.version===je.__version?(je.needsLights&&je.lightsStateVersion!==It.state.version||je.outputColorSpace!==Ae||W.isBatchedMesh&&je.batching===!1||!W.isBatchedMesh&&je.batching===!0||W.isBatchedMesh&&je.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&je.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&je.instancing===!1||!W.isInstancedMesh&&je.instancing===!0||W.isSkinnedMesh&&je.skinning===!1||!W.isSkinnedMesh&&je.skinning===!0||W.isInstancedMesh&&je.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&je.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&je.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&je.instancingMorph===!1&&W.morphTexture!==null||je.envMap!==we||$.fog===!0&&je.fog!==fe||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==ve.numPlanes||je.numIntersection!==ve.numIntersection)||je.vertexAlphas!==We||je.vertexTangents!==qe||je.morphTargets!==Xe||je.morphNormals!==ht||je.morphColors!==wt||je.toneMapping!==Ft||je.morphTargetsCount!==At)&&(vt=!0):(vt=!0,je.__version=$.version);let hn=je.currentProgram;vt===!0&&(hn=ae($,k,W));let Ti=!1,un=!1,rs=!1;const Ut=hn.getUniforms(),mn=je.uniforms;if(Le.useProgram(hn.program)&&(Ti=!0,un=!0,rs=!0),$.id!==b&&(b=$.id,un=!0),Ti||y!==S){Le.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Ut.setValue(R,"projectionMatrix",S.projectionMatrix),Ut.setValue(R,"viewMatrix",S.matrixWorldInverse);const an=Ut.map.cameraPosition;an!==void 0&&an.setValue(R,de.setFromMatrixPosition(S.matrixWorld)),Ge.logarithmicDepthBuffer&&Ut.setValue(R,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ut.setValue(R,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,un=!0,rs=!0)}if(W.isSkinnedMesh){Ut.setOptional(R,W,"bindMatrix"),Ut.setOptional(R,W,"bindMatrixInverse");const Qt=W.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),Ut.setValue(R,"boneTexture",Qt.boneTexture,Ze))}W.isBatchedMesh&&(Ut.setOptional(R,W,"batchingTexture"),Ut.setValue(R,"batchingTexture",W._matricesTexture,Ze),Ut.setOptional(R,W,"batchingIdTexture"),Ut.setValue(R,"batchingIdTexture",W._indirectTexture,Ze),Ut.setOptional(R,W,"batchingColorTexture"),W._colorsTexture!==null&&Ut.setValue(R,"batchingColorTexture",W._colorsTexture,Ze));const gn=Y.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&he.update(W,Y,hn),(un||je.receiveShadow!==W.receiveShadow)&&(je.receiveShadow=W.receiveShadow,Ut.setValue(R,"receiveShadow",W.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(mn.envMap.value=we,mn.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&k.environment!==null&&(mn.envMapIntensity.value=k.environmentIntensity),un&&(Ut.setValue(R,"toneMappingExposure",E.toneMappingExposure),je.needsLights&&Be(mn,rs),fe&&$.fog===!0&&ce.refreshFogUniforms(mn,fe),ce.refreshMaterialUniforms(mn,$,J,le,u.state.transmissionRenderTarget[S.id]),or.upload(R,Q(je),mn,Ze)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(or.upload(R,Q(je),mn,Ze),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ut.setValue(R,"center",W.center),Ut.setValue(R,"modelViewMatrix",W.modelViewMatrix),Ut.setValue(R,"normalMatrix",W.normalMatrix),Ut.setValue(R,"modelMatrix",W.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Qt=$.uniformsGroups;for(let an=0,_r=Qt.length;an<_r;an++){const li=Qt[an];st.update(li,hn),st.bind(li,hn)}}return hn}function Be(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function $e(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(S,k,Y){const $=Ne.get(S);$.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ne.get(S.texture).__webglTexture=k,Ne.get(S.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Y,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,k){const Y=Ne.get(S);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0};const ct=R.createFramebuffer();this.setRenderTarget=function(S,k=0,Y=0){H=S,P=k,F=Y;let $=!0,W=null,fe=!1,Me=!1;if(S){const we=Ne.get(S);if(we.__useDefaultFramebuffer!==void 0)Le.bindFramebuffer(R.FRAMEBUFFER,null),$=!1;else if(we.__webglFramebuffer===void 0)Ze.setupRenderTarget(S);else if(we.__hasExternalTextures)Ze.rebindTextures(S,Ne.get(S.texture).__webglTexture,Ne.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Xe=S.depthTexture;if(we.__boundDepthTexture!==Xe){if(Xe!==null&&Ne.has(Xe)&&(S.width!==Xe.image.width||S.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(S)}}const We=S.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Me=!0);const qe=Ne.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(qe[k])?W=qe[k][Y]:W=qe[k],fe=!0):S.samples>0&&Ze.useMultisampledRTT(S)===!1?W=Ne.get(S).__webglMultisampledFramebuffer:Array.isArray(qe)?W=qe[Y]:W=qe,C.copy(S.viewport),V.copy(S.scissor),K=S.scissorTest}else C.copy(_e).multiplyScalar(J).floor(),V.copy(nt).multiplyScalar(J).floor(),K=re;if(Y!==0&&(W=ct),Le.bindFramebuffer(R.FRAMEBUFFER,W)&&$&&Le.drawBuffers(S,W),Le.viewport(C),Le.scissor(V),Le.setScissorTest(K),fe){const we=Ne.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+k,we.__webglTexture,Y)}else if(Me){const we=k;for(let We=0;We<S.textures.length;We++){const qe=Ne.get(S.textures[We]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+We,qe.__webglTexture,Y,we)}}else if(S!==null&&Y!==0){const we=Ne.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,we.__webglTexture,Y)}b=-1},this.readRenderTargetPixels=function(S,k,Y,$,W,fe,Me,Ae=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ne.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Me!==void 0&&(we=we[Me]),we){Le.bindFramebuffer(R.FRAMEBUFFER,we);try{const We=S.textures[Ae],qe=We.format,Xe=We.type;if(!Ge.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-$&&Y>=0&&Y<=S.height-W&&(S.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ae),R.readPixels(k,Y,$,W,He.convert(qe),He.convert(Xe),fe))}finally{const We=H!==null?Ne.get(H).__webglFramebuffer:null;Le.bindFramebuffer(R.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(S,k,Y,$,W,fe,Me,Ae=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ne.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Me!==void 0&&(we=we[Me]),we)if(k>=0&&k<=S.width-$&&Y>=0&&Y<=S.height-W){Le.bindFramebuffer(R.FRAMEBUFFER,we);const We=S.textures[Ae],qe=We.format,Xe=We.type;if(!Ge.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ht=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ht),R.bufferData(R.PIXEL_PACK_BUFFER,fe.byteLength,R.STREAM_READ),S.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ae),R.readPixels(k,Y,$,W,He.convert(qe),He.convert(Xe),0);const wt=H!==null?Ne.get(H).__webglFramebuffer:null;Le.bindFramebuffer(R.FRAMEBUFFER,wt);const Ft=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await lh(R,Ft,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ht),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,fe),R.deleteBuffer(ht),R.deleteSync(Ft),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,k=null,Y=0){const $=Math.pow(2,-Y),W=Math.floor(S.image.width*$),fe=Math.floor(S.image.height*$),Me=k!==null?k.x:0,Ae=k!==null?k.y:0;Ze.setTexture2D(S,0),R.copyTexSubImage2D(R.TEXTURE_2D,Y,0,0,Me,Ae,W,fe),Le.unbindTexture()};const et=R.createFramebuffer(),ft=R.createFramebuffer();this.copyTextureToTexture=function(S,k,Y=null,$=null,W=0,fe=null){fe===null&&(W!==0?(ws("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),fe=W,W=0):fe=0);let Me,Ae,we,We,qe,Xe,ht,wt,Ft;const Ct=S.isCompressedTexture?S.mipmaps[fe]:S.image;if(Y!==null)Me=Y.max.x-Y.min.x,Ae=Y.max.y-Y.min.y,we=Y.isBox3?Y.max.z-Y.min.z:1,We=Y.min.x,qe=Y.min.y,Xe=Y.isBox3?Y.min.z:0;else{const gn=Math.pow(2,-W);Me=Math.floor(Ct.width*gn),Ae=Math.floor(Ct.height*gn),S.isDataArrayTexture?we=Ct.depth:S.isData3DTexture?we=Math.floor(Ct.depth*gn):we=1,We=0,qe=0,Xe=0}$!==null?(ht=$.x,wt=$.y,Ft=$.z):(ht=0,wt=0,Ft=0);const At=He.convert(k.format),je=He.convert(k.type);let It;k.isData3DTexture?(Ze.setTexture3D(k,0),It=R.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ze.setTexture2DArray(k,0),It=R.TEXTURE_2D_ARRAY):(Ze.setTexture2D(k,0),It=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,k.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,k.unpackAlignment);const vt=R.getParameter(R.UNPACK_ROW_LENGTH),hn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Ti=R.getParameter(R.UNPACK_SKIP_PIXELS),un=R.getParameter(R.UNPACK_SKIP_ROWS),rs=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ct.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ct.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,We),R.pixelStorei(R.UNPACK_SKIP_ROWS,qe),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Xe);const Ut=S.isDataArrayTexture||S.isData3DTexture,mn=k.isDataArrayTexture||k.isData3DTexture;if(S.isDepthTexture){const gn=Ne.get(S),Qt=Ne.get(k),an=Ne.get(gn.__renderTarget),_r=Ne.get(Qt.__renderTarget);Le.bindFramebuffer(R.READ_FRAMEBUFFER,an.__webglFramebuffer),Le.bindFramebuffer(R.DRAW_FRAMEBUFFER,_r.__webglFramebuffer);for(let li=0;li<we;li++)Ut&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ne.get(S).__webglTexture,W,Xe+li),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ne.get(k).__webglTexture,fe,Ft+li)),R.blitFramebuffer(We,qe,Me,Ae,ht,wt,Me,Ae,R.DEPTH_BUFFER_BIT,R.NEAREST);Le.bindFramebuffer(R.READ_FRAMEBUFFER,null),Le.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(W!==0||S.isRenderTargetTexture||Ne.has(S)){const gn=Ne.get(S),Qt=Ne.get(k);Le.bindFramebuffer(R.READ_FRAMEBUFFER,et),Le.bindFramebuffer(R.DRAW_FRAMEBUFFER,ft);for(let an=0;an<we;an++)Ut?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,gn.__webglTexture,W,Xe+an):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,gn.__webglTexture,W),mn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Qt.__webglTexture,fe,Ft+an):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Qt.__webglTexture,fe),W!==0?R.blitFramebuffer(We,qe,Me,Ae,ht,wt,Me,Ae,R.COLOR_BUFFER_BIT,R.NEAREST):mn?R.copyTexSubImage3D(It,fe,ht,wt,Ft+an,We,qe,Me,Ae):R.copyTexSubImage2D(It,fe,ht,wt,We,qe,Me,Ae);Le.bindFramebuffer(R.READ_FRAMEBUFFER,null),Le.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else mn?S.isDataTexture||S.isData3DTexture?R.texSubImage3D(It,fe,ht,wt,Ft,Me,Ae,we,At,je,Ct.data):k.isCompressedArrayTexture?R.compressedTexSubImage3D(It,fe,ht,wt,Ft,Me,Ae,we,At,Ct.data):R.texSubImage3D(It,fe,ht,wt,Ft,Me,Ae,we,At,je,Ct):S.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,fe,ht,wt,Me,Ae,At,je,Ct.data):S.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,fe,ht,wt,Ct.width,Ct.height,At,Ct.data):R.texSubImage2D(R.TEXTURE_2D,fe,ht,wt,Me,Ae,At,je,Ct);R.pixelStorei(R.UNPACK_ROW_LENGTH,vt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,hn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ti),R.pixelStorei(R.UNPACK_SKIP_ROWS,un),R.pixelStorei(R.UNPACK_SKIP_IMAGES,rs),fe===0&&k.generateMipmaps&&R.generateMipmap(It),Le.unbindTexture()},this.initRenderTarget=function(S){Ne.get(S).__webglFramebuffer===void 0&&Ze.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ze.setTextureCube(S,0):S.isData3DTexture?Ze.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ze.setTexture2DArray(S,0):Ze.setTexture2D(S,0),Le.unbindTexture()},this.resetState=function(){P=0,F=0,H=null,Le.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}}const lr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Rs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const N0=new lo(-1,1,1,-1,0,1);class F0 extends kt{constructor(){super(),this.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Nt([0,2,0,0,2,0],2))}}const O0=new F0;class ec{constructor(e){this._mesh=new ge(O0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,N0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ho extends Rs{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof nn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=fr.clone(e.uniforms),this.material=new nn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ec(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class vl extends Rs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class B0 extends Rs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class z0{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Qe);this._width=i.width,this._height=i.height,t=new Pn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Wn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ho(lr),this.copyPass.material.blending=Vn,this.clock=new $h}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}vl!==void 0&&(a instanceof vl?i=!0:a instanceof B0&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Qe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class k0 extends Rs{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Se}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const H0={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Se(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ts extends Rs{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Qe(e.x,e.y):new Qe(256,256),this.clearColor=new Se(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Pn(r,a,{type:Wn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new Pn(r,a,{type:Wn});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const p=new Pn(r,a,{type:Wn});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}const o=H0;this.highPassUniforms=fr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new nn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Qe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=fr.clone(lr.uniforms),this.blendMaterial=new nn({uniforms:this.copyUniforms,vertexShader:lr.vertexShader,fragmentShader:lr.fragmentShader,blending:on,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Se,this._oldClearAlpha=1,this._basic=new mt,this._fsQuad=new ec(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Qe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=ts.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ts.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new nn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Qe(.5,.5)},direction:{value:new Qe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(e){return new nn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}ts.BlurDirectionX=new Qe(1,0);ts.BlurDirectionY=new Qe(0,1);const G0={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Qe(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`},Rt={seed:1337,player:{walkSpeed:3.4,runSpeed:6.2,turnSpeed:10,gravity:18,jumpVel:7.6,radius:.42,height:.72},camera:{minDist:4.2,maxDist:12,minPitch:.18,maxPitch:1.18,defaultPitch:.42,defaultYaw:Math.PI*.85,defaultDist:7.2},fog:{color:795187},palette:{skyTop:1256018,skyMid:3825290,skyHorizon:15769706},cycle:{fullCycleMinutes:14,startPhase:.72}};function ii(n){let e=n>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function si(n,e){const t=document.createElement("canvas");return t.width=n,t.height=e,t}function ri(n,{srgb:e=!0,repeat:t=!1,anisotropy:i=4,mipmaps:s=!0}={}){const r=new Bh(n);return r.colorSpace=e?ln:Hn,t&&(r.wrapS=vs,r.wrapT=vs),r.anisotropy=i,r.generateMipmaps=s,r.minFilter=s?Jn:Sn,r.magFilter=Sn,r.needsUpdate=!0,r}function pn(n,e,t,i,s,r){const a=Math.min(r,i/2,s/2);n.beginPath(),n.moveTo(e+a,t),n.arcTo(e+i,t,e+i,t+s,a),n.arcTo(e+i,t+s,e,t+s,a),n.arcTo(e,t+s,e,t,a),n.arcTo(e,t,e+i,t,a),n.closePath()}function Qn(n,e,t,i,s=4200,r=.07){for(let a=0;a<s;a++){const o=i()*e,l=i()*t,c=1+i()*3.2,h=i()>.52;n.fillStyle=h?`rgba(255,238,214,${r*(.3+i()*.7)})`:`rgba(0,8,14,${r*1.5*(.3+i()*.7)})`,n.fillRect(o,l,c,c*(.5+i()))}}function xi(n,e,t,i,s,r,a,o){for(let l=0;l<r;l++){const c=i()*e,h=i()*t,d=a+i()*(o-a),p=s[Math.floor(i()*s.length)];for(const f of[-e,0,e])for(const g of[-t,0,t]){const _=n.createRadialGradient(c+f,h+g,0,c+f,h+g,d);_.addColorStop(0,p),_.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=_,n.fillRect(c+f-d,h+g-d,d*2,d*2)}}}const $r=new Map;function tc(n,e){return $r.has(n)||$r.set(n,e()),$r.get(n)}function tr(n){return tc("ground:"+n,()=>ri(W0(n),{repeat:!0,anisotropy:8}))}function Sl(n){return tc("wall:"+n,()=>ri(V0(n),{repeat:!0,anisotropy:8}))}function V0(n){const i=si(512,512),s=i.getContext("2d"),r={teal:11,ochre:22,brick:33,concrete:44,jade:55,plum:66,metal:77,wood:88,cream:99,rust:111}[n]||7,a=ii(r);if(n==="brick"){s.fillStyle="#2a1c1c",s.fillRect(0,0,512,512);const l=64,c=32;for(let h=0;h<512/c;h++)for(let d=-1;d<=512/l;d++){const p=h%2*(l/2),f=d*l+p,g=h*c,_=a(),m=["#6a3b30","#754234","#5d342c","#814838","#673a31","#55312b","#7a4032"];s.fillStyle=m[Math.floor(_*m.length)],s.fillRect(f+2,g+2,l-4,c-4),s.fillStyle="rgba(255,205,160,0.06)",s.fillRect(f+2,g+2,l-4,2),s.fillStyle="rgba(0,0,0,0.2)",s.fillRect(f+2,g+c-5,l-4,3),a()>.82&&(s.fillStyle="rgba(20,40,34,0.28)",s.fillRect(f+4+a()*20,g+3,10+a()*16,c-7))}return xi(s,512,512,a,["rgba(8,18,20,0.28)","rgba(255,160,95,0.08)","rgba(20,60,55,0.16)"],14,40,130),Qn(s,512,512,a,3800,.08),i}const o={teal:["#1b4547","#235457","#173c41"],jade:["#2a5148","#35655a","#20433f"],ochre:["#7b4a35","#8e583d","#693f30"],plum:["#3a2c4d","#453558","#2d243f"],concrete:["#343f47","#3f4b53","#2a343c"],metal:["#1e2a32","#26343e","#18242c"],wood:["#3c2a21","#4b3427","#30221c"],cream:["#8d7a63","#9b876e","#7c6b58"],rust:["#5c3d32","#6d4737","#4a322c"]}[n]||["#2a3c44","#33474f","#21323a"];if(s.fillStyle=o[0],s.fillRect(0,0,512,512),xi(s,512,512,a,[o[1],o[2],"rgba(8,18,24,0.24)","rgba(255,196,140,0.07)"],22,50,150),n==="metal"||n==="concrete"||n==="plum")for(let h=0;h<512;h+=128)for(let d=0;d<512;d+=128){s.fillStyle=`rgba(0,0,0,${.06+a()*.1})`,a()>.5&&s.fillRect(d+1,h+1,126,126),s.strokeStyle="rgba(3,10,14,0.55)",s.lineWidth=3,s.strokeRect(d+1.5,h+1.5,125,125),s.strokeStyle="rgba(255,225,190,0.09)",s.lineWidth=1,s.beginPath(),s.moveTo(d+3,h+4),s.lineTo(d+128-3,h+4),s.stroke(),s.fillStyle="rgba(4,10,14,0.55)";for(const[p,f]of[[10,10],[118,10],[10,118],[118,118]])s.beginPath(),s.arc(d+p,h+f,2.4,0,7),s.fill();n==="plum"&&a()>.45&&(s.strokeStyle="rgba(255,180,140,0.12)",s.lineWidth=2,s.beginPath(),s.arc(d+128/2,h+128/2,28,0,7),s.moveTo(d+128/2,h+128/2-28),s.lineTo(d+128/2,h+128/2+28),s.stroke())}else if(n==="brick"||n==="wood")if(n==="wood")for(let l=0;l<512;l+=64){s.fillStyle="rgba(0,0,0,0.4)",s.fillRect(0,l,512,3),s.fillStyle="rgba(255,200,150,0.07)",s.fillRect(0,l+3,512,2);for(let c=0;c<3;c++)s.fillStyle=`rgba(${a()>.5?"255,190,130":"10,8,8"},${.05+a()*.05})`,s.fillRect(a()*512,l+6,80+a()*140,2+a()*5)}else{s.strokeStyle="rgba(0,0,0,0.25)",s.lineWidth=2;for(let l=0;l<512;l+=128)s.beginPath(),s.moveTo(0,l),s.lineTo(512,l),s.stroke();s.fillStyle="rgba(255,220,180,0.06)";for(let l=0;l<12;l++)s.fillRect(0,l*42+5,512,1.5)}else{s.strokeStyle="rgba(4,14,18,0.22)",s.lineWidth=2;for(let l=0;l<=512;l+=256)s.beginPath(),s.moveTo(l,0),s.lineTo(l,512),s.stroke();for(let l=0;l<=512;l+=170)s.fillStyle="rgba(3,12,16,0.3)",s.fillRect(0,l,512,3),s.fillStyle="rgba(255,225,190,0.08)",s.fillRect(0,l+3,512,2);for(let l=0;l<16;l++){const c=a()*512,h=a()*512,d=8+a()*34,p=5+a()*16;s.fillStyle=n==="ochre"?"rgba(70,42,34,0.35)":"rgba(8,26,30,0.34)",s.beginPath(),s.ellipse(c,h,d*.5,p*.5,a()*3,0,7),s.fill()}}for(let l=0;l<26;l++){const c=a()*512,h=a()*512,d=50+a()*160,p=s.createLinearGradient(0,h,0,h+d);p.addColorStop(0,"rgba(2,10,14,0.26)"),p.addColorStop(1,"rgba(2,10,14,0)"),s.fillStyle=p,s.fillRect(c,h,1.5+a()*3.5,d)}if(n==="metal"||n==="concrete")for(let l=0;l<8;l++){const c=a()*512,h=a()*512,d=60+a()*120,p=s.createLinearGradient(0,h,0,h+d);p.addColorStop(0,"rgba(150,80,45,0.28)"),p.addColorStop(1,"rgba(150,80,45,0)"),s.fillStyle=p,s.fillRect(c,h,3+a()*5,d)}for(let l=0;l<10;l++){const c=a()*512,h=a()*512,d=s.createRadialGradient(c,h,0,c,h,34+a()*30);d.addColorStop(0,"rgba(58,92,56,0.24)"),d.addColorStop(1,"rgba(40,70,48,0)"),s.fillStyle=d,s.fillRect(c-70,h-70,140,140)}return Qn(s,512,512,a,4600,.075),i}function W0(n){const e=si(512,512),t=e.getContext("2d"),i=ii({asphalt:201,pavers:202,plaza:203,moss:204,market:205,roof:206,woodfloor:207,cobble:208}[n]||200);if(n==="asphalt"){const s=t.createImageData(512,512),r=ii(991);for(let a=0;a<512*512;a++){const l=18+r()*10;s.data[a*4]=l+2,s.data[a*4+1]=l+12,s.data[a*4+2]=l+18,s.data[a*4+3]=255}t.putImageData(s,0,0),xi(t,512,512,i,["rgba(4,12,18,0.4)","rgba(40,80,86,0.2)","rgba(80,95,100,0.1)"],14,30,110);for(let a=0;a<3e3;a++)t.fillStyle=i()>.5?"rgba(150,175,180,0.12)":"rgba(0,6,10,0.3)",t.fillRect(i()*512,i()*512,1+i()*2,1+i()*2);t.strokeStyle="rgba(2,8,12,0.55)";for(let a=0;a<4;a++){let o=i()*512,l=i()*512;t.lineWidth=1+i()*1.5,t.beginPath(),t.moveTo(o,l);for(let c=0;c<9;c++)o+=(i()-.5)*50,l+=(i()-.5)*50,t.lineTo(o,l);t.stroke()}return t.strokeStyle="rgba(0,5,9,0.35)",t.lineWidth=3,t.strokeRect(1.5,1.5,509,509),e}if(n==="pavers"||n==="market"||n==="cobble"){const s=n==="market"?["#5b4a42","#66534a","#53433d","#6e584c","#4c3d39","#61504a"]:n==="cobble"?["#2c3d42","#34474b","#26363c","#3a4b4e","#263b3d"]:["#2b3b42","#33454b","#25343b","#3a4c52","#2e4046"];t.fillStyle="#0d171c",t.fillRect(0,0,512,512);const r=64,a=42.666;for(let o=0;o<12;o++){const l=o%2*(r/2)+(n==="cobble"?(i()-.5)*10:0);for(let c=-1;c<9;c++){const h=c*r+l+2,d=o*a+2,p=s[Math.floor(i()*s.length)];t.fillStyle=p,pn(t,h,d,r-4,a-4,n==="cobble"?7:3),t.fill(),t.fillStyle="rgba(255,220,190,0.06)",t.fillRect(h+2,d+2,r-8,2),t.fillStyle="rgba(0,0,0,0.2)",t.fillRect(h+2,d+a-8,r-8,3),i()>.7&&(t.fillStyle="rgba(52,86,52,0.34)",t.beginPath(),t.ellipse(h+i()*(r-8),d+(i()>.5?a-7:7),8+i()*8,4+i()*3,i()*3,0,7),t.fill())}}return xi(t,512,512,i,["rgba(4,14,18,0.42)","rgba(70,110,100,0.14)","rgba(255,160,100,0.05)"],10,40,110),Qn(t,512,512,i,3500,.075),e}if(n==="plaza"){t.fillStyle="#102129",t.fillRect(0,0,512,512);for(let s=0;s<4;s++)for(let r=0;r<4;r++){const a=r*128,o=s*128,l=(r+s)%2===0;t.fillStyle=l?"#243d44":"#1d343d",t.fillRect(a+3,o+3,122,122),t.strokeStyle="rgba(255,205,150,0.16)",t.lineWidth=2,t.strokeRect(a+9,o+9,110,110),t.save(),t.translate(a+64,o+64),t.rotate(Math.PI/4),t.strokeStyle="rgba(190,150,100,0.26)",t.lineWidth=2.5,t.strokeRect(-30,-30,60,60),t.strokeStyle="rgba(100,200,190,0.18)",t.strokeRect(-18,-18,36,36),t.restore(),t.fillStyle="rgba(0,0,0,0.18)",t.fillRect(a+3,o+118,122,7),i()>.68&&(t.fillStyle="rgba(58,96,66,0.32)",t.beginPath(),t.ellipse(a+20+i()*88,o+20+i()*88,16+i()*18,7+i()*8,i()*3,0,7),t.fill())}return xi(t,512,512,i,["rgba(3,12,18,0.36)","rgba(80,140,130,0.12)"],8,50,130),Qn(t,512,512,i,3200,.06),e}if(n==="moss"){t.fillStyle="#16281f",t.fillRect(0,0,512,512),xi(t,512,512,i,["rgba(42,74,44,0.75)","rgba(66,98,55,0.5)","rgba(24,48,40,0.65)","rgba(92,110,58,0.34)","rgba(14,28,24,0.6)"],30,26,95);for(let s=0;s<2600;s++){const r=i()*512,a=i()*512;t.strokeStyle=i()>.55?"rgba(108,134,72,0.45)":"rgba(30,62,42,0.5)",t.lineWidth=1,t.beginPath(),t.moveTo(r,a),t.lineTo(r+(i()-.5)*5,a-2-i()*5),t.stroke()}for(let s=0;s<26;s++)t.fillStyle="rgba(50,38,30,0.5)",t.beginPath(),t.ellipse(i()*512,i()*512,4+i()*10,2+i()*5,i()*3,0,7),t.fill();return e}if(n==="roof"){t.fillStyle="#253238",t.fillRect(0,0,512,512),xi(t,512,512,i,["rgba(8,18,24,0.45)","rgba(60,86,92,0.22)","rgba(44,72,56,0.25)"],18,30,100),t.strokeStyle="rgba(4,10,14,0.5)",t.lineWidth=3;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();return Qn(t,512,512,i,5e3,.09),e}if(n==="woodfloor"){t.fillStyle="#4a3023",t.fillRect(0,0,512,512);for(let s=0;s<8;s++){const r=s*64;for(let a=-1;a<3;a++){const o=s%2*85,l=a*170+o;t.fillStyle=["#583928","#4d3123","#64412d","#422b20","#5d3b29"][Math.floor(i()*5)],t.fillRect(l+2,r+2,166,60),t.fillStyle="rgba(255,210,170,0.07)",t.fillRect(l+2,r+2,166,2),t.fillStyle="rgba(0,0,0,0.3)",t.fillRect(l+2,r+59,166,3);for(let c=0;c<3;c++)t.fillStyle=`rgba(20,10,8,${.1+i()*.1})`,t.fillRect(l+8,r+8+i()*44,40+i()*110,1.5)}}return Qn(t,512,512,i,3e3,.05),e}return e}const X0=["warm","amber","teal","pink","cool","dark","warm2"],jr=new Map;function q0(n){return jr.has(n)||jr.set(n,ri(Y0(n))),jr.get(n)}function Y0(n){const i=si(128,192),s=i.getContext("2d"),r=ii([...n].reduce((f,g)=>f+g.charCodeAt(0)*17,3)),a=n==="dark";s.fillStyle=a?"#0a1319":"#16191c",s.fillRect(0,0,128,192),s.fillStyle="rgba(255,225,190,0.08)",s.fillRect(3,3,122,2),s.fillStyle="rgba(0,0,0,0.45)",s.fillRect(9,9,110,174);const o=13,l=13,c=102,h=166,d=s.createLinearGradient(0,l,0,l+h),p={warm:["#ffe1a3","#ffb55f","#c9703a"],amber:["#ffd08a","#ef9342","#8f4b2b"],teal:["#a9f3e8","#3fb8ae","#165e68"],pink:["#ffc9dc","#e7789f","#7e3c74"],cool:["#dbe7ff","#83a3d8","#3b568b"],dark:["#173340","#0e2633","#081722"],warm2:["#ffe7b6","#f4ad68","#a65d43"]}[n];if(d.addColorStop(0,p[0]),d.addColorStop(.55,p[1]),d.addColorStop(1,p[2]),s.fillStyle=d,s.fillRect(o,l,c,h),a){const f=s.createLinearGradient(o,l,o+c,l+h);f.addColorStop(0,"rgba(80,150,170,0.25)"),f.addColorStop(.4,"rgba(20,50,70,0)"),f.addColorStop(1,"rgba(255,140,90,0.14)"),s.fillStyle=f,s.fillRect(o,l,c,h),s.save(),s.beginPath(),s.rect(o,l,c,h),s.clip(),s.fillStyle="rgba(160,220,230,0.1)",s.beginPath(),s.moveTo(o+10,l+h),s.lineTo(o+58,l),s.lineTo(o+82,l),s.lineTo(o+34,l+h),s.fill(),s.fillStyle="rgba(255,180,140,0.08)",s.beginPath(),s.moveTo(o+58,l+h),s.lineTo(o+104,l),s.lineTo(o+112,l),s.lineTo(o+66,l+h),s.fill(),s.restore()}else{const f=o+c*(.35+.3*r()),g=s.createRadialGradient(f,l+38,2,f,l+44,86);g.addColorStop(0,"rgba(255,250,224,0.9)"),g.addColorStop(.25,"rgba(255,235,190,0.35)"),g.addColorStop(1,"rgba(255,210,160,0)"),s.fillStyle=g,s.fillRect(o,l,c,h),s.strokeStyle="rgba(40,24,18,0.7)",s.lineWidth=2,s.beginPath(),s.moveTo(f,l),s.lineTo(f,l+30),s.stroke(),s.fillStyle="rgba(255,250,230,0.95)",s.beginPath(),s.arc(f,l+36,7,0,7),s.fill();const _=Math.floor(r()*5);if(_===0){s.fillStyle=p[2],s.globalAlpha=.78,s.beginPath(),s.moveTo(o,l),s.lineTo(o+30,l),s.quadraticCurveTo(o+16,l+70,o+8,l+h),s.lineTo(o,l+h),s.fill(),s.beginPath(),s.moveTo(o+c,l),s.lineTo(o+c-28,l),s.quadraticCurveTo(o+c-14,l+70,o+c-7,l+h),s.lineTo(o+c,l+h),s.fill(),s.globalAlpha=1,s.strokeStyle="rgba(40,20,14,0.22)",s.lineWidth=2;for(let u=1;u<4;u++)s.beginPath(),s.moveTo(o+u*7,l+4),s.lineTo(o+u*3,l+h-4),s.stroke(),s.beginPath(),s.moveTo(o+c-u*7,l+4),s.lineTo(o+c-u*3,l+h-4),s.stroke();s.fillStyle="rgba(30,46,30,0.78)",Ml(s,o+34,l+h-8,.75,r)}else if(_===1){s.fillStyle="rgba(40,24,16,0.32)";for(let u=l+4;u<l+h*(.35+r()*.4);u+=10)s.fillRect(o,u,c,4);s.fillStyle="rgba(30,20,16,0.75)",s.fillRect(o+c-28,l+h-58,3,58),s.beginPath(),s.moveTo(o+c-42,l+h-88),s.lineTo(o+c-12,l+h-88),s.lineTo(o+c-17,l+h-120),s.lineTo(o+c-37,l+h-120),s.fill(),s.fillStyle="rgba(255,230,180,0.55)",s.beginPath(),s.moveTo(o+c-42,l+h-86),s.lineTo(o+c-12,l+h-86),s.lineTo(o+c-17,l+h-100),s.lineTo(o+c-37,l+h-100),s.fill()}else if(_===2){s.fillStyle="rgba(24,18,18,0.88)";const u=o+c*.58,w=l+h-12;s.beginPath(),s.ellipse(u,w-12,15,19,0,0,7),s.fill(),s.beginPath(),s.arc(u,w-36,11,0,7),s.fill(),s.beginPath(),s.moveTo(u-11,w-40),s.lineTo(u-12,w-54),s.lineTo(u-3,w-45),s.fill(),s.beginPath(),s.moveTo(u+11,w-40),s.lineTo(u+12,w-54),s.lineTo(u+3,w-45),s.fill(),s.strokeStyle="rgba(28,52,32,0.8)",s.lineWidth=2;for(let T=0;T<5;T++)s.beginPath(),s.moveTo(o+12+T*5,l),s.quadraticCurveTo(o+8+T*8,l+34+T*8,o+16+T*5,l+50+T*12),s.stroke()}else if(_===3){s.fillStyle="rgba(42,24,16,0.5)";for(let u=l+56;u<l+h-10;u+=36){s.fillRect(o+8,u,c-16,4);for(let w=o+12;w<o+c-14;w+=7)r()>.25&&(s.fillStyle=["rgba(70,40,26,0.65)","rgba(30,64,72,0.65)","rgba(110,50,50,0.6)","rgba(36,34,28,0.7)"][Math.floor(r()*4)],s.fillRect(w,u-6-r()*16,5,22))}s.fillStyle="rgba(30,20,15,0.78)",K0(s,o+84,l+h-12,1)}else{s.fillStyle="rgba(50,28,18,0.35)";for(let u=l+4;u<l+60;u+=9)s.fillRect(o,u,c,4);s.fillStyle="rgba(26,42,28,0.82)",Ml(s,o+40,l+h-6,1.15,r),s.fillStyle="rgba(120,60,38,0.8)",s.fillRect(o+27,l+h-22,26,18)}const m=s.createLinearGradient(0,l+h-54,0,l+h);m.addColorStop(0,"rgba(255,160,90,0)"),m.addColorStop(1,"rgba(255,170,95,0.24)"),s.fillStyle=m,s.fillRect(o,l+h-54,c,54)}return s.fillStyle=a?"#081116":"#15181b",s.fillRect(128/2-3,l,6,h),s.fillRect(o,l+h*.47-3,c,6),s.fillStyle="rgba(255,220,180,0.12)",s.fillRect(o,l+h*.47-3,c,1),a||(s.fillStyle="rgba(255,255,255,0.08)",s.beginPath(),s.moveTo(o+14,l+h),s.lineTo(o+c*.45,l),s.lineTo(o+c*.6,l),s.lineTo(o+32,l+h),s.fill()),s.fillStyle="rgba(255,220,185,0.13)",s.fillRect(0,182,128,3),i}function Ml(n,e,t,i,s){n.fillStyle="rgba(122,66,40,0.85)",n.fillRect(e-11*i,t-14*i,22*i,14*i);for(let r=0;r<8;r++){const a=-Math.PI/2+(s()-.5)*1.6,o=(22+s()*18)*i;n.beginPath(),n.ellipse(e+Math.cos(a)*o*.55,t-14*i+Math.sin(a)*o*.55,o*.5,5*i,a,0,7),n.fill()}}function K0(n,e,t,i){n.beginPath(),n.ellipse(e,t-14*i,12*i,16*i,0,0,7),n.fill(),n.beginPath(),n.arc(e,t-36*i,10*i,0,7),n.fill(),n.beginPath(),n.moveTo(e-10*i,t-40*i),n.lineTo(e-11*i,t-52*i),n.lineTo(e-2*i,t-44*i),n.fill(),n.beginPath(),n.moveTo(e+10*i,t-40*i),n.lineTo(e+11*i,t-52*i),n.lineTo(e+2*i,t-44*i),n.fill(),n.strokeStyle=n.fillStyle,n.lineWidth=4*i,n.lineCap="round",n.beginPath(),n.moveTo(e+10*i,t-5*i),n.quadraticCurveTo(e+24*i,t-12*i,e+18*i,t-28*i),n.stroke()}const Jr=new Map;function Z0(n){return Jr.has(n)||Jr.set(n,ri($0(n))),Jr.get(n)}function $0(n){const i=si(640,400),s=i.getContext("2d"),r=ii([...n].reduce((d,p)=>d+p.charCodeAt(0)*31,7));s.fillStyle="#0b1217",s.fillRect(0,0,640,400);const a={cafe:["#ffd591","#f0a252","#7a4329"],books:["#f6c680","#c88749","#4c2f22"],noodles:["#ffd08a","#f28c3c","#7a2e1f"],flowers:["#c8f2dc","#f5b48a","#1d5d5c","#4a8a6b"],tea:["#ffe0a6","#c6a05e","#2e5748"],vinyl:["#ffb3d2","#9a64d8","#33254f"],repair:["#a2f5ee","#2a9da6","#173342"],bakery:["#ffe2ad","#e6a25b","#6a3e28"],arcade:["#ff9fd0","#4be0dc","#1a1636"],tailor:["#ffc0cb","#c26a86","#4b2d42"],bar:["#ffcf8a","#d97445","#32202a"]}[n],o=s.createLinearGradient(0,0,0,400);o.addColorStop(0,a[2]),o.addColorStop(.35,a[1]),o.addColorStop(1,a[0]),s.fillStyle=o,s.fillRect(14,14,612,372),s.save(),s.beginPath(),s.rect(14,14,612,372),s.clip(),s.fillStyle="rgba(18,10,8,0.22)",s.fillRect(14,14,612,40);const l=s.createLinearGradient(0,310,0,400);switch(l.addColorStop(0,"rgba(20,10,8,0)"),l.addColorStop(1,"rgba(20,10,8,0.72)"),s.fillStyle=l,s.fillRect(14,310,612,90),n){case"cafe":j0(s,640,400,r);break;case"books":J0(s,640,400,r);break;case"noodles":Q0(s,640,400);break;case"flowers":em(s,640,400,r);break;case"tea":tm(s,640,400,r);break;case"vinyl":nm(s,640,400,r);break;case"repair":im(s,640,400,r);break;case"bakery":sm(s,640,400,r);break;case"arcade":rm(s,640,400);break;case"tailor":am(s,640,400,r);break;case"bar":om(s,640,400,r);break}s.restore(),s.fillStyle="#0a1116";const c=640*.71;s.fillRect(c-5,14,10,372),s.fillRect(14,58,612,6),n!=="cafe"&&s.fillRect(640*.36,64,5,280),s.strokeStyle="#1a2228",s.lineWidth=7,s.strokeRect(c+12,76,640-c-34,268),s.fillStyle="#d9b27a",s.beginPath(),s.arc(c+32,400*.56,5,0,7),s.fill(),s.fillStyle="#15191c",s.fillRect(14,342,612,44),s.fillStyle="rgba(255,220,180,0.08)",s.fillRect(14,342,612,2),s.fillStyle="rgba(190,235,255,0.065)",s.beginPath(),s.moveTo(40,64),s.lineTo(130,64),s.lineTo(40,280),s.lineTo(40,64),s.fill(),s.beginPath(),s.moveTo(280,64),s.lineTo(340,64),s.lineTo(180,342),s.lineTo(130,342),s.fill();const h=s.createRadialGradient(640/2,400*.45,90,640/2,400*.45,410);return h.addColorStop(0,"rgba(0,0,0,0)"),h.addColorStop(1,"rgba(4,8,12,0.5)"),s.fillStyle=h,s.fillRect(0,0,640,400),s.strokeStyle="#060c11",s.lineWidth=10,s.strokeRect(0,0,640,400),i}function cn(n,e,t,i,s,r="#fff2c8",a="rgba(255,205,130,0.55)"){n.strokeStyle="rgba(25,15,12,0.85)",n.lineWidth=3,n.beginPath(),n.moveTo(e,14),n.lineTo(e,t-i),n.stroke();const o=n.createRadialGradient(e,t,1,e,t,s*3.4);o.addColorStop(0,a),o.addColorStop(1,"rgba(255,180,90,0)"),n.fillStyle=o,n.beginPath(),n.arc(e,t,s*3.4,0,7),n.fill(),n.fillStyle=r,n.beginPath(),n.arc(e,t,s,0,7),n.fill(),n.fillStyle="rgba(60,30,16,0.75)",n.beginPath(),n.arc(e,t-s*.5,s*.82,Math.PI,0),n.fill()}function Xa(n,e,t,i,s,r="#3d6b45",a="#8a4f34"){n.fillStyle=a,n.beginPath(),n.moveTo(e-12*i,t-20*i),n.lineTo(e+12*i,t-20*i),n.lineTo(e+9*i,t),n.lineTo(e-9*i,t),n.fill(),n.fillStyle=r;for(let o=0;o<9;o++){const l=-Math.PI/2+(s()-.5)*2.1,c=(18+s()*26)*i;n.beginPath(),n.ellipse(e+Math.cos(l)*c*.65,t-22*i+Math.sin(l)*c*.65,c*.5,6*i,l,0,7),n.fill()}}function oi(n,e,t,i,s="rgba(24,14,12,0.82)"){n.fillStyle=s,n.beginPath(),n.arc(e,t-64*i,14*i,0,7),n.fill(),n.beginPath(),n.moveTo(e-22*i,t),n.quadraticCurveTo(e-24*i,t-46*i,e,t-48*i),n.quadraticCurveTo(e+24*i,t-46*i,e+22*i,t),n.fill()}function j0(n,e,t,i){n.fillStyle="rgba(52,28,18,0.55)",n.fillRect(40,80,370,90);for(let a=106;a<170;a+=30){n.fillStyle="rgba(26,14,10,0.7)",n.fillRect(40,a,370,4);for(let o=50;o<390;o+=16){n.fillStyle=["rgba(255,235,200,0.7)","rgba(90,150,140,0.8)","rgba(220,120,80,0.8)","rgba(60,40,30,0.85)"][Math.floor(i()*4)];const l=10+i()*12;n.fillRect(o,a-l,9,l)}}n.fillStyle="#1c2927",n.fillRect(438,82,150,104),n.strokeStyle="#8a5a36",n.lineWidth=6,n.strokeRect(438,82,150,104),n.fillStyle="rgba(255,230,195,0.8)",n.font="italic 22px Georgia, serif",n.textAlign="center",n.fillText("today",513,112),n.font="15px Georgia, serif",n.fillText("rainy day latte",513,138),n.fillText("cardamom buns",513,158);const s=n.createLinearGradient(0,240,0,330);s.addColorStop(0,"#8a5938"),s.addColorStop(1,"#41261b"),n.fillStyle=s,n.fillRect(30,258,430,82),n.fillStyle="#a56d45",n.fillRect(24,250,442,16),n.fillStyle="rgba(255,225,180,0.22)",n.fillRect(24,250,442,3),n.fillStyle="#b9c4c2",pn(n,90,198,96,54,8),n.fill(),n.fillStyle="#3a474a",n.fillRect(102,210,24,16),n.fillRect(146,210,24,16),n.fillStyle="#2a3235",n.fillRect(118,236,8,16),n.fillRect(150,236,8,16),n.fillStyle="rgba(255,250,230,0.9)",n.beginPath(),n.arc(120,230,4,0,7),n.fill();for(let a=0;a<5;a++)n.fillStyle="rgba(255,244,224,0.9)",n.fillRect(230+a*26,238,16,13);n.strokeStyle="rgba(225,245,240,0.55)",n.lineWidth=2,n.beginPath(),n.arc(370,250,30,Math.PI,0),n.stroke(),n.fillStyle="#d9a060",n.fillRect(350,236,40,14),oi(n,296,252,1.15),n.fillStyle="#f1e7d3",n.beginPath(),n.ellipse(296,196,19,9,0,0,7),n.fill(),cn(n,150,128,56,11),cn(n,300,156,76,10),cn(n,470,118,52,12),Xa(n,50,250,1,i,"#3f6b48","#c98754"),n.strokeStyle="rgba(38,72,42,0.85)",n.lineWidth=3;for(let a=0;a<6;a++)n.beginPath(),n.moveTo(620,70+a*8),n.quadraticCurveTo(580+a*4,100+a*12,560+a*6,70+a*30),n.stroke();n.fillStyle="#3d6b45",n.beginPath(),n.ellipse(578,164,18,30,.5,0,7),n.fill();const r=n.createRadialGradient(300,190,20,300,200,330);r.addColorStop(0,"rgba(255,220,155,0.32)"),r.addColorStop(1,"rgba(255,150,70,0)"),n.fillStyle=r,n.fillRect(0,0,e,t)}function J0(n,e,t,i){const s=["#7c3f32","#2f5c60","#8d6a3c","#5c3c6a","#a05a4a","#d6b98c","#3f6b4a","#b36a7a"];for(let a=26;a<420;a+=128){n.fillStyle="rgba(34,19,13,0.88)",n.fillRect(a,68,122,258);for(let o=96;o<322;o+=44){n.fillStyle="#6b422a",n.fillRect(a+3,o,116,5);let l=a+8;for(;l<a+114;){const c=6+i()*9,h=24+i()*14;n.fillStyle=s[Math.floor(i()*s.length)],n.fillRect(l,o-h,c,h),n.fillStyle="rgba(255,230,190,0.25)",n.fillRect(l+1,o-h+3,c-2,2),l+=c+1.5}}}n.strokeStyle="#9b6b41",n.lineWidth=5,n.beginPath(),n.moveTo(330,76),n.lineTo(300,322),n.stroke(),n.beginPath(),n.moveTo(364,76),n.lineTo(334,322),n.stroke();for(let a=0;a<6;a++)n.beginPath(),n.moveTo(328-a*5,116+a*36),n.lineTo(362-a*5,116+a*36),n.stroke();n.fillStyle="#3b2318",n.fillRect(50,300,250,16),n.fillRect(64,316,12,40),n.fillRect(270,316,12,40);for(let a=0;a<6;a++)n.fillStyle=s[(a*3+1)%s.length],n.fillRect(76+a%3*58,286+Math.floor(a/3)*8,44-a%2*8,8);n.fillStyle="#5c3a3a",pn(n,444,258,112,100,22),n.fill(),n.fillStyle="#754b45",pn(n,458,276,84,62,16),n.fill(),oi(n,504,316,1),n.fillStyle="rgba(255,238,204,0.9)",n.save(),n.translate(504,280),n.rotate(-.25),n.fillRect(-18,-22,36,24),n.restore(),cn(n,502,144,74,13),n.fillStyle="rgba(20,14,14,0.9)",n.beginPath(),n.ellipse(590,300,22,15,0,0,7),n.fill(),n.beginPath(),n.arc(574,288,11,0,7),n.fill(),n.beginPath(),n.moveTo(566,282),n.lineTo(567,270),n.lineTo(575,278),n.fill();const r=n.createRadialGradient(310,190,20,300,210,360);r.addColorStop(0,"rgba(255,210,140,0.3)"),r.addColorStop(1,"rgba(255,150,70,0)"),n.fillStyle=r,n.fillRect(0,0,e,t)}function Q0(n,e,t,i){n.fillStyle="rgba(96,54,28,0.75)";for(let r=0;r<14;r++)n.fillStyle=`rgba(${110+r*3},${64+r*2},30,0.7)`,n.fillRect(18+r*34,14,26,100);n.fillStyle="rgba(40,22,16,0.8)",n.fillRect(340,78,230,8),n.fillRect(340,124,230,8);for(let r=0;r<8;r++)n.fillStyle="rgba(245,232,208,0.86)",n.beginPath(),n.ellipse(356+r*27,76,12,5,0,0,7),n.fill(),n.fillStyle="#a8482d",n.fillRect(351+r*27,72,10,3);for(let r=0;r<5;r++){n.fillStyle="rgba(244,226,192,0.88)",n.fillRect(354+r*40,138+r%2*5,28,58),n.fillStyle="rgba(80,30,20,0.8)";for(let a=0;a<4;a++)n.fillRect(359+r*40,148+a*10+r%2*5,18,3)}n.fillStyle="#7a4428",n.fillRect(22,262,400,78),n.fillStyle="#a9663b",n.fillRect(16,252,412,16),n.fillStyle="#3b4346",pn(n,74,220,96,48,10),n.fill(),n.fillStyle="#b8c4c2",n.fillRect(68,214,108,10),n.fillStyle="rgba(255,245,230,0.5)";for(let r=0;r<4;r++)n.beginPath(),n.ellipse(100+r*18,190-r*8,14+r*3,26+r*5,.2*r,0,7),n.fill();oi(n,300,254,1.25),n.fillStyle="#b6402d",n.fillRect(278,160,44,9);for(let r=0;r<3;r++)n.fillStyle="#e8d7bb",n.beginPath(),n.ellipse(338+r*30,252,16,7,0,0,7),n.fill(),n.fillStyle="#d37232",n.beginPath(),n.ellipse(338+r*30,249,11,4,0,0,7),n.fill();for(let r=0;r<4;r++){const a=70+r*146,o=100+r%2*28;n.strokeStyle="rgba(20,10,8,0.8)",n.lineWidth=2,n.beginPath(),n.moveTo(a,14),n.lineTo(a,o-22),n.stroke();const l=n.createRadialGradient(a,o,2,a,o,62);l.addColorStop(0,"rgba(255,190,100,0.6)"),l.addColorStop(1,"rgba(255,140,60,0)"),n.fillStyle=l,n.beginPath(),n.arc(a,o,62,0,7),n.fill(),n.fillStyle="#e8563a",n.beginPath(),n.ellipse(a,o,20,25,0,0,7),n.fill(),n.fillStyle="rgba(255,205,120,0.6)",n.beginPath(),n.ellipse(a-4,o-3,10,16,0,0,7),n.fill(),n.fillStyle="#2a1a12",n.fillRect(a-10,o-27,20,5),n.fillRect(a-8,o+23,16,4)}n.fillStyle="rgba(255,240,225,0.16)";for(let r=0;r<6;r++)n.beginPath(),n.ellipse(460+r*16,210-r*18,30+r*4,44+r*5,.3,0,7),n.fill();const s=n.createRadialGradient(320,190,20,300,210,360);s.addColorStop(0,"rgba(255,190,110,0.28)"),s.addColorStop(1,"rgba(255,110,50,0)"),n.fillStyle=s,n.fillRect(0,0,e,t)}function em(n,e,t,i){n.fillStyle="rgba(22,64,62,0.45)",n.fillRect(14,14,e-28,200);for(let a=0;a<5;a++)n.fillStyle="rgba(180,238,220,0.13)",n.fillRect(60+a*120,20,48,290);for(let a=0;a<22;a++){const o=30+i()*580,l=40+i()*120;n.strokeStyle="rgba(40,96,64,0.7)",n.lineWidth=2,n.beginPath(),n.moveTo(o,14),n.quadraticCurveTo(o+14,14+l*.4,o-6,14+l),n.stroke();for(let c=0;c<6;c++)n.fillStyle=i()>.3?"rgba(66,132,86,0.85)":"rgba(210,130,160,0.85)",n.beginPath(),n.ellipse(o-2+(i()-.5)*20,28+c*(l/7),8,4,i()*3,0,7),n.fill()}const s=["#ff9fb4","#ffd28a","#f3ecdf","#c7a2ff","#ff8a6e","#8fe2d0"];for(let a=0;a<9;a++){const o=46+a*56,l=300+a%2*12;n.fillStyle=a%2?"#35545e":"#5d6e6c",n.beginPath(),n.moveTo(o-20,l-46),n.lineTo(o+20,l-46),n.lineTo(o+15,l),n.lineTo(o-15,l),n.fill();for(let c=0;c<9;c++){n.strokeStyle="rgba(48,92,58,0.9)",n.lineWidth=2;const h=o+(i()-.5)*34,d=l-54-i()*42;n.beginPath(),n.moveTo(o+(i()-.5)*16,l-46),n.lineTo(h,d),n.stroke(),n.fillStyle=s[Math.floor(i()*s.length)],n.beginPath(),n.arc(h,d,5+i()*5,0,7),n.fill(),n.fillStyle="rgba(255,255,230,0.6)",n.beginPath(),n.arc(h,d,2,0,7),n.fill()}}Xa(n,500,310,2.1,i,"#3a7556","#8d6a4a"),Xa(n,100,150,1.2,i,"#5f9970","#b06a4a"),cn(n,210,108,60,15,"#ffd6d8","rgba(255,150,170,0.45)"),cn(n,410,140,84,13,"#fff0c9","rgba(255,200,140,0.45)");const r=n.createRadialGradient(320,170,20,300,200,360);r.addColorStop(0,"rgba(210,255,235,0.2)"),r.addColorStop(.6,"rgba(255,180,150,0.1)"),r.addColorStop(1,"rgba(100,200,190,0)"),n.fillStyle=r,n.fillRect(0,0,e,t)}function tm(n,e,t,i){for(let r=98;r<260;r+=46){n.fillStyle="rgba(48,30,18,0.8)",n.fillRect(30,r,420,6);for(let a=0;a<13;a++){const o=42+a*31+(i()-.5)*6,l=22+i()*9;n.fillStyle=["rgba(104,150,124,0.85)","rgba(214,164,86,0.85)","rgba(150,92,60,0.85)","rgba(88,130,150,0.82)"][Math.floor(i()*4)],pn(n,o,r-l,18,l,4),n.fill(),n.fillStyle="rgba(40,26,18,0.8)",n.fillRect(o,r-l-4,18,5)}}n.fillStyle="rgba(212,242,222,0.3)",n.beginPath(),n.arc(510,142,64,0,7),n.fill(),n.strokeStyle="#6a4226",n.lineWidth=8,n.beginPath(),n.arc(510,142,66,0,7),n.stroke(),n.strokeStyle="rgba(106,66,38,0.7)",n.lineWidth=3;for(let r=0;r<4;r++)n.beginPath(),n.moveTo(510,142),n.lineTo(510+Math.cos(r*1.57)*64,142+Math.sin(r*1.57)*64),n.stroke();n.strokeStyle="rgba(30,52,40,0.8)",n.lineWidth=4,n.beginPath(),n.moveTo(460,180),n.quadraticCurveTo(510,150,550,108),n.stroke(),n.fillStyle="#4b3020",n.fillRect(20,278,430,70),n.fillStyle="#8f5f3a",n.fillRect(14,268,442,16),n.fillStyle="#d6d2bd",n.beginPath(),n.ellipse(110,262,26,14,0,0,7),n.fill(),n.beginPath(),n.arc(110,250,16,0,7),n.fill(),n.fillRect(100,234,20,5),n.strokeStyle="#d6d2bd",n.lineWidth=5,n.beginPath(),n.arc(130,254,11,-1.1,1.1),n.stroke();for(let r=0;r<3;r++)n.fillStyle="#e8e1cc",n.beginPath(),n.ellipse(196+r*38,268,10,5,0,0,7),n.fill(),n.fillStyle="#8a6a3e",n.beginPath(),n.ellipse(196+r*38,267,7,3,0,0,7),n.fill();oi(n,520,292,1.15,"rgba(30,22,18,0.82)");for(let r=0;r<3;r++){const a=120+r*92;n.strokeStyle="rgba(30,20,14,0.7)",n.lineWidth=2,n.beginPath(),n.moveTo(a,14),n.lineTo(a,70),n.stroke(),n.fillStyle="rgba(255,226,168,0.92)",n.beginPath(),n.ellipse(a,88,18,22,0,0,7),n.fill();const o=n.createRadialGradient(a,88,2,a,88,56);o.addColorStop(0,"rgba(255,214,140,0.45)"),o.addColorStop(1,"rgba(255,190,100,0)"),n.fillStyle=o,n.beginPath(),n.arc(a,88,56,0,7),n.fill()}const s=n.createRadialGradient(320,180,20,300,200,360);s.addColorStop(0,"rgba(255,225,160,0.24)"),s.addColorStop(1,"rgba(120,170,120,0)"),n.fillStyle=s,n.fillRect(0,0,e,t)}function nm(n,e,t,i){n.fillStyle="rgba(44,30,78,0.55)",n.fillRect(14,14,e-28,180),n.strokeStyle="#ff7db7",n.lineWidth=6,n.shadowColor="#ff5fa8",n.shadowBlur=24,n.beginPath(),n.moveTo(330,44),n.lineTo(390,58),n.lineTo(360,112),n.closePath(),n.stroke(),n.strokeStyle="#6fe6e0",n.shadowColor="#4be0dc",n.beginPath(),n.arc(360,72,16,0,7),n.stroke(),n.shadowBlur=0;for(let r=0;r<3;r++){const a=36+r*140;n.fillStyle="#3f2c24",n.fillRect(a,220,124,104),n.fillStyle="#2a1c18",n.fillRect(a+6,228,112,64);for(let o=0;o<15;o++){const l=a+10+o*7;n.fillStyle=["#d67f8e","#6cc4c0","#e6b56a","#8c6bc4","#e9dfca","#dd7a55"][Math.floor(i()*6)],n.fillRect(l,232+i()*12,4,56)}}[["#ffcf8a",470,70],["#6fd9d2",548,96]].forEach(([r,a,o])=>{n.fillStyle=r,n.globalAlpha=.75,n.fillRect(a,o,58,82),n.globalAlpha=1,n.fillStyle="rgba(20,16,40,0.8)",n.beginPath(),n.arc(a+29,o+34,18,0,7),n.fill(),n.fillRect(a+8,o+62,42,5)}),n.fillStyle="#191922",n.fillRect(472,252,130,70),n.fillStyle="#0a0a10",n.beginPath(),n.ellipse(522,274,38,12,0,0,7),n.fill(),n.strokeStyle="#e8c987",n.lineWidth=3,n.beginPath(),n.moveTo(566,262),n.lineTo(594,284),n.stroke(),oi(n,244,322,1.2,"rgba(22,14,30,0.86)");const s=n.createRadialGradient(320,180,20,300,200,360);s.addColorStop(0,"rgba(255,150,200,0.18)"),s.addColorStop(1,"rgba(80,50,160,0)"),n.fillStyle=s,n.fillRect(0,0,e,t)}function im(n,e,t,i){n.fillStyle="rgba(12,42,54,0.65)",n.fillRect(14,14,e-28,170);for(let r=0;r<3;r++){const a=40+r*122,o=72+r%2*16;n.fillStyle="#0a1c26",n.fillRect(a,o,102,66),n.strokeStyle="rgba(87,230,220,0.65)",n.lineWidth=2;for(let l=0;l<4;l++)n.beginPath(),n.moveTo(a+10,o+12+l*13),n.lineTo(a+30+i()*50,o+12+l*13),n.lineTo(a+45+i()*30,o+20+l*13),n.stroke()}n.fillStyle="rgba(10,28,38,0.85)",n.fillRect(420,76,174,8),n.fillRect(420,132,174,8);for(let r=0;r<5;r++)n.fillStyle=["#6a8b90","#c68a54","#435a62","#d6b57d"][Math.floor(i()*4)],pn(n,430+r*31,44+i()*8,22,28,5),n.fill(),n.fillStyle="#ffb05c",n.beginPath(),n.arc(441+r*31,54+i()*8,3,0,7),n.fill();n.fillStyle="#333f46",n.fillRect(24,262,430,16),n.fillStyle="#1b252c",n.fillRect(40,278,16,74),n.fillRect(420,278,16,74),n.fillStyle="#b9c7c7",pn(n,120,158,112,104,18),n.fill(),n.fillStyle="#2a3a42",pn(n,142,180,68,44,8),n.fill(),n.fillStyle="#66eadf",n.beginPath(),n.arc(164,202,7,0,7),n.fill(),n.beginPath(),n.arc(188,202,7,0,7),n.fill(),n.strokeStyle="#87999b",n.lineWidth=8,n.beginPath(),n.moveTo(112,190),n.lineTo(80,232),n.stroke(),n.beginPath(),n.moveTo(240,190),n.lineTo(272,240),n.stroke(),n.fillStyle="#e8a04f",n.beginPath(),n.arc(272,244,9,0,7),n.fill(),n.strokeStyle="#ffd27a",n.lineWidth=2;for(let r=0;r<9;r++){const a=268+i()*40,o=224+i()*40,l=i()*6;n.beginPath(),n.moveTo(a,o),n.lineTo(a+Math.cos(l)*12,o+Math.sin(l)*12),n.stroke()}oi(n,398,262,1.2,"rgba(16,26,32,0.88)"),n.fillStyle="#d9d3bc",pn(n,300,242,46,20,8),n.fill(),n.beginPath(),n.arc(348,240,12,0,7),n.fill(),n.beginPath(),n.moveTo(340,234),n.lineTo(341,224),n.lineTo(348,231),n.fill(),n.fillStyle="#4be0dc",n.beginPath(),n.arc(350,239,2.4,0,7),n.fill();const s=n.createRadialGradient(300,180,20,300,200,360);s.addColorStop(0,"rgba(110,240,230,0.22)"),s.addColorStop(1,"rgba(30,100,140,0)"),n.fillStyle=s,n.fillRect(0,0,e,t)}function sm(n,e,t,i){for(let r=112;r<240;r+=44){n.fillStyle="rgba(64,36,20,0.85)",n.fillRect(30,r,410,6);for(let a=0;a<11;a++){const o=42+a*36+i()*5;n.fillStyle=["#d9964f","#e6b06a","#bf7a3e","#f0c889"][Math.floor(i()*4)],n.beginPath(),n.ellipse(o,r-10,14,10+i()*3,0,0,7),n.fill(),n.fillStyle="rgba(255,238,200,0.34)",n.beginPath(),n.ellipse(o-3,r-14,7,4,-.3,0,7),n.fill(),n.strokeStyle="rgba(96,52,24,0.5)",n.lineWidth=1.5,n.beginPath(),n.moveTo(o-5,r-12),n.lineTo(o+4,r-8),n.stroke()}}n.fillStyle="#7a4c2e",n.fillRect(20,282,430,64),n.fillStyle="#b67b4b",n.fillRect(14,272,442,16);for(let r=0;r<5;r++)n.fillStyle=["#f4d49a","#e3a15a","#ffcf8d"][r%3],n.beginPath(),n.ellipse(70+r*66,268,24,12,0,0,7),n.fill(),n.strokeStyle="rgba(110,60,30,0.5)",n.lineWidth=2,n.beginPath(),n.moveTo(56+r*66,266),n.lineTo(84+r*66,266),n.stroke();oi(n,500,300,1.2,"rgba(34,22,16,0.85)"),n.fillStyle="#f4ead8",n.beginPath(),n.ellipse(500,230,22,9,0,0,7),n.fill(),n.fillRect(480,212,40,18),cn(n,130,120,48,12),cn(n,300,150,72,11),cn(n,450,110,44,12);const s=n.createRadialGradient(300,180,20,300,200,360);s.addColorStop(0,"rgba(255,220,150,0.3)"),s.addColorStop(1,"rgba(255,140,70,0)"),n.fillStyle=s,n.fillRect(0,0,e,t)}function rm(n,e,t,i){n.fillStyle="#0e1026",n.fillRect(0,0,e,t);const s=n.createLinearGradient(0,250,0,t);s.addColorStop(0,"rgba(54,34,110,0.25)"),s.addColorStop(1,"rgba(20,10,40,0.9)"),n.fillStyle=s,n.fillRect(14,240,e-28,t-254),n.strokeStyle="rgba(255,100,190,0.35)",n.lineWidth=1.5;for(let a=0;a<=9;a++)n.beginPath(),n.moveTo(e/2+(a-4.5)*22,252),n.lineTo(e/2+(a-4.5)*100,t),n.stroke();for(let a=0;a<5;a++)n.beginPath(),n.moveTo(14,260+a*a*10+a*12),n.lineTo(e-14,260+a*a*10+a*12),n.stroke();const r=[["#ff6fb5","#5fe8e2"],["#5fe8e2","#ffcf6f"],["#c08cff","#ff6fb5"],["#ffcf6f","#ff7d6b"]];for(let a=0;a<4;a++){const o=56+a*122,l=136+a%2*18;n.fillStyle="#181633",pn(n,o,l,96,190,8),n.fill(),n.fillStyle="rgba(0,0,0,0.55)",n.fillRect(o+12,l+16,72,58);const c=n.createLinearGradient(o,l+16,o,l+74);c.addColorStop(0,r[a][0]),c.addColorStop(1,"#201a4a"),n.fillStyle=c,n.fillRect(o+15,l+19,66,52),n.fillStyle=r[a][1];for(let d=0;d<3;d++)n.fillRect(o+22+d%2*22,l+32+d*8%20,14,8);n.fillStyle=r[a][0],n.fillRect(o+8,l+86,80,9),n.fillStyle="#2c2a55",n.fillRect(o+10,l+108,76,26);for(let d=0;d<3;d++)n.fillStyle=[r[a][0],r[a][1],"#fff0c0"][d],n.beginPath(),n.arc(o+28+d*20,l+118,4,0,7),n.fill();const h=n.createRadialGradient(o+48,l+46,4,o+48,l+46,86);h.addColorStop(0,r[a][0]+"55"),h.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=h,n.fillRect(o-40,l-30,180,180)}n.strokeStyle="#ff74bd",n.lineWidth=4,n.shadowColor="#ff5fa8",n.shadowBlur=18,n.beginPath(),n.arc(470,78,30,0,7),n.stroke(),n.strokeStyle="#66efe8",n.shadowColor="#4be0dc",n.beginPath(),n.moveTo(430,136),n.lineTo(470,116),n.lineTo(510,136),n.stroke(),n.shadowBlur=0,n.fillStyle="rgba(255,220,240,0.8)",n.font='bold 22px "Trebuchet MS", sans-serif',n.textAlign="center",n.fillText("PLAY",548,96),n.font='13px "Trebuchet MS", sans-serif',n.fillStyle="rgba(120,240,235,0.8)",n.fillText("1 CREDIT · 1 DREAM",548,120)}function am(n,e,t,i){const s=["#d9778f","#7dc9bd","#e8c47a","#9a78c9","#e0885f","#d9d2bd","#5e8fae"];for(let a=100;a<300;a+=58){n.fillStyle="rgba(52,28,34,0.8)",n.fillRect(24,a+34,390,6);for(let o=0;o<11;o++)n.fillStyle=s[Math.floor(i()*s.length)],pn(n,32+o*34,a,28,34,7),n.fill(),n.fillStyle="rgba(0,0,0,0.2)",n.beginPath(),n.arc(46+o*34,a+17,6,0,7),n.fill()}n.fillStyle="#d9c2a4",n.fillRect(486,240,6,70),n.beginPath(),n.ellipse(489,310,24,6,0,0,7),n.fill(),n.fillStyle="#c75476",n.beginPath(),n.moveTo(466,154),n.lineTo(512,154),n.lineTo(532,268),n.quadraticCurveTo(489,292,446,268),n.closePath(),n.fill(),n.fillStyle="rgba(255,210,220,0.25)",n.beginPath(),n.moveTo(474,158),n.lineTo(492,158),n.lineTo(480,262),n.lineTo(456,264),n.fill(),n.fillStyle="#d9c2a4",n.beginPath(),n.arc(489,132,17,0,7),n.fill(),n.fillRect(481,144,16,16);for(let a=0;a<4;a++)n.fillStyle=s[(a*2+1)%s.length],n.fillRect(44+a*74,14,56,90+a*12),n.fillStyle="rgba(255,235,210,0.14)",n.fillRect(52+a*74,14,5,90+a*12),n.fillRect(84+a*74,14,5,90+a*12);n.fillStyle="#5c3a45",n.fillRect(24,286,390,60),n.fillStyle="#9a5b6b",n.fillRect(18,278,402,14),n.fillStyle="#1b1b22",pn(n,160,246,70,34,6),n.fill(),n.fillRect(190,234,8,20),n.beginPath(),n.arc(190,232,7,0,7),n.fill(),cn(n,140,120,52,11,"#ffe4c4","rgba(255,170,150,0.4)"),cn(n,380,140,72,11,"#ffe4c4","rgba(255,170,150,0.4)");const r=n.createRadialGradient(300,180,20,300,200,360);r.addColorStop(0,"rgba(255,190,205,0.24)"),r.addColorStop(1,"rgba(120,50,90,0)"),n.fillStyle=r,n.fillRect(0,0,e,t)}function om(n,e,t,i){n.fillStyle="rgba(70,36,30,0.5)",n.fillRect(24,66,410,160);for(let r=104;r<220;r+=40){n.fillStyle="rgba(30,16,14,0.8)",n.fillRect(24,r,410,5);for(let a=0;a<18;a++){const o=36+a*22,l=22+i()*10;n.fillStyle=["rgba(214,150,70,0.85)","rgba(92,158,140,0.85)","rgba(180,80,70,0.85)","rgba(130,100,180,0.8)","rgba(238,214,170,0.8)"][Math.floor(i()*5)],n.fillRect(o,r-l+6,8,l-6),n.fillRect(o+2,r-l,4,8)}}n.strokeStyle="#ffd27a",n.lineWidth=6,n.shadowColor="#ffb45f",n.shadowBlur=20,n.beginPath(),n.arc(510,112,44,.5,5.2),n.stroke(),n.shadowBlur=0,n.fillStyle="rgba(255,220,170,0.82)",n.font="italic 24px Georgia, serif",n.textAlign="center",n.fillText("last pour",510,184),n.fillStyle="#37232a",n.fillRect(20,270,430,16),n.fillStyle="#1e151b",n.fillRect(30,286,410,70);for(let r=0;r<4;r++)n.fillStyle="rgba(230,214,190,0.85)",n.fillRect(90+r*72,250,20,22),n.fillStyle="rgba(214,120,70,0.8)",n.fillRect(93+r*72,256,14,13);oi(n,492,302,1.25,"rgba(20,12,18,0.88)"),n.strokeStyle="rgba(255,220,180,0.45)",n.lineWidth=2;for(let r=0;r<7;r++)n.beginPath(),n.arc(40+r*34,46,11,0,Math.PI),n.stroke();cn(n,120,118,40,10,"#ffcf8c","rgba(255,170,90,0.45)"),cn(n,300,126,48,10,"#ffcf8c","rgba(255,170,90,0.45)"),cn(n,430,106,28,10,"#ffcf8c","rgba(255,170,90,0.45)");const s=n.createRadialGradient(300,180,20,300,200,360);s.addColorStop(0,"rgba(255,180,110,0.22)"),s.addColorStop(1,"rgba(120,40,50,0)"),n.fillStyle=s,n.fillRect(0,0,e,t)}const Qr=new Map;function lm(){if(Qr.has("shutter"))return Qr.get("shutter");const n=si(512,384),e=n.getContext("2d"),t=ii(555),i=e.createLinearGradient(0,0,0,384);i.addColorStop(0,"#25424a"),i.addColorStop(1,"#152a31"),e.fillStyle=i,e.fillRect(0,0,512,384);for(let r=0;r<384;r+=16)e.fillStyle="rgba(0,0,0,0.25)",e.fillRect(0,r,512,3),e.fillStyle="rgba(180,230,225,0.08)",e.fillRect(0,r+3,512,2);e.save(),e.translate(70,86),e.rotate(-.05),e.fillStyle="#d6c3a0",e.fillRect(0,0,96,126),e.fillStyle="#b8614a",e.fillRect(8,10,80,42),e.fillStyle="#3a2a24",e.fillRect(10,62,70,6),e.fillRect(10,76,52,5),e.restore(),e.strokeStyle="rgba(255,155,95,0.55)",e.lineWidth=8,e.lineCap="round",e.beginPath(),e.moveTo(300,250),e.quadraticCurveTo(350,180,400,246),e.quadraticCurveTo(430,290,460,220),e.stroke(),e.strokeStyle="rgba(125,225,215,0.5)",e.lineWidth=6,e.beginPath(),e.arc(390,300,32,0,6.2),e.stroke(),Qn(e,512,384,t,2500,.07),e.fillStyle="#0b1217",e.fillRect(0,0,512,10),e.fillRect(0,374,512,10);const s=ri(n);return Qr.set("shutter",s),s}const ea=new Map;function xl(n,e){const t="awn:"+n+e;if(ea.has(t))return ea.get(t);const i=si(256,128),s=i.getContext("2d"),r=ii(777);for(let l=0;l<8;l++)s.fillStyle=l%2===0?n:e,s.fillRect(l*32,0,32,128),s.fillStyle="rgba(255,240,210,0.1)",s.fillRect(l*32,0,3,128),s.fillStyle="rgba(0,0,0,0.18)",s.fillRect(l*32+29,0,3,128);const a=s.createLinearGradient(0,0,0,128);a.addColorStop(0,"rgba(0,0,0,0.28)"),a.addColorStop(.3,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(0,0,0,0.32)"),s.fillStyle=a,s.fillRect(0,0,256,128),Qn(s,256,128,r,900,.08),s.fillStyle="rgba(0,0,0,0.25)",s.fillRect(0,118,256,10);const o=ri(i,{repeat:!0});return o.wrapS=o.wrapT=1e3,ea.set(t,o),o}const Xt=Math.PI*2;function cm(n){const e=ii(Rt.seed),t=()=>e(),i=U=>U[Math.floor(t()*U.length)],s={colliders:[],zones:[],anchors:{spawn:new O(-10,0,8),vista:new O(34,10.5,-18)},interactables:[],cats:[],birds:[],steam:[],rain:null,rainOn:!1,lanterns:[],neonSigns:[],pickups:[],time:0,bounds:{minX:-120,maxX:120,minZ:-120,maxZ:120},groundY:0},r=new Map;function a(U,D){return r.has(U)||r.set(U,D()),r.get(U)}function o(U,D={}){return new $t({color:U,...D})}function l(U,D={}){return new mt({color:U,...D})}function c(U,D={}){return new di({color:U,roughness:.85,metalness:.08,...D})}const h=new dt;h.name="world-root",n.add(h);const d=new dt;h.add(d);const p=new dt;h.add(p);const f=new dt;h.add(f);const g=new dt;h.add(g);const _=new dt;h.add(_);const m=new dt;h.add(m);function u(U,D,B,N,M,x,L,q=p){const j=new Tn(U,D,B),ae=new ge(j,N);return ae.position.set(M,x,L),ae.castShadow=!0,ae.receiveShadow=!0,q.add(ae),ae}function w(U,D,B,N,M,x,L,q,j=f){const ae=new ge(new Yt(U,D,B,N),M);return ae.position.set(x,L,q),ae.castShadow=!0,ae.receiveShadow=!0,j.add(ae),ae}function T(U,D,B,N,M,x,L=x){s.colliders.push({minX:U,maxX:D,minZ:B,maxZ:N,minY:M,maxY:x,topY:L})}function E(U,D,B,N,M,x,L,q=p,j=!0){const ae=u(U,D,B,N,M,x,L,q);return j&&T(M-U/2,M+U/2,L-B/2,L+B/2,x-D/2,x+D/2,x+D/2),ae}const I={};for(const U of["teal","ochre","brick","concrete","jade","plum","metal","wood","cream","rust"])I[U]=a("wall:"+U,()=>{const D=Sl(U);return D.repeat.set(1,1),new $t({map:D})});function P(U,D=1,B=1){if(D===1&&B===1)return I[U];const N=Sl(U).clone();return N.repeat.set(D,B),N.needsUpdate=!0,new $t({map:N})}const F={};for(const U of["asphalt","pavers","plaza","moss","market","roof","woodfloor","cobble"])F[U]=a("ground:"+U,()=>new $t({map:tr(U)}));function H(U,D=1,B=1){if(D===1&&B===1)return F[U];const N=tr(U).clone();return N.repeat.set(D,B),N.needsUpdate=!0,new $t({map:N})}const b=a("dark",()=>o(1317666)),y=a("darkMetal",()=>c(2765885,{roughness:.55,metalness:.35})),C=a("iron",()=>c(3818056,{roughness:.6,metalness:.45})),V=a("wood",()=>o(6964786)),K=a("woodDark",()=>o(4074015));a("glass",()=>new di({color:1784130,roughness:.08,metalness:.1,transparent:!0,opacity:.38,side:zt}));const G=a("water",()=>new di({color:1718850,roughness:.12,metalness:.25,transparent:!0,opacity:.72}));a("nAmber",()=>l(16758122)),a("nRose",()=>l(16743848)),a("nTeal",()=>l(8385256)),a("nViolet",()=>l(13279999)),a("nWhite",()=>l(16773336)),a("nMint",()=>l(10485720));const te=260,ne=new ge(new Pt(te,te),H("asphalt",22,22));ne.rotation.x=-Math.PI/2,ne.position.y=0,ne.receiveShadow=!0,d.add(ne);function le(U,D,B,N,M="asphalt",x=2,L=2,q=.55){const j=tr(M).clone();j.repeat.set(x,L),j.needsUpdate=!0;const ae=new ge(new Pt(B,N),new di({map:j,color:12113116,roughness:.18,metalness:.18,transparent:!0,opacity:q}));return ae.rotation.x=-Math.PI/2,ae.position.set(U,.02,D),ae.receiveShadow=!0,d.add(ae),ae}const J=[{id:"lantern-lane",name:"Lantern Lane",subtitle:"Rain-washed neon and the smell of night noodles",cx:-8,cz:10,r:18,discovery:"Lantern Lane — where the noodles steam and the signs never sleep."},{id:"ember-market",name:"Ember Market",subtitle:"Canopies, warm bulbs, and fruit crates in the glow",cx:28,cz:10,r:16,discovery:"Ember Market hums softly under strings of light."},{id:"moss-garden",name:"The Overgrown Garden",subtitle:"A pocket of green that forgot the concrete",cx:-38,cz:-6,r:14,discovery:"You found the overgrown garden. The city breathes here."},{id:"cathedral-arcade",name:"The Old Arcade",subtitle:"A glass roof, old tile, and echoes of footsteps",cx:-8,cz:-28,r:14,discovery:"The old arcade keeps its stories under glass."},{id:"rooftop-garden",name:"Rooftop Garden",subtitle:"Laundry lines, potted trees, and the whole city below",cx:28,cz:-30,r:13,discovery:"Up here the city feels gentle. The skyline is yours."},{id:"canal-corner",name:"Canal Corner",subtitle:"Water, reflections, and a quiet place to sit",cx:-42,cz:32,r:14,discovery:"Canal Corner. The neon looks softer in the water."},{id:"back-alley",name:"Miso Alley",subtitle:"A narrow shortcut painted with light",cx:10,cz:34,r:12,discovery:"Miso Alley — tight, glowing, and full of secrets."},{id:"sky-bridge",name:"The Sky Bridge",subtitle:"A lantern bridge between two sleeping buildings",cx:10,cz:-18,r:10,discovery:"The sky bridge sways just enough to feel alive."},{id:"sunset-perch",name:"Sunset Perch",subtitle:"The highest view, saved for last",cx:52,cz:-12,r:12,discovery:"Sunset Perch. Every light in the city is a tiny hello."}];s.zones=J;function ue(U,D,B,N,M,x=2,L=2){const q=tr(M).clone();q.repeat.set(x,L),q.needsUpdate=!0;const j=new ge(new Pt(B,N),new $t({map:q}));return j.rotation.x=-Math.PI/2,j.position.set(U,.015,D),j.receiveShadow=!0,d.add(j),j}ue(-8,12,120,18,"pavers",12,2.4),ue(-8,-18,18,86,"pavers",2.2,10),ue(28,-10,14,66,"pavers",1.8,7),ue(-40,12,20,70,"cobble",2.2,8),ue(52,-6,16,90,"pavers",2,9),ue(-8,36,90,10,"cobble",9,1.4),ue(-8,-44,120,12,"pavers",12,1.5),ue(-58,-10,14,90,"cobble",1.5,9),le(-8,12,96,14,"asphalt",8,2,.52),le(-8,-18,12,70,"asphalt",2,8,.48),le(28,-10,9,52,"asphalt",1.5,6,.44),le(-8,36,70,7,"asphalt",6,1,.4),ue(-8,-28,20,18,"plaza",2.2,2),ue(28,10,18,16,"market",2.2,2),ue(-40,32,14,14,"plaza",1.6,1.6),ue(52,-12,14,14,"plaza",1.6,1.6),ue(-38,-6,22,22,"moss",2.5,2.5),ue(28,-30,18,18,"roof",2,2);const Te=[];function _e(U){return Te.push(U),U}_e({x:-42,z:-46,w:16,d:12,h:18,wall:"teal",roof:"roof",win:!0,shop:null,awning:null,roofProp:"garden"}),_e({x:-22,z:-48,w:18,d:12,h:14,wall:"plum",roof:"roof",win:!0,shop:null,awning:null}),_e({x:2,z:-50,w:20,d:14,h:22,wall:"concrete",roof:"roof",win:!0,shop:null,awning:null,roofProp:"water"}),_e({x:28,z:-48,w:16,d:12,h:16,wall:"jade",roof:"roof",win:!0,shop:null}),_e({x:52,z:-48,w:18,d:14,h:20,wall:"brick",roof:"roof",win:!0,shop:null,roofProp:"garden"}),_e({x:-28,z:-28,w:14,d:16,h:12,wall:"cream",roof:"roof",win:!0,shop:"books",shopSide:"east",awning:["#b86a4a","#f0d8b8"]}),_e({x:12,z:-28,w:14,d:16,h:11,wall:"ochre",roof:"roof",win:!0,shop:"tea",shopSide:"west",awning:["#3f6a63","#e8d8b8"]}),_e({x:46,z:-28,w:12,d:14,h:10,wall:"teal",roof:"roof",win:!0,shop:"flowers",shopSide:"south",awning:["#6a8e6a","#f2e6cc"]}),_e({x:48,z:8,w:14,d:18,h:13,wall:"brick",roof:"roof",win:!0,shop:"bakery",shopSide:"west",awning:["#c97a52","#f5e5c8"]}),_e({x:48,z:32,w:14,d:16,h:16,wall:"concrete",roof:"roof",win:!0,shop:null}),_e({x:28,z:32,w:16,d:14,h:12,wall:"plum",roof:"roof",win:!0,shop:"vinyl",shopSide:"north",awning:["#6a4f86","#ecdcc8"]}),_e({x:14,z:4,w:10,d:12,h:9,wall:"jade",roof:"roof",win:!0,shop:"cafe",shopSide:"south",awning:["#8a5a3c","#f2e2c4"]}),_e({x:40,z:-8,w:10,d:12,h:11,wall:"ochre",roof:"roof",win:!0,shop:"tailor",shopSide:"west",awning:["#b56a7a","#f0dcc8"]}),_e({x:-58,z:28,w:14,d:20,h:14,wall:"metal",roof:"roof",win:!0,shop:null}),_e({x:-58,z:-2,w:14,d:18,h:17,wall:"concrete",roof:"roof",win:!0,shop:null,roofProp:"laundry"}),_e({x:-58,z:-28,w:14,d:18,h:13,wall:"teal",roof:"roof",win:!0,shop:null}),_e({x:-28,z:30,w:12,d:14,h:10,wall:"cream",roof:"roof",win:!0,shop:"repair",shopSide:"east",awning:["#3f7a86","#e6dcc8"]}),_e({x:-20,z:50,w:20,d:12,h:15,wall:"brick",roof:"roof",win:!0,shop:null}),_e({x:6,z:52,w:18,d:12,h:13,wall:"teal",roof:"roof",win:!0,shop:"bar",shopSide:"north",awning:["#6a3f52","#f2debe"]}),_e({x:30,z:50,w:16,d:12,h:18,wall:"concrete",roof:"roof",win:!0,shop:null,roofProp:"garden"}),_e({x:54,z:52,w:14,d:12,h:12,wall:"jade",roof:"roof",win:!0,shop:null}),_e({x:-22,z:6,w:12,d:18,h:14,wall:"plum",roof:"roof",win:!0,shop:"noodles",shopSide:"east",awning:["#b8583a","#f3e2bf"]}),_e({x:-6,z:0,w:10,d:10,h:9,wall:"wood",roof:"roof",win:!0,shop:"arcade",shopSide:"south",awning:["#6a4fa8","#f0dcca"]}),_e({x:8,z:20,w:10,d:10,h:11,wall:"rust",roof:"roof",win:!0,shop:null}),_e({x:54,z:-10,w:10,d:10,h:28,wall:"metal",roof:"roof",win:!0,shop:null,roofProp:"perch"}),_e({x:-44,z:-26,w:10,d:10,h:24,wall:"concrete",roof:"roof",win:!0,shop:null,roofProp:"perch2"}),_e({x:30,z:-6,w:10,d:10,h:20,wall:"plum",roof:"roof",win:!0,shop:null});function nt(U){const{x:D,z:B,w:N,d:M,h:x,wall:L,shop:q,shopSide:j,awning:ae}=U,Q=new dt;Q.position.set(D,0,B),p.add(Q);const Ve=Math.max(2,Math.floor((x-2.4)/2.6)),lt=Math.max(2,Math.floor((N-1.6)/2.2)),Be=Math.max(2,Math.floor((M-1.6)/2.2)),$e=P(L,Math.max(1,N/6),Math.max(1,x/6)),ct=P(L,Math.max(1,M/6),Math.max(1,x/6)),et=new ge(new Tn(N,x,M),[ct,ct,b,$e,$e,$e]),ft=P(L,Math.max(1,M/5),Math.max(1,x/5)),S=P(L,Math.max(1,M/5),Math.max(1,x/5)),k=P(L,Math.max(1,N/5),Math.max(1,x/5)),Y=P(L,Math.max(1,N/5),Math.max(1,x/5));et.material=[ft,S,b,$e,k,Y],et.position.set(0,x/2,0),et.castShadow=!0,et.receiveShadow=!0,Q.add(et),T(D-N/2,D+N/2,B-M/2,B+M/2,0,x,x);const $=new ge(new Tn(N+.4,.35,M+.4),H("roof",Math.max(1,N/5),Math.max(1,M/5)));$.position.set(0,x+.175,0),$.receiveShadow=!0,$.castShadow=!0,Q.add($);const W=.75,fe=y,Me=(we,We,qe,Xe)=>{const ht=u(qe,W,Xe,fe,we,x+.35+W/2,We,Q);ht.castShadow=!0};Me(0,-M/2+.12,N+.4,.24),Me(0,M/2-.12,N+.4,.24),Me(-N/2+.12,0,.24,M+.4),Me(N/2-.12,0,.24,M+.4),re(Q,U,Ve,lt,Be),q&&j&&Re(Q,U),ae&&j&&Ie(Q,U);const Ae=u(N+.5,.18,M+.5,o(1976880),0,2.8,0,Q);return Ae.castShadow=!0,Ae.receiveShadow=!0,ie(Q,U),ot(Q,U),Q}function re(U,D,B,N,M){const{w:x,d:L,h:q,shop:j,shopSide:ae}=D,Q=(Be,$e,ct,et,ft,S)=>{const k=i(X0),Y=q0(k),$=new mt({map:Y,toneMapped:!1,transparent:!1}),W=new ge(new Pt(et,ft),$);W.position.set(Be,$e,ct),W.rotation.y=S,U.add(W);const fe=o(1383456),Me=.06,Ae=.06;if(Math.abs(Math.sin(S))<.1){const we=Math.cos(S)>0?.02:-.02,We=u(et+Ae*2,Ae,Me,fe,Be,$e+ft/2,ct+we,U),qe=u(et+Ae*2,Ae,Me,fe,Be,$e-ft/2,ct+we,U);We.castShadow=!1,qe.castShadow=!1}else{const we=Math.sin(S)>0?.02:-.02,We=u(Me,Ae,et+Ae*2,fe,Be+we,$e+ft/2,ct,U),qe=u(Me,Ae,et+Ae*2,fe,Be+we,$e-ft/2,ct,U);We.castShadow=!1,qe.castShadow=!1}if(Math.abs(Math.sin(S))<.1){const we=Math.cos(S)>0?.14:-.14,We=u(et+.2,.08,.22,o(2831160),Be,$e-ft/2-.04,ct+we,U);We.castShadow=!1}return W},Ve=2,lt=q-Ve-1.2;for(let Be=0;Be<B;Be++){const $e=Ve+1.1+Be*(lt/B);for(let ct=0;ct<N;ct++){const et=-x/2+1.1+ct*((x-2.2)/Math.max(1,N-1)),ft=j&&ae==="south"&&Be===0&&Math.abs(et)<x*.32,S=j&&ae==="north"&&Be===0&&Math.abs(et)<x*.32;ft||Q(et,$e,L/2+.03,1.05,1.55,0),S||Q(et,$e,-L/2-.03,1.05,1.55,Math.PI)}for(let ct=0;ct<M;ct++){const et=-L/2+1.1+ct*((L-2.2)/Math.max(1,M-1)),ft=j&&ae==="east"&&Be===0&&Math.abs(et)<L*.32,S=j&&ae==="west"&&Be===0&&Math.abs(et)<L*.32;ft||Q(x/2+.03,$e,et,1.05,1.55,Math.PI/2),S||Q(-x/2-.03,$e,et,1.05,1.55,-Math.PI/2)}}}function Re(U,D){const{w:B,d:N,h:M,shop:x,shopSide:L}=D,q=Z0(x),j=o(1711908),ae=3.4,Q=2.5,Ve=new ge(new Pt(ae,Q),new mt({map:q,toneMapped:!1})),lt=1.55;let Be=0,$e=0,ct=0;if(L==="south"&&($e=N/2+.04,ct=0),L==="north"&&($e=-N/2-.04,ct=Math.PI),L==="east"&&(Be=B/2+.04,ct=Math.PI/2),L==="west"&&(Be=-B/2-.04,ct=-Math.PI/2),Ve.position.set(Be,lt,$e),Ve.rotation.y=ct,U.add(Ve),L==="south"||L==="north"){const Y=L==="south"?.02:-.02;u(ae+.25,.12,.16,j,Be,lt+Q/2+.06,$e+Y,U).castShadow=!1,u(ae+.25,.18,.22,j,Be,lt-Q/2-.06,$e+Y,U).castShadow=!1,u(.12,Q+.2,.16,j,Be-ae/2-.06,lt,$e+Y,U).castShadow=!1,u(.12,Q+.2,.16,j,Be+ae/2+.06,lt,$e+Y,U).castShadow=!1}else{const Y=L==="east"?.02:-.02;u(.16,.12,ae+.25,j,Be+Y,lt+Q/2+.06,$e,U).castShadow=!1,u(.22,.18,ae+.25,j,Be+Y,lt-Q/2-.06,$e,U).castShadow=!1}const et=new ge(new Pt(2.8,2.2),new mt({color:16763018,transparent:!0,opacity:.13,blending:on,depthWrite:!1}));et.rotation.x=-Math.PI/2;const ft=1.4;L==="south"&&et.position.set(Be,.03,$e+ft),L==="north"&&et.position.set(Be,.03,$e-ft),L==="east"&&et.position.set(Be+ft,.03,$e),L==="west"&&et.position.set(Be-ft,.03,$e),U.add(et);const S=3.3,k=Z(x);L==="south"&&(k.group.position.set(Be,S,$e+.52),k.group.rotation.y=0),L==="north"&&(k.group.position.set(Be,S,$e-.52),k.group.rotation.y=Math.PI),L==="east"&&(k.group.position.set(Be+.52,S,$e),k.group.rotation.y=Math.PI/2),L==="west"&&(k.group.position.set(Be-.52,S,$e),k.group.rotation.y=-Math.PI/2),U.add(k.group),s.neonSigns.push(k)}function Ie(U,D){const{w:B,d:N,shopSide:M,awning:x}=D,[L,q]=x||["#8a4f3a","#ecdcc2"],j=xl(L,q),ae=3.8,Q=1.3,Ve=new $t({map:j,side:zt}),lt=new Tn(ae,.12,Q),Be=new ge(lt,Ve);Be.castShadow=!0;const $e=2.95;let ct=0,et=0,ft=0;M==="south"&&(et=N/2+Q/2-.05,ft=0,Be.rotation.x=-.18),M==="north"&&(et=-N/2-Q/2+.05,ft=0,Be.rotation.x=.18),M==="east"&&(ct=B/2+Q/2-.05,ft=Math.PI/2,Be.rotation.z=.18),M==="west"&&(ct=-B/2-Q/2+.05,ft=Math.PI/2,Be.rotation.z=-.18),Be.position.set(ct,$e,et),Be.rotation.y=ft,U.add(Be);const S=new ge(new Pt(ae,.32),Ve);S.position.set(ct,$e-.26,et+(M==="south"?Q/2:M==="north"?-Q/2:0)),M==="east"&&S.position.set(ct+Q/2,$e-.26,et),M==="west"&&S.position.set(ct-Q/2,$e-.26,et),S.rotation.y=ft,U.add(S)}function Z(U){const B={cafe:{t:"CAFE MOKA",c:"#ffcc86",sub:"coffee & rain"},books:{t:"BOOK NOOK",c:"#ffdca8",sub:"used & loved"},noodles:{t:"NOODLE BAR",c:"#ffb06a",sub:"steam & spice"},flowers:{t:"BLOOM",c:"#ffc0d0",sub:"flower shop"},tea:{t:"TEA HOUSE",c:"#d5f0c8",sub:"quiet cups"},vinyl:{t:"VINYL",c:"#ff9ad0",sub:"records"},repair:{t:"REPAIR",c:"#8ff0e6",sub:"parts & bots"},bakery:{t:"BAKERY",c:"#ffe0a8",sub:"fresh daily"},arcade:{t:"ARCADE",c:"#9ff6ef",sub:"play"},tailor:{t:"TAILOR",c:"#ffc2d4",sub:"stitch & mend"},bar:{t:"LAST POUR",c:"#ffd28a",sub:"bar"}}[U]||{t:U.toUpperCase(),c:"#ffdca8",sub:""},N=si(256,96),M=N.getContext("2d");M.clearRect(0,0,256,96),M.font='bold 38px "Trebuchet MS", "Lato", sans-serif',M.textAlign="center",M.textBaseline="middle",M.shadowColor=B.c,M.shadowBlur=28,M.fillStyle=B.c,M.fillText(B.t,128,42),M.shadowBlur=10,M.fillStyle="#fff6e6",M.fillText(B.t,128,42),M.shadowBlur=0,M.font='16px "Georgia", serif',M.fillStyle="rgba(255,235,210,0.8)",M.fillText(B.sub,128,74);const x=ri(N,{srgb:!0,mipmaps:!1}),L=new mt({map:x,transparent:!0,toneMapped:!1,depthWrite:!1,side:zt}),q=new Pt(1.8,.68),j=new ge(q,L),ae=new dt;ae.add(j);const Q=new ge(new Pt(2.1,.9),new mt({color:new Se(B.c),transparent:!0,opacity:.12,blending:on,depthWrite:!1,side:zt}));return Q.position.z=-.01,ae.add(Q),{group:ae,mesh:j,mat:L,color:new Se(B.c),baseOpacity:1,phase:t()*Xt}}function ie(U,D){const{w:B,d:N,h:M,roofProp:x}=D,L=1+Math.floor(t()*3);for(let q=0;q<L;q++){const j=(t()-.5)*(B-2.2),ae=(t()-.5)*(N-2.2);E(1.1,.7,.9,o(6976892),j,M+.35+.35,ae,U,!0);const Q=new ge(new Yt(.28,.28,.05,12),o(3818568));Q.rotation.x=Math.PI/2,Q.position.set(j,M+.85,ae+.46),U.add(Q)}x==="garden"&&de(U,B,N,M),x==="water"&&ze(U,B,N,M),x==="laundry"&&Ce(U,B,N,M),(x==="perch"||x==="perch2")&&Ke(U,B,N,M,x==="perch")}function de(U,D,B,N){const M=o(6965816),x=o(4140836);[[-D*.25,-B*.25],[D*.25,-B*.25],[-D*.25,B*.25],[D*.25,B*.25],[0,0]].slice(0,3+Math.floor(t()*2)).forEach(([q,j],ae)=>{const Q=1.6+t()*.8,Ve=.9+t()*.5;u(Q,.45,Ve,M,q,N+.35+.225,j,U).receiveShadow=!0,u(Q-.12,.08,Ve-.12,x,q,N+.35+.47,j,U).castShadow=!1,yt(U,q,N+.35+.5,j,.7+t()*.5),t()>.5&&bt(U,q+(t()-.5)*.4,N+.35+.5,j+(t()-.5)*.2,.9+t()*.6)}),R(U,-D*.1,N+.35,B*.28,0),he(U,-D/2+.8,N+2.2,-B/2+.8,D/2-.8,N+2,B/2-.8,10,16767130)}function ze(U,D,B,N){const M=(t()-.5)*(D*.3),x=(t()-.5)*(B*.3),L=new ge(new Yt(1.2,1.2,1.8,14),c(6978178,{roughness:.5,metalness:.4}));L.position.set(M,N+.35+.9,x),L.castShadow=!0,L.receiveShadow=!0,U.add(L);const q=new ge(new Yt(1.25,1.25,.12,14),c(5858925,{roughness:.5,metalness:.4}));q.position.set(M,N+.35+1.86,x),U.add(q);for(const[j,ae]of[[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]])w(.06,.06,.6,6,C,M+j,N+.35+.3,x+ae,U);T((U.parent,0),0,0,0,0,0,0),E(2.5,1.8,2.5,new mt({visible:!1}),M,N+.35+.9,x,U,!0),U.children[U.children.length-1].visible=!1}function Ce(U,D,B,N){const M=N+2.3;for(const L of[-1,1])w(.05,.06,2,6,C,L*(D*.28),N+.35+1,0,U);const x=new Vi({color:8950938,transparent:!0,opacity:.6});for(let L=0;L<2;L++){const q=-B*.15+L*B*.3,j=[new O(-D*.28,M,q),new O(0,M-.25,q),new O(D*.28,M,q)];U.add(new fs(new kt().setFromPoints(j),x));for(let ae=0;ae<4;ae++){const Q=.15+ae*.2,Ve=-D*.28+Q*(D*.56),lt=M-Math.sin(Q*Math.PI)*.25,Be=new ge(new Pt(.45,.55),new $t({color:i([15918800,14196904,10012866,15255688,12103896]),side:zt}));Be.position.set(Ve,lt-.32,q),Be.rotation.y=t()*.4,Be.rotation.x=.05,U.add(Be)}}}function Ke(U,D,B,N,M){const x=N+.35,L=C,q=1;for(const[j,ae]of[[-D/2+.3,-B/2+.3],[D/2-.3,-B/2+.3],[-D/2+.3,B/2-.3],[D/2-.3,B/2-.3]])w(.04,.04,q,6,L,j,x+q/2,ae,U);u(D-.4,.05,.05,L,0,x+q,-B/2+.3,U).castShadow=!1,u(D-.4,.05,.05,L,0,x+q,B/2-.3,U).castShadow=!1,u(.05,.05,B-.4,L,-D/2+.3,x+q,0,U).castShadow=!1,u(.05,.05,B-.4,L,D/2-.3,x+q,0,U).castShadow=!1,R(U,0,x,B*.15,Math.PI),Ze(U,-D*.2,x,-B*.15,1),xt(U,D*.2,x,-B*.15,1.8,16766106,1.2),M&&(s.anchors.sunsetPerch=new O(U.position.x,x,U.position.z))}function ot(U,D){const{w:B,d:N,h:M}=D;if(t()>.4){const L=(t()>.5?1:-1)*(B/2+.08),q=(t()-.5)*N*.5;w(.07,.07,M,6,C,L,M/2,q,U)}}function R(U,D,B,N,M=0){const x=new dt;x.position.set(D,B,N),x.rotation.y=M,U.add(x),u(1.4,.1,.55,V,0,.45,0,x).castShadow=!0,u(1.4,.55,.08,V,0,.72,-.22,x).castShadow=!0;for(const L of[-.55,.55])u(.08,.45,.5,y,L,.225,0,x).castShadow=!0,u(.08,.72,.08,y,L,.36,-.22,x).castShadow=!0;return x}function it(U,D,B,N,M=1){const x=new dt;return x.position.set(D,B,N),x.rotation.y=t()*.5,U.add(x),u(.8*M,.7*M,.8*M,V,0,.35*M,0,x),u(.84*M,.06*M,.84*M,K,0,.12*M,0,x).castShadow=!1,u(.84*M,.06*M,.84*M,K,0,.58*M,0,x).castShadow=!1,T(D-.42*M,D+.42*M,N-.42*M,N+.42*M,B,B+.7*M,B+.7*M),x}function Ye(U,D,B,N,M=0){const x=new dt;x.position.set(D,B,N),x.rotation.y=M,U.add(x),u(1.8,1,1,c(4090456,{roughness:.7,metalness:.25}),0,.5,0,x),u(1.84,.08,1.04,c(3430986,{roughness:.7,metalness:.25}),0,1.04,0,x);for(const L of[-.7,.7])for(const q of[-.38,.38])w(.1,.1,.08,8,o(1711650),L,.1,q,x).rotation.x=Math.PI/2;return T(D-.95,D+.95,N-.55,N+.55,B,B+1.05,B+1.05),x}function Ge(U,D,B,N){w(.28,.24,.7,10,c(5595240,{roughness:.6,metalness:.4}),D,B+.35,N,U),w(.32,.32,.06,10,c(4871517,{roughness:.6,metalness:.4}),D,B+.73,N,U),T(D-.32,D+.32,N-.32,N+.32,B,B+.75,B+.75)}function Le(U,D,B,N,M=16764040){const x=new dt;x.position.set(D,B,N),U.add(x),w(.07,.09,3.4,8,C,0,1.7,0,x),w(.05,.05,.8,8,C,.35,3.25,0,x).rotation.z=-Math.PI/2,u(.5,.18,.32,C,.78,3.25,0,x);const L=new ge(new St(.12,10,10),new mt({color:M}));L.position.set(.78,3.16,0),x.add(L);const q=new ge(new es(.95,2.8,16,1,!0),new mt({color:M,transparent:!0,opacity:.06,blending:on,depthWrite:!1,side:zt}));q.position.set(.78,1.65,0),x.add(q);const j=new ge(new Yi(1.5,20),new mt({color:M,transparent:!0,opacity:.1,blending:on,depthWrite:!1}));return j.rotation.x=-Math.PI/2,j.position.set(.78,.03,0),x.add(j),T(D-.12,D+.12,N-.12,N+.12,B,B+3.4,B+3.4),s.lanterns.push({mesh:L,cone:q,pool:j,color:new Se(M),phase:t()*Xt,base:.95+t()*.1}),x}function xt(U,D,B,N,M=1.8,x=16766106,L=1){const q=new dt;q.position.set(D,B,N),U.add(q),w(.04,.05,M,6,C,0,M/2,0,q);const j=new ge(new St(.22,10,10),new mt({color:x}));j.position.set(0,M-.15,0),j.scale.y=1.25,q.add(j);const ae=new ge(new Yt(.08,.12,.08,8),o(2759186));ae.position.set(0,M+.12,0),q.add(ae);const Q=new ge(new St(.55,10,10),new mt({color:x,transparent:!0,opacity:.08*L,blending:on,depthWrite:!1}));return Q.position.copy(j.position),q.add(Q),s.lanterns.push({mesh:j,cone:Q,pool:null,color:new Se(x),phase:t()*Xt,base:.9+t()*.15}),q}function Ne(U,D,B,N,M=16763002){const x=new dt;x.position.set(D,B,N),U.add(x);const L=new ge(new Yt(.01,.01,.5,4),o(3355443));L.position.y=-.25,x.add(L);const q=new ge(new Yt(.16,.2,.28,8),new mt({color:M}));q.position.y=-.62,x.add(q);const j=new ge(new St(.5,10,10),new mt({color:M,transparent:!0,opacity:.08,blending:on,depthWrite:!1}));return j.position.y=-.62,x.add(j),s.lanterns.push({mesh:q,cone:j,pool:null,color:new Se(M),phase:t()*Xt,base:.9+t()*.2}),x}function Ze(U,D,B,N,M=1){const x=new dt;x.position.set(D,B,N),x.scale.setScalar(M),U.add(x);const L=new ge(new Yt(.28,.2,.42,10),o(10508862));return L.position.y=.21,L.castShadow=!0,L.receiveShadow=!0,x.add(L),u(.62,.06,.62,o(9062964),0,.43,0,x).castShadow=!1,yt(x,0,.42,0,.8),x}function yt(U,D,B,N,M=1){const x=new dt;x.position.set(D,B,N),U.add(x);const L=[5208650,6983254,4090440,6260056];for(let q=0;q<5;q++){const j=new ge(new St((.28+t()*.2)*M,7,6),o(i(L)));j.position.set((t()-.5)*.45*M,(.22+t()*.28)*M,(t()-.5)*.45*M),j.castShadow=!0,j.receiveShadow=!0,x.add(j)}if(t()>.5)for(let q=0;q<3;q++){const j=new ge(new St(.05*M,5,5),l(i([16757704,16765578,16773320,14199039])));j.position.set((t()-.5)*.5*M,(.45+t()*.2)*M,(t()-.5)*.5*M),x.add(j)}return x}function bt(U,D,B,N,M=1){const x=new dt;x.position.set(D,B,N),U.add(x),o(4876861);for(let L=0;L<5;L++){const q=L/5*Xt+t()*.5,j=(.8+t()*.8)*M,ae=new ge(new Pt(.22*M,j),new $t({color:i([5601862,7246424,4483650]),side:zt}));ae.position.set(Math.cos(q)*.08*M,j/2,Math.sin(q)*.08*M),ae.rotation.y=q,ae.rotation.x=-.35-t()*.4,ae.rotation.z=(t()-.5)*.3,x.add(ae)}return x}function A(U,D,B,N,M=1){const x=new dt;x.position.set(D,B,N),U.add(x);const L=(1.8+t()*.8)*M;w(.12*M,.18*M,L,7,o(6177586),0,L/2,0,x);const q=[6261332,5208650,7313504,4155973];for(let j=0;j<7;j++){const ae=new ge(new St((.55+t()*.45)*M,7,6),o(i(q))),Q=t()*Xt,Ve=t()*.5*M;ae.position.set(Math.cos(Q)*Ve,L+(.2+t()*.7)*M,Math.sin(Q)*Ve),ae.castShadow=!0,ae.receiveShadow=!0,x.add(ae)}return T(D-.35*M,D+.35*M,N-.35*M,N+.35*M,B,B+L,B+L),x}Te.forEach(nt),Ue(),pe(),oe(),tt(),_t(),v(),X(),ce(),Je(),He(),st(),xe();function v(){u(5.5,.35,5.5,H("roof",1,1),54-5.2,10.5,-10,p).receiveShadow=!0,T(54-7.9,54-2.5,-10-2.75,-10+2.75,10.5-.1,10.5+.2,10.5+.2),gt(54-6.2,0,-10+5.2,2.4,10.5,7.2,16,0);for(const[M,x,L,q]of[[54-7.9,-10,.05,5.3],[54-5.2,-10-2.65,5.4,.05],[54-5.2,-10+2.65,2,.05]])u(L,.05,q,C,M,10.5+1,x,f).castShadow=!1;for(const[M,x]of[[54-7.9,-10-2.4],[54-7.9,-10],[54-7.9,-10+2.4],[51,-10-2.4]])w(.04,.04,1,6,C,M,10.5+.7,x,f);gt(54-2.8,10.5,-10-4.8,2.2,28-10.5,8.5,22,Math.PI),R(f,54-2.2,28.35,-10-2.2,Math.PI*.75),Ze(f,54+2.5,28.35,-10+2.5,1),xt(f,51,28.35,-10+2.5,1.8,16766112,1.4);const N=De("SUNSET PERCH","#ffcc8a",2.2,.6);N.group.position.set(54-4.8,10.5+2.3,-10),N.group.rotation.y=Math.PI/2,f.add(N.group),s.neonSigns.push(N),s.anchors.sunsetPerch=new O(52,28.35,-10)}function X(){Ye(f,7.5,0,28,.2),it(f,5.2,0,29.5,1),it(f,5.8,.7,29.3,.7),Ge(f,9.5,0,27.5),Ge(f,13.5,0,42),s.steam.push(me(-16.5,3.2,6.4,.7)),s.steam.push(me(7.2,3.2,45.5,.5)),he(f,-16.2,4.2,2,-16.2,3.9,16,7,16766624),he(f,2,4.6,36,18,4.2,36,8,16763024),se(-15.4,2.2,11.5,Math.PI/2),se(18.2,2,29,-Math.PI/2),Ge(f,-15,0,20),it(f,-14.5,0,22,.9),s.anchors.alleyCat=new O(5.8,1.25,29.3)}function se(U,D,B,N,M){const x=lm(),L=new ge(new Pt(1.8,2.2),new $t({map:x}));L.position.set(U,D,B),L.rotation.y=N,f.add(L)}function ce(){[[-18,4.5,16766112],[-2,4.5,16766112],[14,4.5,16766112],[-2,20.5,16766112],[14,20.5,16766112],[-30,4.5,16764832],[42,4.5,16766632],[42,20.5,16766632],[-42,20,16768432],[-42,-10,16768432],[56,-36,16766112],[-8,-40,16767146],[18,-40,16767146],[-30,-40,16767146]].forEach(([N,M,x])=>Le(f,N,0,M,x)),R(f,-8,0,20,0),R(f,-30,0,-4,Math.PI/2),R(f,18,0,-40,0),R(f,56,0,-20,Math.PI/2),R(f,-56,0,14,Math.PI/2),it(f,-32,0,20,1),it(f,-31.2,0,20.9,.75),it(f,36,0,24,1),Ge(f,37.2,0,23.5),Ye(f,-52,0,-16,Math.PI/2),Ge(f,-52,0,-12.5),it(f,60,0,-32,1),it(f,60.8,0,-31.2,.8),A(f,-34,0,-10,1.1),A(f,-44,0,-2,.9),A(f,-40,0,-16,1),yt(f,-36,0,2,1.2),yt(f,-46,0,-10,1),bt(f,-32,0,-2,1.3),bt(f,-48,0,4,1.1);for(let N=0;N<18;N++){const M=t()*Xt,x=4+t()*7,L=-38+Math.cos(M)*x,q=-6+Math.sin(M)*x;t()>.5?yt(f,L,0,q,.6+t()*.8):bt(f,L,0,q,.7+t()*.7)}A(f,-34,0,24,.9),A(f,-52,0,40,1),yt(f,-50,0,24,1.1),ee(20,0,17,-Math.PI/2),ee(-54,0,12,Math.PI/2),he(f,-20,5.2,3.5,20,4.8,3.5,14,16767130),he(f,-20,5,20.5,20,5.3,20.5,14,16769184),he(f,-46,4.6,24,-34,4.4,24,6,16763024),Oe(-22.4,5.2,-8,Math.PI/2,"OPEN","#ffb86a"),Oe(14.4,5,9.8,-Math.PI/2,"24H","#7feee4"),Oe(-5,5.8,42.2,0,"夜","#ff86aa"),Oe(55.2,5.5,-20,-Math.PI/2,"HOTEL","#ffd090");const D=De("ネオン","#ff7fa8",1,2.8);D.group.position.set(60.2,10,-10),D.group.rotation.y=-Math.PI/2,f.add(D.group),s.neonSigns.push(D);const B=De("夜市","#79efe3",1,2.2);B.group.position.set(-60.2,8,28),B.group.rotation.y=Math.PI/2,f.add(B.group),s.neonSigns.push(B),ve(2,22,-50),ve(52,20,-48),ve(-44,24,-26),Fe(new O(-28,8.5,3.5),new O(-16,7.8,3.5)),Fe(new O(14,9.5,3.5),new O(22,8.8,3.5)),Fe(new O(3,10.5,-18),new O(13,10,-18)),Fe(new O(-6,8,22),new O(8,7.4,22)),ke(20.3,0,4.2,9);for(let N=0;N<20;N++){const M=(t()-.5)*100,x=(t()-.5)*100;if(Math.abs(x-12)<12||Math.abs(M+8)<14||Math.abs(x-36)<10||Math.abs(M-28)<12){const L=1.2+t()*2.6,q=.8+t()*1.8,j=new ge(new Yi(1,18),new di({color:8368318,roughness:.08,metalness:.22,transparent:!0,opacity:.28}));j.rotation.x=-Math.PI/2,j.rotation.z=t()*Xt,j.scale.set(L,q,1),j.position.set(M,.026,x),d.add(j)}}}function ee(U,D,B,N){const M=new dt;M.position.set(U,D,B),M.rotation.y=N,f.add(M);const x=o(3107442);u(1,1.9,.75,x,0,.95,0,M);const L=new ge(new Pt(.7,1.1),new mt({color:14219007,transparent:!0,opacity:.7}));L.position.set(0,1.1,.38),M.add(L);const q=new ge(new Pt(1.2,1.6),new mt({color:8385256,transparent:!0,opacity:.08,blending:on,depthWrite:!1}));q.position.set(0,1.1,.39),M.add(q),u(.2,.25,.04,o(2241080),.25,.55,.39,M).castShadow=!1,T(U-.55,U+.55,B-.45,B+.45,D,D+1.9,D+1.9),s.lanterns.push({mesh:q,cone:null,pool:null,color:new Se(8385256),phase:t()*Xt,base:.6,isNeon:!0})}function Oe(U,D,B,N,M,x){const L=De(M,x,1.4,.5);L.group.position.set(U,D,B),L.group.rotation.y=N,f.add(L.group),s.neonSigns.push(L)}function ve(U,D,B){w(.04,.06,4.5,6,C,U,D+2.25,B,f),w(.03,.03,1.2,6,C,U+.4,D+3.2,B,f).rotation.z=.35,w(.03,.03,1.2,6,C,U-.4,D+3.2,B,f).rotation.z=-.35;const N=new ge(new St(.08,8,8),new mt({color:16738906}));N.position.set(U,D+4.6,B),f.add(N),s.lanterns.push({mesh:N,cone:null,pool:null,color:new Se(16738906),phase:t()*Xt,base:.8,blink:!0})}function Fe(U,D){const B=U.clone().lerp(D,.5);B.y-=.8;const M=new Vh(U,B,D).getPoints(18),x=new kt().setFromPoints(M),L=new fs(x,new Vi({color:5595238,transparent:!0,opacity:.65}));f.add(L)}function ke(U,D,B,N){const M=new dt;M.position.set(U,D,B),f.add(M);for(let x=0;x<3;x++){const L=2.5+x*2.8;if(L>N)break;u(1.4,.08,2.4,y,0,L,0,M),u(.05,.9,2.4,C,-.68,L+.45,0,M).castShadow=!1,u(.05,.9,2.4,C,.68,L+.45,0,M).castShadow=!1,u(1.4,.9,.05,C,0,L+.45,1.18,M).castShadow=!1;for(let q=0;q<5;q++)u(.5,.04,.04,C,.4,L-.5-q*.45,-1.05,M).castShadow=!1}}function he(U,D,B,N,M,x,L,q,j){const ae=[];for(let Q=0;Q<=20;Q++){const Ve=Q/20,lt=Math.sin(Ve*Math.PI)*.45;ae.push(new O(D+(M-D)*Ve,B+(x-B)*Ve-lt,N+(L-N)*Ve))}U.add(new fs(new kt().setFromPoints(ae),new Vi({color:6710886,transparent:!0,opacity:.55})));for(let Q=0;Q<q;Q++){const Ve=(Q+.5)/q,lt=Math.sin(Ve*Math.PI)*.45,Be=D+(M-D)*Ve,$e=B+(x-B)*Ve-lt,ct=N+(L-N)*Ve,et=new ge(new St(.07,7,7),new mt({color:j}));et.position.set(Be,$e-.08,ct),U.add(et);const ft=new ge(new St(.28,8,8),new mt({color:j,transparent:!0,opacity:.07,blending:on,depthWrite:!1}));ft.position.copy(et.position),U.add(ft),s.lanterns.push({mesh:et,cone:ft,pool:null,color:new Se(j),phase:t()*Xt,base:.85+t()*.2})}}function ye(U,D,B,N=2761762){const M=new dt;M.position.set(U,D,B),M.userData={baseY:D,phase:t()*Xt,speed:.4+t()*.4,roam:t()>.4,home:new O(U,D,B),dir:t()*Xt,state:"idle",timer:t()*3,color:N};const x=o(N),L=new ge(new St(.22,10,8),x);L.scale.set(1,.85,1.45),L.position.y=.22,L.castShadow=!0,M.add(L);const q=new ge(new St(.16,10,8),x);q.position.set(0,.38,.28),q.castShadow=!0,M.add(q);for(const ae of[-1,1]){const Q=new ge(new es(.06,.14,4),x);Q.position.set(ae*.09,.54,.26),Q.rotation.z=ae*-.2,Q.rotation.x=.1,M.add(Q)}for(const ae of[-1,1]){const Q=new ge(new St(.022,6,6),l(10940576));Q.position.set(ae*.055,.4,.42),M.add(Q)}const j=new ge(new Yt(.025,.018,.42,6),x);j.position.set(0,.34,-.34),j.rotation.x=-.9,M.add(j),M.userData.tail=j,M.userData.head=q;for(const[ae,Q]of[[-.08,.16],[.08,.16],[-.08,-.14],[.08,-.14]]){const Ve=new ge(new Yt(.03,.025,.18,5),x);Ve.position.set(ae,.09,Q),M.add(Ve)}return f.add(M),s.cats.push(M),M}function Je(){ye(-6,0,8,2958626),ye(24,0,14,14196832),ye(-38,0,-2,1973276),ye(-40,0,30,8018500),ye(52,0,-18,3354672),ye(2,0,48,13145200);const U=ye(s.anchors.roofCat.x,s.anchors.roofCat.y,s.anchors.roofCat.z,2762278);U.userData.roam=!1,U.userData.state="sit"}function He(){for(let U=0;U<9;U++){const D=be();D.position.set((t()-.5)*100,12+t()*18,(t()-.5)*100),D.userData.phase=t()*Xt,D.userData.speed=2.8+t()*2.2,D.userData.radius=18+t()*30,D.userData.cx=D.position.x,D.userData.cz=D.position.z,D.userData.dir=t()>.5?1:-1,n.add(D),s.birds.push(D)}}function be(){const U=new dt,D=l(1712164),B=new ge(new St(.12,6,5),D);B.scale.set(1,.8,1.8),U.add(B);const N=new Pt(.7,.22),M=new mt({color:1712164,side:zt}),x=new ge(N,M);x.position.x=-.35,x.rotation.z=.1,U.add(x);const L=new ge(N,M);return L.position.x=.35,L.rotation.z=-.1,U.add(L),U.userData.lw=x,U.userData.rw=L,U}function st(){const D=new kt,B=new Float32Array(1400*6),N=new Float32Array(1400);for(let L=0;L<1400;L++)z(B,L,!0),N[L]=10+t()*8;D.setAttribute("position",new Mn(B,3));const M=new Vi({color:11192536,transparent:!0,opacity:.32}),x=new Fh(D,M);x.frustumCulled=!1,x.visible=!1,m.add(x),s.rain={lines:x,geo:D,pos:B,vel:N,count:1400,mat:M}}function z(U,D,B=!1){const N=D*6,M=(t()-.5)*120,x=(t()-.5)*120,L=B?t()*30:24+t()*8,q=.45+t()*.45;U[N]=M,U[N+1]=L,U[N+2]=x,U[N+3]=M-.08,U[N+4]=L-q,U[N+5]=x-.02}function me(U,D,B,N=.6){const x=new kt,L=new Float32Array(72),q=new Float32Array(24);for(let Q=0;Q<24;Q++)q[Q]=t(),L[Q*3]=U,L[Q*3+1]=D,L[Q*3+2]=B;x.setAttribute("position",new Mn(L,3));const j=new Xl({color:15260872,size:.55,transparent:!0,opacity:.18,depthWrite:!1,blending:bi}),ae=new Oh(x,j);return ae.frustumCulled=!1,m.add(ae),{x:U,y:D,z:B,rate:N,count:24,geo:x,pos:L,life:q,pts:ae,mat:j}}function xe(){[{x:-8,y:1.2,z:-28,color:16765072},{x:-38,y:.8,z:-6,color:12120256},{x:28,y:6,z:-30,color:16763096},{x:-42,y:.9,z:32,color:10479856},{x:54,y:11.2,z:-10,color:16766624},{x:10,y:6.1,z:-30,color:16767160}].forEach((D,B)=>{const N=new dt;N.position.set(D.x,D.y,D.z),m.add(N);const M=new ge(new St(.09,10,10),new mt({color:D.color}));N.add(M);const x=new ge(new St(.45,10,10),new mt({color:D.color,transparent:!0,opacity:.12,blending:on,depthWrite:!1}));N.add(x);const L=[];for(let q=0;q<5;q++){const j=new ge(new St(.025,6,6),new mt({color:16774365}));N.add(j),L.push({mesh:j,a:t()*Xt,r:.25+t()*.18,spd:.4+t()*.5,y:(t()-.5)*.25})}s.pickups.push({g:N,core:M,halo:x,specks:L,baseY:D.y,phase:t()*Xt,color:D.color})})}s.update=function(D,B,N){s.time=B;for(const M of s.neonSigns){const x=.88+Math.sin(B*2.2+M.phase)*.08+(Math.sin(B*17.3+M.phase*3.1)>.97?-.35:0);M.mat.opacity=jt.clamp(M.baseOpacity*x,.25,1),M.mesh&&(M.mesh.visible=!0)}for(const M of s.lanterns)if(M.blink){const x=Math.sin(B*1.8+M.phase)>-.2;M.mesh.material.opacity=x?1:.15,M.mesh.scale.setScalar(x?1:.6)}else{const x=M.base+Math.sin(B*1.6+M.phase)*.08+Math.sin(B*9.7+M.phase)*.015;M.mesh.scale.setScalar(x),M.cone&&M.cone.material.opacity!==void 0&&M.isNeon}for(const M of s.cats){const x=M.userData;if(x.timer-=D,x.tail.rotation.x=-.9+Math.sin(B*2.4+x.phase)*.35,x.tail.rotation.z=Math.sin(B*1.7+x.phase)*.25,x.state==="sit"){M.position.y=x.baseY,x.head.rotation.y=Math.sin(B*.6+x.phase)*.4,x.head.rotation.x=Math.sin(B*.3+x.phase)*.08;continue}if(x.timer<=0&&(x.state==="idle"?(x.state=x.roam?"walk":"idle",x.timer=1.5+t()*3.5,x.dir=t()*Xt):(x.state="idle",x.timer=2+t()*4)),x.state==="walk"){const L=x.speed*D;M.position.x+=Math.cos(x.dir)*L,M.position.z+=Math.sin(x.dir)*L,M.position.distanceTo(x.home)>3.5&&(x.dir=Math.atan2(x.home.z-M.position.z,x.home.x-M.position.x)+(t()-.5)*.8),M.rotation.y=-x.dir+Math.PI/2,M.position.y=x.baseY+Math.abs(Math.sin(B*8+x.phase))*.03,M.children[0].position.y=.22+Math.sin(B*8+x.phase)*.01}else M.position.y=x.baseY,x.head.rotation.y=Math.sin(B*.5+x.phase)*.35}for(const M of s.birds){const x=M.userData,L=B*.12*x.speed*x.dir+x.phase;M.position.x=x.cx+Math.cos(L)*x.radius,M.position.z=x.cz+Math.sin(L)*x.radius*.6,M.position.y=14+Math.sin(B*.4+x.phase)*2.5,M.rotation.y=-L+(x.dir>0?Math.PI/2:-Math.PI/2);const q=Math.sin(B*8*x.speed*.25+x.phase);x.lw.rotation.z=.35+q*.5,x.rw.rotation.z=-.35-q*.5}for(const M of s.steam){const x=M.pos;for(let L=0;L<M.count;L++)M.life[L]+=D*M.rate*(.6+t()*.2),M.life[L]>=1?(M.life[L]=t()*.1,x[L*3]=M.x+(t()-.5)*.25,x[L*3+1]=M.y+t()*.1,x[L*3+2]=M.z+(t()-.5)*.25):(x[L*3]+=(t()-.5)*D*.25,x[L*3+1]+=D*(.35+t()*.15),x[L*3+2]+=(t()-.5)*D*.25);M.geo.attributes.position.needsUpdate=!0,M.mat.opacity=.12+Math.sin(B*.8+M.x)*.03}if(s.rain&&(s.rain.lines.visible=!!N.rain,N.rain)){const M=s.rain.pos,x=s.rain.vel,L=.8,q=N.playerPos?N.playerPos.x:0,j=N.playerPos?N.playerPos.z:0;for(let ae=0;ae<s.rain.count;ae++){const Q=ae*6;if(M[Q]-=L*D*.35,M[Q+1]-=x[ae]*D,M[Q+2]-=L*D*.12,M[Q+3]-=L*D*.35,M[Q+4]-=x[ae]*D,M[Q+5]-=L*D*.12,M[Q+1]<0){const Ve=q+(t()-.5)*80,lt=j+(t()-.5)*80,Be=18+t()*12,$e=.45+t()*.45;M[Q]=Ve,M[Q+1]=Be,M[Q+2]=lt,M[Q+3]=Ve-.08,M[Q+4]=Be-$e,M[Q+5]=lt-.02}}s.rain.geo.attributes.position.needsUpdate=!0,s.rain.mat.opacity=.28}for(const M of s.pickups){M.g.position.y=M.baseY+Math.sin(B*1.2+M.phase)*.12,M.core.scale.setScalar(.85+Math.sin(B*2+M.phase)*.15),M.halo.material.opacity=.1+Math.sin(B*1.8+M.phase)*.04;for(const x of M.specks){const L=B*x.spd+x.a;x.mesh.position.set(Math.cos(L)*x.r,x.y+Math.sin(B*1.5+x.a)*.08,Math.sin(L)*x.r)}}},s.getZoneAt=function(D,B){for(const N of s.zones){const M=D-N.cx,x=B-N.cz;if(M*M+x*x<=N.r*N.r)return N}return{id:"streets",name:"The Quiet Streets",subtitle:"Neon reflections and distant rain",cx:D,cz:B,r:999}};function Ue(){ue(-8,-28,8,18,"plaza",1.2,2.2);const x=y;for(const Q of[-8/2,8/2])u(.25,7.5,.25,x,-8+Q,7.5/2,-28-18/2+.5,p).castShadow=!0,u(.25,7.5,.25,x,-8+Q,7.5/2,-28+18/2-.5,p).castShadow=!0,u(.25,7.5,.25,x,-8+Q,7.5/2,-28,p).castShadow=!0;for(const Q of[-18/2+.5,0,18/2-.5])u(8+.4,.2,.2,x,-8,7.5,-28+Q,p).castShadow=!0;const L=new di({color:9423064,roughness:.1,metalness:.05,transparent:!0,opacity:.28,side:zt}),q=new ge(new Pt(8+.4,18+.4),L);q.rotation.x=-Math.PI/2,q.position.set(-8,7.5+.05,-28),p.add(q);for(let Q=0;Q<5;Q++)Ne(f,-8,7.5-.4,-28-18/2+2.2+Q*3.2,i([16765072,16763016,16769192]));Ze(f,-8-2.6,0,-33,1.2),Ze(f,-8+2.6,0,-33,1),Ze(f,-8-2.6,0,-23,1),Ze(f,-8+2.6,0,-23,1.2),R(f,-8-2.8,0,-28,Math.PI/2),R(f,-8+2.8,0,-28,-Math.PI/2);const j=new ge(new Yt(1.2,1.4,.42,16),c(6056560,{roughness:.5,metalness:.15}));j.position.set(-8,.21,-28+1.5),j.receiveShadow=!0,j.castShadow=!0,f.add(j);const ae=new ge(new Yt(1.05,1.05,.1,16),G);ae.position.set(-8,.4,-28+1.5),f.add(ae),T(-8-1.3,-8+1.3,-28+.2,-28+2.8,0,.42,.42)}function pe(){const B=new Pt(10,22),N=new ge(B,new di({color:1722968,roughness:.12,metalness:.2,transparent:!0,opacity:.86}));N.rotation.x=-Math.PI/2,N.position.set(-42,-.25,32),d.add(N);const M=o(3820114);u(10.6,.8,.4,M,-42,-.1,32-11.2,p),u(10.6,.8,.4,M,-42,-.1,32+11.2,p),u(.4,.8,22.6,M,-42-5.2,-.1,32,p),u(.4,.8,22.6,M,-42+5.2,-.1,32,p),ue(-42+7.2,32,3.5,20,"woodfloor",1,3),ue(-42-7.2,32,3.5,20,"woodfloor",1,3);for(const L of[-1,1]){const q=-42+L*5.6;for(let j=0;j<5;j++){const ae=24+j*4;w(.04,.04,1,6,C,q,.5,ae,f)}u(.05,.05,18,C,q,.95,32,f).castShadow=!1,u(.05,.05,18,C,q,.55,32,f).castShadow=!1}ue(-42,30,11,3.2,"woodfloor",2,1),u(11.2,.2,3.4,K,-42,.12,30,p).receiveShadow=!0;for(const L of[-1,1]){u(11.2,.05,.05,C,-42,1,30+L*1.5,f).castShadow=!1;for(let q=0;q<4;q++)w(.04,.04,1,6,C,-42-4.5+q*3,.5,30+L*1.5,f)}for(let L=0;L<5;L++){const q=-42+(t()-.5)*6,j=32+(t()-.5)*14,ae=new ge(new Yi(.28+t()*.15,7),o(5208658));ae.rotation.x=-Math.PI/2,ae.position.set(q,-.18,j),d.add(ae)}const x=new ge(new Pt(2.4,6),new mt({color:16747098,transparent:!0,opacity:.08,blending:on,depthWrite:!1}));x.rotation.x=-Math.PI/2,x.position.set(-42-1.5,-.2,36),d.add(x),R(f,-42+8.5,0,34,-Math.PI/2),Le(f,-42+8.5,0,27,16766624),Ze(f,-42-8.4,0,38,1.1)}function oe(){const B=[["#b85a3e","#f2dfc0"],["#4f7a6a","#efe0c6"],["#8a5a7a","#f0e0c8"],["#b88746","#f6ead4"]];[{x:24,z:7,ry:.1},{x:32,z:8,ry:-.1},{x:24,z:15,ry:-.05},{x:33,z:15,ry:.15}].forEach((x,L)=>{const q=new dt;q.position.set(x.x,0,x.z),q.rotation.y=x.ry,f.add(q),u(2.4,.1,1.2,V,0,.85,0,q);for(const Ve of[-1,1])for(const lt of[-.45,.45])u(.08,.85,.08,K,Ve,.425,lt,q);for(const Ve of[-1.1,1.1])w(.04,.04,2.4,6,K,Ve,1.2,-.5,q);for(const Ve of[-1.1,1.1])w(.04,.04,2.2,6,K,Ve,1.1,.5,q);const[j,ae]=B[L%B.length],Q=new ge(new Tn(2.6,.08,1.5),new $t({map:xl(j,ae),side:zt}));Q.position.set(0,2.35,0),Q.rotation.x=-.12,Q.castShadow=!0,q.add(Q);for(let Ve=0;Ve<5;Ve++){const lt=new ge(new St(.12+t()*.08,7,6),o(i([16751210,16764006,10934378,16743034,15911050,14191194])));lt.position.set(-.8+Ve*.4,.98+t()*.05,(t()-.5)*.5),q.add(lt)}Ne(q,0,2.2,0,16773312),it(f,x.x+(L%2===0?1.8:-1.8),0,x.z+.4,.85)}),he(f,19,4.4,4,37,4.1,4,12,16765066),he(f,19,4.2,18,37,4.5,18,12,16765066),he(f,20,4.5,4,20,4.1,18,9,16770728);const M=De("EMBER MARKET","#ffb46a",2.8,.7);M.group.position.set(28,4.8,10-8.8),f.add(M.group),s.neonSigns.push(M),Le(f,18,0,2,16766624),Le(f,38,0,19,16766624)}function De(U,D,B,N){const M=si(512,128),x=M.getContext("2d");x.clearRect(0,0,512,128),x.font='bold 64px "Trebuchet MS","Lato",sans-serif',x.textAlign="center",x.textBaseline="middle",x.shadowColor=D,x.shadowBlur=36,x.fillStyle=D,x.fillText(U,256,58),x.shadowBlur=10,x.fillStyle="#fff8ec",x.fillText(U,256,58);const L=ri(M,{mipmaps:!1}),q=new mt({map:L,transparent:!0,toneMapped:!1,depthWrite:!1,side:zt}),j=new ge(new Pt(B,N),q),ae=new ge(new Pt(B*1.2,N*1.6),new mt({color:new Se(D),transparent:!0,opacity:.1,blending:on,depthWrite:!1}));ae.position.z=-.02;const Q=new dt;return Q.add(ae),Q.add(j),{group:Q,mesh:j,mat:q,color:new Se(D),baseOpacity:1,phase:t()*Xt}}function tt(){const x=u(14,.4,14,H("roof",2,2),28,5.2,-30,p);x.receiveShadow=!0,T(28-14/2,28+14/2,-30-14/2,-30+14/2,5.2-.2,5.2+.2,5.2+.2),gt(28,0,-20.6,4,5.2,2.6,10,0),gt(19.8,0,-30,2.4,5.2,4,10,Math.PI/2),ue(28,-30,14-1.2,14-1.2,"moss",2,2);const L=new ge(new Pt(14-1.2,14-1.2),H("moss",2,2));L.rotation.x=-Math.PI/2,L.position.set(28,5.2+.22,-30),L.receiveShadow=!0,d.add(L);const q=C,j=5.2+.2;for(const ae of[-14/2+.4,0,14/2-.4])for(const Q of[-14/2+.4,14/2-.4])w(.04,.04,1,6,q,28+ae,j+.5,-30+Q,f);u(14-.4,.05,.05,q,28,j+1,-30-14/2+.4,f).castShadow=!1,u(.05,.05,14-.4,q,28-14/2+.4,j+1,-30,f).castShadow=!1,u(.05,.05,14-.4,q,28+14/2-.4,j+1,-30,f).castShadow=!1,u(4,.05,.05,q,28-4.2,j+1,-30+14/2-.4,f).castShadow=!1,u(4,.05,.05,q,28+4.2,j+1,-30+14/2-.4,f).castShadow=!1,A(f,28-3.5,5.2+.2,-30-3.5,.9),A(f,32,5.2+.2,-30-2.5,.75),yt(f,28+2.5,5.2+.2,-30+3.5,1.2),yt(f,28-4.5,5.2+.2,-28,1),Ze(f,28-1.5,5.2+.2,-30+4.8,1.1),Ze(f,28+1.5,5.2+.2,-30+4.8,1.1),bt(f,28+4.8,5.2+.2,-30+4.2,1.2),bt(f,28-5.2,5.2+.2,-30-1.5,1),R(f,28,5.2+.2,-30+4.8,0);for(const ae of[-2.2,2.2])for(const Q of[-1.6,1.6])w(.07,.07,2.8,6,K,28+ae,5.2+.2+1.4,-30+Q,f);u(4.8,.12,.16,K,28,5.2+.2+2.8,-30-1.6,f).castShadow=!0,u(4.8,.12,.16,K,28,5.2+.2+2.8,-30+1.6,f).castShadow=!0,u(.16,.12,3.6,K,28-2.2,5.2+.2+2.8,-30,f).castShadow=!0,u(.16,.12,3.6,K,28+2.2,5.2+.2+2.8,-30,f).castShadow=!0,he(f,28-2.2,5.2+2.95,-30-1.6,28+2.2,5.2+2.75,-30+1.6,8,16767130),s.anchors.roofCat=new O(28+1.2,5.2+.2,-30+4.2)}function gt(U,D,B,N,M,x,L,q=0){const j=new dt;j.position.set(U,D,B),j.rotation.y=q,f.add(j);const ae=M/L,Q=x/L;for(let Ve=0;Ve<L;Ve++){const lt=ae*Ve+ae/2,Be=-Q*Ve-Q/2,$e=u(N,ae,Q+.02,o(5266018),0,lt,Be,j);$e.receiveShadow=!0,$e.castShadow=!0}u(.18,M*.6,x,o(3818572),-N/2-.09,M*.3,-x/2,j).castShadow=!0,u(.18,M*.6,x,o(3818572),N/2+.09,M*.3,-x/2,j).castShadow=!0,u(.08,1,x,C,-N/2-.12,M*.55+.5,-x/2,j).castShadow=!1,u(.08,1,x,C,N/2+.12,M*.55+.5,-x/2,j).castShadow=!1;for(let Ve=0;Ve<L;Ve++){const lt=ae*Ve,Be=-Q*Ve-Q/2,$e=Math.cos(q),ct=Math.sin(q),et=U+(0*$e-Be*ct),ft=B+(0*ct+Be*$e),S=N/2,k=(Q+.02)/2;Math.abs(ct)<.01?T(et-S,et+S,ft-k,ft+k,D+lt,D+lt+ae,D+lt+ae):T(et-k,et+k,ft-S,ft+S,D+lt,D+lt+ae,D+lt+ae)}return j}function _t(){u(10,.25,2.4,V,39.5,5.4,-30,p).receiveShadow=!0,T(34.5,44.5,-31.2,-28.8,5.4-.1,5.4+.15,5.4+.15);for(const N of[-1.1,1.1]){u(10,.05,.05,C,39.5,5.4+1,-30+N,f).castShadow=!1;for(let M=0;M<6;M++)w(.04,.04,1,6,C,35+M*1.8,5.4+.5,-30+N,f)}const D=new Vi({color:8947848,transparent:!0,opacity:.5});for(const N of[-1.2,1.2]){const M=[];for(let x=0;x<=20;x++){const L=x/20;M.push(new O(34.5+L*10,5.4+1-Math.sin(L*Math.PI)*.35,-30+N))}f.add(new fs(new kt().setFromPoints(M),D))}for(let N=0;N<4;N++)Ne(f,36+N*2.4,5.4+1,-30,i([16765072,16756936,16769696]));u(4,.35,5,H("roof",1,1),46.5,5.4,-30,p).receiveShadow=!0,T(44.5,48.5,-32.5,-27.5,5.4-.1,5.4+.2,5.4+.2),gt(46.5,0,-25.8,2.6,5.4,4,10,0),Ze(f,47.8,5.4+.2,-31.2,1),yt(f,45.2,5.4+.2,-31.2,.9),R(f,47.5,5.4+.2,-28.8,Math.PI*.5);const B=De("BREATHE","#ffb8cc",1.6,.5);B.group.position.set(48.3,5.4+2,-30),B.group.rotation.y=-Math.PI/2,f.add(B.group),s.neonSigns.push(B)}return s}function hm(n,e,t){const i={phase:Rt.cycle.startPhase,paused:!1,rain:!1,rainMix:0,timeScale:1},s=new St(220,24,16),r=new nn({side:sn,depthWrite:!1,uniforms:{top:{value:new Se(Rt.palette.skyTop)},mid:{value:new Se(Rt.palette.skyMid)},horizon:{value:new Se(Rt.palette.skyHorizon)},glow:{value:new Se(16754794)},glowDir:{value:new O(.6,.25,-.7)},night:{value:0},stars:{value:0}},vertexShader:`
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 top;
      uniform vec3 mid;
      uniform vec3 horizon;
      uniform vec3 glow;
      uniform vec3 glowDir;
      uniform float night;
      uniform float stars;
      varying vec3 vWorld;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
      void main() {
        vec3 dir = normalize(vWorld);
        float y = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 col = mix(horizon, mid, smoothstep(0.45, 0.68, y));
        col = mix(col, top, smoothstep(0.62, 1.0, y));
        float sunGlow = max(dot(dir, normalize(glowDir)), 0.0);
        col += glow * pow(sunGlow, 8.0) * (0.75 + (1.0 - night) * 0.35);
        col += glow * pow(sunGlow, 2.5) * 0.18;
        // stars
        if (stars > 0.01) {
          vec2 sp = dir.xz / max(0.15, dir.y + 0.35) * 120.0;
          float s = hash(floor(sp));
          float tw = 0.5 + 0.5 * sin(sp.x * 0.3 + sp.y * 0.7 + hash(floor(sp) + 1.0) * 6.2831);
          float star = smoothstep(0.985, 0.999, s) * tw * stars * smoothstep(0.15, 0.45, dir.y);
          col += vec3(0.85, 0.9, 1.0) * star;
        }
        // slight haze near horizon
        col = mix(col, horizon * vec3(0.8, 0.85, 0.95), (1.0 - smoothstep(0.42, 0.56, y)) * 0.35);
        gl_FragColor = vec4(col, 1.0);
      }
    `}),a=new ge(s,r);e.add(a);const o=new qh(10208751,5921360,1.42);e.add(o);const l=new qo(16761991,1.38);l.position.set(40,60,20),l.castShadow=!0,l.shadow.mapSize.set(2048,2048);const c=70;l.shadow.camera.left=-c,l.shadow.camera.right=c,l.shadow.camera.top=c,l.shadow.camera.bottom=-c,l.shadow.camera.near=1,l.shadow.camera.far=180,l.shadow.bias=-5e-4,l.shadow.normalBias=.02,e.add(l),e.add(l.target);const h=new qo(7981270,.62);h.position.set(-50,30,-30),e.add(h),e.fog=new ro(Rt.fog.color,.011),new Se;function d(u){const w=(u%1+1)%1,T=Math.max(0,Math.sin((w-.25)*Math.PI*2)),E=p(.62,.78,w)*(1-p(.78,.92,w)),I=p(.12,.24,w)*(1-p(.24,.36,w)),P=f(1-T*1.4);return{p:w,day:T,dusk:E,dawn:I,nightFactor:P}}function p(u,w,T){const E=f((T-u)/(w-u||1));return E*E*(3-2*E)}function f(u){return Math.max(0,Math.min(1,u))}function g(u,w){i.paused||(i.phase+=u*i.timeScale/(Rt.cycle.fullCycleMinutes*60),i.phase=(i.phase%1+1)%1);const T=i.rain?1:0;i.rainMix+=(T-i.rainMix)*Math.min(1,u*.35);const{p:E,day:I,dusk:P,dawn:F,nightFactor:H}=d(i.phase),b=(E-.25)*Math.PI*2,y=110;l.position.set(Math.cos(b)*y,Math.sin(b)*y,35),w&&(l.target.position.copy(w),l.target.updateMatrixWorld(),a.position.copy(w),a.position.y=0);const C=f(P+F*.8),V=f(H),K=new Se(3106744),G=new Se(2374246),te=new Se(463650),ne=new Se(8368856),le=new Se(8018552),J=new Se(1057592),ue=new Se(15911066),Te=new Se(15764058),_e=new Se(1320506),nt=new Se(16753768),re=new Se(4482696);r.uniforms.top.value.copy(K).lerp(G,C).lerp(te,V),r.uniforms.mid.value.copy(ne).lerp(le,C).lerp(J,V),r.uniforms.horizon.value.copy(ue).lerp(Te,C).lerp(_e,V),r.uniforms.glow.value.copy(nt).lerp(re,V),r.uniforms.glowDir.value.copy(l.position).normalize(),r.uniforms.night.value=V,r.uniforms.stars.value=p(.55,.95,V);const Re=1-i.rainMix*.22,Ie=i.rainMix*.25;r.uniforms.mid.value.lerp(new Se(5267568),Ie),r.uniforms.horizon.value.lerp(new Se(8026746),Ie*.4).multiplyScalar(Re),l.intensity=(.15+I*1.35)*(1-i.rainMix*.45),l.color.copy(new Se(16773848)).lerp(new Se(16754794),C*.7).lerp(new Se(8952251),V*.5);const Z=jt.clamp((i.brightness??100)/100,.5,2);o.intensity=(.92+I*.72)*(1-i.rainMix*.22)*jt.lerp(.78,1.12,(Z-.5)/1.5),o.color.copy(new Se(12836351)).lerp(new Se(10991071),C).lerp(new Se(7903165),V),o.groundColor.copy(new Se(7829071)).lerp(new Se(3884626),V),h.intensity=(.38+V*.46+C*.24)*(1-i.rainMix*.22)*jt.lerp(.78,1.12,(Z-.5)/1.5),h.color.copy(new Se(8374488)).lerp(new Se(5935032),V);const ie=new Se(12111840).lerp(new Se(8022650),C).lerp(new Se(596520),V);return ie.lerp(new Se(5925494),i.rainMix*.55),e.fog.color.copy(ie),e.fog.density=.0058+V*.0034+(1-I)*.0018+i.rainMix*.0048,n.toneMappingExposure=1.05+I*.38-V*.18-i.rainMix*.1,{day:I,nightness:V,duskness:C,rainMix:i.rainMix}}function _(u){const w=jt.clamp(Number(u)||100,50,200);i.brightness=w}function m(u){const w=(u%1+1)%1,T=Math.floor(w*24),E=Math.floor((w*24-T)*60),I=(T+11)%12+1,P=T>=12?"pm":"am",F=`${I}:${String(E).padStart(2,"0")} ${P}`;let H="Night",b="☾";return w>=.2&&w<.3?(H="Dawn",b="☀"):w>=.3&&w<.45?(H="Morning",b="☀"):w>=.45&&w<.62?(H="Golden hour",b="☼"):w>=.62&&w<.78?(H="Dusk",b="◐"):w>=.78&&w<.86?(H="Blue hour",b="☾"):(H="Night",b="☾"),{label:`${H} · ${F}`,glyph:b,hour:T,p:w}}return{state:i,sky:a,hemi:o,sun:l,fill:h,update:g,labelForPhase:m,setBrightness:_}}function um(n){const e=new dt;e.name="player-cat",n.add(e);const t=new $t({color:15987951}),i=new $t({color:16777215}),s=new mt({color:9958056}),r=new $t({color:14196896}),a=new $t({color:13134410}),o=new mt({color:16766858}),l=new ge(new St(.28,12,10),t);l.scale.set(.85,.78,1.65),l.position.set(0,.34,0),l.castShadow=!0,l.receiveShadow=!0,e.add(l);const c=new ge(new St(.2,10,8),i);c.scale.set(.7,.55,1.3),c.position.set(0,.27,.05),e.add(c);const h=new ge(new St(.22,10,8),t);h.scale.set(.85,.85,1),h.position.set(0,.42,.28),h.castShadow=!0,e.add(h);const d=new dt;d.position.set(0,.68,.52),e.add(d);const p=new ge(new St(.24,12,10),t);p.scale.set(1,.92,.95),p.castShadow=!0,d.add(p);const f=new ge(new St(.13,10,8),i);f.scale.set(1,.75,1),f.position.set(0,-.06,.16),d.add(f);const g=new ge(new St(.035,6,6),r);g.position.set(0,-.02,.28),d.add(g);function _(re){const Re=new ge(new St(.038,8,8),s);Re.position.set(re*.095,.03,.2),Re.scale.z=.6,d.add(Re);const Ie=new ge(new St(.018,6,6),new mt({color:1454104}));return Ie.position.set(re*.1,.03,.225),Ie.scale.set(.55,1,.5),d.add(Ie),Re}const m=_(-1),u=_(1);function w(re){const Re=new ge(new es(.085,.18,4),t);Re.position.set(re*.13,.22,-.02),Re.rotation.z=re*-.18,Re.rotation.x=-.1,Re.castShadow=!0,d.add(Re);const Ie=new ge(new es(.045,.12,4),new $t({color:9071208}));Ie.position.set(re*.13,.2,.01),Ie.rotation.z=re*-.18,Ie.rotation.x=-.1,d.add(Ie)}w(-1),w(1);const T=new mt({color:14209224});for(const re of[-1,1])for(let Re=0;Re<2;Re++){const Ie=new ge(new Tn(.18,.005,.005),T);Ie.position.set(re*.2,-.04-Re*.035,.2),Ie.rotation.y=re*.35,Ie.rotation.z=(Re===0?.12:-.12)*re,d.add(Ie)}const E=new ge(new oo(.14,.035,8,18),a);E.position.set(0,.56,.38),E.rotation.x=Math.PI/2,E.rotation.y=-.25,e.add(E);const I=new ge(new Yt(.035,.035,.01,8),o);I.position.set(0,.48,.5),I.rotation.x=Math.PI/2,e.add(I);const P=new dt;P.position.set(0,.42,-.38),e.add(P);for(let re=0;re<5;re++){const Re=new ge(new St(.055-re*.005,8,7),re>2?i:t);Re.position.y=re*.11,Re.castShadow=!0,P.add(Re)}const F=new ge(new St(.05,8,7),i);F.position.y=5*.11,P.add(F);function H(re,Re,Ie=!1){const Z=new dt;Z.position.set(re,.3,Re),e.add(Z);const ie=new ge(new Yt(.055,.045,.24,8),t);ie.position.y=-.05,ie.castShadow=!0,Z.add(ie);const de=new ge(new St(.055,8,6),i);return de.scale.set(1,.6,1.3),de.position.set(0,-.2,.02),de.castShadow=!0,Z.add(de),{legGroup:Z,upper:ie,paw:de}}const b=H(-.14,.32,!0),y=H(.14,.32,!0),C=H(-.15,-.24,!1),V=H(.15,-.24,!1),K=new ge(new Yi(.42,16),new mt({color:0,transparent:!0,opacity:.22,depthWrite:!1}));K.rotation.x=-Math.PI/2,K.position.y=.01,e.add(K);const G={pos:new O(0,0,0),vel:new O(0,0,0),yaw:0,speed:0,grounded:!0,jumpCooldown:0,walkPhase:0,idleTime:0,bob:0,meowTime:0,meowCooldown:0,landSquash:0};function te(re,Re,Ie,Z=0){G.pos.set(re,Re,Ie),G.vel.set(0,0,0),G.yaw=Z,e.position.copy(G.pos),e.rotation.y=Z}function ne(re,Re,Ie,Z,ie){const de=Re.moveAxis(),ze=Math.abs(de.x)>.01||Math.abs(de.y)>.01,Ce=Re.running,Ke=Ce?Rt.player.runSpeed:Rt.player.walkSpeed;if(ze){const ot=new O(-Math.sin(Ie),0,-Math.cos(Ie)),R=new O(Math.cos(Ie),0,-Math.sin(Ie)),it=new O;it.addScaledVector(ot,de.y),it.addScaledVector(R,de.x),it.lengthSq()>1e-4&&it.normalize();const Ye=Math.atan2(it.x,it.z);G.yaw=fm(G.yaw,Ye,Rt.player.turnSpeed*re);const Ge=Ke;G.speed+=(Ge-G.speed)*Math.min(1,re*8),G.vel.x=Math.sin(G.yaw)*G.speed,G.vel.z=Math.cos(G.yaw)*G.speed,G.idleTime=0}else G.speed+=(0-G.speed)*Math.min(1,re*10),G.vel.x=Math.sin(G.yaw)*G.speed,G.vel.z=Math.cos(G.yaw)*G.speed,G.idleTime+=re;G.jumpCooldown>0&&(G.jumpCooldown-=re),Re.wasPressed("Space")&&G.grounded&&G.jumpCooldown<=0&&(G.vel.y=Rt.player.jumpVel,G.grounded=!1,G.jumpCooldown=.18,G.landSquash=.15),G.vel.y-=Rt.player.gravity*re,le(G,re,Z,ie),e.position.copy(G.pos),e.rotation.y=G.yaw,ue(re,ze,Ce),G.meowTime>0&&(G.meowTime-=re),G.meowCooldown>0&&(G.meowCooldown-=re)}function le(re,Re,Ie,Z){const ie=Rt.player.radius,de=Rt.player.height;re.pos.x+=re.vel.x*Re,J("x",re,Ie,ie,de),re.pos.z+=re.vel.z*Re,J("z",re,Ie,ie,de),re.pos.y+=re.vel.y*Re;let ze=0;typeof Z=="function"&&(ze=Z(re.pos.x,re.pos.z)||0);let Ce=ze;for(const ot of Ie){if(re.pos.x<ot.minX-ie||re.pos.x>ot.maxX+ie||re.pos.z<ot.minZ-ie||re.pos.z>ot.maxZ+ie)continue;const R=ot.topY??ot.maxY;re.pos.y>=R-.35&&re.pos.y<=R+3&&R>Ce&&(Ce=R),re.pos.y+de>ot.minY&&re.pos.y<ot.minY&&re.vel.y>0&&R>ze+.5}re.pos.y<=Ce?(!re.grounded&&re.vel.y<-2&&(re.landSquash=Math.min(.22,Math.abs(re.vel.y)*.015)),re.pos.y=Ce,re.vel.y=0,re.grounded=!0):re.pos.y-Ce<.08&&re.vel.y<=0?(re.pos.y=Ce,re.vel.y=0,re.grounded=!0):re.grounded=!1;const Ke=75;re.pos.x=jt.clamp(re.pos.x,-Ke,Ke),re.pos.z=jt.clamp(re.pos.z,-Ke,Ke)}function J(re,Re,Ie,Z,ie){for(const de of Ie){const ze=de.topY??de.maxY;if(Re.pos.y>=ze-.2||Re.pos.y+ie<=de.minY+.05||Re.pos.y>=de.maxY)continue;const Ce=re==="x"?de.minX:de.minZ,Ke=re==="x"?de.maxX:de.maxZ,ot=re==="x"?"z":"x",R=ot==="x"?de.minX:de.minZ,it=ot==="x"?de.maxX:de.maxZ,Ye=Re.pos[re],Ge=Re.pos[ot];if(Ge<R-Z||Ge>it+Z||Ye<Ce-Z||Ye>Ke+Z)continue;const Le=Ce-Z-Ye,xt=Ke+Z-Ye;Math.abs(Le)<Math.abs(xt)?Re.pos[re]+=Le:Re.pos[re]+=xt,re==="x"?Re.vel.x=0:Re.vel.z=0}}function ue(re,Re,Ie){const Z=performance.now()*.001,ie=Math.min(1,G.speed/Rt.player.runSpeed),de=Ie?10:7;G.landSquash+=(0-G.landSquash)*Math.min(1,re*8);const ze=1+G.landSquash,Ce=1-G.landSquash*.6;if(l.scale.set(.85*ze,.78*Ce,1.65*ze),K.scale.setScalar(1+G.landSquash*.5),Re&&G.grounded){G.walkPhase+=re*de*(.6+ie*.8);const Ke=Math.sin(G.walkPhase)*(.45+ie*.35),ot=Math.sin(G.walkPhase+Math.PI)*(.45+ie*.35);b.legGroup.rotation.x=Ke,V.legGroup.rotation.x=Ke,y.legGroup.rotation.x=ot,C.legGroup.rotation.x=ot,l.position.y=.34+Math.abs(Math.sin(G.walkPhase*2))*.025,d.position.y=.68+Math.abs(Math.sin(G.walkPhase*2))*.02,P.rotation.x=-.55+Math.sin(G.walkPhase)*.12,P.rotation.z=Math.sin(G.walkPhase*.5)*.2}else if(!G.grounded)b.legGroup.rotation.x=-.55,y.legGroup.rotation.x=-.55,C.legGroup.rotation.x=.45,V.legGroup.rotation.x=.45,P.rotation.x=-.2,P.rotation.z=Math.sin(Z*5)*.15,l.position.y=.34,d.position.y=.68;else{const Ke=Math.sin(Z*1.8)*.008;l.position.y=.34+Ke,d.position.y=.68+Math.sin(Z*1.8)*.006,b.legGroup.rotation.x*=Math.max(0,1-re*8),y.legGroup.rotation.x*=Math.max(0,1-re*8),C.legGroup.rotation.x*=Math.max(0,1-re*8),V.legGroup.rotation.x*=Math.max(0,1-re*8),P.rotation.x=-.65+Math.sin(Z*1.2)*.1,P.rotation.z=Math.sin(Z*.8)*.35,d.rotation.y=Math.sin(Z*.45)*.18+Math.sin(Z*.17)*.12,d.rotation.x=Math.sin(Z*.35)*.04;const ot=Math.sin(Z*2.2)>.985||Math.sin(Z*3.7+1)>.992?.12:1;m.scale.y=ot,u.scale.y=ot}G.meowTime>0&&(d.rotation.x=-.15+Math.sin(G.meowTime*18)*.05,d.position.y+=.02)}function Te(){return G.meowCooldown>0?!1:(G.meowTime=.5,G.meowCooldown=1.2,!0)}function _e(re=new O){return d.updateWorldMatrix(!0,!1),re.setFromMatrixPosition(d.matrixWorld)}function nt(re){e.visible=re}return{group:e,state:G,placeAt:te,update:ne,triggerMeow:Te,getHeadPosition:_e,setFirstPersonVisible:nt}}function fm(n,e,t){let i=(e-n+Math.PI)%(Math.PI*2)-Math.PI;return i<-Math.PI&&(i+=Math.PI*2),n+i*Math.min(1,t)}class dm{constructor(e){this.canvas=e,this.keys=new Set,this.pointerLocked=!1,this.dragging=!1,this.lookDelta=new Qe,this.zoomDelta=0,this.pointerPos=new Qe,this.justPressed=new Set,this.touchMove={x:0,y:0,active:!1,id:null,startX:0,startY:0},this.touchLook={active:!1,id:null,lastX:0,lastY:0},this.touchFreeLook={active:!1,id:null,lastX:0,lastY:0},this.cameraSensitivity=.0032;try{const t=Number(localStorage.getItem("neon-whispers-sensitivity"));t>0&&(this.cameraSensitivity=t)}catch{}this.cameraSensitivity=jt.clamp(this.cameraSensitivity,.001,.008),this.brightness=100;try{const t=Number(localStorage.getItem("neon-whispers-brightness"));t>=50&&t<=200&&(this.brightness=t)}catch{}this.touchJump=!1,this.touchRun=!1,this.touchMeow=!1,this.enabled=!1,window.addEventListener("keydown",t=>this.onKeyDown(t)),window.addEventListener("keyup",t=>this.onKeyUp(t)),window.addEventListener("blur",()=>{this.keys.clear(),this.dragging=!1,this.touchMove.active=!1,this.touchMove.x=this.touchMove.y=0,this.touchLook.active=!1,this.touchFreeLook.active=!1,document.getElementById("touch-free-look")?.classList.remove("is-down")}),e.addEventListener("pointerdown",t=>this.onPointerDown(t)),window.addEventListener("pointermove",t=>this.onPointerMove(t)),window.addEventListener("pointerup",t=>this.onPointerUp(t)),e.addEventListener("wheel",t=>{this.zoomDelta+=t.deltaY*.002,t.preventDefault()},{passive:!1}),document.addEventListener("pointerlockchange",()=>{this.pointerLocked=document.pointerLockElement===this.canvas,document.body.classList.toggle("pointer-locked",this.pointerLocked)}),window.addEventListener("contextmenu",t=>{t.target===this.canvas&&t.preventDefault()}),this._setupTouch()}onKeyDown(e){if(!this.enabled)return;const t=(e.target?.tagName||"").toLowerCase();if(t==="input"||t==="textarea"||e.target?.isContentEditable)return;const i=e.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(i)&&e.preventDefault(),this.keys.has(i)||this.justPressed.add(i),this.keys.add(i)}onKeyUp(e){this.keys.delete(e.code)}onPointerDown(e){this.enabled&&e.pointerType!=="touch"&&e.button===0&&(e.target.closest("button, a, .help-panel, .joy-zone, .touch-btn")||(this.dragging=!0,this.pointerPos.set(e.clientX,e.clientY),this.canvas.classList.add("dragging"),!this.pointerLocked&&window.matchMedia("(pointer: fine)").matches&&this.canvas.requestPointerLock?.()))}onPointerMove(e){if(e.pointerType==="touch")return;if(this.pointerLocked){this.lookDelta.x+=e.movementX||0,this.lookDelta.y+=e.movementY||0;return}if(!this.dragging)return;const t=e.clientX-this.pointerPos.x,i=e.clientY-this.pointerPos.y;this.pointerPos.set(e.clientX,e.clientY),this.lookDelta.x+=t,this.lookDelta.y+=i}onPointerUp(e){e.pointerType!=="touch"&&(this.dragging=!1,this.canvas.classList.remove("dragging"))}_setupTouch(){const e=document.getElementById("joy-zone"),t=document.getElementById("joy-knob"),i=document.getElementById("touch-jump"),s=document.getElementById("touch-run"),r=document.getElementById("touch-meow"),a=document.getElementById("camera-sensitivity"),o=document.getElementById("brightness"),l=document.getElementById("brightness-value");if(o&&(o.value=String(this.brightness),l&&(l.value=`${this.brightness}%`),o.addEventListener("input",()=>{this.brightness=jt.clamp(Number(o.value),50,200),l&&(l.value=`${this.brightness}%`);try{localStorage.setItem("neon-whispers-brightness",String(this.brightness))}catch{}})),a&&(a.value=String(this.cameraSensitivity),a.addEventListener("input",()=>{this.cameraSensitivity=Number(a.value);try{localStorage.setItem("neon-whispers-sensitivity",String(this.cameraSensitivity))}catch{}})),!e)return;const c=(_,m)=>{t.style.transform=`translate(${_}px, ${m}px)`},h=44;e.addEventListener("pointerdown",_=>{_.preventDefault(),this.touchMove.active=!0,this.touchMove.id=_.pointerId;const m=e.getBoundingClientRect();this.touchMove.startX=m.left+m.width/2,this.touchMove.startY=m.top+m.height/2,e.setPointerCapture(_.pointerId),this._updateJoy(_.clientX,_.clientY,h,c)}),e.addEventListener("pointermove",_=>{!this.touchMove.active||_.pointerId!==this.touchMove.id||this._updateJoy(_.clientX,_.clientY,h,c)});const d=_=>{_.pointerId===this.touchMove.id&&(this.touchMove.active=!1,this.touchMove.id=null,this.touchMove.x=0,this.touchMove.y=0,c(0,0))};e.addEventListener("pointerup",d),e.addEventListener("pointercancel",d),e.addEventListener("lostpointercapture",d);const p=document.getElementById("touch-free-look");if(p){p.addEventListener("pointerdown",m=>{!this.enabled||m.pointerType!=="touch"||(m.preventDefault(),this.touchFreeLook.active=!0,this.touchFreeLook.id=m.pointerId,this.touchFreeLook.lastX=m.clientX,this.touchFreeLook.lastY=m.clientY,p.classList.add("is-down"),p.setPointerCapture(m.pointerId))});const _=m=>{m.pointerId===this.touchFreeLook.id&&(this.touchFreeLook.active=!1,this.touchFreeLook.id=null,p.classList.remove("is-down"))};p.addEventListener("pointerup",_),p.addEventListener("pointercancel",_),p.addEventListener("lostpointercapture",_)}this.canvas.addEventListener("pointerdown",_=>{!this.enabled||_.pointerType!=="touch"||_.target.closest(".joy-zone, .touch-btn, button, .help-panel")||_.clientX<window.innerWidth*.5||(this.touchLook.active=!0,this.touchLook.id=_.pointerId,this.touchLook.lastX=_.clientX,this.touchLook.lastY=_.clientY,this.canvas.setPointerCapture?.(_.pointerId))}),window.addEventListener("pointermove",_=>{if(this.touchFreeLook.active&&_.pointerId===this.touchFreeLook.id){this.lookDelta.x+=_.clientX-this.touchFreeLook.lastX,this.lookDelta.y+=_.clientY-this.touchFreeLook.lastY,this.touchFreeLook.lastX=_.clientX,this.touchFreeLook.lastY=_.clientY;return}!this.touchLook.active||_.pointerId!==this.touchLook.id||(this.lookDelta.x+=_.clientX-this.touchLook.lastX,this.lookDelta.y+=_.clientY-this.touchLook.lastY,this.touchLook.lastX=_.clientX,this.touchLook.lastY=_.clientY)},{passive:!0});const f=_=>{_.pointerId===this.touchLook.id&&(this.touchLook.active=!1,this.touchLook.id=null)};window.addEventListener("pointerup",f),window.addEventListener("pointercancel",f);const g=(_,m)=>{if(!_)return;const u=T=>{T.preventDefault(),this[m]=!0,_.classList.add("is-down"),_.setPointerCapture?.(T.pointerId)},w=T=>{T.preventDefault(),this[m]=!1,_.classList.remove("is-down"),m==="touchJump"&&this.justPressed.add("Space")};_.addEventListener("pointerdown",u),_.addEventListener("pointerup",w),_.addEventListener("pointercancel",w),_.addEventListener("pointerleave",T=>{T.pressure===0&&(this[m]=!1,_.classList.remove("is-down"))})};if(g(i,"touchJump"),g(s,"touchRun"),r){r.addEventListener("pointerdown",m=>{m.preventDefault(),this.touchMeow=!0,this.justPressed.add("KeyE"),r.classList.add("is-down")});const _=()=>{this.touchMeow=!1,r.classList.remove("is-down")};r.addEventListener("pointerup",_),r.addEventListener("pointercancel",_)}}_updateJoy(e,t,i,s){let r=e-this.touchMove.startX,a=t-this.touchMove.startY;const o=Math.hypot(r,a)||1,l=Math.min(o,i);r=r/o*l,a=a/o*l,s(r,a);const c=8;this.touchMove.x=Math.abs(r)<c?0:r/i,this.touchMove.y=Math.abs(a)<c?0:a/i}consumeLookDelta(){const e=this.lookDelta.clone();return this.lookDelta.set(0,0),e}consumeZoomDelta(){const e=this.zoomDelta;return this.zoomDelta=0,e}wasPressed(e){const t=this.justPressed.has(e);return t&&this.justPressed.delete(e),t}moveAxis(){let e=0,t=0;(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(e-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(e+=1),(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(t+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(t-=1),(this.touchMove.active||Math.abs(this.touchMove.x)>.01||Math.abs(this.touchMove.y)>.01)&&(e+=this.touchMove.x,t+=-this.touchMove.y);const i=Math.hypot(e,t);return i>1&&(e/=i,t/=i),{x:e,y:t}}get running(){return this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.touchRun}get jumpHeld(){return this.keys.has("Space")||this.touchJump}endFrame(){this.justPressed.clear()}}class pm{constructor(){this.ctx=null,this.master=null,this.enabled=!0,this.started=!1,this.rainGain=null,this.musicGain=null,this.cityGain=null,this._rainNodes=[],this._musicNodes=[],this._cityNodes=[],this._meowCooldown=0}async init(){if(this.started)return;const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=.72,this.master.connect(this.ctx.destination),this.cityGain=this.ctx.createGain(),this.cityGain.gain.value=.55,this.cityGain.connect(this.master),this.rainGain=this.ctx.createGain(),this.rainGain.gain.value=0,this.rainGain.connect(this.master),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=.22,this.musicGain.connect(this.master),this._buildCityHum(),this._buildRain(),this._buildMusic(),this.started=!0,this.ctx.state==="suspended"&&await this.ctx.resume())}async ensureRunning(){if(this.ctx&&this.ctx.state==="suspended")try{await this.ctx.resume()}catch{}}toggle(){if(this.enabled=!this.enabled,this.master){const e=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.enabled?.72:1e-4,e,.08)}return this.enabled}setRain(e){if(!this.rainGain||!this.ctx)return;const t=Math.max(0,Math.min(1,e));this.rainGain.gain.setTargetAtTime(t*.55,this.ctx.currentTime,.6)}_buildCityHum(){const e=this.ctx,t=this._makeNoiseBuffer(4),i=e.createBufferSource();i.buffer=t,i.loop=!0;const s=e.createBiquadFilter();s.type="lowpass",s.frequency.value=220,s.Q.value=.4;const r=e.createBiquadFilter();r.type="highpass",r.frequency.value=35;const a=e.createGain();a.gain.value=.16,i.connect(r).connect(s).connect(a).connect(this.cityGain),i.start(),this._cityNodes.push(i);const o=e.createBufferSource();o.buffer=t,o.loop=!0;const l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=480,l.Q.value=.8;const c=e.createGain();c.gain.value=.035;const h=e.createOscillator();h.type="sine",h.frequency.value=.07;const d=e.createGain();d.gain.value=180,h.connect(d).connect(l.frequency),o.connect(l).connect(c).connect(this.cityGain),o.start(),h.start(),this._cityNodes.push(o,h);const p=e.createOscillator();p.type="sine",p.frequency.value=60;const f=e.createOscillator();f.type="sine",f.frequency.value=120;const g=e.createGain();g.gain.value=.012;const _=e.createGain();_.gain.value=.006,p.connect(g).connect(this.cityGain),f.connect(_).connect(this.cityGain),p.start(),f.start(),this._cityNodes.push(p,f)}_buildRain(){const e=this.ctx,t=this._makeNoiseBuffer(4),i=e.createBufferSource();i.buffer=t,i.loop=!0;const s=e.createBiquadFilter();s.type="highpass",s.frequency.value=900;const r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=7e3;const a=e.createGain();a.gain.value=.45,i.connect(s).connect(r).connect(a).connect(this.rainGain),i.start(),this._rainNodes.push(i);const o=e.createBufferSource();o.buffer=t,o.loop=!0;const l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=2400,l.Q.value=.5;const c=e.createGain();c.gain.value=.18,o.connect(l).connect(c).connect(this.rainGain),o.start(),this._rainNodes.push(o)}_buildMusic(){const e=this.ctx;[130.81,196,261.63,329.63].forEach((i,s)=>{const r=e.createOscillator();r.type=s%2===0?"sine":"triangle",r.frequency.value=i*(1+(s-1.5)*.002);const a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=900,a.Q.value=.2;const o=e.createGain();o.gain.value=.035/(s+1);const l=e.createOscillator();l.type="sine",l.frequency.value=.05+s*.013;const c=e.createGain();c.gain.value=.25;const h=e.createGain();h.gain.value=.8,l.connect(c).connect(h.gain),r.connect(a).connect(o).connect(h).connect(this.musicGain),r.start(),l.start(),this._musicNodes.push(r,l)}),this._scheduleBell()}_scheduleBell(){if(!this.ctx)return;const e=6e3+Math.random()*1e4;setTimeout(()=>{this.ctx&&this.enabled&&this._playBell(),this._scheduleBell()},e)}_playBell(){const e=this.ctx,t=e.currentTime,i=[523.25,659.25,783.99,1046.5,392],s=i[Math.floor(Math.random()*i.length)],r=e.createOscillator();r.type="sine",r.frequency.setValueAtTime(s,t);const a=e.createOscillator();a.type="sine",a.frequency.setValueAtTime(s*2.01,t);const o=e.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.04,t+.02),o.gain.exponentialRampToValueAtTime(1e-4,t+2.8);const l=e.createGain();l.gain.value=.25,r.connect(o),a.connect(l).connect(o),o.connect(this.musicGain),r.start(t),a.start(t),r.stop(t+3),a.stop(t+3)}playMeow(){if(!this.ctx||!this.enabled)return;const e=performance.now();if(e-this._meowCooldown<900)return;this._meowCooldown=e;const t=this.ctx,i=t.currentTime,s=t.createOscillator();s.type="triangle",s.frequency.setValueAtTime(520,i),s.frequency.exponentialRampToValueAtTime(780,i+.08),s.frequency.exponentialRampToValueAtTime(420,i+.32);const r=t.createGain();r.gain.setValueAtTime(1e-4,i),r.gain.exponentialRampToValueAtTime(.12,i+.03),r.gain.exponentialRampToValueAtTime(1e-4,i+.38);const a=t.createBiquadFilter();a.type="bandpass",a.frequency.value=1200,a.Q.value=1.2,s.connect(a).connect(r).connect(this.master),s.start(i),s.stop(i+.4)}playStep(e=!1){if(!this.ctx||!this.enabled)return;const t=this.ctx,i=t.currentTime,s=this._makeNoiseBuffer(.2),r=t.createBufferSource();r.buffer=s;const a=t.createBiquadFilter();a.type="bandpass",a.frequency.value=e?700:1200,a.Q.value=.8;const o=t.createGain();o.gain.setValueAtTime(e?.018:.032,i),o.gain.exponentialRampToValueAtTime(1e-4,i+.06),r.connect(a).connect(o).connect(this.master),r.start(i),r.stop(i+.07)}_makeNoiseBuffer(e){const t=this.ctx,i=Math.floor(t.sampleRate*e),s=t.createBuffer(1,i,t.sampleRate),r=s.getChannelData(0);for(let a=0;a<i;a++)r[a]=Math.random()*2-1;return s}}class mm{constructor(){this.els={loading:document.getElementById("loading"),loadingFill:document.getElementById("loading-fill"),loadingSub:document.getElementById("loading-sub"),title:document.getElementById("title-screen"),startBtn:document.getElementById("start-btn"),hud:document.getElementById("hud"),zone:document.getElementById("hud-zone"),zoneBanner:document.getElementById("zone-banner"),zoneBannerTitle:document.getElementById("zone-banner-title"),zoneBannerSub:document.getElementById("zone-banner-sub"),toast:document.getElementById("toast"),timeChip:document.getElementById("time-text"),timeGlyph:document.getElementById("time-glyph"),weatherChip:document.getElementById("weather-chip"),weatherText:document.getElementById("weather-text"),weatherGlyph:document.getElementById("weather-glyph"),soundBtn:document.getElementById("sound-btn"),helpBtn:document.getElementById("help-btn"),helpPanel:document.getElementById("help-panel"),helpClose:document.getElementById("help-close"),photoBtn:document.getElementById("photo-btn"),cameraBtn:document.getElementById("camera-btn"),cameraHint:document.getElementById("camera-hint"),touchCamera:document.getElementById("touch-camera"),whisperCount:document.getElementById("whisper-count"),whisperLatest:document.getElementById("whisper-latest"),minimap:document.getElementById("minimap"),minimapPlayer:document.getElementById("minimap-player")},this.toastTimer=null,this.zoneTimer=null,this.lastZone="",this.seenZones=new Set,this.totalZones=9,this._onStart=null,this._onToggleSound=null,this._onTogglePhoto=null,this._onToggleCamera=null,this._photo=!1,this._cameraMode="third",this.els.startBtn.addEventListener("click",t=>{t.preventDefault(),this._onStart?.()}),this.els.soundBtn.addEventListener("click",()=>this._onToggleSound?.()),this.els.helpBtn.addEventListener("click",()=>this.toggleHelp()),this.els.helpClose.addEventListener("click",()=>this.hideHelp()),this.els.photoBtn.addEventListener("click",()=>this._onTogglePhoto?.()),this.els.cameraBtn?.addEventListener("click",()=>this._onToggleCamera?.()),this.els.touchCamera?.addEventListener("pointerdown",t=>{t.preventDefault(),this._onToggleCamera?.(),this.els.touchCamera.classList.add("is-down")});const e=()=>this.els.touchCamera?.classList.remove("is-down");this.els.touchCamera?.addEventListener("pointerup",e),this.els.touchCamera?.addEventListener("pointercancel",e),window.addEventListener("keydown",t=>{t.code==="Escape"&&this.hideHelp(),t.code==="Slash"&&t.shiftKey&&(t.preventDefault(),this.toggleHelp())})}onStart(e){this._onStart=e}onToggleSound(e){this._onToggleSound=e}onTogglePhoto(e){this._onTogglePhoto=e}onToggleCamera(e){this._onToggleCamera=e}setCameraMode(e){this._cameraMode=e;const t=e==="first";this.els.cameraBtn?.classList.toggle("is-first-person",t),this.els.cameraBtn&&(this.els.cameraBtn.textContent=t?"▣":"◉",this.els.cameraBtn.title=t?"Switch to third-person (V)":"Switch to first-person (V)"),this.els.cameraHint&&(this.els.cameraHint.textContent=t?"third person":"first person"),this.els.touchCamera?.classList.toggle("is-down",t)}setLoading(e,t){this.els.loadingFill.style.width=Math.round(e*100)+"%",t&&(this.els.loadingSub.textContent=t)}hideLoading(){this.els.loading.classList.add("is-done")}enterGame(){this.els.title.classList.add("is-leaving"),this.els.title.setAttribute("aria-hidden","true"),this.els.hud.classList.remove("is-hidden"),setTimeout(()=>{this.els.title.style.display="none"},900)}showHelp(){this.els.helpPanel.classList.remove("is-hidden")}hideHelp(){this.els.helpPanel.classList.add("is-hidden")}toggleHelp(){this.els.helpPanel.classList.contains("is-hidden")?this.showHelp():this.hideHelp()}isHelpOpen(){return!this.els.helpPanel.classList.contains("is-hidden")}setSound(e){this.els.soundBtn.classList.toggle("is-off",!e),this.els.soundBtn.textContent=e?"♪":"×",this.els.soundBtn.title=e?"Sound on (M)":"Sound off (M)"}setPhoto(e){this._photo=e,document.body.classList.toggle("photo-mode",e),this.els.photoBtn.title=e?"Exit photo mode (P)":"Photo mode (P)"}isPhoto(){return this._photo}toggleHud(){if(this._photo){this.setPhoto(!1),this._onTogglePhoto?.(!1);return}document.body.classList.toggle("hud-off")}setTime(e,t){this.els.timeChip.textContent=e,this.els.timeGlyph.textContent=t}updateMinimap(e,t,i,s){const r=this.els.minimap;if(!r||!s?.bounds)return;const a=r.getContext("2d");if(!a)return;const o=r.width,l=r.height,c=o/2,h=l/2,d=82;a.clearRect(0,0,o,l),a.save(),a.beginPath(),a.arc(c,h,o*.49,0,Math.PI*2),a.clip(),a.fillStyle="rgba(11, 27, 36, 0.92)",a.fillRect(0,0,o,l),a.strokeStyle="rgba(179, 212, 205, 0.10)",a.lineWidth=1;for(let f=-120;f<=120;f+=12)a.beginPath(),a.moveTo(c+(f-e.x)*(o/d),0),a.lineTo(c+(f-e.x)*(o/d),l),a.stroke(),a.beginPath(),a.moveTo(0,h+(f-e.z)*(l/d)),a.lineTo(o,h+(f-e.z)*(l/d)),a.stroke();a.strokeStyle="rgba(255, 188, 120, 0.16)",a.lineWidth=1.2;for(const f of s.colliders||[]){if(f.maxY-f.minY<1.8)continue;const g=c+((f.minX+f.maxX)*.5-e.x)*(o/d),_=h+((f.minZ+f.maxZ)*.5-e.z)*(l/d),m=(f.maxX-f.minX)*(o/d),u=(f.maxZ-f.minZ)*(l/d);a.strokeRect(g-m/2,_-u/2,m,u)}a.fillStyle="rgba(111, 217, 210, 0.82)",a.shadowColor="rgba(111, 217, 210, 0.55)",a.shadowBlur=5;for(const f of s.pickups||[]){if(!f?.position)continue;const g=f.position.x-e.x,_=f.position.z-e.z;Math.abs(g)>d||Math.abs(_)>d||(a.beginPath(),a.arc(c+g*(o/d),h+_*(l/d),2.2,0,Math.PI*2),a.fill())}a.restore();const p=t;this.els.minimapPlayer&&(this.els.minimapPlayer.style.transform=`translate(-50%, -50%) rotate(${p}rad)`)}setWeather(e){this.els.weatherChip.classList.toggle("is-rain",e),this.els.weatherText.textContent=e?"Soft rain":"Clear skies",this.els.weatherGlyph.textContent=e?"☂":"☁"}announceZone(e){!e||e.id===this.lastZone||(this.lastZone=e.id,this.els.zone.textContent=e.name,this.els.zoneBannerTitle.textContent=e.name,this.els.zoneBannerSub.textContent=e.subtitle||"",this.els.zoneBanner.classList.add("is-showing"),clearTimeout(this.zoneTimer),this.zoneTimer=setTimeout(()=>this.els.zoneBanner.classList.remove("is-showing"),4200),this.seenZones.has(e.id)||(this.seenZones.add(e.id),this.els.whisperCount.textContent=`${this.seenZones.size} / ${this.totalZones} quiet places found`,this.els.whisperLatest.textContent=e.name,this.toast(e.discovery||`You found ${e.name}.`),this.saveSeen()))}toast(e,t=2600){this.els.toast.textContent=e,this.els.toast.classList.add("is-showing"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>this.els.toast.classList.remove("is-showing"),t)}loadSeen(){try{const e=localStorage.getItem("neon-whispers-seen");e&&JSON.parse(e).forEach(t=>this.seenZones.add(t))}catch{}this.els.whisperCount.textContent=`${this.seenZones.size} / ${this.totalZones} quiet places found`}saveSeen(){try{localStorage.setItem("neon-whispers-seen",JSON.stringify([...this.seenZones]))}catch{}}}const nc=document.getElementById("scene"),pt=new mm,Lt=new dm(nc),An=new pm;pt.loadSeen();pt.setLoading(.05,"Warming the streetlights…");const Jt=new U0({canvas:nc,antialias:!1,powerPreference:"high-performance"});Jt.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Jt.setSize(window.innerWidth,window.innerHeight,!1);Jt.outputColorSpace=ln;Jt.toneMapping=El;Jt.toneMappingExposure=1.16;Jt.shadowMap.enabled=!0;Jt.shadowMap.type=wl;Jt.setClearColor(726562,1);const Cs=new Dh,wn=new vn(58,window.innerWidth/window.innerHeight,.1,260);wn.position.set(-18,8,18);const Pe={yaw:Rt.camera.defaultYaw,pitch:Rt.camera.defaultPitch,dist:Rt.camera.defaultDist,targetYaw:Rt.camera.defaultYaw,targetPitch:Rt.camera.defaultPitch,targetDist:Rt.camera.defaultDist,focus:new O(0,1.5,0),targetFocus:new O(0,1.5,0),shake:0,mode:"third",modeBlend:0},Ei=new z0(Jt),gm=new k0(Cs,wn);Ei.addPass(gm);const gs=new ts(new Qe(window.innerWidth,window.innerHeight),.42,.72,.78);Ei.addPass(gs);const Wi=new ho({uniforms:{tDiffuse:{value:null},uTime:{value:0},uVignette:{value:.34},uWarmth:{value:.08},uSaturation:{value:1.08},uContrast:{value:1.04},uBrightness:{value:1},uLift:{value:0},uRain:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uVignette;
    uniform float uWarmth;
    uniform float uSaturation;
    uniform float uContrast;
    uniform float uBrightness;
    uniform float uLift;
    uniform float uRain;
    varying vec2 vUv;

    vec3 applyContrast(vec3 c, float k) {
      return (c - 0.5) * k + 0.5;
    }
    vec3 applySaturation(vec3 c, float s) {
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      return mix(vec3(l), c, s);
    }

    void main() {
      vec2 uv = vUv;
      vec3 col = texture2D(tDiffuse, uv).rgb;

      // subtle warm/cool split toning
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      vec3 shadows = vec3(0.06, 0.16, 0.20); // deep teal
      vec3 highs = vec3(1.0, 0.90, 0.74);    // warm amber
      col = mix(col, col * mix(shadows * 2.2, highs, smoothstep(0.15, 0.9, l)), 0.18);
      col.r += uWarmth * 0.035;
      col.b -= uWarmth * 0.02;

      // brightness adds a controlled gamma-like lift rather than a flat white overlay
      col *= uBrightness;
      col += uLift * (1.0 - col);

      // rain desaturates slightly
      col = applySaturation(col, uSaturation - uRain * 0.16);
      col = applyContrast(col, uContrast + uRain * 0.04);

      // vignette
      vec2 p = uv * 2.0 - 1.0;
      p.x *= 1.08;
      float vig = 1.0 - dot(p * vec2(0.78, 0.92), p * vec2(0.78, 0.92)) * uVignette;
      col *= clamp(vig, 0.0, 1.0);

      // subtle grain
      float grain = fract(sin(dot(uv * vec2(1280.0, 720.0) + uTime * 37.0, vec2(12.9898, 78.233))) * 43758.5453);
      col += (grain - 0.5) * 0.018;

      // gentle lift
      col = max(col, 0.0);
      gl_FragColor = vec4(col, 1.0);
    }
  `});Ei.addPass(Wi);const uo=new ho(G0);Ei.addPass(uo);fo();function fo(){const n=Jt.getPixelRatio(),e=Jt.domElement;uo.material.uniforms.resolution.value.set(1/(e.width||1),1/(e.height||1)),Ei.setPixelRatio(n)}pt.setLoading(.18,"Building the city…");const qt=hm(Jt,Cs);pt.setLoading(.42,"Planting gardens and hanging lanterns…");const ei=cm(Cs);pt.setLoading(.72,"Waking the cats…");const Tt=um(Cs),Ki=ei.anchors.spawn.clone();Tt.placeAt(Ki.x,Ki.y,Ki.z,Math.PI*.85);Pe.focus.set(Ki.x,1.2,Ki.z);Pe.targetFocus.copy(Pe.focus);try{const n=JSON.parse(localStorage.getItem("neon-whispers-pos")||"null");n&&typeof n.x=="number"&&Math.abs(n.x)<80&&Math.abs(n.z)<80&&(Tt.placeAt(n.x,n.y||0,n.z,n.yaw||0),Pe.focus.set(n.x,1.2,n.z),Pe.targetFocus.copy(Pe.focus),Pe.yaw=n.camYaw??Pe.yaw,Pe.targetYaw=Pe.yaw)}catch{}pt.setLoading(.92,"Tuning the evening light…");function _m(n){const e=Lt.consumeLookDelta(),t=Lt.consumeZoomDelta();Pe.targetYaw-=e.x*Lt.cameraSensitivity,Pe.targetPitch-=e.y*Lt.cameraSensitivity,Pe.targetPitch=jt.clamp(Pe.targetPitch,Rt.camera.minPitch,Rt.camera.maxPitch),Pe.targetDist+=t*1.8,Pe.targetDist=jt.clamp(Pe.targetDist,Rt.camera.minDist,Rt.camera.maxDist);const i=1-Math.exp(-n*8),s=1-Math.exp(-n*5);Pe.yaw+=(Pe.targetYaw-Pe.yaw)*i,Pe.pitch+=(Pe.targetPitch-Pe.pitch)*i,Pe.dist+=(Pe.targetDist-Pe.dist)*s;const r=Tt.state.pos.clone();r.y+=1.05;const a=new O(Math.sin(Tt.state.yaw),0,Math.cos(Tt.state.yaw)).multiplyScalar(.45*Math.min(1,Tt.state.speed/5));r.add(a),Pe.targetFocus.lerp(r,1-Math.exp(-n*4)),Pe.focus.lerp(Pe.targetFocus,1-Math.exp(-n*5));const o=Math.cos(Pe.pitch)*Pe.dist,l=Math.sin(Pe.pitch)*Pe.dist,c=new O(Math.sin(Pe.yaw)*o,l,Math.cos(Pe.yaw)*o),h=Pe.focus.clone().add(c),d=vm(Pe.focus,h);Pe.modeBlend+=((Pe.mode==="first"?1:0)-Pe.modeBlend)*(1-Math.exp(-n*7));const p=Tt.getHeadPosition(),f=new O(Math.sin(Tt.state.yaw),0,Math.cos(Tt.state.yaw)),g=p.clone();g.y+=.02,g.addScaledVector(f,.12),wn.position.lerp(d,1-Pe.modeBlend),wn.position.lerp(g,Pe.modeBlend);const _=Pe.yaw+Math.PI,m=new O(Math.sin(_)*Math.cos(Pe.pitch),Math.sin(Pe.pitch)*.75,Math.cos(_)*Math.cos(Pe.pitch)),u=Pe.modeBlend>.5?g.clone().add(m):Pe.focus;wn.lookAt(u),wn.fov+=((Pe.modeBlend>.5?68:58)-wn.fov)*(1-Math.exp(-n*7)),wn.updateProjectionMatrix(),Tt.setFirstPersonVisible(Pe.modeBlend<.92)}function vm(n,e){const t=e.clone().sub(n),i=t.length();if(i<.001)return e;t.multiplyScalar(1/i);let s=i;for(const r of ei.colliders){if(r.maxY-r.minY<2.5)continue;const o=Sm(n,t,r,i);o!==null&&o<s&&(s=o)}if(s<i){const r=Math.max(1.8,s-.5);return n.clone().addScaledVector(t,r)}return e}function Sm(n,e,t,i){let s=0,r=i;const a=[t.minX,t.minY,t.minZ],o=[t.maxX,t.maxY,t.maxZ],l=[n.x,n.y,n.z],c=[e.x,e.y,e.z];for(let h=0;h<3;h++)if(Math.abs(c[h])<1e-6){if(l[h]<a[h]||l[h]>o[h])return null}else{let d=(a[h]-l[h])/c[h],p=(o[h]-l[h])/c[h];if(d>p){const f=d;d=p,p=f}if(s=Math.max(s,d),r=Math.min(r,p),s>r)return null}return s>=0?s:null}function ic(){const n=window.innerWidth,e=window.innerHeight;Jt.setSize(n,e,!1),Ei.setSize(n,e),wn.aspect=n/e,wn.updateProjectionMatrix(),fo()}window.addEventListener("resize",ic);ic();let _s=!1,qa=performance.now(),ta=0,us=0,yl=!1,Hi=1;pt.onStart(async()=>{if(!_s){_s=!0,Lt.enabled=!0,pt.enterGame();try{await An.init()}catch{}An.setRain(qt.state.rain?1:0),pt.setWeather(qt.state.rain),pt.toast("The city is yours. Take your time.",3200)}});pt.onToggleSound(async()=>{const n=An.toggle();pt.setSound(n),n&&await An.ensureRunning()});pt.onTogglePhoto(n=>{const e=typeof n=="boolean"?n:!pt.isPhoto();pt.setPhoto(e)});function sc(){Pe.mode=Pe.mode==="third"?"first":"third",pt.setCameraMode(Pe.mode),pt.toast(Pe.mode==="first"?"First-person view":"Third-person view",1400)}pt.onToggleCamera(sc);pt.setCameraMode(Pe.mode);document.getElementById("help-close").addEventListener("click",()=>Lt.canvas.focus?.());function Mm(){if(Lt.wasPressed("KeyM")){const n=An.toggle();pt.setSound(n)}Lt.wasPressed("KeyH")&&pt.toggleHud(),Lt.wasPressed("KeyP")&&pt.setPhoto(!pt.isPhoto()),Lt.wasPressed("KeyV")&&sc(),Lt.wasPressed("Slash")&&!Lt.keys.has("ShiftLeft")&&Lt.keys.has("ShiftRight"),Lt.wasPressed("KeyR")&&(qt.state.rain=!qt.state.rain,pt.setWeather(qt.state.rain),An.setRain(qt.state.rain?1:0),pt.toast(qt.state.rain?"Rain begins to fall.":"The rain drifts away.",1800)),Lt.wasPressed("KeyT")&&(qt.state.phase=(qt.state.phase+.06)%1,pt.toast("Time drifts forward…",1400)),Lt.wasPressed("KeyE")&&Tt.triggerMeow()&&(An.playMeow(),ei.cats.some(e=>e.position.distanceTo(Tt.state.pos)<6)&&setTimeout(()=>{An.enabled&&An.playMeow()},450+Math.random()*350)),Lt.wasPressed("Escape")&&pt.isPhoto()&&pt.setPhoto(!1)}let gi=Pe.yaw,na=!1,nr=!1;function rc(n){requestAnimationFrame(rc);const e=Math.min(.05,(n-qa)/1e3);qa=n,_s&&Mm();const t=qt.update(e,Tt.state.pos);ei.update(e,n*.001,{rain:qt.state.rain,playerPos:Tt.state.pos});const i=Lt.touchFreeLook.active;if(i&&!na?(gi=Pe.yaw,nr=!1):!i&&na&&(nr=!0),!i&&nr){const a=Math.atan2(Math.sin(Pe.yaw-gi),Math.cos(Pe.yaw-gi));gi+=a*(1-Math.exp(-e*3.5)),Math.abs(a)<.01&&(gi=Pe.yaw,nr=!1)}else i||(gi=Pe.yaw);if(na=i,Tt.update(e,Lt,gi,ei.colliders,()=>0),_s&&Tt.state.grounded&&Tt.state.speed>.6?(us-=e*(Lt.running?7.5:4.8),us<=0&&(An.playStep(Tt.state.speed<2.5),us=1)):us=Math.min(us,.4),_m(e),_s){const a=qt.labelForPhase(qt.state.phase);pt.setTime(a.label,a.glyph);const o=ei.getZoneAt(Tt.state.pos.x,Tt.state.pos.z);if(pt.announceZone(o),pt.updateMinimap(Tt.state.pos,Tt.state.yaw,Pe.yaw,ei),!yl&&Tt.state.pos.distanceTo(Ki)>6){yl=!0;const c=document.getElementById("key-hints");c&&(c.style.opacity="0",setTimeout(()=>{c.style.display="none"},700))}if(ta+=e,ta>4){ta=0;try{localStorage.setItem("neon-whispers-pos",JSON.stringify({x:+Tt.state.pos.x.toFixed(2),y:+Tt.state.pos.y.toFixed(2),z:+Tt.state.pos.z.toFixed(2),yaw:+Tt.state.yaw.toFixed(3),camYaw:+Pe.yaw.toFixed(3)}))}catch{}}}else{const a=n*8e-5;Pe.targetYaw=Rt.camera.defaultYaw+Math.sin(a)*.18,Pe.targetPitch=.36+Math.sin(a*.7)*.03,Pe.targetDist=10.5+Math.sin(a*.5)*.6,Pe.targetFocus.set(-6+Math.sin(a*.6)*1.5,1.3,10+Math.cos(a*.4)*1)}const s=jt.clamp(Lt.brightness/100,.5,2);qt.setBrightness(Lt.brightness);const r=1.05+t.day*.38-t.nightness*.18-qt.state.rainMix*.1;Jt.toneMappingExposure=r*Math.pow(s,.82),Wi.uniforms.uTime.value=n*.001,Wi.uniforms.uRain.value=qt.state.rainMix,Wi.uniforms.uBrightness.value=jt.lerp(.88,1.12,(s-.5)/1.5),Wi.uniforms.uLift.value=jt.lerp(.018,-.006,(s-.5)/1.5),Wi.uniforms.uVignette.value=jt.lerp(.28,.36,(s-.5)/1.5),gs.strength=(.36+(1-t.day)*.16+qt.state.rainMix*.05)*jt.lerp(.92,1.08,(s-.5)/1.5),gs.threshold=.72-(1-t.day)*.06,gs.radius=.72,Ei.render(),Lt.endFrame()}requestAnimationFrame(n=>{qa=n,requestAnimationFrame(rc)});pt.setLoading(1,"The city is ready.");setTimeout(()=>pt.hideLoading(),450);window.addEventListener("keydown",n=>{n.code==="F2"&&(Hi=Hi?0:1,Jt.setPixelRatio(Math.min(window.devicePixelRatio||1,Hi?2:1)),gs.enabled=!!Hi,uo.enabled=!!Hi,fo(),pt.toast(Hi?"High quality":"Performance mode",1200))});window.__game={scene:Cs,camera:wn,renderer:Jt,world:ei,player:Tt,atmosphere:qt,audio:An,cam:Pe,ui:pt,input:Lt};
