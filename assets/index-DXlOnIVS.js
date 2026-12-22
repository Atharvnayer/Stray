(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Wa="180",nc=0,ho=1,ic=2,Ml=1,xl=2,Bn=3,Qn=0,tn=1,Bt=2,Hn=0,Si=1,an=2,uo=3,fo=4,sc=5,mi=100,rc=101,ac=102,oc=103,lc=104,cc=200,hc=201,uc=202,fc=203,Qr=204,ea=205,dc=206,pc=207,mc=208,gc=209,_c=210,vc=211,Sc=212,Mc=213,xc=214,ta=0,na=1,ia=2,qi=3,sa=4,ra=5,aa=6,oa=7,Xa=0,yc=1,bc=2,Jn=0,wc=1,Ec=2,Tc=3,yl=4,Ac=5,Rc=6,Cc=7,bl=300,Yi=301,Ki=302,la=303,ca=304,fr=306,ms=1e3,vi=1001,ha=1002,An=1003,Pc=1004,Rs=1005,vn=1006,mr=1007,$n=1008,Ln=1009,wl=1010,El=1011,gs=1012,qa=1013,xi=1014,kn=1015,Gn=1016,Ya=1017,Ka=1018,_s=1020,Tl=35902,Al=35899,Rl=1021,Cl=1022,Tn=1023,vs=1026,Ss=1027,Pl=1028,Za=1029,Dl=1030,$a=1031,ja=1033,er=33776,tr=33777,nr=33778,ir=33779,ua=35840,fa=35841,da=35842,pa=35843,ma=36196,ga=37492,_a=37496,va=37808,Sa=37809,Ma=37810,xa=37811,ya=37812,ba=37813,wa=37814,Ea=37815,Ta=37816,Aa=37817,Ra=37818,Ca=37819,Pa=37820,Da=37821,La=36492,Ia=36494,Ua=36495,Na=36283,Fa=36284,Oa=36285,Ba=36286,Dc=3200,Lc=3201,Ja=0,Ic=1,zn="",on="srgb",Zi="srgb-linear",ar="linear",bt="srgb",Ei=7680,po=519,Uc=512,Nc=513,Fc=514,Ll=515,Oc=516,Bc=517,zc=518,kc=519,mo=35044,go="300 es",Dn=2e3,or=2001;class Qi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _o=1234567;const us=Math.PI/180,Ms=180/Math.PI;function es(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]).toLowerCase()}function ht(n,e,t){return Math.max(e,Math.min(t,n))}function Qa(n,e){return(n%e+e)%e}function Hc(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Gc(n,e,t){return n!==e?(t-n)/(e-n):0}function fs(n,e,t){return(1-t)*n+t*e}function Vc(n,e,t,i){return fs(n,e,1-Math.exp(-t*i))}function Wc(n,e=1){return e-Math.abs(Qa(n,e*2)-e)}function Xc(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function qc(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Yc(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Kc(n,e){return n+Math.random()*(e-n)}function Zc(n){return n*(.5-Math.random())}function $c(n){n!==void 0&&(_o=n);let e=_o+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jc(n){return n*us}function Jc(n){return n*Ms}function Qc(n){return(n&n-1)===0&&n!==0}function eh(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function th(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function nh(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),f=r((e-i)/2),p=a((e-i)/2),d=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*f,l*p,o*c);break;case"YZY":n.set(l*p,o*h,l*f,o*c);break;case"ZXZ":n.set(l*f,l*p,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*d,o*c);break;case"YXY":n.set(l*d,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ki(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Jt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const xs={DEG2RAD:us,RAD2DEG:Ms,generateUUID:es,clamp:ht,euclideanModulo:Qa,mapLinear:Hc,inverseLerp:Gc,lerp:fs,damp:Vc,pingpong:Wc,smoothstep:Xc,smootherstep:qc,randInt:Yc,randFloat:Kc,randFloatSpread:Zc,seededRandom:$c,degToRad:jc,radToDeg:Jc,isPowerOfTwo:Qc,ceilPowerOfTwo:eh,floorPowerOfTwo:th,setQuaternionFromProperEuler:nh,normalize:Jt,denormalize:ki};class je{constructor(e=0,t=0){je.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class bs{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3];const p=r[a+0],d=r[a+1],g=r[a+2],S=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=p,e[t+1]=d,e[t+2]=g,e[t+3]=S;return}if(f!==S||l!==p||c!==d||h!==g){let m=1-o;const u=l*p+c*d+h*g+f*S,T=u>=0?1:-1,A=1-u*u;if(A>Number.EPSILON){const N=Math.sqrt(A),P=Math.atan2(N,u*T);m=Math.sin(m*P)/N,o=Math.sin(o*P)/N}const w=o*T;if(l=l*m+p*w,c=c*m+d*w,h=h*m+g*w,f=f*m+S*w,m===1-o){const N=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=N,c*=N,h*=N,f*=N}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],p=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*f+l*d-c*p,e[t+1]=l*g+h*p+c*f-o*d,e[t+2]=c*g+h*d+o*p-l*f,e[t+3]=h*g-o*f-l*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),p=l(i/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*h*f+c*d*g,this._y=c*d*f-p*h*g,this._z=c*h*g+p*d*f,this._w=c*h*f-p*d*g;break;case"YXZ":this._x=p*h*f+c*d*g,this._y=c*d*f-p*h*g,this._z=c*h*g-p*d*f,this._w=c*h*f+p*d*g;break;case"ZXY":this._x=p*h*f-c*d*g,this._y=c*d*f+p*h*g,this._z=c*h*g+p*d*f,this._w=c*h*f-p*d*g;break;case"ZYX":this._x=p*h*f-c*d*g,this._y=c*d*f+p*h*g,this._z=c*h*g-p*d*f,this._w=c*h*f+p*d*g;break;case"YZX":this._x=p*h*f+c*d*g,this._y=c*d*f+p*h*g,this._z=c*h*g-p*d*f,this._w=c*h*f-p*d*g;break;case"XZY":this._x=p*h*f-c*d*g,this._y=c*d*f-p*h*g,this._z=c*h*g+p*d*f,this._w=c*h*f+p*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],p=i+o+f;if(p>0){const d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){const d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){const d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=a*f+this._w*p,this._x=i*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(e=0,t=0,i=0){B.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return gr.copy(this).projectOnVector(e),this.sub(gr)}reflect(e){return this.sub(gr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const gr=new B,vo=new bs;class st{constructor(e,t,i,s,r,a,o,l,c){st.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],p=i[2],d=i[5],g=i[8],S=s[0],m=s[3],u=s[6],T=s[1],A=s[4],w=s[7],N=s[2],P=s[5],I=s[8];return r[0]=a*S+o*T+l*N,r[3]=a*m+o*A+l*P,r[6]=a*u+o*w+l*I,r[1]=c*S+h*T+f*N,r[4]=c*m+h*A+f*P,r[7]=c*u+h*w+f*I,r[2]=p*S+d*T+g*N,r[5]=p*m+d*A+g*P,r[8]=p*u+d*w+g*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,p=o*l-h*r,d=c*r-a*l,g=t*f+i*p+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/g;return e[0]=f*S,e[1]=(s*c-h*i)*S,e[2]=(o*i-s*a)*S,e[3]=p*S,e[4]=(h*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=d*S,e[7]=(i*l-c*t)*S,e[8]=(a*t-i*r)*S,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(_r.makeScale(e,t)),this}rotate(e){return this.premultiply(_r.makeRotation(-e)),this}translate(e,t){return this.premultiply(_r.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const _r=new st;function Il(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function lr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ih(){const n=lr("canvas");return n.style.display="block",n}const So={};function ys(n){n in So||(So[n]=!0,console.warn(n))}function sh(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Mo=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xo=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rh(){const n={enabled:!0,workingColorSpace:Zi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===bt&&(s.r=Vn(s.r),s.g=Vn(s.g),s.b=Vn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zn?ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ys("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ys("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zi]:{primaries:e,whitePoint:i,transfer:ar,toXYZ:Mo,fromXYZ:xo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:Mo,fromXYZ:xo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),n}const vt=rh();function Vn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ti;class ah{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ti===void 0&&(Ti=lr("canvas")),Ti.width=e.width,Ti.height=e.height;const s=Ti.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ti}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=lr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Vn(t[i]/255)*255):t[i]=Vn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let oh=0;class eo{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:oh++}),this.uuid=es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vr(s[a].image)):r.push(vr(s[a]))}else r=vr(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function vr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ah.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lh=0;const Sr=new B;class nn extends Qi{constructor(e=nn.DEFAULT_IMAGE,t=nn.DEFAULT_MAPPING,i=vi,s=vi,r=vn,a=$n,o=Tn,l=Ln,c=nn.DEFAULT_ANISOTROPY,h=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lh++}),this.uuid=es(),this.name="",this.source=new eo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Sr).x}get height(){return this.source.getSize(Sr).y}get depth(){return this.source.getSize(Sr).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ms:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ms:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=bl;nn.DEFAULT_ANISOTROPY=1;class Ft{constructor(e=0,t=0,i=0,s=1){Ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],h=l[4],f=l[8],p=l[1],d=l[5],g=l[9],S=l[2],m=l[6],u=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-S)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+S)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(c+1)/2,w=(d+1)/2,N=(u+1)/2,P=(h+p)/4,I=(f+S)/4,H=(g+m)/4;return A>w&&A>N?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=P/i,r=I/i):w>N?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=P/s,r=H/s):N<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),i=I/r,s=H/r),this.set(i,s,r,t),this}let T=Math.sqrt((m-g)*(m-g)+(f-S)*(f-S)+(p-h)*(p-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(f-S)/T,this.z=(p-h)/T,this.w=Math.acos((c+d+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ch extends Qi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new nn(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new eo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rn extends ch{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ul extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class hh extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ws{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Cs.copy(i.boundingBox)),Cs.applyMatrix4(e.matrixWorld),this.union(Cs)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(is),Ps.subVectors(this.max,is),Ai.subVectors(e.a,is),Ri.subVectors(e.b,is),Ci.subVectors(e.c,is),Wn.subVectors(Ri,Ai),Xn.subVectors(Ci,Ri),ai.subVectors(Ai,Ci);let t=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-ai.z,ai.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,ai.z,0,-ai.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-ai.y,ai.x,0];return!Mr(t,Ai,Ri,Ci,Ps)||(t=[1,0,0,0,1,0,0,0,1],!Mr(t,Ai,Ri,Ci,Ps))?!1:(Ds.crossVectors(Wn,Xn),t=[Ds.x,Ds.y,Ds.z],Mr(t,Ai,Ri,Ci,Ps))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(In),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const In=[new B,new B,new B,new B,new B,new B,new B,new B],Mn=new B,Cs=new ws,Ai=new B,Ri=new B,Ci=new B,Wn=new B,Xn=new B,ai=new B,is=new B,Ps=new B,Ds=new B,oi=new B;function Mr(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){oi.fromArray(n,r);const o=s.x*Math.abs(oi.x)+s.y*Math.abs(oi.y)+s.z*Math.abs(oi.z),l=e.dot(oi),c=t.dot(oi),h=i.dot(oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const uh=new ws,ss=new B,xr=new B;class Es{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):uh.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ss.subVectors(e,this.center);const t=ss.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ss,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ss.copy(e.center).add(xr)),this.expandByPoint(ss.copy(e.center).sub(xr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Un=new B,yr=new B,Ls=new B,qn=new B,br=new B,Is=new B,wr=new B;class to{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){yr.copy(e).add(t).multiplyScalar(.5),Ls.copy(t).sub(e).normalize(),qn.copy(this.origin).sub(yr);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Ls),o=qn.dot(this.direction),l=-qn.dot(Ls),c=qn.lengthSq(),h=Math.abs(1-a*a);let f,p,d,g;if(h>0)if(f=a*l-o,p=a*o-l,g=r*h,f>=0)if(p>=-g)if(p<=g){const S=1/h;f*=S,p*=S,d=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=r,f=Math.max(0,-(a*p+o)),d=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(a*p+o)),d=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+p*(p+2*l)+c);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),d=-f*f+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(yr).addScaledVector(Ls,p),d}intersectSphere(e,t){Un.subVectors(e.center,this.origin);const i=Un.dot(this.direction),s=Un.dot(Un)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(o=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,i,s,r){br.subVectors(t,e),Is.subVectors(i,e),wr.crossVectors(br,Is);let a=this.direction.dot(wr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qn.subVectors(this.origin,e);const l=o*this.direction.dot(Is.crossVectors(qn,Is));if(l<0)return null;const c=o*this.direction.dot(br.cross(qn));if(c<0||l+c>a)return null;const h=-o*qn.dot(wr);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pt{constructor(e,t,i,s,r,a,o,l,c,h,f,p,d,g,S,m){Pt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,f,p,d,g,S,m)}set(e,t,i,s,r,a,o,l,c,h,f,p,d,g,S,m){const u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=p,u[3]=d,u[7]=g,u[11]=S,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Pi.setFromMatrixColumn(e,0).length(),r=1/Pi.setFromMatrixColumn(e,1).length(),a=1/Pi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const p=a*h,d=a*f,g=o*h,S=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=p-S*c,t[9]=-o*l,t[2]=S-p*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){const p=l*h,d=l*f,g=c*h,S=c*f;t[0]=p+S*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=S+p*o,t[10]=a*l}else if(e.order==="ZXY"){const p=l*h,d=l*f,g=c*h,S=c*f;t[0]=p-S*o,t[4]=-a*f,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=S-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const p=a*h,d=a*f,g=o*h,S=o*f;t[0]=l*h,t[4]=g*c-d,t[8]=p*c+S,t[1]=l*f,t[5]=S*c+p,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const p=a*l,d=a*c,g=o*l,S=o*c;t[0]=l*h,t[4]=S-p*f,t[8]=g*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+g,t[10]=p-S*f}else if(e.order==="XZY"){const p=a*l,d=a*c,g=o*l,S=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=p*f+S,t[5]=a*h,t[9]=d*f-g,t[2]=g*f-d,t[6]=o*h,t[10]=S*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fh,e,dh)}lookAt(e,t,i){const s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),Yn.crossVectors(i,un),Yn.lengthSq()===0&&(Math.abs(i.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Yn.crossVectors(i,un)),Yn.normalize(),Us.crossVectors(un,Yn),s[0]=Yn.x,s[4]=Us.x,s[8]=un.x,s[1]=Yn.y,s[5]=Us.y,s[9]=un.y,s[2]=Yn.z,s[6]=Us.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],p=i[9],d=i[13],g=i[2],S=i[6],m=i[10],u=i[14],T=i[3],A=i[7],w=i[11],N=i[15],P=s[0],I=s[4],H=s[8],b=s[12],y=s[1],R=s[5],X=s[9],Z=s[13],G=s[2],ne=s[6],ie=s[10],le=s[14],Q=s[3],ue=s[7],Ae=s[11],W=s[15];return r[0]=a*P+o*y+l*G+c*Q,r[4]=a*I+o*R+l*ne+c*ue,r[8]=a*H+o*X+l*ie+c*Ae,r[12]=a*b+o*Z+l*le+c*W,r[1]=h*P+f*y+p*G+d*Q,r[5]=h*I+f*R+p*ne+d*ue,r[9]=h*H+f*X+p*ie+d*Ae,r[13]=h*b+f*Z+p*le+d*W,r[2]=g*P+S*y+m*G+u*Q,r[6]=g*I+S*R+m*ne+u*ue,r[10]=g*H+S*X+m*ie+u*Ae,r[14]=g*b+S*Z+m*le+u*W,r[3]=T*P+A*y+w*G+N*Q,r[7]=T*I+A*R+w*ne+N*ue,r[11]=T*H+A*X+w*ie+N*Ae,r[15]=T*b+A*Z+w*le+N*W,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],p=e[10],d=e[14],g=e[3],S=e[7],m=e[11],u=e[15];return g*(+r*l*f-s*c*f-r*o*p+i*c*p+s*o*d-i*l*d)+S*(+t*l*d-t*c*p+r*a*p-s*a*d+s*c*h-r*l*h)+m*(+t*c*f-t*o*d-r*a*f+i*a*d+r*o*h-i*c*h)+u*(-s*o*h-t*l*f+t*o*p+s*a*f-i*a*p+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],p=e[10],d=e[11],g=e[12],S=e[13],m=e[14],u=e[15],T=f*m*c-S*p*c+S*l*d-o*m*d-f*l*u+o*p*u,A=g*p*c-h*m*c-g*l*d+a*m*d+h*l*u-a*p*u,w=h*S*c-g*f*c+g*o*d-a*S*d-h*o*u+a*f*u,N=g*f*l-h*S*l-g*o*p+a*S*p+h*o*m-a*f*m,P=t*T+i*A+s*w+r*N;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/P;return e[0]=T*I,e[1]=(S*p*r-f*m*r-S*s*d+i*m*d+f*s*u-i*p*u)*I,e[2]=(o*m*r-S*l*r+S*s*c-i*m*c-o*s*u+i*l*u)*I,e[3]=(f*l*r-o*p*r-f*s*c+i*p*c+o*s*d-i*l*d)*I,e[4]=A*I,e[5]=(h*m*r-g*p*r+g*s*d-t*m*d-h*s*u+t*p*u)*I,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*u-t*l*u)*I,e[7]=(a*p*r-h*l*r+h*s*c-t*p*c-a*s*d+t*l*d)*I,e[8]=w*I,e[9]=(g*f*r-h*S*r-g*i*d+t*S*d+h*i*u-t*f*u)*I,e[10]=(a*S*r-g*o*r+g*i*c-t*S*c-a*i*u+t*o*u)*I,e[11]=(h*o*r-a*f*r-h*i*c+t*f*c+a*i*d-t*o*d)*I,e[12]=N*I,e[13]=(h*S*s-g*f*s+g*i*p-t*S*p-h*i*m+t*f*m)*I,e[14]=(g*o*s-a*S*s-g*i*l+t*S*l+a*i*m-t*o*m)*I,e[15]=(a*f*s-h*o*s+h*i*l-t*f*l-a*i*p+t*o*p)*I,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,p=r*c,d=r*h,g=r*f,S=a*h,m=a*f,u=o*f,T=l*c,A=l*h,w=l*f,N=i.x,P=i.y,I=i.z;return s[0]=(1-(S+u))*N,s[1]=(d+w)*N,s[2]=(g-A)*N,s[3]=0,s[4]=(d-w)*P,s[5]=(1-(p+u))*P,s[6]=(m+T)*P,s[7]=0,s[8]=(g+A)*I,s[9]=(m-T)*I,s[10]=(1-(p+S))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Pi.set(s[0],s[1],s[2]).length();const a=Pi.set(s[4],s[5],s[6]).length(),o=Pi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],xn.copy(this);const c=1/r,h=1/a,f=1/o;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=f,xn.elements[9]*=f,xn.elements[10]*=f,t.setFromRotationMatrix(xn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Dn,l=!1){const c=this.elements,h=2*r/(t-e),f=2*r/(i-s),p=(t+e)/(t-e),d=(i+s)/(i-s);let g,S;if(l)g=r/(a-r),S=a*r/(a-r);else if(o===Dn)g=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===or)g=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Dn,l=!1){const c=this.elements,h=2/(t-e),f=2/(i-s),p=-(t+e)/(t-e),d=-(i+s)/(i-s);let g,S;if(l)g=1/(a-r),S=a/(a-r);else if(o===Dn)g=-2/(a-r),S=-(a+r)/(a-r);else if(o===or)g=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Pi=new B,xn=new Pt,fh=new B(0,0,0),dh=new B(1,1,1),Yn=new B,Us=new B,un=new B,yo=new Pt,bo=new bs;class Cn{constructor(e=0,t=0,i=0,s=Cn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],p=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yo,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bo.setFromEuler(this),this.setFromQuaternion(bo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cn.DEFAULT_ORDER="XYZ";class Nl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ph=0;const wo=new B,Di=new bs,Nn=new Pt,Ns=new B,rs=new B,mh=new B,gh=new bs,Eo=new B(1,0,0),To=new B(0,1,0),Ao=new B(0,0,1),Ro={type:"added"},_h={type:"removed"},Li={type:"childadded",child:null},Er={type:"childremoved",child:null};class kt extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ph++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kt.DEFAULT_UP.clone();const e=new B,t=new Cn,i=new bs,s=new B(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pt},normalMatrix:{value:new st}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.multiply(Di),this}rotateOnWorldAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.premultiply(Di),this}rotateX(e){return this.rotateOnAxis(Eo,e)}rotateY(e){return this.rotateOnAxis(To,e)}rotateZ(e){return this.rotateOnAxis(Ao,e)}translateOnAxis(e,t){return wo.copy(e).applyQuaternion(this.quaternion),this.position.add(wo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eo,e)}translateY(e){return this.translateOnAxis(To,e)}translateZ(e){return this.translateOnAxis(Ao,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ns.copy(e):Ns.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(rs,Ns,this.up):Nn.lookAt(Ns,rs,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),Di.setFromRotationMatrix(Nn),this.quaternion.premultiply(Di.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ro),Li.child=e,this.dispatchEvent(Li),Li.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_h),Er.child=e,this.dispatchEvent(Er),Er.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ro),Li.child=e,this.dispatchEvent(Li),Li.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,e,mh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,gh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),p=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}kt.DEFAULT_UP=new B(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yn=new B,Fn=new B,Tr=new B,On=new B,Ii=new B,Ui=new B,Co=new B,Ar=new B,Rr=new B,Cr=new B,Pr=new Ft,Dr=new Ft,Lr=new Ft;class bn{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),yn.subVectors(e,t),s.cross(yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){yn.subVectors(s,t),Fn.subVectors(i,t),Tr.subVectors(e,t);const a=yn.dot(yn),o=yn.dot(Fn),l=yn.dot(Tr),c=Fn.dot(Fn),h=Fn.dot(Tr),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const p=1/f,d=(c*l-o*h)*p,g=(a*h-o*l)*p;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,On.x),l.addScaledVector(a,On.y),l.addScaledVector(o,On.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Pr.setScalar(0),Dr.setScalar(0),Lr.setScalar(0),Pr.fromBufferAttribute(e,t),Dr.fromBufferAttribute(e,i),Lr.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Pr,r.x),a.addScaledVector(Dr,r.y),a.addScaledVector(Lr,r.z),a}static isFrontFacing(e,t,i,s){return yn.subVectors(i,t),Fn.subVectors(e,t),yn.cross(Fn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),yn.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return bn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Ii.subVectors(s,i),Ui.subVectors(r,i),Ar.subVectors(e,i);const l=Ii.dot(Ar),c=Ui.dot(Ar);if(l<=0&&c<=0)return t.copy(i);Rr.subVectors(e,s);const h=Ii.dot(Rr),f=Ui.dot(Rr);if(h>=0&&f<=h)return t.copy(s);const p=l*f-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Ii,a);Cr.subVectors(e,r);const d=Ii.dot(Cr),g=Ui.dot(Cr);if(g>=0&&d<=g)return t.copy(r);const S=d*c-l*g;if(S<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Ui,o);const m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return Co.subVectors(r,s),o=(f-h)/(f-h+(d-g)),t.copy(s).addScaledVector(Co,o);const u=1/(m+S+p);return a=S*u,o=p*u,t.copy(i).addScaledVector(Ii,a).addScaledVector(Ui,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Fl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},Fs={h:0,s:0,l:0};function Ir(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ve{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=vt.workingColorSpace){if(e=Qa(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ir(a,r,e+1/3),this.g=Ir(a,r,e),this.b=Ir(a,r,e-1/3)}return vt.colorSpaceToWorking(this,s),this}setStyle(e,t=on){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){const i=Fl[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vn(e.r),this.g=Vn(e.g),this.b=Vn(e.b),this}copyLinearToSRGB(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return vt.workingToColorSpace(Kt.copy(this),e),Math.round(ht(Kt.r*255,0,255))*65536+Math.round(ht(Kt.g*255,0,255))*256+Math.round(ht(Kt.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(Kt.copy(this),t);const i=Kt.r,s=Kt.g,r=Kt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=on){vt.workingToColorSpace(Kt.copy(this),e);const t=Kt.r,i=Kt.g,s=Kt.b;return e!==on?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Kn),this.setHSL(Kn.h+e,Kn.s+t,Kn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Kn),e.getHSL(Fs);const i=fs(Kn.h,Fs.h,t),s=fs(Kn.s,Fs.s,t),r=fs(Kn.l,Fs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Kt=new ve;ve.NAMES=Fl;let vh=0;class ii extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=es(),this.name="",this.type="Material",this.blending=Si,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qr,this.blendDst=ea,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=po,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ei,this.stencilZFail=Ei,this.stencilZPass=Ei,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Si&&(i.blending=this.blending),this.side!==Qn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Qr&&(i.blendSrc=this.blendSrc),this.blendDst!==ea&&(i.blendDst=this.blendDst),this.blendEquation!==mi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==qi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==po&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ei&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ei&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ei&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class dt extends ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ot=new B,Os=new je;let Sh=0;class Sn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=mo,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Os.fromBufferAttribute(this,t),Os.applyMatrix3(e),this.setXY(t,Os.x,Os.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ki(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Jt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ki(t,this.array)),t}setX(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ki(t,this.array)),t}setY(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ki(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ki(t,this.array)),t}setW(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),i=Jt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),i=Jt(i,this.array),s=Jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),i=Jt(i,this.array),s=Jt(s,this.array),r=Jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==mo&&(e.usage=this.usage),e}}class Ol extends Sn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Bl extends Sn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class It extends Sn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Mh=0;const gn=new Pt,Ur=new kt,Ni=new B,fn=new ws,as=new ws,Vt=new B;class zt extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Il(e)?Bl:Ol)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new st().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,i){return gn.makeTranslation(e,t,i),this.applyMatrix4(gn),this}scale(e,t,i){return gn.makeScale(e,t,i),this.applyMatrix4(gn),this}lookAt(e){return Ur.lookAt(e),Ur.updateMatrix(),this.applyMatrix4(Ur.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new It(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ws);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Es);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const i=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];as.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(fn.min,as.min),fn.expandByPoint(Vt),Vt.addVectors(fn.max,as.max),fn.expandByPoint(Vt)):(fn.expandByPoint(as.min),fn.expandByPoint(as.max))}fn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Vt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Vt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Vt.fromBufferAttribute(o,c),l&&(Ni.fromBufferAttribute(e,c),Vt.add(Ni)),s=Math.max(s,i.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Sn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let H=0;H<i.count;H++)o[H]=new B,l[H]=new B;const c=new B,h=new B,f=new B,p=new je,d=new je,g=new je,S=new B,m=new B;function u(H,b,y){c.fromBufferAttribute(i,H),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,y),p.fromBufferAttribute(r,H),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.sub(c),f.sub(c),d.sub(p),g.sub(p);const R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(S.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(R),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),o[H].add(S),o[b].add(S),o[y].add(S),l[H].add(m),l[b].add(m),l[y].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let H=0,b=T.length;H<b;++H){const y=T[H],R=y.start,X=y.count;for(let Z=R,G=R+X;Z<G;Z+=3)u(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}const A=new B,w=new B,N=new B,P=new B;function I(H){N.fromBufferAttribute(s,H),P.copy(N);const b=o[H];A.copy(b),A.sub(N.multiplyScalar(N.dot(b))).normalize(),w.crossVectors(P,b);const R=w.dot(l[H])<0?-1:1;a.setXYZW(H,A.x,A.y,A.z,R)}for(let H=0,b=T.length;H<b;++H){const y=T[H],R=y.start,X=y.count;for(let Z=R,G=R+X;Z<G;Z+=3)I(e.getX(Z+0)),I(e.getX(Z+1)),I(e.getX(Z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Sn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);const s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,f=new B;if(e)for(let p=0,d=e.count;p<d;p+=3){const g=e.getX(p+0),S=e.getX(p+1),m=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,d=t.count;p<d;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,f=o.normalized,p=new c.constructor(l.length*h);let d=0,g=0;for(let S=0,m=l.length;S<m;S++){o.isInterleavedBufferAttribute?d=l[S]*o.data.stride+o.offset:d=l[S]*h;for(let u=0;u<h;u++)p[g++]=c[d++]}return new Sn(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new zt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){const p=c[h],d=e(p,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){const d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],f=r[c];for(let p=0,d=f.length;p<d;p++)h.push(f[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Po=new Pt,li=new to,Bs=new Es,Do=new B,zs=new B,ks=new B,Hs=new B,Nr=new B,Gs=new B,Lo=new B,Vs=new B;class me extends kt{constructor(e=new zt,t=new dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Gs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],f=r[l];h!==0&&(Nr.fromBufferAttribute(f,e),a?Gs.addScaledVector(Nr,h):Gs.addScaledVector(Nr.sub(t),h))}t.add(Gs)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Bs.copy(i.boundingSphere),Bs.applyMatrix4(r),li.copy(e.ray).recast(e.near),!(Bs.containsPoint(li.origin)===!1&&(li.intersectSphere(Bs,Do)===null||li.origin.distanceToSquared(Do)>(e.far-e.near)**2))&&(Po.copy(r).invert(),li.copy(e.ray).applyMatrix4(Po),!(i.boundingBox!==null&&li.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,li)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,S=p.length;g<S;g++){const m=p[g],u=a[m.materialIndex],T=Math.max(m.start,d.start),A=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let w=T,N=A;w<N;w+=3){const P=o.getX(w),I=o.getX(w+1),H=o.getX(w+2);s=Ws(this,u,e,i,c,h,f,P,I,H),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),S=Math.min(o.count,d.start+d.count);for(let m=g,u=S;m<u;m+=3){const T=o.getX(m),A=o.getX(m+1),w=o.getX(m+2);s=Ws(this,a,e,i,c,h,f,T,A,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,S=p.length;g<S;g++){const m=p[g],u=a[m.materialIndex],T=Math.max(m.start,d.start),A=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let w=T,N=A;w<N;w+=3){const P=w,I=w+1,H=w+2;s=Ws(this,u,e,i,c,h,f,P,I,H),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),S=Math.min(l.count,d.start+d.count);for(let m=g,u=S;m<u;m+=3){const T=m,A=m+1,w=m+2;s=Ws(this,a,e,i,c,h,f,T,A,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function xh(n,e,t,i,s,r,a,o){let l;if(e.side===tn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Qn,o),l===null)return null;Vs.copy(o),Vs.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Vs);return c<t.near||c>t.far?null:{distance:c,point:Vs.clone(),object:n}}function Ws(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,zs),n.getVertexPosition(l,ks),n.getVertexPosition(c,Hs);const h=xh(n,e,t,i,zs,ks,Hs,Lo);if(h){const f=new B;bn.getBarycoord(Lo,zs,ks,Hs,f),s&&(h.uv=bn.getInterpolatedAttribute(s,o,l,c,f,new je)),r&&(h.uv1=bn.getInterpolatedAttribute(r,o,l,c,f,new je)),a&&(h.normal=bn.getInterpolatedAttribute(a,o,l,c,f,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const p={a:o,b:l,c,normal:new B,materialIndex:0};bn.getNormal(zs,ks,Hs,p.normal),h.face=p,h.barycoord=f}return h}class wn extends zt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],f=[];let p=0,d=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(f,2));function g(S,m,u,T,A,w,N,P,I,H,b){const y=w/I,R=N/H,X=w/2,Z=N/2,G=P/2,ne=I+1,ie=H+1;let le=0,Q=0;const ue=new B;for(let Ae=0;Ae<ie;Ae++){const W=Ae*R-Z;for(let _e=0;_e<ne;_e++){const Oe=_e*y-X;ue[S]=Oe*T,ue[m]=W*A,ue[u]=G,c.push(ue.x,ue.y,ue.z),ue[S]=0,ue[m]=0,ue[u]=P>0?1:-1,h.push(ue.x,ue.y,ue.z),f.push(_e/I),f.push(1-Ae/H),le+=1}}for(let Ae=0;Ae<H;Ae++)for(let W=0;W<I;W++){const _e=p+W+ne*Ae,Oe=p+W+ne*(Ae+1),Ne=p+(W+1)+ne*(Ae+1),We=p+(W+1)+ne*Ae;l.push(_e,Oe,We),l.push(Oe,Ne,We),Q+=6}o.addGroup(d,Q,b),d+=Q,p+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function $i(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Qt(n){const e={};for(let t=0;t<n.length;t++){const i=$i(n[t]);for(const s in i)e[s]=i[s]}return e}function yh(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function zl(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}const cr={clone:$i,merge:Qt};var bh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class en extends ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bh,this.fragmentShader=wh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$i(e.uniforms),this.uniformsGroups=yh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class kl extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Zn=new B,Io=new je,Uo=new je;class _n extends kl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(us*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zn.x,Zn.y).multiplyScalar(-e/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zn.x,Zn.y).multiplyScalar(-e/Zn.z)}getViewSize(e,t){return this.getViewBounds(e,Io,Uo),t.subVectors(Uo,Io)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(us*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Fi=-90,Oi=1;class Eh extends kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new _n(Fi,Oi,e,t);s.layers=this.layers,this.add(s);const r=new _n(Fi,Oi,e,t);r.layers=this.layers,this.add(r);const a=new _n(Fi,Oi,e,t);a.layers=this.layers,this.add(a);const o=new _n(Fi,Oi,e,t);o.layers=this.layers,this.add(o);const l=new _n(Fi,Oi,e,t);l.layers=this.layers,this.add(l);const c=new _n(Fi,Oi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Dn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===or)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const S=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=S,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(f,p,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Hl extends nn{constructor(e=[],t=Yi,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Th extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Hl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wn(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:$i(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:Hn});r.uniforms.tEquirect.value=t;const a=new me(s,r),o=t.minFilter;return t.minFilter===$n&&(t.minFilter=vn),new Eh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class ft extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ah={type:"move"};class Fr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const S of e.hand.values()){const m=t.getJointPose(S,i),u=this._getHandJoint(c,S);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&p>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ah)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ft;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class no{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ve(e),this.density=t}clone(){return new no(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Rh extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Or=new B,Ch=new B,Ph=new st;class di{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Or.subVectors(i,t).cross(Ch.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Or),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Ph.getNormalMatrix(e),s=this.coplanarPoint(Or).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ci=new Es,Dh=new je(.5,.5),Xs=new B;class io{constructor(e=new di,t=new di,i=new di,s=new di,r=new di,a=new di){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Dn,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],p=r[6],d=r[7],g=r[8],S=r[9],m=r[10],u=r[11],T=r[12],A=r[13],w=r[14],N=r[15];if(s[0].setComponents(c-a,d-h,u-g,N-T).normalize(),s[1].setComponents(c+a,d+h,u+g,N+T).normalize(),s[2].setComponents(c+o,d+f,u+S,N+A).normalize(),s[3].setComponents(c-o,d-f,u-S,N-A).normalize(),i)s[4].setComponents(l,p,m,w).normalize(),s[5].setComponents(c-l,d-p,u-m,N-w).normalize();else if(s[4].setComponents(c-l,d-p,u-m,N-w).normalize(),t===Dn)s[5].setComponents(c+l,d+p,u+m,N+w).normalize();else if(t===or)s[5].setComponents(l,p,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(e){ci.center.set(0,0,0);const t=Dh.distanceTo(e.center);return ci.radius=.7071067811865476+t,ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Xs.x=s.normal.x>0?e.max.x:e.min.x,Xs.y=s.normal.y>0?e.max.y:e.min.y,Xs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Hi extends ii{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const hr=new B,ur=new B,No=new Pt,os=new to,qs=new Es,Br=new B,Fo=new B;class cs extends kt{constructor(e=new zt,t=new Hi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)hr.fromBufferAttribute(t,s-1),ur.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=hr.distanceTo(ur);e.setAttribute("lineDistance",new It(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qs.copy(i.boundingSphere),qs.applyMatrix4(s),qs.radius+=r,e.ray.intersectsSphere(qs)===!1)return;No.copy(s).invert(),os.copy(e.ray).applyMatrix4(No);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let S=d,m=g-1;S<m;S+=c){const u=h.getX(S),T=h.getX(S+1),A=Ys(this,e,os,l,u,T,S);A&&t.push(A)}if(this.isLineLoop){const S=h.getX(g-1),m=h.getX(d),u=Ys(this,e,os,l,S,m,g-1);u&&t.push(u)}}else{const d=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let S=d,m=g-1;S<m;S+=c){const u=Ys(this,e,os,l,S,S+1,S);u&&t.push(u)}if(this.isLineLoop){const S=Ys(this,e,os,l,g-1,d,g-1);S&&t.push(S)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ys(n,e,t,i,s,r,a){const o=n.geometry.attributes.position;if(hr.fromBufferAttribute(o,s),ur.fromBufferAttribute(o,r),t.distanceSqToSegment(hr,ur,Br,Fo)>i)return;Br.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Br);if(!(c<e.near||c>e.far))return{distance:c,point:Fo.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const Oo=new B,Bo=new B;class Lh extends cs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Oo.fromBufferAttribute(t,s),Bo.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Oo.distanceTo(Bo);e.setAttribute("lineDistance",new It(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Gl extends ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const zo=new Pt,za=new to,Ks=new Es,Zs=new B;class Ih extends kt{constructor(e=new zt,t=new Gl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ks.copy(i.boundingSphere),Ks.applyMatrix4(s),Ks.radius+=r,e.ray.intersectsSphere(Ks)===!1)return;zo.copy(s).invert(),za.copy(e.ray).applyMatrix4(zo);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){const p=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=p,S=d;g<S;g++){const m=c.getX(g);Zs.fromBufferAttribute(f,m),ko(Zs,m,l,s,e,t,this)}}else{const p=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=p,S=d;g<S;g++)Zs.fromBufferAttribute(f,g),ko(Zs,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ko(n,e,t,i,s,r,a){const o=za.distanceSqToPoint(n);if(o<t){const l=new B;za.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Uh extends nn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vl extends nn{constructor(e,t,i=xi,s,r,a,o=An,l=An,c,h=vs,f=1){if(h!==vs&&h!==Ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:t,depth:f};super(p,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new eo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Wl extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Wi extends zt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new B,h=new je;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=t;f++,p+=3){const d=i+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/e+1)/2,h.y=(a[p+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new It(a,3)),this.setAttribute("normal",new It(o,3)),this.setAttribute("uv",new It(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wi(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class qt extends zt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],p=[],d=[];let g=0;const S=[],m=i/2;let u=0;T(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new It(f,3)),this.setAttribute("normal",new It(p,3)),this.setAttribute("uv",new It(d,2));function T(){const w=new B,N=new B;let P=0;const I=(t-e)/i;for(let H=0;H<=r;H++){const b=[],y=H/r,R=y*(t-e)+e;for(let X=0;X<=s;X++){const Z=X/s,G=Z*l+o,ne=Math.sin(G),ie=Math.cos(G);N.x=R*ne,N.y=-y*i+m,N.z=R*ie,f.push(N.x,N.y,N.z),w.set(ne,I,ie).normalize(),p.push(w.x,w.y,w.z),d.push(Z,1-y),b.push(g++)}S.push(b)}for(let H=0;H<s;H++)for(let b=0;b<r;b++){const y=S[b][H],R=S[b+1][H],X=S[b+1][H+1],Z=S[b][H+1];(e>0||b!==0)&&(h.push(y,R,Z),P+=3),(t>0||b!==r-1)&&(h.push(R,X,Z),P+=3)}c.addGroup(u,P,0),u+=P}function A(w){const N=g,P=new je,I=new B;let H=0;const b=w===!0?e:t,y=w===!0?1:-1;for(let X=1;X<=s;X++)f.push(0,m*y,0),p.push(0,y,0),d.push(.5,.5),g++;const R=g;for(let X=0;X<=s;X++){const G=X/s*l+o,ne=Math.cos(G),ie=Math.sin(G);I.x=b*ie,I.y=m*y,I.z=b*ne,f.push(I.x,I.y,I.z),p.push(0,y,0),P.x=ne*.5+.5,P.y=ie*.5*y+.5,d.push(P.x,P.y),g++}for(let X=0;X<s;X++){const Z=N+X,G=R+X;w===!0?h.push(G,G+1,Z):h.push(G+1,G,Z),H+=3}c.addGroup(u,H,w===!0?1:2),u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ji extends qt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ji(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Nh{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const h=i[s],p=i[s+1]-h,d=(a-h)/p;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new je:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new B,s=[],r=[],a=[],o=new B,l=new Pt;for(let d=0;d<=e;d++){const g=d/e;s[d]=this.getTangentAt(g,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),p<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ht(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ht(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function Fh(n,e){const t=1-n;return t*t*e}function Oh(n,e){return 2*(1-n)*n*e}function Bh(n,e){return n*n*e}function zr(n,e,t,i){return Fh(n,e)+Oh(n,t)+Bh(n,i)}class zh extends Nh{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(zr(e,s.x,r.x,a.x),zr(e,s.y,r.y,a.y),zr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ct extends zt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=e/o,p=t/l,d=[],g=[],S=[],m=[];for(let u=0;u<h;u++){const T=u*p-a;for(let A=0;A<c;A++){const w=A*f-r;g.push(w,-T,0),S.push(0,0,1),m.push(A/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let T=0;T<o;T++){const A=T+c*u,w=T+c*(u+1),N=T+1+c*(u+1),P=T+1+c*u;d.push(A,w,P),d.push(w,N,P)}this.setIndex(d),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(S,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ct(e.width,e.height,e.widthSegments,e.heightSegments)}}class _t extends zt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],f=new B,p=new B,d=[],g=[],S=[],m=[];for(let u=0;u<=i;u++){const T=[],A=u/i;let w=0;u===0&&a===0?w=.5/t:u===i&&l===Math.PI&&(w=-.5/t);for(let N=0;N<=t;N++){const P=N/t;f.x=-e*Math.cos(s+P*r)*Math.sin(a+A*o),f.y=e*Math.cos(a+A*o),f.z=e*Math.sin(s+P*r)*Math.sin(a+A*o),g.push(f.x,f.y,f.z),p.copy(f).normalize(),S.push(p.x,p.y,p.z),m.push(P+w,1-A),T.push(c++)}h.push(T)}for(let u=0;u<i;u++)for(let T=0;T<t;T++){const A=h[u][T+1],w=h[u][T],N=h[u+1][T],P=h[u+1][T+1];(u!==0||a>0)&&d.push(A,w,P),(u!==i-1||l<Math.PI)&&d.push(w,N,P)}this.setIndex(d),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(S,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class so extends zt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new B,f=new B,p=new B;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){const S=g/s*r,m=d/i*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(S),f.y=(e+t*Math.cos(m))*Math.sin(S),f.z=t*Math.sin(m),o.push(f.x,f.y,f.z),h.x=e*Math.cos(S),h.y=e*Math.sin(S),p.subVectors(f,h).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){const S=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,u=(s+1)*(d-1)+g,T=(s+1)*d+g;a.push(S,m,T),a.push(m,u,T)}this.setIndex(a),this.setAttribute("position",new It(o,3)),this.setAttribute("normal",new It(l,3)),this.setAttribute("uv",new It(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new so(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class hi extends ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ja,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Zt extends ii{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ja,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class kh extends ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Hh extends ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Xl extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Gh extends Xl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const kr=new Pt,Ho=new B,Go=new B;class Vh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new io,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Ho.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ho),Go.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Go),t.updateMatrixWorld(),kr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kr,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(kr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class ro extends kl{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Wh extends Vh{constructor(){super(new ro(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Vo extends Xl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new Wh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Xh extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class qh{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Wo(n,e,t,i){const s=Yh(i);switch(t){case Rl:return n*e;case Pl:return n*e/s.components*s.byteLength;case Za:return n*e/s.components*s.byteLength;case Dl:return n*e*2/s.components*s.byteLength;case $a:return n*e*2/s.components*s.byteLength;case Cl:return n*e*3/s.components*s.byteLength;case Tn:return n*e*4/s.components*s.byteLength;case ja:return n*e*4/s.components*s.byteLength;case er:case tr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case nr:case ir:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fa:case pa:return Math.max(n,16)*Math.max(e,8)/4;case ua:case da:return Math.max(n,8)*Math.max(e,8)/2;case ma:case ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sa:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ma:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case xa:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ya:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ba:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case wa:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ea:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ta:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ra:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ca:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Pa:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Da:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case La:case Ia:case Ua:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Na:case Fa:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Oa:case Ba:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yh(n){switch(n){case Ln:case wl:return{byteLength:1,components:1};case gs:case El:case Gn:return{byteLength:2,components:1};case Ya:case Ka:return{byteLength:2,components:4};case xi:case qa:case kn:return{byteLength:4,components:1};case Tl:case Al:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wa);function ql(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Kh(n){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,f=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){const h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<f.length;d++){const g=f[p],S=f[d];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++p,f[p]=S)}f.length=p+1;for(let d=0,g=f.length;d<g;d++){const S=f[d];n.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Zh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$h=`#ifdef USE_ALPHAHASH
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
#endif`,jh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tu=`#ifdef USE_AOMAP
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
#endif`,nu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,iu=`#ifdef USE_BATCHING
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
#endif`,su=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ru=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,au=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ou=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lu=`#ifdef USE_IRIDESCENCE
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
#endif`,cu=`#ifdef USE_BUMPMAP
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
#endif`,hu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,du=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_u=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vu=`#define PI 3.141592653589793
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
} // validated`,Su=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mu=`vec3 transformedNormal = objectNormal;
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
#endif`,xu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Au=`#ifdef USE_ENVMAP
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
#endif`,Ru=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cu=`#ifdef USE_ENVMAP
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
#endif`,Pu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Du=`#ifdef USE_ENVMAP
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
#endif`,Lu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Iu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fu=`#ifdef USE_GRADIENTMAP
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
}`,Ou=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ku=`uniform bool receiveShadow;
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
#endif`,Hu=`#ifdef USE_ENVMAP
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
#endif`,Gu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qu=`PhysicalMaterial material;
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
#endif`,Yu=`struct PhysicalMaterial {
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
}`,Ku=`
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
#endif`,Zu=`#if defined( RE_IndirectDiffuse )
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
#endif`,$u=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ju=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ju=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ef=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rf=`#if defined( USE_POINTS_UV )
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
#endif`,af=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,of=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uf=`#ifdef USE_MORPHTARGETS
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
#endif`,ff=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,df=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_f=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vf=`#ifdef USE_NORMALMAP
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
#endif`,Sf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ef=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Af=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Df=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,If=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Uf=`float getShadowMask() {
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
}`,Nf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ff=`#ifdef USE_SKINNING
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
#endif`,Of=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bf=`#ifdef USE_SKINNING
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
#endif`,zf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vf=`#ifdef USE_TRANSMISSION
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
#endif`,Wf=`#ifdef USE_TRANSMISSION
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
#endif`,Xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Zf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$f=`uniform sampler2D t2D;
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
}`,jf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ed=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,td=`#include <common>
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
}`,nd=`#if DEPTH_PACKING == 3200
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
}`,id=`#define DISTANCE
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
}`,sd=`#define DISTANCE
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
}`,rd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ad=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,od=`uniform float scale;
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
}`,ld=`uniform vec3 diffuse;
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
}`,cd=`#include <common>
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
}`,hd=`uniform vec3 diffuse;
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
}`,ud=`#define LAMBERT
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
}`,fd=`#define LAMBERT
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
}`,dd=`#define MATCAP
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
}`,pd=`#define MATCAP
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
}`,md=`#define NORMAL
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
}`,gd=`#define NORMAL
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
}`,_d=`#define PHONG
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
}`,vd=`#define PHONG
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
}`,Sd=`#define STANDARD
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
}`,Md=`#define STANDARD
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
}`,xd=`#define TOON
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
}`,yd=`#define TOON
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
}`,bd=`uniform float size;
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
}`,wd=`uniform vec3 diffuse;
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
}`,Ed=`#include <common>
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
}`,Td=`uniform vec3 color;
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
}`,Ad=`uniform float rotation;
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
}`,Rd=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:Zh,alphahash_pars_fragment:$h,alphamap_fragment:jh,alphamap_pars_fragment:Jh,alphatest_fragment:Qh,alphatest_pars_fragment:eu,aomap_fragment:tu,aomap_pars_fragment:nu,batching_pars_vertex:iu,batching_vertex:su,begin_vertex:ru,beginnormal_vertex:au,bsdfs:ou,iridescence_fragment:lu,bumpmap_pars_fragment:cu,clipping_planes_fragment:hu,clipping_planes_pars_fragment:uu,clipping_planes_pars_vertex:fu,clipping_planes_vertex:du,color_fragment:pu,color_pars_fragment:mu,color_pars_vertex:gu,color_vertex:_u,common:vu,cube_uv_reflection_fragment:Su,defaultnormal_vertex:Mu,displacementmap_pars_vertex:xu,displacementmap_vertex:yu,emissivemap_fragment:bu,emissivemap_pars_fragment:wu,colorspace_fragment:Eu,colorspace_pars_fragment:Tu,envmap_fragment:Au,envmap_common_pars_fragment:Ru,envmap_pars_fragment:Cu,envmap_pars_vertex:Pu,envmap_physical_pars_fragment:Hu,envmap_vertex:Du,fog_vertex:Lu,fog_pars_vertex:Iu,fog_fragment:Uu,fog_pars_fragment:Nu,gradientmap_pars_fragment:Fu,lightmap_pars_fragment:Ou,lights_lambert_fragment:Bu,lights_lambert_pars_fragment:zu,lights_pars_begin:ku,lights_toon_fragment:Gu,lights_toon_pars_fragment:Vu,lights_phong_fragment:Wu,lights_phong_pars_fragment:Xu,lights_physical_fragment:qu,lights_physical_pars_fragment:Yu,lights_fragment_begin:Ku,lights_fragment_maps:Zu,lights_fragment_end:$u,logdepthbuf_fragment:ju,logdepthbuf_pars_fragment:Ju,logdepthbuf_pars_vertex:Qu,logdepthbuf_vertex:ef,map_fragment:tf,map_pars_fragment:nf,map_particle_fragment:sf,map_particle_pars_fragment:rf,metalnessmap_fragment:af,metalnessmap_pars_fragment:of,morphinstance_vertex:lf,morphcolor_vertex:cf,morphnormal_vertex:hf,morphtarget_pars_vertex:uf,morphtarget_vertex:ff,normal_fragment_begin:df,normal_fragment_maps:pf,normal_pars_fragment:mf,normal_pars_vertex:gf,normal_vertex:_f,normalmap_pars_fragment:vf,clearcoat_normal_fragment_begin:Sf,clearcoat_normal_fragment_maps:Mf,clearcoat_pars_fragment:xf,iridescence_pars_fragment:yf,opaque_fragment:bf,packing:wf,premultiplied_alpha_fragment:Ef,project_vertex:Tf,dithering_fragment:Af,dithering_pars_fragment:Rf,roughnessmap_fragment:Cf,roughnessmap_pars_fragment:Pf,shadowmap_pars_fragment:Df,shadowmap_pars_vertex:Lf,shadowmap_vertex:If,shadowmask_pars_fragment:Uf,skinbase_vertex:Nf,skinning_pars_vertex:Ff,skinning_vertex:Of,skinnormal_vertex:Bf,specularmap_fragment:zf,specularmap_pars_fragment:kf,tonemapping_fragment:Hf,tonemapping_pars_fragment:Gf,transmission_fragment:Vf,transmission_pars_fragment:Wf,uv_pars_fragment:Xf,uv_pars_vertex:qf,uv_vertex:Yf,worldpos_vertex:Kf,background_vert:Zf,background_frag:$f,backgroundCube_vert:jf,backgroundCube_frag:Jf,cube_vert:Qf,cube_frag:ed,depth_vert:td,depth_frag:nd,distanceRGBA_vert:id,distanceRGBA_frag:sd,equirect_vert:rd,equirect_frag:ad,linedashed_vert:od,linedashed_frag:ld,meshbasic_vert:cd,meshbasic_frag:hd,meshlambert_vert:ud,meshlambert_frag:fd,meshmatcap_vert:dd,meshmatcap_frag:pd,meshnormal_vert:md,meshnormal_frag:gd,meshphong_vert:_d,meshphong_frag:vd,meshphysical_vert:Sd,meshphysical_frag:Md,meshtoon_vert:xd,meshtoon_frag:yd,points_vert:bd,points_frag:wd,shadow_vert:Ed,shadow_frag:Td,sprite_vert:Ad,sprite_frag:Rd},Te={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Pn={basic:{uniforms:Qt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Qt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ve(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Qt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Qt([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Qt([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new ve(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Qt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Qt([Te.points,Te.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Qt([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Qt([Te.common,Te.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Qt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Qt([Te.sprite,Te.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:Qt([Te.common,Te.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:Qt([Te.lights,Te.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Pn.physical={uniforms:Qt([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const $s={r:0,b:0,g:0},ui=new Cn,Cd=new Pt;function Pd(n,e,t,i,s,r,a){const o=new ve(0);let l=r===!0?0:1,c,h,f=null,p=0,d=null;function g(A){let w=A.isScene===!0?A.background:null;return w&&w.isTexture&&(w=(A.backgroundBlurriness>0?t:e).get(w)),w}function S(A){let w=!1;const N=g(A);N===null?u(o,l):N&&N.isColor&&(u(N,1),w=!0);const P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(A,w){const N=g(w);N&&(N.isCubeTexture||N.mapping===fr)?(h===void 0&&(h=new me(new wn(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:$i(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,I,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ui.copy(w.backgroundRotation),ui.x*=-1,ui.y*=-1,ui.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),h.material.uniforms.envMap.value=N,h.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Cd.makeRotationFromEuler(ui)),h.material.toneMapped=vt.getTransfer(N.colorSpace)!==bt,(f!==N||p!==N.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=N,p=N.version,d=n.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):N&&N.isTexture&&(c===void 0&&(c=new me(new Ct(2,2),new en({name:"BackgroundMaterial",uniforms:$i(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=N,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=vt.getTransfer(N.colorSpace)!==bt,N.matrixAutoUpdate===!0&&N.updateMatrix(),c.material.uniforms.uvTransform.value.copy(N.matrix),(f!==N||p!==N.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=N,p=N.version,d=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function u(A,w){A.getRGB($s,zl(n)),i.buffers.color.setClear($s.r,$s.g,$s.b,w,a)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(A,w=1){o.set(A),l=w,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,u(o,l)},render:S,addToRenderList:m,dispose:T}}function Dd(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null);let r=s,a=!1;function o(y,R,X,Z,G){let ne=!1;const ie=f(Z,X,R);r!==ie&&(r=ie,c(r.object)),ne=d(y,Z,X,G),ne&&g(y,Z,X,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(ne||a)&&(a=!1,w(y,R,X,Z),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function f(y,R,X){const Z=X.wireframe===!0;let G=i[y.id];G===void 0&&(G={},i[y.id]=G);let ne=G[R.id];ne===void 0&&(ne={},G[R.id]=ne);let ie=ne[Z];return ie===void 0&&(ie=p(l()),ne[Z]=ie),ie}function p(y){const R=[],X=[],Z=[];for(let G=0;G<t;G++)R[G]=0,X[G]=0,Z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:X,attributeDivisors:Z,object:y,attributes:{},index:null}}function d(y,R,X,Z){const G=r.attributes,ne=R.attributes;let ie=0;const le=X.getAttributes();for(const Q in le)if(le[Q].location>=0){const Ae=G[Q];let W=ne[Q];if(W===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(W=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(W=y.instanceColor)),Ae===void 0||Ae.attribute!==W||W&&Ae.data!==W.data)return!0;ie++}return r.attributesNum!==ie||r.index!==Z}function g(y,R,X,Z){const G={},ne=R.attributes;let ie=0;const le=X.getAttributes();for(const Q in le)if(le[Q].location>=0){let Ae=ne[Q];Ae===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(Ae=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(Ae=y.instanceColor));const W={};W.attribute=Ae,Ae&&Ae.data&&(W.data=Ae.data),G[Q]=W,ie++}r.attributes=G,r.attributesNum=ie,r.index=Z}function S(){const y=r.newAttributes;for(let R=0,X=y.length;R<X;R++)y[R]=0}function m(y){u(y,0)}function u(y,R){const X=r.newAttributes,Z=r.enabledAttributes,G=r.attributeDivisors;X[y]=1,Z[y]===0&&(n.enableVertexAttribArray(y),Z[y]=1),G[y]!==R&&(n.vertexAttribDivisor(y,R),G[y]=R)}function T(){const y=r.newAttributes,R=r.enabledAttributes;for(let X=0,Z=R.length;X<Z;X++)R[X]!==y[X]&&(n.disableVertexAttribArray(X),R[X]=0)}function A(y,R,X,Z,G,ne,ie){ie===!0?n.vertexAttribIPointer(y,R,X,G,ne):n.vertexAttribPointer(y,R,X,Z,G,ne)}function w(y,R,X,Z){S();const G=Z.attributes,ne=X.getAttributes(),ie=R.defaultAttributeValues;for(const le in ne){const Q=ne[le];if(Q.location>=0){let ue=G[le];if(ue===void 0&&(le==="instanceMatrix"&&y.instanceMatrix&&(ue=y.instanceMatrix),le==="instanceColor"&&y.instanceColor&&(ue=y.instanceColor)),ue!==void 0){const Ae=ue.normalized,W=ue.itemSize,_e=e.get(ue);if(_e===void 0)continue;const Oe=_e.buffer,Ne=_e.type,We=_e.bytesPerElement,j=Ne===n.INT||Ne===n.UNSIGNED_INT||ue.gpuType===qa;if(ue.isInterleavedBufferAttribute){const ae=ue.data,ye=ae.stride,Ue=ue.offset;if(ae.isInstancedInterleavedBuffer){for(let be=0;be<Q.locationSize;be++)u(Q.location+be,ae.meshPerAttribute);y.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let be=0;be<Q.locationSize;be++)m(Q.location+be);n.bindBuffer(n.ARRAY_BUFFER,Oe);for(let be=0;be<Q.locationSize;be++)A(Q.location+be,W/Q.locationSize,Ne,Ae,ye*We,(Ue+W/Q.locationSize*be)*We,j)}else{if(ue.isInstancedBufferAttribute){for(let ae=0;ae<Q.locationSize;ae++)u(Q.location+ae,ue.meshPerAttribute);y.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ae=0;ae<Q.locationSize;ae++)m(Q.location+ae);n.bindBuffer(n.ARRAY_BUFFER,Oe);for(let ae=0;ae<Q.locationSize;ae++)A(Q.location+ae,W/Q.locationSize,Ne,Ae,W*We,W/Q.locationSize*ae*We,j)}}else if(ie!==void 0){const Ae=ie[le];if(Ae!==void 0)switch(Ae.length){case 2:n.vertexAttrib2fv(Q.location,Ae);break;case 3:n.vertexAttrib3fv(Q.location,Ae);break;case 4:n.vertexAttrib4fv(Q.location,Ae);break;default:n.vertexAttrib1fv(Q.location,Ae)}}}}T()}function N(){H();for(const y in i){const R=i[y];for(const X in R){const Z=R[X];for(const G in Z)h(Z[G].object),delete Z[G];delete R[X]}delete i[y]}}function P(y){if(i[y.id]===void 0)return;const R=i[y.id];for(const X in R){const Z=R[X];for(const G in Z)h(Z[G].object),delete Z[G];delete R[X]}delete i[y.id]}function I(y){for(const R in i){const X=i[R];if(X[y.id]===void 0)continue;const Z=X[y.id];for(const G in Z)h(Z[G].object),delete Z[G];delete X[y.id]}}function H(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:H,resetDefaultState:b,dispose:N,releaseStatesOfGeometry:P,releaseStatesOfProgram:I,initAttributes:S,enableAttribute:m,disableUnusedAttributes:T}}function Ld(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function o(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];t.update(d,i,1)}function l(c,h,f,p){if(f===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],p[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,p,0,f);let g=0;for(let S=0;S<f;S++)g+=h[S]*p[S];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Id(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==Tn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){const H=I===Gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Ln&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==kn&&!H)}function l(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),N=g>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:T,maxVaryings:A,maxFragmentUniforms:w,vertexTextures:N,maxSamples:P}}function Ud(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new di,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const d=f.length!==0||p||i!==0||s;return s=p,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=h(f,p,0)},this.setState=function(f,p,d){const g=f.clippingPlanes,S=f.clipIntersection,m=f.clipShadows,u=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const T=r?0:i,A=T*4;let w=u.clippingState||null;l.value=w,w=h(g,p,A,d);for(let N=0;N!==A;++N)w[N]=t[N];u.clippingState=w,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,p,d,g){const S=f!==null?f.length:0;let m=null;if(S!==0){if(m=l.value,g!==!0||m===null){const u=d+S*4,T=p.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<u)&&(m=new Float32Array(u));for(let A=0,w=d;A!==S;++A,w+=4)a.copy(f[A]).applyMatrix4(T,o),a.normal.toArray(m,w),m[w+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}function Nd(n){let e=new WeakMap;function t(a,o){return o===la?a.mapping=Yi:o===ca&&(a.mapping=Ki),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===la||o===ca)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Th(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const Gi=4,Xo=[.125,.215,.35,.446,.526,.582],gi=20,Hr=new ro,qo=new ve;let Gr=null,Vr=0,Wr=0,Xr=!1;const pi=(1+Math.sqrt(5))/2,Bi=1/pi,Yo=[new B(-pi,Bi,0),new B(pi,Bi,0),new B(-Bi,0,pi),new B(Bi,0,pi),new B(0,pi,-Bi),new B(0,pi,Bi),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Fd=new B;class Ko{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=Fd}=r;Gr=this._renderer.getRenderTarget(),Vr=this._renderer.getActiveCubeFace(),Wr=this._renderer.getActiveMipmapLevel(),Xr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$o(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Gr,Vr,Wr),this._renderer.xr.enabled=Xr,e.scissorTest=!1,js(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Yi||e.mapping===Ki?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Gr=this._renderer.getRenderTarget(),Vr=this._renderer.getActiveCubeFace(),Wr=this._renderer.getActiveMipmapLevel(),Xr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:Gn,format:Tn,colorSpace:Zi,depthBuffer:!1},s=Zo(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zo(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Od(r)),this._blurMaterial=Bd(r,e,t)}return s}_compileMaterial(e){const t=new me(this._lodPlanes[0],e);this._renderer.compile(t,Hr)}_sceneToCubeUV(e,t,i,s,r){const l=new _n(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,d=f.toneMapping;f.getClearColor(qo),f.toneMapping=Jn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const S=new dt({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new me(new wn,S);let u=!1;const T=e.background;T?T.isColor&&(S.color.copy(T),e.background=null,u=!0):(S.color.copy(qo),u=!0);for(let A=0;A<6;A++){const w=A%3;w===0?(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[A],r.y,r.z)):w===1?(l.up.set(0,0,c[A]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[A],r.z)):(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[A]));const N=this._cubeSize;js(s,w*N,A>2?N:0,N,N),f.setRenderTarget(s),u&&f.render(m,l),f.render(e,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=p,e.background=T}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Yi||e.mapping===Ki;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$o());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new me(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;js(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Hr)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Yo[(s-r-1)%Yo.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new me(this._lodPlanes[s],c),p=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*gi-1),S=r/g,m=isFinite(r)?1+Math.floor(h*S):gi;m>gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gi}`);const u=[];let T=0;for(let I=0;I<gi;++I){const H=I/S,b=Math.exp(-H*H/2);u.push(b),I===0?T+=b:I<m&&(T+=2*b)}for(let I=0;I<u.length;I++)u[I]=u[I]/T;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=u,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:A}=this;p.dTheta.value=g,p.mipInt.value=A-i;const w=this._sizeLods[s],N=3*w*(s>A-Gi?s-A+Gi:0),P=4*(this._cubeSize-w);js(t,N,P,3*w,2*w),l.setRenderTarget(t),l.render(f,Hr)}}function Od(n){const e=[],t=[],i=[];let s=n;const r=n-Gi+1+Xo.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Gi?l=Xo[a-n+Gi-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,f=1+c,p=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,S=3,m=2,u=1,T=new Float32Array(S*g*d),A=new Float32Array(m*g*d),w=new Float32Array(u*g*d);for(let P=0;P<d;P++){const I=P%3*2/3-1,H=P>2?0:-1,b=[I,H,0,I+2/3,H,0,I+2/3,H+1,0,I,H,0,I+2/3,H+1,0,I,H+1,0];T.set(b,S*g*P),A.set(p,m*g*P);const y=[P,P,P,P,P,P];w.set(y,u*g*P)}const N=new zt;N.setAttribute("position",new Sn(T,S)),N.setAttribute("uv",new Sn(A,m)),N.setAttribute("faceIndex",new Sn(w,u)),e.push(N),s>Gi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Zo(n,e,t){const i=new Rn(n,e,t);return i.texture.mapping=fr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function js(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Bd(n,e,t){const i=new Float32Array(gi),s=new B(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:gi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ao(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function $o(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ao(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function jo(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ao(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function ao(){return`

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
	`}function zd(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===la||l===ca,h=l===Yi||l===Ki;if(c||h){let f=e.get(o);const p=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new Ko(n)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Ko(n)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function kd(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&ys("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Hd(n,e,t,i){const s={},r=new WeakMap;function a(f){const p=f.target;p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id];const d=r.get(p);d&&(e.remove(d),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(f,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,t.memory.geometries++),p}function l(f){const p=f.attributes;for(const d in p)e.update(p[d],n.ARRAY_BUFFER)}function c(f){const p=[],d=f.index,g=f.attributes.position;let S=0;if(d!==null){const T=d.array;S=d.version;for(let A=0,w=T.length;A<w;A+=3){const N=T[A+0],P=T[A+1],I=T[A+2];p.push(N,P,P,I,I,N)}}else if(g!==void 0){const T=g.array;S=g.version;for(let A=0,w=T.length/3-1;A<w;A+=3){const N=A+0,P=A+1,I=A+2;p.push(N,P,P,I,I,N)}}else return;const m=new(Il(p)?Bl:Ol)(p,1);m.version=S;const u=r.get(f);u&&e.remove(u),r.set(f,m)}function h(f){const p=r.get(f);if(p){const d=f.index;d!==null&&p.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function Gd(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){n.drawElements(i,d,r,p*a),t.update(d,i,1)}function c(p,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,p*a,g),t.update(d,i,g))}function h(p,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,g);let m=0;for(let u=0;u<g;u++)m+=d[u];t.update(m,i,1)}function f(p,d,g,S){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<p.length;u++)c(p[u]/a,d[u],S[u]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,p,0,S,0,g);let u=0;for(let T=0;T<g;T++)u+=d[T]*S[T];t.update(u,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Vd(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Wd(n,e,t){const i=new WeakMap,s=new Ft;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let p=i.get(o);if(p===void 0||p.count!==f){let y=function(){H.dispose(),i.delete(o),o.removeEventListener("dispose",y)};var d=y;p!==void 0&&p.texture.dispose();const g=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],T=o.morphAttributes.normal||[],A=o.morphAttributes.color||[];let w=0;g===!0&&(w=1),S===!0&&(w=2),m===!0&&(w=3);let N=o.attributes.position.count*w,P=1;N>e.maxTextureSize&&(P=Math.ceil(N/e.maxTextureSize),N=e.maxTextureSize);const I=new Float32Array(N*P*4*f),H=new Ul(I,N,P,f);H.type=kn,H.needsUpdate=!0;const b=w*4;for(let R=0;R<f;R++){const X=u[R],Z=T[R],G=A[R],ne=N*P*4*R;for(let ie=0;ie<X.count;ie++){const le=ie*b;g===!0&&(s.fromBufferAttribute(X,ie),I[ne+le+0]=s.x,I[ne+le+1]=s.y,I[ne+le+2]=s.z,I[ne+le+3]=0),S===!0&&(s.fromBufferAttribute(Z,ie),I[ne+le+4]=s.x,I[ne+le+5]=s.y,I[ne+le+6]=s.z,I[ne+le+7]=0),m===!0&&(s.fromBufferAttribute(G,ie),I[ne+le+8]=s.x,I[ne+le+9]=s.y,I[ne+le+10]=s.z,I[ne+le+11]=G.itemSize===4?s.w:1)}}p={count:f,texture:H,size:new je(N,P)},i.set(o,p),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const S=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",S),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function Xd(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const Yl=new nn,Jo=new Vl(1,1),Kl=new Ul,Zl=new hh,$l=new Hl,Qo=[],el=[],tl=new Float32Array(16),nl=new Float32Array(9),il=new Float32Array(4);function ts(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Qo[s];if(r===void 0&&(r=new Float32Array(s),Qo[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ht(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function dr(n,e){let t=el[e];t===void 0&&(t=new Int32Array(e),el[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function qd(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Yd(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2fv(this.addr,e),Gt(t,e)}}function Kd(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;n.uniform3fv(this.addr,e),Gt(t,e)}}function Zd(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4fv(this.addr,e),Gt(t,e)}}function $d(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,i))return;il.set(i),n.uniformMatrix2fv(this.addr,!1,il),Gt(t,i)}}function jd(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,i))return;nl.set(i),n.uniformMatrix3fv(this.addr,!1,nl),Gt(t,i)}}function Jd(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,i))return;tl.set(i),n.uniformMatrix4fv(this.addr,!1,tl),Gt(t,i)}}function Qd(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ep(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2iv(this.addr,e),Gt(t,e)}}function tp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3iv(this.addr,e),Gt(t,e)}}function np(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4iv(this.addr,e),Gt(t,e)}}function ip(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function sp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2uiv(this.addr,e),Gt(t,e)}}function rp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3uiv(this.addr,e),Gt(t,e)}}function ap(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4uiv(this.addr,e),Gt(t,e)}}function op(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Jo.compareFunction=Ll,r=Jo):r=Yl,t.setTexture2D(e||r,s)}function lp(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Zl,s)}function cp(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||$l,s)}function hp(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Kl,s)}function up(n){switch(n){case 5126:return qd;case 35664:return Yd;case 35665:return Kd;case 35666:return Zd;case 35674:return $d;case 35675:return jd;case 35676:return Jd;case 5124:case 35670:return Qd;case 35667:case 35671:return ep;case 35668:case 35672:return tp;case 35669:case 35673:return np;case 5125:return ip;case 36294:return sp;case 36295:return rp;case 36296:return ap;case 35678:case 36198:case 36298:case 36306:case 35682:return op;case 35679:case 36299:case 36307:return lp;case 35680:case 36300:case 36308:case 36293:return cp;case 36289:case 36303:case 36311:case 36292:return hp}}function fp(n,e){n.uniform1fv(this.addr,e)}function dp(n,e){const t=ts(e,this.size,2);n.uniform2fv(this.addr,t)}function pp(n,e){const t=ts(e,this.size,3);n.uniform3fv(this.addr,t)}function mp(n,e){const t=ts(e,this.size,4);n.uniform4fv(this.addr,t)}function gp(n,e){const t=ts(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function _p(n,e){const t=ts(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function vp(n,e){const t=ts(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Sp(n,e){n.uniform1iv(this.addr,e)}function Mp(n,e){n.uniform2iv(this.addr,e)}function xp(n,e){n.uniform3iv(this.addr,e)}function yp(n,e){n.uniform4iv(this.addr,e)}function bp(n,e){n.uniform1uiv(this.addr,e)}function wp(n,e){n.uniform2uiv(this.addr,e)}function Ep(n,e){n.uniform3uiv(this.addr,e)}function Tp(n,e){n.uniform4uiv(this.addr,e)}function Ap(n,e,t){const i=this.cache,s=e.length,r=dr(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Yl,r[a])}function Rp(n,e,t){const i=this.cache,s=e.length,r=dr(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Zl,r[a])}function Cp(n,e,t){const i=this.cache,s=e.length,r=dr(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||$l,r[a])}function Pp(n,e,t){const i=this.cache,s=e.length,r=dr(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Kl,r[a])}function Dp(n){switch(n){case 5126:return fp;case 35664:return dp;case 35665:return pp;case 35666:return mp;case 35674:return gp;case 35675:return _p;case 35676:return vp;case 5124:case 35670:return Sp;case 35667:case 35671:return Mp;case 35668:case 35672:return xp;case 35669:case 35673:return yp;case 5125:return bp;case 36294:return wp;case 36295:return Ep;case 36296:return Tp;case 35678:case 36198:case 36298:case 36306:case 35682:return Ap;case 35679:case 36299:case 36307:return Rp;case 35680:case 36300:case 36308:case 36293:return Cp;case 36289:case 36303:case 36311:case 36292:return Pp}}class Lp{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=up(t.type)}}class Ip{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Dp(t.type)}}class Up{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const qr=/(\w+)(\])?(\[|\.)?/g;function sl(n,e){n.seq.push(e),n.map[e.id]=e}function Np(n,e,t){const i=n.name,s=i.length;for(qr.lastIndex=0;;){const r=qr.exec(i),a=qr.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){sl(t,c===void 0?new Lp(o,n,e):new Ip(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Up(o),sl(t,f)),t=f}}}class sr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Np(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function rl(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Fp=37297;let Op=0;function Bp(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const al=new st;function zp(n){vt._getMatrix(al,vt.workingColorSpace,n);const e=`mat3( ${al.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(n)){case ar:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ol(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Bp(n.getShaderSource(e),o)}else return r}function kp(n,e){const t=zp(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Hp(n,e){let t;switch(e){case wc:t="Linear";break;case Ec:t="Reinhard";break;case Tc:t="Cineon";break;case yl:t="ACESFilmic";break;case Rc:t="AgX";break;case Cc:t="Neutral";break;case Ac:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Js=new B;function Gp(){vt.getLuminanceCoefficients(Js);const n=Js.x.toFixed(4),e=Js.y.toFixed(4),t=Js.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vp(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hs).join(`
`)}function Wp(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Xp(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function hs(n){return n!==""}function ll(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function cl(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const qp=/^[ \t]*#include +<([\w\d./]+)>/gm;function ka(n){return n.replace(qp,Kp)}const Yp=new Map;function Kp(n,e){let t=rt[e];if(t===void 0){const i=Yp.get(e);if(i!==void 0)t=rt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ka(t)}const Zp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hl(n){return n.replace(Zp,$p)}function $p(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ul(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function jp(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ml?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===xl?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Bn&&(e="SHADOWMAP_TYPE_VSM"),e}function Jp(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Yi:case Ki:e="ENVMAP_TYPE_CUBE";break;case fr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Qp(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ki&&(e="ENVMAP_MODE_REFRACTION"),e}function e0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Xa:e="ENVMAP_BLENDING_MULTIPLY";break;case yc:e="ENVMAP_BLENDING_MIX";break;case bc:e="ENVMAP_BLENDING_ADD";break}return e}function t0(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function n0(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=jp(t),c=Jp(t),h=Qp(t),f=e0(t),p=t0(t),d=Vp(t),g=Wp(r),S=s.createProgram();let m,u,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(hs).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(hs).join(`
`),u.length>0&&(u+=`
`)):(m=[ul(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hs).join(`
`),u=[ul(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?rt.tonemapping_pars_fragment:"",t.toneMapping!==Jn?Hp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,kp("linearToOutputTexel",t.outputColorSpace),Gp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hs).join(`
`)),a=ka(a),a=ll(a,t),a=cl(a,t),o=ka(o),o=ll(o,t),o=cl(o,t),a=hl(a),o=hl(o),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===go?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===go?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const A=T+m+a,w=T+u+o,N=rl(s,s.VERTEX_SHADER,A),P=rl(s,s.FRAGMENT_SHADER,w);s.attachShader(S,N),s.attachShader(S,P),t.index0AttributeName!==void 0?s.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function I(R){if(n.debug.checkShaderErrors){const X=s.getProgramInfoLog(S)||"",Z=s.getShaderInfoLog(N)||"",G=s.getShaderInfoLog(P)||"",ne=X.trim(),ie=Z.trim(),le=G.trim();let Q=!0,ue=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,S,N,P);else{const Ae=ol(s,N,"vertex"),W=ol(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+ne+`
`+Ae+`
`+W)}else ne!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ne):(ie===""||le==="")&&(ue=!1);ue&&(R.diagnostics={runnable:Q,programLog:ne,vertexShader:{log:ie,prefix:m},fragmentShader:{log:le,prefix:u}})}s.deleteShader(N),s.deleteShader(P),H=new sr(s,S),b=Xp(s,S)}let H;this.getUniforms=function(){return H===void 0&&I(this),H};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(S,Fp)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Op++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=N,this.fragmentShader=P,this}let i0=0;class s0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new r0(e),t.set(e,i)),i}}class r0{constructor(e){this.id=i0++,this.code=e,this.usedTimes=0}}function a0(n,e,t,i,s,r,a){const o=new Nl,l=new s0,c=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,R,X,Z){const G=X.fog,ne=Z.geometry,ie=b.isMeshStandardMaterial?X.environment:null,le=(b.isMeshStandardMaterial?t:e).get(b.envMap||ie),Q=le&&le.mapping===fr?le.image.height:null,ue=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const Ae=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,W=Ae!==void 0?Ae.length:0;let _e=0;ne.morphAttributes.position!==void 0&&(_e=1),ne.morphAttributes.normal!==void 0&&(_e=2),ne.morphAttributes.color!==void 0&&(_e=3);let Oe,Ne,We,j;if(ue){const mt=Pn[ue];Oe=mt.vertexShader,Ne=mt.fragmentShader}else Oe=b.vertexShader,Ne=b.fragmentShader,l.update(b),We=l.getVertexShaderID(b),j=l.getFragmentShaderID(b);const ae=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),Ue=Z.isInstancedMesh===!0,be=Z.isBatchedMesh===!0,et=!!b.map,wt=!!b.matcap,C=!!le,at=!!b.aoMap,Je=!!b.lightMap,Ve=!!b.bumpMap,De=!!b.normalMap,Et=!!b.displacementMap,Le=!!b.emissiveMap,Ye=!!b.metalnessMap,Mt=!!b.roughnessMap,xt=b.anisotropy>0,E=b.clearcoat>0,_=b.dispersion>0,q=b.iridescence>0,se=b.sheen>0,ce=b.transmission>0,te=xt&&!!b.anisotropyMap,Fe=E&&!!b.clearcoatMap,ge=E&&!!b.clearcoatNormalMap,Ie=E&&!!b.clearcoatRoughnessMap,ze=q&&!!b.iridescenceMap,he=q&&!!b.iridescenceThicknessMap,xe=se&&!!b.sheenColorMap,$e=se&&!!b.sheenRoughnessMap,ke=!!b.specularMap,we=!!b.specularColorMap,it=!!b.specularIntensityMap,z=ce&&!!b.transmissionMap,pe=ce&&!!b.thicknessMap,Me=!!b.gradientMap,Pe=!!b.alphaMap,de=b.alphaTest>0,oe=!!b.alphaHash,Ce=!!b.extensions;let tt=Jn;b.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(tt=n.toneMapping);const pt={shaderID:ue,shaderType:b.type,shaderName:b.name,vertexShader:Oe,fragmentShader:Ne,defines:b.defines,customVertexShaderID:We,customFragmentShaderID:j,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:be,batchingColor:be&&Z._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&Z.instanceColor!==null,instancingMorph:Ue&&Z.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ae===null?n.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Zi,alphaToCoverage:!!b.alphaToCoverage,map:et,matcap:wt,envMap:C,envMapMode:C&&le.mapping,envMapCubeUVHeight:Q,aoMap:at,lightMap:Je,bumpMap:Ve,normalMap:De,displacementMap:p&&Et,emissiveMap:Le,normalMapObjectSpace:De&&b.normalMapType===Ic,normalMapTangentSpace:De&&b.normalMapType===Ja,metalnessMap:Ye,roughnessMap:Mt,anisotropy:xt,anisotropyMap:te,clearcoat:E,clearcoatMap:Fe,clearcoatNormalMap:ge,clearcoatRoughnessMap:Ie,dispersion:_,iridescence:q,iridescenceMap:ze,iridescenceThicknessMap:he,sheen:se,sheenColorMap:xe,sheenRoughnessMap:$e,specularMap:ke,specularColorMap:we,specularIntensityMap:it,transmission:ce,transmissionMap:z,thicknessMap:pe,gradientMap:Me,opaque:b.transparent===!1&&b.blending===Si&&b.alphaToCoverage===!1,alphaMap:Pe,alphaTest:de,alphaHash:oe,combine:b.combine,mapUv:et&&S(b.map.channel),aoMapUv:at&&S(b.aoMap.channel),lightMapUv:Je&&S(b.lightMap.channel),bumpMapUv:Ve&&S(b.bumpMap.channel),normalMapUv:De&&S(b.normalMap.channel),displacementMapUv:Et&&S(b.displacementMap.channel),emissiveMapUv:Le&&S(b.emissiveMap.channel),metalnessMapUv:Ye&&S(b.metalnessMap.channel),roughnessMapUv:Mt&&S(b.roughnessMap.channel),anisotropyMapUv:te&&S(b.anisotropyMap.channel),clearcoatMapUv:Fe&&S(b.clearcoatMap.channel),clearcoatNormalMapUv:ge&&S(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&S(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&S(b.iridescenceMap.channel),iridescenceThicknessMapUv:he&&S(b.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&S(b.sheenColorMap.channel),sheenRoughnessMapUv:$e&&S(b.sheenRoughnessMap.channel),specularMapUv:ke&&S(b.specularMap.channel),specularColorMapUv:we&&S(b.specularColorMap.channel),specularIntensityMapUv:it&&S(b.specularIntensityMap.channel),transmissionMapUv:z&&S(b.transmissionMap.channel),thicknessMapUv:pe&&S(b.thicknessMap.channel),alphaMapUv:Pe&&S(b.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(De||xt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!ne.attributes.uv&&(et||Pe),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ye,skinning:Z.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:_e,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:tt,decodeVideoTexture:et&&b.map.isVideoTexture===!0&&vt.getTransfer(b.map.colorSpace)===bt,decodeVideoTextureEmissive:Le&&b.emissiveMap.isVideoTexture===!0&&vt.getTransfer(b.emissiveMap.colorSpace)===bt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Bt,flipSided:b.side===tn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ce&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&b.extensions.multiDraw===!0||be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt}function u(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const R in b.defines)y.push(R),y.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(T(y,b),A(y,b),y.push(n.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function T(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function A(b,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),b.push(o.mask)}function w(b){const y=g[b.type];let R;if(y){const X=Pn[y];R=cr.clone(X.uniforms)}else R=b.uniforms;return R}function N(b,y){let R;for(let X=0,Z=h.length;X<Z;X++){const G=h[X];if(G.cacheKey===y){R=G,++R.usedTimes;break}}return R===void 0&&(R=new n0(n,y,b,r),h.push(R)),R}function P(b){if(--b.usedTimes===0){const y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function I(b){l.remove(b)}function H(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:w,acquireProgram:N,releaseProgram:P,releaseShaderCache:I,programs:h,dispose:H}}function o0(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function l0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function fl(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function dl(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f,p,d,g,S,m){let u=n[e];return u===void 0?(u={id:f.id,object:f,geometry:p,material:d,groupOrder:g,renderOrder:f.renderOrder,z:S,group:m},n[e]=u):(u.id=f.id,u.object=f,u.geometry=p,u.material=d,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=S,u.group=m),e++,u}function o(f,p,d,g,S,m){const u=a(f,p,d,g,S,m);d.transmission>0?i.push(u):d.transparent===!0?s.push(u):t.push(u)}function l(f,p,d,g,S,m){const u=a(f,p,d,g,S,m);d.transmission>0?i.unshift(u):d.transparent===!0?s.unshift(u):t.unshift(u)}function c(f,p){t.length>1&&t.sort(f||l0),i.length>1&&i.sort(p||fl),s.length>1&&s.sort(p||fl)}function h(){for(let f=e,p=n.length;f<p;f++){const d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function c0(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new dl,n.set(i,[a])):s>=r.length?(a=new dl,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function h0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new ve};break;case"SpotLight":t={position:new B,direction:new B,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":t={color:new ve,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function u0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let f0=0;function d0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function p0(n){const e=new h0,t=u0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);const s=new B,r=new Pt,a=new Pt;function o(c){let h=0,f=0,p=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,g=0,S=0,m=0,u=0,T=0,A=0,w=0,N=0,P=0,I=0;c.sort(d0);for(let b=0,y=c.length;b<y;b++){const R=c[b],X=R.color,Z=R.intensity,G=R.distance,ne=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=X.r*Z,f+=X.g*Z,p+=X.b*Z;else if(R.isLightProbe){for(let ie=0;ie<9;ie++)i.probe[ie].addScaledVector(R.sh.coefficients[ie],Z);I++}else if(R.isDirectionalLight){const ie=e.get(R);if(ie.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const le=R.shadow,Q=t.get(R);Q.shadowIntensity=le.intensity,Q.shadowBias=le.bias,Q.shadowNormalBias=le.normalBias,Q.shadowRadius=le.radius,Q.shadowMapSize=le.mapSize,i.directionalShadow[d]=Q,i.directionalShadowMap[d]=ne,i.directionalShadowMatrix[d]=R.shadow.matrix,T++}i.directional[d]=ie,d++}else if(R.isSpotLight){const ie=e.get(R);ie.position.setFromMatrixPosition(R.matrixWorld),ie.color.copy(X).multiplyScalar(Z),ie.distance=G,ie.coneCos=Math.cos(R.angle),ie.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),ie.decay=R.decay,i.spot[S]=ie;const le=R.shadow;if(R.map&&(i.spotLightMap[N]=R.map,N++,le.updateMatrices(R),R.castShadow&&P++),i.spotLightMatrix[S]=le.matrix,R.castShadow){const Q=t.get(R);Q.shadowIntensity=le.intensity,Q.shadowBias=le.bias,Q.shadowNormalBias=le.normalBias,Q.shadowRadius=le.radius,Q.shadowMapSize=le.mapSize,i.spotShadow[S]=Q,i.spotShadowMap[S]=ne,w++}S++}else if(R.isRectAreaLight){const ie=e.get(R);ie.color.copy(X).multiplyScalar(Z),ie.halfWidth.set(R.width*.5,0,0),ie.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=ie,m++}else if(R.isPointLight){const ie=e.get(R);if(ie.color.copy(R.color).multiplyScalar(R.intensity),ie.distance=R.distance,ie.decay=R.decay,R.castShadow){const le=R.shadow,Q=t.get(R);Q.shadowIntensity=le.intensity,Q.shadowBias=le.bias,Q.shadowNormalBias=le.normalBias,Q.shadowRadius=le.radius,Q.shadowMapSize=le.mapSize,Q.shadowCameraNear=le.camera.near,Q.shadowCameraFar=le.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=ne,i.pointShadowMatrix[g]=R.shadow.matrix,A++}i.point[g]=ie,g++}else if(R.isHemisphereLight){const ie=e.get(R);ie.skyColor.copy(R.color).multiplyScalar(Z),ie.groundColor.copy(R.groundColor).multiplyScalar(Z),i.hemi[u]=ie,u++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;const H=i.hash;(H.directionalLength!==d||H.pointLength!==g||H.spotLength!==S||H.rectAreaLength!==m||H.hemiLength!==u||H.numDirectionalShadows!==T||H.numPointShadows!==A||H.numSpotShadows!==w||H.numSpotMaps!==N||H.numLightProbes!==I)&&(i.directional.length=d,i.spot.length=S,i.rectArea.length=m,i.point.length=g,i.hemi.length=u,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=w+N-P,i.spotLightMap.length=N,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=I,H.directionalLength=d,H.pointLength=g,H.spotLength=S,H.rectAreaLength=m,H.hemiLength=u,H.numDirectionalShadows=T,H.numPointShadows=A,H.numSpotShadows=w,H.numSpotMaps=N,H.numLightProbes=I,i.version=f0++)}function l(c,h){let f=0,p=0,d=0,g=0,S=0;const m=h.matrixWorldInverse;for(let u=0,T=c.length;u<T;u++){const A=c[u];if(A.isDirectionalLight){const w=i.directional[f];w.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),f++}else if(A.isSpotLight){const w=i.spot[d];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),d++}else if(A.isRectAreaLight){const w=i.rectArea[g];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(A.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(A.width*.5,0,0),w.halfHeight.set(0,A.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),g++}else if(A.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(m),p++}else if(A.isHemisphereLight){const w=i.hemi[S];w.direction.setFromMatrixPosition(A.matrixWorld),w.direction.transformDirection(m),S++}}}return{setup:o,setupView:l,state:i}}function pl(n){const e=new p0(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function m0(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new pl(n),e.set(s,[o])):r>=a.length?(o=new pl(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const g0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_0=`uniform sampler2D shadow_pass;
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
}`;function v0(n,e,t){let i=new io;const s=new je,r=new je,a=new Ft,o=new kh({depthPacking:Lc}),l=new Hh,c={},h=t.maxTextureSize,f={[Qn]:tn,[tn]:Qn,[Bt]:Bt},p=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:g0,fragmentShader:_0}),d=p.clone();d.defines.HORIZONTAL_PASS=1;const g=new zt;g.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new me(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ml;let u=this.type;this.render=function(P,I,H){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;const b=n.getRenderTarget(),y=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),X=n.state;X.setBlending(Hn),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const Z=u!==Bn&&this.type===Bn,G=u===Bn&&this.type!==Bn;for(let ne=0,ie=P.length;ne<ie;ne++){const le=P[ne],Q=le.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",le,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);const ue=Q.getFrameExtents();if(s.multiply(ue),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ue.x),s.x=r.x*ue.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ue.y),s.y=r.y*ue.y,Q.mapSize.y=r.y)),Q.map===null||Z===!0||G===!0){const W=this.type!==Bn?{minFilter:An,magFilter:An}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Rn(s.x,s.y,W),Q.map.texture.name=le.name+".shadowMap",Q.camera.updateProjectionMatrix()}n.setRenderTarget(Q.map),n.clear();const Ae=Q.getViewportCount();for(let W=0;W<Ae;W++){const _e=Q.getViewport(W);a.set(r.x*_e.x,r.y*_e.y,r.x*_e.z,r.y*_e.w),X.viewport(a),Q.updateMatrices(le,W),i=Q.getFrustum(),w(I,H,Q.camera,le,this.type)}Q.isPointLightShadow!==!0&&this.type===Bn&&T(Q,H),Q.needsUpdate=!1}u=this.type,m.needsUpdate=!1,n.setRenderTarget(b,y,R)};function T(P,I){const H=e.update(S);p.defines.VSM_SAMPLES!==P.blurSamples&&(p.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Rn(s.x,s.y)),p.uniforms.shadow_pass.value=P.map.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(I,null,H,p,S,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(I,null,H,d,S,null)}function A(P,I,H,b){let y=null;const R=H.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(R!==void 0)y=R;else if(y=H.isPointLight===!0?l:o,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const X=y.uuid,Z=I.uuid;let G=c[X];G===void 0&&(G={},c[X]=G);let ne=G[Z];ne===void 0&&(ne=y.clone(),G[Z]=ne,I.addEventListener("dispose",N)),y=ne}if(y.visible=I.visible,y.wireframe=I.wireframe,b===Bn?y.side=I.shadowSide!==null?I.shadowSide:I.side:y.side=I.shadowSide!==null?I.shadowSide:f[I.side],y.alphaMap=I.alphaMap,y.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,y.map=I.map,y.clipShadows=I.clipShadows,y.clippingPlanes=I.clippingPlanes,y.clipIntersection=I.clipIntersection,y.displacementMap=I.displacementMap,y.displacementScale=I.displacementScale,y.displacementBias=I.displacementBias,y.wireframeLinewidth=I.wireframeLinewidth,y.linewidth=I.linewidth,H.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const X=n.properties.get(y);X.light=H}return y}function w(P,I,H,b,y){if(P.visible===!1)return;if(P.layers.test(I.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&y===Bn)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,P.matrixWorld);const Z=e.update(P),G=P.material;if(Array.isArray(G)){const ne=Z.groups;for(let ie=0,le=ne.length;ie<le;ie++){const Q=ne[ie],ue=G[Q.materialIndex];if(ue&&ue.visible){const Ae=A(P,ue,b,y);P.onBeforeShadow(n,P,I,H,Z,Ae,Q),n.renderBufferDirect(H,null,Z,Ae,P,Q),P.onAfterShadow(n,P,I,H,Z,Ae,Q)}}}else if(G.visible){const ne=A(P,G,b,y);P.onBeforeShadow(n,P,I,H,Z,ne,null),n.renderBufferDirect(H,null,Z,ne,P,null),P.onAfterShadow(n,P,I,H,Z,ne,null)}}const X=P.children;for(let Z=0,G=X.length;Z<G;Z++)w(X[Z],I,H,b,y)}function N(P){P.target.removeEventListener("dispose",N);for(const H in c){const b=c[H],y=P.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}const S0={[ta]:na,[ia]:aa,[sa]:oa,[qi]:ra,[na]:ta,[aa]:ia,[oa]:sa,[ra]:qi};function M0(n,e){function t(){let z=!1;const pe=new Ft;let Me=null;const Pe=new Ft(0,0,0,0);return{setMask:function(de){Me!==de&&!z&&(n.colorMask(de,de,de,de),Me=de)},setLocked:function(de){z=de},setClear:function(de,oe,Ce,tt,pt){pt===!0&&(de*=tt,oe*=tt,Ce*=tt),pe.set(de,oe,Ce,tt),Pe.equals(pe)===!1&&(n.clearColor(de,oe,Ce,tt),Pe.copy(pe))},reset:function(){z=!1,Me=null,Pe.set(-1,0,0,0)}}}function i(){let z=!1,pe=!1,Me=null,Pe=null,de=null;return{setReversed:function(oe){if(pe!==oe){const Ce=e.get("EXT_clip_control");oe?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),pe=oe;const tt=de;de=null,this.setClear(tt)}},getReversed:function(){return pe},setTest:function(oe){oe?ae(n.DEPTH_TEST):ye(n.DEPTH_TEST)},setMask:function(oe){Me!==oe&&!z&&(n.depthMask(oe),Me=oe)},setFunc:function(oe){if(pe&&(oe=S0[oe]),Pe!==oe){switch(oe){case ta:n.depthFunc(n.NEVER);break;case na:n.depthFunc(n.ALWAYS);break;case ia:n.depthFunc(n.LESS);break;case qi:n.depthFunc(n.LEQUAL);break;case sa:n.depthFunc(n.EQUAL);break;case ra:n.depthFunc(n.GEQUAL);break;case aa:n.depthFunc(n.GREATER);break;case oa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pe=oe}},setLocked:function(oe){z=oe},setClear:function(oe){de!==oe&&(pe&&(oe=1-oe),n.clearDepth(oe),de=oe)},reset:function(){z=!1,Me=null,Pe=null,de=null,pe=!1}}}function s(){let z=!1,pe=null,Me=null,Pe=null,de=null,oe=null,Ce=null,tt=null,pt=null;return{setTest:function(mt){z||(mt?ae(n.STENCIL_TEST):ye(n.STENCIL_TEST))},setMask:function(mt){pe!==mt&&!z&&(n.stencilMask(mt),pe=mt)},setFunc:function(mt,U,L){(Me!==mt||Pe!==U||de!==L)&&(n.stencilFunc(mt,U,L),Me=mt,Pe=U,de=L)},setOp:function(mt,U,L){(oe!==mt||Ce!==U||tt!==L)&&(n.stencilOp(mt,U,L),oe=mt,Ce=U,tt=L)},setLocked:function(mt){z=mt},setClear:function(mt){pt!==mt&&(n.clearStencil(mt),pt=mt)},reset:function(){z=!1,pe=null,Me=null,Pe=null,de=null,oe=null,Ce=null,tt=null,pt=null}}}const r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},f={},p=new WeakMap,d=[],g=null,S=!1,m=null,u=null,T=null,A=null,w=null,N=null,P=null,I=new ve(0,0,0),H=0,b=!1,y=null,R=null,X=null,Z=null,G=null;const ne=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ie=!1,le=0;const Q=n.getParameter(n.VERSION);Q.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(Q)[1]),ie=le>=1):Q.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),ie=le>=2);let ue=null,Ae={};const W=n.getParameter(n.SCISSOR_BOX),_e=n.getParameter(n.VIEWPORT),Oe=new Ft().fromArray(W),Ne=new Ft().fromArray(_e);function We(z,pe,Me,Pe){const de=new Uint8Array(4),oe=n.createTexture();n.bindTexture(z,oe),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ce=0;Ce<Me;Ce++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(pe,0,n.RGBA,1,1,Pe,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(pe+Ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return oe}const j={};j[n.TEXTURE_2D]=We(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=We(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=We(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=We(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(n.DEPTH_TEST),a.setFunc(qi),Ve(!1),De(ho),ae(n.CULL_FACE),at(Hn);function ae(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function ye(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function Ue(z,pe){return f[z]!==pe?(n.bindFramebuffer(z,pe),f[z]=pe,z===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=pe),z===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=pe),!0):!1}function be(z,pe){let Me=d,Pe=!1;if(z){Me=p.get(pe),Me===void 0&&(Me=[],p.set(pe,Me));const de=z.textures;if(Me.length!==de.length||Me[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,Ce=de.length;oe<Ce;oe++)Me[oe]=n.COLOR_ATTACHMENT0+oe;Me.length=de.length,Pe=!0}}else Me[0]!==n.BACK&&(Me[0]=n.BACK,Pe=!0);Pe&&n.drawBuffers(Me)}function et(z){return g!==z?(n.useProgram(z),g=z,!0):!1}const wt={[mi]:n.FUNC_ADD,[rc]:n.FUNC_SUBTRACT,[ac]:n.FUNC_REVERSE_SUBTRACT};wt[oc]=n.MIN,wt[lc]=n.MAX;const C={[cc]:n.ZERO,[hc]:n.ONE,[uc]:n.SRC_COLOR,[Qr]:n.SRC_ALPHA,[_c]:n.SRC_ALPHA_SATURATE,[mc]:n.DST_COLOR,[dc]:n.DST_ALPHA,[fc]:n.ONE_MINUS_SRC_COLOR,[ea]:n.ONE_MINUS_SRC_ALPHA,[gc]:n.ONE_MINUS_DST_COLOR,[pc]:n.ONE_MINUS_DST_ALPHA,[vc]:n.CONSTANT_COLOR,[Sc]:n.ONE_MINUS_CONSTANT_COLOR,[Mc]:n.CONSTANT_ALPHA,[xc]:n.ONE_MINUS_CONSTANT_ALPHA};function at(z,pe,Me,Pe,de,oe,Ce,tt,pt,mt){if(z===Hn){S===!0&&(ye(n.BLEND),S=!1);return}if(S===!1&&(ae(n.BLEND),S=!0),z!==sc){if(z!==m||mt!==b){if((u!==mi||w!==mi)&&(n.blendEquation(n.FUNC_ADD),u=mi,w=mi),mt)switch(z){case Si:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case an:n.blendFunc(n.ONE,n.ONE);break;case uo:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fo:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Si:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case an:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case uo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}T=null,A=null,N=null,P=null,I.set(0,0,0),H=0,m=z,b=mt}return}de=de||pe,oe=oe||Me,Ce=Ce||Pe,(pe!==u||de!==w)&&(n.blendEquationSeparate(wt[pe],wt[de]),u=pe,w=de),(Me!==T||Pe!==A||oe!==N||Ce!==P)&&(n.blendFuncSeparate(C[Me],C[Pe],C[oe],C[Ce]),T=Me,A=Pe,N=oe,P=Ce),(tt.equals(I)===!1||pt!==H)&&(n.blendColor(tt.r,tt.g,tt.b,pt),I.copy(tt),H=pt),m=z,b=!1}function Je(z,pe){z.side===Bt?ye(n.CULL_FACE):ae(n.CULL_FACE);let Me=z.side===tn;pe&&(Me=!Me),Ve(Me),z.blending===Si&&z.transparent===!1?at(Hn):at(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);const Pe=z.stencilWrite;o.setTest(Pe),Pe&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Le(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(z){y!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),y=z)}function De(z){z!==nc?(ae(n.CULL_FACE),z!==R&&(z===ho?n.cullFace(n.BACK):z===ic?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ye(n.CULL_FACE),R=z}function Et(z){z!==X&&(ie&&n.lineWidth(z),X=z)}function Le(z,pe,Me){z?(ae(n.POLYGON_OFFSET_FILL),(Z!==pe||G!==Me)&&(n.polygonOffset(pe,Me),Z=pe,G=Me)):ye(n.POLYGON_OFFSET_FILL)}function Ye(z){z?ae(n.SCISSOR_TEST):ye(n.SCISSOR_TEST)}function Mt(z){z===void 0&&(z=n.TEXTURE0+ne-1),ue!==z&&(n.activeTexture(z),ue=z)}function xt(z,pe,Me){Me===void 0&&(ue===null?Me=n.TEXTURE0+ne-1:Me=ue);let Pe=Ae[Me];Pe===void 0&&(Pe={type:void 0,texture:void 0},Ae[Me]=Pe),(Pe.type!==z||Pe.texture!==pe)&&(ue!==Me&&(n.activeTexture(Me),ue=Me),n.bindTexture(z,pe||j[z]),Pe.type=z,Pe.texture=pe)}function E(){const z=Ae[ue];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function _(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function q(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function se(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ce(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function te(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ge(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ie(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ze(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function he(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xe(z){Oe.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),Oe.copy(z))}function $e(z){Ne.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),Ne.copy(z))}function ke(z,pe){let Me=c.get(pe);Me===void 0&&(Me=new WeakMap,c.set(pe,Me));let Pe=Me.get(z);Pe===void 0&&(Pe=n.getUniformBlockIndex(pe,z.name),Me.set(z,Pe))}function we(z,pe){const Pe=c.get(pe).get(z);l.get(pe)!==Pe&&(n.uniformBlockBinding(pe,Pe,z.__bindingPointIndex),l.set(pe,Pe))}function it(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ue=null,Ae={},f={},p=new WeakMap,d=[],g=null,S=!1,m=null,u=null,T=null,A=null,w=null,N=null,P=null,I=new ve(0,0,0),H=0,b=!1,y=null,R=null,X=null,Z=null,G=null,Oe.set(0,0,n.canvas.width,n.canvas.height),Ne.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ae,disable:ye,bindFramebuffer:Ue,drawBuffers:be,useProgram:et,setBlending:at,setMaterial:Je,setFlipSided:Ve,setCullFace:De,setLineWidth:Et,setPolygonOffset:Le,setScissorTest:Ye,activeTexture:Mt,bindTexture:xt,unbindTexture:E,compressedTexImage2D:_,compressedTexImage3D:q,texImage2D:ze,texImage3D:he,updateUBOMapping:ke,uniformBlockBinding:we,texStorage2D:ge,texStorage3D:Ie,texSubImage2D:se,texSubImage3D:ce,compressedTexSubImage2D:te,compressedTexSubImage3D:Fe,scissor:xe,viewport:$e,reset:it}}function x0(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new je,h=new WeakMap;let f;const p=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,_){return d?new OffscreenCanvas(E,_):lr("canvas")}function S(E,_,q){let se=1;const ce=xt(E);if((ce.width>q||ce.height>q)&&(se=q/Math.max(ce.width,ce.height)),se<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const te=Math.floor(se*ce.width),Fe=Math.floor(se*ce.height);f===void 0&&(f=g(te,Fe));const ge=_?g(te,Fe):f;return ge.width=te,ge.height=Fe,ge.getContext("2d").drawImage(E,0,0,te,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+te+"x"+Fe+")."),ge}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),E;return E}function m(E){return E.generateMipmaps}function u(E){n.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(E,_,q,se,ce=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let te=_;if(_===n.RED&&(q===n.FLOAT&&(te=n.R32F),q===n.HALF_FLOAT&&(te=n.R16F),q===n.UNSIGNED_BYTE&&(te=n.R8)),_===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(te=n.R8UI),q===n.UNSIGNED_SHORT&&(te=n.R16UI),q===n.UNSIGNED_INT&&(te=n.R32UI),q===n.BYTE&&(te=n.R8I),q===n.SHORT&&(te=n.R16I),q===n.INT&&(te=n.R32I)),_===n.RG&&(q===n.FLOAT&&(te=n.RG32F),q===n.HALF_FLOAT&&(te=n.RG16F),q===n.UNSIGNED_BYTE&&(te=n.RG8)),_===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(te=n.RG8UI),q===n.UNSIGNED_SHORT&&(te=n.RG16UI),q===n.UNSIGNED_INT&&(te=n.RG32UI),q===n.BYTE&&(te=n.RG8I),q===n.SHORT&&(te=n.RG16I),q===n.INT&&(te=n.RG32I)),_===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(te=n.RGB8UI),q===n.UNSIGNED_SHORT&&(te=n.RGB16UI),q===n.UNSIGNED_INT&&(te=n.RGB32UI),q===n.BYTE&&(te=n.RGB8I),q===n.SHORT&&(te=n.RGB16I),q===n.INT&&(te=n.RGB32I)),_===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),q===n.UNSIGNED_INT&&(te=n.RGBA32UI),q===n.BYTE&&(te=n.RGBA8I),q===n.SHORT&&(te=n.RGBA16I),q===n.INT&&(te=n.RGBA32I)),_===n.RGB&&(q===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),_===n.RGBA){const Fe=ce?ar:vt.getTransfer(se);q===n.FLOAT&&(te=n.RGBA32F),q===n.HALF_FLOAT&&(te=n.RGBA16F),q===n.UNSIGNED_BYTE&&(te=Fe===bt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function w(E,_){let q;return E?_===null||_===xi||_===_s?q=n.DEPTH24_STENCIL8:_===kn?q=n.DEPTH32F_STENCIL8:_===gs&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===xi||_===_s?q=n.DEPTH_COMPONENT24:_===kn?q=n.DEPTH_COMPONENT32F:_===gs&&(q=n.DEPTH_COMPONENT16),q}function N(E,_){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==An&&E.minFilter!==vn?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function P(E){const _=E.target;_.removeEventListener("dispose",P),H(_),_.isVideoTexture&&h.delete(_)}function I(E){const _=E.target;_.removeEventListener("dispose",I),y(_)}function H(E){const _=i.get(E);if(_.__webglInit===void 0)return;const q=E.source,se=p.get(q);if(se){const ce=se[_.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&b(E),Object.keys(se).length===0&&p.delete(q)}i.remove(E)}function b(E){const _=i.get(E);n.deleteTexture(_.__webglTexture);const q=E.source,se=p.get(q);delete se[_.__cacheKey],a.memory.textures--}function y(E){const _=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(_.__webglFramebuffer[se]))for(let ce=0;ce<_.__webglFramebuffer[se].length;ce++)n.deleteFramebuffer(_.__webglFramebuffer[se][ce]);else n.deleteFramebuffer(_.__webglFramebuffer[se]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[se])}else{if(Array.isArray(_.__webglFramebuffer))for(let se=0;se<_.__webglFramebuffer.length;se++)n.deleteFramebuffer(_.__webglFramebuffer[se]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let se=0;se<_.__webglColorRenderbuffer.length;se++)_.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[se]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const q=E.textures;for(let se=0,ce=q.length;se<ce;se++){const te=i.get(q[se]);te.__webglTexture&&(n.deleteTexture(te.__webglTexture),a.memory.textures--),i.remove(q[se])}i.remove(E)}let R=0;function X(){R=0}function Z(){const E=R;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),R+=1,E}function G(E){const _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function ne(E,_){const q=i.get(E);if(E.isVideoTexture&&Ye(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&q.__version!==E.version){const se=E.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(q,E,_);return}}else E.isExternalTexture&&(q.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+_)}function ie(E,_){const q=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&q.__version!==E.version){j(q,E,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+_)}function le(E,_){const q=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&q.__version!==E.version){j(q,E,_);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+_)}function Q(E,_){const q=i.get(E);if(E.version>0&&q.__version!==E.version){ae(q,E,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+_)}const ue={[ms]:n.REPEAT,[vi]:n.CLAMP_TO_EDGE,[ha]:n.MIRRORED_REPEAT},Ae={[An]:n.NEAREST,[Pc]:n.NEAREST_MIPMAP_NEAREST,[Rs]:n.NEAREST_MIPMAP_LINEAR,[vn]:n.LINEAR,[mr]:n.LINEAR_MIPMAP_NEAREST,[$n]:n.LINEAR_MIPMAP_LINEAR},W={[Uc]:n.NEVER,[kc]:n.ALWAYS,[Nc]:n.LESS,[Ll]:n.LEQUAL,[Fc]:n.EQUAL,[zc]:n.GEQUAL,[Oc]:n.GREATER,[Bc]:n.NOTEQUAL};function _e(E,_){if(_.type===kn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===vn||_.magFilter===mr||_.magFilter===Rs||_.magFilter===$n||_.minFilter===vn||_.minFilter===mr||_.minFilter===Rs||_.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,ue[_.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,ue[_.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,ue[_.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,Ae[_.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,Ae[_.minFilter]),_.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,W[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===An||_.minFilter!==Rs&&_.minFilter!==$n||_.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Oe(E,_){let q=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",P));const se=_.source;let ce=p.get(se);ce===void 0&&(ce={},p.set(se,ce));const te=G(_);if(te!==E.__cacheKey){ce[te]===void 0&&(ce[te]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ce[te].usedTimes++;const Fe=ce[E.__cacheKey];Fe!==void 0&&(ce[E.__cacheKey].usedTimes--,Fe.usedTimes===0&&b(_)),E.__cacheKey=te,E.__webglTexture=ce[te].texture}return q}function Ne(E,_,q){return Math.floor(Math.floor(E/q)/_)}function We(E,_,q,se){const te=E.updateRanges;if(te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,q,se,_.data);else{te.sort((he,xe)=>he.start-xe.start);let Fe=0;for(let he=1;he<te.length;he++){const xe=te[Fe],$e=te[he],ke=xe.start+xe.count,we=Ne($e.start,_.width,4),it=Ne(xe.start,_.width,4);$e.start<=ke+1&&we===it&&Ne($e.start+$e.count-1,_.width,4)===we?xe.count=Math.max(xe.count,$e.start+$e.count-xe.start):(++Fe,te[Fe]=$e)}te.length=Fe+1;const ge=n.getParameter(n.UNPACK_ROW_LENGTH),Ie=n.getParameter(n.UNPACK_SKIP_PIXELS),ze=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let he=0,xe=te.length;he<xe;he++){const $e=te[he],ke=Math.floor($e.start/4),we=Math.ceil($e.count/4),it=ke%_.width,z=Math.floor(ke/_.width),pe=we,Me=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,it),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),t.texSubImage2D(n.TEXTURE_2D,0,it,z,pe,Me,q,se,_.data)}E.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ge),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ie),n.pixelStorei(n.UNPACK_SKIP_ROWS,ze)}}function j(E,_,q){let se=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(se=n.TEXTURE_3D);const ce=Oe(E,_),te=_.source;t.bindTexture(se,E.__webglTexture,n.TEXTURE0+q);const Fe=i.get(te);if(te.version!==Fe.__version||ce===!0){t.activeTexture(n.TEXTURE0+q);const ge=vt.getPrimaries(vt.workingColorSpace),Ie=_.colorSpace===zn?null:vt.getPrimaries(_.colorSpace),ze=_.colorSpace===zn||ge===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let he=S(_.image,!1,s.maxTextureSize);he=Mt(_,he);const xe=r.convert(_.format,_.colorSpace),$e=r.convert(_.type);let ke=A(_.internalFormat,xe,$e,_.colorSpace,_.isVideoTexture);_e(se,_);let we;const it=_.mipmaps,z=_.isVideoTexture!==!0,pe=Fe.__version===void 0||ce===!0,Me=te.dataReady,Pe=N(_,he);if(_.isDepthTexture)ke=w(_.format===Ss,_.type),pe&&(z?t.texStorage2D(n.TEXTURE_2D,1,ke,he.width,he.height):t.texImage2D(n.TEXTURE_2D,0,ke,he.width,he.height,0,xe,$e,null));else if(_.isDataTexture)if(it.length>0){z&&pe&&t.texStorage2D(n.TEXTURE_2D,Pe,ke,it[0].width,it[0].height);for(let de=0,oe=it.length;de<oe;de++)we=it[de],z?Me&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,we.width,we.height,xe,$e,we.data):t.texImage2D(n.TEXTURE_2D,de,ke,we.width,we.height,0,xe,$e,we.data);_.generateMipmaps=!1}else z?(pe&&t.texStorage2D(n.TEXTURE_2D,Pe,ke,he.width,he.height),Me&&We(_,he,xe,$e)):t.texImage2D(n.TEXTURE_2D,0,ke,he.width,he.height,0,xe,$e,he.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){z&&pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,ke,it[0].width,it[0].height,he.depth);for(let de=0,oe=it.length;de<oe;de++)if(we=it[de],_.format!==Tn)if(xe!==null)if(z){if(Me)if(_.layerUpdates.size>0){const Ce=Wo(we.width,we.height,_.format,_.type);for(const tt of _.layerUpdates){const pt=we.data.subarray(tt*Ce/we.data.BYTES_PER_ELEMENT,(tt+1)*Ce/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,tt,we.width,we.height,1,xe,pt)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,we.width,we.height,he.depth,xe,we.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,ke,we.width,we.height,he.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?Me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,we.width,we.height,he.depth,xe,$e,we.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,ke,we.width,we.height,he.depth,0,xe,$e,we.data)}else{z&&pe&&t.texStorage2D(n.TEXTURE_2D,Pe,ke,it[0].width,it[0].height);for(let de=0,oe=it.length;de<oe;de++)we=it[de],_.format!==Tn?xe!==null?z?Me&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,we.width,we.height,xe,we.data):t.compressedTexImage2D(n.TEXTURE_2D,de,ke,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?Me&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,we.width,we.height,xe,$e,we.data):t.texImage2D(n.TEXTURE_2D,de,ke,we.width,we.height,0,xe,$e,we.data)}else if(_.isDataArrayTexture)if(z){if(pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,ke,he.width,he.height,he.depth),Me)if(_.layerUpdates.size>0){const de=Wo(he.width,he.height,_.format,_.type);for(const oe of _.layerUpdates){const Ce=he.data.subarray(oe*de/he.data.BYTES_PER_ELEMENT,(oe+1)*de/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,oe,he.width,he.height,1,xe,$e,Ce)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,xe,$e,he.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,he.width,he.height,he.depth,0,xe,$e,he.data);else if(_.isData3DTexture)z?(pe&&t.texStorage3D(n.TEXTURE_3D,Pe,ke,he.width,he.height,he.depth),Me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,xe,$e,he.data)):t.texImage3D(n.TEXTURE_3D,0,ke,he.width,he.height,he.depth,0,xe,$e,he.data);else if(_.isFramebufferTexture){if(pe)if(z)t.texStorage2D(n.TEXTURE_2D,Pe,ke,he.width,he.height);else{let de=he.width,oe=he.height;for(let Ce=0;Ce<Pe;Ce++)t.texImage2D(n.TEXTURE_2D,Ce,ke,de,oe,0,xe,$e,null),de>>=1,oe>>=1}}else if(it.length>0){if(z&&pe){const de=xt(it[0]);t.texStorage2D(n.TEXTURE_2D,Pe,ke,de.width,de.height)}for(let de=0,oe=it.length;de<oe;de++)we=it[de],z?Me&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,xe,$e,we):t.texImage2D(n.TEXTURE_2D,de,ke,xe,$e,we);_.generateMipmaps=!1}else if(z){if(pe){const de=xt(he);t.texStorage2D(n.TEXTURE_2D,Pe,ke,de.width,de.height)}Me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,$e,he)}else t.texImage2D(n.TEXTURE_2D,0,ke,xe,$e,he);m(_)&&u(se),Fe.__version=te.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function ae(E,_,q){if(_.image.length!==6)return;const se=Oe(E,_),ce=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+q);const te=i.get(ce);if(ce.version!==te.__version||se===!0){t.activeTexture(n.TEXTURE0+q);const Fe=vt.getPrimaries(vt.workingColorSpace),ge=_.colorSpace===zn?null:vt.getPrimaries(_.colorSpace),Ie=_.colorSpace===zn||Fe===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const ze=_.isCompressedTexture||_.image[0].isCompressedTexture,he=_.image[0]&&_.image[0].isDataTexture,xe=[];for(let oe=0;oe<6;oe++)!ze&&!he?xe[oe]=S(_.image[oe],!0,s.maxCubemapSize):xe[oe]=he?_.image[oe].image:_.image[oe],xe[oe]=Mt(_,xe[oe]);const $e=xe[0],ke=r.convert(_.format,_.colorSpace),we=r.convert(_.type),it=A(_.internalFormat,ke,we,_.colorSpace),z=_.isVideoTexture!==!0,pe=te.__version===void 0||se===!0,Me=ce.dataReady;let Pe=N(_,$e);_e(n.TEXTURE_CUBE_MAP,_);let de;if(ze){z&&pe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,it,$e.width,$e.height);for(let oe=0;oe<6;oe++){de=xe[oe].mipmaps;for(let Ce=0;Ce<de.length;Ce++){const tt=de[Ce];_.format!==Tn?ke!==null?z?Me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce,0,0,tt.width,tt.height,ke,tt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce,it,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce,0,0,tt.width,tt.height,ke,we,tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce,it,tt.width,tt.height,0,ke,we,tt.data)}}}else{if(de=_.mipmaps,z&&pe){de.length>0&&Pe++;const oe=xt(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,it,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(he){z?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,xe[oe].width,xe[oe].height,ke,we,xe[oe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,it,xe[oe].width,xe[oe].height,0,ke,we,xe[oe].data);for(let Ce=0;Ce<de.length;Ce++){const pt=de[Ce].image[oe].image;z?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce+1,0,0,pt.width,pt.height,ke,we,pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce+1,it,pt.width,pt.height,0,ke,we,pt.data)}}else{z?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ke,we,xe[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,it,ke,we,xe[oe]);for(let Ce=0;Ce<de.length;Ce++){const tt=de[Ce];z?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce+1,0,0,ke,we,tt.image[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce+1,it,ke,we,tt.image[oe])}}}m(_)&&u(n.TEXTURE_CUBE_MAP),te.__version=ce.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function ye(E,_,q,se,ce,te){const Fe=r.convert(q.format,q.colorSpace),ge=r.convert(q.type),Ie=A(q.internalFormat,Fe,ge,q.colorSpace),ze=i.get(_),he=i.get(q);if(he.__renderTarget=_,!ze.__hasExternalTextures){const xe=Math.max(1,_.width>>te),$e=Math.max(1,_.height>>te);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,te,Ie,xe,$e,_.depth,0,Fe,ge,null):t.texImage2D(ce,te,Ie,xe,$e,0,Fe,ge,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),Le(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ce,he.__webglTexture,0,Et(_)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ce,he.__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ue(E,_,q){if(n.bindRenderbuffer(n.RENDERBUFFER,E),_.depthBuffer){const se=_.depthTexture,ce=se&&se.isDepthTexture?se.type:null,te=w(_.stencilBuffer,ce),Fe=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=Et(_);Le(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge,te,_.width,_.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,te,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,te,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Fe,n.RENDERBUFFER,E)}else{const se=_.textures;for(let ce=0;ce<se.length;ce++){const te=se[ce],Fe=r.convert(te.format,te.colorSpace),ge=r.convert(te.type),Ie=A(te.internalFormat,Fe,ge,te.colorSpace),ze=Et(_);q&&Le(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,Ie,_.width,_.height):Le(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ze,Ie,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Ie,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function be(E,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const se=i.get(_.depthTexture);se.__renderTarget=_,(!se.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),ne(_.depthTexture,0);const ce=se.__webglTexture,te=Et(_);if(_.depthTexture.format===vs)Le(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0);else if(_.depthTexture.format===Ss)Le(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function et(E){const _=i.get(E),q=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){const se=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),se){const ce=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,se.removeEventListener("dispose",ce)};se.addEventListener("dispose",ce),_.__depthDisposeCallback=ce}_.__boundDepthTexture=se}if(E.depthTexture&&!_.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const se=E.texture.mipmaps;se&&se.length>0?be(_.__webglFramebuffer[0],E):be(_.__webglFramebuffer,E)}else if(q){_.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[se]),_.__webglDepthbuffer[se]===void 0)_.__webglDepthbuffer[se]=n.createRenderbuffer(),Ue(_.__webglDepthbuffer[se],E,!1);else{const ce=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=_.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,te)}}else{const se=E.texture.mipmaps;if(se&&se.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Ue(_.__webglDepthbuffer,E,!1);else{const ce=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,te)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function wt(E,_,q){const se=i.get(E);_!==void 0&&ye(se.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&et(E)}function C(E){const _=E.texture,q=i.get(E),se=i.get(_);E.addEventListener("dispose",I);const ce=E.textures,te=E.isWebGLCubeRenderTarget===!0,Fe=ce.length>1;if(Fe||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=_.version,a.memory.textures++),te){q.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(_.mipmaps&&_.mipmaps.length>0){q.__webglFramebuffer[ge]=[];for(let Ie=0;Ie<_.mipmaps.length;Ie++)q.__webglFramebuffer[ge][Ie]=n.createFramebuffer()}else q.__webglFramebuffer[ge]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){q.__webglFramebuffer=[];for(let ge=0;ge<_.mipmaps.length;ge++)q.__webglFramebuffer[ge]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Fe)for(let ge=0,Ie=ce.length;ge<Ie;ge++){const ze=i.get(ce[ge]);ze.__webglTexture===void 0&&(ze.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&Le(E)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ge=0;ge<ce.length;ge++){const Ie=ce[ge];q.__webglColorRenderbuffer[ge]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[ge]);const ze=r.convert(Ie.format,Ie.colorSpace),he=r.convert(Ie.type),xe=A(Ie.internalFormat,ze,he,Ie.colorSpace,E.isXRRenderTarget===!0),$e=Et(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,$e,xe,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,q.__webglColorRenderbuffer[ge])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Ue(q.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),_e(n.TEXTURE_CUBE_MAP,_);for(let ge=0;ge<6;ge++)if(_.mipmaps&&_.mipmaps.length>0)for(let Ie=0;Ie<_.mipmaps.length;Ie++)ye(q.__webglFramebuffer[ge][Ie],E,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie);else ye(q.__webglFramebuffer[ge],E,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(_)&&u(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let ge=0,Ie=ce.length;ge<Ie;ge++){const ze=ce[ge],he=i.get(ze);let xe=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(xe=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,he.__webglTexture),_e(xe,ze),ye(q.__webglFramebuffer,E,ze,n.COLOR_ATTACHMENT0+ge,xe,0),m(ze)&&u(xe)}t.unbindTexture()}else{let ge=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ge=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,se.__webglTexture),_e(ge,_),_.mipmaps&&_.mipmaps.length>0)for(let Ie=0;Ie<_.mipmaps.length;Ie++)ye(q.__webglFramebuffer[Ie],E,_,n.COLOR_ATTACHMENT0,ge,Ie);else ye(q.__webglFramebuffer,E,_,n.COLOR_ATTACHMENT0,ge,0);m(_)&&u(ge),t.unbindTexture()}E.depthBuffer&&et(E)}function at(E){const _=E.textures;for(let q=0,se=_.length;q<se;q++){const ce=_[q];if(m(ce)){const te=T(E),Fe=i.get(ce).__webglTexture;t.bindTexture(te,Fe),u(te),t.unbindTexture()}}}const Je=[],Ve=[];function De(E){if(E.samples>0){if(Le(E)===!1){const _=E.textures,q=E.width,se=E.height;let ce=n.COLOR_BUFFER_BIT;const te=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Fe=i.get(E),ge=_.length>1;if(ge)for(let ze=0;ze<_.length;ze++)t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);const Ie=E.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let ze=0;ze<_.length;ze++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),ge){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[ze]);const he=i.get(_[ze]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,he,0)}n.blitFramebuffer(0,0,q,se,0,0,q,se,ce,n.NEAREST),l===!0&&(Je.length=0,Ve.length=0,Je.push(n.COLOR_ATTACHMENT0+ze),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Je.push(te),Ve.push(te),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ve)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Je))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ge)for(let ze=0;ze<_.length;ze++){t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[ze]);const he=i.get(_[ze]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.TEXTURE_2D,he,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const _=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function Et(E){return Math.min(s.maxSamples,E.samples)}function Le(E){const _=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ye(E){const _=a.render.frame;h.get(E)!==_&&(h.set(E,_),E.update())}function Mt(E,_){const q=E.colorSpace,se=E.format,ce=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||q!==Zi&&q!==zn&&(vt.getTransfer(q)===bt?(se!==Tn||ce!==Ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),_}function xt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=X,this.setTexture2D=ne,this.setTexture2DArray=ie,this.setTexture3D=le,this.setTextureCube=Q,this.rebindTextures=wt,this.setupRenderTarget=C,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Le}function y0(n,e){function t(i,s=zn){let r;const a=vt.getTransfer(s);if(i===Ln)return n.UNSIGNED_BYTE;if(i===Ya)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ka)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Tl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Al)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===wl)return n.BYTE;if(i===El)return n.SHORT;if(i===gs)return n.UNSIGNED_SHORT;if(i===qa)return n.INT;if(i===xi)return n.UNSIGNED_INT;if(i===kn)return n.FLOAT;if(i===Gn)return n.HALF_FLOAT;if(i===Rl)return n.ALPHA;if(i===Cl)return n.RGB;if(i===Tn)return n.RGBA;if(i===vs)return n.DEPTH_COMPONENT;if(i===Ss)return n.DEPTH_STENCIL;if(i===Pl)return n.RED;if(i===Za)return n.RED_INTEGER;if(i===Dl)return n.RG;if(i===$a)return n.RG_INTEGER;if(i===ja)return n.RGBA_INTEGER;if(i===er||i===tr||i===nr||i===ir)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ua||i===fa||i===da||i===pa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ua)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===da)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===pa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ma||i===ga||i===_a)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ma||i===ga)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===_a)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===va||i===Sa||i===Ma||i===xa||i===ya||i===ba||i===wa||i===Ea||i===Ta||i===Aa||i===Ra||i===Ca||i===Pa||i===Da)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===va)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Sa)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ma)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xa)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ya)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ba)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wa)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ea)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ta)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Aa)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ra)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ca)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pa)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Da)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===La||i===Ia||i===Ua)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===La)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ia)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ua)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Na||i===Fa||i===Oa||i===Ba)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Na)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Fa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ba)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_s?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const b0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w0=`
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

}`;class E0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Wl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new en({vertexShader:b0,fragmentShader:w0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new me(new Ct(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class T0 extends Qi{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,p=null,d=null,g=null;const S=typeof XRWebGLBinding<"u",m=new E0,u={},T=t.getContextAttributes();let A=null,w=null;const N=[],P=[],I=new je;let H=null;const b=new _n;b.viewport=new Ft;const y=new _n;y.viewport=new Ft;const R=[b,y],X=new Xh;let Z=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ae=N[j];return ae===void 0&&(ae=new Fr,N[j]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(j){let ae=N[j];return ae===void 0&&(ae=new Fr,N[j]=ae),ae.getGripSpace()},this.getHand=function(j){let ae=N[j];return ae===void 0&&(ae=new Fr,N[j]=ae),ae.getHandSpace()};function ne(j){const ae=P.indexOf(j.inputSource);if(ae===-1)return;const ye=N[ae];ye!==void 0&&(ye.update(j.inputSource,j.frame,c||a),ye.dispatchEvent({type:j.type,data:j.inputSource}))}function ie(){s.removeEventListener("select",ne),s.removeEventListener("selectstart",ne),s.removeEventListener("selectend",ne),s.removeEventListener("squeeze",ne),s.removeEventListener("squeezestart",ne),s.removeEventListener("squeezeend",ne),s.removeEventListener("end",ie),s.removeEventListener("inputsourceschange",le);for(let j=0;j<N.length;j++){const ae=P[j];ae!==null&&(P[j]=null,N[j].disconnect(ae))}Z=null,G=null,m.reset();for(const j in u)delete u[j];e.setRenderTarget(A),d=null,p=null,f=null,s=null,w=null,We.stop(),i.isPresenting=!1,e.setPixelRatio(H),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",ne),s.addEventListener("selectstart",ne),s.addEventListener("selectend",ne),s.addEventListener("squeeze",ne),s.addEventListener("squeezestart",ne),s.addEventListener("squeezeend",ne),s.addEventListener("end",ie),s.addEventListener("inputsourceschange",le),T.xrCompatible!==!0&&await t.makeXRCompatible(),H=e.getPixelRatio(),e.getSize(I),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Ue=null,be=null;T.depth&&(be=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=T.stencil?Ss:vs,Ue=T.stencil?_s:xi);const et={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(et),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),w=new Rn(p.textureWidth,p.textureHeight,{format:Tn,type:Ln,depthTexture:new Vl(p.textureWidth,p.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const ye={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Rn(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),We.setContext(s),We.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function le(j){for(let ae=0;ae<j.removed.length;ae++){const ye=j.removed[ae],Ue=P.indexOf(ye);Ue>=0&&(P[Ue]=null,N[Ue].disconnect(ye))}for(let ae=0;ae<j.added.length;ae++){const ye=j.added[ae];let Ue=P.indexOf(ye);if(Ue===-1){for(let et=0;et<N.length;et++)if(et>=P.length){P.push(ye),Ue=et;break}else if(P[et]===null){P[et]=ye,Ue=et;break}if(Ue===-1)break}const be=N[Ue];be&&be.connect(ye)}}const Q=new B,ue=new B;function Ae(j,ae,ye){Q.setFromMatrixPosition(ae.matrixWorld),ue.setFromMatrixPosition(ye.matrixWorld);const Ue=Q.distanceTo(ue),be=ae.projectionMatrix.elements,et=ye.projectionMatrix.elements,wt=be[14]/(be[10]-1),C=be[14]/(be[10]+1),at=(be[9]+1)/be[5],Je=(be[9]-1)/be[5],Ve=(be[8]-1)/be[0],De=(et[8]+1)/et[0],Et=wt*Ve,Le=wt*De,Ye=Ue/(-Ve+De),Mt=Ye*-Ve;if(ae.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Mt),j.translateZ(Ye),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),be[10]===-1)j.projectionMatrix.copy(ae.projectionMatrix),j.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{const xt=wt+Ye,E=C+Ye,_=Et-Mt,q=Le+(Ue-Mt),se=at*C/E*xt,ce=Je*C/E*xt;j.projectionMatrix.makePerspective(_,q,se,ce,xt,E),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function W(j,ae){ae===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ae.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ae=j.near,ye=j.far;m.texture!==null&&(m.depthNear>0&&(ae=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),X.near=y.near=b.near=ae,X.far=y.far=b.far=ye,(Z!==X.near||G!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),Z=X.near,G=X.far),X.layers.mask=j.layers.mask|6,b.layers.mask=X.layers.mask&3,y.layers.mask=X.layers.mask&5;const Ue=j.parent,be=X.cameras;W(X,Ue);for(let et=0;et<be.length;et++)W(be[et],Ue);be.length===2?Ae(X,b,y):X.projectionMatrix.copy(b.projectionMatrix),_e(j,X,Ue)};function _e(j,ae,ye){ye===null?j.matrix.copy(ae.matrixWorld):(j.matrix.copy(ye.matrixWorld),j.matrix.invert(),j.matrix.multiply(ae.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ae.projectionMatrix),j.projectionMatrixInverse.copy(ae.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ms*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(j){l=j,p!==null&&(p.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(j){return u[j]};let Oe=null;function Ne(j,ae){if(h=ae.getViewerPose(c||a),g=ae,h!==null){const ye=h.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let Ue=!1;ye.length!==X.cameras.length&&(X.cameras.length=0,Ue=!0);for(let C=0;C<ye.length;C++){const at=ye[C];let Je=null;if(d!==null)Je=d.getViewport(at);else{const De=f.getViewSubImage(p,at);Je=De.viewport,C===0&&(e.setRenderTargetTextures(w,De.colorTexture,De.depthStencilTexture),e.setRenderTarget(w))}let Ve=R[C];Ve===void 0&&(Ve=new _n,Ve.layers.enable(C),Ve.viewport=new Ft,R[C]=Ve),Ve.matrix.fromArray(at.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(at.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(Je.x,Je.y,Je.width,Je.height),C===0&&(X.matrix.copy(Ve.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Ue===!0&&X.cameras.push(Ve)}const be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){f=i.getBinding();const C=f.getDepthInformation(ye[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(be&&be.includes("camera-access")&&S){e.state.unbindTexture(),f=i.getBinding();for(let C=0;C<ye.length;C++){const at=ye[C].camera;if(at){let Je=u[at];Je||(Je=new Wl,u[at]=Je);const Ve=f.getCameraImage(at);Je.sourceTexture=Ve}}}}for(let ye=0;ye<N.length;ye++){const Ue=P[ye],be=N[ye];Ue!==null&&be!==void 0&&be.update(Ue,ae,c||a)}Oe&&Oe(j,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),g=null}const We=new ql;We.setAnimationLoop(Ne),this.setAnimationLoop=function(j){Oe=j},this.dispose=function(){}}}const fi=new Cn,A0=new Pt;function R0(n,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,zl(n)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,T,A,w){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),f(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),p(m,u),u.isMeshPhysicalMaterial&&d(m,u,w)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),S(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,T,A):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===tn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===tn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const T=e.get(u),A=T.envMap,w=T.envMapRotation;A&&(m.envMap.value=A,fi.copy(w),fi.x*=-1,fi.y*=-1,fi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),m.envMapRotation.value.setFromMatrix4(A0.makeRotationFromEuler(fi)),m.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,T,A){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*T,m.scale.value=A*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function f(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function p(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function d(m,u,T){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===tn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function S(m,u){const T=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function C0(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,A){const w=A.program;i.uniformBlockBinding(T,w)}function c(T,A){let w=s[T.id];w===void 0&&(g(T),w=h(T),s[T.id]=w,T.addEventListener("dispose",m));const N=A.program;i.updateUBOMapping(T,N);const P=e.render.frame;r[T.id]!==P&&(p(T),r[T.id]=P)}function h(T){const A=f();T.__bindingPointIndex=A;const w=n.createBuffer(),N=T.__size,P=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,N,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,A,w),w}function f(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(T){const A=s[T.id],w=T.uniforms,N=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let P=0,I=w.length;P<I;P++){const H=Array.isArray(w[P])?w[P]:[w[P]];for(let b=0,y=H.length;b<y;b++){const R=H[b];if(d(R,P,b,N)===!0){const X=R.__offset,Z=Array.isArray(R.value)?R.value:[R.value];let G=0;for(let ne=0;ne<Z.length;ne++){const ie=Z[ne],le=S(ie);typeof ie=="number"||typeof ie=="boolean"?(R.__data[0]=ie,n.bufferSubData(n.UNIFORM_BUFFER,X+G,R.__data)):ie.isMatrix3?(R.__data[0]=ie.elements[0],R.__data[1]=ie.elements[1],R.__data[2]=ie.elements[2],R.__data[3]=0,R.__data[4]=ie.elements[3],R.__data[5]=ie.elements[4],R.__data[6]=ie.elements[5],R.__data[7]=0,R.__data[8]=ie.elements[6],R.__data[9]=ie.elements[7],R.__data[10]=ie.elements[8],R.__data[11]=0):(ie.toArray(R.__data,G),G+=le.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,X,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(T,A,w,N){const P=T.value,I=A+"_"+w;if(N[I]===void 0)return typeof P=="number"||typeof P=="boolean"?N[I]=P:N[I]=P.clone(),!0;{const H=N[I];if(typeof P=="number"||typeof P=="boolean"){if(H!==P)return N[I]=P,!0}else if(H.equals(P)===!1)return H.copy(P),!0}return!1}function g(T){const A=T.uniforms;let w=0;const N=16;for(let I=0,H=A.length;I<H;I++){const b=Array.isArray(A[I])?A[I]:[A[I]];for(let y=0,R=b.length;y<R;y++){const X=b[y],Z=Array.isArray(X.value)?X.value:[X.value];for(let G=0,ne=Z.length;G<ne;G++){const ie=Z[G],le=S(ie),Q=w%N,ue=Q%le.boundary,Ae=Q+ue;w+=ue,Ae!==0&&N-Ae<le.storage&&(w+=N-Ae),X.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=w,w+=le.storage}}}const P=w%N;return P>0&&(w+=N-P),T.__size=w,T.__cache={},this}function S(T){const A={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(A.boundary=4,A.storage=4):T.isVector2?(A.boundary=8,A.storage=8):T.isVector3||T.isColor?(A.boundary=16,A.storage=12):T.isVector4?(A.boundary=16,A.storage=16):T.isMatrix3?(A.boundary=48,A.storage=48):T.isMatrix4?(A.boundary=64,A.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),A}function m(T){const A=T.target;A.removeEventListener("dispose",m);const w=a.indexOf(A.__bindingPointIndex);a.splice(w,1),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function u(){for(const T in s)n.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:l,update:c,dispose:u}}class P0{constructor(e={}){const{canvas:t=ih(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),S=new Int32Array(4);let m=null,u=null;const T=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let N=!1;this._outputColorSpace=on;let P=0,I=0,H=null,b=-1,y=null;const R=new Ft,X=new Ft;let Z=null;const G=new ve(0);let ne=0,ie=t.width,le=t.height,Q=1,ue=null,Ae=null;const W=new Ft(0,0,ie,le),_e=new Ft(0,0,ie,le);let Oe=!1;const Ne=new io;let We=!1,j=!1;const ae=new Pt,ye=new B,Ue=new Ft,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function wt(){return H===null?Q:1}let C=i;function at(v,k){return t.getContext(v,k)}try{const v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Wa}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",de,!1),C===null){const k="webgl2";if(C=at(k,v),C===null)throw at(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Je,Ve,De,Et,Le,Ye,Mt,xt,E,_,q,se,ce,te,Fe,ge,Ie,ze,he,xe,$e,ke,we,it;function z(){Je=new kd(C),Je.init(),ke=new y0(C,Je),Ve=new Id(C,Je,e,ke),De=new M0(C,Je),Ve.reversedDepthBuffer&&p&&De.buffers.depth.setReversed(!0),Et=new Vd(C),Le=new o0,Ye=new x0(C,Je,De,Le,Ve,ke,Et),Mt=new Nd(w),xt=new zd(w),E=new Kh(C),we=new Dd(C,E),_=new Hd(C,E,Et,we),q=new Xd(C,_,E,Et),he=new Wd(C,Ve,Ye),ge=new Ud(Le),se=new a0(w,Mt,xt,Je,Ve,we,ge),ce=new R0(w,Le),te=new c0,Fe=new m0(Je),ze=new Pd(w,Mt,xt,De,q,d,l),Ie=new v0(w,q,Ve),it=new C0(C,Et,Ve,De),xe=new Ld(C,Je,Et),$e=new Gd(C,Je,Et),Et.programs=se.programs,w.capabilities=Ve,w.extensions=Je,w.properties=Le,w.renderLists=te,w.shadowMap=Ie,w.state=De,w.info=Et}z();const pe=new T0(w,C);this.xr=pe,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const v=Je.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){const v=Je.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(v){v!==void 0&&(Q=v,this.setSize(ie,le,!1))},this.getSize=function(v){return v.set(ie,le)},this.setSize=function(v,k,K=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ie=v,le=k,t.width=Math.floor(v*Q),t.height=Math.floor(k*Q),K===!0&&(t.style.width=v+"px",t.style.height=k+"px"),this.setViewport(0,0,v,k)},this.getDrawingBufferSize=function(v){return v.set(ie*Q,le*Q).floor()},this.setDrawingBufferSize=function(v,k,K){ie=v,le=k,Q=K,t.width=Math.floor(v*K),t.height=Math.floor(k*K),this.setViewport(0,0,v,k)},this.getCurrentViewport=function(v){return v.copy(R)},this.getViewport=function(v){return v.copy(W)},this.setViewport=function(v,k,K,$){v.isVector4?W.set(v.x,v.y,v.z,v.w):W.set(v,k,K,$),De.viewport(R.copy(W).multiplyScalar(Q).round())},this.getScissor=function(v){return v.copy(_e)},this.setScissor=function(v,k,K,$){v.isVector4?_e.set(v.x,v.y,v.z,v.w):_e.set(v,k,K,$),De.scissor(X.copy(_e).multiplyScalar(Q).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(v){De.setScissorTest(Oe=v)},this.setOpaqueSort=function(v){ue=v},this.setTransparentSort=function(v){Ae=v},this.getClearColor=function(v){return v.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(v=!0,k=!0,K=!0){let $=0;if(v){let V=!1;if(H!==null){const fe=H.texture.format;V=fe===ja||fe===$a||fe===Za}if(V){const fe=H.texture.type,Se=fe===Ln||fe===xi||fe===gs||fe===_s||fe===Ya||fe===Ka,Re=ze.getClearColor(),Ee=ze.getClearAlpha(),Ge=Re.r,qe=Re.g,Xe=Re.b;Se?(g[0]=Ge,g[1]=qe,g[2]=Xe,g[3]=Ee,C.clearBufferuiv(C.COLOR,0,g)):(S[0]=Ge,S[1]=qe,S[2]=Xe,S[3]=Ee,C.clearBufferiv(C.COLOR,0,S))}else $|=C.COLOR_BUFFER_BIT}k&&($|=C.DEPTH_BUFFER_BIT),K&&($|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",de,!1),ze.dispose(),te.dispose(),Fe.dispose(),Le.dispose(),Mt.dispose(),xt.dispose(),q.dispose(),we.dispose(),it.dispose(),se.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",L),pe.removeEventListener("sessionend",O),F.stop()};function Me(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;const v=Et.autoReset,k=Ie.enabled,K=Ie.autoUpdate,$=Ie.needsUpdate,V=Ie.type;z(),Et.autoReset=v,Ie.enabled=k,Ie.autoUpdate=K,Ie.needsUpdate=$,Ie.type=V}function de(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function oe(v){const k=v.target;k.removeEventListener("dispose",oe),Ce(k)}function Ce(v){tt(v),Le.remove(v)}function tt(v){const k=Le.get(v).programs;k!==void 0&&(k.forEach(function(K){se.releaseProgram(K)}),v.isShaderMaterial&&se.releaseShaderCache(v))}this.renderBufferDirect=function(v,k,K,$,V,fe){k===null&&(k=be);const Se=V.isMesh&&V.matrixWorld.determinant()<0,Re=ot(v,k,K,$,V);De.setMaterial($,Se);let Ee=K.index,Ge=1;if($.wireframe===!0){if(Ee=_.getWireframeAttribute(K),Ee===void 0)return;Ge=2}const qe=K.drawRange,Xe=K.attributes.position;let ct=qe.start*Ge,yt=(qe.start+qe.count)*Ge;fe!==null&&(ct=Math.max(ct,fe.start*Ge),yt=Math.min(yt,(fe.start+fe.count)*Ge)),Ee!==null?(ct=Math.max(ct,0),yt=Math.min(yt,Ee.count)):Xe!=null&&(ct=Math.max(ct,0),yt=Math.min(yt,Xe.count));const Ut=yt-ct;if(Ut<0||Ut===1/0)return;we.setup(V,$,Re,K,Ee);let Rt,Tt=xe;if(Ee!==null&&(Rt=E.get(Ee),Tt=$e,Tt.setIndex(Rt)),V.isMesh)$.wireframe===!0?(De.setLineWidth($.wireframeLinewidth*wt()),Tt.setMode(C.LINES)):Tt.setMode(C.TRIANGLES);else if(V.isLine){let Ze=$.linewidth;Ze===void 0&&(Ze=1),De.setLineWidth(Ze*wt()),V.isLineSegments?Tt.setMode(C.LINES):V.isLineLoop?Tt.setMode(C.LINE_LOOP):Tt.setMode(C.LINE_STRIP)}else V.isPoints?Tt.setMode(C.POINTS):V.isSprite&&Tt.setMode(C.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ys("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Je.get("WEBGL_multi_draw"))Tt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ze=V._multiDrawStarts,Dt=V._multiDrawCounts,gt=V._multiDrawCount,cn=Ee?E.get(Ee).bytesPerElement:1,wi=Le.get($).currentProgram.getUniforms();for(let hn=0;hn<gt;hn++)wi.setValue(C,"_gl_DrawID",hn),Tt.render(Ze[hn]/cn,Dt[hn])}else if(V.isInstancedMesh)Tt.renderInstances(ct,Ut,V.count);else if(K.isInstancedBufferGeometry){const Ze=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Dt=Math.min(K.instanceCount,Ze);Tt.renderInstances(ct,Ut,Dt)}else Tt.render(ct,Ut)};function pt(v,k,K){v.transparent===!0&&v.side===Bt&&v.forceSinglePass===!1?(v.side=tn,v.needsUpdate=!0,re(v,k,K),v.side=Qn,v.needsUpdate=!0,re(v,k,K),v.side=Bt):re(v,k,K)}this.compile=function(v,k,K=null){K===null&&(K=v),u=Fe.get(K),u.init(k),A.push(u),K.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),v!==K&&v.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),u.setupLights();const $=new Set;return v.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const fe=V.material;if(fe)if(Array.isArray(fe))for(let Se=0;Se<fe.length;Se++){const Re=fe[Se];pt(Re,K,V),$.add(Re)}else pt(fe,K,V),$.add(fe)}),u=A.pop(),$},this.compileAsync=function(v,k,K=null){const $=this.compile(v,k,K);return new Promise(V=>{function fe(){if($.forEach(function(Se){Le.get(Se).currentProgram.isReady()&&$.delete(Se)}),$.size===0){V(v);return}setTimeout(fe,10)}Je.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let mt=null;function U(v){mt&&mt(v)}function L(){F.stop()}function O(){F.start()}const F=new ql;F.setAnimationLoop(U),typeof self<"u"&&F.setContext(self),this.setAnimationLoop=function(v){mt=v,pe.setAnimationLoop(v),v===null?F.stop():F.start()},pe.addEventListener("sessionstart",L),pe.addEventListener("sessionend",O),this.render=function(v,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(k),k=pe.getCamera()),v.isScene===!0&&v.onBeforeRender(w,v,k,H),u=Fe.get(v,A.length),u.init(k),A.push(u),ae.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Ne.setFromProjectionMatrix(ae,Dn,k.reversedDepth),j=this.localClippingEnabled,We=ge.init(this.clippingPlanes,j),m=te.get(v,T.length),m.init(),T.push(m),pe.enabled===!0&&pe.isPresenting===!0){const fe=w.xr.getDepthSensingMesh();fe!==null&&M(fe,k,-1/0,w.sortObjects)}M(v,k,0,w.sortObjects),m.finish(),w.sortObjects===!0&&m.sort(ue,Ae),et=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,et&&ze.addToRenderList(m,v),this.info.render.frame++,We===!0&&ge.beginShadows();const K=u.state.shadowsArray;Ie.render(K,v,k),We===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,V=m.transmissive;if(u.setupLights(),k.isArrayCamera){const fe=k.cameras;if(V.length>0)for(let Se=0,Re=fe.length;Se<Re;Se++){const Ee=fe[Se];D($,V,v,Ee)}et&&ze.render(v);for(let Se=0,Re=fe.length;Se<Re;Se++){const Ee=fe[Se];x(m,v,Ee,Ee.viewport)}}else V.length>0&&D($,V,v,k),et&&ze.render(v),x(m,v,k);H!==null&&I===0&&(Ye.updateMultisampleRenderTarget(H),Ye.updateRenderTargetMipmap(H)),v.isScene===!0&&v.onAfterRender(w,v,k),we.resetDefaultState(),b=-1,y=null,A.pop(),A.length>0?(u=A[A.length-1],We===!0&&ge.setGlobalState(w.clippingPlanes,u.state.camera)):u=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function M(v,k,K,$){if(v.visible===!1)return;if(v.layers.test(k.layers)){if(v.isGroup)K=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(k);else if(v.isLight)u.pushLight(v),v.castShadow&&u.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||Ne.intersectsSprite(v)){$&&Ue.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ae);const Se=q.update(v),Re=v.material;Re.visible&&m.push(v,Se,Re,K,Ue.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||Ne.intersectsObject(v))){const Se=q.update(v),Re=v.material;if($&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ue.copy(v.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Ue.copy(Se.boundingSphere.center)),Ue.applyMatrix4(v.matrixWorld).applyMatrix4(ae)),Array.isArray(Re)){const Ee=Se.groups;for(let Ge=0,qe=Ee.length;Ge<qe;Ge++){const Xe=Ee[Ge],ct=Re[Xe.materialIndex];ct&&ct.visible&&m.push(v,Se,ct,K,Ue.z,Xe)}}else Re.visible&&m.push(v,Se,Re,K,Ue.z,null)}}const fe=v.children;for(let Se=0,Re=fe.length;Se<Re;Se++)M(fe[Se],k,K,$)}function x(v,k,K,$){const V=v.opaque,fe=v.transmissive,Se=v.transparent;u.setupLightsView(K),We===!0&&ge.setGlobalState(w.clippingPlanes,K),$&&De.viewport(R.copy($)),V.length>0&&Y(V,k,K),fe.length>0&&Y(fe,k,K),Se.length>0&&Y(Se,k,K),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function D(v,k,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[$.id]===void 0&&(u.state.transmissionRenderTarget[$.id]=new Rn(1,1,{generateMipmaps:!0,type:Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float")?Gn:Ln,minFilter:$n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vt.workingColorSpace}));const fe=u.state.transmissionRenderTarget[$.id],Se=$.viewport||R;fe.setSize(Se.z*w.transmissionResolutionScale,Se.w*w.transmissionResolutionScale);const Re=w.getRenderTarget(),Ee=w.getActiveCubeFace(),Ge=w.getActiveMipmapLevel();w.setRenderTarget(fe),w.getClearColor(G),ne=w.getClearAlpha(),ne<1&&w.setClearColor(16777215,.5),w.clear(),et&&ze.render(K);const qe=w.toneMapping;w.toneMapping=Jn;const Xe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),u.setupLightsView($),We===!0&&ge.setGlobalState(w.clippingPlanes,$),Y(v,K,$),Ye.updateMultisampleRenderTarget(fe),Ye.updateRenderTargetMipmap(fe),Je.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let yt=0,Ut=k.length;yt<Ut;yt++){const Rt=k[yt],Tt=Rt.object,Ze=Rt.geometry,Dt=Rt.material,gt=Rt.group;if(Dt.side===Bt&&Tt.layers.test($.layers)){const cn=Dt.side;Dt.side=tn,Dt.needsUpdate=!0,J(Tt,K,$,Ze,Dt,gt),Dt.side=cn,Dt.needsUpdate=!0,ct=!0}}ct===!0&&(Ye.updateMultisampleRenderTarget(fe),Ye.updateRenderTargetMipmap(fe))}w.setRenderTarget(Re,Ee,Ge),w.setClearColor(G,ne),Xe!==void 0&&($.viewport=Xe),w.toneMapping=qe}function Y(v,k,K){const $=k.isScene===!0?k.overrideMaterial:null;for(let V=0,fe=v.length;V<fe;V++){const Se=v[V],Re=Se.object,Ee=Se.geometry,Ge=Se.group;let qe=Se.material;qe.allowOverride===!0&&$!==null&&(qe=$),Re.layers.test(K.layers)&&J(Re,k,K,Ee,qe,Ge)}}function J(v,k,K,$,V,fe){v.onBeforeRender(w,k,K,$,V,fe),v.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),V.onBeforeRender(w,k,K,$,v,fe),V.transparent===!0&&V.side===Bt&&V.forceSinglePass===!1?(V.side=tn,V.needsUpdate=!0,w.renderBufferDirect(K,k,$,V,v,fe),V.side=Qn,V.needsUpdate=!0,w.renderBufferDirect(K,k,$,V,v,fe),V.side=Bt):w.renderBufferDirect(K,k,$,V,v,fe),v.onAfterRender(w,k,K,$,V,fe)}function re(v,k,K){k.isScene!==!0&&(k=be);const $=Le.get(v),V=u.state.lights,fe=u.state.shadowsArray,Se=V.state.version,Re=se.getParameters(v,V.state,fe,k,K),Ee=se.getProgramCacheKey(Re);let Ge=$.programs;$.environment=v.isMeshStandardMaterial?k.environment:null,$.fog=k.fog,$.envMap=(v.isMeshStandardMaterial?xt:Mt).get(v.envMap||$.environment),$.envMapRotation=$.environment!==null&&v.envMap===null?k.environmentRotation:v.envMapRotation,Ge===void 0&&(v.addEventListener("dispose",oe),Ge=new Map,$.programs=Ge);let qe=Ge.get(Ee);if(qe!==void 0){if($.currentProgram===qe&&$.lightsStateVersion===Se)return He(v,Re),qe}else Re.uniforms=se.getUniforms(v),v.onBeforeCompile(Re,w),qe=se.acquireProgram(Re,Ee),Ge.set(Ee,qe),$.uniforms=Re.uniforms;const Xe=$.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Xe.clippingPlanes=ge.uniform),He(v,Re),$.needsLights=Ke(v),$.lightsStateVersion=Se,$.needsLights&&(Xe.ambientLightColor.value=V.state.ambient,Xe.lightProbe.value=V.state.probe,Xe.directionalLights.value=V.state.directional,Xe.directionalLightShadows.value=V.state.directionalShadow,Xe.spotLights.value=V.state.spot,Xe.spotLightShadows.value=V.state.spotShadow,Xe.rectAreaLights.value=V.state.rectArea,Xe.ltc_1.value=V.state.rectAreaLTC1,Xe.ltc_2.value=V.state.rectAreaLTC2,Xe.pointLights.value=V.state.point,Xe.pointLightShadows.value=V.state.pointShadow,Xe.hemisphereLights.value=V.state.hemi,Xe.directionalShadowMap.value=V.state.directionalShadowMap,Xe.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Xe.spotShadowMap.value=V.state.spotShadowMap,Xe.spotLightMatrix.value=V.state.spotLightMatrix,Xe.spotLightMap.value=V.state.spotLightMap,Xe.pointShadowMap.value=V.state.pointShadowMap,Xe.pointShadowMatrix.value=V.state.pointShadowMatrix),$.currentProgram=qe,$.uniformsList=null,qe}function ee(v){if(v.uniformsList===null){const k=v.currentProgram.getUniforms();v.uniformsList=sr.seqWithValue(k.seq,v.uniforms)}return v.uniformsList}function He(v,k){const K=Le.get(v);K.outputColorSpace=k.outputColorSpace,K.batching=k.batching,K.batchingColor=k.batchingColor,K.instancing=k.instancing,K.instancingColor=k.instancingColor,K.instancingMorph=k.instancingMorph,K.skinning=k.skinning,K.morphTargets=k.morphTargets,K.morphNormals=k.morphNormals,K.morphColors=k.morphColors,K.morphTargetsCount=k.morphTargetsCount,K.numClippingPlanes=k.numClippingPlanes,K.numIntersection=k.numClipIntersection,K.vertexAlphas=k.vertexAlphas,K.vertexTangents=k.vertexTangents,K.toneMapping=k.toneMapping}function ot(v,k,K,$,V){k.isScene!==!0&&(k=be),Ye.resetTextureUnits();const fe=k.fog,Se=$.isMeshStandardMaterial?k.environment:null,Re=H===null?w.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Zi,Ee=($.isMeshStandardMaterial?xt:Mt).get($.envMap||Se),Ge=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,qe=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Xe=!!K.morphAttributes.position,ct=!!K.morphAttributes.normal,yt=!!K.morphAttributes.color;let Ut=Jn;$.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ut=w.toneMapping);const Rt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Tt=Rt!==void 0?Rt.length:0,Ze=Le.get($),Dt=u.state.lights;if(We===!0&&(j===!0||v!==y)){const jt=v===y&&$.id===b;ge.setState($,v,jt)}let gt=!1;$.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==Dt.state.version||Ze.outputColorSpace!==Re||V.isBatchedMesh&&Ze.batching===!1||!V.isBatchedMesh&&Ze.batching===!0||V.isBatchedMesh&&Ze.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ze.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ze.instancing===!1||!V.isInstancedMesh&&Ze.instancing===!0||V.isSkinnedMesh&&Ze.skinning===!1||!V.isSkinnedMesh&&Ze.skinning===!0||V.isInstancedMesh&&Ze.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ze.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ze.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ze.instancingMorph===!1&&V.morphTexture!==null||Ze.envMap!==Ee||$.fog===!0&&Ze.fog!==fe||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==ge.numPlanes||Ze.numIntersection!==ge.numIntersection)||Ze.vertexAlphas!==Ge||Ze.vertexTangents!==qe||Ze.morphTargets!==Xe||Ze.morphNormals!==ct||Ze.morphColors!==yt||Ze.toneMapping!==Ut||Ze.morphTargetsCount!==Tt)&&(gt=!0):(gt=!0,Ze.__version=$.version);let cn=Ze.currentProgram;gt===!0&&(cn=re($,k,V));let wi=!1,hn=!1,ns=!1;const Lt=cn.getUniforms(),pn=Ze.uniforms;if(De.useProgram(cn.program)&&(wi=!0,hn=!0,ns=!0),$.id!==b&&(b=$.id,hn=!0),wi||y!==v){De.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Lt.setValue(C,"projectionMatrix",v.projectionMatrix),Lt.setValue(C,"viewMatrix",v.matrixWorldInverse);const rn=Lt.map.cameraPosition;rn!==void 0&&rn.setValue(C,ye.setFromMatrixPosition(v.matrixWorld)),Ve.logarithmicDepthBuffer&&Lt.setValue(C,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Lt.setValue(C,"isOrthographic",v.isOrthographicCamera===!0),y!==v&&(y=v,hn=!0,ns=!0)}if(V.isSkinnedMesh){Lt.setOptional(C,V,"bindMatrix"),Lt.setOptional(C,V,"bindMatrixInverse");const jt=V.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),Lt.setValue(C,"boneTexture",jt.boneTexture,Ye))}V.isBatchedMesh&&(Lt.setOptional(C,V,"batchingTexture"),Lt.setValue(C,"batchingTexture",V._matricesTexture,Ye),Lt.setOptional(C,V,"batchingIdTexture"),Lt.setValue(C,"batchingIdTexture",V._indirectTexture,Ye),Lt.setOptional(C,V,"batchingColorTexture"),V._colorsTexture!==null&&Lt.setValue(C,"batchingColorTexture",V._colorsTexture,Ye));const mn=K.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&he.update(V,K,cn),(hn||Ze.receiveShadow!==V.receiveShadow)&&(Ze.receiveShadow=V.receiveShadow,Lt.setValue(C,"receiveShadow",V.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(pn.envMap.value=Ee,pn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&k.environment!==null&&(pn.envMapIntensity.value=k.environmentIntensity),hn&&(Lt.setValue(C,"toneMappingExposure",w.toneMappingExposure),Ze.needsLights&&Be(pn,ns),fe&&$.fog===!0&&ce.refreshFogUniforms(pn,fe),ce.refreshMaterialUniforms(pn,$,Q,le,u.state.transmissionRenderTarget[v.id]),sr.upload(C,ee(Ze),pn,Ye)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(sr.upload(C,ee(Ze),pn,Ye),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Lt.setValue(C,"center",V.center),Lt.setValue(C,"modelViewMatrix",V.modelViewMatrix),Lt.setValue(C,"normalMatrix",V.normalMatrix),Lt.setValue(C,"modelMatrix",V.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const jt=$.uniformsGroups;for(let rn=0,pr=jt.length;rn<pr;rn++){const ri=jt[rn];it.update(ri,cn),it.bind(ri,cn)}}return cn}function Be(v,k){v.ambientLightColor.needsUpdate=k,v.lightProbe.needsUpdate=k,v.directionalLights.needsUpdate=k,v.directionalLightShadows.needsUpdate=k,v.pointLights.needsUpdate=k,v.pointLightShadows.needsUpdate=k,v.spotLights.needsUpdate=k,v.spotLightShadows.needsUpdate=k,v.rectAreaLights.needsUpdate=k,v.hemisphereLights.needsUpdate=k}function Ke(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(v,k,K){const $=Le.get(v);$.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Le.get(v.texture).__webglTexture=k,Le.get(v.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:K,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,k){const K=Le.get(v);K.__webglFramebuffer=k,K.__useDefaultFramebuffer=k===void 0};const lt=C.createFramebuffer();this.setRenderTarget=function(v,k=0,K=0){H=v,P=k,I=K;let $=!0,V=null,fe=!1,Se=!1;if(v){const Ee=Le.get(v);if(Ee.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(C.FRAMEBUFFER,null),$=!1;else if(Ee.__webglFramebuffer===void 0)Ye.setupRenderTarget(v);else if(Ee.__hasExternalTextures)Ye.rebindTextures(v,Le.get(v.texture).__webglTexture,Le.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){const Xe=v.depthTexture;if(Ee.__boundDepthTexture!==Xe){if(Xe!==null&&Le.has(Xe)&&(v.width!==Xe.image.width||v.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(v)}}const Ge=v.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Se=!0);const qe=Le.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(qe[k])?V=qe[k][K]:V=qe[k],fe=!0):v.samples>0&&Ye.useMultisampledRTT(v)===!1?V=Le.get(v).__webglMultisampledFramebuffer:Array.isArray(qe)?V=qe[K]:V=qe,R.copy(v.viewport),X.copy(v.scissor),Z=v.scissorTest}else R.copy(W).multiplyScalar(Q).floor(),X.copy(_e).multiplyScalar(Q).floor(),Z=Oe;if(K!==0&&(V=lt),De.bindFramebuffer(C.FRAMEBUFFER,V)&&$&&De.drawBuffers(v,V),De.viewport(R),De.scissor(X),De.setScissorTest(Z),fe){const Ee=Le.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ee.__webglTexture,K)}else if(Se){const Ee=k;for(let Ge=0;Ge<v.textures.length;Ge++){const qe=Le.get(v.textures[Ge]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Ge,qe.__webglTexture,K,Ee)}}else if(v!==null&&K!==0){const Ee=Le.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ee.__webglTexture,K)}b=-1},this.readRenderTargetPixels=function(v,k,K,$,V,fe,Se,Re=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Le.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Se!==void 0&&(Ee=Ee[Se]),Ee){De.bindFramebuffer(C.FRAMEBUFFER,Ee);try{const Ge=v.textures[Re],qe=Ge.format,Xe=Ge.type;if(!Ve.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=v.width-$&&K>=0&&K<=v.height-V&&(v.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Re),C.readPixels(k,K,$,V,ke.convert(qe),ke.convert(Xe),fe))}finally{const Ge=H!==null?Le.get(H).__webglFramebuffer:null;De.bindFramebuffer(C.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(v,k,K,$,V,fe,Se,Re=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Le.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Se!==void 0&&(Ee=Ee[Se]),Ee)if(k>=0&&k<=v.width-$&&K>=0&&K<=v.height-V){De.bindFramebuffer(C.FRAMEBUFFER,Ee);const Ge=v.textures[Re],qe=Ge.format,Xe=Ge.type;if(!Ve.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ct=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ct),C.bufferData(C.PIXEL_PACK_BUFFER,fe.byteLength,C.STREAM_READ),v.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Re),C.readPixels(k,K,$,V,ke.convert(qe),ke.convert(Xe),0);const yt=H!==null?Le.get(H).__webglFramebuffer:null;De.bindFramebuffer(C.FRAMEBUFFER,yt);const Ut=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await sh(C,Ut,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ct),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,fe),C.deleteBuffer(ct),C.deleteSync(Ut),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,k=null,K=0){const $=Math.pow(2,-K),V=Math.floor(v.image.width*$),fe=Math.floor(v.image.height*$),Se=k!==null?k.x:0,Re=k!==null?k.y:0;Ye.setTexture2D(v,0),C.copyTexSubImage2D(C.TEXTURE_2D,K,0,0,Se,Re,V,fe),De.unbindTexture()};const Qe=C.createFramebuffer(),ut=C.createFramebuffer();this.copyTextureToTexture=function(v,k,K=null,$=null,V=0,fe=null){fe===null&&(V!==0?(ys("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),fe=V,V=0):fe=0);let Se,Re,Ee,Ge,qe,Xe,ct,yt,Ut;const Rt=v.isCompressedTexture?v.mipmaps[fe]:v.image;if(K!==null)Se=K.max.x-K.min.x,Re=K.max.y-K.min.y,Ee=K.isBox3?K.max.z-K.min.z:1,Ge=K.min.x,qe=K.min.y,Xe=K.isBox3?K.min.z:0;else{const mn=Math.pow(2,-V);Se=Math.floor(Rt.width*mn),Re=Math.floor(Rt.height*mn),v.isDataArrayTexture?Ee=Rt.depth:v.isData3DTexture?Ee=Math.floor(Rt.depth*mn):Ee=1,Ge=0,qe=0,Xe=0}$!==null?(ct=$.x,yt=$.y,Ut=$.z):(ct=0,yt=0,Ut=0);const Tt=ke.convert(k.format),Ze=ke.convert(k.type);let Dt;k.isData3DTexture?(Ye.setTexture3D(k,0),Dt=C.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ye.setTexture2DArray(k,0),Dt=C.TEXTURE_2D_ARRAY):(Ye.setTexture2D(k,0),Dt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,k.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,k.unpackAlignment);const gt=C.getParameter(C.UNPACK_ROW_LENGTH),cn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),wi=C.getParameter(C.UNPACK_SKIP_PIXELS),hn=C.getParameter(C.UNPACK_SKIP_ROWS),ns=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Rt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Rt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ge),C.pixelStorei(C.UNPACK_SKIP_ROWS,qe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Xe);const Lt=v.isDataArrayTexture||v.isData3DTexture,pn=k.isDataArrayTexture||k.isData3DTexture;if(v.isDepthTexture){const mn=Le.get(v),jt=Le.get(k),rn=Le.get(mn.__renderTarget),pr=Le.get(jt.__renderTarget);De.bindFramebuffer(C.READ_FRAMEBUFFER,rn.__webglFramebuffer),De.bindFramebuffer(C.DRAW_FRAMEBUFFER,pr.__webglFramebuffer);for(let ri=0;ri<Ee;ri++)Lt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Le.get(v).__webglTexture,V,Xe+ri),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Le.get(k).__webglTexture,fe,Ut+ri)),C.blitFramebuffer(Ge,qe,Se,Re,ct,yt,Se,Re,C.DEPTH_BUFFER_BIT,C.NEAREST);De.bindFramebuffer(C.READ_FRAMEBUFFER,null),De.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(V!==0||v.isRenderTargetTexture||Le.has(v)){const mn=Le.get(v),jt=Le.get(k);De.bindFramebuffer(C.READ_FRAMEBUFFER,Qe),De.bindFramebuffer(C.DRAW_FRAMEBUFFER,ut);for(let rn=0;rn<Ee;rn++)Lt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,mn.__webglTexture,V,Xe+rn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,mn.__webglTexture,V),pn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,jt.__webglTexture,fe,Ut+rn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,jt.__webglTexture,fe),V!==0?C.blitFramebuffer(Ge,qe,Se,Re,ct,yt,Se,Re,C.COLOR_BUFFER_BIT,C.NEAREST):pn?C.copyTexSubImage3D(Dt,fe,ct,yt,Ut+rn,Ge,qe,Se,Re):C.copyTexSubImage2D(Dt,fe,ct,yt,Ge,qe,Se,Re);De.bindFramebuffer(C.READ_FRAMEBUFFER,null),De.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else pn?v.isDataTexture||v.isData3DTexture?C.texSubImage3D(Dt,fe,ct,yt,Ut,Se,Re,Ee,Tt,Ze,Rt.data):k.isCompressedArrayTexture?C.compressedTexSubImage3D(Dt,fe,ct,yt,Ut,Se,Re,Ee,Tt,Rt.data):C.texSubImage3D(Dt,fe,ct,yt,Ut,Se,Re,Ee,Tt,Ze,Rt):v.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,fe,ct,yt,Se,Re,Tt,Ze,Rt.data):v.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,fe,ct,yt,Rt.width,Rt.height,Tt,Rt.data):C.texSubImage2D(C.TEXTURE_2D,fe,ct,yt,Se,Re,Tt,Ze,Rt);C.pixelStorei(C.UNPACK_ROW_LENGTH,gt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,cn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,wi),C.pixelStorei(C.UNPACK_SKIP_ROWS,hn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ns),fe===0&&k.generateMipmaps&&C.generateMipmap(Dt),De.unbindTexture()},this.initRenderTarget=function(v){Le.get(v).__webglFramebuffer===void 0&&Ye.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Ye.setTextureCube(v,0):v.isData3DTexture?Ye.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Ye.setTexture2DArray(v,0):Ye.setTexture2D(v,0),De.unbindTexture()},this.resetState=function(){P=0,I=0,H=null,De.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}}const rr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ts{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const D0=new ro(-1,1,1,-1,0,1);class L0 extends zt{constructor(){super(),this.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new It([0,2,0,0,2,0],2))}}const I0=new L0;class jl{constructor(e){this._mesh=new me(I0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,D0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class oo extends Ts{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof en?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=cr.clone(e.uniforms),this.material=new en({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new jl(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ml extends Ts{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class U0 extends Ts{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class N0{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new je);this._width=i.width,this._height=i.height,t=new Rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Gn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new oo(rr),this.copyPass.material.blending=Hn,this.clock=new qh}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ml!==void 0&&(a instanceof ml?i=!0:a instanceof U0&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new je);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class F0 extends Ts{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ve}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const O0={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ve(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ji extends Ts{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new je(e.x,e.y):new je(256,256),this.clearColor=new ve(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Rn(r,a,{type:Gn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const f=new Rn(r,a,{type:Gn});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const p=new Rn(r,a,{type:Gn});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}const o=O0;this.highPassUniforms=cr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new en({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new je(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=cr.clone(rr.uniforms),this.blendMaterial=new en({uniforms:this.copyUniforms,vertexShader:rr.vertexShader,fragmentShader:rr.fragmentShader,blending:an,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ve,this._oldClearAlpha=1,this._basic=new dt,this._fsQuad=new jl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new je(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ji.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ji.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new en({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new je(.5,.5)},direction:{value:new je(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new en({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ji.BlurDirectionX=new je(1,0);Ji.BlurDirectionY=new je(0,1);const B0={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new je(1/1024,1/512)}},vertexShader:`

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

		}`},At={seed:1337,player:{walkSpeed:3.4,runSpeed:6.2,turnSpeed:10,gravity:18,jumpVel:7.6,radius:.42,height:.72},camera:{minDist:4.2,maxDist:12,minPitch:.18,maxPitch:1.18,defaultPitch:.42,defaultYaw:Math.PI*.85,defaultDist:7.2},fog:{color:795187},palette:{skyTop:1256018,skyMid:3825290,skyHorizon:15769706},cycle:{fullCycleMinutes:14,startPhase:.72}};function ei(n){let e=n>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ti(n,e){const t=document.createElement("canvas");return t.width=n,t.height=e,t}function ni(n,{srgb:e=!0,repeat:t=!1,anisotropy:i=4,mipmaps:s=!0}={}){const r=new Uh(n);return r.colorSpace=e?on:zn,t&&(r.wrapS=ms,r.wrapT=ms),r.anisotropy=i,r.generateMipmaps=s,r.minFilter=s?$n:vn,r.magFilter=vn,r.needsUpdate=!0,r}function dn(n,e,t,i,s,r){const a=Math.min(r,i/2,s/2);n.beginPath(),n.moveTo(e+a,t),n.arcTo(e+i,t,e+i,t+s,a),n.arcTo(e+i,t+s,e,t+s,a),n.arcTo(e,t+s,e,t,a),n.arcTo(e,t,e+i,t,a),n.closePath()}function jn(n,e,t,i,s=4200,r=.07){for(let a=0;a<s;a++){const o=i()*e,l=i()*t,c=1+i()*3.2,h=i()>.52;n.fillStyle=h?`rgba(255,238,214,${r*(.3+i()*.7)})`:`rgba(0,8,14,${r*1.5*(.3+i()*.7)})`,n.fillRect(o,l,c,c*(.5+i()))}}function _i(n,e,t,i,s,r,a,o){for(let l=0;l<r;l++){const c=i()*e,h=i()*t,f=a+i()*(o-a),p=s[Math.floor(i()*s.length)];for(const d of[-e,0,e])for(const g of[-t,0,t]){const S=n.createRadialGradient(c+d,h+g,0,c+d,h+g,f);S.addColorStop(0,p),S.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=S,n.fillRect(c+d-f,h+g-f,f*2,f*2)}}}const Yr=new Map;function Jl(n,e){return Yr.has(n)||Yr.set(n,e()),Yr.get(n)}function Qs(n){return Jl("ground:"+n,()=>ni(k0(n),{repeat:!0,anisotropy:8}))}function gl(n){return Jl("wall:"+n,()=>ni(z0(n),{repeat:!0,anisotropy:8}))}function z0(n){const i=ti(512,512),s=i.getContext("2d"),r={teal:11,ochre:22,brick:33,concrete:44,jade:55,plum:66,metal:77,wood:88,cream:99,rust:111}[n]||7,a=ei(r);if(n==="brick"){s.fillStyle="#2a1c1c",s.fillRect(0,0,512,512);const l=64,c=32;for(let h=0;h<512/c;h++)for(let f=-1;f<=512/l;f++){const p=h%2*(l/2),d=f*l+p,g=h*c,S=a(),m=["#6a3b30","#754234","#5d342c","#814838","#673a31","#55312b","#7a4032"];s.fillStyle=m[Math.floor(S*m.length)],s.fillRect(d+2,g+2,l-4,c-4),s.fillStyle="rgba(255,205,160,0.06)",s.fillRect(d+2,g+2,l-4,2),s.fillStyle="rgba(0,0,0,0.2)",s.fillRect(d+2,g+c-5,l-4,3),a()>.82&&(s.fillStyle="rgba(20,40,34,0.28)",s.fillRect(d+4+a()*20,g+3,10+a()*16,c-7))}return _i(s,512,512,a,["rgba(8,18,20,0.28)","rgba(255,160,95,0.08)","rgba(20,60,55,0.16)"],14,40,130),jn(s,512,512,a,3800,.08),i}const o={teal:["#1b4547","#235457","#173c41"],jade:["#2a5148","#35655a","#20433f"],ochre:["#7b4a35","#8e583d","#693f30"],plum:["#3a2c4d","#453558","#2d243f"],concrete:["#343f47","#3f4b53","#2a343c"],metal:["#1e2a32","#26343e","#18242c"],wood:["#3c2a21","#4b3427","#30221c"],cream:["#8d7a63","#9b876e","#7c6b58"],rust:["#5c3d32","#6d4737","#4a322c"]}[n]||["#2a3c44","#33474f","#21323a"];if(s.fillStyle=o[0],s.fillRect(0,0,512,512),_i(s,512,512,a,[o[1],o[2],"rgba(8,18,24,0.24)","rgba(255,196,140,0.07)"],22,50,150),n==="metal"||n==="concrete"||n==="plum")for(let h=0;h<512;h+=128)for(let f=0;f<512;f+=128){s.fillStyle=`rgba(0,0,0,${.06+a()*.1})`,a()>.5&&s.fillRect(f+1,h+1,126,126),s.strokeStyle="rgba(3,10,14,0.55)",s.lineWidth=3,s.strokeRect(f+1.5,h+1.5,125,125),s.strokeStyle="rgba(255,225,190,0.09)",s.lineWidth=1,s.beginPath(),s.moveTo(f+3,h+4),s.lineTo(f+128-3,h+4),s.stroke(),s.fillStyle="rgba(4,10,14,0.55)";for(const[p,d]of[[10,10],[118,10],[10,118],[118,118]])s.beginPath(),s.arc(f+p,h+d,2.4,0,7),s.fill();n==="plum"&&a()>.45&&(s.strokeStyle="rgba(255,180,140,0.12)",s.lineWidth=2,s.beginPath(),s.arc(f+128/2,h+128/2,28,0,7),s.moveTo(f+128/2,h+128/2-28),s.lineTo(f+128/2,h+128/2+28),s.stroke())}else if(n==="brick"||n==="wood")if(n==="wood")for(let l=0;l<512;l+=64){s.fillStyle="rgba(0,0,0,0.4)",s.fillRect(0,l,512,3),s.fillStyle="rgba(255,200,150,0.07)",s.fillRect(0,l+3,512,2);for(let c=0;c<3;c++)s.fillStyle=`rgba(${a()>.5?"255,190,130":"10,8,8"},${.05+a()*.05})`,s.fillRect(a()*512,l+6,80+a()*140,2+a()*5)}else{s.strokeStyle="rgba(0,0,0,0.25)",s.lineWidth=2;for(let l=0;l<512;l+=128)s.beginPath(),s.moveTo(0,l),s.lineTo(512,l),s.stroke();s.fillStyle="rgba(255,220,180,0.06)";for(let l=0;l<12;l++)s.fillRect(0,l*42+5,512,1.5)}else{s.strokeStyle="rgba(4,14,18,0.22)",s.lineWidth=2;for(let l=0;l<=512;l+=256)s.beginPath(),s.moveTo(l,0),s.lineTo(l,512),s.stroke();for(let l=0;l<=512;l+=170)s.fillStyle="rgba(3,12,16,0.3)",s.fillRect(0,l,512,3),s.fillStyle="rgba(255,225,190,0.08)",s.fillRect(0,l+3,512,2);for(let l=0;l<16;l++){const c=a()*512,h=a()*512,f=8+a()*34,p=5+a()*16;s.fillStyle=n==="ochre"?"rgba(70,42,34,0.35)":"rgba(8,26,30,0.34)",s.beginPath(),s.ellipse(c,h,f*.5,p*.5,a()*3,0,7),s.fill()}}for(let l=0;l<26;l++){const c=a()*512,h=a()*512,f=50+a()*160,p=s.createLinearGradient(0,h,0,h+f);p.addColorStop(0,"rgba(2,10,14,0.26)"),p.addColorStop(1,"rgba(2,10,14,0)"),s.fillStyle=p,s.fillRect(c,h,1.5+a()*3.5,f)}if(n==="metal"||n==="concrete")for(let l=0;l<8;l++){const c=a()*512,h=a()*512,f=60+a()*120,p=s.createLinearGradient(0,h,0,h+f);p.addColorStop(0,"rgba(150,80,45,0.28)"),p.addColorStop(1,"rgba(150,80,45,0)"),s.fillStyle=p,s.fillRect(c,h,3+a()*5,f)}for(let l=0;l<10;l++){const c=a()*512,h=a()*512,f=s.createRadialGradient(c,h,0,c,h,34+a()*30);f.addColorStop(0,"rgba(58,92,56,0.24)"),f.addColorStop(1,"rgba(40,70,48,0)"),s.fillStyle=f,s.fillRect(c-70,h-70,140,140)}return jn(s,512,512,a,4600,.075),i}function k0(n){const e=ti(512,512),t=e.getContext("2d"),i=ei({asphalt:201,pavers:202,plaza:203,moss:204,market:205,roof:206,woodfloor:207,cobble:208}[n]||200);if(n==="asphalt"){const s=t.createImageData(512,512),r=ei(991);for(let a=0;a<512*512;a++){const l=18+r()*10;s.data[a*4]=l+2,s.data[a*4+1]=l+12,s.data[a*4+2]=l+18,s.data[a*4+3]=255}t.putImageData(s,0,0),_i(t,512,512,i,["rgba(4,12,18,0.4)","rgba(40,80,86,0.2)","rgba(80,95,100,0.1)"],14,30,110);for(let a=0;a<3e3;a++)t.fillStyle=i()>.5?"rgba(150,175,180,0.12)":"rgba(0,6,10,0.3)",t.fillRect(i()*512,i()*512,1+i()*2,1+i()*2);t.strokeStyle="rgba(2,8,12,0.55)";for(let a=0;a<4;a++){let o=i()*512,l=i()*512;t.lineWidth=1+i()*1.5,t.beginPath(),t.moveTo(o,l);for(let c=0;c<9;c++)o+=(i()-.5)*50,l+=(i()-.5)*50,t.lineTo(o,l);t.stroke()}return t.strokeStyle="rgba(0,5,9,0.35)",t.lineWidth=3,t.strokeRect(1.5,1.5,509,509),e}if(n==="pavers"||n==="market"||n==="cobble"){const s=n==="market"?["#5b4a42","#66534a","#53433d","#6e584c","#4c3d39","#61504a"]:n==="cobble"?["#2c3d42","#34474b","#26363c","#3a4b4e","#263b3d"]:["#2b3b42","#33454b","#25343b","#3a4c52","#2e4046"];t.fillStyle="#0d171c",t.fillRect(0,0,512,512);const r=64,a=42.666;for(let o=0;o<12;o++){const l=o%2*(r/2)+(n==="cobble"?(i()-.5)*10:0);for(let c=-1;c<9;c++){const h=c*r+l+2,f=o*a+2,p=s[Math.floor(i()*s.length)];t.fillStyle=p,dn(t,h,f,r-4,a-4,n==="cobble"?7:3),t.fill(),t.fillStyle="rgba(255,220,190,0.06)",t.fillRect(h+2,f+2,r-8,2),t.fillStyle="rgba(0,0,0,0.2)",t.fillRect(h+2,f+a-8,r-8,3),i()>.7&&(t.fillStyle="rgba(52,86,52,0.34)",t.beginPath(),t.ellipse(h+i()*(r-8),f+(i()>.5?a-7:7),8+i()*8,4+i()*3,i()*3,0,7),t.fill())}}return _i(t,512,512,i,["rgba(4,14,18,0.42)","rgba(70,110,100,0.14)","rgba(255,160,100,0.05)"],10,40,110),jn(t,512,512,i,3500,.075),e}if(n==="plaza"){t.fillStyle="#102129",t.fillRect(0,0,512,512);for(let s=0;s<4;s++)for(let r=0;r<4;r++){const a=r*128,o=s*128,l=(r+s)%2===0;t.fillStyle=l?"#243d44":"#1d343d",t.fillRect(a+3,o+3,122,122),t.strokeStyle="rgba(255,205,150,0.16)",t.lineWidth=2,t.strokeRect(a+9,o+9,110,110),t.save(),t.translate(a+64,o+64),t.rotate(Math.PI/4),t.strokeStyle="rgba(190,150,100,0.26)",t.lineWidth=2.5,t.strokeRect(-30,-30,60,60),t.strokeStyle="rgba(100,200,190,0.18)",t.strokeRect(-18,-18,36,36),t.restore(),t.fillStyle="rgba(0,0,0,0.18)",t.fillRect(a+3,o+118,122,7),i()>.68&&(t.fillStyle="rgba(58,96,66,0.32)",t.beginPath(),t.ellipse(a+20+i()*88,o+20+i()*88,16+i()*18,7+i()*8,i()*3,0,7),t.fill())}return _i(t,512,512,i,["rgba(3,12,18,0.36)","rgba(80,140,130,0.12)"],8,50,130),jn(t,512,512,i,3200,.06),e}if(n==="moss"){t.fillStyle="#16281f",t.fillRect(0,0,512,512),_i(t,512,512,i,["rgba(42,74,44,0.75)","rgba(66,98,55,0.5)","rgba(24,48,40,0.65)","rgba(92,110,58,0.34)","rgba(14,28,24,0.6)"],30,26,95);for(let s=0;s<2600;s++){const r=i()*512,a=i()*512;t.strokeStyle=i()>.55?"rgba(108,134,72,0.45)":"rgba(30,62,42,0.5)",t.lineWidth=1,t.beginPath(),t.moveTo(r,a),t.lineTo(r+(i()-.5)*5,a-2-i()*5),t.stroke()}for(let s=0;s<26;s++)t.fillStyle="rgba(50,38,30,0.5)",t.beginPath(),t.ellipse(i()*512,i()*512,4+i()*10,2+i()*5,i()*3,0,7),t.fill();return e}if(n==="roof"){t.fillStyle="#253238",t.fillRect(0,0,512,512),_i(t,512,512,i,["rgba(8,18,24,0.45)","rgba(60,86,92,0.22)","rgba(44,72,56,0.25)"],18,30,100),t.strokeStyle="rgba(4,10,14,0.5)",t.lineWidth=3;for(let s=0;s<=512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();return jn(t,512,512,i,5e3,.09),e}if(n==="woodfloor"){t.fillStyle="#4a3023",t.fillRect(0,0,512,512);for(let s=0;s<8;s++){const r=s*64;for(let a=-1;a<3;a++){const o=s%2*85,l=a*170+o;t.fillStyle=["#583928","#4d3123","#64412d","#422b20","#5d3b29"][Math.floor(i()*5)],t.fillRect(l+2,r+2,166,60),t.fillStyle="rgba(255,210,170,0.07)",t.fillRect(l+2,r+2,166,2),t.fillStyle="rgba(0,0,0,0.3)",t.fillRect(l+2,r+59,166,3);for(let c=0;c<3;c++)t.fillStyle=`rgba(20,10,8,${.1+i()*.1})`,t.fillRect(l+8,r+8+i()*44,40+i()*110,1.5)}}return jn(t,512,512,i,3e3,.05),e}return e}const H0=["warm","amber","teal","pink","cool","dark","warm2"],Kr=new Map;function G0(n){return Kr.has(n)||Kr.set(n,ni(V0(n))),Kr.get(n)}function V0(n){const i=ti(128,192),s=i.getContext("2d"),r=ei([...n].reduce((d,g)=>d+g.charCodeAt(0)*17,3)),a=n==="dark";s.fillStyle=a?"#0a1319":"#16191c",s.fillRect(0,0,128,192),s.fillStyle="rgba(255,225,190,0.08)",s.fillRect(3,3,122,2),s.fillStyle="rgba(0,0,0,0.45)",s.fillRect(9,9,110,174);const o=13,l=13,c=102,h=166,f=s.createLinearGradient(0,l,0,l+h),p={warm:["#ffe1a3","#ffb55f","#c9703a"],amber:["#ffd08a","#ef9342","#8f4b2b"],teal:["#a9f3e8","#3fb8ae","#165e68"],pink:["#ffc9dc","#e7789f","#7e3c74"],cool:["#dbe7ff","#83a3d8","#3b568b"],dark:["#173340","#0e2633","#081722"],warm2:["#ffe7b6","#f4ad68","#a65d43"]}[n];if(f.addColorStop(0,p[0]),f.addColorStop(.55,p[1]),f.addColorStop(1,p[2]),s.fillStyle=f,s.fillRect(o,l,c,h),a){const d=s.createLinearGradient(o,l,o+c,l+h);d.addColorStop(0,"rgba(80,150,170,0.25)"),d.addColorStop(.4,"rgba(20,50,70,0)"),d.addColorStop(1,"rgba(255,140,90,0.14)"),s.fillStyle=d,s.fillRect(o,l,c,h),s.save(),s.beginPath(),s.rect(o,l,c,h),s.clip(),s.fillStyle="rgba(160,220,230,0.1)",s.beginPath(),s.moveTo(o+10,l+h),s.lineTo(o+58,l),s.lineTo(o+82,l),s.lineTo(o+34,l+h),s.fill(),s.fillStyle="rgba(255,180,140,0.08)",s.beginPath(),s.moveTo(o+58,l+h),s.lineTo(o+104,l),s.lineTo(o+112,l),s.lineTo(o+66,l+h),s.fill(),s.restore()}else{const d=o+c*(.35+.3*r()),g=s.createRadialGradient(d,l+38,2,d,l+44,86);g.addColorStop(0,"rgba(255,250,224,0.9)"),g.addColorStop(.25,"rgba(255,235,190,0.35)"),g.addColorStop(1,"rgba(255,210,160,0)"),s.fillStyle=g,s.fillRect(o,l,c,h),s.strokeStyle="rgba(40,24,18,0.7)",s.lineWidth=2,s.beginPath(),s.moveTo(d,l),s.lineTo(d,l+30),s.stroke(),s.fillStyle="rgba(255,250,230,0.95)",s.beginPath(),s.arc(d,l+36,7,0,7),s.fill();const S=Math.floor(r()*5);if(S===0){s.fillStyle=p[2],s.globalAlpha=.78,s.beginPath(),s.moveTo(o,l),s.lineTo(o+30,l),s.quadraticCurveTo(o+16,l+70,o+8,l+h),s.lineTo(o,l+h),s.fill(),s.beginPath(),s.moveTo(o+c,l),s.lineTo(o+c-28,l),s.quadraticCurveTo(o+c-14,l+70,o+c-7,l+h),s.lineTo(o+c,l+h),s.fill(),s.globalAlpha=1,s.strokeStyle="rgba(40,20,14,0.22)",s.lineWidth=2;for(let u=1;u<4;u++)s.beginPath(),s.moveTo(o+u*7,l+4),s.lineTo(o+u*3,l+h-4),s.stroke(),s.beginPath(),s.moveTo(o+c-u*7,l+4),s.lineTo(o+c-u*3,l+h-4),s.stroke();s.fillStyle="rgba(30,46,30,0.78)",_l(s,o+34,l+h-8,.75,r)}else if(S===1){s.fillStyle="rgba(40,24,16,0.32)";for(let u=l+4;u<l+h*(.35+r()*.4);u+=10)s.fillRect(o,u,c,4);s.fillStyle="rgba(30,20,16,0.75)",s.fillRect(o+c-28,l+h-58,3,58),s.beginPath(),s.moveTo(o+c-42,l+h-88),s.lineTo(o+c-12,l+h-88),s.lineTo(o+c-17,l+h-120),s.lineTo(o+c-37,l+h-120),s.fill(),s.fillStyle="rgba(255,230,180,0.55)",s.beginPath(),s.moveTo(o+c-42,l+h-86),s.lineTo(o+c-12,l+h-86),s.lineTo(o+c-17,l+h-100),s.lineTo(o+c-37,l+h-100),s.fill()}else if(S===2){s.fillStyle="rgba(24,18,18,0.88)";const u=o+c*.58,T=l+h-12;s.beginPath(),s.ellipse(u,T-12,15,19,0,0,7),s.fill(),s.beginPath(),s.arc(u,T-36,11,0,7),s.fill(),s.beginPath(),s.moveTo(u-11,T-40),s.lineTo(u-12,T-54),s.lineTo(u-3,T-45),s.fill(),s.beginPath(),s.moveTo(u+11,T-40),s.lineTo(u+12,T-54),s.lineTo(u+3,T-45),s.fill(),s.strokeStyle="rgba(28,52,32,0.8)",s.lineWidth=2;for(let A=0;A<5;A++)s.beginPath(),s.moveTo(o+12+A*5,l),s.quadraticCurveTo(o+8+A*8,l+34+A*8,o+16+A*5,l+50+A*12),s.stroke()}else if(S===3){s.fillStyle="rgba(42,24,16,0.5)";for(let u=l+56;u<l+h-10;u+=36){s.fillRect(o+8,u,c-16,4);for(let T=o+12;T<o+c-14;T+=7)r()>.25&&(s.fillStyle=["rgba(70,40,26,0.65)","rgba(30,64,72,0.65)","rgba(110,50,50,0.6)","rgba(36,34,28,0.7)"][Math.floor(r()*4)],s.fillRect(T,u-6-r()*16,5,22))}s.fillStyle="rgba(30,20,15,0.78)",W0(s,o+84,l+h-12,1)}else{s.fillStyle="rgba(50,28,18,0.35)";for(let u=l+4;u<l+60;u+=9)s.fillRect(o,u,c,4);s.fillStyle="rgba(26,42,28,0.82)",_l(s,o+40,l+h-6,1.15,r),s.fillStyle="rgba(120,60,38,0.8)",s.fillRect(o+27,l+h-22,26,18)}const m=s.createLinearGradient(0,l+h-54,0,l+h);m.addColorStop(0,"rgba(255,160,90,0)"),m.addColorStop(1,"rgba(255,170,95,0.24)"),s.fillStyle=m,s.fillRect(o,l+h-54,c,54)}return s.fillStyle=a?"#081116":"#15181b",s.fillRect(128/2-3,l,6,h),s.fillRect(o,l+h*.47-3,c,6),s.fillStyle="rgba(255,220,180,0.12)",s.fillRect(o,l+h*.47-3,c,1),a||(s.fillStyle="rgba(255,255,255,0.08)",s.beginPath(),s.moveTo(o+14,l+h),s.lineTo(o+c*.45,l),s.lineTo(o+c*.6,l),s.lineTo(o+32,l+h),s.fill()),s.fillStyle="rgba(255,220,185,0.13)",s.fillRect(0,182,128,3),i}function _l(n,e,t,i,s){n.fillStyle="rgba(122,66,40,0.85)",n.fillRect(e-11*i,t-14*i,22*i,14*i);for(let r=0;r<8;r++){const a=-Math.PI/2+(s()-.5)*1.6,o=(22+s()*18)*i;n.beginPath(),n.ellipse(e+Math.cos(a)*o*.55,t-14*i+Math.sin(a)*o*.55,o*.5,5*i,a,0,7),n.fill()}}function W0(n,e,t,i){n.beginPath(),n.ellipse(e,t-14*i,12*i,16*i,0,0,7),n.fill(),n.beginPath(),n.arc(e,t-36*i,10*i,0,7),n.fill(),n.beginPath(),n.moveTo(e-10*i,t-40*i),n.lineTo(e-11*i,t-52*i),n.lineTo(e-2*i,t-44*i),n.fill(),n.beginPath(),n.moveTo(e+10*i,t-40*i),n.lineTo(e+11*i,t-52*i),n.lineTo(e+2*i,t-44*i),n.fill(),n.strokeStyle=n.fillStyle,n.lineWidth=4*i,n.lineCap="round",n.beginPath(),n.moveTo(e+10*i,t-5*i),n.quadraticCurveTo(e+24*i,t-12*i,e+18*i,t-28*i),n.stroke()}const Zr=new Map;function X0(n){return Zr.has(n)||Zr.set(n,ni(q0(n))),Zr.get(n)}function q0(n){const i=ti(640,400),s=i.getContext("2d"),r=ei([...n].reduce((f,p)=>f+p.charCodeAt(0)*31,7));s.fillStyle="#0b1217",s.fillRect(0,0,640,400);const a={cafe:["#ffd591","#f0a252","#7a4329"],books:["#f6c680","#c88749","#4c2f22"],noodles:["#ffd08a","#f28c3c","#7a2e1f"],flowers:["#c8f2dc","#f5b48a","#1d5d5c","#4a8a6b"],tea:["#ffe0a6","#c6a05e","#2e5748"],vinyl:["#ffb3d2","#9a64d8","#33254f"],repair:["#a2f5ee","#2a9da6","#173342"],bakery:["#ffe2ad","#e6a25b","#6a3e28"],arcade:["#ff9fd0","#4be0dc","#1a1636"],tailor:["#ffc0cb","#c26a86","#4b2d42"],bar:["#ffcf8a","#d97445","#32202a"]}[n],o=s.createLinearGradient(0,0,0,400);o.addColorStop(0,a[2]),o.addColorStop(.35,a[1]),o.addColorStop(1,a[0]),s.fillStyle=o,s.fillRect(14,14,612,372),s.save(),s.beginPath(),s.rect(14,14,612,372),s.clip(),s.fillStyle="rgba(18,10,8,0.22)",s.fillRect(14,14,612,40);const l=s.createLinearGradient(0,310,0,400);switch(l.addColorStop(0,"rgba(20,10,8,0)"),l.addColorStop(1,"rgba(20,10,8,0.72)"),s.fillStyle=l,s.fillRect(14,310,612,90),n){case"cafe":Y0(s,640,400,r);break;case"books":K0(s,640,400,r);break;case"noodles":Z0(s,640,400);break;case"flowers":$0(s,640,400,r);break;case"tea":j0(s,640,400,r);break;case"vinyl":J0(s,640,400,r);break;case"repair":Q0(s,640,400,r);break;case"bakery":em(s,640,400,r);break;case"arcade":tm(s,640,400);break;case"tailor":nm(s,640,400,r);break;case"bar":im(s,640,400,r);break}s.restore(),s.fillStyle="#0a1116";const c=640*.71;s.fillRect(c-5,14,10,372),s.fillRect(14,58,612,6),n!=="cafe"&&s.fillRect(640*.36,64,5,280),s.strokeStyle="#1a2228",s.lineWidth=7,s.strokeRect(c+12,76,640-c-34,268),s.fillStyle="#d9b27a",s.beginPath(),s.arc(c+32,400*.56,5,0,7),s.fill(),s.fillStyle="#15191c",s.fillRect(14,342,612,44),s.fillStyle="rgba(255,220,180,0.08)",s.fillRect(14,342,612,2),s.fillStyle="rgba(190,235,255,0.065)",s.beginPath(),s.moveTo(40,64),s.lineTo(130,64),s.lineTo(40,280),s.lineTo(40,64),s.fill(),s.beginPath(),s.moveTo(280,64),s.lineTo(340,64),s.lineTo(180,342),s.lineTo(130,342),s.fill();const h=s.createRadialGradient(640/2,400*.45,90,640/2,400*.45,410);return h.addColorStop(0,"rgba(0,0,0,0)"),h.addColorStop(1,"rgba(4,8,12,0.5)"),s.fillStyle=h,s.fillRect(0,0,640,400),s.strokeStyle="#060c11",s.lineWidth=10,s.strokeRect(0,0,640,400),i}function ln(n,e,t,i,s,r="#fff2c8",a="rgba(255,205,130,0.55)"){n.strokeStyle="rgba(25,15,12,0.85)",n.lineWidth=3,n.beginPath(),n.moveTo(e,14),n.lineTo(e,t-i),n.stroke();const o=n.createRadialGradient(e,t,1,e,t,s*3.4);o.addColorStop(0,a),o.addColorStop(1,"rgba(255,180,90,0)"),n.fillStyle=o,n.beginPath(),n.arc(e,t,s*3.4,0,7),n.fill(),n.fillStyle=r,n.beginPath(),n.arc(e,t,s,0,7),n.fill(),n.fillStyle="rgba(60,30,16,0.75)",n.beginPath(),n.arc(e,t-s*.5,s*.82,Math.PI,0),n.fill()}function Ha(n,e,t,i,s,r="#3d6b45",a="#8a4f34"){n.fillStyle=a,n.beginPath(),n.moveTo(e-12*i,t-20*i),n.lineTo(e+12*i,t-20*i),n.lineTo(e+9*i,t),n.lineTo(e-9*i,t),n.fill(),n.fillStyle=r;for(let o=0;o<9;o++){const l=-Math.PI/2+(s()-.5)*2.1,c=(18+s()*26)*i;n.beginPath(),n.ellipse(e+Math.cos(l)*c*.65,t-22*i+Math.sin(l)*c*.65,c*.5,6*i,l,0,7),n.fill()}}function si(n,e,t,i,s="rgba(24,14,12,0.82)"){n.fillStyle=s,n.beginPath(),n.arc(e,t-64*i,14*i,0,7),n.fill(),n.beginPath(),n.moveTo(e-22*i,t),n.quadraticCurveTo(e-24*i,t-46*i,e,t-48*i),n.quadraticCurveTo(e+24*i,t-46*i,e+22*i,t),n.fill()}function Y0(n,e,t,i){n.fillStyle="rgba(52,28,18,0.55)",n.fillRect(40,80,370,90);for(let a=106;a<170;a+=30){n.fillStyle="rgba(26,14,10,0.7)",n.fillRect(40,a,370,4);for(let o=50;o<390;o+=16){n.fillStyle=["rgba(255,235,200,0.7)","rgba(90,150,140,0.8)","rgba(220,120,80,0.8)","rgba(60,40,30,0.85)"][Math.floor(i()*4)];const l=10+i()*12;n.fillRect(o,a-l,9,l)}}n.fillStyle="#1c2927",n.fillRect(438,82,150,104),n.strokeStyle="#8a5a36",n.lineWidth=6,n.strokeRect(438,82,150,104),n.fillStyle="rgba(255,230,195,0.8)",n.font="italic 22px Georgia, serif",n.textAlign="center",n.fillText("today",513,112),n.font="15px Georgia, serif",n.fillText("rainy day latte",513,138),n.fillText("cardamom buns",513,158);const s=n.createLinearGradient(0,240,0,330);s.addColorStop(0,"#8a5938"),s.addColorStop(1,"#41261b"),n.fillStyle=s,n.fillRect(30,258,430,82),n.fillStyle="#a56d45",n.fillRect(24,250,442,16),n.fillStyle="rgba(255,225,180,0.22)",n.fillRect(24,250,442,3),n.fillStyle="#b9c4c2",dn(n,90,198,96,54,8),n.fill(),n.fillStyle="#3a474a",n.fillRect(102,210,24,16),n.fillRect(146,210,24,16),n.fillStyle="#2a3235",n.fillRect(118,236,8,16),n.fillRect(150,236,8,16),n.fillStyle="rgba(255,250,230,0.9)",n.beginPath(),n.arc(120,230,4,0,7),n.fill();for(let a=0;a<5;a++)n.fillStyle="rgba(255,244,224,0.9)",n.fillRect(230+a*26,238,16,13);n.strokeStyle="rgba(225,245,240,0.55)",n.lineWidth=2,n.beginPath(),n.arc(370,250,30,Math.PI,0),n.stroke(),n.fillStyle="#d9a060",n.fillRect(350,236,40,14),si(n,296,252,1.15),n.fillStyle="#f1e7d3",n.beginPath(),n.ellipse(296,196,19,9,0,0,7),n.fill(),ln(n,150,128,56,11),ln(n,300,156,76,10),ln(n,470,118,52,12),Ha(n,50,250,1,i,"#3f6b48","#c98754"),n.strokeStyle="rgba(38,72,42,0.85)",n.lineWidth=3;for(let a=0;a<6;a++)n.beginPath(),n.moveTo(620,70+a*8),n.quadraticCurveTo(580+a*4,100+a*12,560+a*6,70+a*30),n.stroke();n.fillStyle="#3d6b45",n.beginPath(),n.ellipse(578,164,18,30,.5,0,7),n.fill();const r=n.createRadialGradient(300,190,20,300,200,330);r.addColorStop(0,"rgba(255,220,155,0.32)"),r.addColorStop(1,"rgba(255,150,70,0)"),n.fillStyle=r,n.fillRect(0,0,e,t)}function K0(n,e,t,i){const s=["#7c3f32","#2f5c60","#8d6a3c","#5c3c6a","#a05a4a","#d6b98c","#3f6b4a","#b36a7a"];for(let a=26;a<420;a+=128){n.fillStyle="rgba(34,19,13,0.88)",n.fillRect(a,68,122,258);for(let o=96;o<322;o+=44){n.fillStyle="#6b422a",n.fillRect(a+3,o,116,5);let l=a+8;for(;l<a+114;){const c=6+i()*9,h=24+i()*14;n.fillStyle=s[Math.floor(i()*s.length)],n.fillRect(l,o-h,c,h),n.fillStyle="rgba(255,230,190,0.25)",n.fillRect(l+1,o-h+3,c-2,2),l+=c+1.5}}}n.strokeStyle="#9b6b41",n.lineWidth=5,n.beginPath(),n.moveTo(330,76),n.lineTo(300,322),n.stroke(),n.beginPath(),n.moveTo(364,76),n.lineTo(334,322),n.stroke();for(let a=0;a<6;a++)n.beginPath(),n.moveTo(328-a*5,116+a*36),n.lineTo(362-a*5,116+a*36),n.stroke();n.fillStyle="#3b2318",n.fillRect(50,300,250,16),n.fillRect(64,316,12,40),n.fillRect(270,316,12,40);for(let a=0;a<6;a++)n.fillStyle=s[(a*3+1)%s.length],n.fillRect(76+a%3*58,286+Math.floor(a/3)*8,44-a%2*8,8);n.fillStyle="#5c3a3a",dn(n,444,258,112,100,22),n.fill(),n.fillStyle="#754b45",dn(n,458,276,84,62,16),n.fill(),si(n,504,316,1),n.fillStyle="rgba(255,238,204,0.9)",n.save(),n.translate(504,280),n.rotate(-.25),n.fillRect(-18,-22,36,24),n.restore(),ln(n,502,144,74,13),n.fillStyle="rgba(20,14,14,0.9)",n.beginPath(),n.ellipse(590,300,22,15,0,0,7),n.fill(),n.beginPath(),n.arc(574,288,11,0,7),n.fill(),n.beginPath(),n.moveTo(566,282),n.lineTo(567,270),n.lineTo(575,278),n.fill();const r=n.createRadialGradient(310,190,20,300,210,360);r.addColorStop(0,"rgba(255,210,140,0.3)"),r.addColorStop(1,"rgba(255,150,70,0)"),n.fillStyle=r,n.fillRect(0,0,e,t)}function Z0(n,e,t,i){n.fillStyle="rgba(96,54,28,0.75)";for(let r=0;r<14;r++)n.fillStyle=`rgba(${110+r*3},${64+r*2},30,0.7)`,n.fillRect(18+r*34,14,26,100);n.fillStyle="rgba(40,22,16,0.8)",n.fillRect(340,78,230,8),n.fillRect(340,124,230,8);for(let r=0;r<8;r++)n.fillStyle="rgba(245,232,208,0.86)",n.beginPath(),n.ellipse(356+r*27,76,12,5,0,0,7),n.fill(),n.fillStyle="#a8482d",n.fillRect(351+r*27,72,10,3);for(let r=0;r<5;r++){n.fillStyle="rgba(244,226,192,0.88)",n.fillRect(354+r*40,138+r%2*5,28,58),n.fillStyle="rgba(80,30,20,0.8)";for(let a=0;a<4;a++)n.fillRect(359+r*40,148+a*10+r%2*5,18,3)}n.fillStyle="#7a4428",n.fillRect(22,262,400,78),n.fillStyle="#a9663b",n.fillRect(16,252,412,16),n.fillStyle="#3b4346",dn(n,74,220,96,48,10),n.fill(),n.fillStyle="#b8c4c2",n.fillRect(68,214,108,10),n.fillStyle="rgba(255,245,230,0.5)";for(let r=0;r<4;r++)n.beginPath(),n.ellipse(100+r*18,190-r*8,14+r*3,26+r*5,.2*r,0,7),n.fill();si(n,300,254,1.25),n.fillStyle="#b6402d",n.fillRect(278,160,44,9);for(let r=0;r<3;r++)n.fillStyle="#e8d7bb",n.beginPath(),n.ellipse(338+r*30,252,16,7,0,0,7),n.fill(),n.fillStyle="#d37232",n.beginPath(),n.ellipse(338+r*30,249,11,4,0,0,7),n.fill();for(let r=0;r<4;r++){const a=70+r*146,o=100+r%2*28;n.strokeStyle="rgba(20,10,8,0.8)",n.lineWidth=2,n.beginPath(),n.moveTo(a,14),n.lineTo(a,o-22),n.stroke();const l=n.createRadialGradient(a,o,2,a,o,62);l.addColorStop(0,"rgba(255,190,100,0.6)"),l.addColorStop(1,"rgba(255,140,60,0)"),n.fillStyle=l,n.beginPath(),n.arc(a,o,62,0,7),n.fill(),n.fillStyle="#e8563a",n.beginPath(),n.ellipse(a,o,20,25,0,0,7),n.fill(),n.fillStyle="rgba(255,205,120,0.6)",n.beginPath(),n.ellipse(a-4,o-3,10,16,0,0,7),n.fill(),n.fillStyle="#2a1a12",n.fillRect(a-10,o-27,20,5),n.fillRect(a-8,o+23,16,4)}n.fillStyle="rgba(255,240,225,0.16)";for(let r=0;r<6;r++)n.beginPath(),n.ellipse(460+r*16,210-r*18,30+r*4,44+r*5,.3,0,7),n.fill();const s=n.createRadialGradient(320,190,20,300,210,360);s.addColorStop(0,"rgba(255,190,110,0.28)"),s.addColorStop(1,"rgba(255,110,50,0)"),n.fillStyle=s,n.fillRect(0,0,e,t)}function $0(n,e,t,i){n.fillStyle="rgba(22,64,62,0.45)",n.fillRect(14,14,e-28,200);for(let a=0;a<5;a++)n.fillStyle="rgba(180,238,220,0.13)",n.fillRect(60+a*120,20,48,290);for(let a=0;a<22;a++){const o=30+i()*580,l=40+i()*120;n.strokeStyle="rgba(40,96,64,0.7)",n.lineWidth=2,n.beginPath(),n.moveTo(o,14),n.quadraticCurveTo(o+14,14+l*.4,o-6,14+l),n.stroke();for(let c=0;c<6;c++)n.fillStyle=i()>.3?"rgba(66,132,86,0.85)":"rgba(210,130,160,0.85)",n.beginPath(),n.ellipse(o-2+(i()-.5)*20,28+c*(l/7),8,4,i()*3,0,7),n.fill()}const s=["#ff9fb4","#ffd28a","#f3ecdf","#c7a2ff","#ff8a6e","#8fe2d0"];for(let a=0;a<9;a++){const o=46+a*56,l=300+a%2*12;n.fillStyle=a%2?"#35545e":"#5d6e6c",n.beginPath(),n.moveTo(o-20,l-46),n.lineTo(o+20,l-46),n.lineTo(o+15,l),n.lineTo(o-15,l),n.fill();for(let c=0;c<9;c++){n.strokeStyle="rgba(48,92,58,0.9)",n.lineWidth=2;const h=o+(i()-.5)*34,f=l-54-i()*42;n.beginPath(),n.moveTo(o+(i()-.5)*16,l-46),n.lineTo(h,f),n.stroke(),n.fillStyle=s[Math.floor(i()*s.length)],n.beginPath(),n.arc(h,f,5+i()*5,0,7),n.fill(),n.fillStyle="rgba(255,255,230,0.6)",n.beginPath(),n.arc(h,f,2,0,7),n.fill()}}Ha(n,500,310,2.1,i,"#3a7556","#8d6a4a"),Ha(n,100,150,1.2,i,"#5f9970","#b06a4a"),ln(n,210,108,60,15,"#ffd6d8","rgba(255,150,170,0.45)"),ln(n,410,140,84,13,"#fff0c9","rgba(255,200,140,0.45)");const r=n.createRadialGradient(320,170,20,300,200,360);r.addColorStop(0,"rgba(210,255,235,0.2)"),r.addColorStop(.6,"rgba(255,180,150,0.1)"),r.addColorStop(1,"rgba(100,200,190,0)"),n.fillStyle=r,n.fillRect(0,0,e,t)}function j0(n,e,t,i){for(let r=98;r<260;r+=46){n.fillStyle="rgba(48,30,18,0.8)",n.fillRect(30,r,420,6);for(let a=0;a<13;a++){const o=42+a*31+(i()-.5)*6,l=22+i()*9;n.fillStyle=["rgba(104,150,124,0.85)","rgba(214,164,86,0.85)","rgba(150,92,60,0.85)","rgba(88,130,150,0.82)"][Math.floor(i()*4)],dn(n,o,r-l,18,l,4),n.fill(),n.fillStyle="rgba(40,26,18,0.8)",n.fillRect(o,r-l-4,18,5)}}n.fillStyle="rgba(212,242,222,0.3)",n.beginPath(),n.arc(510,142,64,0,7),n.fill(),n.strokeStyle="#6a4226",n.lineWidth=8,n.beginPath(),n.arc(510,142,66,0,7),n.stroke(),n.strokeStyle="rgba(106,66,38,0.7)",n.lineWidth=3;for(let r=0;r<4;r++)n.beginPath(),n.moveTo(510,142),n.lineTo(510+Math.cos(r*1.57)*64,142+Math.sin(r*1.57)*64),n.stroke();n.strokeStyle="rgba(30,52,40,0.8)",n.lineWidth=4,n.beginPath(),n.moveTo(460,180),n.quadraticCurveTo(510,150,550,108),n.stroke(),n.fillStyle="#4b3020",n.fillRect(20,278,430,70),n.fillStyle="#8f5f3a",n.fillRect(14,268,442,16),n.fillStyle="#d6d2bd",n.beginPath(),n.ellipse(110,262,26,14,0,0,7),n.fill(),n.beginPath(),n.arc(110,250,16,0,7),n.fill(),n.fillRect(100,234,20,5),n.strokeStyle="#d6d2bd",n.lineWidth=5,n.beginPath(),n.arc(130,254,11,-1.1,1.1),n.stroke();for(let r=0;r<3;r++)n.fillStyle="#e8e1cc",n.beginPath(),n.ellipse(196+r*38,268,10,5,0,0,7),n.fill(),n.fillStyle="#8a6a3e",n.beginPath(),n.ellipse(196+r*38,267,7,3,0,0,7),n.fill();si(n,520,292,1.15,"rgba(30,22,18,0.82)");for(let r=0;r<3;r++){const a=120+r*92;n.strokeStyle="rgba(30,20,14,0.7)",n.lineWidth=2,n.beginPath(),n.moveTo(a,14),n.lineTo(a,70),n.stroke(),n.fillStyle="rgba(255,226,168,0.92)",n.beginPath(),n.ellipse(a,88,18,22,0,0,7),n.fill();const o=n.createRadialGradient(a,88,2,a,88,56);o.addColorStop(0,"rgba(255,214,140,0.45)"),o.addColorStop(1,"rgba(255,190,100,0)"),n.fillStyle=o,n.beginPath(),n.arc(a,88,56,0,7),n.fill()}const s=n.createRadialGradient(320,180,20,300,200,360);s.addColorStop(0,"rgba(255,225,160,0.24)"),s.addColorStop(1,"rgba(120,170,120,0)"),n.fillStyle=s,n.fillRect(0,0,e,t)}function J0(n,e,t,i){n.fillStyle="rgba(44,30,78,0.55)",n.fillRect(14,14,e-28,180),n.strokeStyle="#ff7db7",n.lineWidth=6,n.shadowColor="#ff5fa8",n.shadowBlur=24,n.beginPath(),n.moveTo(330,44),n.lineTo(390,58),n.lineTo(360,112),n.closePath(),n.stroke(),n.strokeStyle="#6fe6e0",n.shadowColor="#4be0dc",n.beginPath(),n.arc(360,72,16,0,7),n.stroke(),n.shadowBlur=0;for(let r=0;r<3;r++){const a=36+r*140;n.fillStyle="#3f2c24",n.fillRect(a,220,124,104),n.fillStyle="#2a1c18",n.fillRect(a+6,228,112,64);for(let o=0;o<15;o++){const l=a+10+o*7;n.fillStyle=["#d67f8e","#6cc4c0","#e6b56a","#8c6bc4","#e9dfca","#dd7a55"][Math.floor(i()*6)],n.fillRect(l,232+i()*12,4,56)}}[["#ffcf8a",470,70],["#6fd9d2",548,96]].forEach(([r,a,o])=>{n.fillStyle=r,n.globalAlpha=.75,n.fillRect(a,o,58,82),n.globalAlpha=1,n.fillStyle="rgba(20,16,40,0.8)",n.beginPath(),n.arc(a+29,o+34,18,0,7),n.fill(),n.fillRect(a+8,o+62,42,5)}),n.fillStyle="#191922",n.fillRect(472,252,130,70),n.fillStyle="#0a0a10",n.beginPath(),n.ellipse(522,274,38,12,0,0,7),n.fill(),n.strokeStyle="#e8c987",n.lineWidth=3,n.beginPath(),n.moveTo(566,262),n.lineTo(594,284),n.stroke(),si(n,244,322,1.2,"rgba(22,14,30,0.86)");const s=n.createRadialGradient(320,180,20,300,200,360);s.addColorStop(0,"rgba(255,150,200,0.18)"),s.addColorStop(1,"rgba(80,50,160,0)"),n.fillStyle=s,n.fillRect(0,0,e,t)}function Q0(n,e,t,i){n.fillStyle="rgba(12,42,54,0.65)",n.fillRect(14,14,e-28,170);for(let r=0;r<3;r++){const a=40+r*122,o=72+r%2*16;n.fillStyle="#0a1c26",n.fillRect(a,o,102,66),n.strokeStyle="rgba(87,230,220,0.65)",n.lineWidth=2;for(let l=0;l<4;l++)n.beginPath(),n.moveTo(a+10,o+12+l*13),n.lineTo(a+30+i()*50,o+12+l*13),n.lineTo(a+45+i()*30,o+20+l*13),n.stroke()}n.fillStyle="rgba(10,28,38,0.85)",n.fillRect(420,76,174,8),n.fillRect(420,132,174,8);for(let r=0;r<5;r++)n.fillStyle=["#6a8b90","#c68a54","#435a62","#d6b57d"][Math.floor(i()*4)],dn(n,430+r*31,44+i()*8,22,28,5),n.fill(),n.fillStyle="#ffb05c",n.beginPath(),n.arc(441+r*31,54+i()*8,3,0,7),n.fill();n.fillStyle="#333f46",n.fillRect(24,262,430,16),n.fillStyle="#1b252c",n.fillRect(40,278,16,74),n.fillRect(420,278,16,74),n.fillStyle="#b9c7c7",dn(n,120,158,112,104,18),n.fill(),n.fillStyle="#2a3a42",dn(n,142,180,68,44,8),n.fill(),n.fillStyle="#66eadf",n.beginPath(),n.arc(164,202,7,0,7),n.fill(),n.beginPath(),n.arc(188,202,7,0,7),n.fill(),n.strokeStyle="#87999b",n.lineWidth=8,n.beginPath(),n.moveTo(112,190),n.lineTo(80,232),n.stroke(),n.beginPath(),n.moveTo(240,190),n.lineTo(272,240),n.stroke(),n.fillStyle="#e8a04f",n.beginPath(),n.arc(272,244,9,0,7),n.fill(),n.strokeStyle="#ffd27a",n.lineWidth=2;for(let r=0;r<9;r++){const a=268+i()*40,o=224+i()*40,l=i()*6;n.beginPath(),n.moveTo(a,o),n.lineTo(a+Math.cos(l)*12,o+Math.sin(l)*12),n.stroke()}si(n,398,262,1.2,"rgba(16,26,32,0.88)"),n.fillStyle="#d9d3bc",dn(n,300,242,46,20,8),n.fill(),n.beginPath(),n.arc(348,240,12,0,7),n.fill(),n.beginPath(),n.moveTo(340,234),n.lineTo(341,224),n.lineTo(348,231),n.fill(),n.fillStyle="#4be0dc",n.beginPath(),n.arc(350,239,2.4,0,7),n.fill();const s=n.createRadialGradient(300,180,20,300,200,360);s.addColorStop(0,"rgba(110,240,230,0.22)"),s.addColorStop(1,"rgba(30,100,140,0)"),n.fillStyle=s,n.fillRect(0,0,e,t)}function em(n,e,t,i){for(let r=112;r<240;r+=44){n.fillStyle="rgba(64,36,20,0.85)",n.fillRect(30,r,410,6);for(let a=0;a<11;a++){const o=42+a*36+i()*5;n.fillStyle=["#d9964f","#e6b06a","#bf7a3e","#f0c889"][Math.floor(i()*4)],n.beginPath(),n.ellipse(o,r-10,14,10+i()*3,0,0,7),n.fill(),n.fillStyle="rgba(255,238,200,0.34)",n.beginPath(),n.ellipse(o-3,r-14,7,4,-.3,0,7),n.fill(),n.strokeStyle="rgba(96,52,24,0.5)",n.lineWidth=1.5,n.beginPath(),n.moveTo(o-5,r-12),n.lineTo(o+4,r-8),n.stroke()}}n.fillStyle="#7a4c2e",n.fillRect(20,282,430,64),n.fillStyle="#b67b4b",n.fillRect(14,272,442,16);for(let r=0;r<5;r++)n.fillStyle=["#f4d49a","#e3a15a","#ffcf8d"][r%3],n.beginPath(),n.ellipse(70+r*66,268,24,12,0,0,7),n.fill(),n.strokeStyle="rgba(110,60,30,0.5)",n.lineWidth=2,n.beginPath(),n.moveTo(56+r*66,266),n.lineTo(84+r*66,266),n.stroke();si(n,500,300,1.2,"rgba(34,22,16,0.85)"),n.fillStyle="#f4ead8",n.beginPath(),n.ellipse(500,230,22,9,0,0,7),n.fill(),n.fillRect(480,212,40,18),ln(n,130,120,48,12),ln(n,300,150,72,11),ln(n,450,110,44,12);const s=n.createRadialGradient(300,180,20,300,200,360);s.addColorStop(0,"rgba(255,220,150,0.3)"),s.addColorStop(1,"rgba(255,140,70,0)"),n.fillStyle=s,n.fillRect(0,0,e,t)}function tm(n,e,t,i){n.fillStyle="#0e1026",n.fillRect(0,0,e,t);const s=n.createLinearGradient(0,250,0,t);s.addColorStop(0,"rgba(54,34,110,0.25)"),s.addColorStop(1,"rgba(20,10,40,0.9)"),n.fillStyle=s,n.fillRect(14,240,e-28,t-254),n.strokeStyle="rgba(255,100,190,0.35)",n.lineWidth=1.5;for(let a=0;a<=9;a++)n.beginPath(),n.moveTo(e/2+(a-4.5)*22,252),n.lineTo(e/2+(a-4.5)*100,t),n.stroke();for(let a=0;a<5;a++)n.beginPath(),n.moveTo(14,260+a*a*10+a*12),n.lineTo(e-14,260+a*a*10+a*12),n.stroke();const r=[["#ff6fb5","#5fe8e2"],["#5fe8e2","#ffcf6f"],["#c08cff","#ff6fb5"],["#ffcf6f","#ff7d6b"]];for(let a=0;a<4;a++){const o=56+a*122,l=136+a%2*18;n.fillStyle="#181633",dn(n,o,l,96,190,8),n.fill(),n.fillStyle="rgba(0,0,0,0.55)",n.fillRect(o+12,l+16,72,58);const c=n.createLinearGradient(o,l+16,o,l+74);c.addColorStop(0,r[a][0]),c.addColorStop(1,"#201a4a"),n.fillStyle=c,n.fillRect(o+15,l+19,66,52),n.fillStyle=r[a][1];for(let f=0;f<3;f++)n.fillRect(o+22+f%2*22,l+32+f*8%20,14,8);n.fillStyle=r[a][0],n.fillRect(o+8,l+86,80,9),n.fillStyle="#2c2a55",n.fillRect(o+10,l+108,76,26);for(let f=0;f<3;f++)n.fillStyle=[r[a][0],r[a][1],"#fff0c0"][f],n.beginPath(),n.arc(o+28+f*20,l+118,4,0,7),n.fill();const h=n.createRadialGradient(o+48,l+46,4,o+48,l+46,86);h.addColorStop(0,r[a][0]+"55"),h.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=h,n.fillRect(o-40,l-30,180,180)}n.strokeStyle="#ff74bd",n.lineWidth=4,n.shadowColor="#ff5fa8",n.shadowBlur=18,n.beginPath(),n.arc(470,78,30,0,7),n.stroke(),n.strokeStyle="#66efe8",n.shadowColor="#4be0dc",n.beginPath(),n.moveTo(430,136),n.lineTo(470,116),n.lineTo(510,136),n.stroke(),n.shadowBlur=0,n.fillStyle="rgba(255,220,240,0.8)",n.font='bold 22px "Trebuchet MS", sans-serif',n.textAlign="center",n.fillText("PLAY",548,96),n.font='13px "Trebuchet MS", sans-serif',n.fillStyle="rgba(120,240,235,0.8)",n.fillText("1 CREDIT · 1 DREAM",548,120)}function nm(n,e,t,i){const s=["#d9778f","#7dc9bd","#e8c47a","#9a78c9","#e0885f","#d9d2bd","#5e8fae"];for(let a=100;a<300;a+=58){n.fillStyle="rgba(52,28,34,0.8)",n.fillRect(24,a+34,390,6);for(let o=0;o<11;o++)n.fillStyle=s[Math.floor(i()*s.length)],dn(n,32+o*34,a,28,34,7),n.fill(),n.fillStyle="rgba(0,0,0,0.2)",n.beginPath(),n.arc(46+o*34,a+17,6,0,7),n.fill()}n.fillStyle="#d9c2a4",n.fillRect(486,240,6,70),n.beginPath(),n.ellipse(489,310,24,6,0,0,7),n.fill(),n.fillStyle="#c75476",n.beginPath(),n.moveTo(466,154),n.lineTo(512,154),n.lineTo(532,268),n.quadraticCurveTo(489,292,446,268),n.closePath(),n.fill(),n.fillStyle="rgba(255,210,220,0.25)",n.beginPath(),n.moveTo(474,158),n.lineTo(492,158),n.lineTo(480,262),n.lineTo(456,264),n.fill(),n.fillStyle="#d9c2a4",n.beginPath(),n.arc(489,132,17,0,7),n.fill(),n.fillRect(481,144,16,16);for(let a=0;a<4;a++)n.fillStyle=s[(a*2+1)%s.length],n.fillRect(44+a*74,14,56,90+a*12),n.fillStyle="rgba(255,235,210,0.14)",n.fillRect(52+a*74,14,5,90+a*12),n.fillRect(84+a*74,14,5,90+a*12);n.fillStyle="#5c3a45",n.fillRect(24,286,390,60),n.fillStyle="#9a5b6b",n.fillRect(18,278,402,14),n.fillStyle="#1b1b22",dn(n,160,246,70,34,6),n.fill(),n.fillRect(190,234,8,20),n.beginPath(),n.arc(190,232,7,0,7),n.fill(),ln(n,140,120,52,11,"#ffe4c4","rgba(255,170,150,0.4)"),ln(n,380,140,72,11,"#ffe4c4","rgba(255,170,150,0.4)");const r=n.createRadialGradient(300,180,20,300,200,360);r.addColorStop(0,"rgba(255,190,205,0.24)"),r.addColorStop(1,"rgba(120,50,90,0)"),n.fillStyle=r,n.fillRect(0,0,e,t)}function im(n,e,t,i){n.fillStyle="rgba(70,36,30,0.5)",n.fillRect(24,66,410,160);for(let r=104;r<220;r+=40){n.fillStyle="rgba(30,16,14,0.8)",n.fillRect(24,r,410,5);for(let a=0;a<18;a++){const o=36+a*22,l=22+i()*10;n.fillStyle=["rgba(214,150,70,0.85)","rgba(92,158,140,0.85)","rgba(180,80,70,0.85)","rgba(130,100,180,0.8)","rgba(238,214,170,0.8)"][Math.floor(i()*5)],n.fillRect(o,r-l+6,8,l-6),n.fillRect(o+2,r-l,4,8)}}n.strokeStyle="#ffd27a",n.lineWidth=6,n.shadowColor="#ffb45f",n.shadowBlur=20,n.beginPath(),n.arc(510,112,44,.5,5.2),n.stroke(),n.shadowBlur=0,n.fillStyle="rgba(255,220,170,0.82)",n.font="italic 24px Georgia, serif",n.textAlign="center",n.fillText("last pour",510,184),n.fillStyle="#37232a",n.fillRect(20,270,430,16),n.fillStyle="#1e151b",n.fillRect(30,286,410,70);for(let r=0;r<4;r++)n.fillStyle="rgba(230,214,190,0.85)",n.fillRect(90+r*72,250,20,22),n.fillStyle="rgba(214,120,70,0.8)",n.fillRect(93+r*72,256,14,13);si(n,492,302,1.25,"rgba(20,12,18,0.88)"),n.strokeStyle="rgba(255,220,180,0.45)",n.lineWidth=2;for(let r=0;r<7;r++)n.beginPath(),n.arc(40+r*34,46,11,0,Math.PI),n.stroke();ln(n,120,118,40,10,"#ffcf8c","rgba(255,170,90,0.45)"),ln(n,300,126,48,10,"#ffcf8c","rgba(255,170,90,0.45)"),ln(n,430,106,28,10,"#ffcf8c","rgba(255,170,90,0.45)");const s=n.createRadialGradient(300,180,20,300,200,360);s.addColorStop(0,"rgba(255,180,110,0.22)"),s.addColorStop(1,"rgba(120,40,50,0)"),n.fillStyle=s,n.fillRect(0,0,e,t)}const $r=new Map;function sm(){if($r.has("shutter"))return $r.get("shutter");const n=ti(512,384),e=n.getContext("2d"),t=ei(555),i=e.createLinearGradient(0,0,0,384);i.addColorStop(0,"#25424a"),i.addColorStop(1,"#152a31"),e.fillStyle=i,e.fillRect(0,0,512,384);for(let r=0;r<384;r+=16)e.fillStyle="rgba(0,0,0,0.25)",e.fillRect(0,r,512,3),e.fillStyle="rgba(180,230,225,0.08)",e.fillRect(0,r+3,512,2);e.save(),e.translate(70,86),e.rotate(-.05),e.fillStyle="#d6c3a0",e.fillRect(0,0,96,126),e.fillStyle="#b8614a",e.fillRect(8,10,80,42),e.fillStyle="#3a2a24",e.fillRect(10,62,70,6),e.fillRect(10,76,52,5),e.restore(),e.strokeStyle="rgba(255,155,95,0.55)",e.lineWidth=8,e.lineCap="round",e.beginPath(),e.moveTo(300,250),e.quadraticCurveTo(350,180,400,246),e.quadraticCurveTo(430,290,460,220),e.stroke(),e.strokeStyle="rgba(125,225,215,0.5)",e.lineWidth=6,e.beginPath(),e.arc(390,300,32,0,6.2),e.stroke(),jn(e,512,384,t,2500,.07),e.fillStyle="#0b1217",e.fillRect(0,0,512,10),e.fillRect(0,374,512,10);const s=ni(n);return $r.set("shutter",s),s}const jr=new Map;function vl(n,e){const t="awn:"+n+e;if(jr.has(t))return jr.get(t);const i=ti(256,128),s=i.getContext("2d"),r=ei(777);for(let l=0;l<8;l++)s.fillStyle=l%2===0?n:e,s.fillRect(l*32,0,32,128),s.fillStyle="rgba(255,240,210,0.1)",s.fillRect(l*32,0,3,128),s.fillStyle="rgba(0,0,0,0.18)",s.fillRect(l*32+29,0,3,128);const a=s.createLinearGradient(0,0,0,128);a.addColorStop(0,"rgba(0,0,0,0.28)"),a.addColorStop(.3,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(0,0,0,0.32)"),s.fillStyle=a,s.fillRect(0,0,256,128),jn(s,256,128,r,900,.08),s.fillStyle="rgba(0,0,0,0.25)",s.fillRect(0,118,256,10);const o=ni(i,{repeat:!0});return o.wrapS=o.wrapT=1e3,jr.set(t,o),o}const Wt=Math.PI*2;function rm(n){const e=ei(At.seed),t=()=>e(),i=U=>U[Math.floor(t()*U.length)],s={colliders:[],zones:[],anchors:{spawn:new B(-10,0,8),vista:new B(34,10.5,-18)},interactables:[],cats:[],birds:[],steam:[],rain:null,rainOn:!1,lanterns:[],neonSigns:[],pickups:[],time:0,bounds:{minX:-120,maxX:120,minZ:-120,maxZ:120},groundY:0},r=new Map;function a(U,L){return r.has(U)||r.set(U,L()),r.get(U)}function o(U,L={}){return new Zt({color:U,...L})}function l(U,L={}){return new dt({color:U,...L})}function c(U,L={}){return new hi({color:U,roughness:.85,metalness:.08,...L})}const h=new ft;h.name="world-root",n.add(h);const f=new ft;h.add(f);const p=new ft;h.add(p);const d=new ft;h.add(d);const g=new ft;h.add(g);const S=new ft;h.add(S);const m=new ft;h.add(m);function u(U,L,O,F,M,x,D,Y=p){const J=new wn(U,L,O),re=new me(J,F);return re.position.set(M,x,D),re.castShadow=!0,re.receiveShadow=!0,Y.add(re),re}function T(U,L,O,F,M,x,D,Y,J=d){const re=new me(new qt(U,L,O,F),M);return re.position.set(x,D,Y),re.castShadow=!0,re.receiveShadow=!0,J.add(re),re}function A(U,L,O,F,M,x,D=x){s.colliders.push({minX:U,maxX:L,minZ:O,maxZ:F,minY:M,maxY:x,topY:D})}function w(U,L,O,F,M,x,D,Y=p,J=!0){const re=u(U,L,O,F,M,x,D,Y);return J&&A(M-U/2,M+U/2,D-O/2,D+O/2,x-L/2,x+L/2,x+L/2),re}const N={};for(const U of["teal","ochre","brick","concrete","jade","plum","metal","wood","cream","rust"])N[U]=a("wall:"+U,()=>{const L=gl(U);return L.repeat.set(1,1),new Zt({map:L})});function P(U,L=1,O=1){if(L===1&&O===1)return N[U];const F=gl(U).clone();return F.repeat.set(L,O),F.needsUpdate=!0,new Zt({map:F})}const I={};for(const U of["asphalt","pavers","plaza","moss","market","roof","woodfloor","cobble"])I[U]=a("ground:"+U,()=>new Zt({map:Qs(U)}));function H(U,L=1,O=1){if(L===1&&O===1)return I[U];const F=Qs(U).clone();return F.repeat.set(L,O),F.needsUpdate=!0,new Zt({map:F})}const b=a("dark",()=>o(1317666)),y=a("darkMetal",()=>c(2765885,{roughness:.55,metalness:.35})),R=a("iron",()=>c(3818056,{roughness:.6,metalness:.45})),X=a("wood",()=>o(6964786)),Z=a("woodDark",()=>o(4074015));a("glass",()=>new hi({color:1784130,roughness:.08,metalness:.1,transparent:!0,opacity:.38,side:Bt}));const G=a("water",()=>new hi({color:1718850,roughness:.12,metalness:.25,transparent:!0,opacity:.72}));a("nAmber",()=>l(16758122)),a("nRose",()=>l(16743848)),a("nTeal",()=>l(8385256)),a("nViolet",()=>l(13279999)),a("nWhite",()=>l(16773336)),a("nMint",()=>l(10485720));const ne=260,ie=new me(new Ct(ne,ne),H("asphalt",22,22));ie.rotation.x=-Math.PI/2,ie.position.y=0,ie.receiveShadow=!0,f.add(ie);function le(U,L,O,F,M="asphalt",x=2,D=2,Y=.55){const J=Qs(M).clone();J.repeat.set(x,D),J.needsUpdate=!0;const re=new me(new Ct(O,F),new hi({map:J,color:12113116,roughness:.18,metalness:.18,transparent:!0,opacity:Y}));return re.rotation.x=-Math.PI/2,re.position.set(U,.02,L),re.receiveShadow=!0,f.add(re),re}const Q=[{id:"lantern-lane",name:"Lantern Lane",subtitle:"Rain-washed neon and the smell of night noodles",cx:-8,cz:10,r:18,discovery:"Lantern Lane — where the noodles steam and the signs never sleep."},{id:"ember-market",name:"Ember Market",subtitle:"Canopies, warm bulbs, and fruit crates in the glow",cx:28,cz:10,r:16,discovery:"Ember Market hums softly under strings of light."},{id:"moss-garden",name:"The Overgrown Garden",subtitle:"A pocket of green that forgot the concrete",cx:-38,cz:-6,r:14,discovery:"You found the overgrown garden. The city breathes here."},{id:"cathedral-arcade",name:"The Old Arcade",subtitle:"A glass roof, old tile, and echoes of footsteps",cx:-8,cz:-28,r:14,discovery:"The old arcade keeps its stories under glass."},{id:"rooftop-garden",name:"Rooftop Garden",subtitle:"Laundry lines, potted trees, and the whole city below",cx:28,cz:-30,r:13,discovery:"Up here the city feels gentle. The skyline is yours."},{id:"canal-corner",name:"Canal Corner",subtitle:"Water, reflections, and a quiet place to sit",cx:-42,cz:32,r:14,discovery:"Canal Corner. The neon looks softer in the water."},{id:"back-alley",name:"Miso Alley",subtitle:"A narrow shortcut painted with light",cx:10,cz:34,r:12,discovery:"Miso Alley — tight, glowing, and full of secrets."},{id:"sky-bridge",name:"The Sky Bridge",subtitle:"A lantern bridge between two sleeping buildings",cx:10,cz:-18,r:10,discovery:"The sky bridge sways just enough to feel alive."},{id:"sunset-perch",name:"Sunset Perch",subtitle:"The highest view, saved for last",cx:52,cz:-12,r:12,discovery:"Sunset Perch. Every light in the city is a tiny hello."}];s.zones=Q;function ue(U,L,O,F,M,x=2,D=2){const Y=Qs(M).clone();Y.repeat.set(x,D),Y.needsUpdate=!0;const J=new me(new Ct(O,F),new Zt({map:Y}));return J.rotation.x=-Math.PI/2,J.position.set(U,.015,L),J.receiveShadow=!0,f.add(J),J}ue(-8,12,120,18,"pavers",12,2.4),ue(-8,-18,18,86,"pavers",2.2,10),ue(28,-10,14,66,"pavers",1.8,7),ue(-40,12,20,70,"cobble",2.2,8),ue(52,-6,16,90,"pavers",2,9),ue(-8,36,90,10,"cobble",9,1.4),ue(-8,-44,120,12,"pavers",12,1.5),ue(-58,-10,14,90,"cobble",1.5,9),le(-8,12,96,14,"asphalt",8,2,.52),le(-8,-18,12,70,"asphalt",2,8,.48),le(28,-10,9,52,"asphalt",1.5,6,.44),le(-8,36,70,7,"asphalt",6,1,.4),ue(-8,-28,20,18,"plaza",2.2,2),ue(28,10,18,16,"market",2.2,2),ue(-40,32,14,14,"plaza",1.6,1.6),ue(52,-12,14,14,"plaza",1.6,1.6),ue(-38,-6,22,22,"moss",2.5,2.5),ue(28,-30,18,18,"roof",2,2);const Ae=[];function W(U){return Ae.push(U),U}W({x:-42,z:-46,w:16,d:12,h:18,wall:"teal",roof:"roof",win:!0,shop:null,awning:null,roofProp:"garden"}),W({x:-22,z:-48,w:18,d:12,h:14,wall:"plum",roof:"roof",win:!0,shop:null,awning:null}),W({x:2,z:-50,w:20,d:14,h:22,wall:"concrete",roof:"roof",win:!0,shop:null,awning:null,roofProp:"water"}),W({x:28,z:-48,w:16,d:12,h:16,wall:"jade",roof:"roof",win:!0,shop:null}),W({x:52,z:-48,w:18,d:14,h:20,wall:"brick",roof:"roof",win:!0,shop:null,roofProp:"garden"}),W({x:-28,z:-28,w:14,d:16,h:12,wall:"cream",roof:"roof",win:!0,shop:"books",shopSide:"east",awning:["#b86a4a","#f0d8b8"]}),W({x:12,z:-28,w:14,d:16,h:11,wall:"ochre",roof:"roof",win:!0,shop:"tea",shopSide:"west",awning:["#3f6a63","#e8d8b8"]}),W({x:46,z:-28,w:12,d:14,h:10,wall:"teal",roof:"roof",win:!0,shop:"flowers",shopSide:"south",awning:["#6a8e6a","#f2e6cc"]}),W({x:48,z:8,w:14,d:18,h:13,wall:"brick",roof:"roof",win:!0,shop:"bakery",shopSide:"west",awning:["#c97a52","#f5e5c8"]}),W({x:48,z:32,w:14,d:16,h:16,wall:"concrete",roof:"roof",win:!0,shop:null}),W({x:28,z:32,w:16,d:14,h:12,wall:"plum",roof:"roof",win:!0,shop:"vinyl",shopSide:"north",awning:["#6a4f86","#ecdcc8"]}),W({x:14,z:4,w:10,d:12,h:9,wall:"jade",roof:"roof",win:!0,shop:"cafe",shopSide:"south",awning:["#8a5a3c","#f2e2c4"]}),W({x:40,z:-8,w:10,d:12,h:11,wall:"ochre",roof:"roof",win:!0,shop:"tailor",shopSide:"west",awning:["#b56a7a","#f0dcc8"]}),W({x:-58,z:28,w:14,d:20,h:14,wall:"metal",roof:"roof",win:!0,shop:null}),W({x:-58,z:-2,w:14,d:18,h:17,wall:"concrete",roof:"roof",win:!0,shop:null,roofProp:"laundry"}),W({x:-58,z:-28,w:14,d:18,h:13,wall:"teal",roof:"roof",win:!0,shop:null}),W({x:-28,z:30,w:12,d:14,h:10,wall:"cream",roof:"roof",win:!0,shop:"repair",shopSide:"east",awning:["#3f7a86","#e6dcc8"]}),W({x:-20,z:50,w:20,d:12,h:15,wall:"brick",roof:"roof",win:!0,shop:null}),W({x:6,z:52,w:18,d:12,h:13,wall:"teal",roof:"roof",win:!0,shop:"bar",shopSide:"north",awning:["#6a3f52","#f2debe"]}),W({x:30,z:50,w:16,d:12,h:18,wall:"concrete",roof:"roof",win:!0,shop:null,roofProp:"garden"}),W({x:54,z:52,w:14,d:12,h:12,wall:"jade",roof:"roof",win:!0,shop:null}),W({x:-22,z:6,w:12,d:18,h:14,wall:"plum",roof:"roof",win:!0,shop:"noodles",shopSide:"east",awning:["#b8583a","#f3e2bf"]}),W({x:-6,z:0,w:10,d:10,h:9,wall:"wood",roof:"roof",win:!0,shop:"arcade",shopSide:"south",awning:["#6a4fa8","#f0dcca"]}),W({x:8,z:20,w:10,d:10,h:11,wall:"rust",roof:"roof",win:!0,shop:null}),W({x:54,z:-10,w:10,d:10,h:28,wall:"metal",roof:"roof",win:!0,shop:null,roofProp:"perch"}),W({x:-44,z:-26,w:10,d:10,h:24,wall:"concrete",roof:"roof",win:!0,shop:null,roofProp:"perch2"}),W({x:30,z:-6,w:10,d:10,h:20,wall:"plum",roof:"roof",win:!0,shop:null});function _e(U){const{x:L,z:O,w:F,d:M,h:x,wall:D,shop:Y,shopSide:J,awning:re}=U,ee=new ft;ee.position.set(L,0,O),p.add(ee);const He=Math.max(2,Math.floor((x-2.4)/2.6)),ot=Math.max(2,Math.floor((F-1.6)/2.2)),Be=Math.max(2,Math.floor((M-1.6)/2.2)),Ke=P(D,Math.max(1,F/6),Math.max(1,x/6)),lt=P(D,Math.max(1,M/6),Math.max(1,x/6)),Qe=new me(new wn(F,x,M),[lt,lt,b,Ke,Ke,Ke]),ut=P(D,Math.max(1,M/5),Math.max(1,x/5)),v=P(D,Math.max(1,M/5),Math.max(1,x/5)),k=P(D,Math.max(1,F/5),Math.max(1,x/5)),K=P(D,Math.max(1,F/5),Math.max(1,x/5));Qe.material=[ut,v,b,Ke,k,K],Qe.position.set(0,x/2,0),Qe.castShadow=!0,Qe.receiveShadow=!0,ee.add(Qe),A(L-F/2,L+F/2,O-M/2,O+M/2,0,x,x);const $=new me(new wn(F+.4,.35,M+.4),H("roof",Math.max(1,F/5),Math.max(1,M/5)));$.position.set(0,x+.175,0),$.receiveShadow=!0,$.castShadow=!0,ee.add($);const V=.75,fe=y,Se=(Ee,Ge,qe,Xe)=>{const ct=u(qe,V,Xe,fe,Ee,x+.35+V/2,Ge,ee);ct.castShadow=!0};Se(0,-M/2+.12,F+.4,.24),Se(0,M/2-.12,F+.4,.24),Se(-F/2+.12,0,.24,M+.4),Se(F/2-.12,0,.24,M+.4),Oe(ee,U,He,ot,Be),Y&&J&&Ne(ee,U),re&&J&&We(ee,U);const Re=u(F+.5,.18,M+.5,o(1976880),0,2.8,0,ee);return Re.castShadow=!0,Re.receiveShadow=!0,ae(ee,U),wt(ee,U),ee}function Oe(U,L,O,F,M){const{w:x,d:D,h:Y,shop:J,shopSide:re}=L,ee=(Be,Ke,lt,Qe,ut,v)=>{const k=i(H0),K=G0(k),$=new dt({map:K,toneMapped:!1,transparent:!1}),V=new me(new Ct(Qe,ut),$);V.position.set(Be,Ke,lt),V.rotation.y=v,U.add(V);const fe=o(1383456),Se=.06,Re=.06;if(Math.abs(Math.sin(v))<.1){const Ee=Math.cos(v)>0?.02:-.02,Ge=u(Qe+Re*2,Re,Se,fe,Be,Ke+ut/2,lt+Ee,U),qe=u(Qe+Re*2,Re,Se,fe,Be,Ke-ut/2,lt+Ee,U);Ge.castShadow=!1,qe.castShadow=!1}else{const Ee=Math.sin(v)>0?.02:-.02,Ge=u(Se,Re,Qe+Re*2,fe,Be+Ee,Ke+ut/2,lt,U),qe=u(Se,Re,Qe+Re*2,fe,Be+Ee,Ke-ut/2,lt,U);Ge.castShadow=!1,qe.castShadow=!1}if(Math.abs(Math.sin(v))<.1){const Ee=Math.cos(v)>0?.14:-.14,Ge=u(Qe+.2,.08,.22,o(2831160),Be,Ke-ut/2-.04,lt+Ee,U);Ge.castShadow=!1}return V},He=2,ot=Y-He-1.2;for(let Be=0;Be<O;Be++){const Ke=He+1.1+Be*(ot/O);for(let lt=0;lt<F;lt++){const Qe=-x/2+1.1+lt*((x-2.2)/Math.max(1,F-1)),ut=J&&re==="south"&&Be===0&&Math.abs(Qe)<x*.32,v=J&&re==="north"&&Be===0&&Math.abs(Qe)<x*.32;ut||ee(Qe,Ke,D/2+.03,1.05,1.55,0),v||ee(Qe,Ke,-D/2-.03,1.05,1.55,Math.PI)}for(let lt=0;lt<M;lt++){const Qe=-D/2+1.1+lt*((D-2.2)/Math.max(1,M-1)),ut=J&&re==="east"&&Be===0&&Math.abs(Qe)<D*.32,v=J&&re==="west"&&Be===0&&Math.abs(Qe)<D*.32;ut||ee(x/2+.03,Ke,Qe,1.05,1.55,Math.PI/2),v||ee(-x/2-.03,Ke,Qe,1.05,1.55,-Math.PI/2)}}}function Ne(U,L){const{w:O,d:F,h:M,shop:x,shopSide:D}=L,Y=X0(x),J=o(1711908),re=3.4,ee=2.5,He=new me(new Ct(re,ee),new dt({map:Y,toneMapped:!1})),ot=1.55;let Be=0,Ke=0,lt=0;if(D==="south"&&(Ke=F/2+.04,lt=0),D==="north"&&(Ke=-F/2-.04,lt=Math.PI),D==="east"&&(Be=O/2+.04,lt=Math.PI/2),D==="west"&&(Be=-O/2-.04,lt=-Math.PI/2),He.position.set(Be,ot,Ke),He.rotation.y=lt,U.add(He),D==="south"||D==="north"){const K=D==="south"?.02:-.02;u(re+.25,.12,.16,J,Be,ot+ee/2+.06,Ke+K,U).castShadow=!1,u(re+.25,.18,.22,J,Be,ot-ee/2-.06,Ke+K,U).castShadow=!1,u(.12,ee+.2,.16,J,Be-re/2-.06,ot,Ke+K,U).castShadow=!1,u(.12,ee+.2,.16,J,Be+re/2+.06,ot,Ke+K,U).castShadow=!1}else{const K=D==="east"?.02:-.02;u(.16,.12,re+.25,J,Be+K,ot+ee/2+.06,Ke,U).castShadow=!1,u(.22,.18,re+.25,J,Be+K,ot-ee/2-.06,Ke,U).castShadow=!1}const Qe=new me(new Ct(2.8,2.2),new dt({color:16763018,transparent:!0,opacity:.13,blending:an,depthWrite:!1}));Qe.rotation.x=-Math.PI/2;const ut=1.4;D==="south"&&Qe.position.set(Be,.03,Ke+ut),D==="north"&&Qe.position.set(Be,.03,Ke-ut),D==="east"&&Qe.position.set(Be+ut,.03,Ke),D==="west"&&Qe.position.set(Be-ut,.03,Ke),U.add(Qe);const v=3.3,k=j(x);D==="south"&&(k.group.position.set(Be,v,Ke+.52),k.group.rotation.y=0),D==="north"&&(k.group.position.set(Be,v,Ke-.52),k.group.rotation.y=Math.PI),D==="east"&&(k.group.position.set(Be+.52,v,Ke),k.group.rotation.y=Math.PI/2),D==="west"&&(k.group.position.set(Be-.52,v,Ke),k.group.rotation.y=-Math.PI/2),U.add(k.group),s.neonSigns.push(k)}function We(U,L){const{w:O,d:F,shopSide:M,awning:x}=L,[D,Y]=x||["#8a4f3a","#ecdcc2"],J=vl(D,Y),re=3.8,ee=1.3,He=new Zt({map:J,side:Bt}),ot=new wn(re,.12,ee),Be=new me(ot,He);Be.castShadow=!0;const Ke=2.95;let lt=0,Qe=0,ut=0;M==="south"&&(Qe=F/2+ee/2-.05,ut=0,Be.rotation.x=-.18),M==="north"&&(Qe=-F/2-ee/2+.05,ut=0,Be.rotation.x=.18),M==="east"&&(lt=O/2+ee/2-.05,ut=Math.PI/2,Be.rotation.z=.18),M==="west"&&(lt=-O/2-ee/2+.05,ut=Math.PI/2,Be.rotation.z=-.18),Be.position.set(lt,Ke,Qe),Be.rotation.y=ut,U.add(Be);const v=new me(new Ct(re,.32),He);v.position.set(lt,Ke-.26,Qe+(M==="south"?ee/2:M==="north"?-ee/2:0)),M==="east"&&v.position.set(lt+ee/2,Ke-.26,Qe),M==="west"&&v.position.set(lt-ee/2,Ke-.26,Qe),v.rotation.y=ut,U.add(v)}function j(U){const O={cafe:{t:"CAFE MOKA",c:"#ffcc86",sub:"coffee & rain"},books:{t:"BOOK NOOK",c:"#ffdca8",sub:"used & loved"},noodles:{t:"NOODLE BAR",c:"#ffb06a",sub:"steam & spice"},flowers:{t:"BLOOM",c:"#ffc0d0",sub:"flower shop"},tea:{t:"TEA HOUSE",c:"#d5f0c8",sub:"quiet cups"},vinyl:{t:"VINYL",c:"#ff9ad0",sub:"records"},repair:{t:"REPAIR",c:"#8ff0e6",sub:"parts & bots"},bakery:{t:"BAKERY",c:"#ffe0a8",sub:"fresh daily"},arcade:{t:"ARCADE",c:"#9ff6ef",sub:"play"},tailor:{t:"TAILOR",c:"#ffc2d4",sub:"stitch & mend"},bar:{t:"LAST POUR",c:"#ffd28a",sub:"bar"}}[U]||{t:U.toUpperCase(),c:"#ffdca8",sub:""},F=ti(256,96),M=F.getContext("2d");M.clearRect(0,0,256,96),M.font='bold 38px "Trebuchet MS", "Lato", sans-serif',M.textAlign="center",M.textBaseline="middle",M.shadowColor=O.c,M.shadowBlur=28,M.fillStyle=O.c,M.fillText(O.t,128,42),M.shadowBlur=10,M.fillStyle="#fff6e6",M.fillText(O.t,128,42),M.shadowBlur=0,M.font='16px "Georgia", serif',M.fillStyle="rgba(255,235,210,0.8)",M.fillText(O.sub,128,74);const x=ni(F,{srgb:!0,mipmaps:!1}),D=new dt({map:x,transparent:!0,toneMapped:!1,depthWrite:!1,side:Bt}),Y=new Ct(1.8,.68),J=new me(Y,D),re=new ft;re.add(J);const ee=new me(new Ct(2.1,.9),new dt({color:new ve(O.c),transparent:!0,opacity:.12,blending:an,depthWrite:!1,side:Bt}));return ee.position.z=-.01,re.add(ee),{group:re,mesh:J,mat:D,color:new ve(O.c),baseOpacity:1,phase:t()*Wt}}function ae(U,L){const{w:O,d:F,h:M,roofProp:x}=L,D=1+Math.floor(t()*3);for(let Y=0;Y<D;Y++){const J=(t()-.5)*(O-2.2),re=(t()-.5)*(F-2.2);w(1.1,.7,.9,o(6976892),J,M+.35+.35,re,U,!0);const ee=new me(new qt(.28,.28,.05,12),o(3818568));ee.rotation.x=Math.PI/2,ee.position.set(J,M+.85,re+.46),U.add(ee)}x==="garden"&&ye(U,O,F,M),x==="water"&&Ue(U,O,F,M),x==="laundry"&&be(U,O,F,M),(x==="perch"||x==="perch2")&&et(U,O,F,M,x==="perch")}function ye(U,L,O,F){const M=o(6965816),x=o(4140836);[[-L*.25,-O*.25],[L*.25,-O*.25],[-L*.25,O*.25],[L*.25,O*.25],[0,0]].slice(0,3+Math.floor(t()*2)).forEach(([Y,J],re)=>{const ee=1.6+t()*.8,He=.9+t()*.5;u(ee,.45,He,M,Y,F+.35+.225,J,U).receiveShadow=!0,u(ee-.12,.08,He-.12,x,Y,F+.35+.47,J,U).castShadow=!1,Mt(U,Y,F+.35+.5,J,.7+t()*.5),t()>.5&&xt(U,Y+(t()-.5)*.4,F+.35+.5,J+(t()-.5)*.2,.9+t()*.6)}),C(U,-L*.1,F+.35,O*.28,0),he(U,-L/2+.8,F+2.2,-O/2+.8,L/2-.8,F+2,O/2-.8,10,16767130)}function Ue(U,L,O,F){const M=(t()-.5)*(L*.3),x=(t()-.5)*(O*.3),D=new me(new qt(1.2,1.2,1.8,14),c(6978178,{roughness:.5,metalness:.4}));D.position.set(M,F+.35+.9,x),D.castShadow=!0,D.receiveShadow=!0,U.add(D);const Y=new me(new qt(1.25,1.25,.12,14),c(5858925,{roughness:.5,metalness:.4}));Y.position.set(M,F+.35+1.86,x),U.add(Y);for(const[J,re]of[[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]])T(.06,.06,.6,6,R,M+J,F+.35+.3,x+re,U);A((U.parent,0),0,0,0,0,0,0),w(2.5,1.8,2.5,new dt({visible:!1}),M,F+.35+.9,x,U,!0),U.children[U.children.length-1].visible=!1}function be(U,L,O,F){const M=F+2.3;for(const D of[-1,1])T(.05,.06,2,6,R,D*(L*.28),F+.35+1,0,U);const x=new Hi({color:8950938,transparent:!0,opacity:.6});for(let D=0;D<2;D++){const Y=-O*.15+D*O*.3,J=[new B(-L*.28,M,Y),new B(0,M-.25,Y),new B(L*.28,M,Y)];U.add(new cs(new zt().setFromPoints(J),x));for(let re=0;re<4;re++){const ee=.15+re*.2,He=-L*.28+ee*(L*.56),ot=M-Math.sin(ee*Math.PI)*.25,Be=new me(new Ct(.45,.55),new Zt({color:i([15918800,14196904,10012866,15255688,12103896]),side:Bt}));Be.position.set(He,ot-.32,Y),Be.rotation.y=t()*.4,Be.rotation.x=.05,U.add(Be)}}}function et(U,L,O,F,M){const x=F+.35,D=R,Y=1;for(const[J,re]of[[-L/2+.3,-O/2+.3],[L/2-.3,-O/2+.3],[-L/2+.3,O/2-.3],[L/2-.3,O/2-.3]])T(.04,.04,Y,6,D,J,x+Y/2,re,U);u(L-.4,.05,.05,D,0,x+Y,-O/2+.3,U).castShadow=!1,u(L-.4,.05,.05,D,0,x+Y,O/2-.3,U).castShadow=!1,u(.05,.05,O-.4,D,-L/2+.3,x+Y,0,U).castShadow=!1,u(.05,.05,O-.4,D,L/2-.3,x+Y,0,U).castShadow=!1,C(U,0,x,O*.15,Math.PI),Ye(U,-L*.2,x,-O*.15,1),Et(U,L*.2,x,-O*.15,1.8,16766106,1.2),M&&(s.anchors.sunsetPerch=new B(U.position.x,x,U.position.z))}function wt(U,L){const{w:O,d:F,h:M}=L;if(t()>.4){const D=(t()>.5?1:-1)*(O/2+.08),Y=(t()-.5)*F*.5;T(.07,.07,M,6,R,D,M/2,Y,U)}}function C(U,L,O,F,M=0){const x=new ft;x.position.set(L,O,F),x.rotation.y=M,U.add(x),u(1.4,.1,.55,X,0,.45,0,x).castShadow=!0,u(1.4,.55,.08,X,0,.72,-.22,x).castShadow=!0;for(const D of[-.55,.55])u(.08,.45,.5,y,D,.225,0,x).castShadow=!0,u(.08,.72,.08,y,D,.36,-.22,x).castShadow=!0;return x}function at(U,L,O,F,M=1){const x=new ft;return x.position.set(L,O,F),x.rotation.y=t()*.5,U.add(x),u(.8*M,.7*M,.8*M,X,0,.35*M,0,x),u(.84*M,.06*M,.84*M,Z,0,.12*M,0,x).castShadow=!1,u(.84*M,.06*M,.84*M,Z,0,.58*M,0,x).castShadow=!1,A(L-.42*M,L+.42*M,F-.42*M,F+.42*M,O,O+.7*M,O+.7*M),x}function Je(U,L,O,F,M=0){const x=new ft;x.position.set(L,O,F),x.rotation.y=M,U.add(x),u(1.8,1,1,c(4090456,{roughness:.7,metalness:.25}),0,.5,0,x),u(1.84,.08,1.04,c(3430986,{roughness:.7,metalness:.25}),0,1.04,0,x);for(const D of[-.7,.7])for(const Y of[-.38,.38])T(.1,.1,.08,8,o(1711650),D,.1,Y,x).rotation.x=Math.PI/2;return A(L-.95,L+.95,F-.55,F+.55,O,O+1.05,O+1.05),x}function Ve(U,L,O,F){T(.28,.24,.7,10,c(5595240,{roughness:.6,metalness:.4}),L,O+.35,F,U),T(.32,.32,.06,10,c(4871517,{roughness:.6,metalness:.4}),L,O+.73,F,U),A(L-.32,L+.32,F-.32,F+.32,O,O+.75,O+.75)}function De(U,L,O,F,M=16764040){const x=new ft;x.position.set(L,O,F),U.add(x),T(.07,.09,3.4,8,R,0,1.7,0,x),T(.05,.05,.8,8,R,.35,3.25,0,x).rotation.z=-Math.PI/2,u(.5,.18,.32,R,.78,3.25,0,x);const D=new me(new _t(.12,10,10),new dt({color:M}));D.position.set(.78,3.16,0),x.add(D);const Y=new me(new ji(.95,2.8,16,1,!0),new dt({color:M,transparent:!0,opacity:.06,blending:an,depthWrite:!1,side:Bt}));Y.position.set(.78,1.65,0),x.add(Y);const J=new me(new Wi(1.5,20),new dt({color:M,transparent:!0,opacity:.1,blending:an,depthWrite:!1}));return J.rotation.x=-Math.PI/2,J.position.set(.78,.03,0),x.add(J),A(L-.12,L+.12,F-.12,F+.12,O,O+3.4,O+3.4),s.lanterns.push({mesh:D,cone:Y,pool:J,color:new ve(M),phase:t()*Wt,base:.95+t()*.1}),x}function Et(U,L,O,F,M=1.8,x=16766106,D=1){const Y=new ft;Y.position.set(L,O,F),U.add(Y),T(.04,.05,M,6,R,0,M/2,0,Y);const J=new me(new _t(.22,10,10),new dt({color:x}));J.position.set(0,M-.15,0),J.scale.y=1.25,Y.add(J);const re=new me(new qt(.08,.12,.08,8),o(2759186));re.position.set(0,M+.12,0),Y.add(re);const ee=new me(new _t(.55,10,10),new dt({color:x,transparent:!0,opacity:.08*D,blending:an,depthWrite:!1}));return ee.position.copy(J.position),Y.add(ee),s.lanterns.push({mesh:J,cone:ee,pool:null,color:new ve(x),phase:t()*Wt,base:.9+t()*.15}),Y}function Le(U,L,O,F,M=16763002){const x=new ft;x.position.set(L,O,F),U.add(x);const D=new me(new qt(.01,.01,.5,4),o(3355443));D.position.y=-.25,x.add(D);const Y=new me(new qt(.16,.2,.28,8),new dt({color:M}));Y.position.y=-.62,x.add(Y);const J=new me(new _t(.5,10,10),new dt({color:M,transparent:!0,opacity:.08,blending:an,depthWrite:!1}));return J.position.y=-.62,x.add(J),s.lanterns.push({mesh:Y,cone:J,pool:null,color:new ve(M),phase:t()*Wt,base:.9+t()*.2}),x}function Ye(U,L,O,F,M=1){const x=new ft;x.position.set(L,O,F),x.scale.setScalar(M),U.add(x);const D=new me(new qt(.28,.2,.42,10),o(10508862));return D.position.y=.21,D.castShadow=!0,D.receiveShadow=!0,x.add(D),u(.62,.06,.62,o(9062964),0,.43,0,x).castShadow=!1,Mt(x,0,.42,0,.8),x}function Mt(U,L,O,F,M=1){const x=new ft;x.position.set(L,O,F),U.add(x);const D=[5208650,6983254,4090440,6260056];for(let Y=0;Y<5;Y++){const J=new me(new _t((.28+t()*.2)*M,7,6),o(i(D)));J.position.set((t()-.5)*.45*M,(.22+t()*.28)*M,(t()-.5)*.45*M),J.castShadow=!0,J.receiveShadow=!0,x.add(J)}if(t()>.5)for(let Y=0;Y<3;Y++){const J=new me(new _t(.05*M,5,5),l(i([16757704,16765578,16773320,14199039])));J.position.set((t()-.5)*.5*M,(.45+t()*.2)*M,(t()-.5)*.5*M),x.add(J)}return x}function xt(U,L,O,F,M=1){const x=new ft;x.position.set(L,O,F),U.add(x),o(4876861);for(let D=0;D<5;D++){const Y=D/5*Wt+t()*.5,J=(.8+t()*.8)*M,re=new me(new Ct(.22*M,J),new Zt({color:i([5601862,7246424,4483650]),side:Bt}));re.position.set(Math.cos(Y)*.08*M,J/2,Math.sin(Y)*.08*M),re.rotation.y=Y,re.rotation.x=-.35-t()*.4,re.rotation.z=(t()-.5)*.3,x.add(re)}return x}function E(U,L,O,F,M=1){const x=new ft;x.position.set(L,O,F),U.add(x);const D=(1.8+t()*.8)*M;T(.12*M,.18*M,D,7,o(6177586),0,D/2,0,x);const Y=[6261332,5208650,7313504,4155973];for(let J=0;J<7;J++){const re=new me(new _t((.55+t()*.45)*M,7,6),o(i(Y))),ee=t()*Wt,He=t()*.5*M;re.position.set(Math.cos(ee)*He,D+(.2+t()*.7)*M,Math.sin(ee)*He),re.castShadow=!0,re.receiveShadow=!0,x.add(re)}return A(L-.35*M,L+.35*M,F-.35*M,F+.35*M,O,O+D,O+D),x}Ae.forEach(_e),Pe(),de(),oe(),tt(),mt(),_(),q(),ce(),$e(),ke(),it(),Me();function _(){u(5.5,.35,5.5,H("roof",1,1),54-5.2,10.5,-10,p).receiveShadow=!0,A(54-7.9,54-2.5,-10-2.75,-10+2.75,10.5-.1,10.5+.2,10.5+.2),pt(54-6.2,0,-10+5.2,2.4,10.5,7.2,16,0);for(const[M,x,D,Y]of[[54-7.9,-10,.05,5.3],[54-5.2,-10-2.65,5.4,.05],[54-5.2,-10+2.65,2,.05]])u(D,.05,Y,R,M,10.5+1,x,d).castShadow=!1;for(const[M,x]of[[54-7.9,-10-2.4],[54-7.9,-10],[54-7.9,-10+2.4],[51,-10-2.4]])T(.04,.04,1,6,R,M,10.5+.7,x,d);pt(54-2.8,10.5,-10-4.8,2.2,28-10.5,8.5,22,Math.PI),C(d,54-2.2,28.35,-10-2.2,Math.PI*.75),Ye(d,54+2.5,28.35,-10+2.5,1),Et(d,51,28.35,-10+2.5,1.8,16766112,1.4);const F=Ce("SUNSET PERCH","#ffcc8a",2.2,.6);F.group.position.set(54-4.8,10.5+2.3,-10),F.group.rotation.y=Math.PI/2,d.add(F.group),s.neonSigns.push(F),s.anchors.sunsetPerch=new B(52,28.35,-10)}function q(){Je(d,7.5,0,28,.2),at(d,5.2,0,29.5,1),at(d,5.8,.7,29.3,.7),Ve(d,9.5,0,27.5),Ve(d,13.5,0,42),s.steam.push(pe(-16.5,3.2,6.4,.7)),s.steam.push(pe(7.2,3.2,45.5,.5)),he(d,-16.2,4.2,2,-16.2,3.9,16,7,16766624),he(d,2,4.6,36,18,4.2,36,8,16763024),se(-15.4,2.2,11.5,Math.PI/2),se(18.2,2,29,-Math.PI/2),Ve(d,-15,0,20),at(d,-14.5,0,22,.9),s.anchors.alleyCat=new B(5.8,1.25,29.3)}function se(U,L,O,F,M){const x=sm(),D=new me(new Ct(1.8,2.2),new Zt({map:x}));D.position.set(U,L,O),D.rotation.y=F,d.add(D)}function ce(){[[-18,4.5,16766112],[-2,4.5,16766112],[14,4.5,16766112],[-2,20.5,16766112],[14,20.5,16766112],[-30,4.5,16764832],[42,4.5,16766632],[42,20.5,16766632],[-42,20,16768432],[-42,-10,16768432],[56,-36,16766112],[-8,-40,16767146],[18,-40,16767146],[-30,-40,16767146]].forEach(([F,M,x])=>De(d,F,0,M,x)),C(d,-8,0,20,0),C(d,-30,0,-4,Math.PI/2),C(d,18,0,-40,0),C(d,56,0,-20,Math.PI/2),C(d,-56,0,14,Math.PI/2),at(d,-32,0,20,1),at(d,-31.2,0,20.9,.75),at(d,36,0,24,1),Ve(d,37.2,0,23.5),Je(d,-52,0,-16,Math.PI/2),Ve(d,-52,0,-12.5),at(d,60,0,-32,1),at(d,60.8,0,-31.2,.8),E(d,-34,0,-10,1.1),E(d,-44,0,-2,.9),E(d,-40,0,-16,1),Mt(d,-36,0,2,1.2),Mt(d,-46,0,-10,1),xt(d,-32,0,-2,1.3),xt(d,-48,0,4,1.1);for(let F=0;F<18;F++){const M=t()*Wt,x=4+t()*7,D=-38+Math.cos(M)*x,Y=-6+Math.sin(M)*x;t()>.5?Mt(d,D,0,Y,.6+t()*.8):xt(d,D,0,Y,.7+t()*.7)}E(d,-34,0,24,.9),E(d,-52,0,40,1),Mt(d,-50,0,24,1.1),te(20,0,17,-Math.PI/2),te(-54,0,12,Math.PI/2),he(d,-20,5.2,3.5,20,4.8,3.5,14,16767130),he(d,-20,5,20.5,20,5.3,20.5,14,16769184),he(d,-46,4.6,24,-34,4.4,24,6,16763024),Fe(-22.4,5.2,-8,Math.PI/2,"OPEN","#ffb86a"),Fe(14.4,5,9.8,-Math.PI/2,"24H","#7feee4"),Fe(-5,5.8,42.2,0,"夜","#ff86aa"),Fe(55.2,5.5,-20,-Math.PI/2,"HOTEL","#ffd090");const L=Ce("ネオン","#ff7fa8",1,2.8);L.group.position.set(60.2,10,-10),L.group.rotation.y=-Math.PI/2,d.add(L.group),s.neonSigns.push(L);const O=Ce("夜市","#79efe3",1,2.2);O.group.position.set(-60.2,8,28),O.group.rotation.y=Math.PI/2,d.add(O.group),s.neonSigns.push(O),ge(2,22,-50),ge(52,20,-48),ge(-44,24,-26),Ie(new B(-28,8.5,3.5),new B(-16,7.8,3.5)),Ie(new B(14,9.5,3.5),new B(22,8.8,3.5)),Ie(new B(3,10.5,-18),new B(13,10,-18)),Ie(new B(-6,8,22),new B(8,7.4,22)),ze(20.3,0,4.2,9);for(let F=0;F<20;F++){const M=(t()-.5)*100,x=(t()-.5)*100;if(Math.abs(x-12)<12||Math.abs(M+8)<14||Math.abs(x-36)<10||Math.abs(M-28)<12){const D=1.2+t()*2.6,Y=.8+t()*1.8,J=new me(new Wi(1,18),new hi({color:8368318,roughness:.08,metalness:.22,transparent:!0,opacity:.28}));J.rotation.x=-Math.PI/2,J.rotation.z=t()*Wt,J.scale.set(D,Y,1),J.position.set(M,.026,x),f.add(J)}}}function te(U,L,O,F){const M=new ft;M.position.set(U,L,O),M.rotation.y=F,d.add(M);const x=o(3107442);u(1,1.9,.75,x,0,.95,0,M);const D=new me(new Ct(.7,1.1),new dt({color:14219007,transparent:!0,opacity:.7}));D.position.set(0,1.1,.38),M.add(D);const Y=new me(new Ct(1.2,1.6),new dt({color:8385256,transparent:!0,opacity:.08,blending:an,depthWrite:!1}));Y.position.set(0,1.1,.39),M.add(Y),u(.2,.25,.04,o(2241080),.25,.55,.39,M).castShadow=!1,A(U-.55,U+.55,O-.45,O+.45,L,L+1.9,L+1.9),s.lanterns.push({mesh:Y,cone:null,pool:null,color:new ve(8385256),phase:t()*Wt,base:.6,isNeon:!0})}function Fe(U,L,O,F,M,x){const D=Ce(M,x,1.4,.5);D.group.position.set(U,L,O),D.group.rotation.y=F,d.add(D.group),s.neonSigns.push(D)}function ge(U,L,O){T(.04,.06,4.5,6,R,U,L+2.25,O,d),T(.03,.03,1.2,6,R,U+.4,L+3.2,O,d).rotation.z=.35,T(.03,.03,1.2,6,R,U-.4,L+3.2,O,d).rotation.z=-.35;const F=new me(new _t(.08,8,8),new dt({color:16738906}));F.position.set(U,L+4.6,O),d.add(F),s.lanterns.push({mesh:F,cone:null,pool:null,color:new ve(16738906),phase:t()*Wt,base:.8,blink:!0})}function Ie(U,L){const O=U.clone().lerp(L,.5);O.y-=.8;const M=new zh(U,O,L).getPoints(18),x=new zt().setFromPoints(M),D=new cs(x,new Hi({color:5595238,transparent:!0,opacity:.65}));d.add(D)}function ze(U,L,O,F){const M=new ft;M.position.set(U,L,O),d.add(M);for(let x=0;x<3;x++){const D=2.5+x*2.8;if(D>F)break;u(1.4,.08,2.4,y,0,D,0,M),u(.05,.9,2.4,R,-.68,D+.45,0,M).castShadow=!1,u(.05,.9,2.4,R,.68,D+.45,0,M).castShadow=!1,u(1.4,.9,.05,R,0,D+.45,1.18,M).castShadow=!1;for(let Y=0;Y<5;Y++)u(.5,.04,.04,R,.4,D-.5-Y*.45,-1.05,M).castShadow=!1}}function he(U,L,O,F,M,x,D,Y,J){const re=[];for(let ee=0;ee<=20;ee++){const He=ee/20,ot=Math.sin(He*Math.PI)*.45;re.push(new B(L+(M-L)*He,O+(x-O)*He-ot,F+(D-F)*He))}U.add(new cs(new zt().setFromPoints(re),new Hi({color:6710886,transparent:!0,opacity:.55})));for(let ee=0;ee<Y;ee++){const He=(ee+.5)/Y,ot=Math.sin(He*Math.PI)*.45,Be=L+(M-L)*He,Ke=O+(x-O)*He-ot,lt=F+(D-F)*He,Qe=new me(new _t(.07,7,7),new dt({color:J}));Qe.position.set(Be,Ke-.08,lt),U.add(Qe);const ut=new me(new _t(.28,8,8),new dt({color:J,transparent:!0,opacity:.07,blending:an,depthWrite:!1}));ut.position.copy(Qe.position),U.add(ut),s.lanterns.push({mesh:Qe,cone:ut,pool:null,color:new ve(J),phase:t()*Wt,base:.85+t()*.2})}}function xe(U,L,O,F=2761762){const M=new ft;M.position.set(U,L,O),M.userData={baseY:L,phase:t()*Wt,speed:.4+t()*.4,roam:t()>.4,home:new B(U,L,O),dir:t()*Wt,state:"idle",timer:t()*3,color:F};const x=o(F),D=new me(new _t(.22,10,8),x);D.scale.set(1,.85,1.45),D.position.y=.22,D.castShadow=!0,M.add(D);const Y=new me(new _t(.16,10,8),x);Y.position.set(0,.38,.28),Y.castShadow=!0,M.add(Y);for(const re of[-1,1]){const ee=new me(new ji(.06,.14,4),x);ee.position.set(re*.09,.54,.26),ee.rotation.z=re*-.2,ee.rotation.x=.1,M.add(ee)}for(const re of[-1,1]){const ee=new me(new _t(.022,6,6),l(10940576));ee.position.set(re*.055,.4,.42),M.add(ee)}const J=new me(new qt(.025,.018,.42,6),x);J.position.set(0,.34,-.34),J.rotation.x=-.9,M.add(J),M.userData.tail=J,M.userData.head=Y;for(const[re,ee]of[[-.08,.16],[.08,.16],[-.08,-.14],[.08,-.14]]){const He=new me(new qt(.03,.025,.18,5),x);He.position.set(re,.09,ee),M.add(He)}return d.add(M),s.cats.push(M),M}function $e(){xe(-6,0,8,2958626),xe(24,0,14,14196832),xe(-38,0,-2,1973276),xe(-40,0,30,8018500),xe(52,0,-18,3354672),xe(2,0,48,13145200);const U=xe(s.anchors.roofCat.x,s.anchors.roofCat.y,s.anchors.roofCat.z,2762278);U.userData.roam=!1,U.userData.state="sit"}function ke(){for(let U=0;U<9;U++){const L=we();L.position.set((t()-.5)*100,12+t()*18,(t()-.5)*100),L.userData.phase=t()*Wt,L.userData.speed=2.8+t()*2.2,L.userData.radius=18+t()*30,L.userData.cx=L.position.x,L.userData.cz=L.position.z,L.userData.dir=t()>.5?1:-1,n.add(L),s.birds.push(L)}}function we(){const U=new ft,L=l(1712164),O=new me(new _t(.12,6,5),L);O.scale.set(1,.8,1.8),U.add(O);const F=new Ct(.7,.22),M=new dt({color:1712164,side:Bt}),x=new me(F,M);x.position.x=-.35,x.rotation.z=.1,U.add(x);const D=new me(F,M);return D.position.x=.35,D.rotation.z=-.1,U.add(D),U.userData.lw=x,U.userData.rw=D,U}function it(){const L=new zt,O=new Float32Array(1400*6),F=new Float32Array(1400);for(let D=0;D<1400;D++)z(O,D,!0),F[D]=10+t()*8;L.setAttribute("position",new Sn(O,3));const M=new Hi({color:11192536,transparent:!0,opacity:.32}),x=new Lh(L,M);x.frustumCulled=!1,x.visible=!1,m.add(x),s.rain={lines:x,geo:L,pos:O,vel:F,count:1400,mat:M}}function z(U,L,O=!1){const F=L*6,M=(t()-.5)*120,x=(t()-.5)*120,D=O?t()*30:24+t()*8,Y=.45+t()*.45;U[F]=M,U[F+1]=D,U[F+2]=x,U[F+3]=M-.08,U[F+4]=D-Y,U[F+5]=x-.02}function pe(U,L,O,F=.6){const x=new zt,D=new Float32Array(72),Y=new Float32Array(24);for(let ee=0;ee<24;ee++)Y[ee]=t(),D[ee*3]=U,D[ee*3+1]=L,D[ee*3+2]=O;x.setAttribute("position",new Sn(D,3));const J=new Gl({color:15260872,size:.55,transparent:!0,opacity:.18,depthWrite:!1,blending:Si}),re=new Ih(x,J);return re.frustumCulled=!1,m.add(re),{x:U,y:L,z:O,rate:F,count:24,geo:x,pos:D,life:Y,pts:re,mat:J}}function Me(){[{x:-8,y:1.2,z:-28,color:16765072},{x:-38,y:.8,z:-6,color:12120256},{x:28,y:6,z:-30,color:16763096},{x:-42,y:.9,z:32,color:10479856},{x:54,y:11.2,z:-10,color:16766624},{x:10,y:6.1,z:-30,color:16767160}].forEach((L,O)=>{const F=new ft;F.position.set(L.x,L.y,L.z),m.add(F);const M=new me(new _t(.09,10,10),new dt({color:L.color}));F.add(M);const x=new me(new _t(.45,10,10),new dt({color:L.color,transparent:!0,opacity:.12,blending:an,depthWrite:!1}));F.add(x);const D=[];for(let Y=0;Y<5;Y++){const J=new me(new _t(.025,6,6),new dt({color:16774365}));F.add(J),D.push({mesh:J,a:t()*Wt,r:.25+t()*.18,spd:.4+t()*.5,y:(t()-.5)*.25})}s.pickups.push({g:F,core:M,halo:x,specks:D,baseY:L.y,phase:t()*Wt,color:L.color})})}s.update=function(L,O,F){s.time=O;for(const M of s.neonSigns){const x=.88+Math.sin(O*2.2+M.phase)*.08+(Math.sin(O*17.3+M.phase*3.1)>.97?-.35:0);M.mat.opacity=xs.clamp(M.baseOpacity*x,.25,1),M.mesh&&(M.mesh.visible=!0)}for(const M of s.lanterns)if(M.blink){const x=Math.sin(O*1.8+M.phase)>-.2;M.mesh.material.opacity=x?1:.15,M.mesh.scale.setScalar(x?1:.6)}else{const x=M.base+Math.sin(O*1.6+M.phase)*.08+Math.sin(O*9.7+M.phase)*.015;M.mesh.scale.setScalar(x),M.cone&&M.cone.material.opacity!==void 0&&M.isNeon}for(const M of s.cats){const x=M.userData;if(x.timer-=L,x.tail.rotation.x=-.9+Math.sin(O*2.4+x.phase)*.35,x.tail.rotation.z=Math.sin(O*1.7+x.phase)*.25,x.state==="sit"){M.position.y=x.baseY,x.head.rotation.y=Math.sin(O*.6+x.phase)*.4,x.head.rotation.x=Math.sin(O*.3+x.phase)*.08;continue}if(x.timer<=0&&(x.state==="idle"?(x.state=x.roam?"walk":"idle",x.timer=1.5+t()*3.5,x.dir=t()*Wt):(x.state="idle",x.timer=2+t()*4)),x.state==="walk"){const D=x.speed*L;M.position.x+=Math.cos(x.dir)*D,M.position.z+=Math.sin(x.dir)*D,M.position.distanceTo(x.home)>3.5&&(x.dir=Math.atan2(x.home.z-M.position.z,x.home.x-M.position.x)+(t()-.5)*.8),M.rotation.y=-x.dir+Math.PI/2,M.position.y=x.baseY+Math.abs(Math.sin(O*8+x.phase))*.03,M.children[0].position.y=.22+Math.sin(O*8+x.phase)*.01}else M.position.y=x.baseY,x.head.rotation.y=Math.sin(O*.5+x.phase)*.35}for(const M of s.birds){const x=M.userData,D=O*.12*x.speed*x.dir+x.phase;M.position.x=x.cx+Math.cos(D)*x.radius,M.position.z=x.cz+Math.sin(D)*x.radius*.6,M.position.y=14+Math.sin(O*.4+x.phase)*2.5,M.rotation.y=-D+(x.dir>0?Math.PI/2:-Math.PI/2);const Y=Math.sin(O*8*x.speed*.25+x.phase);x.lw.rotation.z=.35+Y*.5,x.rw.rotation.z=-.35-Y*.5}for(const M of s.steam){const x=M.pos;for(let D=0;D<M.count;D++)M.life[D]+=L*M.rate*(.6+t()*.2),M.life[D]>=1?(M.life[D]=t()*.1,x[D*3]=M.x+(t()-.5)*.25,x[D*3+1]=M.y+t()*.1,x[D*3+2]=M.z+(t()-.5)*.25):(x[D*3]+=(t()-.5)*L*.25,x[D*3+1]+=L*(.35+t()*.15),x[D*3+2]+=(t()-.5)*L*.25);M.geo.attributes.position.needsUpdate=!0,M.mat.opacity=.12+Math.sin(O*.8+M.x)*.03}if(s.rain&&(s.rain.lines.visible=!!F.rain,F.rain)){const M=s.rain.pos,x=s.rain.vel,D=.8,Y=F.playerPos?F.playerPos.x:0,J=F.playerPos?F.playerPos.z:0;for(let re=0;re<s.rain.count;re++){const ee=re*6;if(M[ee]-=D*L*.35,M[ee+1]-=x[re]*L,M[ee+2]-=D*L*.12,M[ee+3]-=D*L*.35,M[ee+4]-=x[re]*L,M[ee+5]-=D*L*.12,M[ee+1]<0){const He=Y+(t()-.5)*80,ot=J+(t()-.5)*80,Be=18+t()*12,Ke=.45+t()*.45;M[ee]=He,M[ee+1]=Be,M[ee+2]=ot,M[ee+3]=He-.08,M[ee+4]=Be-Ke,M[ee+5]=ot-.02}}s.rain.geo.attributes.position.needsUpdate=!0,s.rain.mat.opacity=.28}for(const M of s.pickups){M.g.position.y=M.baseY+Math.sin(O*1.2+M.phase)*.12,M.core.scale.setScalar(.85+Math.sin(O*2+M.phase)*.15),M.halo.material.opacity=.1+Math.sin(O*1.8+M.phase)*.04;for(const x of M.specks){const D=O*x.spd+x.a;x.mesh.position.set(Math.cos(D)*x.r,x.y+Math.sin(O*1.5+x.a)*.08,Math.sin(D)*x.r)}}},s.getZoneAt=function(L,O){for(const F of s.zones){const M=L-F.cx,x=O-F.cz;if(M*M+x*x<=F.r*F.r)return F}return{id:"streets",name:"The Quiet Streets",subtitle:"Neon reflections and distant rain",cx:L,cz:O,r:999}};function Pe(){ue(-8,-28,8,18,"plaza",1.2,2.2);const x=y;for(const ee of[-8/2,8/2])u(.25,7.5,.25,x,-8+ee,7.5/2,-28-18/2+.5,p).castShadow=!0,u(.25,7.5,.25,x,-8+ee,7.5/2,-28+18/2-.5,p).castShadow=!0,u(.25,7.5,.25,x,-8+ee,7.5/2,-28,p).castShadow=!0;for(const ee of[-18/2+.5,0,18/2-.5])u(8+.4,.2,.2,x,-8,7.5,-28+ee,p).castShadow=!0;const D=new hi({color:9423064,roughness:.1,metalness:.05,transparent:!0,opacity:.28,side:Bt}),Y=new me(new Ct(8+.4,18+.4),D);Y.rotation.x=-Math.PI/2,Y.position.set(-8,7.5+.05,-28),p.add(Y);for(let ee=0;ee<5;ee++)Le(d,-8,7.5-.4,-28-18/2+2.2+ee*3.2,i([16765072,16763016,16769192]));Ye(d,-8-2.6,0,-33,1.2),Ye(d,-8+2.6,0,-33,1),Ye(d,-8-2.6,0,-23,1),Ye(d,-8+2.6,0,-23,1.2),C(d,-8-2.8,0,-28,Math.PI/2),C(d,-8+2.8,0,-28,-Math.PI/2);const J=new me(new qt(1.2,1.4,.42,16),c(6056560,{roughness:.5,metalness:.15}));J.position.set(-8,.21,-28+1.5),J.receiveShadow=!0,J.castShadow=!0,d.add(J);const re=new me(new qt(1.05,1.05,.1,16),G);re.position.set(-8,.4,-28+1.5),d.add(re),A(-8-1.3,-8+1.3,-28+.2,-28+2.8,0,.42,.42)}function de(){const O=new Ct(10,22),F=new me(O,new hi({color:1722968,roughness:.12,metalness:.2,transparent:!0,opacity:.86}));F.rotation.x=-Math.PI/2,F.position.set(-42,-.25,32),f.add(F);const M=o(3820114);u(10.6,.8,.4,M,-42,-.1,32-11.2,p),u(10.6,.8,.4,M,-42,-.1,32+11.2,p),u(.4,.8,22.6,M,-42-5.2,-.1,32,p),u(.4,.8,22.6,M,-42+5.2,-.1,32,p),ue(-42+7.2,32,3.5,20,"woodfloor",1,3),ue(-42-7.2,32,3.5,20,"woodfloor",1,3);for(const D of[-1,1]){const Y=-42+D*5.6;for(let J=0;J<5;J++){const re=24+J*4;T(.04,.04,1,6,R,Y,.5,re,d)}u(.05,.05,18,R,Y,.95,32,d).castShadow=!1,u(.05,.05,18,R,Y,.55,32,d).castShadow=!1}ue(-42,30,11,3.2,"woodfloor",2,1),u(11.2,.2,3.4,Z,-42,.12,30,p).receiveShadow=!0;for(const D of[-1,1]){u(11.2,.05,.05,R,-42,1,30+D*1.5,d).castShadow=!1;for(let Y=0;Y<4;Y++)T(.04,.04,1,6,R,-42-4.5+Y*3,.5,30+D*1.5,d)}for(let D=0;D<5;D++){const Y=-42+(t()-.5)*6,J=32+(t()-.5)*14,re=new me(new Wi(.28+t()*.15,7),o(5208658));re.rotation.x=-Math.PI/2,re.position.set(Y,-.18,J),f.add(re)}const x=new me(new Ct(2.4,6),new dt({color:16747098,transparent:!0,opacity:.08,blending:an,depthWrite:!1}));x.rotation.x=-Math.PI/2,x.position.set(-42-1.5,-.2,36),f.add(x),C(d,-42+8.5,0,34,-Math.PI/2),De(d,-42+8.5,0,27,16766624),Ye(d,-42-8.4,0,38,1.1)}function oe(){const O=[["#b85a3e","#f2dfc0"],["#4f7a6a","#efe0c6"],["#8a5a7a","#f0e0c8"],["#b88746","#f6ead4"]];[{x:24,z:7,ry:.1},{x:32,z:8,ry:-.1},{x:24,z:15,ry:-.05},{x:33,z:15,ry:.15}].forEach((x,D)=>{const Y=new ft;Y.position.set(x.x,0,x.z),Y.rotation.y=x.ry,d.add(Y),u(2.4,.1,1.2,X,0,.85,0,Y);for(const He of[-1,1])for(const ot of[-.45,.45])u(.08,.85,.08,Z,He,.425,ot,Y);for(const He of[-1.1,1.1])T(.04,.04,2.4,6,Z,He,1.2,-.5,Y);for(const He of[-1.1,1.1])T(.04,.04,2.2,6,Z,He,1.1,.5,Y);const[J,re]=O[D%O.length],ee=new me(new wn(2.6,.08,1.5),new Zt({map:vl(J,re),side:Bt}));ee.position.set(0,2.35,0),ee.rotation.x=-.12,ee.castShadow=!0,Y.add(ee);for(let He=0;He<5;He++){const ot=new me(new _t(.12+t()*.08,7,6),o(i([16751210,16764006,10934378,16743034,15911050,14191194])));ot.position.set(-.8+He*.4,.98+t()*.05,(t()-.5)*.5),Y.add(ot)}Le(Y,0,2.2,0,16773312),at(d,x.x+(D%2===0?1.8:-1.8),0,x.z+.4,.85)}),he(d,19,4.4,4,37,4.1,4,12,16765066),he(d,19,4.2,18,37,4.5,18,12,16765066),he(d,20,4.5,4,20,4.1,18,9,16770728);const M=Ce("EMBER MARKET","#ffb46a",2.8,.7);M.group.position.set(28,4.8,10-8.8),d.add(M.group),s.neonSigns.push(M),De(d,18,0,2,16766624),De(d,38,0,19,16766624)}function Ce(U,L,O,F){const M=ti(512,128),x=M.getContext("2d");x.clearRect(0,0,512,128),x.font='bold 64px "Trebuchet MS","Lato",sans-serif',x.textAlign="center",x.textBaseline="middle",x.shadowColor=L,x.shadowBlur=36,x.fillStyle=L,x.fillText(U,256,58),x.shadowBlur=10,x.fillStyle="#fff8ec",x.fillText(U,256,58);const D=ni(M,{mipmaps:!1}),Y=new dt({map:D,transparent:!0,toneMapped:!1,depthWrite:!1,side:Bt}),J=new me(new Ct(O,F),Y),re=new me(new Ct(O*1.2,F*1.6),new dt({color:new ve(L),transparent:!0,opacity:.1,blending:an,depthWrite:!1}));re.position.z=-.02;const ee=new ft;return ee.add(re),ee.add(J),{group:ee,mesh:J,mat:Y,color:new ve(L),baseOpacity:1,phase:t()*Wt}}function tt(){const x=u(14,.4,14,H("roof",2,2),28,5.2,-30,p);x.receiveShadow=!0,A(28-14/2,28+14/2,-30-14/2,-30+14/2,5.2-.2,5.2+.2,5.2+.2),pt(28,0,-20.6,4,5.2,2.6,10,0),pt(19.8,0,-30,2.4,5.2,4,10,Math.PI/2),ue(28,-30,14-1.2,14-1.2,"moss",2,2);const D=new me(new Ct(14-1.2,14-1.2),H("moss",2,2));D.rotation.x=-Math.PI/2,D.position.set(28,5.2+.22,-30),D.receiveShadow=!0,f.add(D);const Y=R,J=5.2+.2;for(const re of[-14/2+.4,0,14/2-.4])for(const ee of[-14/2+.4,14/2-.4])T(.04,.04,1,6,Y,28+re,J+.5,-30+ee,d);u(14-.4,.05,.05,Y,28,J+1,-30-14/2+.4,d).castShadow=!1,u(.05,.05,14-.4,Y,28-14/2+.4,J+1,-30,d).castShadow=!1,u(.05,.05,14-.4,Y,28+14/2-.4,J+1,-30,d).castShadow=!1,u(4,.05,.05,Y,28-4.2,J+1,-30+14/2-.4,d).castShadow=!1,u(4,.05,.05,Y,28+4.2,J+1,-30+14/2-.4,d).castShadow=!1,E(d,28-3.5,5.2+.2,-30-3.5,.9),E(d,32,5.2+.2,-30-2.5,.75),Mt(d,28+2.5,5.2+.2,-30+3.5,1.2),Mt(d,28-4.5,5.2+.2,-28,1),Ye(d,28-1.5,5.2+.2,-30+4.8,1.1),Ye(d,28+1.5,5.2+.2,-30+4.8,1.1),xt(d,28+4.8,5.2+.2,-30+4.2,1.2),xt(d,28-5.2,5.2+.2,-30-1.5,1),C(d,28,5.2+.2,-30+4.8,0);for(const re of[-2.2,2.2])for(const ee of[-1.6,1.6])T(.07,.07,2.8,6,Z,28+re,5.2+.2+1.4,-30+ee,d);u(4.8,.12,.16,Z,28,5.2+.2+2.8,-30-1.6,d).castShadow=!0,u(4.8,.12,.16,Z,28,5.2+.2+2.8,-30+1.6,d).castShadow=!0,u(.16,.12,3.6,Z,28-2.2,5.2+.2+2.8,-30,d).castShadow=!0,u(.16,.12,3.6,Z,28+2.2,5.2+.2+2.8,-30,d).castShadow=!0,he(d,28-2.2,5.2+2.95,-30-1.6,28+2.2,5.2+2.75,-30+1.6,8,16767130),s.anchors.roofCat=new B(28+1.2,5.2+.2,-30+4.2)}function pt(U,L,O,F,M,x,D,Y=0){const J=new ft;J.position.set(U,L,O),J.rotation.y=Y,d.add(J);const re=M/D,ee=x/D;for(let He=0;He<D;He++){const ot=re*He+re/2,Be=-ee*He-ee/2,Ke=u(F,re,ee+.02,o(5266018),0,ot,Be,J);Ke.receiveShadow=!0,Ke.castShadow=!0}u(.18,M*.6,x,o(3818572),-F/2-.09,M*.3,-x/2,J).castShadow=!0,u(.18,M*.6,x,o(3818572),F/2+.09,M*.3,-x/2,J).castShadow=!0,u(.08,1,x,R,-F/2-.12,M*.55+.5,-x/2,J).castShadow=!1,u(.08,1,x,R,F/2+.12,M*.55+.5,-x/2,J).castShadow=!1;for(let He=0;He<D;He++){const ot=re*He,Be=-ee*He-ee/2,Ke=Math.cos(Y),lt=Math.sin(Y),Qe=U+(0*Ke-Be*lt),ut=O+(0*lt+Be*Ke),v=F/2,k=(ee+.02)/2;Math.abs(lt)<.01?A(Qe-v,Qe+v,ut-k,ut+k,L+ot,L+ot+re,L+ot+re):A(Qe-k,Qe+k,ut-v,ut+v,L+ot,L+ot+re,L+ot+re)}return J}function mt(){u(10,.25,2.4,X,39.5,5.4,-30,p).receiveShadow=!0,A(34.5,44.5,-31.2,-28.8,5.4-.1,5.4+.15,5.4+.15);for(const F of[-1.1,1.1]){u(10,.05,.05,R,39.5,5.4+1,-30+F,d).castShadow=!1;for(let M=0;M<6;M++)T(.04,.04,1,6,R,35+M*1.8,5.4+.5,-30+F,d)}const L=new Hi({color:8947848,transparent:!0,opacity:.5});for(const F of[-1.2,1.2]){const M=[];for(let x=0;x<=20;x++){const D=x/20;M.push(new B(34.5+D*10,5.4+1-Math.sin(D*Math.PI)*.35,-30+F))}d.add(new cs(new zt().setFromPoints(M),L))}for(let F=0;F<4;F++)Le(d,36+F*2.4,5.4+1,-30,i([16765072,16756936,16769696]));u(4,.35,5,H("roof",1,1),46.5,5.4,-30,p).receiveShadow=!0,A(44.5,48.5,-32.5,-27.5,5.4-.1,5.4+.2,5.4+.2),pt(46.5,0,-25.8,2.6,5.4,4,10,0),Ye(d,47.8,5.4+.2,-31.2,1),Mt(d,45.2,5.4+.2,-31.2,.9),C(d,47.5,5.4+.2,-28.8,Math.PI*.5);const O=Ce("BREATHE","#ffb8cc",1.6,.5);O.group.position.set(48.3,5.4+2,-30),O.group.rotation.y=-Math.PI/2,d.add(O.group),s.neonSigns.push(O)}return s}function am(n,e,t){const i={phase:At.cycle.startPhase,paused:!1,rain:!1,rainMix:0,timeScale:1},s=new _t(220,24,16),r=new en({side:tn,depthWrite:!1,uniforms:{top:{value:new ve(At.palette.skyTop)},mid:{value:new ve(At.palette.skyMid)},horizon:{value:new ve(At.palette.skyHorizon)},glow:{value:new ve(16754794)},glowDir:{value:new B(.6,.25,-.7)},night:{value:0},stars:{value:0}},vertexShader:`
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
    `}),a=new me(s,r);e.add(a);const o=new Gh(9287656,3815978,.85);e.add(o);const l=new Vo(16761991,1.2);l.position.set(40,60,20),l.castShadow=!0,l.shadow.mapSize.set(2048,2048);const c=70;l.shadow.camera.left=-c,l.shadow.camera.right=c,l.shadow.camera.top=c,l.shadow.camera.bottom=-c,l.shadow.camera.near=1,l.shadow.camera.far=180,l.shadow.bias=-5e-4,l.shadow.normalBias=.02,e.add(l),e.add(l.target);const h=new Vo(7321800,.25);h.position.set(-50,30,-30),e.add(h),e.fog=new no(At.fog.color,.0125),new ve;function f(m){const u=(m%1+1)%1,T=Math.max(0,Math.sin((u-.25)*Math.PI*2)),A=p(.62,.78,u)*(1-p(.78,.92,u)),w=p(.12,.24,u)*(1-p(.24,.36,u)),N=d(1-T*1.4);return{p:u,day:T,dusk:A,dawn:w,nightFactor:N}}function p(m,u,T){const A=d((T-m)/(u-m||1));return A*A*(3-2*A)}function d(m){return Math.max(0,Math.min(1,m))}function g(m,u){i.paused||(i.phase+=m*i.timeScale/(At.cycle.fullCycleMinutes*60),i.phase=(i.phase%1+1)%1);const T=i.rain?1:0;i.rainMix+=(T-i.rainMix)*Math.min(1,m*.35);const{p:A,day:w,dusk:N,dawn:P,nightFactor:I}=f(i.phase),H=(A-.25)*Math.PI*2,b=110;l.position.set(Math.cos(H)*b,Math.sin(H)*b,35),u&&(l.target.position.copy(u),l.target.updateMatrixWorld(),a.position.copy(u),a.position.y=0);const y=d(N+P*.8),R=d(I),X=new ve(3106744),Z=new ve(2374246),G=new ve(463650),ne=new ve(8368856),ie=new ve(8018552),le=new ve(1057592),Q=new ve(15911066),ue=new ve(15764058),Ae=new ve(1320506),W=new ve(16753768),_e=new ve(4482696);r.uniforms.top.value.copy(X).lerp(Z,y).lerp(G,R),r.uniforms.mid.value.copy(ne).lerp(ie,y).lerp(le,R),r.uniforms.horizon.value.copy(Q).lerp(ue,y).lerp(Ae,R),r.uniforms.glow.value.copy(W).lerp(_e,R),r.uniforms.glowDir.value.copy(l.position).normalize(),r.uniforms.night.value=R,r.uniforms.stars.value=p(.55,.95,R);const Oe=1-i.rainMix*.22,Ne=i.rainMix*.25;r.uniforms.mid.value.lerp(new ve(5267568),Ne),r.uniforms.horizon.value.lerp(new ve(8026746),Ne*.4).multiplyScalar(Oe),l.intensity=(.15+w*1.35)*(1-i.rainMix*.45),l.color.copy(new ve(16773848)).lerp(new ve(16754794),y*.7).lerp(new ve(8952251),R*.5),o.intensity=(.28+w*.65)*(1-i.rainMix*.35),o.color.copy(new ve(12245247)).lerp(new ve(10465496),y).lerp(new ve(5205651),R),o.groundColor.copy(new ve(6974026)).lerp(new ve(2765632),R),h.intensity=(.12+R*.2+y*.15)*(1-i.rainMix*.3),h.color.copy(new ve(8374488)).lerp(new ve(5935032),R);const We=new ve(12111840).lerp(new ve(8022650),y).lerp(new ve(596520),R);return We.lerp(new ve(5925494),i.rainMix*.55),e.fog.color.copy(We),e.fog.density=.008+R*.006+(1-w)*.003+i.rainMix*.007,n.toneMappingExposure=.95+w*.35-R*.25-i.rainMix*.12,{day:w,nightness:R,duskness:y,rainMix:i.rainMix}}function S(m){const u=(m%1+1)%1,T=Math.floor(u*24),A=Math.floor((u*24-T)*60),w=(T+11)%12+1,N=T>=12?"pm":"am",P=`${w}:${String(A).padStart(2,"0")} ${N}`;let I="Night",H="☾";return u>=.2&&u<.3?(I="Dawn",H="☀"):u>=.3&&u<.45?(I="Morning",H="☀"):u>=.45&&u<.62?(I="Golden hour",H="☼"):u>=.62&&u<.78?(I="Dusk",H="◐"):u>=.78&&u<.86?(I="Blue hour",H="☾"):(I="Night",H="☾"),{label:`${I} · ${P}`,glyph:H,hour:T,p:u}}return{state:i,sky:a,hemi:o,sun:l,fill:h,update:g,labelForPhase:S}}function om(n){const e=new ft;e.name="player-cat",n.add(e);const t=new Zt({color:3090986}),i=new Zt({color:4866882}),s=new dt({color:9958056}),r=new Zt({color:14196896}),a=new Zt({color:13134410}),o=new dt({color:16766858}),l=new me(new _t(.28,12,10),t);l.scale.set(.85,.78,1.65),l.position.set(0,.34,0),l.castShadow=!0,l.receiveShadow=!0,e.add(l);const c=new me(new _t(.2,10,8),i);c.scale.set(.7,.55,1.3),c.position.set(0,.27,.05),e.add(c);const h=new me(new _t(.22,10,8),t);h.scale.set(.85,.85,1),h.position.set(0,.42,.28),h.castShadow=!0,e.add(h);const f=new ft;f.position.set(0,.68,.52),e.add(f);const p=new me(new _t(.24,12,10),t);p.scale.set(1,.92,.95),p.castShadow=!0,f.add(p);const d=new me(new _t(.13,10,8),i);d.scale.set(1,.75,1),d.position.set(0,-.06,.16),f.add(d);const g=new me(new _t(.035,6,6),r);g.position.set(0,-.02,.28),f.add(g);function S(W){const _e=new me(new _t(.038,8,8),s);_e.position.set(W*.095,.03,.2),_e.scale.z=.6,f.add(_e);const Oe=new me(new _t(.018,6,6),new dt({color:1454104}));return Oe.position.set(W*.1,.03,.225),Oe.scale.set(.55,1,.5),f.add(Oe),_e}const m=S(-1),u=S(1);function T(W){const _e=new me(new ji(.085,.18,4),t);_e.position.set(W*.13,.22,-.02),_e.rotation.z=W*-.18,_e.rotation.x=-.1,_e.castShadow=!0,f.add(_e);const Oe=new me(new ji(.045,.12,4),new Zt({color:9071208}));Oe.position.set(W*.13,.2,.01),Oe.rotation.z=W*-.18,Oe.rotation.x=-.1,f.add(Oe)}T(-1),T(1);const A=new dt({color:14209224});for(const W of[-1,1])for(let _e=0;_e<2;_e++){const Oe=new me(new wn(.18,.005,.005),A);Oe.position.set(W*.2,-.04-_e*.035,.2),Oe.rotation.y=W*.35,Oe.rotation.z=(_e===0?.12:-.12)*W,f.add(Oe)}const w=new me(new so(.14,.035,8,18),a);w.position.set(0,.56,.38),w.rotation.x=Math.PI/2,w.rotation.y=-.25,e.add(w);const N=new me(new qt(.035,.035,.01,8),o);N.position.set(0,.48,.5),N.rotation.x=Math.PI/2,e.add(N);const P=new ft;P.position.set(0,.42,-.38),e.add(P);for(let W=0;W<5;W++){const _e=new me(new _t(.055-W*.005,8,7),W>2?i:t);_e.position.y=W*.11,_e.castShadow=!0,P.add(_e)}const I=new me(new _t(.05,8,7),i);I.position.y=5*.11,P.add(I);function H(W,_e,Oe=!1){const Ne=new ft;Ne.position.set(W,.3,_e),e.add(Ne);const We=new me(new qt(.055,.045,.24,8),t);We.position.y=-.05,We.castShadow=!0,Ne.add(We);const j=new me(new _t(.055,8,6),i);return j.scale.set(1,.6,1.3),j.position.set(0,-.2,.02),j.castShadow=!0,Ne.add(j),{legGroup:Ne,upper:We,paw:j}}const b=H(-.14,.32,!0),y=H(.14,.32,!0),R=H(-.15,-.24,!1),X=H(.15,-.24,!1),Z=new me(new Wi(.42,16),new dt({color:0,transparent:!0,opacity:.22,depthWrite:!1}));Z.rotation.x=-Math.PI/2,Z.position.y=.01,e.add(Z);const G={pos:new B(0,0,0),vel:new B(0,0,0),yaw:0,speed:0,grounded:!0,jumpCooldown:0,walkPhase:0,idleTime:0,bob:0,meowTime:0,meowCooldown:0,landSquash:0};function ne(W,_e,Oe,Ne=0){G.pos.set(W,_e,Oe),G.vel.set(0,0,0),G.yaw=Ne,e.position.copy(G.pos),e.rotation.y=Ne}function ie(W,_e,Oe,Ne,We){const j=_e.moveAxis(),ae=Math.abs(j.x)>.01||Math.abs(j.y)>.01,ye=_e.running,Ue=ye?At.player.runSpeed:At.player.walkSpeed;if(ae){const be=new B(-Math.sin(Oe),0,-Math.cos(Oe)),et=new B(Math.cos(Oe),0,-Math.sin(Oe)),wt=new B;wt.addScaledVector(be,j.y),wt.addScaledVector(et,j.x),wt.lengthSq()>1e-4&&wt.normalize();const C=Math.atan2(wt.x,wt.z);G.yaw=lm(G.yaw,C,At.player.turnSpeed*W);const at=Ue;G.speed+=(at-G.speed)*Math.min(1,W*8),G.vel.x=Math.sin(G.yaw)*G.speed,G.vel.z=Math.cos(G.yaw)*G.speed,G.idleTime=0}else G.speed+=(0-G.speed)*Math.min(1,W*10),G.vel.x=Math.sin(G.yaw)*G.speed,G.vel.z=Math.cos(G.yaw)*G.speed,G.idleTime+=W;G.jumpCooldown>0&&(G.jumpCooldown-=W),_e.wasPressed("Space")&&G.grounded&&G.jumpCooldown<=0&&(G.vel.y=At.player.jumpVel,G.grounded=!1,G.jumpCooldown=.18,G.landSquash=.15),G.vel.y-=At.player.gravity*W,le(G,W,Ne,We),e.position.copy(G.pos),e.rotation.y=G.yaw,ue(W,ae,ye),G.meowTime>0&&(G.meowTime-=W),G.meowCooldown>0&&(G.meowCooldown-=W)}function le(W,_e,Oe,Ne){const We=At.player.radius,j=At.player.height;W.pos.x+=W.vel.x*_e,Q("x",W,Oe,We,j),W.pos.z+=W.vel.z*_e,Q("z",W,Oe,We,j),W.pos.y+=W.vel.y*_e;let ae=0;typeof Ne=="function"&&(ae=Ne(W.pos.x,W.pos.z)||0);let ye=ae;for(const be of Oe){if(W.pos.x<be.minX-We||W.pos.x>be.maxX+We||W.pos.z<be.minZ-We||W.pos.z>be.maxZ+We)continue;const et=be.topY??be.maxY;W.pos.y>=et-.35&&W.pos.y<=et+3&&et>ye&&(ye=et),W.pos.y+j>be.minY&&W.pos.y<be.minY&&W.vel.y>0&&et>ae+.5}W.pos.y<=ye?(!W.grounded&&W.vel.y<-2&&(W.landSquash=Math.min(.22,Math.abs(W.vel.y)*.015)),W.pos.y=ye,W.vel.y=0,W.grounded=!0):W.pos.y-ye<.08&&W.vel.y<=0?(W.pos.y=ye,W.vel.y=0,W.grounded=!0):W.grounded=!1;const Ue=75;W.pos.x=xs.clamp(W.pos.x,-Ue,Ue),W.pos.z=xs.clamp(W.pos.z,-Ue,Ue)}function Q(W,_e,Oe,Ne,We){for(const j of Oe){const ae=j.topY??j.maxY;if(_e.pos.y>=ae-.2||_e.pos.y+We<=j.minY+.05||_e.pos.y>=j.maxY)continue;const ye=W==="x"?j.minX:j.minZ,Ue=W==="x"?j.maxX:j.maxZ,be=W==="x"?"z":"x",et=be==="x"?j.minX:j.minZ,wt=be==="x"?j.maxX:j.maxZ,C=_e.pos[W],at=_e.pos[be];if(at<et-Ne||at>wt+Ne||C<ye-Ne||C>Ue+Ne)continue;const Je=ye-Ne-C,Ve=Ue+Ne-C;Math.abs(Je)<Math.abs(Ve)?_e.pos[W]+=Je:_e.pos[W]+=Ve,W==="x"?_e.vel.x=0:_e.vel.z=0}}function ue(W,_e,Oe){const Ne=performance.now()*.001,We=Math.min(1,G.speed/At.player.runSpeed),j=Oe?10:7;G.landSquash+=(0-G.landSquash)*Math.min(1,W*8);const ae=1+G.landSquash,ye=1-G.landSquash*.6;if(l.scale.set(.85*ae,.78*ye,1.65*ae),Z.scale.setScalar(1+G.landSquash*.5),_e&&G.grounded){G.walkPhase+=W*j*(.6+We*.8);const Ue=Math.sin(G.walkPhase)*(.45+We*.35),be=Math.sin(G.walkPhase+Math.PI)*(.45+We*.35);b.legGroup.rotation.x=Ue,X.legGroup.rotation.x=Ue,y.legGroup.rotation.x=be,R.legGroup.rotation.x=be,l.position.y=.34+Math.abs(Math.sin(G.walkPhase*2))*.025,f.position.y=.68+Math.abs(Math.sin(G.walkPhase*2))*.02,P.rotation.x=-.55+Math.sin(G.walkPhase)*.12,P.rotation.z=Math.sin(G.walkPhase*.5)*.2}else if(!G.grounded)b.legGroup.rotation.x=-.55,y.legGroup.rotation.x=-.55,R.legGroup.rotation.x=.45,X.legGroup.rotation.x=.45,P.rotation.x=-.2,P.rotation.z=Math.sin(Ne*5)*.15,l.position.y=.34,f.position.y=.68;else{const Ue=Math.sin(Ne*1.8)*.008;l.position.y=.34+Ue,f.position.y=.68+Math.sin(Ne*1.8)*.006,b.legGroup.rotation.x*=Math.max(0,1-W*8),y.legGroup.rotation.x*=Math.max(0,1-W*8),R.legGroup.rotation.x*=Math.max(0,1-W*8),X.legGroup.rotation.x*=Math.max(0,1-W*8),P.rotation.x=-.65+Math.sin(Ne*1.2)*.1,P.rotation.z=Math.sin(Ne*.8)*.35,f.rotation.y=Math.sin(Ne*.45)*.18+Math.sin(Ne*.17)*.12,f.rotation.x=Math.sin(Ne*.35)*.04;const be=Math.sin(Ne*2.2)>.985||Math.sin(Ne*3.7+1)>.992?.12:1;m.scale.y=be,u.scale.y=be}G.meowTime>0&&(f.rotation.x=-.15+Math.sin(G.meowTime*18)*.05,f.position.y+=.02)}function Ae(){return G.meowCooldown>0?!1:(G.meowTime=.5,G.meowCooldown=1.2,!0)}return{group:e,state:G,placeAt:ne,update:ie,triggerMeow:Ae}}function lm(n,e,t){let i=(e-n+Math.PI)%(Math.PI*2)-Math.PI;return i<-Math.PI&&(i+=Math.PI*2),n+i*Math.min(1,t)}class cm{constructor(e){this.canvas=e,this.keys=new Set,this.pointerLocked=!1,this.dragging=!1,this.lookDelta=new je,this.zoomDelta=0,this.pointerPos=new je,this.justPressed=new Set,this.touchMove={x:0,y:0,active:!1,id:null,startX:0,startY:0},this.touchLook={active:!1,id:null,lastX:0,lastY:0},this.touchJump=!1,this.touchRun=!1,this.touchMeow=!1,this.enabled=!1,window.addEventListener("keydown",t=>this.onKeyDown(t)),window.addEventListener("keyup",t=>this.onKeyUp(t)),window.addEventListener("blur",()=>{this.keys.clear(),this.dragging=!1}),e.addEventListener("pointerdown",t=>this.onPointerDown(t)),window.addEventListener("pointermove",t=>this.onPointerMove(t)),window.addEventListener("pointerup",t=>this.onPointerUp(t)),e.addEventListener("wheel",t=>{this.zoomDelta+=t.deltaY*.002,t.preventDefault()},{passive:!1}),document.addEventListener("pointerlockchange",()=>{this.pointerLocked=document.pointerLockElement===this.canvas,document.body.classList.toggle("pointer-locked",this.pointerLocked)}),window.addEventListener("contextmenu",t=>{t.target===this.canvas&&t.preventDefault()}),this._setupTouch()}onKeyDown(e){if(!this.enabled)return;const t=(e.target?.tagName||"").toLowerCase();if(t==="input"||t==="textarea"||e.target?.isContentEditable)return;const i=e.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(i)&&e.preventDefault(),this.keys.has(i)||this.justPressed.add(i),this.keys.add(i)}onKeyUp(e){this.keys.delete(e.code)}onPointerDown(e){this.enabled&&e.pointerType!=="touch"&&e.button===0&&(e.target.closest("button, a, .help-panel, .joy-zone, .touch-btn")||(this.dragging=!0,this.pointerPos.set(e.clientX,e.clientY),this.canvas.classList.add("dragging"),!this.pointerLocked&&window.matchMedia("(pointer: fine)").matches&&this.canvas.requestPointerLock?.()))}onPointerMove(e){if(e.pointerType==="touch")return;if(this.pointerLocked){this.lookDelta.x+=e.movementX||0,this.lookDelta.y+=e.movementY||0;return}if(!this.dragging)return;const t=e.clientX-this.pointerPos.x,i=e.clientY-this.pointerPos.y;this.pointerPos.set(e.clientX,e.clientY),this.lookDelta.x+=t,this.lookDelta.y+=i}onPointerUp(e){e.pointerType!=="touch"&&(this.dragging=!1,this.canvas.classList.remove("dragging"))}_setupTouch(){const e=document.getElementById("joy-zone"),t=document.getElementById("joy-knob"),i=document.getElementById("touch-jump"),s=document.getElementById("touch-run"),r=document.getElementById("touch-meow");if(!e)return;const a=(f,p)=>{t.style.transform=`translate(${f}px, ${p}px)`},o=44;e.addEventListener("pointerdown",f=>{f.preventDefault(),this.touchMove.active=!0,this.touchMove.id=f.pointerId;const p=e.getBoundingClientRect();this.touchMove.startX=p.left+p.width/2,this.touchMove.startY=p.top+p.height/2,e.setPointerCapture(f.pointerId),this._updateJoy(f.clientX,f.clientY,o,a)}),e.addEventListener("pointermove",f=>{!this.touchMove.active||f.pointerId!==this.touchMove.id||this._updateJoy(f.clientX,f.clientY,o,a)});const l=f=>{f.pointerId===this.touchMove.id&&(this.touchMove.active=!1,this.touchMove.id=null,this.touchMove.x=0,this.touchMove.y=0,a(0,0))};e.addEventListener("pointerup",l),e.addEventListener("pointercancel",l),this.canvas.addEventListener("pointerdown",f=>{!this.enabled||f.pointerType!=="touch"||f.target.closest(".joy-zone, .touch-btn, button, .help-panel")||(this.touchLook.active=!0,this.touchLook.id=f.pointerId,this.touchLook.lastX=f.clientX,this.touchLook.lastY=f.clientY)}),window.addEventListener("pointermove",f=>{!this.touchLook.active||f.pointerId!==this.touchLook.id||(this.lookDelta.x+=(f.clientX-this.touchLook.lastX)*.9,this.lookDelta.y+=(f.clientY-this.touchLook.lastY)*.9,this.touchLook.lastX=f.clientX,this.touchLook.lastY=f.clientY)},{passive:!0});const c=f=>{f.pointerId===this.touchLook.id&&(this.touchLook.active=!1,this.touchLook.id=null)};window.addEventListener("pointerup",c),window.addEventListener("pointercancel",c);const h=(f,p)=>{if(!f)return;const d=S=>{S.preventDefault(),this[p]=!0,f.classList.add("is-down"),f.setPointerCapture?.(S.pointerId)},g=S=>{S.preventDefault(),this[p]=!1,f.classList.remove("is-down"),p==="touchJump"&&this.justPressed.add("Space")};f.addEventListener("pointerdown",d),f.addEventListener("pointerup",g),f.addEventListener("pointercancel",g),f.addEventListener("pointerleave",S=>{S.pressure===0&&(this[p]=!1,f.classList.remove("is-down"))})};if(h(i,"touchJump"),h(s,"touchRun"),r){r.addEventListener("pointerdown",p=>{p.preventDefault(),this.touchMeow=!0,this.justPressed.add("KeyE"),r.classList.add("is-down")});const f=()=>{this.touchMeow=!1,r.classList.remove("is-down")};r.addEventListener("pointerup",f),r.addEventListener("pointercancel",f)}}_updateJoy(e,t,i,s){let r=e-this.touchMove.startX,a=t-this.touchMove.startY;const o=Math.hypot(r,a)||1,l=Math.min(o,i);r=r/o*l,a=a/o*l,s(r,a);const c=8;this.touchMove.x=Math.abs(r)<c?0:r/i,this.touchMove.y=Math.abs(a)<c?0:a/i}consumeLookDelta(){const e=this.lookDelta.clone();return this.lookDelta.set(0,0),e}consumeZoomDelta(){const e=this.zoomDelta;return this.zoomDelta=0,e}wasPressed(e){const t=this.justPressed.has(e);return t&&this.justPressed.delete(e),t}moveAxis(){let e=0,t=0;(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(e-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(e+=1),(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(t+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(t-=1),(this.touchMove.active||Math.abs(this.touchMove.x)>.01||Math.abs(this.touchMove.y)>.01)&&(e+=this.touchMove.x,t+=-this.touchMove.y);const i=Math.hypot(e,t);return i>1&&(e/=i,t/=i),{x:e,y:t}}get running(){return this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.touchRun}get jumpHeld(){return this.keys.has("Space")||this.touchJump}endFrame(){this.justPressed.clear()}}class hm{constructor(){this.ctx=null,this.master=null,this.enabled=!0,this.started=!1,this.rainGain=null,this.musicGain=null,this.cityGain=null,this._rainNodes=[],this._musicNodes=[],this._cityNodes=[],this._meowCooldown=0}async init(){if(this.started)return;const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=.72,this.master.connect(this.ctx.destination),this.cityGain=this.ctx.createGain(),this.cityGain.gain.value=.55,this.cityGain.connect(this.master),this.rainGain=this.ctx.createGain(),this.rainGain.gain.value=0,this.rainGain.connect(this.master),this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=.22,this.musicGain.connect(this.master),this._buildCityHum(),this._buildRain(),this._buildMusic(),this.started=!0,this.ctx.state==="suspended"&&await this.ctx.resume())}async ensureRunning(){if(this.ctx&&this.ctx.state==="suspended")try{await this.ctx.resume()}catch{}}toggle(){if(this.enabled=!this.enabled,this.master){const e=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.enabled?.72:1e-4,e,.08)}return this.enabled}setRain(e){if(!this.rainGain||!this.ctx)return;const t=Math.max(0,Math.min(1,e));this.rainGain.gain.setTargetAtTime(t*.55,this.ctx.currentTime,.6)}_buildCityHum(){const e=this.ctx,t=this._makeNoiseBuffer(4),i=e.createBufferSource();i.buffer=t,i.loop=!0;const s=e.createBiquadFilter();s.type="lowpass",s.frequency.value=220,s.Q.value=.4;const r=e.createBiquadFilter();r.type="highpass",r.frequency.value=35;const a=e.createGain();a.gain.value=.16,i.connect(r).connect(s).connect(a).connect(this.cityGain),i.start(),this._cityNodes.push(i);const o=e.createBufferSource();o.buffer=t,o.loop=!0;const l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=480,l.Q.value=.8;const c=e.createGain();c.gain.value=.035;const h=e.createOscillator();h.type="sine",h.frequency.value=.07;const f=e.createGain();f.gain.value=180,h.connect(f).connect(l.frequency),o.connect(l).connect(c).connect(this.cityGain),o.start(),h.start(),this._cityNodes.push(o,h);const p=e.createOscillator();p.type="sine",p.frequency.value=60;const d=e.createOscillator();d.type="sine",d.frequency.value=120;const g=e.createGain();g.gain.value=.012;const S=e.createGain();S.gain.value=.006,p.connect(g).connect(this.cityGain),d.connect(S).connect(this.cityGain),p.start(),d.start(),this._cityNodes.push(p,d)}_buildRain(){const e=this.ctx,t=this._makeNoiseBuffer(4),i=e.createBufferSource();i.buffer=t,i.loop=!0;const s=e.createBiquadFilter();s.type="highpass",s.frequency.value=900;const r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=7e3;const a=e.createGain();a.gain.value=.45,i.connect(s).connect(r).connect(a).connect(this.rainGain),i.start(),this._rainNodes.push(i);const o=e.createBufferSource();o.buffer=t,o.loop=!0;const l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=2400,l.Q.value=.5;const c=e.createGain();c.gain.value=.18,o.connect(l).connect(c).connect(this.rainGain),o.start(),this._rainNodes.push(o)}_buildMusic(){const e=this.ctx;[130.81,196,261.63,329.63].forEach((i,s)=>{const r=e.createOscillator();r.type=s%2===0?"sine":"triangle",r.frequency.value=i*(1+(s-1.5)*.002);const a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=900,a.Q.value=.2;const o=e.createGain();o.gain.value=.035/(s+1);const l=e.createOscillator();l.type="sine",l.frequency.value=.05+s*.013;const c=e.createGain();c.gain.value=.25;const h=e.createGain();h.gain.value=.8,l.connect(c).connect(h.gain),r.connect(a).connect(o).connect(h).connect(this.musicGain),r.start(),l.start(),this._musicNodes.push(r,l)}),this._scheduleBell()}_scheduleBell(){if(!this.ctx)return;const e=6e3+Math.random()*1e4;setTimeout(()=>{this.ctx&&this.enabled&&this._playBell(),this._scheduleBell()},e)}_playBell(){const e=this.ctx,t=e.currentTime,i=[523.25,659.25,783.99,1046.5,392],s=i[Math.floor(Math.random()*i.length)],r=e.createOscillator();r.type="sine",r.frequency.setValueAtTime(s,t);const a=e.createOscillator();a.type="sine",a.frequency.setValueAtTime(s*2.01,t);const o=e.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.04,t+.02),o.gain.exponentialRampToValueAtTime(1e-4,t+2.8);const l=e.createGain();l.gain.value=.25,r.connect(o),a.connect(l).connect(o),o.connect(this.musicGain),r.start(t),a.start(t),r.stop(t+3),a.stop(t+3)}playMeow(){if(!this.ctx||!this.enabled)return;const e=performance.now();if(e-this._meowCooldown<900)return;this._meowCooldown=e;const t=this.ctx,i=t.currentTime,s=t.createOscillator();s.type="triangle",s.frequency.setValueAtTime(520,i),s.frequency.exponentialRampToValueAtTime(780,i+.08),s.frequency.exponentialRampToValueAtTime(420,i+.32);const r=t.createGain();r.gain.setValueAtTime(1e-4,i),r.gain.exponentialRampToValueAtTime(.12,i+.03),r.gain.exponentialRampToValueAtTime(1e-4,i+.38);const a=t.createBiquadFilter();a.type="bandpass",a.frequency.value=1200,a.Q.value=1.2,s.connect(a).connect(r).connect(this.master),s.start(i),s.stop(i+.4)}playStep(e=!1){if(!this.ctx||!this.enabled)return;const t=this.ctx,i=t.currentTime,s=this._makeNoiseBuffer(.2),r=t.createBufferSource();r.buffer=s;const a=t.createBiquadFilter();a.type="bandpass",a.frequency.value=e?700:1200,a.Q.value=.8;const o=t.createGain();o.gain.setValueAtTime(e?.018:.032,i),o.gain.exponentialRampToValueAtTime(1e-4,i+.06),r.connect(a).connect(o).connect(this.master),r.start(i),r.stop(i+.07)}_makeNoiseBuffer(e){const t=this.ctx,i=Math.floor(t.sampleRate*e),s=t.createBuffer(1,i,t.sampleRate),r=s.getChannelData(0);for(let a=0;a<i;a++)r[a]=Math.random()*2-1;return s}}class um{constructor(){this.els={loading:document.getElementById("loading"),loadingFill:document.getElementById("loading-fill"),loadingSub:document.getElementById("loading-sub"),title:document.getElementById("title-screen"),startBtn:document.getElementById("start-btn"),hud:document.getElementById("hud"),zone:document.getElementById("hud-zone"),zoneBanner:document.getElementById("zone-banner"),zoneBannerTitle:document.getElementById("zone-banner-title"),zoneBannerSub:document.getElementById("zone-banner-sub"),toast:document.getElementById("toast"),timeChip:document.getElementById("time-text"),timeGlyph:document.getElementById("time-glyph"),weatherChip:document.getElementById("weather-chip"),weatherText:document.getElementById("weather-text"),weatherGlyph:document.getElementById("weather-glyph"),soundBtn:document.getElementById("sound-btn"),helpBtn:document.getElementById("help-btn"),helpPanel:document.getElementById("help-panel"),helpClose:document.getElementById("help-close"),photoBtn:document.getElementById("photo-btn"),whisperCount:document.getElementById("whisper-count"),whisperLatest:document.getElementById("whisper-latest")},this.toastTimer=null,this.zoneTimer=null,this.lastZone="",this.seenZones=new Set,this.totalZones=9,this._onStart=null,this._onToggleSound=null,this._onTogglePhoto=null,this._photo=!1,this.els.startBtn.addEventListener("click",e=>{e.preventDefault(),this._onStart?.()}),this.els.soundBtn.addEventListener("click",()=>this._onToggleSound?.()),this.els.helpBtn.addEventListener("click",()=>this.toggleHelp()),this.els.helpClose.addEventListener("click",()=>this.hideHelp()),this.els.photoBtn.addEventListener("click",()=>this._onTogglePhoto?.()),window.addEventListener("keydown",e=>{e.code==="Escape"&&this.hideHelp(),e.code==="Slash"&&e.shiftKey&&(e.preventDefault(),this.toggleHelp())})}onStart(e){this._onStart=e}onToggleSound(e){this._onToggleSound=e}onTogglePhoto(e){this._onTogglePhoto=e}setLoading(e,t){this.els.loadingFill.style.width=Math.round(e*100)+"%",t&&(this.els.loadingSub.textContent=t)}hideLoading(){this.els.loading.classList.add("is-done")}enterGame(){this.els.title.classList.add("is-leaving"),this.els.title.setAttribute("aria-hidden","true"),this.els.hud.classList.remove("is-hidden"),setTimeout(()=>{this.els.title.style.display="none"},900)}showHelp(){this.els.helpPanel.classList.remove("is-hidden")}hideHelp(){this.els.helpPanel.classList.add("is-hidden")}toggleHelp(){this.els.helpPanel.classList.contains("is-hidden")?this.showHelp():this.hideHelp()}isHelpOpen(){return!this.els.helpPanel.classList.contains("is-hidden")}setSound(e){this.els.soundBtn.classList.toggle("is-off",!e),this.els.soundBtn.textContent=e?"♪":"×",this.els.soundBtn.title=e?"Sound on (M)":"Sound off (M)"}setPhoto(e){this._photo=e,document.body.classList.toggle("photo-mode",e),this.els.photoBtn.title=e?"Exit photo mode (P)":"Photo mode (P)"}isPhoto(){return this._photo}toggleHud(){if(this._photo){this.setPhoto(!1),this._onTogglePhoto?.(!1);return}document.body.classList.toggle("hud-off")}setTime(e,t){this.els.timeChip.textContent=e,this.els.timeGlyph.textContent=t}setWeather(e){this.els.weatherChip.classList.toggle("is-rain",e),this.els.weatherText.textContent=e?"Soft rain":"Clear skies",this.els.weatherGlyph.textContent=e?"☂":"☁"}announceZone(e){!e||e.id===this.lastZone||(this.lastZone=e.id,this.els.zone.textContent=e.name,this.els.zoneBannerTitle.textContent=e.name,this.els.zoneBannerSub.textContent=e.subtitle||"",this.els.zoneBanner.classList.add("is-showing"),clearTimeout(this.zoneTimer),this.zoneTimer=setTimeout(()=>this.els.zoneBanner.classList.remove("is-showing"),4200),this.seenZones.has(e.id)||(this.seenZones.add(e.id),this.els.whisperCount.textContent=`${this.seenZones.size} / ${this.totalZones} quiet places found`,this.els.whisperLatest.textContent=e.name,this.toast(e.discovery||`You found ${e.name}.`),this.saveSeen()))}toast(e,t=2600){this.els.toast.textContent=e,this.els.toast.classList.add("is-showing"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>this.els.toast.classList.remove("is-showing"),t)}loadSeen(){try{const e=localStorage.getItem("neon-whispers-seen");e&&JSON.parse(e).forEach(t=>this.seenZones.add(t))}catch{}this.els.whisperCount.textContent=`${this.seenZones.size} / ${this.totalZones} quiet places found`}saveSeen(){try{localStorage.setItem("neon-whispers-seen",JSON.stringify([...this.seenZones]))}catch{}}}const Ql=document.getElementById("scene"),St=new um,Xt=new cm(Ql),En=new hm;St.loadSeen();St.setLoading(.05,"Warming the streetlights…");const sn=new P0({canvas:Ql,antialias:!1,powerPreference:"high-performance"});sn.setPixelRatio(Math.min(window.devicePixelRatio||1,2));sn.setSize(window.innerWidth,window.innerHeight,!1);sn.outputColorSpace=on;sn.toneMapping=yl;sn.toneMappingExposure=1.05;sn.shadowMap.enabled=!0;sn.shadowMap.type=xl;sn.setClearColor(726562,1);const As=new Rh,yi=new _n(58,window.innerWidth/window.innerHeight,.1,260);yi.position.set(-18,8,18);const nt={yaw:At.camera.defaultYaw,pitch:At.camera.defaultPitch,dist:At.camera.defaultDist,targetYaw:At.camera.defaultYaw,targetPitch:At.camera.defaultPitch,targetDist:At.camera.defaultDist,focus:new B(0,1.5,0),targetFocus:new B(0,1.5,0),shake:0},bi=new N0(sn),fm=new F0(As,yi);bi.addPass(fm);const ds=new Ji(new je(window.innerWidth,window.innerHeight),.42,.72,.78);bi.addPass(ds);const Ga=new oo({uniforms:{tDiffuse:{value:null},uTime:{value:0},uVignette:{value:.34},uWarmth:{value:.08},uSaturation:{value:1.08},uContrast:{value:1.04},uRain:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uVignette;
    uniform float uWarmth;
    uniform float uSaturation;
    uniform float uContrast;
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
  `});bi.addPass(Ga);const lo=new oo(B0);bi.addPass(lo);co();function co(){const n=sn.getPixelRatio(),e=sn.domElement;lo.material.uniforms.resolution.value.set(1/(e.width||1),1/(e.height||1)),bi.setPixelRatio(n)}St.setLoading(.18,"Building the city…");const $t=am(sn,As);St.setLoading(.42,"Planting gardens and hanging lanterns…");const Mi=rm(As);St.setLoading(.72,"Waking the cats…");const Nt=om(As),Xi=Mi.anchors.spawn.clone();Nt.placeAt(Xi.x,Xi.y,Xi.z,Math.PI*.85);nt.focus.set(Xi.x,1.2,Xi.z);nt.targetFocus.copy(nt.focus);try{const n=JSON.parse(localStorage.getItem("neon-whispers-pos")||"null");n&&typeof n.x=="number"&&Math.abs(n.x)<80&&Math.abs(n.z)<80&&(Nt.placeAt(n.x,n.y||0,n.z,n.yaw||0),nt.focus.set(n.x,1.2,n.z),nt.targetFocus.copy(nt.focus),nt.yaw=n.camYaw??nt.yaw,nt.targetYaw=nt.yaw)}catch{}St.setLoading(.92,"Tuning the evening light…");function dm(n){const e=Xt.consumeLookDelta(),t=Xt.consumeZoomDelta(),i=.0032;nt.targetYaw-=e.x*i,nt.targetPitch-=e.y*i,nt.targetPitch=xs.clamp(nt.targetPitch,At.camera.minPitch,At.camera.maxPitch),nt.targetDist+=t*1.8,nt.targetDist=xs.clamp(nt.targetDist,At.camera.minDist,At.camera.maxDist);const s=1-Math.exp(-n*8),r=1-Math.exp(-n*5);nt.yaw+=(nt.targetYaw-nt.yaw)*s,nt.pitch+=(nt.targetPitch-nt.pitch)*s,nt.dist+=(nt.targetDist-nt.dist)*r;const a=Nt.state.pos.clone();a.y+=1.05;const o=new B(Math.sin(Nt.state.yaw),0,Math.cos(Nt.state.yaw)).multiplyScalar(.45*Math.min(1,Nt.state.speed/5));a.add(o),nt.targetFocus.lerp(a,1-Math.exp(-n*4)),nt.focus.lerp(nt.targetFocus,1-Math.exp(-n*5));const l=Math.cos(nt.pitch)*nt.dist,c=Math.sin(nt.pitch)*nt.dist,h=new B(Math.sin(nt.yaw)*l,c,Math.cos(nt.yaw)*l),f=nt.focus.clone().add(h),p=pm(nt.focus,f);yi.position.lerp(p,1-Math.exp(-n*10)),yi.lookAt(nt.focus)}function pm(n,e){const t=e.clone().sub(n),i=t.length();if(i<.001)return e;t.multiplyScalar(1/i);let s=i;for(const r of Mi.colliders){if(r.maxY-r.minY<2.5)continue;const o=mm(n,t,r,i);o!==null&&o<s&&(s=o)}if(s<i){const r=Math.max(1.8,s-.5);return n.clone().addScaledVector(t,r)}return e}function mm(n,e,t,i){let s=0,r=i;const a=[t.minX,t.minY,t.minZ],o=[t.maxX,t.maxY,t.maxZ],l=[n.x,n.y,n.z],c=[e.x,e.y,e.z];for(let h=0;h<3;h++)if(Math.abs(c[h])<1e-6){if(l[h]<a[h]||l[h]>o[h])return null}else{let f=(a[h]-l[h])/c[h],p=(o[h]-l[h])/c[h];if(f>p){const d=f;f=p,p=d}if(s=Math.max(s,f),r=Math.min(r,p),s>r)return null}return s>=0?s:null}function ec(){const n=window.innerWidth,e=window.innerHeight;sn.setSize(n,e,!1),bi.setSize(n,e),yi.aspect=n/e,yi.updateProjectionMatrix(),co()}window.addEventListener("resize",ec);ec();let ps=!1,Va=performance.now(),Jr=0,ls=0,Sl=!1,zi=1;St.onStart(async()=>{if(!ps){ps=!0,Xt.enabled=!0,St.enterGame();try{await En.init()}catch{}En.setRain($t.state.rain?1:0),St.setWeather($t.state.rain),St.toast("The city is yours. Take your time.",3200)}});St.onToggleSound(async()=>{const n=En.toggle();St.setSound(n),n&&await En.ensureRunning()});St.onTogglePhoto(n=>{const e=typeof n=="boolean"?n:!St.isPhoto();St.setPhoto(e)});document.getElementById("help-close").addEventListener("click",()=>Xt.canvas.focus?.());function gm(){if(Xt.wasPressed("KeyM")){const n=En.toggle();St.setSound(n)}Xt.wasPressed("KeyH")&&St.toggleHud(),Xt.wasPressed("KeyP")&&St.setPhoto(!St.isPhoto()),Xt.wasPressed("Slash")&&!Xt.keys.has("ShiftLeft")&&Xt.keys.has("ShiftRight"),Xt.wasPressed("KeyR")&&($t.state.rain=!$t.state.rain,St.setWeather($t.state.rain),En.setRain($t.state.rain?1:0),St.toast($t.state.rain?"Rain begins to fall.":"The rain drifts away.",1800)),Xt.wasPressed("KeyT")&&($t.state.phase=($t.state.phase+.06)%1,St.toast("Time drifts forward…",1400)),Xt.wasPressed("KeyE")&&Nt.triggerMeow()&&(En.playMeow(),Mi.cats.some(e=>e.position.distanceTo(Nt.state.pos)<6)&&setTimeout(()=>{En.enabled&&En.playMeow()},450+Math.random()*350)),Xt.wasPressed("Escape")&&St.isPhoto()&&St.setPhoto(!1)}function tc(n){requestAnimationFrame(tc);const e=Math.min(.05,(n-Va)/1e3);Va=n,ps&&gm();const t=$t.update(e,Nt.state.pos);if(Mi.update(e,n*.001,{rain:$t.state.rain,playerPos:Nt.state.pos}),Nt.update(e,Xt,nt.yaw,Mi.colliders,()=>0),ps&&Nt.state.grounded&&Nt.state.speed>.6?(ls-=e*(Xt.running?7.5:4.8),ls<=0&&(En.playStep(Nt.state.speed<2.5),ls=1)):ls=Math.min(ls,.4),dm(e),ps){const i=$t.labelForPhase($t.state.phase);St.setTime(i.label,i.glyph);const s=Mi.getZoneAt(Nt.state.pos.x,Nt.state.pos.z);if(St.announceZone(s),!Sl&&Nt.state.pos.distanceTo(Xi)>6){Sl=!0;const a=document.getElementById("key-hints");a&&(a.style.opacity="0",setTimeout(()=>{a.style.display="none"},700))}if(Jr+=e,Jr>4){Jr=0;try{localStorage.setItem("neon-whispers-pos",JSON.stringify({x:+Nt.state.pos.x.toFixed(2),y:+Nt.state.pos.y.toFixed(2),z:+Nt.state.pos.z.toFixed(2),yaw:+Nt.state.yaw.toFixed(3),camYaw:+nt.yaw.toFixed(3)}))}catch{}}}else{const i=n*8e-5;nt.targetYaw=At.camera.defaultYaw+Math.sin(i)*.18,nt.targetPitch=.36+Math.sin(i*.7)*.03,nt.targetDist=10.5+Math.sin(i*.5)*.6,nt.targetFocus.set(-6+Math.sin(i*.6)*1.5,1.3,10+Math.cos(i*.4)*1)}Ga.uniforms.uTime.value=n*.001,Ga.uniforms.uRain.value=$t.state.rainMix,ds.strength=.36+(1-t.day)*.16+$t.state.rainMix*.05,ds.threshold=.72-(1-t.day)*.06,ds.radius=.72,bi.render(),Xt.endFrame()}requestAnimationFrame(n=>{Va=n,requestAnimationFrame(tc)});St.setLoading(1,"The city is ready.");setTimeout(()=>St.hideLoading(),450);window.addEventListener("keydown",n=>{n.code==="F2"&&(zi=zi?0:1,sn.setPixelRatio(Math.min(window.devicePixelRatio||1,zi?2:1)),ds.enabled=!!zi,lo.enabled=!!zi,co(),St.toast(zi?"High quality":"Performance mode",1200))});window.__game={scene:As,camera:yi,renderer:sn,world:Mi,player:Nt,atmosphere:$t,audio:En,cam:nt,ui:St,input:Xt};
