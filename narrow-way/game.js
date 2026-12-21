/* The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
 */
(()=>{var ou=(()=>{for(var i=new Uint8Array(128),t=0;t<64;t++)i[t<26?t+65:t<52?t+71:t<62?t-4:t*4-205]=t;return e=>{for(var n=e.length,s=new Uint8Array((n-(e[n-1]=="=")-(e[n-2]=="="))*3/4|0),r=0,o=0;r<n;){var a=i[e.charCodeAt(r++)],c=i[e.charCodeAt(r++)],l=i[e.charCodeAt(r++)],f=i[e.charCodeAt(r++)];s[o++]=a<<2|c>>4,s[o++]=c<<4|l>>2,s[o++]=l<<6|f}return s}})();var Qo={.3:{hint:"\u8E29\u7A33\u6CBC\u4E2D\u7684\u77F3\u9636\uFF0C\u4F38\u624B\u6C42\u52A9",points:[[-1,50],[1.77,54],[-.87,58],[1,61.75]]},1.3:{hint:"\u7ED5\u8FC7\u706B\u5899\uFF0C\u627E\u51FA\u706B\u7130\u4E0D\u706D\u7684\u539F\u56E0",points:[[4,71.6],[-.65,73],[-.65,77.38],[4,77.2]]},3.4:{hint:"\u4E24\u5934\u72EE\u5B50\u90FD\u62F4\u7740\u94FE\u5B50\uFF0C\u8D70\u8DEF\u4E2D\u592E",points:[[0,81.4],[0,85.4],[0,89.7]]},11.2:{hint:"\u9006\u6D41\u6E21\u6CB3\uFF0C\u63E1\u4F4F\u76FC\u671B\u7684\u624B",points:[[1.5,39],[-1.8,43],[.66,47.52]]},11.3:{hint:"\u4E0E\u76FC\u671B\u540C\u884C\uFF0C\u8E0F\u4E0A\u5BF9\u5CB8",points:[[-1.7,55],[1.5,59],[0,63]]}};function Ln(i){return(i.detour?cu:Qo)[i.c+"."+i.i]}function dn(i){let t=Ln(i),e=t?.points[i.footing||0];if(e)return{x:e[0],d:e[1]}}function Sl(i){let t=Ln(i)?.points[(i.footing||0)-1];return t&&Math.hypot(t[0]-i.x,t[1]-i.d)<1.51}function au(i,t,e,n){let s=dn(i);if(s){if(i.c===11&&i.d>37&&!Sl(i)){let r=i.x+t*(1.02+Math.sin(i.elapsed*2)*.57);r<22&&n(r,i.d)&&(i.x=r)}Math.hypot(s.x-i.x,s.d-i.d)>1.35||(i.footing=(i.footing||0)+1,i.sp=100,(i.c===0||i.c===11)&&(i.hp=Math.min(i.hp+6,Math.max(100,i.hp))),i.detour&&i.footing===2&&e("rumble"),e("step"),e("checkpoint"))}}var cu={.4:{hint:"\u897F\u5948\u5C71\u538B\u9876\uFF0C\u5FAA\u5FAE\u5149\u6298\u8FD4",points:[[-8,88],[-9,91],[-5,89]]},2.3:{hint:"\u5BBD\u8DEF\u901A\u5411\u60AC\u5D16\uFF0C\u6298\u8FD4\u6E05\u6CC9",points:[[3,88],[6,92],[1,90]]},"7.0":{hint:"\u94F6\u77FF\u8FB9\u7F18\u6B63\u5728\u5D29\u584C\uFF0C\u9000\u56DE\u6CB3\u5CB8",points:[[-8,22],[-5,25],[-2,21]]}};function lu(i){return!cu[i.c+"."+i.i]||i.detour?!1:(i.detour=!0,i.footing=0,!0)}var Ou=0,ah=1,Bu=2;var Ao=1,zu=2,si=3,Si=0,Je=1,Oe=2,Ci=0,fs=1,vs=2,ch=3,lh=4,ku=5,Wi=100,Vu=101,Hu=102,Gu=103,Wu=104,Xu=200,qu=201,Yu=202,Zu=203,Ea=204,Aa=205,Ju=206,$u=207,Ku=208,ju=209,Qu=210,tf=211,ef=212,nf=213,sf=214,ac=0,cc=1,lc=2,ds=3,hc=4,uc=5,fc=6,dc=7,Co=0,rf=1,of=2,Ri=0,af=1,cf=2,lf=3,hf=4,uf=5,ff=6,df=7;var hh=300,ys=301,Ms=302,pc=303,mc=304,Ro=306,Xi=1e3,Hi=1001,Ca=1002,pn=1003,pf=1004;var Io=1005;var Tn=1006,gc=1007;var ri=1008;var Zn=1009,uh=1010,fh=1011,xr=1012,xc=1013,$i=1014,oi=1015,_r=1016,_c=1017,vc=1018,vr=1020,dh=35902,ph=35899,mh=1021,gh=1022,Bn=1023,ir=1026,yr=1027,xh=1028,yc=1029,_h=1030,Mc=1031;var bc=1033,Po=33776,Do=33777,Lo=33778,Uo=33779,Sc=35840,Tc=35841,wc=35842,Ec=35843,Ac=36196,Cc=37492,Rc=37496,Ic=37808,Pc=37809,Dc=37810,Lc=37811,Uc=37812,Nc=37813,Fc=37814,Oc=37815,Bc=37816,zc=37817,kc=37818,Vc=37819,Hc=37820,Gc=37821,Wc=36492,Xc=36494,qc=36495,Yc=36283,Zc=36284,Jc=36285,$c=36286;var Yr=2300,Ra=2301,Ta=2302,th=2400,eh=2401,nh=2402;var mf=3200,gf=3201;var No=0,xf=1,Ii="",cn="srgb",ps="srgb-linear",Zr="linear",_e="srgb";var us=7680;var ih=519,_f=512,vf=513,yf=514,vh=515,Mf=516,bf=517,Sf=518,Tf=519,Ia=35044;var yh="300 es",Yn=2e3,Jr=2001;var Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Tl=Math.PI/180,Pa=180/Math.PI;function Gi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function tp(i,t){return(i%t+t)%t}function wl(i,t,e){return(1-e)*i+e*t}function ei(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var bt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],f=n[s+2],d=n[s+3],h=r[o+0],u=r[o+1],x=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=d;return}if(a===1){t[e+0]=h,t[e+1]=u,t[e+2]=x,t[e+3]=g;return}if(d!==g||c!==h||l!==u||f!==x){let m=1-a,p=c*h+l*u+f*x+d*g,M=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){let w=Math.sqrt(T),E=Math.atan2(w,p*M);m=Math.sin(m*E)/w,a=Math.sin(a*E)/w}let _=a*M;if(c=c*m+h*_,l=l*m+u*_,f=f*m+x*_,d=d*m+g*_,m===1-a){let w=1/Math.sqrt(c*c+l*l+f*f+d*d);c*=w,l*=w,f*=w,d*=w}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],f=n[s+3],d=r[o],h=r[o+1],u=r[o+2],x=r[o+3];return t[e]=a*x+f*d+c*u-l*h,t[e+1]=c*x+f*h+l*d-a*u,t[e+2]=l*x+f*u+a*h-c*d,t[e+3]=f*x-a*d-c*h-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(s/2),d=a(r/2),h=c(n/2),u=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=h*f*d+l*u*x,this._y=l*u*d-h*f*x,this._z=l*f*x+h*u*d,this._w=l*f*d-h*u*x;break;case"YXZ":this._x=h*f*d+l*u*x,this._y=l*u*d-h*f*x,this._z=l*f*x-h*u*d,this._w=l*f*d+h*u*x;break;case"ZXY":this._x=h*f*d-l*u*x,this._y=l*u*d+h*f*x,this._z=l*f*x+h*u*d,this._w=l*f*d-h*u*x;break;case"ZYX":this._x=h*f*d-l*u*x,this._y=l*u*d+h*f*x,this._z=l*f*x-h*u*d,this._w=l*f*d+h*u*x;break;case"YZX":this._x=h*f*d+l*u*x,this._y=l*u*d+h*f*x,this._z=l*f*x-h*u*d,this._w=l*f*d-h*u*x;break;case"XZY":this._x=h*f*d-l*u*x,this._y=l*u*d-h*f*x,this._z=l*f*x+h*u*d,this._w=l*f*d+h*u*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],d=e[10],h=n+a+d;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(f-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(f-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+f)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=n*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-n*l,this._z=r*f+o*l+n*c-s*a,this._w=o*f-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,a),d=Math.sin((1-e)*f)/l,h=Math.sin(e*f)/l;return this._w=o*d+this._w*h,this._x=n*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),f=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*f,this.y=n+c*f+a*l-r*d,this.z=s+c*d+r*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return El.copy(this).projectOnVector(t),this.sub(El)}reflect(t){return this.sub(El.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},El=new R,hu=new wi,Jt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],d=n[7],h=n[2],u=n[5],x=n[8],g=s[0],m=s[3],p=s[6],M=s[1],T=s[4],_=s[7],w=s[2],E=s[5],I=s[8];return r[0]=o*g+a*M+c*w,r[3]=o*m+a*T+c*E,r[6]=o*p+a*_+c*I,r[1]=l*g+f*M+d*w,r[4]=l*m+f*T+d*E,r[7]=l*p+f*_+d*I,r[2]=h*g+u*M+x*w,r[5]=h*m+u*T+x*E,r[8]=h*p+u*_+x*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-n*r*f+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],d=f*o-a*l,h=a*c-f*r,u=l*r-o*c,x=e*d+n*h+s*u;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=d*g,t[1]=(s*l-f*n)*g,t[2]=(a*n-s*o)*g,t[3]=h*g,t[4]=(f*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=u*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Al.makeScale(t,e)),this}rotate(t){return this.premultiply(Al.makeRotation(-t)),this}translate(t,e){return this.premultiply(Al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Al=new Jt;function Mh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wf(){let i=sr("canvas");return i.style.display="block",i}var uu={};function rr(i){i in uu||(uu[i]=!0,console.warn(i))}function Ef(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var fu=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),du=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ep(){let i={enabled:!0,workingColorSpace:ps,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?Zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ps]:{primaries:t,whitePoint:n,transfer:Zr,toXYZ:fu,fromXYZ:du,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:fu,fromXYZ:du,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}var ce=ep();function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zs,Da=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{zs===void 0&&(zs=sr("canvas")),zs.width=t.width,zs.height=t.height;let s=zs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bi(e[n]/255)*255):e[n]=bi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},np=0,or=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Gi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Cl(s[o].image)):r.push(Cl(s[o]))}else r=Cl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Cl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Da.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ip=0,Rl=new R,en=class i extends Ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hi,s=Hi,r=Tn,o=ri,a=Bn,c=Zn,l=i.DEFAULT_ANISOTROPY,f=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Gi(),this.name="",this.source=new or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xi:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case Ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xi:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case Ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=hh;en.DEFAULT_ANISOTROPY=1;var xe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],f=c[4],d=c[8],h=c[1],u=c[5],x=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(f-h)<.01&&Math.abs(d-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,_=(u+1)/2,w=(p+1)/2,E=(f+h)/4,I=(d+g)/4,D=(x+m)/4;return T>_&&T>w?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=E/n,r=I/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=D/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=I/r,s=D/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-x)*(m-x)+(d-g)*(d-g)+(h-f)*(h-f));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(d-g)/M,this.z=(h-f)/M,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},La=class extends Ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new en(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new or(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends La{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},$r=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ua=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qi=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ta.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(t.matrixWorld),this.union(ta)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fr),ea.subVectors(this.max,Fr),ks.subVectors(t.a,Fr),Vs.subVectors(t.b,Fr),Hs.subVectors(t.c,Fr),Fi.subVectors(Vs,ks),Oi.subVectors(Hs,Vs),as.subVectors(ks,Hs);let e=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-as.z,as.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,as.z,0,-as.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-as.y,as.x,0];return!Il(e,ks,Vs,Hs,ea)||(e=[1,0,0,0,1,0,0,0,1],!Il(e,ks,Vs,Hs,ea))?!1:(na.crossVectors(Fi,Oi),e=[na.x,na.y,na.z],Il(e,ks,Vs,Hs,ea))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mi=[new R,new R,new R,new R,new R,new R,new R,new R],Wn=new R,ta=new qi,ks=new R,Vs=new R,Hs=new R,Fi=new R,Oi=new R,as=new R,Fr=new R,ea=new R,na=new R,cs=new R;function Il(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){cs.fromArray(i,r);let a=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),c=t.dot(cs),l=e.dot(cs),f=n.dot(cs);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var sp=new qi,Or=new R,Pl=new R,ms=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):sp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);let e=Or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(Pl)),this.expandByPoint(Or.copy(t.center).sub(Pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gi=new R,Dl=new R,ia=new R,Bi=new R,Ll=new R,sa=new R,Ul=new R,Kr=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Dl.copy(t).add(e).multiplyScalar(.5),ia.copy(e).sub(t).normalize(),Bi.copy(this.origin).sub(Dl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ia),a=Bi.dot(this.direction),c=-Bi.dot(ia),l=Bi.lengthSq(),f=Math.abs(1-o*o),d,h,u,x;if(f>0)if(d=o*c-a,h=o*a-c,x=r*f,d>=0)if(h>=-x)if(h<=x){let g=1/f;d*=g,h*=g,u=d*(d+o*h+2*a)+h*(o*d+h+2*c)+l}else h=r,d=Math.max(0,-(o*h+a)),u=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(o*h+a)),u=-d*d+h*(h+2*c)+l;else h<=-x?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+h*(h+2*c)+l):h<=x?(d=0,h=Math.min(Math.max(-r,-c),r),u=h*(h+2*c)+l):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+h*(h+2*c)+l);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),u=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Dl).addScaledVector(ia,h),u}intersectSphere(t,e){gi.subVectors(t.center,this.origin);let n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),f>=0?(r=(t.min.y-h.y)*f,o=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,o=(t.min.y-h.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-h.z)*d,c=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,c=(t.min.z-h.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,n,s,r){Ll.subVectors(e,t),sa.subVectors(n,t),Ul.crossVectors(Ll,sa);let o=this.direction.dot(Ul),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bi.subVectors(this.origin,t);let c=a*this.direction.dot(sa.crossVectors(Bi,sa));if(c<0)return null;let l=a*this.direction.dot(Ll.cross(Bi));if(l<0||c+l>o)return null;let f=-a*Bi.dot(Ul);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},we=class i{constructor(t,e,n,s,r,o,a,c,l,f,d,h,u,x,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,f,d,h,u,x,g,m)}set(t,e,n,s,r,o,a,c,l,f,d,h,u,x,g,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=f,p[10]=d,p[14]=h,p[3]=u,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Gs.setFromMatrixColumn(t,0).length(),r=1/Gs.setFromMatrixColumn(t,1).length(),o=1/Gs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=o*f,u=o*d,x=a*f,g=a*d;e[0]=c*f,e[4]=-c*d,e[8]=l,e[1]=u+x*l,e[5]=h-g*l,e[9]=-a*c,e[2]=g-h*l,e[6]=x+u*l,e[10]=o*c}else if(t.order==="YXZ"){let h=c*f,u=c*d,x=l*f,g=l*d;e[0]=h+g*a,e[4]=x*a-u,e[8]=o*l,e[1]=o*d,e[5]=o*f,e[9]=-a,e[2]=u*a-x,e[6]=g+h*a,e[10]=o*c}else if(t.order==="ZXY"){let h=c*f,u=c*d,x=l*f,g=l*d;e[0]=h-g*a,e[4]=-o*d,e[8]=x+u*a,e[1]=u+x*a,e[5]=o*f,e[9]=g-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let h=o*f,u=o*d,x=a*f,g=a*d;e[0]=c*f,e[4]=x*l-u,e[8]=h*l+g,e[1]=c*d,e[5]=g*l+h,e[9]=u*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let h=o*c,u=o*l,x=a*c,g=a*l;e[0]=c*f,e[4]=g-h*d,e[8]=x*d+u,e[1]=d,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=u*d+x,e[10]=h-g*d}else if(t.order==="XZY"){let h=o*c,u=o*l,x=a*c,g=a*l;e[0]=c*f,e[4]=-d,e[8]=l*f,e[1]=h*d+g,e[5]=o*f,e[9]=u*d-x,e[2]=x*d-u,e[6]=a*f,e[10]=g*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rp,t,op)}lookAt(t,e,n){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),zi.crossVectors(n,bn),zi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),zi.crossVectors(n,bn)),zi.normalize(),ra.crossVectors(bn,zi),s[0]=zi.x,s[4]=ra.x,s[8]=bn.x,s[1]=zi.y,s[5]=ra.y,s[9]=bn.y,s[2]=zi.z,s[6]=ra.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],d=n[5],h=n[9],u=n[13],x=n[2],g=n[6],m=n[10],p=n[14],M=n[3],T=n[7],_=n[11],w=n[15],E=s[0],I=s[4],D=s[8],b=s[12],y=s[1],L=s[5],F=s[9],G=s[13],q=s[2],H=s[6],Z=s[10],st=s[14],Y=s[3],dt=s[7],pt=s[11],nt=s[15];return r[0]=o*E+a*y+c*q+l*Y,r[4]=o*I+a*L+c*H+l*dt,r[8]=o*D+a*F+c*Z+l*pt,r[12]=o*b+a*G+c*st+l*nt,r[1]=f*E+d*y+h*q+u*Y,r[5]=f*I+d*L+h*H+u*dt,r[9]=f*D+d*F+h*Z+u*pt,r[13]=f*b+d*G+h*st+u*nt,r[2]=x*E+g*y+m*q+p*Y,r[6]=x*I+g*L+m*H+p*dt,r[10]=x*D+g*F+m*Z+p*pt,r[14]=x*b+g*G+m*st+p*nt,r[3]=M*E+T*y+_*q+w*Y,r[7]=M*I+T*L+_*H+w*dt,r[11]=M*D+T*F+_*Z+w*pt,r[15]=M*b+T*G+_*st+w*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],d=t[6],h=t[10],u=t[14],x=t[3],g=t[7],m=t[11],p=t[15];return x*(+r*c*d-s*l*d-r*a*h+n*l*h+s*a*u-n*c*u)+g*(+e*c*u-e*l*h+r*o*h-s*o*u+s*l*f-r*c*f)+m*(+e*l*d-e*a*u-r*o*d+n*o*u+r*a*f-n*l*f)+p*(-s*a*f-e*c*d+e*a*h+s*o*d-n*o*h+n*c*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],d=t[9],h=t[10],u=t[11],x=t[12],g=t[13],m=t[14],p=t[15],M=d*m*l-g*h*l+g*c*u-a*m*u-d*c*p+a*h*p,T=x*h*l-f*m*l-x*c*u+o*m*u+f*c*p-o*h*p,_=f*g*l-x*d*l+x*a*u-o*g*u-f*a*p+o*d*p,w=x*d*c-f*g*c-x*a*h+o*g*h+f*a*m-o*d*m,E=e*M+n*T+s*_+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/E;return t[0]=M*I,t[1]=(g*h*r-d*m*r-g*s*u+n*m*u+d*s*p-n*h*p)*I,t[2]=(a*m*r-g*c*r+g*s*l-n*m*l-a*s*p+n*c*p)*I,t[3]=(d*c*r-a*h*r-d*s*l+n*h*l+a*s*u-n*c*u)*I,t[4]=T*I,t[5]=(f*m*r-x*h*r+x*s*u-e*m*u-f*s*p+e*h*p)*I,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*p-e*c*p)*I,t[7]=(o*h*r-f*c*r+f*s*l-e*h*l-o*s*u+e*c*u)*I,t[8]=_*I,t[9]=(x*d*r-f*g*r-x*n*u+e*g*u+f*n*p-e*d*p)*I,t[10]=(o*g*r-x*a*r+x*n*l-e*g*l-o*n*p+e*a*p)*I,t[11]=(f*a*r-o*d*r-f*n*l+e*d*l+o*n*u-e*a*u)*I,t[12]=w*I,t[13]=(f*g*s-x*d*s+x*n*h-e*g*h-f*n*m+e*d*m)*I,t[14]=(x*a*s-o*g*s-x*n*c+e*g*c+o*n*m-e*a*m)*I,t[15]=(o*d*s-f*a*s+f*n*c-e*d*c-o*n*h+e*a*h)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,f=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+n,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,f=o+o,d=a+a,h=r*l,u=r*f,x=r*d,g=o*f,m=o*d,p=a*d,M=c*l,T=c*f,_=c*d,w=n.x,E=n.y,I=n.z;return s[0]=(1-(g+p))*w,s[1]=(u+_)*w,s[2]=(x-T)*w,s[3]=0,s[4]=(u-_)*E,s[5]=(1-(h+p))*E,s[6]=(m+M)*E,s[7]=0,s[8]=(x+T)*I,s[9]=(m-M)*I,s[10]=(1-(h+g))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Gs.set(s[0],s[1],s[2]).length(),o=Gs.set(s[4],s[5],s[6]).length(),a=Gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Xn.copy(this);let l=1/r,f=1/o,d=1/a;return Xn.elements[0]*=l,Xn.elements[1]*=l,Xn.elements[2]*=l,Xn.elements[4]*=f,Xn.elements[5]*=f,Xn.elements[6]*=f,Xn.elements[8]*=d,Xn.elements[9]*=d,Xn.elements[10]*=d,e.setFromRotationMatrix(Xn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Yn,c=!1){let l=this.elements,f=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s),x,g;if(c)x=r/(o-r),g=o*r/(o-r);else if(a===Yn)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Jr)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Yn,c=!1){let l=this.elements,f=2/(e-t),d=2/(n-s),h=-(e+t)/(e-t),u=-(n+s)/(n-s),x,g;if(c)x=1/(o-r),g=o/(o-r);else if(a===Yn)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===Jr)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Gs=new R,Xn=new we,rp=new R(0,0,0),op=new R(1,1,1),zi=new R,ra=new R,bn=new R,pu=new we,mu=new wi,wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],d=s[2],h=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mu.setFromEuler(this),this.setFromQuaternion(mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ap=0,gu=new R,Ws=new wi,xi=new we,oa=new R,Br=new R,cp=new R,lp=new wi,xu=new R(1,0,0),_u=new R(0,1,0),vu=new R(0,0,1),yu={type:"added"},hp={type:"removed"},Xs={type:"childadded",child:null},Nl={type:"childremoved",child:null},Xe=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new R,e=new wn,n=new wi,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new Jt}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.premultiply(Ws),this}rotateX(t){return this.rotateOnAxis(xu,t)}rotateY(t){return this.rotateOnAxis(_u,t)}rotateZ(t){return this.rotateOnAxis(vu,t)}translateOnAxis(t,e){return gu.copy(t).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xu,t)}translateY(t){return this.translateOnAxis(_u,t)}translateZ(t){return this.translateOnAxis(vu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?oa.copy(t):oa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Br,oa,this.up):xi.lookAt(oa,Br,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(xi),this.quaternion.premultiply(Ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yu),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hp),Nl.child=t,this.dispatchEvent(Nl),Nl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yu),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,cp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,lp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),d=o(t.shapes),h=o(t.skeletons),u=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Xe.DEFAULT_UP=new R(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qn=new R,_i=new R,Fl=new R,vi=new R,qs=new R,Ys=new R,Mu=new R,Ol=new R,Bl=new R,zl=new R,kl=new xe,Vl=new xe,Hl=new xe,yi=class i{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qn.subVectors(t,e),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qn.subVectors(s,e),_i.subVectors(n,e),Fl.subVectors(t,e);let o=qn.dot(qn),a=qn.dot(_i),c=qn.dot(Fl),l=_i.dot(_i),f=_i.dot(Fl),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,u=(l*c-a*f)*h,x=(o*f-a*c)*h;return r.set(1-u-x,x,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,vi.x),c.addScaledVector(o,vi.y),c.addScaledVector(a,vi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return kl.setScalar(0),Vl.setScalar(0),Hl.setScalar(0),kl.fromBufferAttribute(t,e),Vl.fromBufferAttribute(t,n),Hl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(kl,r.x),o.addScaledVector(Vl,r.y),o.addScaledVector(Hl,r.z),o}static isFrontFacing(t,e,n,s){return qn.subVectors(n,e),_i.subVectors(t,e),qn.cross(_i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),qn.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;qs.subVectors(s,n),Ys.subVectors(r,n),Ol.subVectors(t,n);let c=qs.dot(Ol),l=Ys.dot(Ol);if(c<=0&&l<=0)return e.copy(n);Bl.subVectors(t,s);let f=qs.dot(Bl),d=Ys.dot(Bl);if(f>=0&&d<=f)return e.copy(s);let h=c*d-f*l;if(h<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(qs,o);zl.subVectors(t,r);let u=qs.dot(zl),x=Ys.dot(zl);if(x>=0&&u<=x)return e.copy(r);let g=u*l-c*x;if(g<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(Ys,a);let m=f*x-u*d;if(m<=0&&d-f>=0&&u-x>=0)return Mu.subVectors(r,s),a=(d-f)/(d-f+(u-x)),e.copy(s).addScaledVector(Mu,a);let p=1/(m+g+h);return o=g*p,a=h*p,e.copy(n).addScaledVector(qs,o).addScaledVector(Ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},aa={h:0,s:0,l:0};function Gl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=tp(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Gl(o,r,t+1/3),this.g=Gl(o,r,t),this.b=Gl(o,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){let n=Af[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=nr(t.r),this.g=nr(t.g),this.b=nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return ce.workingToColorSpace(tn.copy(this),t),Math.round(ee(tn.r*255,0,255))*65536+Math.round(ee(tn.g*255,0,255))*256+Math.round(ee(tn.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(tn.copy(this),e);let n=tn.r,s=tn.g,r=tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=f<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=cn){ce.workingToColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,s=tn.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ki),this.setHSL(ki.h+t,ki.s+e,ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ki),t.getHSL(aa);let n=wl(ki.h,aa.h,e),s=wl(ki.s,aa.s,e),r=wl(ki.l,aa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Xt;Xt.NAMES=Af;var up=0,Nn=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=fs,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ea,this.blendDst=Aa,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fs&&(n.blending=this.blending),this.side!==Si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ea&&(n.blendSrc=this.blendSrc),this.blendDst!==Aa&&(n.blendDst=this.blendDst),this.blendEquation!==Wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ih&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(n.stencilFail=this.stencilFail),this.stencilZFail!==us&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ii=class extends Nn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ke=new R,ca=new bt,fp=0,We=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ia,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ca.fromBufferAttribute(this,e),ca.applyMatrix3(t),this.setXY(e,ca.x,ca.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ei(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ei(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ei(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ei(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ei(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ia&&(t.usage=this.usage),t}};var Qr=class extends We{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var to=class extends We{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qt=class extends We{constructor(t,e,n){super(new Float32Array(t),e,n)}},dp=0,Un=new we,Wl=new Xe,Zs=new R,Sn=new qi,zr=new qi,Ge=new R,Ee=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mh(t)?to:Qr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,n){return Un.makeTranslation(t,e,n),this.applyMatrix4(Un),this}scale(t,e,n){return Un.makeScale(t,e,n),this.applyMatrix4(Un),this}lookAt(t){return Wl.lookAt(t),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];zr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(Sn.min,zr.min),Sn.expandByPoint(Ge),Ge.addVectors(Sn.max,zr.max),Sn.expandByPoint(Ge)):(Sn.expandByPoint(zr.min),Sn.expandByPoint(zr.max))}Sn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Ge.fromBufferAttribute(a,l),c&&(Zs.fromBufferAttribute(t,l),Ge.add(Zs)),s=Math.max(s,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new We(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new R,c[D]=new R;let l=new R,f=new R,d=new R,h=new bt,u=new bt,x=new bt,g=new R,m=new R;function p(D,b,y){l.fromBufferAttribute(n,D),f.fromBufferAttribute(n,b),d.fromBufferAttribute(n,y),h.fromBufferAttribute(r,D),u.fromBufferAttribute(r,b),x.fromBufferAttribute(r,y),f.sub(l),d.sub(l),u.sub(h),x.sub(h);let L=1/(u.x*x.y-x.x*u.y);isFinite(L)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(d,-u.y).multiplyScalar(L),m.copy(d).multiplyScalar(u.x).addScaledVector(f,-x.x).multiplyScalar(L),a[D].add(g),a[b].add(g),a[y].add(g),c[D].add(m),c[b].add(m),c[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let D=0,b=M.length;D<b;++D){let y=M[D],L=y.start,F=y.count;for(let G=L,q=L+F;G<q;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let T=new R,_=new R,w=new R,E=new R;function I(D){w.fromBufferAttribute(s,D),E.copy(w);let b=a[D];T.copy(b),T.sub(w.multiplyScalar(w.dot(b))).normalize(),_.crossVectors(E,b);let L=_.dot(c[D])<0?-1:1;o.setXYZW(D,T.x,T.y,T.z,L)}for(let D=0,b=M.length;D<b;++D){let y=M[D],L=y.start,F=y.count;for(let G=L,q=L+F;G<q;G+=3)I(t.getX(G+0)),I(t.getX(G+1)),I(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);let s=new R,r=new R,o=new R,a=new R,c=new R,l=new R,f=new R,d=new R;if(t)for(let h=0,u=t.count;h<u;h+=3){let x=t.getX(h+0),g=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(f),c.add(f),l.add(f),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,u=e.count;h<u;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,c){let l=a.array,f=a.itemSize,d=a.normalized,h=new l.constructor(c.length*f),u=0,x=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?u=c[g]*a.data.stride+a.offset:u=c[g]*f;for(let p=0;p<f;p++)h[x++]=l[u++]}return new We(h,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let f=0,d=l.length;f<d;f++){let h=l[f],u=t(h,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let d=0,h=l.length;d<h;d++){let u=l[d];f.push(u.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],d=r[l];for(let h=0,u=d.length;h<u;h++)f.push(d[h].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,f=o.length;l<f;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bu=new we,ls=new Kr,la=new ms,Su=new R,ha=new R,ua=new R,fa=new R,Xl=new R,da=new R,Tu=new R,pa=new R,ue=class extends Xe{constructor(t=new Ee,e=new ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){da.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=a[c],d=r[c];f!==0&&(Xl.fromBufferAttribute(d,t),o?da.addScaledVector(Xl,f):da.addScaledVector(Xl.sub(e),f))}e.add(da)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),ls.copy(t.ray).recast(t.near),!(la.containsPoint(ls.origin)===!1&&(ls.intersectSphere(la,Su)===null||ls.origin.distanceToSquared(Su)>(t.far-t.near)**2))&&(bu.copy(r).invert(),ls.copy(t.ray).applyMatrix4(bu),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,h=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=h.length;x<g;x++){let m=h[x],p=o[m.materialIndex],M=Math.max(m.start,u.start),T=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let _=M,w=T;_<w;_+=3){let E=a.getX(_),I=a.getX(_+1),D=a.getX(_+2);s=ma(this,p,t,n,l,f,d,E,I,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let m=x,p=g;m<p;m+=3){let M=a.getX(m),T=a.getX(m+1),_=a.getX(m+2);s=ma(this,o,t,n,l,f,d,M,T,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,g=h.length;x<g;x++){let m=h[x],p=o[m.materialIndex],M=Math.max(m.start,u.start),T=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let _=M,w=T;_<w;_+=3){let E=_,I=_+1,D=_+2;s=ma(this,p,t,n,l,f,d,E,I,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,u.start),g=Math.min(c.count,u.start+u.count);for(let m=x,p=g;m<p;m+=3){let M=m,T=m+1,_=m+2;s=ma(this,o,t,n,l,f,d,M,T,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function pp(i,t,e,n,s,r,o,a){let c;if(t.side===Je?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Si,a),c===null)return null;pa.copy(a),pa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(pa);return l<e.near||l>e.far?null:{distance:l,point:pa.clone(),object:i}}function ma(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ha),i.getVertexPosition(c,ua),i.getVertexPosition(l,fa);let f=pp(i,t,e,n,ha,ua,fa,Tu);if(f){let d=new R;yi.getBarycoord(Tu,ha,ua,fa,d),s&&(f.uv=yi.getInterpolatedAttribute(s,a,c,l,d,new bt)),r&&(f.uv1=yi.getInterpolatedAttribute(r,a,c,l,d,new bt)),o&&(f.normal=yi.getInterpolatedAttribute(o,a,c,l,d,new R),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new R,materialIndex:0};yi.getNormal(ha,ua,fa,h.normal),f.face=h,f.barycoord=d}return f}var Yi=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],f=[],d=[],h=0,u=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(d,2));function x(g,m,p,M,T,_,w,E,I,D,b){let y=_/I,L=w/D,F=_/2,G=w/2,q=E/2,H=I+1,Z=D+1,st=0,Y=0,dt=new R;for(let pt=0;pt<Z;pt++){let nt=pt*L-G;for(let $t=0;$t<H;$t++){let te=$t*y-F;dt[g]=te*M,dt[m]=nt*T,dt[p]=q,l.push(dt.x,dt.y,dt.z),dt[g]=0,dt[m]=0,dt[p]=E>0?1:-1,f.push(dt.x,dt.y,dt.z),d.push($t/I),d.push(1-pt/D),st+=1}}for(let pt=0;pt<D;pt++)for(let nt=0;nt<I;nt++){let $t=h+nt+H*pt,te=h+nt+H*(pt+1),le=h+(nt+1)+H*(pt+1),ne=h+(nt+1)+H*pt;c.push($t,te,ne),c.push(te,le,ne),Y+=6}a.addGroup(u,Y,b),u+=Y,h+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function bs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function sn(i){let t={};for(let e=0;e<i.length;e++){let n=bs(i[e]);for(let s in n)t[s]=n[s]}return t}function mp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var Cf={clone:bs,merge:sn},gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends Nn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gp,this.fragmentShader=xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=mp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},eo=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vi=new R,wu=new bt,Eu=new bt,Ze=class extends eo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Pa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Tl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pa*2*Math.atan(Math.tan(Tl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z)}getViewSize(t,e){return this.getViewBounds(t,wu,Eu),e.subVectors(Eu,wu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Tl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Js=-90,$s=1,Na=class extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(Js,$s,t,e);s.layers=this.layers,this.add(s);let r=new Ze(Js,$s,t,e);r.layers=this.layers,this.add(r);let o=new Ze(Js,$s,t,e);o.layers=this.layers,this.add(o);let a=new Ze(Js,$s,t,e);a.layers=this.layers,this.add(a);let c=new Ze(Js,$s,t,e);c.layers=this.layers,this.add(c);let l=new Ze(Js,$s,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,f]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(d,h,u),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},no=class extends en{constructor(t=[],e=ys,n,s,r,o,a,c,l,f){super(t,e,n,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fa=class extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new no(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yi(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:Ci});r.uniforms.tEquirect.value=e;let o=new ue(s,r),a=e.minFilter;return e.minFilter===ri&&(e.minFilter=Tn),new Na(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Mi=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},_p={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let f=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=f.position.distanceTo(d.position),u=.02,x=.005;l.inputState.pinching&&h>u+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=u-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_p)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Mi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},io=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var so=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Oa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ia,this.updateRanges=[],this.version=0,this.uuid=Gi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},an=new R,ro=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ei(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ei(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ei(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ei(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ei(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new We(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},cr=class extends Nn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ks,kr=new R,js=new R,Qs=new R,tr=new bt,Vr=new bt,Rf=new we,ga=new R,Hr=new R,xa=new R,Au=new bt,ql=new bt,Cu=new bt,oo=class extends Xe{constructor(t=new cr){if(super(),this.isSprite=!0,this.type="Sprite",Ks===void 0){Ks=new Ee;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Oa(e,5);Ks.setIndex([0,1,2,0,2,3]),Ks.setAttribute("position",new ro(n,3,0,!1)),Ks.setAttribute("uv",new ro(n,2,3,!1))}this.geometry=Ks,this.material=t,this.center=new bt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),js.setFromMatrixScale(this.matrixWorld),Rf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&js.multiplyScalar(-Qs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;_a(ga.set(-.5,-.5,0),Qs,o,js,s,r),_a(Hr.set(.5,-.5,0),Qs,o,js,s,r),_a(xa.set(.5,.5,0),Qs,o,js,s,r),Au.set(0,0),ql.set(1,0),Cu.set(1,1);let a=t.ray.intersectTriangle(ga,Hr,xa,!1,kr);if(a===null&&(_a(Hr.set(-.5,.5,0),Qs,o,js,s,r),ql.set(0,1),a=t.ray.intersectTriangle(ga,xa,Hr,!1,kr),a===null))return;let c=t.ray.origin.distanceTo(kr);c<t.near||c>t.far||e.push({distance:c,point:kr.clone(),uv:yi.getInterpolation(kr,ga,Hr,xa,Au,ql,Cu,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function _a(i,t,e,n,s,r){tr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Vr.x=r*tr.x-s*tr.y,Vr.y=s*tr.x+r*tr.y):Vr.copy(tr),i.copy(t),i.x+=Vr.x,i.y+=Vr.y,i.applyMatrix4(Rf)}var ao=class extends en{constructor(t=null,e=1,n=1,s,r,o,a,c,l=pn,f=pn,d,h){super(null,o,a,c,l,f,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yl=new R,vp=new R,yp=new Jt,ti=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Yl.subVectors(n,e).cross(vp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Yl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||yp.getNormalMatrix(t),s=this.coplanarPoint(Yl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},hs=new ms,Mp=new bt(.5,.5),va=new R,lr=class{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],f=r[4],d=r[5],h=r[6],u=r[7],x=r[8],g=r[9],m=r[10],p=r[11],M=r[12],T=r[13],_=r[14],w=r[15];if(s[0].setComponents(l-o,u-f,p-x,w-M).normalize(),s[1].setComponents(l+o,u+f,p+x,w+M).normalize(),s[2].setComponents(l+a,u+d,p+g,w+T).normalize(),s[3].setComponents(l-a,u-d,p-g,w-T).normalize(),n)s[4].setComponents(c,h,m,_).normalize(),s[5].setComponents(l-c,u-h,p-m,w-_).normalize();else if(s[4].setComponents(l-c,u-h,p-m,w-_).normalize(),e===Yn)s[5].setComponents(l+c,u+h,p+m,w+_).normalize();else if(e===Jr)s[5].setComponents(c,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){hs.center.set(0,0,0);let e=Mp.distanceTo(t.center);return hs.radius=.7071067811865476+e,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(va.x=s.normal.x>0?t.max.x:t.min.x,va.y=s.normal.y>0?t.max.y:t.min.y,va.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(va)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var hr=class extends Nn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ba=new R,za=new R,Ru=new we,Gr=new Kr,ya=new ms,Zl=new R,Iu=new R,ka=class extends Xe{constructor(t=new Ee,e=new hr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ba.fromBufferAttribute(e,s-1),za.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ba.distanceTo(za);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(s),ya.radius+=r,t.ray.intersectsSphere(ya)===!1)return;Ru.copy(s).invert(),Gr.copy(t.ray).applyMatrix4(Ru);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let u=Math.max(0,o.start),x=Math.min(f.count,o.start+o.count);for(let g=u,m=x-1;g<m;g+=l){let p=f.getX(g),M=f.getX(g+1),T=Ma(this,t,Gr,c,p,M,g);T&&e.push(T)}if(this.isLineLoop){let g=f.getX(x-1),m=f.getX(u),p=Ma(this,t,Gr,c,g,m,x-1);p&&e.push(p)}}else{let u=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let g=u,m=x-1;g<m;g+=l){let p=Ma(this,t,Gr,c,g,g+1,g);p&&e.push(p)}if(this.isLineLoop){let g=Ma(this,t,Gr,c,x-1,u,x-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ma(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Ba.fromBufferAttribute(a,s),za.fromBufferAttribute(a,r),e.distanceSqToSegment(Ba,za,Zl,Iu)>n)return;Zl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Zl);if(!(l<t.near||l>t.far))return{distance:l,point:Iu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Pu=new R,Du=new R,co=class extends ka{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Pu.fromBufferAttribute(e,s),Du.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Pu.distanceTo(Du);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var gs=class extends en{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},lo=class extends en{constructor(t,e,n=$i,s,r,o,a=pn,c=pn,l,f=ir,d=1){if(f!==ir&&f!==yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,o,a,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ho=class extends en{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ei=class i extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],h=[],u=[],x=0,g=[],m=n/2,p=0;M(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(f),this.setAttribute("position",new qt(d,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function M(){let _=new R,w=new R,E=0,I=(e-t)/n;for(let D=0;D<=r;D++){let b=[],y=D/r,L=y*(e-t)+t;for(let F=0;F<=s;F++){let G=F/s,q=G*c+a,H=Math.sin(q),Z=Math.cos(q);w.x=L*H,w.y=-y*n+m,w.z=L*Z,d.push(w.x,w.y,w.z),_.set(H,I,Z).normalize(),h.push(_.x,_.y,_.z),u.push(G,1-y),b.push(x++)}g.push(b)}for(let D=0;D<s;D++)for(let b=0;b<r;b++){let y=g[b][D],L=g[b+1][D],F=g[b+1][D+1],G=g[b][D+1];(t>0||b!==0)&&(f.push(y,L,G),E+=3),(e>0||b!==r-1)&&(f.push(L,F,G),E+=3)}l.addGroup(p,E,0),p+=E}function T(_){let w=x,E=new bt,I=new R,D=0,b=_===!0?t:e,y=_===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,m*y,0),h.push(0,y,0),u.push(.5,.5),x++;let L=x;for(let F=0;F<=s;F++){let q=F/s*c+a,H=Math.cos(q),Z=Math.sin(q);I.x=b*Z,I.y=m*y,I.z=b*H,d.push(I.x,I.y,I.z),h.push(0,y,0),E.x=H*.5+.5,E.y=Z*.5*y+.5,u.push(E.x,E.y),x++}for(let F=0;F<s;F++){let G=w+F,q=L+F;_===!0?f.push(q,q+1,G):f.push(q+1,q,G),D+=3}l.addGroup(p,D,_===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},uo=class i extends Ei{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ur=class i extends Ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),f(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let T=new R,_=new R,w=new R;for(let E=0;E<e.length;E+=3)u(e[E+0],T),u(e[E+1],_),u(e[E+2],w),c(T,_,w,M)}function c(M,T,_,w){let E=w+1,I=[];for(let D=0;D<=E;D++){I[D]=[];let b=M.clone().lerp(_,D/E),y=T.clone().lerp(_,D/E),L=E-D;for(let F=0;F<=L;F++)F===0&&D===E?I[D][F]=b:I[D][F]=b.clone().lerp(y,F/L)}for(let D=0;D<E;D++)for(let b=0;b<2*(E-D)-1;b++){let y=Math.floor(b/2);b%2===0?(h(I[D][y+1]),h(I[D+1][y]),h(I[D][y])):(h(I[D][y+1]),h(I[D+1][y+1]),h(I[D+1][y]))}}function l(M){let T=new R;for(let _=0;_<r.length;_+=3)T.x=r[_+0],T.y=r[_+1],T.z=r[_+2],T.normalize().multiplyScalar(M),r[_+0]=T.x,r[_+1]=T.y,r[_+2]=T.z}function f(){let M=new R;for(let T=0;T<r.length;T+=3){M.x=r[T+0],M.y=r[T+1],M.z=r[T+2];let _=m(M)/2/Math.PI+.5,w=p(M)/Math.PI+.5;o.push(_,1-w)}x(),d()}function d(){for(let M=0;M<o.length;M+=6){let T=o[M+0],_=o[M+2],w=o[M+4],E=Math.max(T,_,w),I=Math.min(T,_,w);E>.9&&I<.1&&(T<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),w<.2&&(o[M+4]+=1))}}function h(M){r.push(M.x,M.y,M.z)}function u(M,T){let _=M*3;T.x=t[_+0],T.y=t[_+1],T.z=t[_+2]}function x(){let M=new R,T=new R,_=new R,w=new R,E=new bt,I=new bt,D=new bt;for(let b=0,y=0;b<r.length;b+=9,y+=6){M.set(r[b+0],r[b+1],r[b+2]),T.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),E.set(o[y+0],o[y+1]),I.set(o[y+2],o[y+3]),D.set(o[y+4],o[y+5]),w.copy(M).add(T).add(_).divideScalar(3);let L=m(w);g(E,y+0,M,L),g(I,y+2,T,L),g(D,y+4,_,L)}}function g(M,T,_,w){w<0&&M.x===1&&(o[T]=M.x-1),_.x===0&&_.z===0&&(o[T]=w/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},fo=class i extends ur{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let f=n[s],h=n[s+1]-f,u=(o-f)/h;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new bt:new R);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new R,s=[],r=[],o=[],a=new R,c=new we;for(let u=0;u<=t;u++){let x=u/t;s[u]=this.getTangentAt(x,new R)}r[0]=new R,o[0]=new R;let l=Number.MAX_VALUE,f=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=l&&(l=f,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(ee(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,x))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ee(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],u*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},po=class extends Fn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,u=l-this.aY;c=h*f-u*d+this.aX,l=h*d+u*f+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Va=class extends po{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Sh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,d){let h=(o-r)/l-(a-r)/(l+f)+(a-o)/f,u=(a-o)/f-(c-o)/(f+d)+(c-a)/d;h*=f,u*=f,s(o,a,h,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ba=new R,Jl=new Sh,$l=new Sh,Kl=new Sh,fr=class extends Fn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(ba.subVectors(s[0],s[1]).add(s[0]),l=ba);let d=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(ba.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=ba),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u),m=Math.pow(h.distanceToSquared(f),u);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),Jl.initNonuniformCatmullRom(l.x,d.x,h.x,f.x,x,g,m),$l.initNonuniformCatmullRom(l.y,d.y,h.y,f.y,x,g,m),Kl.initNonuniformCatmullRom(l.z,d.z,h.z,f.z,x,g,m)}else this.curveType==="catmullrom"&&(Jl.initCatmullRom(l.x,d.x,h.x,f.x,this.tension),$l.initCatmullRom(l.y,d.y,h.y,f.y,this.tension),Kl.initCatmullRom(l.z,d.z,h.z,f.z,this.tension));return n.set(Jl.calc(c),$l.calc(c),Kl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function bp(i,t){let e=1-i;return e*e*t}function Sp(i,t){return 2*(1-i)*i*t}function Tp(i,t){return i*i*t}function Xr(i,t,e,n){return bp(i,t)+Sp(i,e)+Tp(i,n)}function wp(i,t){let e=1-i;return e*e*e*t}function Ep(i,t){let e=1-i;return 3*e*e*i*t}function Ap(i,t){return 3*(1-i)*i*i*t}function Cp(i,t){return i*i*i*t}function qr(i,t,e,n,s){return wp(i,t)+Ep(i,e)+Ap(i,n)+Cp(i,s)}var Ha=class extends Fn{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qr(t,s.x,r.x,o.x,a.x),qr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ga=class extends Fn{constructor(t=new R,e=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new R){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qr(t,s.x,r.x,o.x,a.x),qr(t,s.y,r.y,o.y,a.y),qr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wa=class extends Fn{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends Fn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends Fn{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Xr(t,s.x,r.x,o.x),Xr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mo=class extends Fn{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Xr(t,s.x,r.x,o.x),Xr(t,s.y,r.y,o.y),Xr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Lu(a,c.x,l.x,f.x,d.x),Lu(a,c.y,l.y,f.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},Rp=Object.freeze({__proto__:null,ArcCurve:Va,CatmullRomCurve3:fr,CubicBezierCurve:Ha,CubicBezierCurve3:Ga,EllipseCurve:po,LineCurve:Wa,LineCurve3:Xa,QuadraticBezierCurve:qa,QuadraticBezierCurve3:mo,SplineCurve:Ya});var go=class i extends ur{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},xo=class i extends Ee{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ee(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],f=1/e,d=new R,h=new bt,u=new R,x=new R,g=new R,m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,u.x=p*1,u.y=-m,u.z=p*0,x.copy(u),u.x+=g.x,u.y+=g.y,u.z+=g.z,u.normalize(),c.push(u.x,u.y,u.z),g.copy(x)}for(let M=0;M<=e;M++){let T=n+M*f*s,_=Math.sin(T),w=Math.cos(T);for(let E=0;E<=t.length-1;E++){d.x=t[E].x*_,d.y=t[E].y,d.z=t[E].x*w,o.push(d.x,d.y,d.z),h.x=M/e,h.y=E/(t.length-1),a.push(h.x,h.y);let I=c[3*E+0]*_,D=c[3*E+1],b=c[3*E+0]*w;l.push(I,D,b)}}for(let M=0;M<e;M++)for(let T=0;T<t.length-1;T++){let _=T+M*t.length,w=_,E=_+t.length,I=_+t.length+1,D=_+1;r.push(w,E,D),r.push(I,D,E)}this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("uv",new qt(a,2)),this.setAttribute("normal",new qt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},_o=class i extends ur{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},nn=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,f=c+1,d=t/a,h=e/c,u=[],x=[],g=[],m=[];for(let p=0;p<f;p++){let M=p*h-o;for(let T=0;T<l;T++){let _=T*d-r;x.push(_,-M,0),g.push(0,0,1),m.push(T/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let T=M+l*p,_=M+l*(p+1),w=M+1+l*(p+1),E=M+1+l*p;u.push(T,_,E),u.push(_,w,E)}this.setIndex(u),this.setAttribute("position",new qt(x,3)),this.setAttribute("normal",new qt(g,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},xs=class i extends Ee{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],f=[],d=t,h=(e-t)/s,u=new R,x=new bt;for(let g=0;g<=s;g++){for(let m=0;m<=n;m++){let p=r+m/n*o;u.x=d*Math.cos(p),u.y=d*Math.sin(p),c.push(u.x,u.y,u.z),l.push(0,0,1),x.x=(u.x/e+1)/2,x.y=(u.y/e+1)/2,f.push(x.x,x.y)}d+=h}for(let g=0;g<s;g++){let m=g*(n+1);for(let p=0;p<n;p++){let M=p+m,T=M,_=M+n+1,w=M+n+2,E=M+1;a.push(T,_,E),a.push(_,w,E)}}this.setIndex(a),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ai=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,f=[],d=new R,h=new R,u=[],x=[],g=[],m=[];for(let p=0;p<=n;p++){let M=[],T=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let E=w/e;d.x=-t*Math.cos(s+E*r)*Math.sin(o+T*a),d.y=t*Math.cos(o+T*a),d.z=t*Math.sin(s+E*r)*Math.sin(o+T*a),x.push(d.x,d.y,d.z),h.copy(d).normalize(),g.push(h.x,h.y,h.z),m.push(E+_,1-T),M.push(l++)}f.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let T=f[p][M+1],_=f[p][M],w=f[p+1][M],E=f[p+1][M+1];(p!==0||o>0)&&u.push(T,_,E),(p!==n-1||c<Math.PI)&&u.push(_,w,E)}this.setIndex(u),this.setAttribute("position",new qt(x,3)),this.setAttribute("normal",new qt(g,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var vo=class i extends Ee{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],f=new R,d=new R,h=new R;for(let u=0;u<=n;u++)for(let x=0;x<=s;x++){let g=x/s*r,m=u/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(g),d.y=(t+e*Math.cos(m))*Math.sin(g),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),f.x=t*Math.cos(g),f.y=t*Math.sin(g),h.subVectors(d,f).normalize(),c.push(h.x,h.y,h.z),l.push(x/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let x=1;x<=s;x++){let g=(s+1)*u+x-1,m=(s+1)*(u-1)+x-1,p=(s+1)*(u-1)+x,M=(s+1)*u+x;o.push(g,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var yo=class i extends Ee{constructor(t=new mo(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new R,c=new R,l=new bt,f=new R,d=[],h=[],u=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new qt(d,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function g(){for(let T=0;T<e;T++)m(T);m(r===!1?e:0),M(),p()}function m(T){f=t.getPointAt(T/e,f);let _=o.normals[T],w=o.binormals[T];for(let E=0;E<=s;E++){let I=E/s*Math.PI*2,D=Math.sin(I),b=-Math.cos(I);c.x=b*_.x+D*w.x,c.y=b*_.y+D*w.y,c.z=b*_.z+D*w.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=f.x+n*c.x,a.y=f.y+n*c.y,a.z=f.z+n*c.z,d.push(a.x,a.y,a.z)}}function p(){for(let T=1;T<=e;T++)for(let _=1;_<=s;_++){let w=(s+1)*(T-1)+(_-1),E=(s+1)*T+(_-1),I=(s+1)*T+_,D=(s+1)*(T-1)+_;x.push(w,E,D),x.push(E,I,D)}}function M(){for(let T=0;T<=e;T++)for(let _=0;_<=s;_++)l.x=T/e,l.y=_/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Rp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var On=class extends Nn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Mo=class extends Nn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Xt(16777215),this.specular=new Xt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var dr=class extends Nn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Za=class extends Nn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ja=class extends Nn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Sa(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ip(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var _s=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$a=class extends _s{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:th,endingEnd:th}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case eh:r=t,a=2*e-n;break;case nh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case eh:o=t,c=2*n-e;break;case nh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,f=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,u=this._weightNext,x=(n-e)/(s-e),g=x*x,m=g*x,p=-h*m+2*h*g-h*x,M=(1+h)*m+(-1.5-2*h)*g+(-.5+h)*x+1,T=(-1-u)*m+(1.5+u)*g+.5*x,_=u*m-u*g;for(let w=0;w!==a;++w)r[w]=p*o[f+w]+M*o[l+w]+T*o[c+w]+_*o[d+w];return r}},Ka=class extends _s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=(n-e)/(s-e),d=1-f;for(let h=0;h!==a;++h)r[h]=o[l+h]*d+o[c+h]*f;return r}},ja=class extends _s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Sa(e,this.TimeBufferType),this.values=Sa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Sa(t.times,Array),values:Sa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $a(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Yr:e=this.InterpolantFactoryMethodDiscrete;break;case Ra:e=this.InterpolantFactoryMethodLinear;break;case Ta:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yr;case this.InterpolantFactoryMethodLinear:return Ra;case this.InterpolantFactoryMethodSmooth:return Ta}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Ip(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ta,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],f=t[a+1];if(l!==f&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,h=d-n,u=d+n;for(let x=0;x!==n;++x){let g=e[d+x];if(g!==e[h+x]||g!==e[u+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,h=o*n;for(let u=0;u!==n;++u)e[h+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Ra;var Zi=class extends En{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Yr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Qa.prototype.ValueTypeName="color";var tc=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};tc.prototype.ValueTypeName="number";var ec=class extends _s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let f=l+a;l!==f;l+=4)wi.slerpFlat(r,0,o,l-a,o,l,c);return r}},bo=class extends En{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ec(this.times,this.values,this.getValueSize(),t)}};bo.prototype.ValueTypeName="quaternion";bo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends En{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Yr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};nc.prototype.ValueTypeName="vector";var wa={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ic=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return l.push(f,d),this},this.removeHandler=function(f){let d=l.indexOf(f);return d!==-1&&l.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=l.length;d<h;d+=2){let u=l[d],x=l[d+1];if(u.global&&(u.lastIndex=0),u.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},If=new ic,pr=class{constructor(t){this.manager=t!==void 0?t:If,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};pr.DEFAULT_MATERIAL_NAME="__DEFAULT";var er=new WeakMap,sc=class extends pr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=wa.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let d=er.get(o);d===void 0&&(d=[],er.set(o,d)),d.push({onLoad:e,onError:s})}return o}let a=sr("img");function c(){f(),e&&e(this);let d=er.get(this)||[];for(let h=0;h<d.length;h++){let u=d[h];u.onLoad&&u.onLoad(this)}er.delete(this),r.manager.itemEnd(t)}function l(d){f(),s&&s(d),wa.remove(`image:${t}`);let h=er.get(this)||[];for(let u=0;u<h.length;u++){let x=h[u];x.onError&&x.onError(d)}er.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),wa.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var So=class extends pr{constructor(t){super(t)}load(t,e,n,s){let r=new en,o=new sc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},mr=class extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},To=class extends mr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},jl=new we,Uu=new R,Nu=new R,rc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lr,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Uu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uu),Nu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nu),e.updateMatrixWorld(),jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Fu=new we,Wr=new R,Ql=new R,sh=class extends rc{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new bt(4,2),this._viewportCount=6,this._viewports=[new xe(2,1,1,1),new xe(0,1,1,1),new xe(3,1,1,1),new xe(1,1,1,1),new xe(3,0,1,1),new xe(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Wr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Wr),Ql.copy(n.position),Ql.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ql),n.updateMatrixWorld(),s.makeTranslation(-Wr.x,-Wr.y,-Wr.z),Fu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fu,n.coordinateSystem,n.reversedDepth)}},gr=class extends mr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new sh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},wo=class extends eo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rh=class extends rc{constructor(){super(new wo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Eo=class extends mr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new rh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var oc=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Th="\\[\\]\\.:\\/",Pp=new RegExp("["+Th+"]","g"),wh="[^"+Th+"]",Dp="[^"+Th.replace("\\.","")+"]",Lp=/((?:WC+[\/:])*)/.source.replace("WC",wh),Up=/(WCOD+)?/.source.replace("WCOD",Dp),Np=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wh),Fp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wh),Op=new RegExp("^"+Lp+Up+Np+Fp+"$"),Bp=["material","materials","bones","map"],oh=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pp,"")}static parseTrackName(t){let e=Op.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=oh;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $_=new Float32Array(1);function Eh(i,t,e,n){let s=zp(n);switch(e){case mh:return i*t;case xh:return i*t/s.components*s.byteLength;case yc:return i*t/s.components*s.byteLength;case _h:return i*t*2/s.components*s.byteLength;case Mc:return i*t*2/s.components*s.byteLength;case gh:return i*t*3/s.components*s.byteLength;case Bn:return i*t*4/s.components*s.byteLength;case bc:return i*t*4/s.components*s.byteLength;case Po:case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Lo:case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:case Ec:return Math.max(i,16)*Math.max(t,8)/4;case Sc:case wc:return Math.max(i,8)*Math.max(t,8)/2;case Ac:case Cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wc:case Xc:case qc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yc:case Zc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Jc:case $c:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zp(i){switch(i){case Zn:case uh:return{byteLength:1,components:1};case xr:case fh:case _r:return{byteLength:2,components:1};case _c:case vc:return{byteLength:2,components:4};case $i:case xc:case oi:return{byteLength:4,components:1};case dh:case ph:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function td(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Vp(i){let t=new WeakMap;function e(a,c){let l=a.array,f=a.usage,d=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,f),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let f=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,f);else{d.sort((u,x)=>u.start-x.start);let h=0;for(let u=1;u<d.length;u++){let x=d[h],g=d[u];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++h,d[h]=g)}d.length=h+1;for(let u=0,x=d.length;u<x;u++){let g=d[u];i.bufferSubData(l,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gp=`#ifdef USE_ALPHAHASH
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
#endif`,Wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zp=`#ifdef USE_AOMAP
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
#endif`,Jp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$p=`#ifdef USE_BATCHING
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
#endif`,Kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e0=`#ifdef USE_IRIDESCENCE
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
#endif`,n0=`#ifdef USE_BUMPMAP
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
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,h0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,u0=`#define PI 3.141592653589793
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
} // validated`,f0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,d0=`vec3 transformedNormal = objectNormal;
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
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_0="gl_FragColor = linearToOutputTexel( gl_FragColor );",v0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,E0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,C0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R0=`#ifdef USE_GRADIENTMAP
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
}`,I0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L0=`uniform bool receiveShadow;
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
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,N0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,O0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,z0=`PhysicalMaterial material;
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
#endif`,k0=`struct PhysicalMaterial {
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
}`,V0=`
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
#endif`,H0=`#if defined( RE_IndirectDiffuse )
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
#endif`,G0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,W0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,X0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Z0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,J0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K0=`#if defined( USE_POINTS_UV )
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
#endif`,j0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,em=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,im=`#ifdef USE_MORPHTARGETS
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
#endif`,sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hm=`#ifdef USE_NORMALMAP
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
#endif`,um=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Em=`float getShadowMask() {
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
}`,Am=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Im=`#ifdef USE_SKINNING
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
#endif`,Pm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#ifdef USE_TRANSMISSION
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vm=`varying vec2 vUv;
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
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`#include <common>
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
}`,Zm=`#if DEPTH_PACKING == 3200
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
}`,Jm=`#define DISTANCE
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
}`,$m=`#define DISTANCE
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jm=`uniform sampler2D tEquirect;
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#include <common>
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#define LAMBERT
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
}`,sg=`#define LAMBERT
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
}`,rg=`#define MATCAP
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
}`,og=`#define MATCAP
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
}`,ag=`#define NORMAL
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
}`,cg=`#define NORMAL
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
}`,lg=`#define PHONG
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
}`,hg=`#define PHONG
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
}`,ug=`#define STANDARD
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
}`,fg=`#define STANDARD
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
}`,dg=`#define TOON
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
}`,pg=`#define TOON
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
}`,mg=`uniform float size;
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
}`,gg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,_g=`uniform vec3 color;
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
}`,vg=`uniform float rotation;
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
}`,yg=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Hp,alphahash_pars_fragment:Gp,alphamap_fragment:Wp,alphamap_pars_fragment:Xp,alphatest_fragment:qp,alphatest_pars_fragment:Yp,aomap_fragment:Zp,aomap_pars_fragment:Jp,batching_pars_vertex:$p,batching_vertex:Kp,begin_vertex:jp,beginnormal_vertex:Qp,bsdfs:t0,iridescence_fragment:e0,bumpmap_pars_fragment:n0,clipping_planes_fragment:i0,clipping_planes_pars_fragment:s0,clipping_planes_pars_vertex:r0,clipping_planes_vertex:o0,color_fragment:a0,color_pars_fragment:c0,color_pars_vertex:l0,color_vertex:h0,common:u0,cube_uv_reflection_fragment:f0,defaultnormal_vertex:d0,displacementmap_pars_vertex:p0,displacementmap_vertex:m0,emissivemap_fragment:g0,emissivemap_pars_fragment:x0,colorspace_fragment:_0,colorspace_pars_fragment:v0,envmap_fragment:y0,envmap_common_pars_fragment:M0,envmap_pars_fragment:b0,envmap_pars_vertex:S0,envmap_physical_pars_fragment:U0,envmap_vertex:T0,fog_vertex:w0,fog_pars_vertex:E0,fog_fragment:A0,fog_pars_fragment:C0,gradientmap_pars_fragment:R0,lightmap_pars_fragment:I0,lights_lambert_fragment:P0,lights_lambert_pars_fragment:D0,lights_pars_begin:L0,lights_toon_fragment:N0,lights_toon_pars_fragment:F0,lights_phong_fragment:O0,lights_phong_pars_fragment:B0,lights_physical_fragment:z0,lights_physical_pars_fragment:k0,lights_fragment_begin:V0,lights_fragment_maps:H0,lights_fragment_end:G0,logdepthbuf_fragment:W0,logdepthbuf_pars_fragment:X0,logdepthbuf_pars_vertex:q0,logdepthbuf_vertex:Y0,map_fragment:Z0,map_pars_fragment:J0,map_particle_fragment:$0,map_particle_pars_fragment:K0,metalnessmap_fragment:j0,metalnessmap_pars_fragment:Q0,morphinstance_vertex:tm,morphcolor_vertex:em,morphnormal_vertex:nm,morphtarget_pars_vertex:im,morphtarget_vertex:sm,normal_fragment_begin:rm,normal_fragment_maps:om,normal_pars_fragment:am,normal_pars_vertex:cm,normal_vertex:lm,normalmap_pars_fragment:hm,clearcoat_normal_fragment_begin:um,clearcoat_normal_fragment_maps:fm,clearcoat_pars_fragment:dm,iridescence_pars_fragment:pm,opaque_fragment:mm,packing:gm,premultiplied_alpha_fragment:xm,project_vertex:_m,dithering_fragment:vm,dithering_pars_fragment:ym,roughnessmap_fragment:Mm,roughnessmap_pars_fragment:bm,shadowmap_pars_fragment:Sm,shadowmap_pars_vertex:Tm,shadowmap_vertex:wm,shadowmask_pars_fragment:Em,skinbase_vertex:Am,skinning_pars_vertex:Cm,skinning_vertex:Rm,skinnormal_vertex:Im,specularmap_fragment:Pm,specularmap_pars_fragment:Dm,tonemapping_fragment:Lm,tonemapping_pars_fragment:Um,transmission_fragment:Nm,transmission_pars_fragment:Fm,uv_pars_fragment:Om,uv_pars_vertex:Bm,uv_vertex:zm,worldpos_vertex:km,background_vert:Vm,background_frag:Hm,backgroundCube_vert:Gm,backgroundCube_frag:Wm,cube_vert:Xm,cube_frag:qm,depth_vert:Ym,depth_frag:Zm,distanceRGBA_vert:Jm,distanceRGBA_frag:$m,equirect_vert:Km,equirect_frag:jm,linedashed_vert:Qm,linedashed_frag:tg,meshbasic_vert:eg,meshbasic_frag:ng,meshlambert_vert:ig,meshlambert_frag:sg,meshmatcap_vert:rg,meshmatcap_frag:og,meshnormal_vert:ag,meshnormal_frag:cg,meshphong_vert:lg,meshphong_frag:hg,meshphysical_vert:ug,meshphysical_frag:fg,meshtoon_vert:dg,meshtoon_frag:pg,points_vert:mg,points_frag:gg,shadow_vert:xg,shadow_frag:_g,sprite_vert:vg,sprite_frag:yg},gt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},ai={basic:{uniforms:sn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:sn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:sn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:sn([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:sn([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:sn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:sn([gt.points,gt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:sn([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:sn([gt.common,gt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:sn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:sn([gt.sprite,gt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:sn([gt.common,gt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:sn([gt.lights,gt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};ai.physical={uniforms:sn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Kc={r:0,b:0,g:0},Ss=new wn,Mg=new we;function bg(i,t,e,n,s,r,o){let a=new Xt(0),c=r===!0?0:1,l,f,d=null,h=0,u=null;function x(T){let _=T.isScene===!0?T.background:null;return _&&_.isTexture&&(_=(T.backgroundBlurriness>0?e:t).get(_)),_}function g(T){let _=!1,w=x(T);w===null?p(a,c):w&&w.isColor&&(p(w,1),_=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,_){let w=x(_);w&&(w.isCubeTexture||w.mapping===Ro)?(f===void 0&&(f=new ue(new Yi(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:bs(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(E,I,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Ss.copy(_.backgroundRotation),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),f.material.uniforms.envMap.value=w,f.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(Ss)),f.material.toneMapped=ce.getTransfer(w.colorSpace)!==_e,(d!==w||h!==w.version||u!==i.toneMapping)&&(f.material.needsUpdate=!0,d=w,h=w.version,u=i.toneMapping),f.layers.enableAll(),T.unshift(f,f.geometry,f.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new ue(new nn(2,2),new ln({name:"BackgroundMaterial",uniforms:bs(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ce.getTransfer(w.colorSpace)!==_e,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||h!==w.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=w,h=w.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function p(T,_){T.getRGB(Kc,bh(i)),n.buffers.color.setClear(Kc.r,Kc.g,Kc.b,_,o)}function M(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,_=1){a.set(T),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,p(a,c)},render:g,addToRenderList:m,dispose:M}}function Sg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(y,L,F,G,q){let H=!1,Z=d(G,F,L);r!==Z&&(r=Z,l(r.object)),H=u(y,G,F,q),H&&x(y,G,F,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(y,L,F,G),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function f(y){return i.deleteVertexArray(y)}function d(y,L,F){let G=F.wireframe===!0,q=n[y.id];q===void 0&&(q={},n[y.id]=q);let H=q[L.id];H===void 0&&(H={},q[L.id]=H);let Z=H[G];return Z===void 0&&(Z=h(c()),H[G]=Z),Z}function h(y){let L=[],F=[],G=[];for(let q=0;q<e;q++)L[q]=0,F[q]=0,G[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:G,object:y,attributes:{},index:null}}function u(y,L,F,G){let q=r.attributes,H=L.attributes,Z=0,st=F.getAttributes();for(let Y in st)if(st[Y].location>=0){let pt=q[Y],nt=H[Y];if(nt===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor)),pt===void 0||pt.attribute!==nt||nt&&pt.data!==nt.data)return!0;Z++}return r.attributesNum!==Z||r.index!==G}function x(y,L,F,G){let q={},H=L.attributes,Z=0,st=F.getAttributes();for(let Y in st)if(st[Y].location>=0){let pt=H[Y];pt===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(pt=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(pt=y.instanceColor));let nt={};nt.attribute=pt,pt&&pt.data&&(nt.data=pt.data),q[Y]=nt,Z++}r.attributes=q,r.attributesNum=Z,r.index=G}function g(){let y=r.newAttributes;for(let L=0,F=y.length;L<F;L++)y[L]=0}function m(y){p(y,0)}function p(y,L){let F=r.newAttributes,G=r.enabledAttributes,q=r.attributeDivisors;F[y]=1,G[y]===0&&(i.enableVertexAttribArray(y),G[y]=1),q[y]!==L&&(i.vertexAttribDivisor(y,L),q[y]=L)}function M(){let y=r.newAttributes,L=r.enabledAttributes;for(let F=0,G=L.length;F<G;F++)L[F]!==y[F]&&(i.disableVertexAttribArray(F),L[F]=0)}function T(y,L,F,G,q,H,Z){Z===!0?i.vertexAttribIPointer(y,L,F,q,H):i.vertexAttribPointer(y,L,F,G,q,H)}function _(y,L,F,G){g();let q=G.attributes,H=F.getAttributes(),Z=L.defaultAttributeValues;for(let st in H){let Y=H[st];if(Y.location>=0){let dt=q[st];if(dt===void 0&&(st==="instanceMatrix"&&y.instanceMatrix&&(dt=y.instanceMatrix),st==="instanceColor"&&y.instanceColor&&(dt=y.instanceColor)),dt!==void 0){let pt=dt.normalized,nt=dt.itemSize,$t=t.get(dt);if($t===void 0)continue;let te=$t.buffer,le=$t.type,ne=$t.bytesPerElement,K=le===i.INT||le===i.UNSIGNED_INT||dt.gpuType===xc;if(dt.isInterleavedBufferAttribute){let Q=dt.data,St=Q.stride,Ut=dt.offset;if(Q.isInstancedInterleavedBuffer){for(let Dt=0;Dt<Y.locationSize;Dt++)p(Y.location+Dt,Q.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Dt=0;Dt<Y.locationSize;Dt++)m(Y.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Dt=0;Dt<Y.locationSize;Dt++)T(Y.location+Dt,nt/Y.locationSize,le,pt,St*ne,(Ut+nt/Y.locationSize*Dt)*ne,K)}else{if(dt.isInstancedBufferAttribute){for(let Q=0;Q<Y.locationSize;Q++)p(Y.location+Q,dt.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Q=0;Q<Y.locationSize;Q++)m(Y.location+Q);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Q=0;Q<Y.locationSize;Q++)T(Y.location+Q,nt/Y.locationSize,le,pt,nt*ne,nt/Y.locationSize*Q*ne,K)}}else if(Z!==void 0){let pt=Z[st];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(Y.location,pt);break;case 3:i.vertexAttrib3fv(Y.location,pt);break;case 4:i.vertexAttrib4fv(Y.location,pt);break;default:i.vertexAttrib1fv(Y.location,pt)}}}}M()}function w(){D();for(let y in n){let L=n[y];for(let F in L){let G=L[F];for(let q in G)f(G[q].object),delete G[q];delete L[F]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;let L=n[y.id];for(let F in L){let G=L[F];for(let q in G)f(G[q].object),delete G[q];delete L[F]}delete n[y.id]}function I(y){for(let L in n){let F=n[L];if(F[y.id]===void 0)continue;let G=F[y.id];for(let q in G)f(G[q].object),delete G[q];delete F[y.id]}}function D(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:I,initAttributes:g,enableAttribute:m,disableUnusedAttributes:M}}function Tg(i,t,e){let n;function s(l){n=l}function r(l,f){i.drawArrays(n,l,f),e.update(f,n,1)}function o(l,f,d){d!==0&&(i.drawArraysInstanced(n,l,f,d),e.update(f,n,d))}function a(l,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,d);let u=0;for(let x=0;x<d;x++)u+=f[x];e.update(u,n,1)}function c(l,f,d,h){if(d===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let x=0;x<l.length;x++)o(l[x],f[x],h[x]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,f,0,h,0,d);let x=0;for(let g=0;g<d;g++)x+=f[g]*h[g];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function wg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==Bn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let D=I===_r&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Zn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==oi&&!D)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let d=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=x>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:_,vertexTextures:w,maxSamples:E}}function Eg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ti,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let u=d.length!==0||h||n!==0||s;return s=h,n=d.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=f(d,h,0)},this.setState=function(d,h,u){let x=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||x===null||x.length===0||r&&!m)r?f(null):l();else{let M=r?0:n,T=M*4,_=p.clippingState||null;c.value=_,_=f(x,h,T,u);for(let w=0;w!==T;++w)_[w]=e[w];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(d,h,u,x){let g=d!==null?d.length:0,m=null;if(g!==0){if(m=c.value,x!==!0||m===null){let p=u+g*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,_=u;T!==g;++T,_+=4)o.copy(d[T]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Ag(i){let t=new WeakMap;function e(o,a){return a===pc?o.mapping=ys:a===mc&&(o.mapping=Ms),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===pc||a===mc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Fa(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var br=4,Pf=[.125,.215,.35,.446,.526,.582],Es=20,Ah=new wo,Df=new Xt,Ch=null,Rh=0,Ih=0,Ph=!1,ws=(1+Math.sqrt(5))/2,Mr=1/ws,Lf=[new R(-ws,Mr,0),new R(ws,Mr,0),new R(-Mr,0,ws),new R(Mr,0,ws),new R(0,ws,-Mr),new R(0,ws,Mr),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Cg=new R,tl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Cg}=r;Ch=this._renderer.getRenderTarget(),Rh=this._renderer.getActiveCubeFace(),Ih=this._renderer.getActiveMipmapLevel(),Ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ff(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ch,Rh,Ih),this._renderer.xr.enabled=Ph,t.scissorTest=!1,jc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ys||t.mapping===Ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ch=this._renderer.getRenderTarget(),Rh=this._renderer.getActiveCubeFace(),Ih=this._renderer.getActiveMipmapLevel(),Ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:_r,format:Bn,colorSpace:ps,depthBuffer:!1},s=Uf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rg(r)),this._blurMaterial=Ig(r,t,e)}return s}_compileMaterial(t){let e=new ue(this._lodPlanes[0],t);this._renderer.compile(e,Ah)}_sceneToCubeUV(t,e,n,s,r){let c=new Ze(90,1,e,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(Df),d.toneMapping=Ri,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let g=new ii({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),m=new ue(new Yi,g),p=!1,M=t.background;M?M.isColor&&(g.color.copy(M),t.background=null,p=!0):(g.color.copy(Df),p=!0);for(let T=0;T<6;T++){let _=T%3;_===0?(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[T],r.y,r.z)):_===1?(c.up.set(0,0,l[T]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[T],r.z)):(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[T]));let w=this._cubeSize;jc(s,_*w,T>2?w:0,w,w),d.setRenderTarget(s),p&&d.render(m,c),d.render(t,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=u,d.autoClear=h,t.background=M}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ys||t.mapping===Ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ff()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ue(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;jc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ah)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Lf[(s-r-1)%Lf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new ue(this._lodPlanes[s],l),h=l.uniforms,u=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Es-1),g=r/x,m=isFinite(r)?1+Math.floor(f*g):Es;m>Es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Es}`);let p=[],M=0;for(let I=0;I<Es;++I){let D=I/g,b=Math.exp(-D*D/2);p.push(b),I===0?M+=b:I<m&&(M+=2*b)}for(let I=0;I<p.length;I++)p[I]=p[I]/M;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:T}=this;h.dTheta.value=x,h.mipInt.value=T-n;let _=this._sizeLods[s],w=3*_*(s>T-br?s-T+br:0),E=4*(this._cubeSize-_);jc(e,w,E,3*_,2*_),c.setRenderTarget(e),c.render(d,Ah)}};function Rg(i){let t=[],e=[],n=[],s=i,r=i-br+1+Pf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-br?c=Pf[o-i+br-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),f=-l,d=1+l,h=[f,f,d,f,d,d,f,f,d,d,f,d],u=6,x=6,g=3,m=2,p=1,M=new Float32Array(g*x*u),T=new Float32Array(m*x*u),_=new Float32Array(p*x*u);for(let E=0;E<u;E++){let I=E%3*2/3-1,D=E>2?0:-1,b=[I,D,0,I+2/3,D,0,I+2/3,D+1,0,I,D,0,I+2/3,D+1,0,I,D+1,0];M.set(b,g*x*E),T.set(h,m*x*E);let y=[E,E,E,E,E,E];_.set(y,p*x*E)}let w=new Ee;w.setAttribute("position",new We(M,g)),w.setAttribute("uv",new We(T,m)),w.setAttribute("faceIndex",new We(_,p)),t.push(w),s>br&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Uf(i,t,e){let n=new ni(i,t,e);return n.texture.mapping=Ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ig(i,t,e){let n=new Float32Array(Es),s=new R(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:Es,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vh(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Nf(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vh(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Ff(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Vh(){return`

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
	`}function Pg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===pc||c===mc,f=c===ys||c===Ms;if(l||f){let d=t.get(a),h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new tl(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let u=a.image;return l&&u&&u.height>0||f&&u&&s(u)?(e===null&&(e=new tl(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Dg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&rr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Lg(i,t,e,n){let s={},r=new WeakMap;function o(d){let h=d.target;h.index!==null&&t.remove(h.index);for(let x in h.attributes)t.remove(h.attributes[x]);h.removeEventListener("dispose",o),delete s[h.id];let u=r.get(h);u&&(t.remove(u),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(d,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function c(d){let h=d.attributes;for(let u in h)t.update(h[u],i.ARRAY_BUFFER)}function l(d){let h=[],u=d.index,x=d.attributes.position,g=0;if(u!==null){let M=u.array;g=u.version;for(let T=0,_=M.length;T<_;T+=3){let w=M[T+0],E=M[T+1],I=M[T+2];h.push(w,E,E,I,I,w)}}else if(x!==void 0){let M=x.array;g=x.version;for(let T=0,_=M.length/3-1;T<_;T+=3){let w=T+0,E=T+1,I=T+2;h.push(w,E,E,I,I,w)}}else return;let m=new(Mh(h)?to:Qr)(h,1);m.version=g;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function f(d){let h=r.get(d);if(h){let u=d.index;u!==null&&h.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:f}}function Ug(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,u){i.drawElements(n,u,r,h*o),e.update(u,n,1)}function l(h,u,x){x!==0&&(i.drawElementsInstanced(n,u,r,h*o,x),e.update(u,n,x))}function f(h,u,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,x);let m=0;for(let p=0;p<x;p++)m+=u[p];e.update(m,n,1)}function d(h,u,x,g){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)l(h[p]/o,u[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,r,h,0,g,0,x);let p=0;for(let M=0;M<x;M++)p+=u[M]*g[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function Ng(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Fg(i,t,e){let n=new WeakMap,s=new xe;function r(o,a,c){let l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0,h=n.get(a);if(h===void 0||h.count!==d){let b=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",b)};h!==void 0&&h.texture.dispose();let u=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;u===!0&&(T=1),x===!0&&(T=2),g===!0&&(T=3);let _=a.attributes.position.count*T,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let E=new Float32Array(_*w*4*d),I=new $r(E,_,w,d);I.type=oi,I.needsUpdate=!0;let D=T*4;for(let y=0;y<d;y++){let L=m[y],F=p[y],G=M[y],q=_*w*4*y;for(let H=0;H<L.count;H++){let Z=H*D;u===!0&&(s.fromBufferAttribute(L,H),E[q+Z+0]=s.x,E[q+Z+1]=s.y,E[q+Z+2]=s.z,E[q+Z+3]=0),x===!0&&(s.fromBufferAttribute(F,H),E[q+Z+4]=s.x,E[q+Z+5]=s.y,E[q+Z+6]=s.z,E[q+Z+7]=0),g===!0&&(s.fromBufferAttribute(G,H),E[q+Z+8]=s.x,E[q+Z+9]=s.y,E[q+Z+10]=s.z,E[q+Z+11]=G.itemSize===4?s.w:1)}}h={count:d,texture:I,size:new bt(_,w)},n.set(a,h),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let g=0;g<l.length;g++)u+=l[g];let x=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Og(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,f=c.geometry,d=t.get(c,f);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var ed=new en,Of=new lo(1,1),nd=new $r,id=new Ua,sd=new no,Bf=[],zf=[],kf=new Float32Array(16),Vf=new Float32Array(9),Hf=new Float32Array(4);function Tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bf[s];if(r===void 0&&(r=new Float32Array(s),Bf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function nl(i,t){let e=zf[t];e===void 0&&(e=new Int32Array(t),zf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Bg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function Hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Hf.set(n),i.uniformMatrix2fv(this.addr,!1,Hf),He(e,n)}}function Gg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Vf.set(n),i.uniformMatrix3fv(this.addr,!1,Vf),He(e,n)}}function Wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;kf.set(n),i.uniformMatrix4fv(this.addr,!1,kf),He(e,n)}}function Xg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function Jg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function Qg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Of.compareFunction=vh,r=Of):r=ed,e.setTexture2D(t||r,s)}function tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||id,s)}function ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||sd,s)}function nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nd,s)}function ix(i){switch(i){case 5126:return Bg;case 35664:return zg;case 35665:return kg;case 35666:return Vg;case 35674:return Hg;case 35675:return Gg;case 35676:return Wg;case 5124:case 35670:return Xg;case 35667:case 35671:return qg;case 35668:case 35672:return Yg;case 35669:case 35673:return Zg;case 5125:return Jg;case 36294:return $g;case 36295:return Kg;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return nx}}function sx(i,t){i.uniform1fv(this.addr,t)}function rx(i,t){let e=Tr(t,this.size,2);i.uniform2fv(this.addr,e)}function ox(i,t){let e=Tr(t,this.size,3);i.uniform3fv(this.addr,e)}function ax(i,t){let e=Tr(t,this.size,4);i.uniform4fv(this.addr,e)}function cx(i,t){let e=Tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function lx(i,t){let e=Tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hx(i,t){let e=Tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ux(i,t){i.uniform1iv(this.addr,t)}function fx(i,t){i.uniform2iv(this.addr,t)}function dx(i,t){i.uniform3iv(this.addr,t)}function px(i,t){i.uniform4iv(this.addr,t)}function mx(i,t){i.uniform1uiv(this.addr,t)}function gx(i,t){i.uniform2uiv(this.addr,t)}function xx(i,t){i.uniform3uiv(this.addr,t)}function _x(i,t){i.uniform4uiv(this.addr,t)}function vx(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ed,r[o])}function yx(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||id,r[o])}function Mx(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||sd,r[o])}function bx(i,t,e){let n=this.cache,s=t.length,r=nl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||nd,r[o])}function Sx(i){switch(i){case 5126:return sx;case 35664:return rx;case 35665:return ox;case 35666:return ax;case 35674:return cx;case 35675:return lx;case 35676:return hx;case 5124:case 35670:return ux;case 35667:case 35671:return fx;case 35668:case 35672:return dx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return xx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return yx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return bx}}var Lh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ix(e.type)}},Uh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sx(e.type)}},Nh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Dh=/(\w+)(\])?(\[|\.)?/g;function Gf(i,t){i.seq.push(t),i.map[t.id]=t}function Tx(i,t,e){let n=i.name,s=n.length;for(Dh.lastIndex=0;;){let r=Dh.exec(n),o=Dh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Gf(e,l===void 0?new Lh(a,i,t):new Uh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Nh(a),Gf(e,d)),e=d}}}var Sr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Tx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Wf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var wx=37297,Ex=0;function Ax(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Xf=new Jt;function Cx(i){ce._getMatrix(Xf,ce.workingColorSpace,i);let t=`mat3( ${Xf.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case Zr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ax(i.getShaderSource(t),a)}else return r}function Rx(i,t){let e=Cx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ix(i,t){let e;switch(t){case af:e="Linear";break;case cf:e="Reinhard";break;case lf:e="Cineon";break;case hf:e="ACESFilmic";break;case ff:e="AgX";break;case df:e="Neutral";break;case uf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qc=new R;function Px(){ce.getLuminanceCoefficients(Qc);let i=Qc.x.toFixed(4),t=Qc.y.toFixed(4),e=Qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function Lx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ux(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Fo(i){return i!==""}function Yf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fh(i){return i.replace(Nx,Ox)}var Fx=new Map;function Ox(i,t){let e=jt[t];if(e===void 0){let n=Fx.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fh(e)}var Bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jf(i){return i.replace(Bx,zx)}function zx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $f(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function kx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ao?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===zu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===si&&(t="SHADOWMAP_TYPE_VSM"),t}function Vx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ys:case Ms:t="ENVMAP_TYPE_CUBE";break;case Ro:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Hx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ms:t="ENVMAP_MODE_REFRACTION";break}return t}function Gx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Co:t="ENVMAP_BLENDING_MULTIPLY";break;case rf:t="ENVMAP_BLENDING_MIX";break;case of:t="ENVMAP_BLENDING_ADD";break}return t}function Wx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Xx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=kx(e),l=Vx(e),f=Hx(e),d=Gx(e),h=Wx(e),u=Dx(e),x=Lx(r),g=s.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Fo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Fo).join(`
`),p.length>0&&(p+=`
`)):(m=[$f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),p=[$f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?jt.tonemapping_pars_fragment:"",e.toneMapping!==Ri?Ix("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Rx("linearToOutputTexel",e.outputColorSpace),Px(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fo).join(`
`)),o=Fh(o),o=Yf(o,e),o=Zf(o,e),a=Fh(a),a=Yf(a,e),a=Zf(a,e),o=Jf(o),a=Jf(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=M+m+o,_=M+p+a,w=Wf(s,s.VERTEX_SHADER,T),E=Wf(s,s.FRAGMENT_SHADER,_);s.attachShader(g,w),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function I(L){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",G=s.getShaderInfoLog(w)||"",q=s.getShaderInfoLog(E)||"",H=F.trim(),Z=G.trim(),st=q.trim(),Y=!0,dt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,E);else{let pt=qf(s,w,"vertex"),nt=qf(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+H+`
`+pt+`
`+nt)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(Z===""||st==="")&&(dt=!1);dt&&(L.diagnostics={runnable:Y,programLog:H,vertexShader:{log:Z,prefix:m},fragmentShader:{log:st,prefix:p}})}s.deleteShader(w),s.deleteShader(E),D=new Sr(s,g),b=Ux(s,g)}let D;this.getUniforms=function(){return D===void 0&&I(this),D};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(g,wx)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ex++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=E,this}var qx=0,Oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Bh(t),e.set(t,n)),n}},Bh=class{constructor(t){this.id=qx++,this.code=t,this.usedTimes=0}};function Yx(i,t,e,n,s,r,o){let a=new jr,c=new Oh,l=new Set,f=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,u=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,y,L,F,G){let q=F.fog,H=G.geometry,Z=b.isMeshStandardMaterial?F.environment:null,st=(b.isMeshStandardMaterial?e:t).get(b.envMap||Z),Y=st&&st.mapping===Ro?st.image.height:null,dt=x[b.type];b.precision!==null&&(u=s.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));let pt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,nt=pt!==void 0?pt.length:0,$t=0;H.morphAttributes.position!==void 0&&($t=1),H.morphAttributes.normal!==void 0&&($t=2),H.morphAttributes.color!==void 0&&($t=3);let te,le,ne,K;if(dt){let xt=ai[dt];te=xt.vertexShader,le=xt.fragmentShader}else te=b.vertexShader,le=b.fragmentShader,c.update(b),ne=c.getVertexShaderID(b),K=c.getFragmentShaderID(b);let Q=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),Ut=G.isInstancedMesh===!0,Dt=G.isBatchedMesh===!0,ie=!!b.map,Fe=!!b.matcap,P=!!st,Se=!!b.aoMap,Wt=!!b.lightMap,Nt=!!b.bumpMap,At=!!b.normalMap,ge=!!b.displacementMap,Rt=!!b.emissiveMap,Vt=!!b.metalnessMap,Le=!!b.roughnessMap,Te=b.anisotropy>0,A=b.clearcoat>0,v=b.dispersion>0,V=b.iridescence>0,J=b.sheen>0,tt=b.transmission>0,$=Te&&!!b.anisotropyMap,Lt=A&&!!b.clearcoatMap,lt=A&&!!b.clearcoatNormalMap,It=A&&!!b.clearcoatRoughnessMap,Ct=V&&!!b.iridescenceMap,rt=V&&!!b.iridescenceThicknessMap,ht=J&&!!b.sheenColorMap,Ht=J&&!!b.sheenRoughnessMap,_t=!!b.specularMap,ut=!!b.specularColorMap,Yt=!!b.specularIntensityMap,N=tt&&!!b.transmissionMap,ot=tt&&!!b.thicknessMap,ft=!!b.gradientMap,wt=!!b.alphaMap,C=b.alphaTest>0,z=!!b.alphaHash,ct=!!b.extensions,vt=Ri;b.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(vt=i.toneMapping);let et={shaderID:dt,shaderType:b.type,shaderName:b.name,vertexShader:te,fragmentShader:le,defines:b.defines,customVertexShaderID:ne,customFragmentShaderID:K,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:Dt,batchingColor:Dt&&G._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&G.instanceColor!==null,instancingMorph:Ut&&G.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ps,alphaToCoverage:!!b.alphaToCoverage,map:ie,matcap:Fe,envMap:P,envMapMode:P&&st.mapping,envMapCubeUVHeight:Y,aoMap:Se,lightMap:Wt,bumpMap:Nt,normalMap:At,displacementMap:h&&ge,emissiveMap:Rt,normalMapObjectSpace:At&&b.normalMapType===xf,normalMapTangentSpace:At&&b.normalMapType===No,metalnessMap:Vt,roughnessMap:Le,anisotropy:Te,anisotropyMap:$,clearcoat:A,clearcoatMap:Lt,clearcoatNormalMap:lt,clearcoatRoughnessMap:It,dispersion:v,iridescence:V,iridescenceMap:Ct,iridescenceThicknessMap:rt,sheen:J,sheenColorMap:ht,sheenRoughnessMap:Ht,specularMap:_t,specularColorMap:ut,specularIntensityMap:Yt,transmission:tt,transmissionMap:N,thicknessMap:ot,gradientMap:ft,opaque:b.transparent===!1&&b.blending===fs&&b.alphaToCoverage===!1,alphaMap:wt,alphaTest:C,alphaHash:z,combine:b.combine,mapUv:ie&&g(b.map.channel),aoMapUv:Se&&g(b.aoMap.channel),lightMapUv:Wt&&g(b.lightMap.channel),bumpMapUv:Nt&&g(b.bumpMap.channel),normalMapUv:At&&g(b.normalMap.channel),displacementMapUv:ge&&g(b.displacementMap.channel),emissiveMapUv:Rt&&g(b.emissiveMap.channel),metalnessMapUv:Vt&&g(b.metalnessMap.channel),roughnessMapUv:Le&&g(b.roughnessMap.channel),anisotropyMapUv:$&&g(b.anisotropyMap.channel),clearcoatMapUv:Lt&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:lt&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&g(b.sheenRoughnessMap.channel),specularMapUv:_t&&g(b.specularMap.channel),specularColorMapUv:ut&&g(b.specularColorMap.channel),specularIntensityMapUv:Yt&&g(b.specularIntensityMap.channel),transmissionMapUv:N&&g(b.transmissionMap.channel),thicknessMapUv:ot&&g(b.thicknessMap.channel),alphaMapUv:wt&&g(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(At||Te),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!H.attributes.uv&&(ie||wt),fog:!!q,useFog:b.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:St,skinning:G.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:$t,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:vt,decodeVideoTexture:ie&&b.map.isVideoTexture===!0&&ce.getTransfer(b.map.colorSpace)===_e,decodeVideoTextureEmissive:Rt&&b.emissiveMap.isVideoTexture===!0&&ce.getTransfer(b.emissiveMap.colorSpace)===_e,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Oe,flipSided:b.side===Je,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ct&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&b.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function p(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)y.push(L),y.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(M(y,b),T(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function M(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function T(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let y=x[b.type],L;if(y){let F=ai[y];L=Cf.clone(F.uniforms)}else L=b.uniforms;return L}function w(b,y){let L;for(let F=0,G=f.length;F<G;F++){let q=f[F];if(q.cacheKey===y){L=q,++L.usedTimes;break}}return L===void 0&&(L=new Xx(i,y,b,r),f.push(L)),L}function E(b){if(--b.usedTimes===0){let y=f.indexOf(b);f[y]=f[f.length-1],f.pop(),b.destroy()}}function I(b){c.remove(b)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:w,releaseProgram:E,releaseShaderCache:I,programs:f,dispose:D}}function Zx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Jx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Kf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function jf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,h,u,x,g,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:h,material:u,groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=u,p.groupOrder=x,p.renderOrder=d.renderOrder,p.z=g,p.group=m),t++,p}function a(d,h,u,x,g,m){let p=o(d,h,u,x,g,m);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function c(d,h,u,x,g,m){let p=o(d,h,u,x,g,m);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,h){e.length>1&&e.sort(d||Jx),n.length>1&&n.sort(h||Kf),s.length>1&&s.sort(h||Kf)}function f(){for(let d=t,h=i.length;d<h;d++){let u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:f,sort:l}}function $x(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new jf,i.set(n,[o])):s>=r.length?(o=new jf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Kx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Xt};break;case"SpotLight":e={position:new R,direction:new R,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function jx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Qx=0;function t_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function e_(i){let t=new Kx,e=jx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);let s=new R,r=new we,o=new we;function a(l){let f=0,d=0,h=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let u=0,x=0,g=0,m=0,p=0,M=0,T=0,_=0,w=0,E=0,I=0;l.sort(t_);for(let b=0,y=l.length;b<y;b++){let L=l[b],F=L.color,G=L.intensity,q=L.distance,H=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=F.r*G,d+=F.g*G,h+=F.b*G;else if(L.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(L.sh.coefficients[Z],G);I++}else if(L.isDirectionalLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let st=L.shadow,Y=e.get(L);Y.shadowIntensity=st.intensity,Y.shadowBias=st.bias,Y.shadowNormalBias=st.normalBias,Y.shadowRadius=st.radius,Y.shadowMapSize=st.mapSize,n.directionalShadow[u]=Y,n.directionalShadowMap[u]=H,n.directionalShadowMatrix[u]=L.shadow.matrix,M++}n.directional[u]=Z,u++}else if(L.isSpotLight){let Z=t.get(L);Z.position.setFromMatrixPosition(L.matrixWorld),Z.color.copy(F).multiplyScalar(G),Z.distance=q,Z.coneCos=Math.cos(L.angle),Z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Z.decay=L.decay,n.spot[g]=Z;let st=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,st.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[g]=st.matrix,L.castShadow){let Y=e.get(L);Y.shadowIntensity=st.intensity,Y.shadowBias=st.bias,Y.shadowNormalBias=st.normalBias,Y.shadowRadius=st.radius,Y.shadowMapSize=st.mapSize,n.spotShadow[g]=Y,n.spotShadowMap[g]=H,_++}g++}else if(L.isRectAreaLight){let Z=t.get(L);Z.color.copy(F).multiplyScalar(G),Z.halfWidth.set(L.width*.5,0,0),Z.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=Z,m++}else if(L.isPointLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),Z.distance=L.distance,Z.decay=L.decay,L.castShadow){let st=L.shadow,Y=e.get(L);Y.shadowIntensity=st.intensity,Y.shadowBias=st.bias,Y.shadowNormalBias=st.normalBias,Y.shadowRadius=st.radius,Y.shadowMapSize=st.mapSize,Y.shadowCameraNear=st.camera.near,Y.shadowCameraFar=st.camera.far,n.pointShadow[x]=Y,n.pointShadowMap[x]=H,n.pointShadowMatrix[x]=L.shadow.matrix,T++}n.point[x]=Z,x++}else if(L.isHemisphereLight){let Z=t.get(L);Z.skyColor.copy(L.color).multiplyScalar(G),Z.groundColor.copy(L.groundColor).multiplyScalar(G),n.hemi[p]=Z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=h;let D=n.hash;(D.directionalLength!==u||D.pointLength!==x||D.spotLength!==g||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==M||D.numPointShadows!==T||D.numSpotShadows!==_||D.numSpotMaps!==w||D.numLightProbes!==I)&&(n.directional.length=u,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=_+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=I,D.directionalLength=u,D.pointLength=x,D.spotLength=g,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=M,D.numPointShadows=T,D.numSpotShadows=_,D.numSpotMaps=w,D.numLightProbes=I,n.version=Qx++)}function c(l,f){let d=0,h=0,u=0,x=0,g=0,m=f.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let T=l[p];if(T.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(T.isSpotLight){let _=n.spot[u];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(T.isRectAreaLight){let _=n.rectArea[x];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(T.width*.5,0,0),_.halfHeight.set(0,T.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),x++}else if(T.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(m),h++}else if(T.isHemisphereLight){let _=n.hemi[g];_.direction.setFromMatrixPosition(T.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function Qf(i){let t=new e_(i),e=[],n=[];function s(f){l.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function o(f){n.push(f)}function a(){t.setup(e)}function c(f){t.setupView(e,f)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function n_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Qf(i),t.set(s,[a])):r>=o.length?(a=new Qf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var i_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s_=`uniform sampler2D shadow_pass;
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
}`;function r_(i,t,e){let n=new lr,s=new bt,r=new bt,o=new xe,a=new Za({depthPacking:gf}),c=new Ja,l={},f=e.maxTextureSize,d={[Si]:Je,[Je]:Si,[Oe]:Oe},h=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:i_,fragmentShader:s_}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let x=new Ee;x.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ue(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ao;let p=this.type;this.render=function(E,I,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let b=i.getRenderTarget(),y=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ci),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let G=p!==si&&this.type===si,q=p===si&&this.type!==si;for(let H=0,Z=E.length;H<Z;H++){let st=E[H],Y=st.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let dt=Y.getFrameExtents();if(s.multiply(dt),r.copy(Y.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/dt.x),s.x=r.x*dt.x,Y.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/dt.y),s.y=r.y*dt.y,Y.mapSize.y=r.y)),Y.map===null||G===!0||q===!0){let nt=this.type!==si?{minFilter:pn,magFilter:pn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new ni(s.x,s.y,nt),Y.map.texture.name=st.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let pt=Y.getViewportCount();for(let nt=0;nt<pt;nt++){let $t=Y.getViewport(nt);o.set(r.x*$t.x,r.y*$t.y,r.x*$t.z,r.y*$t.w),F.viewport(o),Y.updateMatrices(st,nt),n=Y.getFrustum(),_(I,D,Y.camera,st,this.type)}Y.isPointLightShadow!==!0&&this.type===si&&M(Y,D),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,y,L)};function M(E,I){let D=t.update(g);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ni(s.x,s.y)),h.uniforms.shadow_pass.value=E.map.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(I,null,D,h,g,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(I,null,D,u,g,null)}function T(E,I,D,b){let y=null,L=D.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)y=L;else if(y=D.isPointLight===!0?c:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let F=y.uuid,G=I.uuid,q=l[F];q===void 0&&(q={},l[F]=q);let H=q[G];H===void 0&&(H=y.clone(),q[G]=H,I.addEventListener("dispose",w)),y=H}if(y.visible=I.visible,y.wireframe=I.wireframe,b===si?y.side=I.shadowSide!==null?I.shadowSide:I.side:y.side=I.shadowSide!==null?I.shadowSide:d[I.side],y.alphaMap=I.alphaMap,y.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,y.map=I.map,y.clipShadows=I.clipShadows,y.clippingPlanes=I.clippingPlanes,y.clipIntersection=I.clipIntersection,y.displacementMap=I.displacementMap,y.displacementScale=I.displacementScale,y.displacementBias=I.displacementBias,y.wireframeLinewidth=I.wireframeLinewidth,y.linewidth=I.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let F=i.properties.get(y);F.light=D}return y}function _(E,I,D,b,y){if(E.visible===!1)return;if(E.layers.test(I.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===si)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,E.matrixWorld);let G=t.update(E),q=E.material;if(Array.isArray(q)){let H=G.groups;for(let Z=0,st=H.length;Z<st;Z++){let Y=H[Z],dt=q[Y.materialIndex];if(dt&&dt.visible){let pt=T(E,dt,b,y);E.onBeforeShadow(i,E,I,D,G,pt,Y),i.renderBufferDirect(D,null,G,pt,E,Y),E.onAfterShadow(i,E,I,D,G,pt,Y)}}}else if(q.visible){let H=T(E,q,b,y);E.onBeforeShadow(i,E,I,D,G,H,null),i.renderBufferDirect(D,null,G,H,E,null),E.onAfterShadow(i,E,I,D,G,H,null)}}let F=E.children;for(let G=0,q=F.length;G<q;G++)_(F[G],I,D,b,y)}function w(E){E.target.removeEventListener("dispose",w);for(let D in l){let b=l[D],y=E.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var o_={[ac]:cc,[lc]:fc,[hc]:dc,[ds]:uc,[cc]:ac,[fc]:lc,[dc]:hc,[uc]:ds};function a_(i,t){function e(){let N=!1,ot=new xe,ft=null,wt=new xe(0,0,0,0);return{setMask:function(C){ft!==C&&!N&&(i.colorMask(C,C,C,C),ft=C)},setLocked:function(C){N=C},setClear:function(C,z,ct,vt,et){et===!0&&(C*=vt,z*=vt,ct*=vt),ot.set(C,z,ct,vt),wt.equals(ot)===!1&&(i.clearColor(C,z,ct,vt),wt.copy(ot))},reset:function(){N=!1,ft=null,wt.set(-1,0,0,0)}}}function n(){let N=!1,ot=!1,ft=null,wt=null,C=null;return{setReversed:function(z){if(ot!==z){let ct=t.get("EXT_clip_control");z?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT),ot=z;let vt=C;C=null,this.setClear(vt)}},getReversed:function(){return ot},setTest:function(z){z?Q(i.DEPTH_TEST):St(i.DEPTH_TEST)},setMask:function(z){ft!==z&&!N&&(i.depthMask(z),ft=z)},setFunc:function(z){if(ot&&(z=o_[z]),wt!==z){switch(z){case ac:i.depthFunc(i.NEVER);break;case cc:i.depthFunc(i.ALWAYS);break;case lc:i.depthFunc(i.LESS);break;case ds:i.depthFunc(i.LEQUAL);break;case hc:i.depthFunc(i.EQUAL);break;case uc:i.depthFunc(i.GEQUAL);break;case fc:i.depthFunc(i.GREATER);break;case dc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=z}},setLocked:function(z){N=z},setClear:function(z){C!==z&&(ot&&(z=1-z),i.clearDepth(z),C=z)},reset:function(){N=!1,ft=null,wt=null,C=null,ot=!1}}}function s(){let N=!1,ot=null,ft=null,wt=null,C=null,z=null,ct=null,vt=null,et=null;return{setTest:function(xt){N||(xt?Q(i.STENCIL_TEST):St(i.STENCIL_TEST))},setMask:function(xt){ot!==xt&&!N&&(i.stencilMask(xt),ot=xt)},setFunc:function(xt,Ft,fe){(ft!==xt||wt!==Ft||C!==fe)&&(i.stencilFunc(xt,Ft,fe),ft=xt,wt=Ft,C=fe)},setOp:function(xt,Ft,fe){(z!==xt||ct!==Ft||vt!==fe)&&(i.stencilOp(xt,Ft,fe),z=xt,ct=Ft,vt=fe)},setLocked:function(xt){N=xt},setClear:function(xt){et!==xt&&(i.clearStencil(xt),et=xt)},reset:function(){N=!1,ot=null,ft=null,wt=null,C=null,z=null,ct=null,vt=null,et=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,f={},d={},h=new WeakMap,u=[],x=null,g=!1,m=null,p=null,M=null,T=null,_=null,w=null,E=null,I=new Xt(0,0,0),D=0,b=!1,y=null,L=null,F=null,G=null,q=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,st=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(Y)[1]),Z=st>=1):Y.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),Z=st>=2);let dt=null,pt={},nt=i.getParameter(i.SCISSOR_BOX),$t=i.getParameter(i.VIEWPORT),te=new xe().fromArray(nt),le=new xe().fromArray($t);function ne(N,ot,ft,wt){let C=new Uint8Array(4),z=i.createTexture();i.bindTexture(N,z),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ct=0;ct<ft;ct++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,C):i.texImage2D(ot+ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,C);return z}let K={};K[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(ds),Nt(!1),At(ah),Q(i.CULL_FACE),Se(Ci);function Q(N){f[N]!==!0&&(i.enable(N),f[N]=!0)}function St(N){f[N]!==!1&&(i.disable(N),f[N]=!1)}function Ut(N,ot){return d[N]!==ot?(i.bindFramebuffer(N,ot),d[N]=ot,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ot),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function Dt(N,ot){let ft=u,wt=!1;if(N){ft=h.get(ot),ft===void 0&&(ft=[],h.set(ot,ft));let C=N.textures;if(ft.length!==C.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let z=0,ct=C.length;z<ct;z++)ft[z]=i.COLOR_ATTACHMENT0+z;ft.length=C.length,wt=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,wt=!0);wt&&i.drawBuffers(ft)}function ie(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let Fe={[Wi]:i.FUNC_ADD,[Vu]:i.FUNC_SUBTRACT,[Hu]:i.FUNC_REVERSE_SUBTRACT};Fe[Gu]=i.MIN,Fe[Wu]=i.MAX;let P={[Xu]:i.ZERO,[qu]:i.ONE,[Yu]:i.SRC_COLOR,[Ea]:i.SRC_ALPHA,[Qu]:i.SRC_ALPHA_SATURATE,[Ku]:i.DST_COLOR,[Ju]:i.DST_ALPHA,[Zu]:i.ONE_MINUS_SRC_COLOR,[Aa]:i.ONE_MINUS_SRC_ALPHA,[ju]:i.ONE_MINUS_DST_COLOR,[$u]:i.ONE_MINUS_DST_ALPHA,[tf]:i.CONSTANT_COLOR,[ef]:i.ONE_MINUS_CONSTANT_COLOR,[nf]:i.CONSTANT_ALPHA,[sf]:i.ONE_MINUS_CONSTANT_ALPHA};function Se(N,ot,ft,wt,C,z,ct,vt,et,xt){if(N===Ci){g===!0&&(St(i.BLEND),g=!1);return}if(g===!1&&(Q(i.BLEND),g=!0),N!==ku){if(N!==m||xt!==b){if((p!==Wi||_!==Wi)&&(i.blendEquation(i.FUNC_ADD),p=Wi,_=Wi),xt)switch(N){case fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vs:i.blendFunc(i.ONE,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ch:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,T=null,w=null,E=null,I.set(0,0,0),D=0,m=N,b=xt}return}C=C||ot,z=z||ft,ct=ct||wt,(ot!==p||C!==_)&&(i.blendEquationSeparate(Fe[ot],Fe[C]),p=ot,_=C),(ft!==M||wt!==T||z!==w||ct!==E)&&(i.blendFuncSeparate(P[ft],P[wt],P[z],P[ct]),M=ft,T=wt,w=z,E=ct),(vt.equals(I)===!1||et!==D)&&(i.blendColor(vt.r,vt.g,vt.b,et),I.copy(vt),D=et),m=N,b=!1}function Wt(N,ot){N.side===Oe?St(i.CULL_FACE):Q(i.CULL_FACE);let ft=N.side===Je;ot&&(ft=!ft),Nt(ft),N.blending===fs&&N.transparent===!1?Se(Ci):Se(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let wt=N.stencilWrite;a.setTest(wt),wt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Rt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):St(i.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(N){y!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),y=N)}function At(N){N!==Ou?(Q(i.CULL_FACE),N!==L&&(N===ah?i.cullFace(i.BACK):N===Bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):St(i.CULL_FACE),L=N}function ge(N){N!==F&&(Z&&i.lineWidth(N),F=N)}function Rt(N,ot,ft){N?(Q(i.POLYGON_OFFSET_FILL),(G!==ot||q!==ft)&&(i.polygonOffset(ot,ft),G=ot,q=ft)):St(i.POLYGON_OFFSET_FILL)}function Vt(N){N?Q(i.SCISSOR_TEST):St(i.SCISSOR_TEST)}function Le(N){N===void 0&&(N=i.TEXTURE0+H-1),dt!==N&&(i.activeTexture(N),dt=N)}function Te(N,ot,ft){ft===void 0&&(dt===null?ft=i.TEXTURE0+H-1:ft=dt);let wt=pt[ft];wt===void 0&&(wt={type:void 0,texture:void 0},pt[ft]=wt),(wt.type!==N||wt.texture!==ot)&&(dt!==ft&&(i.activeTexture(ft),dt=ft),i.bindTexture(N,ot||K[N]),wt.type=N,wt.texture=ot)}function A(){let N=pt[dt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Lt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function It(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ht(N){te.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),te.copy(N))}function Ht(N){le.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),le.copy(N))}function _t(N,ot){let ft=l.get(ot);ft===void 0&&(ft=new WeakMap,l.set(ot,ft));let wt=ft.get(N);wt===void 0&&(wt=i.getUniformBlockIndex(ot,N.name),ft.set(N,wt))}function ut(N,ot){let wt=l.get(ot).get(N);c.get(ot)!==wt&&(i.uniformBlockBinding(ot,wt,N.__bindingPointIndex),c.set(ot,wt))}function Yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},dt=null,pt={},d={},h=new WeakMap,u=[],x=null,g=!1,m=null,p=null,M=null,T=null,_=null,w=null,E=null,I=new Xt(0,0,0),D=0,b=!1,y=null,L=null,F=null,G=null,q=null,te.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:St,bindFramebuffer:Ut,drawBuffers:Dt,useProgram:ie,setBlending:Se,setMaterial:Wt,setFlipSided:Nt,setCullFace:At,setLineWidth:ge,setPolygonOffset:Rt,setScissorTest:Vt,activeTexture:Le,bindTexture:Te,unbindTexture:A,compressedTexImage2D:v,compressedTexImage3D:V,texImage2D:Ct,texImage3D:rt,updateUBOMapping:_t,uniformBlockBinding:ut,texStorage2D:lt,texStorage3D:It,texSubImage2D:J,texSubImage3D:tt,compressedTexSubImage2D:$,compressedTexSubImage3D:Lt,scissor:ht,viewport:Ht,reset:Yt}}function c_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new bt,f=new WeakMap,d,h=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,v){return u?new OffscreenCanvas(A,v):sr("canvas")}function g(A,v,V){let J=1,tt=Te(A);if((tt.width>V||tt.height>V)&&(J=V/Math.max(tt.width,tt.height)),J<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let $=Math.floor(J*tt.width),Lt=Math.floor(J*tt.height);d===void 0&&(d=x($,Lt));let lt=v?x($,Lt):d;return lt.width=$,lt.height=Lt,lt.getContext("2d").drawImage(A,0,0,$,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+$+"x"+Lt+")."),lt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(A,v,V,J,tt=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let $=v;if(v===i.RED&&(V===i.FLOAT&&($=i.R32F),V===i.HALF_FLOAT&&($=i.R16F),V===i.UNSIGNED_BYTE&&($=i.R8)),v===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.R8UI),V===i.UNSIGNED_SHORT&&($=i.R16UI),V===i.UNSIGNED_INT&&($=i.R32UI),V===i.BYTE&&($=i.R8I),V===i.SHORT&&($=i.R16I),V===i.INT&&($=i.R32I)),v===i.RG&&(V===i.FLOAT&&($=i.RG32F),V===i.HALF_FLOAT&&($=i.RG16F),V===i.UNSIGNED_BYTE&&($=i.RG8)),v===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.RG8UI),V===i.UNSIGNED_SHORT&&($=i.RG16UI),V===i.UNSIGNED_INT&&($=i.RG32UI),V===i.BYTE&&($=i.RG8I),V===i.SHORT&&($=i.RG16I),V===i.INT&&($=i.RG32I)),v===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.RGB8UI),V===i.UNSIGNED_SHORT&&($=i.RGB16UI),V===i.UNSIGNED_INT&&($=i.RGB32UI),V===i.BYTE&&($=i.RGB8I),V===i.SHORT&&($=i.RGB16I),V===i.INT&&($=i.RGB32I)),v===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.RGBA8UI),V===i.UNSIGNED_SHORT&&($=i.RGBA16UI),V===i.UNSIGNED_INT&&($=i.RGBA32UI),V===i.BYTE&&($=i.RGBA8I),V===i.SHORT&&($=i.RGBA16I),V===i.INT&&($=i.RGBA32I)),v===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),v===i.RGBA){let Lt=tt?Zr:ce.getTransfer(J);V===i.FLOAT&&($=i.RGBA32F),V===i.HALF_FLOAT&&($=i.RGBA16F),V===i.UNSIGNED_BYTE&&($=Lt===_e?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(A,v){let V;return A?v===null||v===$i||v===vr?V=i.DEPTH24_STENCIL8:v===oi?V=i.DEPTH32F_STENCIL8:v===xr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===$i||v===vr?V=i.DEPTH_COMPONENT24:v===oi?V=i.DEPTH_COMPONENT32F:v===xr&&(V=i.DEPTH_COMPONENT16),V}function w(A,v){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==pn&&A.minFilter!==Tn?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function E(A){let v=A.target;v.removeEventListener("dispose",E),D(v),v.isVideoTexture&&f.delete(v)}function I(A){let v=A.target;v.removeEventListener("dispose",I),y(v)}function D(A){let v=n.get(A);if(v.__webglInit===void 0)return;let V=A.source,J=h.get(V);if(J){let tt=J[v.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&b(A),Object.keys(J).length===0&&h.delete(V)}n.remove(A)}function b(A){let v=n.get(A);i.deleteTexture(v.__webglTexture);let V=A.source,J=h.get(V);delete J[v.__cacheKey],o.memory.textures--}function y(A){let v=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let tt=0;tt<v.__webglFramebuffer[J].length;tt++)i.deleteFramebuffer(v.__webglFramebuffer[J][tt]);else i.deleteFramebuffer(v.__webglFramebuffer[J]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)i.deleteFramebuffer(v.__webglFramebuffer[J]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let J=0;J<v.__webglColorRenderbuffer.length;J++)v.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let V=A.textures;for(let J=0,tt=V.length;J<tt;J++){let $=n.get(V[J]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(V[J])}n.remove(A)}let L=0;function F(){L=0}function G(){let A=L;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),L+=1,A}function q(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function H(A,v){let V=n.get(A);if(A.isVideoTexture&&Vt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){let J=A.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(V,A,v);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+v)}function Z(A,v){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){K(V,A,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+v)}function st(A,v){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){K(V,A,v);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+v)}function Y(A,v){let V=n.get(A);if(A.version>0&&V.__version!==A.version){Q(V,A,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+v)}let dt={[Xi]:i.REPEAT,[Hi]:i.CLAMP_TO_EDGE,[Ca]:i.MIRRORED_REPEAT},pt={[pn]:i.NEAREST,[pf]:i.NEAREST_MIPMAP_NEAREST,[Io]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[gc]:i.LINEAR_MIPMAP_NEAREST,[ri]:i.LINEAR_MIPMAP_LINEAR},nt={[_f]:i.NEVER,[Tf]:i.ALWAYS,[vf]:i.LESS,[vh]:i.LEQUAL,[yf]:i.EQUAL,[Sf]:i.GEQUAL,[Mf]:i.GREATER,[bf]:i.NOTEQUAL};function $t(A,v){if(v.type===oi&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Tn||v.magFilter===gc||v.magFilter===Io||v.magFilter===ri||v.minFilter===Tn||v.minFilter===gc||v.minFilter===Io||v.minFilter===ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,dt[v.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,dt[v.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,dt[v.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,pt[v.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,pt[v.minFilter]),v.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,nt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===pn||v.minFilter!==Io&&v.minFilter!==ri||v.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function te(A,v){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",E));let J=v.source,tt=h.get(J);tt===void 0&&(tt={},h.set(J,tt));let $=q(v);if($!==A.__cacheKey){tt[$]===void 0&&(tt[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),tt[$].usedTimes++;let Lt=tt[A.__cacheKey];Lt!==void 0&&(tt[A.__cacheKey].usedTimes--,Lt.usedTimes===0&&b(v)),A.__cacheKey=$,A.__webglTexture=tt[$].texture}return V}function le(A,v,V){return Math.floor(Math.floor(A/V)/v)}function ne(A,v,V,J){let $=A.updateRanges;if($.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,V,J,v.data);else{$.sort((rt,ht)=>rt.start-ht.start);let Lt=0;for(let rt=1;rt<$.length;rt++){let ht=$[Lt],Ht=$[rt],_t=ht.start+ht.count,ut=le(Ht.start,v.width,4),Yt=le(ht.start,v.width,4);Ht.start<=_t+1&&ut===Yt&&le(Ht.start+Ht.count-1,v.width,4)===ut?ht.count=Math.max(ht.count,Ht.start+Ht.count-ht.start):(++Lt,$[Lt]=Ht)}$.length=Lt+1;let lt=i.getParameter(i.UNPACK_ROW_LENGTH),It=i.getParameter(i.UNPACK_SKIP_PIXELS),Ct=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let rt=0,ht=$.length;rt<ht;rt++){let Ht=$[rt],_t=Math.floor(Ht.start/4),ut=Math.ceil(Ht.count/4),Yt=_t%v.width,N=Math.floor(_t/v.width),ot=ut,ft=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Yt),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),e.texSubImage2D(i.TEXTURE_2D,0,Yt,N,ot,ft,V,J,v.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,lt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,It),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function K(A,v,V){let J=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(J=i.TEXTURE_3D);let tt=te(A,v),$=v.source;e.bindTexture(J,A.__webglTexture,i.TEXTURE0+V);let Lt=n.get($);if($.version!==Lt.__version||tt===!0){e.activeTexture(i.TEXTURE0+V);let lt=ce.getPrimaries(ce.workingColorSpace),It=v.colorSpace===Ii?null:ce.getPrimaries(v.colorSpace),Ct=v.colorSpace===Ii||lt===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let rt=g(v.image,!1,s.maxTextureSize);rt=Le(v,rt);let ht=r.convert(v.format,v.colorSpace),Ht=r.convert(v.type),_t=T(v.internalFormat,ht,Ht,v.colorSpace,v.isVideoTexture);$t(J,v);let ut,Yt=v.mipmaps,N=v.isVideoTexture!==!0,ot=Lt.__version===void 0||tt===!0,ft=$.dataReady,wt=w(v,rt);if(v.isDepthTexture)_t=_(v.format===yr,v.type),ot&&(N?e.texStorage2D(i.TEXTURE_2D,1,_t,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,_t,rt.width,rt.height,0,ht,Ht,null));else if(v.isDataTexture)if(Yt.length>0){N&&ot&&e.texStorage2D(i.TEXTURE_2D,wt,_t,Yt[0].width,Yt[0].height);for(let C=0,z=Yt.length;C<z;C++)ut=Yt[C],N?ft&&e.texSubImage2D(i.TEXTURE_2D,C,0,0,ut.width,ut.height,ht,Ht,ut.data):e.texImage2D(i.TEXTURE_2D,C,_t,ut.width,ut.height,0,ht,Ht,ut.data);v.generateMipmaps=!1}else N?(ot&&e.texStorage2D(i.TEXTURE_2D,wt,_t,rt.width,rt.height),ft&&ne(v,rt,ht,Ht)):e.texImage2D(i.TEXTURE_2D,0,_t,rt.width,rt.height,0,ht,Ht,rt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){N&&ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,_t,Yt[0].width,Yt[0].height,rt.depth);for(let C=0,z=Yt.length;C<z;C++)if(ut=Yt[C],v.format!==Bn)if(ht!==null)if(N){if(ft)if(v.layerUpdates.size>0){let ct=Eh(ut.width,ut.height,v.format,v.type);for(let vt of v.layerUpdates){let et=ut.data.subarray(vt*ct/ut.data.BYTES_PER_ELEMENT,(vt+1)*ct/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,C,0,0,vt,ut.width,ut.height,1,ht,et)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,C,0,0,0,ut.width,ut.height,rt.depth,ht,ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,C,_t,ut.width,ut.height,rt.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,C,0,0,0,ut.width,ut.height,rt.depth,ht,Ht,ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,C,_t,ut.width,ut.height,rt.depth,0,ht,Ht,ut.data)}else{N&&ot&&e.texStorage2D(i.TEXTURE_2D,wt,_t,Yt[0].width,Yt[0].height);for(let C=0,z=Yt.length;C<z;C++)ut=Yt[C],v.format!==Bn?ht!==null?N?ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,C,0,0,ut.width,ut.height,ht,ut.data):e.compressedTexImage2D(i.TEXTURE_2D,C,_t,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ft&&e.texSubImage2D(i.TEXTURE_2D,C,0,0,ut.width,ut.height,ht,Ht,ut.data):e.texImage2D(i.TEXTURE_2D,C,_t,ut.width,ut.height,0,ht,Ht,ut.data)}else if(v.isDataArrayTexture)if(N){if(ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,_t,rt.width,rt.height,rt.depth),ft)if(v.layerUpdates.size>0){let C=Eh(rt.width,rt.height,v.format,v.type);for(let z of v.layerUpdates){let ct=rt.data.subarray(z*C/rt.data.BYTES_PER_ELEMENT,(z+1)*C/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,z,rt.width,rt.height,1,ht,Ht,ct)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,ht,Ht,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,_t,rt.width,rt.height,rt.depth,0,ht,Ht,rt.data);else if(v.isData3DTexture)N?(ot&&e.texStorage3D(i.TEXTURE_3D,wt,_t,rt.width,rt.height,rt.depth),ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,ht,Ht,rt.data)):e.texImage3D(i.TEXTURE_3D,0,_t,rt.width,rt.height,rt.depth,0,ht,Ht,rt.data);else if(v.isFramebufferTexture){if(ot)if(N)e.texStorage2D(i.TEXTURE_2D,wt,_t,rt.width,rt.height);else{let C=rt.width,z=rt.height;for(let ct=0;ct<wt;ct++)e.texImage2D(i.TEXTURE_2D,ct,_t,C,z,0,ht,Ht,null),C>>=1,z>>=1}}else if(Yt.length>0){if(N&&ot){let C=Te(Yt[0]);e.texStorage2D(i.TEXTURE_2D,wt,_t,C.width,C.height)}for(let C=0,z=Yt.length;C<z;C++)ut=Yt[C],N?ft&&e.texSubImage2D(i.TEXTURE_2D,C,0,0,ht,Ht,ut):e.texImage2D(i.TEXTURE_2D,C,_t,ht,Ht,ut);v.generateMipmaps=!1}else if(N){if(ot){let C=Te(rt);e.texStorage2D(i.TEXTURE_2D,wt,_t,C.width,C.height)}ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,Ht,rt)}else e.texImage2D(i.TEXTURE_2D,0,_t,ht,Ht,rt);m(v)&&p(J),Lt.__version=$.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Q(A,v,V){if(v.image.length!==6)return;let J=te(A,v),tt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+V);let $=n.get(tt);if(tt.version!==$.__version||J===!0){e.activeTexture(i.TEXTURE0+V);let Lt=ce.getPrimaries(ce.workingColorSpace),lt=v.colorSpace===Ii?null:ce.getPrimaries(v.colorSpace),It=v.colorSpace===Ii||Lt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let Ct=v.isCompressedTexture||v.image[0].isCompressedTexture,rt=v.image[0]&&v.image[0].isDataTexture,ht=[];for(let z=0;z<6;z++)!Ct&&!rt?ht[z]=g(v.image[z],!0,s.maxCubemapSize):ht[z]=rt?v.image[z].image:v.image[z],ht[z]=Le(v,ht[z]);let Ht=ht[0],_t=r.convert(v.format,v.colorSpace),ut=r.convert(v.type),Yt=T(v.internalFormat,_t,ut,v.colorSpace),N=v.isVideoTexture!==!0,ot=$.__version===void 0||J===!0,ft=tt.dataReady,wt=w(v,Ht);$t(i.TEXTURE_CUBE_MAP,v);let C;if(Ct){N&&ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,Yt,Ht.width,Ht.height);for(let z=0;z<6;z++){C=ht[z].mipmaps;for(let ct=0;ct<C.length;ct++){let vt=C[ct];v.format!==Bn?_t!==null?N?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,ct,0,0,vt.width,vt.height,_t,vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,ct,Yt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,ct,0,0,vt.width,vt.height,_t,ut,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,ct,Yt,vt.width,vt.height,0,_t,ut,vt.data)}}}else{if(C=v.mipmaps,N&&ot){C.length>0&&wt++;let z=Te(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,Yt,z.width,z.height)}for(let z=0;z<6;z++)if(rt){N?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,ht[z].width,ht[z].height,_t,ut,ht[z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,Yt,ht[z].width,ht[z].height,0,_t,ut,ht[z].data);for(let ct=0;ct<C.length;ct++){let et=C[ct].image[z].image;N?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,ct+1,0,0,et.width,et.height,_t,ut,et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,ct+1,Yt,et.width,et.height,0,_t,ut,et.data)}}else{N?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,_t,ut,ht[z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,Yt,_t,ut,ht[z]);for(let ct=0;ct<C.length;ct++){let vt=C[ct];N?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,ct+1,0,0,_t,ut,vt.image[z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,ct+1,Yt,_t,ut,vt.image[z])}}}m(v)&&p(i.TEXTURE_CUBE_MAP),$.__version=tt.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function St(A,v,V,J,tt,$){let Lt=r.convert(V.format,V.colorSpace),lt=r.convert(V.type),It=T(V.internalFormat,Lt,lt,V.colorSpace),Ct=n.get(v),rt=n.get(V);if(rt.__renderTarget=v,!Ct.__hasExternalTextures){let ht=Math.max(1,v.width>>$),Ht=Math.max(1,v.height>>$);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,$,It,ht,Ht,v.depth,0,Lt,lt,null):e.texImage2D(tt,$,It,ht,Ht,0,Lt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),Rt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,tt,rt.__webglTexture,0,ge(v)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,tt,rt.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(A,v,V){if(i.bindRenderbuffer(i.RENDERBUFFER,A),v.depthBuffer){let J=v.depthTexture,tt=J&&J.isDepthTexture?J.type:null,$=_(v.stencilBuffer,tt),Lt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=ge(v);Rt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,$,v.width,v.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,$,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,$,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,A)}else{let J=v.textures;for(let tt=0;tt<J.length;tt++){let $=J[tt],Lt=r.convert($.format,$.colorSpace),lt=r.convert($.type),It=T($.internalFormat,Lt,lt,$.colorSpace),Ct=ge(v);V&&Rt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,It,v.width,v.height):Rt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,It,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,It,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(A,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(v.depthTexture);J.__renderTarget=v,(!J.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),H(v.depthTexture,0);let tt=J.__webglTexture,$=ge(v);if(v.depthTexture.format===ir)Rt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(v.depthTexture.format===yr)Rt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function ie(A){let v=n.get(A),V=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let J=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),J){let tt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,J.removeEventListener("dispose",tt)};J.addEventListener("dispose",tt),v.__depthDisposeCallback=tt}v.__boundDepthTexture=J}if(A.depthTexture&&!v.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let J=A.texture.mipmaps;J&&J.length>0?Dt(v.__webglFramebuffer[0],A):Dt(v.__webglFramebuffer,A)}else if(V){v.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[J]),v.__webglDepthbuffer[J]===void 0)v.__webglDepthbuffer[J]=i.createRenderbuffer(),Ut(v.__webglDepthbuffer[J],A,!1);else{let tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=v.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,$)}}else{let J=A.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ut(v.__webglDepthbuffer,A,!1);else{let tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,$)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(A,v,V){let J=n.get(A);v!==void 0&&St(J.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&ie(A)}function P(A){let v=A.texture,V=n.get(A),J=n.get(v);A.addEventListener("dispose",I);let tt=A.textures,$=A.isWebGLCubeRenderTarget===!0,Lt=tt.length>1;if(Lt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=v.version,o.memory.textures++),$){V.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer[lt]=[];for(let It=0;It<v.mipmaps.length;It++)V.__webglFramebuffer[lt][It]=i.createFramebuffer()}else V.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer=[];for(let lt=0;lt<v.mipmaps.length;lt++)V.__webglFramebuffer[lt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let lt=0,It=tt.length;lt<It;lt++){let Ct=n.get(tt[lt]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&Rt(A)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let lt=0;lt<tt.length;lt++){let It=tt[lt];V.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[lt]);let Ct=r.convert(It.format,It.colorSpace),rt=r.convert(It.type),ht=T(It.internalFormat,Ct,rt,It.colorSpace,A.isXRRenderTarget===!0),Ht=ge(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,ht,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,V.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ut(V.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),$t(i.TEXTURE_CUBE_MAP,v);for(let lt=0;lt<6;lt++)if(v.mipmaps&&v.mipmaps.length>0)for(let It=0;It<v.mipmaps.length;It++)St(V.__webglFramebuffer[lt][It],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,It);else St(V.__webglFramebuffer[lt],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(v)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let lt=0,It=tt.length;lt<It;lt++){let Ct=tt[lt],rt=n.get(Ct),ht=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ht=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,rt.__webglTexture),$t(ht,Ct),St(V.__webglFramebuffer,A,Ct,i.COLOR_ATTACHMENT0+lt,ht,0),m(Ct)&&p(ht)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(lt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,J.__webglTexture),$t(lt,v),v.mipmaps&&v.mipmaps.length>0)for(let It=0;It<v.mipmaps.length;It++)St(V.__webglFramebuffer[It],A,v,i.COLOR_ATTACHMENT0,lt,It);else St(V.__webglFramebuffer,A,v,i.COLOR_ATTACHMENT0,lt,0);m(v)&&p(lt),e.unbindTexture()}A.depthBuffer&&ie(A)}function Se(A){let v=A.textures;for(let V=0,J=v.length;V<J;V++){let tt=v[V];if(m(tt)){let $=M(A),Lt=n.get(tt).__webglTexture;e.bindTexture($,Lt),p($),e.unbindTexture()}}}let Wt=[],Nt=[];function At(A){if(A.samples>0){if(Rt(A)===!1){let v=A.textures,V=A.width,J=A.height,tt=i.COLOR_BUFFER_BIT,$=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(A),lt=v.length>1;if(lt)for(let Ct=0;Ct<v.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);let It=A.texture.mipmaps;It&&It.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Ct=0;Ct<v.length;Ct++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Ct]);let rt=n.get(v[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,V,J,0,0,V,J,tt,i.NEAREST),c===!0&&(Wt.length=0,Nt.length=0,Wt.push(i.COLOR_ATTACHMENT0+Ct),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Wt.push($),Nt.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Nt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let Ct=0;Ct<v.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Ct]);let rt=n.get(v[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let v=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ge(A){return Math.min(s.maxSamples,A.samples)}function Rt(A){let v=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Vt(A){let v=o.render.frame;f.get(A)!==v&&(f.set(A,v),A.update())}function Le(A,v){let V=A.colorSpace,J=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==ps&&V!==Ii&&(ce.getTransfer(V)===_e?(J!==Bn||tt!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),v}function Te(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=F,this.setTexture2D=H,this.setTexture2DArray=Z,this.setTexture3D=st,this.setTextureCube=Y,this.rebindTextures=Fe,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Rt}function l_(i,t){function e(n,s=Ii){let r,o=ce.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===_c)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===dh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ph)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uh)return i.BYTE;if(n===fh)return i.SHORT;if(n===xr)return i.UNSIGNED_SHORT;if(n===xc)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===_r)return i.HALF_FLOAT;if(n===mh)return i.ALPHA;if(n===gh)return i.RGB;if(n===Bn)return i.RGBA;if(n===ir)return i.DEPTH_COMPONENT;if(n===yr)return i.DEPTH_STENCIL;if(n===xh)return i.RED;if(n===yc)return i.RED_INTEGER;if(n===_h)return i.RG;if(n===Mc)return i.RG_INTEGER;if(n===bc)return i.RGBA_INTEGER;if(n===Po||n===Do||n===Lo||n===Uo)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sc||n===Tc||n===wc||n===Ec)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ac||n===Cc||n===Rc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ac||n===Cc)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ic||n===Pc||n===Dc||n===Lc||n===Uc||n===Nc||n===Fc||n===Oc||n===Bc||n===zc||n===kc||n===Vc||n===Hc||n===Gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ic)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wc||n===Xc||n===qc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wc)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yc||n===Zc||n===Jc||n===$c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var h_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u_=`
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

}`,zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ho(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ln({vertexShader:h_,fragmentShader:u_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kh=class extends Ti{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,d=null,h=null,u=null,x=null,g=typeof XRWebGLBinding<"u",m=new zh,p={},M=e.getContextAttributes(),T=null,_=null,w=[],E=[],I=new bt,D=null,b=new Ze;b.viewport=new xe;let y=new Ze;y.viewport=new xe;let L=[b,y],F=new oc,G=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Q=w[K];return Q===void 0&&(Q=new ar,w[K]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(K){let Q=w[K];return Q===void 0&&(Q=new ar,w[K]=Q),Q.getGripSpace()},this.getHand=function(K){let Q=w[K];return Q===void 0&&(Q=new ar,w[K]=Q),Q.getHandSpace()};function H(K){let Q=E.indexOf(K.inputSource);if(Q===-1)return;let St=w[Q];St!==void 0&&(St.update(K.inputSource,K.frame,l||o),St.dispatchEvent({type:K.type,data:K.inputSource}))}function Z(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",st);for(let K=0;K<w.length;K++){let Q=E[K];Q!==null&&(E[K]=null,w[K].disconnect(Q))}G=null,q=null,m.reset();for(let K in p)delete p[K];t.setRenderTarget(T),u=null,h=null,d=null,s=null,_=null,ne.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",st),M.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(I),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Ut=null,Dt=null;M.depth&&(Dt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=M.stencil?yr:ir,Ut=M.stencil?vr:$i);let ie={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ie),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new ni(h.textureWidth,h.textureHeight,{format:Bn,type:Zn,depthTexture:new lo(h.textureWidth,h.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let St={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new ni(u.framebufferWidth,u.framebufferHeight,{format:Bn,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function st(K){for(let Q=0;Q<K.removed.length;Q++){let St=K.removed[Q],Ut=E.indexOf(St);Ut>=0&&(E[Ut]=null,w[Ut].disconnect(St))}for(let Q=0;Q<K.added.length;Q++){let St=K.added[Q],Ut=E.indexOf(St);if(Ut===-1){for(let ie=0;ie<w.length;ie++)if(ie>=E.length){E.push(St),Ut=ie;break}else if(E[ie]===null){E[ie]=St,Ut=ie;break}if(Ut===-1)break}let Dt=w[Ut];Dt&&Dt.connect(St)}}let Y=new R,dt=new R;function pt(K,Q,St){Y.setFromMatrixPosition(Q.matrixWorld),dt.setFromMatrixPosition(St.matrixWorld);let Ut=Y.distanceTo(dt),Dt=Q.projectionMatrix.elements,ie=St.projectionMatrix.elements,Fe=Dt[14]/(Dt[10]-1),P=Dt[14]/(Dt[10]+1),Se=(Dt[9]+1)/Dt[5],Wt=(Dt[9]-1)/Dt[5],Nt=(Dt[8]-1)/Dt[0],At=(ie[8]+1)/ie[0],ge=Fe*Nt,Rt=Fe*At,Vt=Ut/(-Nt+At),Le=Vt*-Nt;if(Q.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Le),K.translateZ(Vt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Dt[10]===-1)K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Te=Fe+Vt,A=P+Vt,v=ge-Le,V=Rt+(Ut-Le),J=Se*P/A*Te,tt=Wt*P/A*Te;K.projectionMatrix.makePerspective(v,V,J,tt,Te,A),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function nt(K,Q){Q===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Q.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let Q=K.near,St=K.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(St=m.depthFar)),F.near=y.near=b.near=Q,F.far=y.far=b.far=St,(G!==F.near||q!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),G=F.near,q=F.far),F.layers.mask=K.layers.mask|6,b.layers.mask=F.layers.mask&3,y.layers.mask=F.layers.mask&5;let Ut=K.parent,Dt=F.cameras;nt(F,Ut);for(let ie=0;ie<Dt.length;ie++)nt(Dt[ie],Ut);Dt.length===2?pt(F,b,y):F.projectionMatrix.copy(b.projectionMatrix),$t(K,F,Ut)};function $t(K,Q,St){St===null?K.matrix.copy(Q.matrixWorld):(K.matrix.copy(St.matrixWorld),K.matrix.invert(),K.matrix.multiply(Q.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Pa*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&u===null))return c},this.setFoveation=function(K){c=K,h!==null&&(h.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(K){return p[K]};let te=null;function le(K,Q){if(f=Q.getViewerPose(l||o),x=Q,f!==null){let St=f.views;u!==null&&(t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_));let Ut=!1;St.length!==F.cameras.length&&(F.cameras.length=0,Ut=!0);for(let P=0;P<St.length;P++){let Se=St[P],Wt=null;if(u!==null)Wt=u.getViewport(Se);else{let At=d.getViewSubImage(h,Se);Wt=At.viewport,P===0&&(t.setRenderTargetTextures(_,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(_))}let Nt=L[P];Nt===void 0&&(Nt=new Ze,Nt.layers.enable(P),Nt.viewport=new xe,L[P]=Nt),Nt.matrix.fromArray(Se.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(Se.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),P===0&&(F.matrix.copy(Nt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ut===!0&&F.cameras.push(Nt)}let Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){d=n.getBinding();let P=d.getDepthInformation(St[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(Dt&&Dt.includes("camera-access")&&g){t.state.unbindTexture(),d=n.getBinding();for(let P=0;P<St.length;P++){let Se=St[P].camera;if(Se){let Wt=p[Se];Wt||(Wt=new ho,p[Se]=Wt);let Nt=d.getCameraImage(Se);Wt.sourceTexture=Nt}}}}for(let St=0;St<w.length;St++){let Ut=E[St],Dt=w[St];Ut!==null&&Dt!==void 0&&Dt.update(Ut,Q,l||o)}te&&te(K,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),x=null}let ne=new td;ne.setAnimationLoop(le),this.setAnimationLoop=function(K){te=K},this.dispose=function(){}}},Ts=new wn,f_=new we;function d_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,bh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,T,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),f(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&u(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,T):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),T=M.envMap,_=M.envMapRotation;T&&(m.envMap.value=T,Ts.copy(_),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),m.envMapRotation.value.setFromMatrix4(f_.makeRotationFromEuler(Ts)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=T*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,T){let _=T.program;n.uniformBlockBinding(M,_)}function l(M,T){let _=s[M.id];_===void 0&&(x(M),_=f(M),s[M.id]=_,M.addEventListener("dispose",m));let w=T.program;n.updateUBOMapping(M,w);let E=t.render.frame;r[M.id]!==E&&(h(M),r[M.id]=E)}function f(M){let T=d();M.__bindingPointIndex=T;let _=i.createBuffer(),w=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,_),_}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){let T=s[M.id],_=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let E=0,I=_.length;E<I;E++){let D=Array.isArray(_[E])?_[E]:[_[E]];for(let b=0,y=D.length;b<y;b++){let L=D[b];if(u(L,E,b,w)===!0){let F=L.__offset,G=Array.isArray(L.value)?L.value:[L.value],q=0;for(let H=0;H<G.length;H++){let Z=G[H],st=g(Z);typeof Z=="number"||typeof Z=="boolean"?(L.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,F+q,L.__data)):Z.isMatrix3?(L.__data[0]=Z.elements[0],L.__data[1]=Z.elements[1],L.__data[2]=Z.elements[2],L.__data[3]=0,L.__data[4]=Z.elements[3],L.__data[5]=Z.elements[4],L.__data[6]=Z.elements[5],L.__data[7]=0,L.__data[8]=Z.elements[6],L.__data[9]=Z.elements[7],L.__data[10]=Z.elements[8],L.__data[11]=0):(Z.toArray(L.__data,q),q+=st.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,T,_,w){let E=M.value,I=T+"_"+_;if(w[I]===void 0)return typeof E=="number"||typeof E=="boolean"?w[I]=E:w[I]=E.clone(),!0;{let D=w[I];if(typeof E=="number"||typeof E=="boolean"){if(D!==E)return w[I]=E,!0}else if(D.equals(E)===!1)return D.copy(E),!0}return!1}function x(M){let T=M.uniforms,_=0,w=16;for(let I=0,D=T.length;I<D;I++){let b=Array.isArray(T[I])?T[I]:[T[I]];for(let y=0,L=b.length;y<L;y++){let F=b[y],G=Array.isArray(F.value)?F.value:[F.value];for(let q=0,H=G.length;q<H;q++){let Z=G[q],st=g(Z),Y=_%w,dt=Y%st.boundary,pt=Y+dt;_+=dt,pt!==0&&w-pt<st.storage&&(_+=w-pt),F.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=st.storage}}}let E=_%w;return E>0&&(_+=w-E),M.__size=_,M.__cache={},this}function g(M){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=48,T.storage=48):M.isMatrix4?(T.boundary=64,T.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),T}function m(M){let T=M.target;T.removeEventListener("dispose",m);let _=o.indexOf(T.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var el=class{constructor(t={}){let{canvas:e=wf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let x=new Uint32Array(4),g=new Int32Array(4),m=null,p=null,M=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,w=!1;this._outputColorSpace=cn;let E=0,I=0,D=null,b=-1,y=null,L=new xe,F=new xe,G=null,q=new Xt(0),H=0,Z=e.width,st=e.height,Y=1,dt=null,pt=null,nt=new xe(0,0,Z,st),$t=new xe(0,0,Z,st),te=!1,le=new lr,ne=!1,K=!1,Q=new we,St=new R,Ut=new xe,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function Fe(){return D===null?Y:1}let P=n;function Se(S,O){return e.getContext(S,O)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",C,!1),P===null){let O="webgl2";if(P=Se(O,S),P===null)throw Se(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Wt,Nt,At,ge,Rt,Vt,Le,Te,A,v,V,J,tt,$,Lt,lt,It,Ct,rt,ht,Ht,_t,ut,Yt;function N(){Wt=new Dg(P),Wt.init(),_t=new l_(P,Wt),Nt=new wg(P,Wt,t,_t),At=new a_(P,Wt),Nt.reversedDepthBuffer&&h&&At.buffers.depth.setReversed(!0),ge=new Ng(P),Rt=new Zx,Vt=new c_(P,Wt,At,Rt,Nt,_t,ge),Le=new Ag(_),Te=new Pg(_),A=new Vp(P),ut=new Sg(P,A),v=new Lg(P,A,ge,ut),V=new Og(P,v,A,ge),rt=new Fg(P,Nt,Vt),lt=new Eg(Rt),J=new Yx(_,Le,Te,Wt,Nt,ut,lt),tt=new d_(_,Rt),$=new $x,Lt=new n_(Wt),Ct=new bg(_,Le,Te,At,V,u,c),It=new r_(_,V,Nt),Yt=new p_(P,ge,Nt,At),ht=new Tg(P,Wt,ge),Ht=new Ug(P,Wt,ge),ge.programs=J.programs,_.capabilities=Nt,_.extensions=Wt,_.properties=Rt,_.renderLists=$,_.shadowMap=It,_.state=At,_.info=ge}N();let ot=new kh(_,P);this.xr=ot,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let S=Wt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Wt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(S){S!==void 0&&(Y=S,this.setSize(Z,st,!1))},this.getSize=function(S){return S.set(Z,st)},this.setSize=function(S,O,W=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=S,st=O,e.width=Math.floor(S*Y),e.height=Math.floor(O*Y),W===!0&&(e.style.width=S+"px",e.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(Z*Y,st*Y).floor()},this.setDrawingBufferSize=function(S,O,W){Z=S,st=O,Y=W,e.width=Math.floor(S*W),e.height=Math.floor(O*W),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(nt)},this.setViewport=function(S,O,W,X){S.isVector4?nt.set(S.x,S.y,S.z,S.w):nt.set(S,O,W,X),At.viewport(L.copy(nt).multiplyScalar(Y).round())},this.getScissor=function(S){return S.copy($t)},this.setScissor=function(S,O,W,X){S.isVector4?$t.set(S.x,S.y,S.z,S.w):$t.set(S,O,W,X),At.scissor(F.copy($t).multiplyScalar(Y).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(S){At.setScissorTest(te=S)},this.setOpaqueSort=function(S){dt=S},this.setTransparentSort=function(S){pt=S},this.getClearColor=function(S){return S.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,W=!0){let X=0;if(S){let B=!1;if(D!==null){let it=D.texture.format;B=it===bc||it===Mc||it===yc}if(B){let it=D.texture.type,mt=it===Zn||it===$i||it===xr||it===vr||it===_c||it===vc,Et=Ct.getClearColor(),yt=Ct.getClearAlpha(),k=Et.r,j=Et.g,at=Et.b;mt?(x[0]=k,x[1]=j,x[2]=at,x[3]=yt,P.clearBufferuiv(P.COLOR,0,x)):(g[0]=k,g[1]=j,g[2]=at,g[3]=yt,P.clearBufferiv(P.COLOR,0,g))}else X|=P.COLOR_BUFFER_BIT}O&&(X|=P.DEPTH_BUFFER_BIT),W&&(X|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",C,!1),Ct.dispose(),$.dispose(),Lt.dispose(),Rt.dispose(),Le.dispose(),Te.dispose(),V.dispose(),ut.dispose(),Yt.dispose(),J.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",fe),ot.removeEventListener("sessionend",vn),je.stop()};function ft(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let S=ge.autoReset,O=It.enabled,W=It.autoUpdate,X=It.needsUpdate,B=It.type;N(),ge.autoReset=S,It.enabled=O,It.autoUpdate=W,It.needsUpdate=X,It.type=B}function C(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function z(S){let O=S.target;O.removeEventListener("dispose",z),ct(O)}function ct(S){vt(S),Rt.remove(S)}function vt(S){let O=Rt.get(S).programs;O!==void 0&&(O.forEach(function(W){J.releaseProgram(W)}),S.isShaderMaterial&&J.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,W,X,B,it){O===null&&(O=Dt);let mt=B.isMesh&&B.matrixWorld.determinant()<0,Et=Lr(S,O,W,X,B);At.setMaterial(X,mt);let yt=W.index,k=1;if(X.wireframe===!0){if(yt=v.getWireframeAttribute(W),yt===void 0)return;k=2}let j=W.drawRange,at=W.attributes.position,Pt=j.start*k,Ot=(j.start+j.count)*k;it!==null&&(Pt=Math.max(Pt,it.start*k),Ot=Math.min(Ot,(it.start+it.count)*k)),yt!==null?(Pt=Math.max(Pt,0),Ot=Math.min(Ot,yt.count)):at!=null&&(Pt=Math.max(Pt,0),Ot=Math.min(Ot,at.count));let de=Ot-Pt;if(de<0||de===1/0)return;ut.setup(B,X,Et,W,yt);let ae,pe=ht;if(yt!==null&&(ae=A.get(yt),pe=Ht,pe.setIndex(ae)),B.isMesh)X.wireframe===!0?(At.setLineWidth(X.wireframeLinewidth*Fe()),pe.setMode(P.LINES)):pe.setMode(P.TRIANGLES);else if(B.isLine){let Gt=X.linewidth;Gt===void 0&&(Gt=1),At.setLineWidth(Gt*Fe()),B.isLineSegments?pe.setMode(P.LINES):B.isLineLoop?pe.setMode(P.LINE_LOOP):pe.setMode(P.LINE_STRIP)}else B.isPoints?pe.setMode(P.POINTS):B.isSprite&&pe.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pe.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))pe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Gt=B._multiDrawStarts,Pe=B._multiDrawCounts,he=B._multiDrawCount,yn=yt?A.get(yt).bytesPerElement:1,Bs=Rt.get(X).currentProgram.getUniforms();for(let Mn=0;Mn<he;Mn++)Bs.setValue(P,"_gl_DrawID",Mn),pe.render(Gt[Mn]/yn,Pe[Mn])}else if(B.isInstancedMesh)pe.renderInstances(Pt,de,B.count);else if(W.isInstancedBufferGeometry){let Gt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Pe=Math.min(W.instanceCount,Gt);pe.renderInstances(Pt,de,Pe)}else pe.render(Pt,de)};function et(S,O,W){S.transparent===!0&&S.side===Oe&&S.forceSinglePass===!1?(S.side=Je,S.needsUpdate=!0,di(S,O,W),S.side=Si,S.needsUpdate=!0,di(S,O,W),S.side=Oe):di(S,O,W)}this.compile=function(S,O,W=null){W===null&&(W=S),p=Lt.get(W),p.init(O),T.push(p),W.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),S!==W&&S.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let X=new Set;return S.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let it=B.material;if(it)if(Array.isArray(it))for(let mt=0;mt<it.length;mt++){let Et=it[mt];et(Et,W,B),X.add(Et)}else et(it,W,B),X.add(it)}),p=T.pop(),X},this.compileAsync=function(S,O,W=null){let X=this.compile(S,O,W);return new Promise(B=>{function it(){if(X.forEach(function(mt){Rt.get(mt).currentProgram.isReady()&&X.delete(mt)}),X.size===0){B(S);return}setTimeout(it,10)}Wt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let xt=null;function Ft(S){xt&&xt(S)}function fe(){je.stop()}function vn(){je.start()}let je=new td;je.setAnimationLoop(Ft),typeof self<"u"&&je.setContext(self),this.setAnimationLoop=function(S){xt=S,ot.setAnimationLoop(S),S===null?je.stop():je.start()},ot.addEventListener("sessionstart",fe),ot.addEventListener("sessionend",vn),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(O),O=ot.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,O,D),p=Lt.get(S,T.length),p.init(O),T.push(p),Q.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),le.setFromProjectionMatrix(Q,Yn,O.reversedDepth),K=this.localClippingEnabled,ne=lt.init(this.clippingPlanes,K),m=$.get(S,M.length),m.init(),M.push(m),ot.enabled===!0&&ot.isPresenting===!0){let it=_.xr.getDepthSensingMesh();it!==null&&Os(it,O,-1/0,_.sortObjects)}Os(S,O,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(dt,pt),ie=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,ie&&Ct.addToRenderList(m,S),this.info.render.frame++,ne===!0&&lt.beginShadows();let W=p.state.shadowsArray;It.render(W,S,O),ne===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,B=m.transmissive;if(p.setupLights(),O.isArrayCamera){let it=O.cameras;if(B.length>0)for(let mt=0,Et=it.length;mt<Et;mt++){let yt=it[mt];Zo(X,B,S,yt)}ie&&Ct.render(S);for(let mt=0,Et=it.length;mt<Et;mt++){let yt=it[mt];Yo(m,S,yt,yt.viewport)}}else B.length>0&&Zo(X,B,S,O),ie&&Ct.render(S),Yo(m,S,O);D!==null&&I===0&&(Vt.updateMultisampleRenderTarget(D),Vt.updateRenderTargetMipmap(D)),S.isScene===!0&&S.onAfterRender(_,S,O),ut.resetDefaultState(),b=-1,y=null,T.pop(),T.length>0?(p=T[T.length-1],ne===!0&&lt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Os(S,O,W,X){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||le.intersectsSprite(S)){X&&Ut.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Q);let mt=V.update(S),Et=S.material;Et.visible&&m.push(S,mt,Et,W,Ut.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||le.intersectsObject(S))){let mt=V.update(S),Et=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ut.copy(S.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Ut.copy(mt.boundingSphere.center)),Ut.applyMatrix4(S.matrixWorld).applyMatrix4(Q)),Array.isArray(Et)){let yt=mt.groups;for(let k=0,j=yt.length;k<j;k++){let at=yt[k],Pt=Et[at.materialIndex];Pt&&Pt.visible&&m.push(S,mt,Pt,W,Ut.z,at)}}else Et.visible&&m.push(S,mt,Et,W,Ut.z,null)}}let it=S.children;for(let mt=0,Et=it.length;mt<Et;mt++)Os(it[mt],O,W,X)}function Yo(S,O,W,X){let B=S.opaque,it=S.transmissive,mt=S.transparent;p.setupLightsView(W),ne===!0&&lt.setGlobalState(_.clippingPlanes,W),X&&At.viewport(L.copy(X)),B.length>0&&un(B,O,W),it.length>0&&un(it,O,W),mt.length>0&&un(mt,O,W),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Zo(S,O,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new ni(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?_r:Zn,minFilter:ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));let it=p.state.transmissionRenderTarget[X.id],mt=X.viewport||L;it.setSize(mt.z*_.transmissionResolutionScale,mt.w*_.transmissionResolutionScale);let Et=_.getRenderTarget(),yt=_.getActiveCubeFace(),k=_.getActiveMipmapLevel();_.setRenderTarget(it),_.getClearColor(q),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),ie&&Ct.render(W);let j=_.toneMapping;_.toneMapping=Ri;let at=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),ne===!0&&lt.setGlobalState(_.clippingPlanes,X),un(S,W,X),Vt.updateMultisampleRenderTarget(it),Vt.updateRenderTargetMipmap(it),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let Ot=0,de=O.length;Ot<de;Ot++){let ae=O[Ot],pe=ae.object,Gt=ae.geometry,Pe=ae.material,he=ae.group;if(Pe.side===Oe&&pe.layers.test(X.layers)){let yn=Pe.side;Pe.side=Je,Pe.needsUpdate=!0,Jo(pe,W,X,Gt,Pe,he),Pe.side=yn,Pe.needsUpdate=!0,Pt=!0}}Pt===!0&&(Vt.updateMultisampleRenderTarget(it),Vt.updateRenderTargetMipmap(it))}_.setRenderTarget(Et,yt,k),_.setClearColor(q,H),at!==void 0&&(X.viewport=at),_.toneMapping=j}function un(S,O,W){let X=O.isScene===!0?O.overrideMaterial:null;for(let B=0,it=S.length;B<it;B++){let mt=S[B],Et=mt.object,yt=mt.geometry,k=mt.group,j=mt.material;j.allowOverride===!0&&X!==null&&(j=X),Et.layers.test(W.layers)&&Jo(Et,O,W,yt,j,k)}}function Jo(S,O,W,X,B,it){S.onBeforeRender(_,O,W,X,B,it),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(_,O,W,X,S,it),B.transparent===!0&&B.side===Oe&&B.forceSinglePass===!1?(B.side=Je,B.needsUpdate=!0,_.renderBufferDirect(W,O,X,B,S,it),B.side=Si,B.needsUpdate=!0,_.renderBufferDirect(W,O,X,B,S,it),B.side=Oe):_.renderBufferDirect(W,O,X,B,S,it),S.onAfterRender(_,O,W,X,B,it)}function di(S,O,W){O.isScene!==!0&&(O=Dt);let X=Rt.get(S),B=p.state.lights,it=p.state.shadowsArray,mt=B.state.version,Et=J.getParameters(S,B.state,it,O,W),yt=J.getProgramCacheKey(Et),k=X.programs;X.environment=S.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(S.isMeshStandardMaterial?Te:Le).get(S.envMap||X.environment),X.envMapRotation=X.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,k===void 0&&(S.addEventListener("dispose",z),k=new Map,X.programs=k);let j=k.get(yt);if(j!==void 0){if(X.currentProgram===j&&X.lightsStateVersion===mt)return $o(S,Et),j}else Et.uniforms=J.getUniforms(S),S.onBeforeCompile(Et,_),j=J.acquireProgram(Et,yt),k.set(yt,j),X.uniforms=Et.uniforms;let at=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(at.clippingPlanes=lt.uniform),$o(S,Et),X.needsLights=rs(S),X.lightsStateVersion=mt,X.needsLights&&(at.ambientLightColor.value=B.state.ambient,at.lightProbe.value=B.state.probe,at.directionalLights.value=B.state.directional,at.directionalLightShadows.value=B.state.directionalShadow,at.spotLights.value=B.state.spot,at.spotLightShadows.value=B.state.spotShadow,at.rectAreaLights.value=B.state.rectArea,at.ltc_1.value=B.state.rectAreaLTC1,at.ltc_2.value=B.state.rectAreaLTC2,at.pointLights.value=B.state.point,at.pointLightShadows.value=B.state.pointShadow,at.hemisphereLights.value=B.state.hemi,at.directionalShadowMap.value=B.state.directionalShadowMap,at.directionalShadowMatrix.value=B.state.directionalShadowMatrix,at.spotShadowMap.value=B.state.spotShadowMap,at.spotLightMatrix.value=B.state.spotLightMatrix,at.spotLightMap.value=B.state.spotLightMap,at.pointShadowMap.value=B.state.pointShadowMap,at.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=j,X.uniformsList=null,j}function Ni(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=Sr.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function $o(S,O){let W=Rt.get(S);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function Lr(S,O,W,X,B){O.isScene!==!0&&(O=Dt),Vt.resetTextureUnits();let it=O.fog,mt=X.isMeshStandardMaterial?O.environment:null,Et=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ps,yt=(X.isMeshStandardMaterial?Te:Le).get(X.envMap||mt),k=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,j=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),at=!!W.morphAttributes.position,Pt=!!W.morphAttributes.normal,Ot=!!W.morphAttributes.color,de=Ri;X.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(de=_.toneMapping);let ae=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,pe=ae!==void 0?ae.length:0,Gt=Rt.get(X),Pe=p.state.lights;if(ne===!0&&(K===!0||S!==y)){let on=S===y&&X.id===b;lt.setState(X,S,on)}let he=!1;X.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Pe.state.version||Gt.outputColorSpace!==Et||B.isBatchedMesh&&Gt.batching===!1||!B.isBatchedMesh&&Gt.batching===!0||B.isBatchedMesh&&Gt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Gt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Gt.instancing===!1||!B.isInstancedMesh&&Gt.instancing===!0||B.isSkinnedMesh&&Gt.skinning===!1||!B.isSkinnedMesh&&Gt.skinning===!0||B.isInstancedMesh&&Gt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Gt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Gt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Gt.instancingMorph===!1&&B.morphTexture!==null||Gt.envMap!==yt||X.fog===!0&&Gt.fog!==it||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==lt.numPlanes||Gt.numIntersection!==lt.numIntersection)||Gt.vertexAlphas!==k||Gt.vertexTangents!==j||Gt.morphTargets!==at||Gt.morphNormals!==Pt||Gt.morphColors!==Ot||Gt.toneMapping!==de||Gt.morphTargetsCount!==pe)&&(he=!0):(he=!0,Gt.__version=X.version);let yn=Gt.currentProgram;he===!0&&(yn=di(X,O,B));let Bs=!1,Mn=!1,Nr=!1,De=yn.getUniforms(),Pn=Gt.uniforms;if(At.useProgram(yn.program)&&(Bs=!0,Mn=!0,Nr=!0),X.id!==b&&(b=X.id,Mn=!0),Bs||y!==S){At.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),De.setValue(P,"projectionMatrix",S.projectionMatrix),De.setValue(P,"viewMatrix",S.matrixWorldInverse);let fn=De.map.cameraPosition;fn!==void 0&&fn.setValue(P,St.setFromMatrixPosition(S.matrixWorld)),Nt.logarithmicDepthBuffer&&De.setValue(P,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&De.setValue(P,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,Mn=!0,Nr=!0)}if(B.isSkinnedMesh){De.setOptional(P,B,"bindMatrix"),De.setOptional(P,B,"bindMatrixInverse");let on=B.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),De.setValue(P,"boneTexture",on.boneTexture,Vt))}B.isBatchedMesh&&(De.setOptional(P,B,"batchingTexture"),De.setValue(P,"batchingTexture",B._matricesTexture,Vt),De.setOptional(P,B,"batchingIdTexture"),De.setValue(P,"batchingIdTexture",B._indirectTexture,Vt),De.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&De.setValue(P,"batchingColorTexture",B._colorsTexture,Vt));let Dn=W.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&rt.update(B,W,yn),(Mn||Gt.receiveShadow!==B.receiveShadow)&&(Gt.receiveShadow=B.receiveShadow,De.setValue(P,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Pn.envMap.value=yt,Pn.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(Pn.envMapIntensity.value=O.environmentIntensity),Mn&&(De.setValue(P,"toneMappingExposure",_.toneMappingExposure),Gt.needsLights&&Ur(Pn,Nr),it&&X.fog===!0&&tt.refreshFogUniforms(Pn,it),tt.refreshMaterialUniforms(Pn,X,Y,st,p.state.transmissionRenderTarget[S.id]),Sr.upload(P,Ni(Gt),Pn,Vt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Sr.upload(P,Ni(Gt),Pn,Vt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&De.setValue(P,"center",B.center),De.setValue(P,"modelViewMatrix",B.modelViewMatrix),De.setValue(P,"normalMatrix",B.normalMatrix),De.setValue(P,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let on=X.uniformsGroups;for(let fn=0,bl=on.length;fn<bl;fn++){let os=on[fn];Yt.update(os,yn),Yt.bind(os,yn)}}return yn}function Ur(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function rs(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(S,O,W){let X=Rt.get(S);X.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Rt.get(S.texture).__webglTexture=O,Rt.get(S.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,O){let W=Rt.get(S);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0};let Ko=P.createFramebuffer();this.setRenderTarget=function(S,O=0,W=0){D=S,E=O,I=W;let X=!0,B=null,it=!1,mt=!1;if(S){let yt=Rt.get(S);if(yt.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(P.FRAMEBUFFER,null),X=!1;else if(yt.__webglFramebuffer===void 0)Vt.setupRenderTarget(S);else if(yt.__hasExternalTextures)Vt.rebindTextures(S,Rt.get(S.texture).__webglTexture,Rt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let at=S.depthTexture;if(yt.__boundDepthTexture!==at){if(at!==null&&Rt.has(at)&&(S.width!==at.image.width||S.height!==at.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(S)}}let k=S.texture;(k.isData3DTexture||k.isDataArrayTexture||k.isCompressedArrayTexture)&&(mt=!0);let j=Rt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(j[O])?B=j[O][W]:B=j[O],it=!0):S.samples>0&&Vt.useMultisampledRTT(S)===!1?B=Rt.get(S).__webglMultisampledFramebuffer:Array.isArray(j)?B=j[W]:B=j,L.copy(S.viewport),F.copy(S.scissor),G=S.scissorTest}else L.copy(nt).multiplyScalar(Y).floor(),F.copy($t).multiplyScalar(Y).floor(),G=te;if(W!==0&&(B=Ko),At.bindFramebuffer(P.FRAMEBUFFER,B)&&X&&At.drawBuffers(S,B),At.viewport(L),At.scissor(F),At.setScissorTest(G),it){let yt=Rt.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,yt.__webglTexture,W)}else if(mt){let yt=O;for(let k=0;k<S.textures.length;k++){let j=Rt.get(S.textures[k]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+k,j.__webglTexture,W,yt)}}else if(S!==null&&W!==0){let yt=Rt.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,yt.__webglTexture,W)}b=-1},this.readRenderTargetPixels=function(S,O,W,X,B,it,mt,Et=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Rt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&mt!==void 0&&(yt=yt[mt]),yt){At.bindFramebuffer(P.FRAMEBUFFER,yt);try{let k=S.textures[Et],j=k.format,at=k.type;if(!Nt.textureFormatReadable(j)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-X&&W>=0&&W<=S.height-B&&(S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Et),P.readPixels(O,W,X,B,_t.convert(j),_t.convert(at),it))}finally{let k=D!==null?Rt.get(D).__webglFramebuffer:null;At.bindFramebuffer(P.FRAMEBUFFER,k)}}},this.readRenderTargetPixelsAsync=async function(S,O,W,X,B,it,mt,Et=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Rt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&mt!==void 0&&(yt=yt[mt]),yt)if(O>=0&&O<=S.width-X&&W>=0&&W<=S.height-B){At.bindFramebuffer(P.FRAMEBUFFER,yt);let k=S.textures[Et],j=k.format,at=k.type;if(!Nt.textureFormatReadable(j))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Pt),P.bufferData(P.PIXEL_PACK_BUFFER,it.byteLength,P.STREAM_READ),S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Et),P.readPixels(O,W,X,B,_t.convert(j),_t.convert(at),0);let Ot=D!==null?Rt.get(D).__webglFramebuffer:null;At.bindFramebuffer(P.FRAMEBUFFER,Ot);let de=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Ef(P,de,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Pt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,it),P.deleteBuffer(Pt),P.deleteSync(de),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,O=null,W=0){let X=Math.pow(2,-W),B=Math.floor(S.image.width*X),it=Math.floor(S.image.height*X),mt=O!==null?O.x:0,Et=O!==null?O.y:0;Vt.setTexture2D(S,0),P.copyTexSubImage2D(P.TEXTURE_2D,W,0,0,mt,Et,B,it),At.unbindTexture()};let pi=P.createFramebuffer(),jo=P.createFramebuffer();this.copyTextureToTexture=function(S,O,W=null,X=null,B=0,it=null){it===null&&(B!==0?(rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=B,B=0):it=0);let mt,Et,yt,k,j,at,Pt,Ot,de,ae=S.isCompressedTexture?S.mipmaps[it]:S.image;if(W!==null)mt=W.max.x-W.min.x,Et=W.max.y-W.min.y,yt=W.isBox3?W.max.z-W.min.z:1,k=W.min.x,j=W.min.y,at=W.isBox3?W.min.z:0;else{let Dn=Math.pow(2,-B);mt=Math.floor(ae.width*Dn),Et=Math.floor(ae.height*Dn),S.isDataArrayTexture?yt=ae.depth:S.isData3DTexture?yt=Math.floor(ae.depth*Dn):yt=1,k=0,j=0,at=0}X!==null?(Pt=X.x,Ot=X.y,de=X.z):(Pt=0,Ot=0,de=0);let pe=_t.convert(O.format),Gt=_t.convert(O.type),Pe;O.isData3DTexture?(Vt.setTexture3D(O,0),Pe=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Vt.setTexture2DArray(O,0),Pe=P.TEXTURE_2D_ARRAY):(Vt.setTexture2D(O,0),Pe=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);let he=P.getParameter(P.UNPACK_ROW_LENGTH),yn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Bs=P.getParameter(P.UNPACK_SKIP_PIXELS),Mn=P.getParameter(P.UNPACK_SKIP_ROWS),Nr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ae.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ae.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,k),P.pixelStorei(P.UNPACK_SKIP_ROWS,j),P.pixelStorei(P.UNPACK_SKIP_IMAGES,at);let De=S.isDataArrayTexture||S.isData3DTexture,Pn=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){let Dn=Rt.get(S),on=Rt.get(O),fn=Rt.get(Dn.__renderTarget),bl=Rt.get(on.__renderTarget);At.bindFramebuffer(P.READ_FRAMEBUFFER,fn.__webglFramebuffer),At.bindFramebuffer(P.DRAW_FRAMEBUFFER,bl.__webglFramebuffer);for(let os=0;os<yt;os++)De&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rt.get(S).__webglTexture,B,at+os),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rt.get(O).__webglTexture,it,de+os)),P.blitFramebuffer(k,j,mt,Et,Pt,Ot,mt,Et,P.DEPTH_BUFFER_BIT,P.NEAREST);At.bindFramebuffer(P.READ_FRAMEBUFFER,null),At.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||S.isRenderTargetTexture||Rt.has(S)){let Dn=Rt.get(S),on=Rt.get(O);At.bindFramebuffer(P.READ_FRAMEBUFFER,pi),At.bindFramebuffer(P.DRAW_FRAMEBUFFER,jo);for(let fn=0;fn<yt;fn++)De?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Dn.__webglTexture,B,at+fn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Dn.__webglTexture,B),Pn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,on.__webglTexture,it,de+fn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,on.__webglTexture,it),B!==0?P.blitFramebuffer(k,j,mt,Et,Pt,Ot,mt,Et,P.COLOR_BUFFER_BIT,P.NEAREST):Pn?P.copyTexSubImage3D(Pe,it,Pt,Ot,de+fn,k,j,mt,Et):P.copyTexSubImage2D(Pe,it,Pt,Ot,k,j,mt,Et);At.bindFramebuffer(P.READ_FRAMEBUFFER,null),At.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Pn?S.isDataTexture||S.isData3DTexture?P.texSubImage3D(Pe,it,Pt,Ot,de,mt,Et,yt,pe,Gt,ae.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(Pe,it,Pt,Ot,de,mt,Et,yt,pe,ae.data):P.texSubImage3D(Pe,it,Pt,Ot,de,mt,Et,yt,pe,Gt,ae):S.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,it,Pt,Ot,mt,Et,pe,Gt,ae.data):S.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,it,Pt,Ot,ae.width,ae.height,pe,ae.data):P.texSubImage2D(P.TEXTURE_2D,it,Pt,Ot,mt,Et,pe,Gt,ae);P.pixelStorei(P.UNPACK_ROW_LENGTH,he),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,yn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Bs),P.pixelStorei(P.UNPACK_SKIP_ROWS,Mn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Nr),it===0&&O.generateMipmaps&&P.generateMipmap(Pe),At.unbindTexture()},this.initRenderTarget=function(S){Rt.get(S).__webglFramebuffer===void 0&&Vt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Vt.setTextureCube(S,0):S.isData3DTexture?Vt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Vt.setTexture2DArray(S,0):Vt.setTexture2D(S,0),At.unbindTexture()},this.resetState=function(){E=0,I=0,D=null,At.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var Hh=new Map;function wr(i){if(!Hh.has(i)){let t=new So().load(i);t.colorSpace=cn,t.anisotropy=1,t.userData.keep=!0,Hh.set(i,t)}return Hh.get(i)}var m_=`
vec3 detail(float id,vec2 st){
 vec2 offset=vec2(mod(id,3.),2.-floor(id/3.));
 vec2 cell=1.-abs(mod(st,2.)-1.);
 return texture2D(map,(offset+.012+.976*cell)/3.).rgb;
}`,As={value:0},ci={value:0},Ki={value:0};function il(i,t=!1){i.map=wr("atlas.webp"),i.customProgramCacheKey=()=>t?"hills":"walls",i.onBeforeCompile=e=>{e.uniforms.wet=Ki,e.vertexShader=`attribute vec2 pattern;varying vec2 layers;
`+e.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
layers=pattern;`),e.fragmentShader=`varying vec2 layers; uniform float wet;
`+e.fragmentShader.replace("#include <map_fragment>",(t?`
 vec3 grass=detail(4.,vMapUv)*.84+detail(4.,vMapUv*.19)*.55;
 vec3 path=mix(detail(5.,vMapUv*.83),detail(3.,vMapUv*1.1),layers.y);
 vec3 albedo=mix(grass,path*1.15,smoothstep(.05,.94,layers.x+grass.g*.37));
 albedo=mix(albedo,detail(7.,vMapUv*.36),clamp(-layers.x,0.,1.));
 `:`
 vec3 albedo=layers.x<-.5?vec3(.91):detail(max(0.,layers.x),vMapUv)*layers.y;
 `)+`
 diffuseColor.rgb*=albedo*(1.-wet*.29);
 `).replace("#include <map_pars_fragment>",`#include <map_pars_fragment>
`+m_).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor*=1.-.64*wet;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 float relief=dot(albedo,vec3(.21,.68,.11));
 vec3 dx=dFdx(vViewPosition),dy=dFdy(vViewPosition);
 vec3 U=cross(dy,normal),V=cross(normal,dx);
 float det=dot(dx,U);
 normal=normalize(normal+.023*sign(det)*(dFdx(relief)*U+dFdy(relief)*V)/max(.000001,abs(det)));
 `)}}function Qt(i,t,e=2,n=1.6){return i.userData.finish=[t,e,n],i}var Wh=new Uint8Array(16384*4);for(let i=0;i<Wh.length;i+=4){let t=176+Math.floor(79*Math.abs(Math.sin(i*i*512.15+1.3)));Wh.set([t,t,t,255],i)}var ji=new ao(Wh,128,128);ji.wrapS=ji.wrapT=Xi;ji.generateMipmaps=!0;ji.magFilter=Tn;ji.minFilter=ri;ji.needsUpdate=!0;var Gh=new Map,sl=new Map;function Mt(i,t=0,e=0,n=0){let s=new Mi;return i?.add(s),s.position.set(t,e,n),s}function g_(i){if(!Gh.has(i)){let t={box:()=>new Yi,sphere:()=>new Ai(1,14,10),rock:()=>new fo,cone:()=>new uo(1,1,9),pole:()=>new Ei(1,1,1,12),ring:()=>new vo(1,.06,6,24),gem:()=>new _o}[i]();t.userData.keep=!0,Gh.set(i,t)}return Gh.get(i)}function Zt(i,t,e,n,s,r,o=1,a=o,c=o){sl.has(e)||sl.set(e,new On({color:e,roughness:.77}));let l=new ue(typeof t=="string"?g_(t):t,sl.get(e));return l.position.set(n,s,r),l.scale.set(o,a,c),i.add(l),l.castShadow=l.receiveShadow=!0,l}var Tt=(i,...t)=>Zt(i,"box",...t),Kt=(i,...t)=>Zt(i,"sphere",...t),Ce=(i,...t)=>Zt(i,"pole",...t);function Bt(i,t,e,n,s,r=s,o=8){let a=new R(...e),c=new R(...n),l=a.clone().lerp(c,.5),f=Zt(i,s===r?"pole":new Ei(r/s,1,1,o),t,...l.toArray(),s,a.distanceTo(c),s);return f.quaternion.setFromUnitVectors(new R(0,1,0),c.sub(a).normalize()),f}function re(i,t=0){if(!i.children.length)return;i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert(),n=[],s=[],r=[],o=[],a=[],c=[],l=new R,f=new we,d=new Jt;if(i.traverse(x=>{if(!x.isMesh)return;f.multiplyMatrices(e,x.matrixWorld),d.getNormalMatrix(f);let g=x.geometry,m=n.length/3,p=x.material.color,M=g.attributes.position,T=g.attributes.normal,[_,w,E]=x.userData.finish||[-1,1,1];for(let I=0;I<M.count;I++){l.fromBufferAttribute(M,I).applyMatrix4(f),n.push(l.x,l.y,l.z);let{x:D,y:b,z:y}=l;if(o.push(_,E),_<0&&r.push((D+y*.69)*1.83,(b+.24*y)*1.98),l.fromBufferAttribute(T,I).applyNormalMatrix(d),s.push(l.x,l.y,l.z),_>=0){let F=Math.abs(l.x)>Math.abs(l.z),G=Math.abs(l.y)>.87;r.push((G||!F?D:y)/w,(G?y:b)/w)}let L=1.02+.14*l.y+.05*l.x;a.push(p.r*L,p.g*L,p.b*L)}if(g.index)for(let I of g.index.array)c.push(m+I);else for(let I=0;I<M.count;I++)c.push(m+I)}),i.clear(),!n.length)return;let h=new Ee;for(let[x,g]of Object.entries({position:n,normal:s,color:a}))h.setAttribute(x,new qt(g,3));h.setIndex(c),h.setAttribute("uv",new qt(r,2));let u=new ue(h,new On({vertexColors:!0,map:ji,side:Oe,metalness:t,roughness:.83-t*.7}));return o.some((x,g)=>!(g%2)&&x>=0)&&(h.setAttribute("pattern",new qt(o,2)),il(u.material)),u.castShadow=u.receiveShadow=!0,i.add(u),u}function Cs(i){i.traverse(t=>{t.geometry&&(t.geometry.userData.keep||t.geometry.dispose(),t.material&&!t.material.userData.keep&&![...sl.values()].includes(t.material)&&(t.material.map!==ji&&!t.material.map?.userData.keep&&t.material.map?.dispose(),t.material.dispose()))}),i.clear()}function Ie(i,t,e,n=.025,s=28){let r=new xo(e.map(([a,c])=>new bt(c,a)),s),o=r.attributes.position;for(let a=0;a<o.count;a++){let c=a%e.length,l=Math.floor(a/e.length)*Math.PI*2/s,f=1+n*Math.cos(l*9+c*.3);o.setXYZ(a,o.getX(a)*f,o.getY(a),o.getZ(a)*f*(e[c][2]||.76)+(e[c][3]||0))}return r.computeVertexNormals(),Zt(i,r,t,0,0,0)}var x_=`
varying vec2 st;
void main(){
 st=uv;
 vec4 v=modelViewMatrix*vec4(0.,0.,0.,1.);
 v.xy+=position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));
 gl_Position=projectionMatrix*v;
}`,__=`
varying vec2 st;
uniform float time,phase,heat;
float hash(vec2 p){return fract(sin(dot(p,vec2(27.13,86.51)))*1467.131);}
float noise(vec2 p){
 vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);
 return mix(mix(hash(a),hash(a+vec2(1.,0.)),b.x),mix(hash(a+vec2(0.,1.)),hash(a+1.),b.x),b.y);
}
void main(){
 float t=time+phase;
 vec2 p=st*vec2(4.,5.)-vec2(0.,t*2.6);
 float n=noise(p)*.54+noise(p*2.3)*.29+noise(p*4.8)*.17;
 vec2 a=st-vec2(.5,.158);
 a.x+=.116*sin(9.*st.y-t*3.)*st.y+.17*(n-.5);
 float v=1.-length(a*vec2(2.44,1.47))+.85*(n-.5);
 float edge=smoothstep(0.,.16,st.y)*(1.-smoothstep(.73,1.,st.y));
 vec3 color=mix(vec3(.047,.038,.041),vec3(1.03,.093,.001),smoothstep(.21,.32,v));
 color=mix(color,vec3(2.01,1.1,.053),smoothstep(.41,.81,v));
 color+=smoothstep(.82,1.,v)*vec3(1.2,.98,.73);
 gl_FragColor=vec4(color*heat,edge*smoothstep(.0,.42,v));
 #include <colorspace_fragment>
}`;function Jn(i,t,e,n,s){let r=new ln({vertexShader:x_,fragmentShader:__,transparent:!0,depthWrite:!1,uniforms:{time:As,phase:{value:t+n},heat:{value:1}}}),o=new ue(new nn(1,1),r);return o.position.set(t,e+s*.39,n),o.scale.set(s*.59,s,1),i.add(o),o}var{sin:Er,cos:Xh,PI:rl}=Math;function rd(i){let t=Mt(i),e=(n,s)=>[(1.7-.24*s)*Xh(n),s,(1.7-.24*s)*Er(n)];for(let n=0;n<18;n++)for(let s=0;s<8;s++){let r=n*rl/9+s*.18,o=s*.364;for(let a of[-1,1])Bt(t,9985332,e(r,o),e(r+a*.18,o+.368),.012)}return re(t),t}function od(i){let t=Mt(i),e=Mt(t);Qt(Tt(e,15185263,0,.126,0,1.9,.225,1.36),1,1.5,2.9);for(let n of[-1,1]){let s=Mt(e,1.02*n,.157,0);s.rotation.y=rl/2,Zt(s,"ring",16760403,0,0,0,.68);for(let r=0;r<8;r++)Tt(s,16763510,0,0,0,.039,1.32,.042).rotation.z=r*rl/8;for(let r=0;r<7;r++)Bt(e,14855239,[n*.893,.19,.54-r*.18],[n*.936,.62+r*.109,.54-r*.21],.034);Jn(t,n*.991,-.35,0,2.5)}return re(e,.32),t}function ad(i,t){let e=[-1,1].map(n=>{let s=Mt(i,n*4.47,t(3,4.47,85),-85);s.rotation.y=-n*rl/2;let r=Mt(s),o=13470274;Kt(r,o,0,.864,0,.402,.427,.923);for(let c of[-.243,.243])for(let l of[-.596,.596])Kt(r,o,c,.733,l,.192,.442,.277),Bt(r,o,[c,.69,l],[c,.171,l+.133],.129,.087),Kt(r,12947551,c,.118,l+.199,.141,.089,.188);for(let c=0;c<9;c++)Bt(r,o,[.385*Er(c*.44),.954-.06*c,-.73-c*.099],[.385*Er((c+1)*.44),.894-.06*c,-.829-c*.099],.036);for(let c=0;c<18;c++)Zt(r,"ring",4931639,0,1.1-c*.066,-c*.181,.136).rotation.y=c%2?1.57:0;Ce(r,5847850,0,.33,-3.23,.164,1.16),re(r);let a=Mt(s,0,1.22,.891);for(let c=0;c<57;c++){let l=c*2.4,f=Kt(a,[7092507,8603169,9785898][c%3],.404*Er(l),.388*Xh(l)-.094,-.267+.068*(c%6),.111,.212,.139);f.rotation.z=-l+.16}Kt(a,o,0,.007,.052,.38,.356,.291);for(let c of[-1,1])Kt(a,o,c*.276,.263,.017,.089,.111,.052),Kt(a,3743765,c*.148,.063,.328,.052,.022,.019).rotation.z=c*.27,Kt(a,15121538,c*.078,-.129,.308,.119,.092,.123);return Kt(a,3678745,0,-.063,.404,.077,.046,.043),re(a),{beast:s,head:a,s:n}});return(n,s)=>e.forEach(({beast:r,head:o,s:a})=>{let c=Math.max(0,1-Math.abs(s-85)/11);r.position.x=a*(4.47-.492*c*(1+Er(4*n))),o.rotation.y=a*.41*Xh(1.64*n),o.rotation.x=.056*Er(5*n)-c*.142})}function cd(i){let t=Mt(i,-.028,1.357,-1.542);t.rotation.z=-1.94,Qt(Ie(t,16756844,[[-.231,.102,1],[-.201,.14,1],[-.134,.172,1],[-.012,.194,1],[.067,.172,1],[.16,.071,1],[.239,.06,1],[.25,.081,1],[.277,.084,1],[.28,.053,1]],.002,32),6,.425,1.43);for(let[s,r]of[[-.114,.183],[-.079,.191],[.218,.067],[.256,.087]])Ce(t,9462058,0,s,0,r,.014);Zt(t,"ring",12548918,-.143,.124,0,.086,.123,.091),Bt(i,13937762,[.233,1.261,-1.54],[.239,.26,-1.542],.009);let e=[-.79,1.52,-1.622],n=[-.284,1.463,-1.548];Bt(i,7364176,[-.98,2.17,-1.335],e,.18,.112),Qt(Bt(i,16313041,e,n,.134,.091),6,.47),Bt(i,13938544,[-.356,1.467,-1.548],n,.106,.099),Kt(i,11761741,-.213,1.451,-1.566,.122,.078,.074);for(let s=0;s<4;s++){let r=1.506-s*.033;Bt(i,13473126,[-.232,r,-1.586],[-.111,r,-1.633],.021,.017),Bt(i,13473126,[-.111,r,-1.633],[-.069,r-.009,-1.621],.017,.013)}}var ol=2365986,Oo=3418421,ld=12949605,$n=5653321,al=[-1,1],{sin:Kn,cos:Bo,PI:Rs}=Math;function An(i,t,e,n=ld){let s=new fr(t.map(a=>new R(...a))),r=new yo(s,13,e,8,!1),o=r.attributes.position;for(let a=0;a<o.count;a++){let c=Math.floor(a/9)/13,l=s.getPointAt(c),f=new R().fromBufferAttribute(o,a).lerp(l,c*.99);o.setXYZ(a,f.x,f.y,f.z)}r.computeVertexNormals(),Zt(i,r,n,0,0,0)}function v_(i,t){let e=Mt(i,t*.255,1.56,-.33),n=[.32,.51,-.46],s=[1.29,1.176,.038],r=[[3.26,.13,-.266],[2.56,-.38,-.28],[1.76,-.701,-.44],[.911,-.823,-.56],[.147,-.567,-.338]];Bt(e,$n,[0,0,0],n,.152,.089),Bt(e,$n,n,s,.087,.067),An(e,[s,[1.47,1.44,-.06],[1.399,1.68,.02]],.09);let o=(a,c)=>{let l=r[a];return new R(...s).lerp(new R(...l),c).add(new R(.136*Kn(Rs*c),(.31-a*.062)*Kn(Rs*c),-.17*Kn(Rs*c)))};for(let a=0;a<r.length;a++){let c=Array.from({length:6},(h,u)=>o(a,u/5).toArray());An(e,c,a?.042:.099,$n);let l=c.at(-1);if(An(e,[c.at(-2),l,[l[0]+.049,l[1]-.139,l[2]+.083]],.032),!a)continue;let f=new nn(1,1,12,14),d=f.attributes.position;for(let h=0;h<d.count;h++){let u=h%13/12,x=(Math.floor(h/13)+.01)/14,g=o(a-1,x).lerp(o(a,x),u),m=Kn(Rs*u);d.setXYZ(h,g.x,g.y+m*.192*x*x,g.z-.192*m*Kn(Rs*x))}f.computeVertexNormals(),Qt(Zt(e,f,14700853,0,0,0),8,.7,2.64)}return re(e,.18),e.scale.x=t,e}function hd(){let i=Mt(),t=Mt(i),e=Mt(t),n=Mt(t,0,1.887,.28),s=al.map(a=>v_(t,a));Qt(Ie(e,7889506,[[.51,.157],[.746,.278],[.99,.269],[1.286,.425],[1.594,.573],[1.75,.373],[1.86,.269,1,.113]],.055,37),8,.516,2.9);for(let a=0;a<12;a++){let c=.276+Math.max(0,a-3)*.032;for(let l=0;l<16;l++){let f=(l+a*.5)*Rs/8,d=Zt(e,"gem",[5258039,$n,3549232][(a+l)%3],Kn(f)*c,.779+a*.082,Bo(f)*c*.78,c*.228,.123,.051);d.rotation.order="YXZ",d.rotation.set(-.274,f,0)}}for(let a=0;a<7;a++)An(e,[[0,1.434+a*.062,-.23],[0,1.54+a*.064,-.46],[0,1.623+a*.083,-.726]],.116,$n);for(let a=0;a<9;a++){let c=a/9;Bt(e,Oo,[0,.86-.635*c,-.13-1.58*c],[0,.79-.635*c,-.32-1.58*c],.18-.15*c,.166-.15*c)}re(e,.38),Kt(n,Oo,0,0,0,.333,.333,.341),Kt(n,ol,0,-.14,.29,.215,.201,.161),Kt(n,15289368,0,-.153,.401,.129,.112,.054),Kt(n,ol,0,.003,.478,.129,.065,.07);for(let a of al){for(let c=0;c<19;c++){let l=c*2.4;An(n,[[a*(.177+.079*Bo(l)),.194-c*.021,.14],[a*(.35+.05*Kn(l)),.267-c*.032,-.04],[a*(.566+.105*Bo(l)),.304-c*.054,-.28+.096*Kn(l)]],.086,c%2?4727590:ol)}An(n,[[a*.135,.191,.009],[a*.302,.34,-.069],[a*.449,.49,-.31],[a*.42,.715,-.41],[a*.314,.831,-.35]],.145),An(n,[[a*.023,.118,.331],[a*.15,.178,.274],[a*.34,.24,.026]],.072,$n),Kt(n,16741135,a*.125,.087,.271,.091,.029,.061).rotation.z=a*.38,Kt(n,7355953,a*.095,-.05,.376,.116,.084,.125),An(n,[[a*.141,-.067,.435],[a*.176,-.181,.432],[a*.129,-.283,.472]],.041);for(let c=0;c<4;c++)Bt(n,ld,[a*(.022+.028*c),-.098,.475],[a*(.022+.028*c),-.16,.47],.016,.001)}re(n,.143);let r=Mt(n,0,-.199,.124);Kt(r,$n,0,-.038,.194,.192,.094,.203);for(let a of al)An(r,[[a*.115,-.03,.31],[a*.117,.02,.333],[a*.11,.115,.376]],.034);re(r);let o=[];for(let a of al){let c=Mt(t,a*.493,1.536,0);Kt(c,Oo,0,-.052,0,.246,.279,.24);for(let f=0;f<4;f++)An(c,[[0,.024,.074-f*.069],[a*.208,.159,-f*.069],[a*(.36+.075*f),.422,-.19-f*.064]],.096,$n);Bt(c,$n,[0,0,0],[a*.17,-.503,-.069],.162,.103),Bt(c,Oo,[a*.17,-.448,-.078],[a*.227,-.883,.304],.176,.096);for(let f=0;f<4;f++){let d=a*(.094+f*.093);An(c,[[a*.218,-.82,.253],[d,-.953,.383],[d,-1.157,.489]],.083,$n),An(c,[[d,-1.042,.413],[d,-1.144,.493],[d-a*.026,-1.19,.644]],.037)}re(c,.235);let l=Mt(i,a*.176,.828,0);Bt(l,Oo,[0,0,0],[a*.108,-.391,.103],.186,.124),Bt(l,$n,[a*.108,-.353,.108],[a*.108,-.704,-.067],.129,.113),Kt(l,ol,a*.112,-.71,.079,.191,.127,.289);for(let f=-2;f<=2;f++)An(l,[[a*.107+f*.067,-.701,.162],[a*.107+f*.069,-.682,.334],[a*.107+f*.076,-.775,.427]],.051);re(l),o.push({leg:l,arm:c,i:a})}return i.scale.setScalar(1.38),i.userData.pose=(a,c=0,l=0,f=0,d=0)=>{let h=Kn(a*3.4),u=Kn(l*Rs);t.position.set(0,.079+.071*h,-.15+.125*u),t.rotation.set(.18*u-d*.189,u*.197,.022*h),n.rotation.x=.099+.12*h+.217*d,n.rotation.y=.122*Bo(a*1.7),r.rotation.x=.112+.36*u+.085*h,s.forEach((x,g)=>{x.rotation.y=(g?1:-1)*(.32+.274*h),x.rotation.z=(g?1:-1)*(.14*Bo(a*3.4)+u*.33)});for(let{leg:x,arm:g,i:m}of o)x.rotation.x=c*.32*Kn(a*7)*m,g.rotation.x=-.24+.165*h-u*(m>0?1.87:1.294),g.rotation.z=m*(.159+.22*u)},i}var ud=ou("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ewWWAOoe9wS9AB4fJgS+AO8eSgPfAkEgZgF1Ah4heQOEAj4hOAOXAloh8QKnAm4hpQK2AnchVALCAv4gewLNAgghQQKUAqEgMAOeAskg9gK0AucguwLNAqcgaALUArEgNgKvAhsg6AK3AmEgwwLBAowgmgKFAqgefwF6AoQenQGlAhUfTgGUAt0eZAF3AlweyQFxAj4eBgLYAqsgAgLVAgwh9QHGAm4h9QGyApcf3QLUAj4g3wHdAiogsAHnAqAfagHcAlkfaQGsAp4ejAKzAhwfqgIiA/kfjwElAxMgnQFGAyMgjwFFA/4fdAGuAkUeRQKmAmAebQK4Apse2QG3Amse9gG+ArAfnwK9AmofnAK8Al4fiAK+ApgfiALmApwe2QHrAr4evgEZA7geqwESA5YezAHEAjogiQLKAlMgZAK2An8ftwLtAi8gIALgAiggQALxAhsgQQIPAzkgKALYAkceNgLbAkkeEgL2AkseBgL4AlYeLgLUAhsgYQLYAvsfXALKAhYffgHoAmEe8QEDA18e7AHBAuMfkgLBAsUfgAIhA9UfgQFCA9AfYgHiAhQglAG6ApwedALIAl4eYALgAnAeTwLEAqAeagL3Au0eowH/AhcfjgEaAxAfcwEZA+cehwHXAscfYQLvAuIfVwLMAuEfbgICA2weIALjAosePwLHAhUfZgLAAlgfbgLCAhMfgAI0A7cergErA58eyQEKAwIgQwLJAr0eXQJzA+QfhQFyA8AfdQELA1oeCgLCAocfbgLIAq4fagJfAzMgxwFvAwognQFAA0gguwFeA4MfYAFSA04fXwErA1UfZAE6A5UfWAE/AwgfdQEWA2oe5QElAxsgKgI+A+seiAFKAzwg9AE0A14g7AEBA+ofPAITAwAgIgJOAxgfggFEA/QemAE0AxUg8AFHAxIgyAHDAlIfWwLEAnkfYQIyA60e1gEjA5Ee5gHdArQfWALuAssfTwL3ApUeIwLbAqceOQLTAhsfUwI5A9QesQHMAsseUwJSA9sfkgFSA7kfgAERA4oeBwLLApwfXQJOA/wfqQFSA38fdwFVA0YfdgHUApEfVwLIAm4fVwLDAmgfTgLRAoYfUAIJA6YeCgIZA7Ye8gEQA88e+gEEA7keFAI5A9EfmAEzA+4frwEzA+YfvwE6A8cfrAHEAtoeSALfAr0eOALZAs0eNQK+AuYeQAICA/kfGAL4At4fMwLsAtMfLgLpAvEfFgI4AwMfnAFEAyMfjwFIAy0fmAE6AxAfpwHBAksfTALAAkofRQIdA84e2wEmA+cetwEpA/0evAEVA+Ae3gHrArwfRgLrArcfPwI8A64fiQFEA6YfowH0AqweJgL/Ar8eKwLOAi4fKAK8AkwfQALWAiofKwK3AuoeOwIiA+8f2AEwA9wfxgEnA/0f0AFOA2wfoQFPA0MfnAFMA0EflgFMA3AfmgFKAzAfoAEMA+0f8wETA/4f8AEWA/Ee5QEUA+UeAwLfApgfQgLoArAfOALiAqIfSgICA9YeJgLFAtQeMAKhAvYe/wGrAvge7AGgAgsf5gGcAgsfAQLLAmkfMAK+AlofMAK+AlgfJALGAmIfJAL4Aowf7wH+Aogf5wESA5Qf5gEGA5gf8gGYAh8fDAKYAgEfFgLZAj4fwQHPAiwfxgHfAhUfwgHuAisfuwEdA38f0AEaA40f3AH/AoIf3QH8Anof1QHqAlsfvAHfAlAfvgH6AkIfuAEIA1QfugG2Av0e3gGsAhQf1QGbAjIfDgKoAkAfFAKtAkEfIQKUAhIfIALzAmofxQETA2cfwQHiApofDQLYApYfGALWAocfDALdAosfBgInAzwftAEvA1MftgEzA2sfuwEjA60f4gEUA7Mf7QHPAnEfOQLAAl4fOgLWAnkfKQLYAoQfMwLhAt4eFQL0AugeDAI2A4ofxwEuA6Af1QG0AjsfKwKcAvceKwLVAqYfGgLdApYfKQLZAogfHwLuAvwe4wEDAxIfygHJAgEf0QG2Ak8fLAK6Ak4fNwKjAuQeIQLpAvAe9AH4Apsf/QH9ArYf+QEVAygfvAHfArEfCgLhAqkfUgLbAiQfPALJAgMgfAIwAwofwQElAxMfygEQA/8e6gHZAs0fJgLiAqYfMgLVArwfIAJGA6IfrQE6A8MftgE6A7UfxgFEA5gfuAEPA9oeHAIDA+oeFwLxAt8eHQLRAn4fSALCAmQfSALAAmEfQQLQAncfQgIIA/ceAAIsA8of1QGuAtYeLAKnAuoeMwLYAuIfEQLaAswfEAI+AxgfrwFNAzcfqgFAAyMfuQG7Ak4fPQLeAo8fOwJGAz8fhwHRAnsfEgK2Ak4fHQLwAo4f+AFEA3MfiQEqAwsgyAEbAw8g6wG9AhwfzAHMAm4fHAK8AmcfEALBAnIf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WQBZAFoAWwBZAFsAXABdACEAHgBdAB4AXgBeAB4AGwBeABsAXwBfABsAGABfABgAYABgABgAFQBgABUAYQBhABUAEgBhABIAYgBiABIADwBiAA8AYwBkAAwACgBkAAoAZQBmAAQABwBmAAcAZwBnAAcANwBnADcAaABlAAoABABlAAQAZgBpADkAPQBpAD0AagBoADcAOQBoADkAaQBjAGQAawBjAGsAbABtAEYARQBtAEUAbgBuAEUATQBuAE0AbwBvAE0AUQBvAFEAcABxAG0AcgBxAHIAcwBGAEEAQgBGAEIARwBKAEMARABKAEQASwBqAHEAcwBqAHMAdAB1AHMAcgB1AHIAdgB2AHIAdwB2AHcAeAB4AHcAeQB4AHkAegB6AHkAewB6AHsAfAB9AH4AfwB9AH8AgACBAIIAgwCBAIMAhACEAIMAhQCEAIUAhgCAAH8AggCAAIIAgQCHAH0AgACHAIAAiACIAIAAgQCIAIEAiQCJAIEAhACJAIQAigCKAIQAhgCKAIYAiwCMAIcAiACMAIgAjQCOAI8AkACOAJAAiwCNAIgAiQCNAIkAkQCRAIkAigCRAIoAkgCSAIoAiwCSAIsAkACTAIwAjQCTAI0AlACPAJUAlgCPAJYAkACUAI0AkQCUAJEAlwCXAJEAkgCXAJIAmACYAJIAkACYAJAAlgBbAJkAmgBbAJoAXACbAJwAXACbAFwAmgCdAJ4AnACdAJwAmwCfAKAAoQCfAKEAogCjAKQApQCjAKUApgCnAKgAqQCnAKkAqgCmAKUAqwCmAKsArACqAKkApACqAKQAowCsAKsAbACsAGwArQCuAGsArwCuAK8AsACxALIAswCxALMAtACwAK8AtQCwALUAtgC3ALgAsgC3ALIAsQC0ALMAdAC0AHQAuQC2ALUAuAC2ALgAtwB1ALkAdAB1AHQAcwBsAGsArgBsAK4ArQB+AH0AugB+ALoAuwB9AIcAvAB9ALwAugCHAIwAvQCHAL0AvACMAJMAvgCMAL4AvQC/AMAAwQC/AMEAwgDDAMQAwADDAMAAvwDFAMYAxwDFAMcAyADJAMoAxgDJAMYAxQDIAMcAxADIAMQAwwC7ALoAwgC7AMIAwQDLAMwAzQDLAM0AzgDOAM0AzwDOAM8A0ADRANIAzADRAMwAywDQAM8A0wDQANMA1ADUANMA1QDUANUA1gDKAMkA1gDKANYA1QDXAMkAxQDXAMUA2ADJANcA2QDJANkA1gDaAMMAvwDaAL8A2wDbAL8AwgDbAMIA3ADdAMsAzgDdAM4A3gDeAM4A0ADeANAA3wDgANEAywDgAMsA3QDfANAA1ADfANQA4QDiAMgAwwDiAMMA2gDjAOQA0QDjANEA4ADhANQA1gDhANYA2QDYAMUAyADYAMgA4gC6ALwA3AC6ANwAwgC8AL0A5QC8AOUA3AC9AL4A5gC9AOYA5QDnANcA2ADnANgA6ADoANgA4gDoAOIA6QDpAOIA2gDpANoA6gDrAOUA5gDrAOYA7ADtANsA6wDtAOsA7gDvAOkA6gDvAOoA8ADbANwA5QDbAOUA6wDxAOcA6ADxAOgA8gDuAOsA7ADuAOwA8wDyAOgA6QDyAOkA7wD0AO0A7gD0AO4A9QD1AO4A8wD1APMA9gD3APgA+QD3APkA+gD6APkA+wD6APsA/AD8APsA/QD8AP0A/gD/AOAA3QD/AN0AAAEBAd4A3wABAd8AAgEAAd0A3gAAAd4AAQEDAeEA2QADAdkABAEFAeMA4AAFAeAA/wACAd8A4QACAeEAAwEGAQMBBAEGAQQBBwEIAQIBAwEIAQMBBgEJAQEBAgEJAQIBCAHnAAQB2QDnANkA1wDnAPEABwHnAAcBBAEKAQsBDAEKAQwBDQH3AA4BDwH3AA8BDQEQAfgADAEQAQwBEQESAQoBEwESARMBFAEVARYBFwEVARcBGAEZARoBGwEZARsBHAEdAR4BHwEdAR8BIAEhAR0BIAEhASABIgEjASQBIAEjASABHwEiASABJAEiASQBJQEmAScBGwEmARsBKAEpASoBKwEpASsBKAErASwBJgErASYBKAEnAS0BHAEnARwBGwEaASkBKAEaASgBGwEuAS8BMAEuATABMQEsASMBHwEsAR8BJgEyATMBNAEyATQBNQE2ATcBOAE2ATgBOQE6ATsBPAE6ATwBPQEzAT4BPwEzAT8BNAFAAUEBPQFAAT0BPAE7AUIBQwE7AUMBPAE+AUQBRQE+AUUBPwFGAUABPAFGATwBQwFCAUcBSAFCAUgBQwFEAUkBSgFEAUoBRQFLAUYBQwFLAUMBSAFMAU0BTgFMAU4BTwFQAUwBUQFQAVEBUgFTAVQBMgFTATIBVQFWAVcBWAFWAVgBWQFaAVYBWQFaAVkBWwEzATIBVAEzAVQBXAE+ATMBXAE+AVwBXQFEAT4BXQFEAV0BXgFJAUQBXgFJAV4BXwFPAUkBXwFPAV8BYAFMAU8BYAFMAWABUQFQAVIBWgFQAVoBWwE4AVsBWQE4AVkBOQE5AVkBWAE5AVgBYQFiAWMBZAFiAWQBZQFVAWYBYQFVAWEBWAFnAR4BHQFnAR0BaAEhAWkBagEhAWoBawFpAWwBbQFpAW0BagFuAVABWwFuAVsBOAFvAXABcQFvAXEBcgFHAXMBdAFHAXQBSAF1AUsBSAF1AUgBdAFSAXYBdwFSAXcBWgF2AVIBUQF2AVEBeAFeAXkBegFeAXoBXwFUAXsBfAFUAXwBXAF9AVYBWgF9AVoBdwFcAXwBfgFcAX4BXQFTAX8BewFTAXsBVAFfAXoBgAFfAYABYAGBAVcBVgGBAVYBfQF4AVEBYAF4AWABgAFdAX4BeQFdAXkBXgGCAXUBdAGCAXQBgwGEAYUBhgGEAYYBhwGIAYkBigGIAYoBiwFPAU4BSgFPAUoBSQFNAUwBUAFNAVABbgFXAVMBVQFXAVUBWAEyATUBZgEyAWYBVQFXAYEBfwFXAX8BUwGMAY0BiQGMAYkBiAGOAY8BkAGOAZABkQGSAYIBgwGSAYMBkwF6AZQBlQF6AZUBgAGWAX0BdwGWAXcBlwGYAXgBgAGYAYABlQF2AZkBlwF2AZcBdwF7AZoBmwF7AZsBfAF8AZsBnAF8AZwBfgGZAXYBeAGZAXgBmAGdAX8BgQGdAYEBngF+AZwBnwF+AZ8BeQF/AZ0BmgF/AZoBewF5AZ8BlAF5AZQBegGeAYEBfQGeAX0BlgGgAZ0BngGgAZ4BoQGhAZ4BlgGhAZYBogGjAaABoQGjAaEBpAGkAaEBogGkAaIBpQGgAZsBmgGgAZoBnQGWAZcBmQGWAZkBogGZAZgBpQGZAaUBogGlAZgBlQGlAZUBlAGkAaUBlAGkAZQBnwGjAaQBnwGjAZ8BnAGgAaMBnAGgAZwBmwGNAaYBpwGNAacBiQGJAacBqAGJAagBigGHAYYBqQGHAakBqgGrAZMBgwGrAYMBrAGqAa0BrgGqAa4BrwGtAbABsQGtAbEBrgGyAbMBtAGyAbQBtQGzAbYBtwGzAbcBtAG2AbgBuQG2AbkBtwG6AbsBvAG6AbwBvQG+AboBvQG+Ab0BvwHAAcEBwgHAAcIBwwHEAcABwwHEAcMBxQHGAccByAHGAcgByQHKAcsBzAHKAcwBzQHOAa0BqgHOAaoBqQGwAa0BzgGwAc4BzwGyAbABzwGyAc8B0AG2AbMB0QG2AdEB0gG4AbYB0gG4AdIB0wHUAdUB1gHUAdYB1wHYAdkBxwHYAccBxgHNAcwB2gHNAdoB2wGMAYgByQGMAckByAHcAd0B3gHcAd4B3wHgAeEB4gHgAeIB4wHkAeUB5gHkAeYB5wHoAekB6gHoAeoB6wHsAe0B7gHsAe4B7wHwAfEB8gHwAfIB8wH0AfUB9gH0AfYB9wH4AfAB8wH4AfMB+QH6AfQB9wH6AfcB+wH8AfgB+QH8AfkB/QH+AfoB+wH+AfsB/wEAAvwB/QEAAv0BAQICAv4B/wECAv8BAwIEAgUC8gEEAvIB5wHzAfIBBQLzAQUCBgL5AfMBBgL5AQYCBwL9AfkBBwL9AQcCCAIBAv0BCAIBAggCCQLvAe4B4QHvAeEB4AH1AfQB3gH1Ad4BCgLfAd4B9AHfAfQB+gH6Af4BkQH6AZEB3wGOAZEB/gGOAf4BAgILAsYByQELAskBDAINAs0B2wENAtsBDgIPAtgBxgEPAsYBCwKIAYsBDAKIAQwCyQEQAhECDAIQAgwCiwELAgwCEQILAhECEgIPAgsCEgIPAhICEwITAhQCDgITAg4CDwINAg4CFAINAhQCFQIWAhMCEgIWAhICFwIXAhICEQIXAhECGAIZAhoCGwIZAhsCHAIQAh0CGAIQAhgCEQIeAhUCFAIeAhQCHwKwAbIBtQGwAbUBsQHBAb4BvwHBAb8BwgGzAbIB0AGzAdAB0QHbAdoB2QHbAdkB2AHjAeIB5QHjAeUB5AH3AfYB8QH3AfEB8AH7AfcB8AH7AfAB+AH/AfsB+AH/AfgB/AEDAv8B/AEDAvwBAAIOAtsB2AEOAtgBDwIVAiACIQIVAiECDQIfAhQCEwIfAhMCFgIgAhUCHgIgAh4CIgIFAiMCJAIFAiQCBgIGAiQCJQIGAiUCBwIEAiYCIwIEAiMCBQIgAicCKAIgAigCIQLKAc0BDQLKAQ0CIQIIAikCKgIIAioCCQIHAiUCKQIHAikCCAIrAsQBxQErAsUBLAIpAi0CLgIpAi4CKgIvArgB0wEvAtMBMAIjAjECMgIjAjICJAIzAssBygEzAsoBNAInAjUCNgInAjYCKAIlAjcCLQIlAi0CKQInAiACIgInAiICOAIkAjICNwIkAjcCJQI0AsoBIQI0AiECKAImAjkCMQImAjECIwK4AS8COgK4AToCuQEtAjsCPAItAjwCLgIyAj0CPgIyAj4CNwI3Aj4COwI3AjsCLQI1AicCOAI1AjgCPwI5AkACQQI5AkECMQJCAjMCNAJCAjQCQwJEAi8CMAJEAjACRQIvAkQCRgIvAkYCOgIxAkECPQIxAj0CMgJHAjYCNQJHAjUCSAJDAjQCKAJDAigCNgJJAisCLAJJAiwCSgJLAkMCNgJLAjYCRwJMAkkCSgJMAkoCTQI7Ak4CTwI7Ak8CPAI9AlACUQI9AlECPgI+AlECTgI+Ak4COwJIAjUCPwJIAj8CUgJAAlMCVAJAAlQCQQJVAkICQwJVAkMCSwJWAkQCRQJWAkUCVwJEAlYCWAJEAlgCRgJBAlQCUAJBAlACPQJIAlkCWgJIAloCRwJbAloCWQJbAlkCXAJdAksCRwJdAkcCWgJeAkwCTQJeAk0CXwJOAmACYQJOAmECTwJQAmICYwJQAmMCUQJRAmMCYAJRAmACTgJZAkgCUgJZAlICZAJTAmUCZgJTAmYCVAJnAlUCSwJnAksCXQJoAlYCVwJoAlcCaQJWAmgCagJWAmoCWAJrAmwCbQJrAm0CbgJUAmYCYgJUAmICUAJvAmgCaQJvAmkCcAJoAm8CcQJoAnECagJyAnMCbAJyAmwCawJmAnQCdQJmAnUCYgJcAnYCdwJcAncCWwJ4Al0CWgJ4AloCWwJzAnICeQJzAnkCegJ7Al4CXwJ7Al8CfAJgAn0CfgJgAn4CYQJ6AnkCfwJ6An8CgAJiAnUCgQJiAoECYwJjAoECfQJjAn0CYAJcAlkCZAJcAmQCggJlAoMCdAJlAnQCZgKEAmcCXQKEAl0CeAJ9AoUChgJ9AoYCfgJ/AoIChwJ/AocCgAJ1AogCiQJ1AokCgQKBAokChQKBAoUCfQJ2AlwCggJ2AoICfwKDAooCiwKDAosCdAKMAoQCeAKMAngCjQKOAm8CcAKOAnACjwJvAo4CkAJvApACcQKRAocCggKRAoICZAJ0AosCiAJ0AogCdQKSAncCdgKSAnYCkwKNAngCWwKNAlsCdwJkAlIClAJkApQCkQKVAnsCfAKVAnwClgKXAo0CdwKXAncCkgJSAj8CmAJSApgClAKZApUClgKZApYCmgKFApsCnAKFApwChgI/AjgCnQI/Ap0CmAKIAp4CnwKIAp8CiQKJAp8CmwKJApsChQKTAnYCfwKTAn8CeQKKAqACoQKKAqECiwKiAowCjQKiAo0ClwKjAo4CjwKjAo8CpAKOAqMCpQKOAqUCkAI4AiICpgI4AqYCnQKLAqECngKLAp4CiAKSApMCpwKSAqcCqAKpAqoCqAKpAqgCpwKrApcCkgKrApICqAIiAh4CrAIiAqwCpgKtApkCmgKtApoCrgKbAq8CsAKbArACnAIeAh8CsQIeArECrAKeArICswKeArMCnwKfArMCrwKfAq8CmwKnApMCeQKnAnkCcgKgArQCtQKgArUCoQK2AqIClwK2ApcCqwK3AqMCpAK3AqQCuAKjArcCuQKjArkCpQK6ArECHwK6Ah8CFgKhArUCsgKhArICngKvArsCvAKvArwCsAIWAhcCvQIWAr0CugKyAr4CvwKyAr8CswKzAr8CuwKzArsCrwKpAqcCcgKpAnICawK0AsACwQK0AsECtQLCArYCqwLCAqsCwwLEArcCuALEArgCxQK3AsQCxgK3AsYCuQIXAhgCxwIXAscCvQK1AsECvgK1Ar4CsgLIAskCqgLIAqoCqQLDAqsCqALDAqgCqgLKAscCGALKAhgCHQLLAq0CrgLLAq4CzALNAsQCxQLNAsUCzgLEAs0CzwLEAs8CxgLBAtAC0QLBAtECvgLSAsMCqgLSAqoCyQLTAssCzALTAswC1AK7AtUC1gK7AtYCvAK+AtEC1wK+AtcCvwK/AtcC1QK/AtUCuwLIAqkCawLIAmsCbgLAAtgC0ALAAtACwQLZAsICwwLZAsMC0gLaAtkC0gLaAtIC2wLcAt0CyQLcAskCyAJuAm0C3gJuAt4C3wLgAs0CzgLgAs4C4QLNAuAC4gLNAuICzwLjAs8C4gLjAuIC5ALbAtICyQLbAskC3QLlAtMC1ALlAtQC5gLVAucC6ALVAugC1gLRAukC6gLRAuoC1wLXAuoC5wLXAucC1QLIAm4C3wLIAt8C3ALYAusC7ALYAuwC0ALsAukC0QLsAtEC0ALrAuQC4gLrAuIC4ALaAtsC4ALaAuAC4QL+AP0A7QL+AO0C7gLvAhwCGwLvAhsC8ALxAvIC8wLxAvMC9AKmAfUC9gKmAfYCpwHXAdYBvAHXAbwBuwH2AvcCqAH2AqgBpwH4AvkC+gL4AvoC+wL8Av0C/gL8Av4C/wIAAwEDAgMAAwIDAwMEAwADAwMEAwMDBQMGAwQDBQMGAwUDBwMIAwYDBwMIAwcDCQMKAwgDCQMKAwkDCwMMAwoDCwMMAwsDDQMOAw8DEAMOAxADEQMSAw4DEQMSAxEDEwMUAxIDEwMUAxMDFQMWAxQDFQMWAxUDFwMYAxYDFwMYAxcDGQMaAxgDGQMaAxkDGwP/Av4CHAP/AhwDHQMeAx8DIAMeAyADIQMfAyIDIwMfAyMDIAMiAyQDJQMiAyUDIwMkAyYDJwMkAycDJQMoAykDKgMoAyoDKwMsAy0DKQMsAykDLgMmAy0DLwMmAy8DJwMtAywDMAMtAzADLwMxAy4DKQMxAykDKAMtAyYDKgMtAyoDKQMrAzIDMwMrAzMDNAMvAzADNQMvAzUDNgM3AzgDLgM3Ay4DMQMYAxoDOQMYAzkDOgMWAxgDOgMWAzoDOwMUAxYDOwMUAzsDPAMjAyUDPQMjAz0DPgM/A0AD/QI/A/0C/AIOAfcA+gAOAfoAQQMBAwADEQMBAxEDEAMAAwQDEwMAAxMDEQMEAwYDFQMEAxUDEwMGAwgDFwMGAxcDFQMIAwoDGQMIAxkDFwMKAwwDGwMKAxsDGQMDA0IDQwMDA0MDBQMLA0QDRQMLA0UDDQMJA0YDRAMJA0QDCwMHA0cDRgMHA0YDCQMFA0MDRwMFA0cDBwNCA0gDSQNCA0kDQwNEA0oDSwNEA0sDRQNDA0kDTANDA0wDRwNHA0wDTQNHA00DRgNGA00DSgNGA0oDRANIA04DTwNIA08DSQNKA1ADUQNKA1EDSwNJA08DUgNJA1IDTANMA1IDUwNMA1MDTQNNA1MDUANNA1ADSgNOA1QDVQNOA1UDTwNQA1YDVwNQA1cDUQNPA1UDWANPA1gDUgNSA1gDWQNSA1kDUwNTA1kDVgNTA1YDUANUA1oDWwNUA1sDVQNWA1wDXQNWA10DVwNVA1sDXgNVA14DWANYA14DXwNYA18DWQNZA18DXANZA1wDVgNaA2ADYQNaA2EDWwNcA2IDYwNcA2MDXQNbA2EDZANbA2QDXgNeA2QDZQNeA2UDXwNfA2UDYgNfA2IDXANmA2cDaANmA2gDaQNqA2sDbANqA2wDbQNpA2gDbgNpA24DbwNvA24DcANvA3ADcQNxA3ADawNxA2sDagNyA3MDdANyA3QDdQN1A3QDdgN1A3YDdwN4A3kDegN4A3oDewN8A30DfgN8A34DfwN7A3oDcwN7A3MDcgN/A34DgAN/A4ADgQOCA4MDhAOCA4QDhQODA4YDhwODA4cDhAOIA4kDigOIA4oDiwOMA4IDhQOMA4UDjQOOA48DkAOOA5ADkQOGAxIBFAGGAxQBhwOSA5MDFgGSAxYBFQGJA4gDkwOJA5MDkgOQA5QDlQOQA5UDkQOWA5cDHAOWAxwD/gIDAwIDmAMDA5gDQgNIA0IDmANIA5gDmQNOA0gDmQNOA5kDmgNUA04DmgNUA5oDmwNaA1QDmwNaA5sDnANgA1oDnANgA5wDnQOeA58DoAOeA6ADoQOiA6gApwCiA6cAowOfAKIApAOfAKQDpQOmA6cDqAOmA6gDowOmA9IA0QCmA9EA5ACpA6UDpAOpA6QDqgOgA58DqQOgA6kDqgOtAK4AygCtAMoA1QCjAKYAzwCjAM8AzQB1AHYAfwB1AH8AfgCnAKoAzACnAMwA0gCxALQAwQCxAMEAwAB4AHoAgwB4AIMAggC2ALcAxAC2AMQAxwCsAK0A1QCsANUA0wB2AHgAggB2AIIAfwCqAKMAzQCqAM0AzAC0ALkAuwC0ALsAwQC3ALEAwAC3AMAAxACuALAAxgCuAMYAygB+ALsAuQB+ALkAdQCmAKwA0wCmANMAzwCwALYAxwCwAMcAxgB6AHwAhQB6AIUAgwAdAxwDqwMdA6sDrAOXA60DqwOXA6sDHAMlAycDrgMlA64DPQM2A64DJwM2AycDLwP5AvgCrwP5Aq8DsAOxA7IDswOxA7MDtAO1A7YDtAO1A7QDswO3A7MDsgO3A7IDuAO3A7kDtQO3A7UDswO6A7sDvAO6A7wDvQMqA74DMgMqAzIDKwMmAyQDvgMmA74DKgO/A8ADNwO/AzcDMQPBA78DMQPBAzEDKAMoAysDNAMoAzQDwQO9A7wDwgO9A8IDwwPEA8UDtgPEA7YDtQPEA8YDugPEA7oDvQPHA8gD/QLHA/0CQAPJA8oDywPJA8sDzAM8AzsDzQM8A80DzgM7AzoDzwM7A88DzQM6AzkD0AM6A9ADzwPRA9IDDwPRAw8DywPTA9QDAgPTAwIDAQPVA9EDywPVA8sDygPTA9YDHQPTAx0DrAPSA9YDEAPSAxADDwPXA5gDAgPXAwID1APYA9kDfQPYA30DfAPaA9sD2QPaA9kD2APcA40DhQPcA4UD3QN3A3YD3gN3A94D3wOBA4ADeQOBA3kDeAOsA6sD4AOsA+AD4QPiA+MD5APiA+QD5QPmA5kDmAPmA5gD1wPnA+gD6QPnA+kD6gPrA+wD7QPrA+0D7gPvA/AD7APvA+wD6wPxA/IDnQPxA50DnAPzA/EDnAPzA5wDmwP0A/MDmwP0A5sDmgP1A/QDmgP1A5oDmQP2A2ADnQP2A50D9wOQA/gD+QOQA/kDlAP6A/sD/AP6A/wD/QOPA/4D+AOPA/gDkAP/AwAEAQT/AwEEAgQDBAQE/gMDBP4DjwOUA/kDAASUAwAE/wMFBAYEBwQFBAcECAQJBOID5QMJBOUDCgQLBAwE4gMLBOIDCQQNBA4EDwQNBA8EEAQIBAcEDAQIBAwECwQKBOUDEQQKBBEEEgTkA3sDcgPkA3IDEwQUBHwDfwMUBH8DFQTjA3gDewPjA3sD5AMWBIEDeAMWBHgD4wMXBHcD3wMXBN8DGAQVBH8DgQMVBIEDFgQZBBoEGwQZBBsEHAQdBB4EFwEdBBcBFgFBAx8EIARBAyAEIQQiBCMEDwEiBA8BDgEiBA4BQQMiBEEDIQQkBCUEGAEkBBgBFwGUA/8DJgSUAyYElQP/AwIE8AP/A/ADJgQnBCgEKQQnBCkEKgQgBB8EKwQgBCsELATuAu0CKATuAigEJwQtBCIEIQQtBCEELgQtBC8EIwQtBCMEIgTwAwIEMATwAzAE7AMxBDIEiAMxBIgDiwMyBDMEkwMyBJMDiAMuBCEEIAQuBCAENAT6Ah4DIQP6AiED+wLsAzAE+gPsA/oD7QO9A8MDxQO9A8UDxAO1A7kDxgO1A8YDxAP8Av8C0gP8AtID0QOsAzUE1AOsA9QD0wM/A/wC0QM/A9ED1QMBAxAD1gMBA9YD0wP/Ah0D1gP/AtYD0gM2BNcD1AM2BNQDNQQ3BOYD1wM3BNcDNgQ4BPUDmQM4BJkD5gM5BDoEBAQ5BAQEAwQ7BDwEBgQ7BAYEBQQ9BNgDfAM9BHwDFAQyBD4EPwQyBD8EMwQyBDEEQAQyBEAEPgTtA/oD/QPtA/0DQQQzBD8EQgQzBEIEHQRDBEQERQRDBEUERgRHBG8DcQNHBHEDSAQbBEkESgQbBEoEHARLBEwETQRLBE0ETgRPBB4EUARPBFAEUQTwAOoA7QDwAO0A9ABEBFIEUwREBFMERQQwBFQE+wMwBPsD+gMeBB0EQgQeBEIEUARVBGkDbwNVBG8DRwRWBHUDdwNWBHcDFwQzBB0EFgEzBBYBkwNXBFgEGgRXBBoEGQRZBGoDbQNZBG0DWgT2A2YDaQP2A2kDVQRbBFwEDgRbBA4EDQRnA2YD6gNnA+oD6QNIBHEDagNIBGoDWQRPBBkEHARPBBwEJAQ0BF0EUAQ0BFAEQgTaANsA7QDaAO0A6gCKAagBGwKKARsCGgLwAhsCqAHwAqgB9wIZAhwCXgQZAl4EXwQcAu8CYAQcAmAEXgSxA7QD+QKxA/kCsAO0A7YD+gK0A/oC+QIeA/oCtgMeA7YDxQPFA8MDHwPFAx8DHgMiAx8DwwMiA8MDwgMgAyMDPgMgAz4DYQQhAyADYQQhA2EEYgRiBGME+wJiBPsCIQNjBGQE+AJjBPgC+wKvA/gCZASvA2QEZQRmBGcEaARmBGgEaQRqBLgDsgNqBLIDawRrBLIDsQNrBLEDbARsBLEDsANsBLADbQRtBLADrwNtBK8DbgRpATEBMAFpATABbAFvBMkDzANvBMwDcAQPAw4DzAMPA8wDywMOAxIDcAQOA3AEzAO8A7sDMwO8AzMDMgPCA7wDMgPCAzIDvgMkAyIDwgMkA8IDvgNvBHAEPANvBDwDzgMSAxQDPAMSAzwDcAQ6BDkEcQQ6BHEEcgRzBHQEPARzBDwEOwQGBBQEFQQGBBUEBwRSBEQEdQRSBHUEdgR2BHUELAR2BCwEKwRmA/YD9wNmA/cD6gMcBEoEJQQcBCUEJARkA0cESARkA0gEZQMZBE8EUQQZBFEEVwQCBAEEVAQCBFQEMARhA1UERwRhA0cEZAMTBHIDdQMTBHUDVgRiA1kEWgRiA1oEYwNgA/YDVQRgA1UEYQMSBBEEXAQSBFwEWwRlA0gEWQRlA1kEYgMeBE8EJAQeBCQEFwFDBFcEUQRDBFEEdwR3BFEEUAR3BFAEXQR4BHkEegR4BHoEewR8BH0EfgR8BH4EfwSABIEEfQSABH0EfASCBIMEgQSCBIEEgASEBIUEgwSEBIMEggSGBDYAAgCGBAIAewSHBFQAUACHBFAAiASJBIoEiwSJBIsEjASIBFAATACIBEwAjQSOBI8EkASOBJAEkQSNBEwASwCNBEsAjASSBJMElASSBJQElQSJBEQAQACJBEAAlgSXBJgEkwSXBJMEkgSWBEAAPACWBDwAmQSZBDwANgCZBDYAhgSaBJsEnASaBJwEnQSeBJ8EoASeBKAEoQSiBKMEpASiBKQEpQR4BAEAhQR4BIUEhASmBKcEowSmBKMEogR/BH4EpwR/BKcEpgSoBKkEqgSoBKoEqwSsBK0ErgSsBK4ErwSwBLEEsgSwBLIEswS0BHkEtQS0BLUEtgS3BLgEuQS3BLkEugSrBKoEuwSrBLsEvASzBLIEvQSzBL0EvgS2BLUEvwS2BL8EwASKBMEEwgSKBMIEiwTBBIoEuATBBLgEtwTDBMQExQTDBMUExgS+BL0ExwS+BMcEyATABL8EyQTABMkEygTLBMwEiwTLBIsEwgTNBM4EzwTNBM8E0ATKBMkE0QTKBNEE0gTTBNQEzATTBMwEywTVBNYEegTVBHoE1wTSBNEEsQTSBLEEsAR5BLQE1wR5BNcEegTYBNkE1ATYBNQE0wS6BLkE1gS6BNYE1QTaBLoE1QTaBNUE2wTcBKgEqwTcBKsE3QTeBKwErwTeBK8E3wTgBLAEswTgBLME4QTiBLQEtgTiBLYE4wTkBLcEugTkBLoE2gTdBKsEvATdBLwE5QThBLMEvgThBL4E5gTjBLYEwATjBMAE5wTBBOgE6QTBBOkEwgToBMEEtwToBLcE5ATqBMMExgTqBMYE6wTmBL4EyATmBMgE7ATnBMAEygTnBMoE7QTuBMsEwgTuBMIE6QTvBM0E0ATvBNAE8ATtBMoE0gTtBNIE8QTyBNMEywTyBMsE7gTbBNUE1wTbBNcE8wTxBNIEsATxBLAE4AS0BOIE8wS0BPME1wT0BNgE0wT0BNME8gT1BPIE7gT1BO4E9gT3BNsE8wT3BPME+AT5BPEE4AT5BOAE+gTiBPsE+ATiBPgE8wT8BPQE8gT8BPIE9QT9BNoE2wT9BNsE9wT+BNwE3QT+BN0E/wQABd4E3wQABd8EAQX6BOAE4QT6BOEEAgX7BOIE4wT7BOMEAwUEBeQE2gQEBdoE/QT/BN0E5QT/BOUEBQUCBeEE5gQCBeYEBgUDBeME5wQDBecEBwXoBAgFCQXoBAkF6QQIBegE5AQIBeQEBAUKBeoE6wQKBesECwUGBeYE7AQGBewEDAUHBecE7QQHBe0EDQX2BO4E6QT2BOkECQUOBe8E8AQOBfAEDwUNBe0E8QQNBfEE+QQQBfsEAwUQBQMFEQUSBQQF/QQSBf0EEwUUBf8EBQUUBQUFFQUWBQIFBgUWBQYFFwURBQMFBwURBQcFGAUIBRkFGgUIBRoFCQUZBQgFBAUZBQQFEgUbBQoFCwUbBQsFHAUXBQYFDAUXBQwFHQUYBQcFDQUYBQ0FHgUfBfYECQUfBQkFGgUgBQ4FDwUgBQ8FIQUeBQ0F+QQeBfkEIgUjBfUE9gQjBfYEHwUkBfcE+AQkBfgEJQUiBfkE+gQiBfoEJgX7BBAFJQX7BCUF+AQnBfwE9QQnBfUEIwUTBf0E9wQTBfcEJAUoBf4E/wQoBf8EFAUpBQAFAQUpBQEFKgUmBfoEAgUmBQIFFgUQBSsFLAUQBSwFJQUtBScFIwUtBSMFLgUvBRMFJAUvBSQFMAUxBSgFFAUxBRQFMgUzBSkFKgUzBSoFNAU1BSYFFgU1BRYFNgUrBRAFEQUrBREFNwU4BRIFEwU4BRMFLwUyBRQFFQUyBRUFOQU2BRYFFwU2BRcFOgU3BREFGAU3BRgFOwUZBTwFPQUZBT0FGgU8BRkFEgU8BRIFOAU+BRsFHAU+BRwFPwU6BRcFHQU6BR0FQAU7BRgFHgU7BR4FQQVCBR8FGgVCBRoFPQVDBSAFIQVDBSEFRAVBBR4FIgVBBSIFRQUuBSMFHwUuBR8FQgUwBSQFJQUwBSUFLAVFBSIFJgVFBSYFNQVGBUEFRQVGBUUFRwVFBTUFSAVFBUgFRwU1BTYFSQU1BUkFSAU6BUAFSgU6BUoFSwVMBS0FLgVMBS4FTQVDBUQFTgVDBU4FTwUzBTQFUAUzBVAFUQUxBTIFUgUxBVIFUwVUBSsFNwVUBTcFVQUyBTkFVgUyBVYFUgUwBVcFWAUwBVgFLwVJBTYFOgVJBToFSwUuBUIFWQUuBVkFTQU8BVoFWwU8BVsFPQVCBT0FWwVCBVsFWQVcBT4FPwVcBT8FXQU8BTgFXgU8BV4FWgU4BS8FWAU4BVgFXgUwBSwFXwUwBV8FVwVUBV8FLAVUBSwFKwU3BTsFYAU3BWAFVQU7BUEFRgU7BUYFYAVEBTMFUQVEBVEFTgUpBTMFRAUpBUQFIQUABSkFIQUABSEFDwUPBfAE3gQPBd4EAAVGBWEFYgVGBWIFYAVaBWMFZAVaBWQFWwVeBWUFYwVeBWMFWgVcBWYFZwVcBWcFVgVSBWgFaQVSBWkFUwVXBWoFawVXBWsFWAVKBWwFbQVKBW0FSwVVBW4FbwVVBW8FVAVYBWsFZQVYBWUFXgVPBXAFbAVPBWwFSgVHBXEFYQVHBWEFRgVgBWIFbgVgBW4FVQVfBXIFagVfBWoFVwVZBXMFdAVZBXQFTQVQBXUFdgVQBXYFUQVIBXcFcQVIBXEFRwVNBXQFeAVNBXgFTAVbBWQFcwVbBXMFWQVWBWcFaAVWBWgFUgVJBXkFdwVJBXcFSAVUBW8FcgVUBXIFXwVRBXYFegVRBXoFTgVLBW0FeQVLBXkFSQVwBXsFfAVwBXwFbAVxBX0FfgVxBX4FYQVqBX8FgAVqBYAFawV0BYEFggV0BYIFeAVzBYMFgQVzBYEFdAV1BYQFhQV1BYUFdgV3BYYFfQV3BX0FcQVvBYcFiAVvBYgFcgVkBYkFgwVkBYMFcwVnBYoFiwVnBYsFaAV5BYwFhgV5BYYFdwVjBY0FiQVjBYkFZAVlBY4FjQVlBY0FYwV2BYUFjwV2BY8FegVtBZAFjAVtBYwFeQViBZEFkgViBZIFbgVrBYAFjgVrBY4FZQVmBZMFigVmBYoFZwVoBYsFlAVoBZQFaQVsBXwFkAVsBZAFbQVuBZIFhwVuBYcFbwVhBX4FkQVhBZEFYgVyBYgFfwVyBX8FagWDBZUFlgWDBZYFgQWEBZcFmAWEBZgFhQWGBZkFmgWGBZoFfQWHBZsFnAWHBZwFiAWJBZ0FlQWJBZUFgwWKBZ4FnwWKBZ8FiwWMBaAFmQWMBZkFhgWNBaEFnQWNBZ0FiQWOBaIFoQWOBaEFjQWFBZgFowWFBaMFjwWQBaQFoAWQBaAFjAWRBaUFpgWRBaYFkgWABacFogWABaIFjgWTBagFngWTBZ4FigWLBZ8FqQWLBakFlAV8BaoFpAV8BaQFkAWSBaYFmwWSBZsFhwV+BasFpQV+BaUFkQWIBZwFrAWIBawFfwV7Ba0FqgV7BaoFfAV9BZoFqwV9BasFfgV/BawFpwV/BacFgAWBBZYFrgWBBa4FggWvBbAFsQWvBbEFsgWzBbQFtQWzBbUFtgW3BbgFuQW3BbkFugW7BbwFvQW7Bb0FvgW/BcAFwQW/BcEFwgW8BbsFwwW8BcMFxAXABb8FxQXABcUFxgWyBbEFxwWyBccFyAXJBcoFywXJBcsFzAW+Bb0FzQW+Bc0FzgXPBdAF0QXPBdEF0gXTBdQF1QXTBdUF1gW4BbcFygW4BcoFyQXGBcUF1wXGBdcF2AXWBdUF2QXWBdkF2gXbBdwFzgXbBc4FzQXdBd4F1AXdBdQF0wW0BbMFsAW0BbAFrwXQBc8FzAXQBcwFywXcBdsF3wXcBd8F4AXeBd0F2AXeBdgF1wXaBdkF4QXaBeEF4gXjBeQF5QXjBeUF5gW2BbUF4AW2BeAF3wW6BbkF5AW6BeQF4wXIBccFwgXIBcIFwQXiBeEF5gXiBeYF5QXQBZsFpgXQBaYF0QWqBbYF3wWqBd8FpAXFBZ8FngXFBZ4F1wWnBbcFugWnBboFogXRBaYFpQXRBaUFxAWoBd4F1wWoBdcFngXbBaAFpAXbBaQF3wW/BakFnwW/BZ8FxQWiBboF4wWiBeMFoQWhBeMF5gWhBeYFnQWzBa0FowWzBaMFsAWgBdsFzQWgBc0FmQWwBaMFmAWwBZgFsQXhBZUFnQXhBZ0F5gWbBdAFywWbBcsFnAWpBb8FwgWpBcIF5wW9BZoFmQW9BZkFzQWxBZgFlwWxBZcFxwXZBZYFlQXZBZUF4QXoBekFoQPoBaEDoAPqBeADqwPqBasDrQPhA+sFNQThAzUErAPsBegFoAPsBaADqgOqA6QDpwOqA6cD7AWkA6IAqAOkA6gDpwPtBagDogDtBaIAoQBWACUA7gVWAO4F7wXwBe4FJQDwBSUAJADxBfAFJADxBSQAKACaBK0EzwSaBM8EoQStBKwE0AStBNAEzwSsBN4E8ASsBPAE0ATyBdADOQPyBTkD8wX0BRoDGwP0BRsD9QX2BVEDVwP2BVcD9wX4BVoEbQP4BW0D+QX6BUsDUQP6BVED9gX5BW0DbAP5BWwD+wVaBPgF/AVaBPwFYwP9BUUDSwP9BUsD+gX+BQwDDQP+BQ0D/wUABl0DYwMABmMD/AX/BQ0DRQP/BUUD/QX3BVcDXQP3BV0DAAYBBv8F/QUBBv0FAgYDBgAG/AUDBvwFBAYFBv4F/wUFBv8FAQYGBvcFAAYGBgAGAwYHBvYF9wUHBvcFBgYIBvoF9gUIBvYFBwYJBvgF+QUJBvkFCgYCBv0F+gUCBvoFCAb4BQkGBAb4BQQG/AUKBvkF+wUKBvsFCwYMBgoGCwYMBgsGDQYOBgcGBgYOBgYGDwYPBgYGAwYPBgMGEAYQBgMGBAYQBgQGEQYSBgUGAQYSBgEGEwYJBhQGEQYJBhEGBAYTBgEGAgYTBgIGFQYUBgkGCgYUBgoGDAYVBgIGCAYVBggGFgYWBggGBwYWBgcGDgYaA/QF8wUaA/MFOQMXBvQF9QUXBvUFGAb+BQUGGAb+BRgG9QUFBhIGGQYFBhkGGAb+BfUFGwP+BRsDDAMaBhMGFQYaBhUGGwYbBhUGFgYbBhYGHAYcBhYGDgYcBg4GHQYdBg4GDwYdBg8GHgYeBg8GEAYeBhAGHwYgBhIGEwYgBhMGGgYhBhkGEgYhBhIGIAYiBiMG0AMiBtAD8gUjBiQGzwMjBs8D0AMkBiUGzQMkBs0DzwMlBiYGzgMlBs4DzQMmBicGbwQmBm8EzgMnBigGyQMnBskDbwQoBikGygMoBsoDyQMqBikGugMqBroDxgMqBisGPwMqBj8D1QMsBisGuQMsBrkDtwMsBi0GxwMsBscDQAMuBi0GuAMuBrgDagQZARwBYwEZAWMBYgEvBmMBHAEvBhwBLQEwBjEG9QIwBvUCpgEyBjAGpgEyBqYBjQEzBjQGjAEzBowByAE1BjMGyAE1BsgBxwE2BjUGxwE2BscB2QE2BjcGwgE2BsIBvwE4BjcG2gE4BtoBzAE5BjgGzAE5BswBywE6BjkGywE6BssBMwI6BjsGSgI6BkoCLAI8BjsGQgI8BkICVQI9BjwGVQI9BlUCZwI9Bj4GfAI9BnwCXwI+Bj8GlgI+BpYCfAJABj8GjAJABowCogJBBkAGogJBBqICtgJBBkIGzAJBBswCrgJCBkMG1AJCBtQCzAJDBkQG5gJDBuYC1AJFBkQG2gJFBtoC4QJFBkYG0wJFBtMC5QJGBkcGywJGBssC0wJIBkcGxQJIBsUCuAJIBkkGmQJIBpkCrQJKBkkGpAJKBqQCjwJLBkoGjwJLBo8CcAJLBkwGXgJLBl4CewJMBk0GTAJMBkwCXgJOBk0GVwJOBlcCRQJPBk4GRQJPBkUCMAJPBlAGxAFPBsQBKwJRBlAG0wFRBtMB0gFSBlEG0gFSBtIB0QFTBlIG0QFTBtEB0AFTBlQGugFTBroBvgFVBlQGzwFVBs8BzgFVBlYG1wFVBtcBuwFXBlgG9AJXBvQC1AFYBlkG8QJYBvEC9AJnAVoGLwZnAS8GLQFnAWgBWwZnAVsGWgbAA78DJAbAAyQGIwa/A8EDJQa/AyUGJAbBAzQDJgbBAyYGJQY0AzMDJwY0AycGJgYzA7sDKAYzAygGJwa7A7oDKQa7AykGKAbVA8oDKQbVAykGKgbGA7kDKwbGAysGKgZAAz8DKwZAAysGLAa3A7gDLQa3Ay0GLAZcBl0GZgFcBmYBNQFeBlsGaAFeBmgBawFeBmsBagFeBmoBXwbzAvICMQbzAjEGMAbVAfMCMAbVATAGMga8AdYBNAa8ATQGMwa9AbwBMwa9ATMGNQa/Ab0BNQa/ATUGNgbZAdoBNwbZATcGNgbDAcIBNwbDATcGOAbFAcMBOAbFATgGOQYsAsUBOQYsAjkGOgYzAkICOwYzAjsGOgZNAkoCOwZNAjsGPAZfAk0CPAZfAjwGPQZnAoQCPgZnAj4GPQaEAowCPwaEAj8GPgaaApYCPwaaAj8GQAauApoCQAauAkAGQQa2AsICQga2AkIGQQbCAtkCQwbCAkMGQgbZAtoCRAbZAkQGQwblAuYCRAblAkQGRQbhAs4CRgbhAkYGRQbOAsUCRwbOAkcGRgatAssCRwatAkcGSAa4AqQCSQa4AkkGSAaVApkCSQaVAkkGSgZ7ApUCSgZ7AkoGSwZwAmkCTAZwAkwGSwZpAlcCTQZpAk0GTAZJAkwCTQZJAk0GTgYrAkkCTgYrAk4GTwYwAtMBUAYwAlAGTwbAAcQBUAbAAVAGUQbBAcABUQbBAVEGUga+AcEBUga+AVIGUwbQAc8BVAbQAVQGUwa7AboBVAa7AVQGVQbOAakBVgbOAVYGVQaGAYUBWAaGAVgGVwaFAWAGWQaFAVkGWAZhBl8GagFhBmoBbQFiBmMGZAZiBmQGZQZjBmYGZwZjBmcGZAZmBmgGaQZmBmkGZwZqBmsGbAZqBmwGbQZrBm4GbwZrBm8GbAZuBnAGcQZuBnEGbwZwBnIGcwZwBnMGcQZyBnQGdQZyBnUGcwZ0BnYGdwZ0BncGdQYFAAAAAwAFAAMABgCFBAEAAACFBAAACACDBIUECACDBAgADQCBBIMEDQCBBA0AEAB9BIEEEAB9BBAAEwB+BH0EEwB+BBMAFgCnBH4EFgCnBBYAGQCjBKcEGQCjBBkAHACkBKMEHACkBBwAHwCfBKQEHwCfBB8AIgCcBJsEKACcBCgAJwCTBJgEKgCTBCoAKQCUBJMEKQCUBCkALwCPBJQELwCPBC8AMgA4AAYAAwA4AAMANQA6ADgANQA6ADUAOwA+ADoAOwA+ADsAPwBCAD4APwBCAD8AQwBIAEcASgBIAEoASQBOAEgASQBOAEkATwBSAE4ATwBSAE8AUwBHAEIAQwBHAEMASgCgBPEFKACgBCgAmwS4AGcAaAC4AGgAsgCrAGIAYwCrAGMAbACcAFgAWQCcAFkAXACgAFUAVgCgAFYAoQBrAGQAZQBrAGUArwB3AG4AbwB3AG8AeQB5AG8AcAB5AHAAewAPAAwAZAAPAGQAYwCkAGAAYQCkAGEApQA9AEEAcQA9AHEAagCpAF8AYACpAGAApAChAFYA7wWhAO8F7QWiA10AXgCiA14AqAByAG0AbgByAG4AdwCvAGUAZgCvAGYAtQC1AGYAZwC1AGcAuABBAEYAbQBBAG0AcQCzAGkAagCzAGoAdAClAGEAYgClAGIAqwAuAC0AWgAuAFoAWQCyAGgAaQCyAGkAswCeAFcAWACeAFgAnACoAF4AXwCoAF8AqQDwBSAAIQDwBSEA7gV4BmEGbQF4Bm0BbAEwAXkGeAYwAXgGbAF6BnsGfAZ6BnwGfQZ+Bn8GgAZ+BoAGgQaCBoMGhAaCBoQGhQaGBocGfwaGBn8GfgaCBoUGLAGCBiwBKwE3ATYBXwY3AV8GYQaIBokGgwaIBoMGggaIBoIGKwGIBisBKgF9BnwGhwZ9BocGhgY3AYoGbgE3AW4BOAGLBowGjQaLBo0GjgZ1BncGjwZ1Bo8GkAZzBnUGkAZzBpAGkQZxBnMGkQZxBpEGkgaSBpMGbwaSBm8GcQZKAU4B6gFKAeoB6QGUBuoBTgGUBk4BTQGVBpYGbgGVBm4BigZFAUoBcwFFAXMBRwE/AUUBRwE/AUcBQgE0AT8BQgE0AUIBOwE7AToBNQE7ATUBNAE1AToBlwY1AZcGXAYtAScBHgEtAR4BZwGEAZgGYAaEAWAGhQE6AT0BZAE6AWQBlwZlAWQBPQFlAT0BQQHxBSIAIADxBSAA8AWZBjIAMwCZBjMAmgaaBjMANACaBjQAmwacBpsGNACcBjQAVwDvBe4FIQDvBSEAXQCdBp4GngCdBp4AnQDoBewF5ADoBeQA4wDpBegF4wDpBeMABQFpASEBIgFpASIBMQExASIBJQExASUBLgGTBp8GbAaTBmwGbwYvAaAGeQYvAXkGMAEdASEBawEdAWsBaAHqBYwDjQPqBY0D4APtBaIDowPtBaMDqAPSAKYDowPSAKMDpwCnA6YD5ACnA+QA7AWhBnoGfQahBn0GiwbhA+ADjQPhA40D3AObAJoAjgabAI4GjQaVBJQEjwSVBI8EjgSlBKQEnwSlBJ8EngS8BLsExAS8BMQEwwTIBMcEzgTIBM4EzQTlBLwEwwTlBMME6gTsBMgEzQTsBM0E7wQFBeUE6gQFBeoECgUMBewE7wQMBe8EDgUVBQUFCgUVBQoFGwUdBQwFDgUdBQ4FIAU5BRUFGwU5BRsFPgVABR0FIAVABSAFQwVABUMFTwVABU8FSgVWBTkFPgVWBT4FXAVdBaIGZgVdBWYFXAVOBXoFcAVOBXAFTwV6BY8FewV6BXsFcAWiBqMGkwWiBpMFZgWjBqQGqAWjBqgFkwWPBaMFrQWPBa0FewXVBa4FlgXVBZYF2QW3BacFrAW3BawFygW8BasFmgW8BZoFvQWtBbMFtgWtBbYFqgXHBZcF5wXHBecFwgXUBaQGrgXUBa4F1QXeBagFpAbeBaQG1AWfBqUGbQafBm0GbAagBJ8EIgCgBCIA8QWQBI8EMgCQBDIAmQbtBe8FXQDtBV0AogOeBpwGVwCeBlcAngCmBqcGYASmBmAE7wKoBqEGiwaoBosGjgapBjYBOQGpBjkBYQEnASYBHwEnAR8BHgFhAWYBXQZhAV0GqQasAXMBSgGsAUoB6QGqBqsGYgaqBmIGZQaVBooGeAaVBngGeQZzAawBgwFzAYMBdAHvAvACrAbvAqwGpgZ5BqAGrQZ5Bq0GlQauBqwG8AKuBvAC9wL3AvYCrwb3Aq8GrgawBq8G9gKwBvYC9QKXBmQBYwGXBmMBLwZcBpcGLwZcBi8GWgZaBlsGXQZaBl0GXAapBl0GWwapBlsGXgZeBl8GNgFeBjYBqQaxBrIGLwGxBi8BLgGKBjcBYQaKBmEGeAazBrAG9QKzBvUCMQYxBvICtAYxBrQGswa1BrQG8gK1BvIC8QK2BrUG8QK2BvECWQZZBmAGtwZZBrcGtgZgBpgGuAZgBrgGtwagBm8BcgGgBnIBrQa5BroGuwa5BrsGvAagBi8BsgagBrIGbwFoBIEGiwBoBIsAhgBpBm0GpQZpBqUGvQa9Br4GZwa9BmcGaQZnBH4GgQZnBIEGaAS+Br8GZAa+BmQGZwa/BsAGZQa/BmUGZAaMBoYGfgaMBn4GZwTBBsIGwwbBBsMGxAZlBsAGxQZlBsUGqgbGBscGqgbGBqoGxQbHBsYGyAbHBsgGyQbJBsgGygbJBsoGywbBBswGywbBBssGygbNBswGwQbNBsEGxAYuBs4GxwMuBscDLQbPBtAG0QbPBtEG0gaVAI8AgwaVAIMGiQaPAI4AhAaPAIQGgwbTBtQG1QbTBtUG1gbXBoQGjgDXBo4AgAbYBtkG2gbYBtoGzwbUBtsG3AbUBtwG1QbdBt4G3wbdBt8G4AbhBuIG2QbhBtkG2AbgBt8G4gbgBuIG4QbjBtsG5AbjBuQG5QbmBucG6AbmBugG2gbjBuUG3gbjBt4G3QbZBukG5gbZBuYG2gbiBuoG6QbiBukG2QbrBuwGzAbrBswGzQbKBu0GwgbKBsIGwQbsBu4GywbsBssGzAbuBu8GyQbuBskGywbwBtcGgAbwBoAGfwZ/BocG8QZ/BvEG8AbvBvIGxwbvBscGyQbyBqsGqgbyBqoGxwbzBvQG9QbzBvUG9gb0BvcG+Ab0BvgG9QYAAQEBCQEAAQkB+Qb/AAAB+Qb/APkG+gYFAf8A+gYFAfoG+wb7BvwG6QX7BukFBQH8Bv0GoQP8BqED6QX9Bv4GngP9Bp4DoQP/BvMG9gb/BvYGAAcoBAEHAgcoBAIHKQTtAgMHAQftAgEHKAT7AAQHBQf7AAUH/QD4ABABBgf4AAYH+QD5AAYHBAf5AAQH+wD9AAUHAwf9AAMH7QL4BvcGBwf4BgcHCAcIBwcHCQcIBwkHCwELAQkHEQELAREBDAEABwoH7QYAB+0G/wYKBwsHwgYKB8IG7QYLBwwHwwYLB8MGwgaZAKgGjgaZAI4GmgDEBsMGDQfEBg0HDgfaBugG0AbaBtAGzwYPBxAH1AYPB9QG0wYRB9gGzwYRB88G0gYQB+QG2wYQB9sG1AYSB90G4AYSB+AGEwcUB+EG2AYUB9gGEQcTB+AG4QYTB+EGFAcVB9wG2wYVB9sG4wYVB+MG3QYVB90GEgffBhYH6gbfBuoG4gYXB/EGhwYXB4cGfAYYBxcHfAYYB3wGewYZB3ABGAcZBxgHewYZBxoHcQEZB3EBcAHTBtYGGwfTBhsHHAfeBh0HFgfeBhYH3wblBh4HHQflBh0H3gblBuQGHwflBh8HHgduBCAH5wZuBOcG5gbkBhAHIQfkBiEHHwciB84GHwciBx8HIQcNB8MGDAcNBwwHIwdBA/oA/ABBA/wAHwQfBPwA/gAfBP4AKwQTAQoBDQETAQ0BDwH4APcADQH4AA0BDAEIBwsBCgEIBwoBEgErBP4A7gIrBO4CdgT2BvUGgwP2BoMDggP1BvgGhgP1BoYDgwMAB/YGggMAB4IDjAP4BggHEgH4BhIBhgMjBwwHlwMjB5cDlgMMBwsHrQMMB60DlwNSBCcEKgRSBCoEUwR2BO4CJwR2BCcEUgQKB+oFrQMKB60DCwcKBwAHjAMKB4wD6gWWA/4C/QKWA/0CyAMdB2oEawQdB2sEFgebAI0GZgSbAGYEnQCdAGYEaQSdAGkEnQZ9BoYGjAZ9BowGiwaOAIsAgQaOAIEGgAbNBsQGDgfNBg4HJAe7BroGHAe7BhwHGwdwAW8BsgZwAbIGGAe3BhsH1ga3BtYGtgbWBtUGtQbWBrUGtgYXBxgHsgYXB7IGsQaxBiUH8QaxBvEGFwfVBtwGtAbVBrQGtQbcBhUHswbcBrMGtAYlASUHsQYlAbEGLgEVBxIHsAYVB7AGswYlByYH8AYlB/AG8QavBrAGEgevBhIHEwclASQBJgclASYHJQcnByYHJAEnByQBIwGFBicHIwGFBiMBLAEnB9cG8AYnB/AGJgfXBicHhQbXBoUGhAauBq8GEweuBhMHFAesBq4GFAesBhQHEQcRB9IGpgYRB6YGrAbSBtEGpwbSBqcGpga8BrsGuAa8BrgGKAdtBmkGaAZtBmgGagbuAykHKgfuAyoHKwcsBy0HKwcsBysH5wPyAy4HLQfyAy0HLAcvB+8DLgcvBy4HMAcxBy8HMAcxBzAHMgczBzEHMgczBzIHNAc1BzMHNAc1BzQHNgdLBDUHNgdLBDYHNwc4BDgHOQc4BDkHNwcwBy4H8gMwB/ID8QMrByoH6AMrB+gD5wM2BzQH9AM2B/QD9QM3BzYH9QM3B/UDOAT3AywH5wP3A+cD6gMyBzAH8QMyB/ED8wM0BzIH8wM0B/MD9AOdA/IDLAedAywH9wPmAzcEOAfmAzgHOAS4BrsGGwe4BhsHtwY6BzsHPAc6BzwHPQfTBhwHOgfTBjoHDwc7BzoHHAc7BxwHuga5Bj4HOwe5BjsHugY6Bz0HPwc6Bz8HDwc/ByEHEAc/BxAHDwcWB2sEbAQWB2wE6gbqBmwEbQTqBm0E6QbpBm0EbgTpBm4E5gYeBy4GagQeB2oEHQceBx8HzgYeB84GLgavA2UEIAevAyAHbgTIA8cDzgbIA84GIgckBw4HQAckB0AHQQdCB0MHRAdCB0QHRQciByEHPwciBz8HRgdDB3oGRwdDB0cHRAciB0YHDQciBw0HIwcZB0MHQgcZB0IHGgd6BkMHGQd6BhkHewZGB0AHDgdGBw4HDQfIAyIHIwfIAyMHlgM9B0AHRgc9B0YHPweNBowGZwSNBmcEZgRABz0HPAdABzwHQQdFB0QHngNFB54D/gafA54DRAefA0QHRwdHB0gHqQNHB6kDnwNIB0kHpQNIB6UDqQOfAKUDSQefAEkHSgdKB0sHoABKB6AAnwBVAKAASwdVAEsHTAdMB00HJgBMByYAVQAjACYATQcjAE0HTgcnACMATgcnAE4HTwfIBv8G7QbIBu0GygbIBsYG8wbIBvMG/wbGBsUG9AbGBvQG8wb3BvQGxQb3BsUGwAYHB/cGwAYHB8AGvwYJBwcHvwYJB78GvgYRAQkHvgYRAb4GvQbKBawFnAXKBZwFywWXBYQFUAeXBVAH5wWEBXUFUQeEBVEHUAdSB1EHdQVSB3UFUAVTB1IHUAVTB1AFNAU0BSoFVAc0BVQHUwcqBQEFVQcqBVUHVAcBBd8EVgcBBVYHVQffBK8EVwffBFcHVgevBK4EWAevBFgHVwdZB1gHrgRZB64EnQRPB1oHnARPB5wEJwC9BqUGEAG9BhABEQEGBxABpQYGB6UGnwYEBwYHnwYEB58GkwYFBwQHkwYFB5MGkgaSBpEGAweSBgMHBQeRBpAGAQeRBgEHAweQBo8GAgeQBgIHAQerBbwFxAWrBcQFpQXnBVAHlAXnBZQFqQWCBa4FpAaCBaQGowZIB0cHegZIB3oGoQahBqgGSQehBkkHSAdKB0kHqAZKB6gGmQCZAFsASweZAEsHSgdpBGgEhgBpBIYAhQCdBmkEhQCdBoUAfACeBp0GfACeBnwAewDSBdEFxAXSBcQFwwXPBdIFyQXPBckFzAXSBcMFuAXSBbgFyQXDBbsFuQXDBbkFuAW7Bb4F5AW7BeQFuQW+Bc4F5QW+BeUF5AXiBeUFzgXiBc4F3AXcBeAF2gXcBdoF4gXWBdoF4AXWBeAFtQXTBdYFtQXTBbUFtAXdBdMFtAXdBbQFrwWvBbIF2AWvBdgF3QWyBcgFxgWyBcYF2AXABcYFyAXABcgFwQVQB1EHaQVQB2kFlAVTBWkFUQdTBVEHUgdSB1MHMQVSBzEFUwUoBTEFUwcoBVMHVAdUB1UH/gRUB/4EKAVVB1YH3ARVB9wE/gSoBNwEVgeoBFYHVwepBKgEVwepBFcHWAeXBKkEWAeXBFgHWQcqAJgEWgcqAFoHTwdPB04HKwBPBysAKgBOB00HLQBOBy0AKwBaAC0ATQdaAE0HTAdMB0sHWwBMB1sAWgCcBp4GewCcBnsAcABwAFEAmwZwAJsGnAaaBpsGUQCaBlEAUgCZBpoGUgCZBlIAUwBTAFQAkARTAJAEmQaHBNkExQSHBMUEkQTGBMUE2QTGBNkE2ATrBMYE2ATrBNgE9AT0BPwECwX0BAsF6wQcBQsF/AQcBfwEJwUnBS0FPwUnBT8FHAUtBUwFXQUtBV0FPwWiBl0FTAWiBkwFeAV4BYIFowZ4BaMGogYkB1sH6wYkB+sGzQY7Bz4HXAc7B1wHPAdBBzwHXAdBB1wHXQdBB10HWwdBB1sHJAcoB7gGmAYoB5gGXgdfB14HmAZfB5gGhAFgB4cBqgFgB6oBrwHfAZEBkAHfAZAB3AH0AvMC1QH0AtUB1AGrAegB3QGrAd0B3AHeAd0BYQfeAWEHCgLtAWIHXwftAV8HYAcdAhACGgIdAhoCGQKLAYoBGgKLARoCEAIdAhkCXwQdAl8EygI0BjIGjQE0Bo0BjAFWBlcG1AFWBtQB1wHWAdUBMgbWATIGNAapAYYBVwapAVcGVgZfB4QBhwFfB4cBYAe0AbcBYwe0AWMH5gG1AbQB5gG1AeYB5QHlAeIBsQHlAbEBtQGuAbEB4gGuAeIB4QGvAa4B4QGvAeEB7gFgB68B7gFgB+4B7QEoB14HlgYoB5YGlQZfB2IHlgZfB5YGXgeVBq0GvAaVBrwGKAetBnIBuQatBrkGvAZyAXEBPgdyAT4HuQZxARoHXAdxAVwHPgcaB0IHXQcaB10HXAdbB10HQgdbB0IHRQdFB/4G6wZFB+sGWwePAZIBkwGPAZMBkAHcAZABkwHcAZMBqwHdAegB6wHdAesBYQesAekB6AGsAegBqwFjB2QHJgJjByYCBALxAeQB5wHxAecB8gFlB+wBYQdlB2EH6wH2AeMB5AH2AeQB8QEKAu8B4AEKAuAB9QFhB+wB7wFhB+8BCgL1AeAB4wH1AeMB9gFjBwQC5wFjB+cB5gFkB2YHOQJkBzkCJgJmB2cHQAJmB0ACOQJnB2gHUwJnB1MCQAJoB2kHZQJoB2UCUwJpB2oHgwJpB4MCZQJqB2sHigJqB4oCgwJrB2wHoAJrB6ACigJsB20HtAJsB7QCoAJtB24HwAJtB8ACtAJuB+MC2AJuB9gCwALjAuQC6wLjAusC2AJiB+0B7AFiB+wBZQeWBpQGTQGWBk0BbgGWBmIHZQeWBmUHlAbrAeoBlAbrAZQGZQfbAt0C6wLbAusC4ALdAtwC7ALdAuwC6wLsAucC6gLsAuoC6QLcAt8C5wLcAucC7ALfAt4C6ALfAugC5wLGAs8C4wLGAuMCbgduB20HuQJuB7kCxgJtB2wHpQJtB6UCuQJsB2sHkAJsB5ACpQJrB2oHcQJrB3ECkAJqAnECagdqAmoHaQdpB2gHWAJpB1gCagJoB2cHRgJoB0YCWAJnB2YHOgJnBzoCRgJmB2QHuQFmB7kBOgK3AbkBZAe3AWQHYwfsBusG/gbsBv4G/QbuBuwG/QbuBv0G/AbvBu4G/AbvBvwG+wbyBu8G+wbyBvsG+garBvIG+garBvoG+QZiBqsG+QZiBvkGCQEJAQgBYwYJAWMGYgYIAQYBZgYIAWYGYwYGAQcBaAYGAWgGZgZqBmgGBwFqBgcB8QDxAPIAawbxAGsGagbyAO8AbgbyAG4GawbvAPAAcAbvAHAGbgbwAPQAcgbwAHIGcAb0APUAdAb0AHQGcgb1APYAdgb1AHYGdAblA+QDEwTlAxMEEQQMBBYE4wMMBOMD4gMOBBcEGAQOBBgEDwQHBBUEFgQHBBYEDAQ8BD0EFAQ8BBQEBgRcBFYEFwRcBBcEDgQRBBMEVgQRBFYEXATaA9gDPQTaAz0Ebwc9BDwEdAQ9BHQEbwdOBAMEjwNOBI8DjgNNBDkEAwRNBAMETgQvBHAHcQcvBHEHIwRyB0AEMQRyBzEEcweLA3QHcweLA3MHMQR0B3UHdgd0B3YHcwdwB3cHeAdwB3gHcQd5B3IHcwd5B3MHdgd1B3oHewd1B3sHdgd3B3wHfQd3B30HeAd+B3kHdgd+B3YHewc4B38HgAc4B4AHOQdMBIEHggdMBIIHTQQ2BIMHhAc2BIQHNwR/BzgHNwR/BzcEhAc2BDUE6wU2BOsFgwdxBDkETQRxBE0EggeHAxQBeAeHA3gHfQdxB3gHFAFxBxQBEwF6B3UHhQd6B4UHhgeLA4oDhweLA4cHdAeHB4UHdQeHB3UHdAcTAQ8BIwQTASMEcQeEA4cDfQeEA30HiAfdA4UDhAPdA4QDiAeJB9sD2gOJB9oDigeLB3IEcQSLB3EEjAeNB9wD3QONB90DjgePB5AHkQePB5EHkgeTB+sF4QOTB+EDlAeVB38HhAeVB4QHlgeXB5gHmQeXB5kHmgebB5wHnQebB50HngefB34HewefB3sHoAeOB90DiAeOB4gHoQeiB6MHpAeiB6QHpQemB6cHqAemB6gHqQelB6QHqgelB6oHqweMB3EEggeMB4IHrAepB6gHrQepB60HrgevB7AHmAevB5gHlwexB7IHkAexB5AHjweKB9oDbweKB28Hswe0B7UHtge0B7YHtwe4B7kHuge4B7oHuwe8B70Hqge8B6oHvge/B6cHtge/B7YHwAfBB8IHmQfBB5kHwwecB8QHxQecB8UHnQekB8YHvgekB74HqgfHB7UHwgfHB8IHwQeyB8gHyQeyB8kHkAenB78HygenB8oHqAewB8sHzAewB8wHmAfNB84HkQfNB5EHzwfQB9EH0gfQB9IH0wfTB9IHugfTB7oH1AeoB8oH1QeoB9UHrQeQB8kHzweQB88HkQe1B8cHwAe1B8AHtgejB9YHxgejB8YHpAe5B9cH1Ae5B9QHugfYB9kHzgfYB84HzQeYB8wHwweYB8MHmQfEB5wHrQfEB60H1QfWB9oH2wfWB9sHxgfXB9wH3QfXB90H1AfeB9gHzQfeB80H3wfMB+AH4QfMB+EHwwfiB8QH1QfiB9UH4wfkB7wHvgfkB74H5QfmB78HwAfmB8AH5wfoB8EHwwfoB8MH4QfEB+IH6QfEB+kHxQfGB9sH5QfGB+UHvgfqB8cHwQfqB8EH6AfIB+sH7AfIB+wHyQe/B+YH7Qe/B+0HygfLB+4H4AfLB+AHzAffB80HzwffB88H7wfwB9AH0wfwB9MH8QfxB9MH1AfxB9QH3QfKB+0H4wfKB+MH1QfJB+wH7wfJB+8HzwfHB+oH5wfHB+cHwAfyB/MH9AfyB/QH9Qf2B/cH+Af2B/gH+Qf6B/sH/Af6B/wH/Qf+B/8HAAj+BwAIAQgCCAMIBAgCCAQIBQgGCAcICAgGCAgICQj1B/QHCgj1BwoICwgMCA0IDggMCA4IDwgFCAQIEAgFCBAIEQgSCBMI+wcSCPsH+gcUCBUI9wcUCPcH9gcWCBcICggWCAoIGAgZCP8HFwgZCBcIFggaCBsI/AcaCPwHHAgdCB4IHwgdCB8IIAggCB8ICAggCAgIIQgiCCMIGwgiCBsIGggkCA0I+AckCPgHJQgmCCcIEAgmCBAIKAgpCBUIAAgpCAAIKggrCCwILQgrCC0ILggvCDAIMQgvCDEIMggzCDQINQgzCDUINggsCCsINwgsCDcIOAg5CDoIOwg5CDsIPAg9CD4IPwg9CD8IQAhBCEIIQwhBCEMIRAguCC0IRQguCEUIRghACD8INghACDYINQhHCEgISQhHCEkISghLCEwIQghLCEIIQQhNCE4ITwhNCE8IUAg6CDkIRAg6CEQIQwhCCFEIUghCCFIIQwhMCFMIUQhMCFEIQgg0CFQIVQg0CFUINQhWCC8IMghWCDIIVwgvCFYIWAgvCFgIWQhaCCsILghaCC4IWwhcCD0IQAhcCEAIXQhICF4IXwhICF8ISQhgCFAIYQhgCGEIYghjCGQIOwhjCDsIZQhJCF8IZghJCGYIZwgrCFoIaAgrCGgINwhZCFgIYghZCGIIYQhkCGMIaQhkCGkIRghXCDIIZwhXCGcIZghqCGsIVAhqCFQINAhsCDoIQwhsCEMIUghtCE0IUAhtCFAIYAgCCAUI2wcCCNsH2gcFCBEI5QcFCOUH2wfkB+UHEQjkBxEIbgjuB+QHbgjuB24I8gfyB/UH4AfyB+AH7gf1BwsI4Qf1B+EH4AfoB+EHCwjoBwsIbwgtB+sD7gMtB+4DKwcuB+8D6wMuB+sDLQc+BC0ELgQ+BC4EPwQ+BEAELwQ+BC8ELQQ/BC4ENAQ/BDQEQgRXBEMERgRXBEYEWAQ3BzkHTAQ3B0wESwQgBCwEXQQgBF0ENAREBEMEdwREBHcEdQR1BHcEXQR1BF0ELATtA0EEKQftAykH7gMmBPAD7wMmBO8DLweVAyYELweVAy8HMQeRA5UDMQeRAzEHMweOA5EDMweOAzMHNQdOBI4DNQdOBDUHSwRABHIHcAdABHAHLwRyB3kHdwdyB3cHcAd5B34HfAd5B3wHdwc5B4AHgQc5B4EHTARwCL0HsAdwCLAHrweeB50HuQeeB7kHuAe9B7wHywe9B8sHsAedB8UH1wedB9cHuQfFB+kH3AfFB9wH1we8B+QH7ge8B+4HywduCCcI8wduCPMH8gcPCA4IBwgPCAcIBgheCEgINwheCDcIaAhdCEAINQhdCDUIVQhbCC4IRghbCEYIaQg6CGwIZQg6CGUIOwjqB+gHbwjqB28I/gf+BwEI5wf+B+cH6gckCHEIcggkCHIIcwh0CHUIdgh0CHYIKAh3CHgIeQh3CHkIeggpCHsIfAgpCHwIfQh+CH8IgAh+CIAIgQh9CHwIggh9CIIIJQh6CHkIgwh6CIMIHAgZCIQIhQgZCIUIKgiGCIcIdQiGCHUIdAiICIkIigiICIoIIQiBCIAIiwiBCIsIGAgmCIwIfwgmCH8IfghzCHIIiQhzCIkIiAgVCBQIAQgVCAEIAAjmB+cHAQjmBwEIFAgUCPYH7QcUCO0H5gf2B/kH4wf2B+MH7QfiB+MH+QfiB/kHDAgMCA8I6QcMCOkH4gcfCI0ICQgfCAkICAjcB+kHDwjcBw8IBghQCE8IjghQCI4IYQhKCEkIZwhKCGcIjwgNCAwI+QcNCPkH+AeQCGoINAiQCDQIMwj/B/4Hbwj/B28IFwgeCJEIjQgeCI0IHwgGCAkI3QcGCN0H3AcbCJII/QcbCP0H/AfxB90HCQjxBwkIjQgnCG4IEQgnCBEIEAgXCG8ICwgXCAsICgjwB/EHjQjwB40IkQgjCJMIkggjCJIIGwgSCPoH7AcSCOwH6wf6B/0H7wf6B+8H7AffB+8H/QffB/0HkgjeB98HkgjeB5IIkwhkCJQIPAhkCDwIOwgwCC8IWQgwCFkIlQiVCFkIYQiVCGEIjghICEcIOAhICDgINwiVCI4IlgiVCJYIlwgyCDEIjwgyCI8IZwgwCJUIlwgwCJcImAiYCJkIMQiYCDEIMAiZCJoIjwiZCI8IMQhKCI8ImghKCJoImwhHCEoImwhHCJsInAicCJ0IOAicCDgIRwgsCDgInQgsCJ0IngieCJ8ILQieCC0ILAifCKAIRQifCEUILQiUCEUIoAiUCKAIoQiUCGQIRgiUCEYIRQihCKIIPAihCDwIlAg5CDwIogg5CKIIowijCKQIRAijCEQIOQhBCEQIpAhBCKQIpQhLCEEIpQhLCKUIpginCKgIPwinCD8IPgioCKkINgioCDYIPwgzCDYIqQgzCKkIqgiQCDMIqgiQCKoIqwisCK0ITwisCE8ITgitCJYIjgitCI4ITwiuCK8IpAiuCKQIowiwCLEIlgiwCJYIrQhrCG0IhwhrCIcIsgizCK4IowizCKMIogi0CLMIogi0CKIIoQhrCGoITQhrCE0IbQi1CLEItgi1CLYItwi4CLkItgi4CLYIugisCE4IkAisCJAIqwi7CLUItwi7CLcIvAi9CLsIvAi9CLwIvgi/CJ0InAi/CJwIvgi8CLcIwAi8CMAIwQhqCJAITghqCE4ITQi3CLYIuQi3CLkIwAjBCMAIwgjBCMIIwwi6CLYIsQi6CLEIsAiXCJYIsQiXCLEItQiYCJcItQiYCLUIuwiZCJgIuwiZCLsIvQjCCMQIrwjCCK8IrgjFCMQIuQjFCLkIuAi+CLwIwQi+CMEIvwirCKoIugirCLoIsAiqCKkIuAiqCLgIugjACLkIxAjACMQIwgi9CJsImgi9CJoImQimCKUIxgimCMYIpwjFCLgIqQjFCKkIqAjGCK8IxAjGCMQIxQi/CMEIwwi/CMMIxwilCKQIrwilCK8IxgjHCMMIswjHCLMItAjDCMIIrgjDCK4IswjHCJ4InQjHCJ0Ivwi+CJwImwi+CJsIvQihCKAInwihCJ8ItAi0CJ8Ingi0CJ4IxwjICBYIGAjICBgIiwiECBkIFgiECBYIyAjJCBoIHAjJCBwIgwjKCB0IIAjKCCAIywjLCCAIIQjLCCEIigiyCCIIGgiyCBoIyQhxCCQIJQhxCCUIggiMCCYIKAiMCCgIdgh7CCkIKgh7CCoIhQgNCCQIcwgNCHMIDggECHQIKAgECCgIEAgTCHcIeggTCHoI+wcVCCkIfQgVCH0I9wfzB34IgQjzB4EI9Af3B30IJQj3ByUI+Af7B3oIHAj7BxwI/Af/BxkIKgj/ByoIAAgDCIYIdAgDCHQIBAgHCIgIIQgHCCEICAj0B4EIGAj0BxgICggnCCYIfggnCH4I8wcOCHMIiAgOCIgIBwiMCHYIYgiMCGIIWAh/CIwIWAh/CFgIVghWCFcIgAhWCIAIfwhXCGYIiwhXCIsIgAjICIsIZgjICGYIXwiECMgIXwiECF8IXgheCGgIhQheCIUIhAh7CIUIaAh7CGgIWghaCFsIfAhaCHwIewhbCGkIgghbCIIIfAhxCIIIaQhxCGkIYwhjCGUIcghjCHIIcQiJCHIIZQiJCGUIbAhsCFIIighsCIoIiQjLCIoIUgjLCFIIUQjKCMsIUQjKCFEIUwhcCF0IeQhcCHkIeAhdCFUIgwhdCIMIeQjJCIMIVQjJCFUIVAiyCMkIVAiyCFQIawhtCGAIdQhtCHUIhwhgCGIIdghgCHYIdQjZB8wIzQjZB80IzgfRB84IzwjRB88I0ge1B7QH0Ai1B9AIwgfRCI8HkgfRCJIHswenB6YHtwenB7cHtgecB5sHrgecB64HrQfeB5MIAgjeBwII2gfSCJcHmgfSCJoHoQeVB5sHngeVB54H0wi9B3AIqwe9B6sHqgfCB9AImgfCB5oHmQfUCKIHpQfUCKUH1QiTB6YHqQeTB6kH1gjVCKUHqwfVCKsHoAeTCCMIAwiTCAMIAgjSB88IuwfSB7sHugfWCKkHrgfWCK4HlgfXCK8HlwfXCJcH0gjYCLEHjwfYCI8H0QjOB80IkgfOB5IHkQeNB7QHtweNB7cHlAfZCLgHuwfZCLsHrAefB3AIrwefB68H1wjTCJ4HuAfTCLgH2QjMCIkHigfMCIoHzQjOCIsHjAfOCIwHzwi0B40Hjge0B44H0AimB5MHlAemB5QHtwebB5UHlgebB5YHrgdwCJ8HoAdwCKAHqwfQCI4HoQfQCKEHmgfPCIwHrAfPCKwHuwfNCIoHswfNCLMHkgenCD4ISwinCEsIpgh0BNEIswd0BLMHbweGCAMIIwiGCCMIIgh9B9IIoQd9B6EHiAd/B5UH0wh/B9MIgAeGB9QI1QiGB9UIegfrBZMH1gjrBdYIgwd6B9UIoAd6B6AHeweGCCIIsgiGCLIIhwiDB9YIlgeDB5YHhAd8B9cI0gh8B9IIfQdzBNgI0QhzBNEIdATcA40HlAfcA5QH4QOBB9kIrAeBB6wHggd+B58H1wh+B9cIfAeAB9MI2QiAB9kIgQfGCMUIqAjGCKgIpwirCLAIrQirCK0IrAhMCEsIPghMCD4IPQhTCEwIPQhTCD0IXAhcCHgIyghcCMoIUwgdCMoIeAgdCHgIdwh3CBMIHgh3CB4IHQiRCB4IEwiRCBMIEgjwB5EIEgjwBxII6wfQB/AH6wfQB+sHyAfIB7IH0QfIB9EH0AfOCNEHsgfOCLIHsQeLB84IsQeLB7EH2AjYCHMEcgTYCHIEiwdzBDsEOgRzBDoEcgQEBDoEOwQEBDsEBQQFBAgE/gMFBP4DBAQIBAsE+AMIBPgD/gPaB9YH2AfaB9gH3gfZB9gH1gfZB9YHowfMCNkHowfMCKMHogeJB8wIogeJB6IH1AjUCIYH2wPUCNsDiQfZA9sDhgfZA4YHhQd9A9kDhQd9A4UHhwd+A30Dhwd+A4cHigOAA34DigOAA4oDiQN5A4ADiQN5A4kDkgN6A3kDkgN6A5IDFQFzA3oDFQFzAxUBGAF0A3MDGAF0AxgBJQR2A3QDJQR2AyUESgTeA3YDSgTeA0oESQQLBAkE+QMLBPkD+AMJBAoEAAQJBAAE+QMKBBIEAQQKBAEEAARUBAEEEgRUBBIEWwRbBA0E+wNbBPsDVAQNBBAE/AMNBPwD+wMBAHgEewQBAHsEAgDRBHwEfwTRBH8EsQTJBIAEfATJBHwE0QS/BIIEgAS/BIAEyQS1BIQEggS1BIIEvwTWBIYEewTWBHsEegTZBIcEiATZBIgE1AREAIkEjAREAIwESwDUBIgEjQTUBI0EzATEBI4EkQTEBJEExQTMBI0EjATMBIwEiwSqBJIElQSqBJUEuwSKBIkElgSKBJYEuASpBJcEkgSpBJIEqgS4BJYEmQS4BJkEuQS5BJkEhgS5BIYE1gStBJoEnQStBJ0ErgTOBJ4EoQTOBKEEzwS9BKIEpQS9BKUExwR5BHgEhAR5BIQEtQSyBKYEogSyBKIEvQSxBH8EpgSxBKYEsgSbBJoEoQSbBKEEoAS7BJUEjgS7BI4ExATHBKUEngTHBJ4EzgRaB1kHnQRaB50EnASYBJcEWQeYBFkHWgdUAIcEkQRUAJEEkATaCNsI3AjaCNwI3QjeCN8I4AjeCOAI4QjiCOMI4QjiCOEI2gjjCOQI3gjjCN4I4QjlCOYI5AjlCOQI4wjnCOUI4wjnCOMI4gjoCOkI5gjoCOYI5QjqCOgI5QjqCOUI5wjrCOwI6QjrCOkI6AjtCOsI6AjtCOgI6gjuCO8I7AjuCOwI6wjwCO4I6wjwCOsI7QjxCPII7wjxCO8I7gjzCPEI7gjzCO4I8Aj0CPUI8gj0CPII8Qj2CPQI8Qj2CPEI8wj3CPgI9Qj3CPUI9Aj5CPcI9Aj5CPQI9gj6CPsI+Aj6CPgI9wj8CPoI9wj8CPcI+Qj9CP4I/wj9CP8IAAkBCf0IAAkBCQAJAgkDCQQJBQkDCQUJBgkECQcJCAkECQgJBQkJCQoJBAkJCQQJAwkKCQsJBwkKCQcJBAkMCQ0JCgkMCQoJCQkNCQ4JCwkNCQsJCgkPCRAJ3AgPCdwI2wgRCRIJ4AgRCeAI3wgTCRQJEgkTCRIJEQkVCRYJEAkVCRAJDwkXCRgJFAkXCRQJEwkZCRoJFgkZCRYJFQkbCRwJGAkbCRgJFwkdCR4JGgkdCRoJGQkfCSAJIQkfCSEJIgkjCSQJJQkjCSUJJgknCSgJIAknCSAJHwkpCSoJJAkpCSQJIwkrCSwJKAkrCSgJJwktCS4JKgktCSoJKQkvCTAJ/wgvCf8I/ggxCTIJCwkxCQsJDgkyCTMJBwkyCQcJCwkzCTQJNQkzCTUJNgk3CTgJ+Ag3CfgI+wg4CTkJ9Qg4CfUI+Ag5CToJ8gg5CfII9Qg6CTsJ7wg6Ce8I8gg7CTwJ7Ag7CewI7wg8CT0J6Qg8CekI7Ag+CT8J5Ag+CeQI5ghACUEJ3whACd8I3ghBCUIJEQlBCREJ3wg/CUAJ3gg/Cd4I5AhDCUQJFwlDCRcJEwlCCUMJEwlCCRMJEQk9CUUJRgk9CUYJPglHCUgJHwlHCR8JIglICUkJJwlICScJHwlJCUoJKwlJCSsJJwlLCUwJTQlLCU0JRwkiCSEJHAkiCRwJGwkmCSUJHgkmCR4JHQlECU4JTAlECUwJSwlPCVAJTQlPCU0JTAlQCVEJUglQCVIJTQlRCVMJVAlRCVQJUglTCVUJVglTCVYJVAlXCVgJWQlXCVkJWglbCVwJXQlbCV0JXglcCV8JYAlcCWAJXQlYCVsJXglYCV4JWQlhCWIJWAlhCVgJVwliCWMJWwliCVsJWAljCWQJXAljCVwJWwlkCWUJXwlkCV8JXAlmCWcJYglmCWIJYQloCWUJaQloCWkJaglnCWsJYwlnCWMJYglrCWwJZAlrCWQJYwlsCWkJZQlsCWUJZAmTAJQAZwmTAGcJZglqCWkJlgBqCZYAlQCUAJcAawmUAGsJZwmXAJgAbAmXAGwJawmYAJYAaQmYAGkJbAk1CTQJbQk1CW0JbglvCW0JNAlvCTQJcAlxCW8JcAlxCXAJcglzCXQJdQlzCXUJdgl3CXgJeQl3CXkJegl7CXwJfQl7CX0Jfgl4CX8JgAl4CYAJeQl8CXcJegl8CXoJfQl/CYEJRQl/CUUJgAmCCYMJhAmCCYQJRgmFCYYJhwmFCYcJiAmDCYkJigmDCYoJhAmLCYUJiAmLCYgJjAmGCY0JTgmGCU4JhwmJCYsJjAmJCYwJiglPCUwJTglPCU4JjQlFCYEJgglFCYIJRglaCY4JjwlaCY8JVwlXCY8JkAlXCZAJYQlhCZAJkQlhCZEJZglmCZEJvgBmCb4AkwCSCZMJlAmSCZQJlQmWCZIJlQmWCZUJlwmYCZkJmgmYCZoJmwmcCZgJmwmcCZsJnQmZCZYJlwmZCZcJmgmOCZQJkwmOCZMJjwmeCZ8JoAmeCaAJoQmfCaIJowmfCaMJoAmkCZ4JoQmkCaEJpQmiCaYJpwmiCacJowmmCagJqQmmCakJpwmdCakJqAmdCagJnAmqCasJmAmqCZgJnAmcCagJrAmcCawJqgmtCa4JkgmtCZIJlgmuCa8JkwmuCZMJkgmwCbEJnwmwCZ8JngmxCbIJogmxCaIJnwmzCbAJngmzCZ4JpAmyCbQJpgmyCaYJogm1Ca0Jlgm1CZYJmQm2CbMJpAm2CaQJtwm0CawJqAm0CagJpgmrCbUJmQmrCZkJmAmPCZMJrwmPCa8JkAmQCa8JuAmQCbgJkQmRCbgJ5gCRCeYAvgC5CboJqwm5CasJqgm6CbsJtQm6CbUJqwm7CbwJrQm7Ca0JtQm9Cb4Jvwm9Cb8JrgnACcEJvAnACbwJuwmuCb8JuAmuCbgJrwnCCcMJugnCCboJuQm+CfMA7AC+CewAvwnDCcAJuwnDCbsJugnECcUJvgnECb4JvQnFCfYA8wDFCfMAvgnGCccJyAnGCcgJyQnHCcoJywnHCcsJyAnKCcwJzQnKCc0JywnOCc8JsAnOCbAJswnQCdEJsgnQCbIJsQnPCdAJsQnPCbEJsAnSCdMJrAnSCawJtAnUCc4JswnUCbMJtgnRCdIJtAnRCbQJsgnVCdYJ0wnVCdMJ0gnXCdUJ0gnXCdIJ0QnYCdcJ0QnYCdEJ0Am5CaoJrAm5CawJ0wm5CdMJ1gm5CdYJwgnZCdoJ2wnZCdsJ3AnGCdoJ3QnGCd0J3gnfCeAJ2wnfCdsJyQnhCeIJ4wnhCeMJ2QnkCeUJ5gnkCeYJ5wkZAegJ6QkZAekJGgHqCesJ7AnqCewJ7QnuCe8J6wnuCesJ6gnwCewJ6wnwCesJ8QnvCfIJ8QnvCfEJ6wnzCfQJ6QnzCekJ9QkpAfQJ9gkpAfYJKgH2CfQJ8wn2CfMJ9wn1CekJ6An1CegJ+AkaAekJ9AkaAfQJKQH5CfoJ+wn5CfsJ/An3CfMJ7An3CewJ8An9Cf4J/wn9Cf8JAAoBCgIKAwoBCgMKBAoFCgYKBwoFCgcKCAoACv8JCQoACgkKCgpAAQcKBgpAAQYKQQEICgcKCwoICgsKDAoKCgkKDQoKCg0KDgpGAQsKBwpGAQcKQAEMCgsKDwoMCg8KEAoOCg0KEQoOChEKEgpLAQ8KCwpLAQsKRgETChQKFQoTChUKFgoXChgKGQoXChkKEwoaChsK/QkaCv0JHAodCh4KHwodCh8KIAohCiIKHgohCh4KHQoACiMKHAoAChwK/QkKCiQKIwoKCiMKAAoOCiUKJAoOCiQKCgoSCiYKJQoSCiUKDgoUCicKJgoUCiYKEgoTChkKJwoTCicKFAoXCiIKIQoXCiEKGAoDCgIKHgoDCh4KIgoCCigKHwoCCh8KHgpiAWUBKQpiASkKKgobCh8KKAobCigKKwosCi0K6gksCuoJ7QnuCS4KLwruCS8KMAowCi8KMQowCjEKMgozCgMKIgozCiIKFwo0CjUKNgo0CjYKNwoQCg8KOAoQCjgKOQp1ATgKDwp1AQ8KSwEYCiEKOgoYCjoKOwo7CjwKGQo7ChkKGAolCiYKPQolCj0KPgocCiMKPwocCj8KQApBCjoKIQpBCiEKHQojCiQKQgojCkIKPwoaChwKQAoaCkAKQwomCicKRAomCkQKPQpFCkEKHQpFCh0KIAo8CkQKJwo8CicKGQokCiUKPgokCj4KQgqCAUYKOAqCATgKdQFHCkgKSQpHCkkKSgpLCkwKTQpLCk0KTgoUChIKEQoUChEKFQoWCjMKFwoWChcKEwogCh8KGwogChsKGgr9CRsKKwr9CSsK/gkgChoKQwogCkMKRQpPCksKTgpPCk4KUAqOAVEKUgqOAVIKjwGSAVMKRgqSAUYKggE9CkQKVAo9ClQKVQpWClcKOgpWCjoKQQpYClQKRApYCkQKPAo7CjoKVwo7ClcKWQpACj8KWgpACloKWwo/CkIKXAo/ClwKWgpZClgKPApZCjwKOwpdCl4KRQpdCkUKQwpCCj4KXwpCCl8KXApDCkAKWwpDClsKXQo+Cj0KVQo+ClUKXwpeClYKQQpeCkEKRQpgCmEKXgpgCl4KXQphCmIKVgphClYKXgpjCmQKYQpjCmEKYApkCmUKYgpkCmIKYQpgCl0KWwpgClsKWgpWCmIKWQpWClkKVwpZCmIKZQpZCmUKWAplClUKVAplClQKWApkCl8KVQpkClUKZQpjClwKXwpjCl8KZApgCloKXApgClwKYwpQCk4KZgpQCmYKZwpOCk0KaApOCmgKZgpICmkKagpICmoKSQprCmwKRgprCkYKUwppCm0KbgppCm4KbwpvCm4KcApvCnAKcQpyCnMKdApyCnQKdQp1CnQKdgp1CnYKdwp3CnYKeAp3CngKeQp6CnsKfAp6CnwKfQp+Cn8Kewp+CnsKegqACoEKggqACoIKgwqECoUKgQqECoEKgAqGCocKiAqGCogKiQqKCosKjAqKCowKjQqOCmoKaQqOCmkKbwpxCo8KjgpxCo4KbwpyCpAKjwpyCo8KcQp3CpEKkgp3CpIKdQp5CpMKkQp5CpEKdwqUCpUKlgqUCpYKlwqYCoYKiQqYCokKmQqLCpoKmwqLCpsKjApPCogKhwpPCocKSwqcCp0KngqcCp4KnwqgCqEKogqgCqIKowqkCqUKpgqkCqYKpwqoCqkKqgqoCqoKqwqsCq0KrgqsCq4KrwqwCrEKsgqwCrIKswq0CrUKtgq0CrYKtwq4CrkKsQq4CrEKsAq6CrsKtQq6CrUKtAq8Cr0KuQq8CrkKuAq+Cr8Kuwq+CrsKugoAAgECvQoAAr0KvAoCAgMCvwoCAr8KvgrACqUKsgrACrIKwQqxCsIKwQqxCsEKsgq5CsMKwgq5CsIKsQq9CsQKwwq9CsMKuQoBAgkCxAoBAsQKvQqtCqAKowqtCqMKrgq3CsUKngq3Cp4KtAqdCroKtAqdCrQKngq6Cp0KUQq6ClEKvgqOAQICvgqOAb4KUQrGCscKhwrGCocKhgrICskKmgrICpoKiwrKCsYKhgrKCoYKmApLCocKxwpLCscKTArLCkwKxwrLCscKzArGCs0KzArGCswKxwrKCs4KzQrKCs0KxgrOCsoKyQrOCskKzwrICtAKzwrICs8KyQrRCtIKzQrRCs0KzgrSCtMKzArSCswKzQrUCtUK1grUCtYK1wrLCswK0wrLCtMK2ArZCtoKzwrZCs8K0ApxCnAKcwpxCnMKcgqDCoIKfwqDCn8Kfgp1CpIKkAp1CpAKcgqaCpgKmQqaCpkKmwqhCqQKpwqhCqcKogq1CrAKswq1CrMKtgq7CrgKsAq7CrAKtQq/CrwKuAq/CrgKuwoDAgACvAoDArwKvwrJCsoKmArJCpgKmgrQCsgK2wrQCtsK3AraCtEKzgraCs4KzwrcCt0K2QrcCtkK0ArBCsIK3grBCt4K3wrCCsMK4ArCCuAK3grACsEK3wrACt8K4QrcCtsK4grcCuIK4wqKCtsKyAqKCsgKiwrECgkCKgLECioC5ArDCsQK5ArDCuQK4ArlCuYKhQrlCoUKhArdCqYCrALdCqwC2QrnCugKkwrnCpMKeQrfCt4K6QrfCukK6grrCuwKigrrCooKjQrjCuIK7QrjCu0K7grgCuQK7wrgCu8K8ArjCvEK3QrjCt0K3AreCuAK8AreCvAK6QrsCuIK2wrsCtsKigrhCt8K6grhCuoK8gp5CngK8wp5CvMK5wrpCvAK9ArpCvQK9QrwCu8K9grwCvYK9AruCvcK8QruCvEK4wryCuoK+AryCvgK+Qr6CvsK7Ar6CuwK6wr8Cv0K6Ar8CugK5wrnCvMK/grnCv4K/ArqCukK9QrqCvUK+Ar/CgAL7gr/Cu4K7Qr7Cu0K4gr7CuIK7AoBCwIL5goBC+YK5QoDC/8K7QoDC+0K+woECwULAgsECwILAQv2CjwCTwL2Ck8CBgv1CvQKBwv1CgcLCAv0CvYKBgv0CgYLBwsACwkL9woAC/cK7gr5CvgKCgv5CgoLCwsMCwML+woMC/sK+goNCw4L/QoNC/0K/Ar8Cv4KDwv8Cg8LDQv4CvUKCAv4CggLCgsAC/8KEAsACxALEQsSCxMLEQsSCxELEAsUCxAL/woUC/8KAwsVCxYLBQsVCwULBAsGC08CYQIGC2ECFwsICwcLGAsICxgLGQsHCwYLFwsHCxcLGAsRCxoLCQsRCwkLAAsLCwoLGwsLCxsLHAsdCxQLAwsdCwMLDAseCx8LDgseCw4LDQsNCw8LIAsNCyALHgshCyILbQIhC20CbAIKCwgLGQsKCxkLGwsjCyQLHwsjCx8LHgseCyALJQseCyULIwsmCyELbAImC2wCcwIbCxkLJwsbCycLKAsTCxILKQsTCykLKgsrCxILEAsrCxALFAtzAnoCLAtzAiwLJgstCy4LFgstCxYLFQsXC2ECfgIXC34CLwt6AoACMAt6AjALLAsZCxgLMQsZCzELJwsYCxcLLwsYCy8LMQsTCzILGgsTCxoLEQscCxsLKAscCygLMws0CysLFAs0CxQLHQsvC34ChgIvC4YCNQswC4AChwIwC4cCMgsnCzELNgsnCzYLNwsxCy8LNQsxCzULNgsqCzALMgsqCzILEwszCygLOAszCzgLOQs6CzsLKws6CysLNAs8Cz0LJAs8CyQLIwsjCyULPgsjCz4LPAuRAhoLMguRAjILhwIoCycLNwsoCzcLOAs/C0ALKgs/CyoLKQs7CykLEgs7CxILKwsaC5EClAIaC5QCCQtBC0ILLgtBCy4LLQtDCz8LKQtDCykLOwsJC5QCmAIJC5gC9wpEC0ULQgtEC0ILQQs1C4YCnAI1C5wCRgv3CpgCnQL3Cp0C8Qo3CzYLRws3C0cLSAs2CzULRgs2C0YLRwtACywLMAtACzALKgs5CzgLSQs5C0kLSgtLC0MLOwtLCzsLOgtMC00LPQtMCz0LPAs8Cz4LTgs8C04LTAs4CzcLSAs4C0gLSQs/C08LUAs/C1ALQAtRC1ALTwtRC08LUgtTC08LPwtTCz8LQwvSCr0CxwLSCscC0wpUC1ULRQtUC0ULRAtGC5wCsAJGC7ACVgtIC0cLVwtIC1cLWAtHC0YLVgtHC1YLVwtQCyYLLAtQCywLQAtKC0kLWQtKC1kLWgtbC1MLQwtbC0MLSwtcC10LTQtcC00LTAtMC04LXgtMC14LXAu6AtEK2gq6AtoKsQJJC0gLWAtJC1gLWQtWC7ACvAJWC7wCXwtYC1cLYAtYC2ALYQtXC1YLXwtXC18LYAtRCyELJgtRCyYLUAtaC1kLYgtaC2ILYwtkC2ULUwtkC1MLWwtmC2cLXQtmC10LXAtcC14LaAtcC2gLZgtZC1gLYQtZC2ELYgtpC1ELUgtpC1ILagtlC1ILTwtlC08LUwvUCl8EXgTUCl4E1QprC2wLVQtrC1ULVAttC24LZwttC2cLZgtmC2gLbwtmC28LbQtiC2ELcAtiC3ALcQtyC2oLUgtyC1ILZQtzC3QLbAtzC2wLawtfC7wC1gJfC9YCdQthC2ALdgthC3YLcAtgC18LdQtgC3ULdgtpCyILIQtpCyELUQtjC2ILcQtjC3ELdwt4C3ILZQt4C2ULZAt5C3oLcgt5C3ILeAt7C2kLagt7C2oLfAsiC30L3gIiC94CbQJ+C38Lbgt+C24LbQttC28LgAttC4ALfguBC4ILgAuBC4ALbwt6C3wLagt6C2oLcguDC4QLdAuDC3QLcwt1C9YC6AJ1C+gChQtwC3YLhgtwC4YLhwt2C3ULhQt2C4ULhgtpC3sLfQtpC30LIgt3C3ELiAt3C4gLiQuIC3ELcAuIC3ALhwuJC34LgAuJC4ALggt5C38Lfgt5C34LegvMCYoLiwvMCYsLzQmMC40L1gqMC9YK1QqOC48LkAuOC5ALkQtnCmYKkgtnCpILkwuVCn0KfAqVCnwKlgqSC2YKaAqSC2gKlAuVC5YLlwuVC5cLmAuZC5oLmwuZC5sLnAudC54LnwudC58LoAuhC6ILnguhC54LnQujC6QLogujC6ILoQulC6YLpAulC6QLowunC6gLpgunC6YLpQupC6oLqAupC6gLpwurC6wLrQurC60LrguvC7ALrAuvC6wLqwuxC7ILsAuxC7ALrwuzC7QLsguzC7ILsQu1C7YLtAu1C7QLswu3C7gLtgu3C7YLtQuaC7kLuguaC7oLmwu7C7wLvQu7C70Lvgu+C70Lvwu+C78LwAvAC78LwQvAC8ELwgvCC8ELwwvCC8MLxAvFC8YLxwvFC8cLyAvJC8oLyAvJC8gLywvEC8MLzAvEC8wLywvLC8wLzQvLC80LyQvOC8ULyAvOC8gLygvLC8gLxwvLC8cLxAvGC88L0AvGC9AL0QvMCzYDNQPMCzUDzQvSC84LygvSC8oL0wu1C9QL1Qu1C9ULtwuzC9YL1AuzC9QLtQuxC9cL1guxC9YLswu/Cz4DPQO/Cz0DwQvYC5kLnAvYC5wL2QveCdoLxwneCccJxgmgC60LrAugC6wLnQudC6wLsAudC7ALoQuhC7ALsguhC7ILowujC7ILtAujC7QLpQulC7QLtgulC7YLpwunC7YLuAunC7gLqQueC6IL2wueC9sL3AuoC6oL3QuoC90L3gumC6gL3gumC94L3wukC6YL3wukC98L4AuiC6QL4AuiC+AL2wvcC9sL4QvcC+EL4gveC90L4wveC+ML5AvbC+AL5QvbC+UL4QvgC98L5gvgC+YL5QvfC94L5AvfC+QL5gviC+EL5wviC+cL6AvkC+ML6QvkC+kL6gvhC+UL6wvhC+sL5wvlC+YL7AvlC+wL6wvmC+QL6gvmC+oL7AvoC+cL7QvoC+0L7gvqC+kL7wvqC+8L8AvnC+sL8QvnC/EL7QvrC+wL8gvrC/IL8QvsC+oL8AvsC/AL8gvuC+0L8wvuC/ML9AvwC+8L9QvwC/UL9gvtC/EL9wvtC/cL8wvxC/IL+AvxC/gL9wvyC/AL9gvyC/YL+Av0C/ML+Qv0C/kL+gv2C/UL+wv2C/sL/AvzC/cL/QvzC/0L+Qv3C/gL/gv3C/4L/Qv4C/YL/Av4C/wL/gv/CwAMaAP/C2gDZwMBDAIMbAMBDGwDawMADAMMbgMADG4DaAMDDAQMcAMDDHADbgMEDAEMawMEDGsDcAMFDAYMBwwFDAcMCAwGDAkMCgwGDAoMBwwLDAwMDQwLDA0MDgwPDBAMEQwPDBEMEgwMDAUMCAwMDAgMDQwQDBMMFAwQDBQMEQwVDBYMFwwVDBcMGAwYDBcMGQwYDBkMGgwbDBwMHQwbDB0MHgwfDCAMFgwfDBYMFQwhDCIMIwwhDCMMJAwaDBkM4gkaDOIJ4QklDOQJ5wklDOcJJgweDCUMJgweDCYMGwwjDCIMJwwjDCcMKAwpDJsLugspDLoLKgyeC9wLKwyeCysMnwviCywMKwziCysM3AvoCy0MLAzoCywM4gvuCy4MLQzuCy0M6Av0Cy8MLgz0Cy4M7gv6CzAMLwz6Cy8M9AsxDDIMMwwxDDMMNAw1DDYMewk1DHsJfglzCTcMOAxzCTgMdAk5DDYMOgw5DDoMOww5DLcJpAk5DKQJpQk8DD0MOAw8DDgMNwwzDD0MPAwzDDwMNAyBCakJnQmBCZ0Jggl3CaAJowl3CaMJeAlPCVoJWQlPCVkJUAl7CaUJoQl7CaEJfAmFCZUJlAmFCZQJhglRCV4JXQlRCV0JUwmJCZoJlwmJCZcJiwl/CacJqQl/CakJgQlQCVkJXglQCV4JUQl8CaEJoAl8CaAJdwmGCZQJjgmGCY4JjQmLCZcJlQmLCZUJhQmCCZ0JmwmCCZsJgwlaCU8JjQlaCY0Jjgl4CaMJpwl4CacJfwmDCZsJmgmDCZoJiQlTCV0JYAlTCWAJVQm5Cz4MPwy5Cz8MugsqDLoLPwwqDD8MQAzBCz0DrgPBC64Dwws2A8wLwws2A8MLrgOYC0EMQgyYC0IMlQtDDEQMRQxDDEUMRgxHDEUMRAxHDEQMSAxJDEoMRgxJDEYMRQxJDEUMRwxJDEcMSwxMDE0MTgxMDE4MTwzHC8YL0QvHC9ELUAzEC8cLUAzEC1AMwgtRDM4L0gtRDNILUgxTDMULzgtTDM4LUQzFC1MMzwvFC88LxgtNDFQMVQxNDFUMTgxWDEcMSAxWDEgMVwxWDE0MTAxWDEwMWAxZDNkLnAtZDJwLWgxbDFwMXQxbDF0MXgzXC18MYAzXC2AM1gvWC2AMYQzWC2EM1AvUC2EMYgzUC2IM1QtjDF0MrgtjDK4LZAxlDKALnwtlDJ8LZgxnDF4MXQxnDF0MYwxlDD4MuQtlDLkLaAxkDK4LrQtkDK0LaAxpDGYMnwtpDJ8LKwxqDA8MEgxqDBIMawxsDGoMawxsDGsMbQxuDG8MFgxuDBYMIAwJDN8D3gMJDN4DCgwTDAsMDgwTDA4MFAw+DHAMcQw+DHEMPwxyDHMMdAxyDHQMdQx2DGkMKwx2DCsMLAx3DHgM6QN3DOkD6AN5DHoMewx5DHsMfAx9DHkMfAx9DHwMfgx/DC8MMAx/DDAMgAyBDC4MLwyBDC8MfwyCDC0MLgyCDC4MgQyDDCwMLQyDDC0MggyEDIUMMAyEDDAM+gsjDCgMhgwjDIYMhwyIDP0D/AOIDPwDiQwkDCMMhwwkDIcMigyLDIwMjQyLDI0MjgyPDCQMigyPDIoMkAwoDIsMjgwoDI4MhgyRDJIMkwyRDJMMlAyVDJYMcwyVDHMMcgyXDJUMcgyXDHIMmAyZDBAEDwSZDA8EmgySDJcMmAySDJgMkwyWDJsMnAyWDJwMcwx0DJ0MBQx0DAUMDAyeDJ8MEAyeDBAMDwx1DHQMDAx1DAwMCwygDHUMCwygDAsMEwyhDBgE3wOhDN8DCQyfDKAMEwyfDBMMEAyiDKMMGwSiDBsEGgSkDOcJ5gmkDOYJpQzaC6YMpwzaC6cMqAypDN4J3QmpDN0JqgypDKYM2gupDNoL3gmrDOYJ5QmrDOUJrAwoDCcMrQwoDK0MiwyLDK0MfgyLDH4MjAyuDCoEKQSuDCkErwynDLAMsQynDLEMqAyKC64MrwyKC68MiwuyDLMMpgyyDKYMqQyyDKkMqgyyDKoMtAx+DHwMtQx+DLUMjAy2DBwMGwy2DBsMtwy3DBsMJgy3DCYMuAyzDLkMpwyzDKcMpgyXC5YLvAuXC7wLuwt8DHsMiAx8DIgMtQxNDFYMVwxNDFcMVAxHDFYMWAxHDFgMSwyZC2MMZAyZC2QMmgs+DGUMZgw+DGYMugzYC2cMYwzYC2MMmQugC2UMaAygC2gMrQuaC2QMaAyaC2gMuQu7DLoMZgy7DGYMaQy8DLsMaQy8DGkMdgy9DHYMLAy9DCwMgwy+DI8MkAy+DJAMvwzADJEMlAzADJQMwQzCDJ4MDwzCDA8Magy3DLgMwwy3DMMMxAy3DMQMxQy3DMUMtgx7DEEE/QN7DP0DiAy4DKQMxgy4DMYMwwzHDEYERQTHDEUEyAzJDMoMBAzJDAQMAwwbBKMMywwbBMsMSQTMDM0MzgzMDM4MzwzQDNEM0gzQDNIMpQzBCcQJvQnBCb0JvAnIDEUEUwTIDFME0wy1DIgMiQy1DIkM1AylDNIMxgylDMYMpAzVDMkMAwzVDAMMAAzWDKEMCQzWDAkMBgy4DCYM5wm4DOcJpAzXDKIMGgTXDBoEWATYDNkMAgzYDAIMAQyEDNUMAAyEDAAM/wvaDJkMmgzaDJoM2wxnA+kDeAxnA3gM/wvKDNgMAQzKDAEMBAzQDKsMowzQDKMMogy5DMYM0gy5DNIM3AytCbwJvQmtCb0JrglNCtcK1gpNCtYKaAqNC5QLaAqNC2gK1grdDIwLYATdDGAEpwZDDEEMmAtDDJgLRAxEDJgLlwtEDJcLSAy7C1cMSAy7C0gMlwtXDLsLvgtXDL4LVAzAC1UMVAzAC1QMvgu9C2EEPgO9Cz4Dvwu8C2IEYQS8C2EEvQtiBLwLlgtiBJYLYwRjBJYLlQtjBJULZARCDGUEZARCDGQElQveDN8M4AzeDOAM4QziDOMMRgziDEYMSgzjDOQMQwzjDEMMRgzkDOUMQQzkDEEMQwzlDOYMQgzlDEIMQQwwCjIK+wkwCvsJ+gnnDOgMXAznDFwMWwyuC10MXAyuC1wMqwurC1wM6AyrC+gMrwtODNEL0AtODNALTwxVDFAM0QtVDNELTgzCC1AMVQzCC1UMwAvnDF8M1wvnDNcL6AyvC+gM1wuvC9cLsQu/DOkM6gy/DOoMvgzrDMAMwQzrDMEM7AyUDJMMnwyUDJ8MngzTDO0M7gzTDO4MyAztDLEMsAztDLAM7gz/C3gMhQz/C4UMhAyjDKsMrAyjDKwMywz9C/4Lygz9C8oMyQyiDNcM0QyiDNEM0AyMDLUM1AyMDNQMjQz5C/0LyQz5C8kM1QydDNYMBgydDAYMBQz8C/sL2Qz8C9kM2Az6C/kL1Qz6C9UMhAybDNoM2wybDNsMnAz+C/wL2Az+C9gMygylDOYJqwylDKsM0AzHDO8M0QzHDNEM1wzvDNwM0gzvDNIM0QzwDPEM8gzwDPIM8wz0DPUM9gz0DPYM9wz4DPQM9wz4DPcM+Qz6DPgM+Qz6DPkM+wz8DPoM+wz8DPsM/Qz+DPEM3Aj+DNwIEAn/DAANKgn/DCoJLgkBDQINAw0BDQMNBA0ADQUNJAkADSQJKgkGDQcNCA0GDQgNCQ0FDQINJQkFDSUJJAkKDQsNDA0KDQwNDQ0BDQ4NGgkBDRoJHgkPDQoNDQ0PDQ0NEA0ODRENFgkODRYJGgkRDf4MEAkRDRAJFgkSDRMNFA0SDRQNFQ0WDRcNGA0WDRgNGQ0aDRsNHA0aDRwNHQ3wDPwM/QzwDP0M3QgeDRoNHQ0eDR0NHw31DB4NHw31DB8N9gwgDSENIg0gDSINIw0kDSUNJg0kDSYNJw0oDSkNKg0oDSoNKw0sDS0NLg0sDS4N8wwvDTANMQ0vDTENMg0hDTMNNA0hDTQNIg0pDTUNNg0pDTYNKg0tDTcNOA0tDTgNLg0EDQMNOQ0EDTkNOg06DS8NMg06DTINBA07DTwNPQ07DT0NPg01DT8NQA01DUANNg03DUENQg03DUINOA1DDTkNAw1DDQMNRA1FDUYNRw1FDUcNSA1BDUkNSg1BDUoNQg1LDUMNRA1LDUQNTA1NDU4N8gxNDfIMTw1JDSgNKw1JDSsNSg3zDPIMTg3zDE4NLA1QDUsNTA1QDUwNUQ0wDU0NTw0wDU8NMQ1SDVMNTQ1SDU0NMA1UDVUNIQ1UDSENIA1WDVcNJQ1WDSUNJA1YDVkNKQ1YDSkNKA1aDVsNLQ1aDS0NLA1cDVINMA1cDTANLw1VDV0NMw1VDTMNIQ1ZDV4NNQ1ZDTUNKQ1bDV8NNw1bDTcNLQ06DTkNYA06DWANYQ1hDVwNLw1hDS8NOg1iDWMNPA1iDTwNOw1eDWQNPw1eDT8NNQ1fDWUNQQ1fDUENNw1mDWANOQ1mDTkNQw1nDWgNRg1nDUYNRQ1lDWkNSQ1lDUkNQQ1qDWYNQw1qDUMNSw1TDWsNTg1TDU4NTQ1pDVgNKA1pDSgNSQ0sDU4Naw0sDWsNWg1sDWoNSw1sDUsNUA1tDW4NZg1tDWYNag1vDXANaw1vDWsNUw1xDXINWA1xDVgNaQ1aDWsNcA1aDXANcw10DW0Nag10DWoNbA11DW8NUw11DVMNUg12DXcNVQ12DVUNVA14DXkNVw14DVcNVg1yDXoNWQ1yDVkNWA1zDXsNWw1zDVsNWg18DXUNUg18DVINXA13DX0NXQ13DV0NVQ16DX4NXg16DV4NWQ17DX8NXw17DV8NWw1hDWANgA1hDYANgQ2BDXwNXA2BDVwNYQ2CDYMNYw2CDWMNYg1+DYQNZA1+DWQNXg1/DYUNZQ1/DWUNXw1uDYANYA1uDWANZg2GDYcNaA2GDWgNZw2FDXENaQ2FDWkNZQ2IDYkNew2IDXsNcw2KDYsNdQ2KDXUNfA2MDY0NfQ2MDX0Ndw2ODY8Nfg2ODX4Neg2JDZANfw2JDX8New2BDYANkQ2BDZENkg2SDYoNfA2SDXwNgQ2TDZQNgw2TDYMNgg2PDZUNhA2PDYQNfg2QDZYNhQ2QDYUNfw2XDZENgA2XDYANbg2YDZkNhw2YDYcNhg2WDZoNcQ2WDXENhQ2bDZcNbg2bDW4NbQ2cDZ0NcA2cDXANbw2aDZ4Ncg2aDXINcQ1zDXANnQ1zDZ0NiA2fDZsNbQ2fDW0NdA2LDZwNbw2LDW8NdQ2gDYwNdw2gDXcNdg2hDaINeQ2hDXkNeA2eDY4Neg2eDXoNcg2IDZ0Now2IDaMNpA2lDaYNmw2lDZsNnw2nDagNnA2nDZwNiw2pDaoNjA2pDYwNoA2rDawNog2rDaINoQ2tDa4Njg2tDY4Nng2kDa8NiQ2kDYkNiA2wDacNiw2wDYsNig2qDbENjQ2qDY0NjA2uDbINjw2uDY8Njg2vDbMNkA2vDZANiQ2SDZENtA2SDbQNtQ21DbANig21DYoNkg22DbcNlA22DZQNkw2yDbgNlQ2yDZUNjw2zDbkNlg2zDZYNkA26DbQNkQ26DZENlw27DbwNmQ27DZkNmA25Db0Nmg25DZoNlg2mDboNlw2mDZcNmw2oDaMNnQ2oDZ0NnA29Da0Nng29DZ4Nmg2+Db8NvQ2+Db0NuQ29Db8NwA29DcANrQ2tDcANwQ2tDcENrg2yDcINww2yDcMNuA3EDcUNpg3EDaYNpQ27DcYNxw27DccNvA2rDcgNyQ2rDckNrA2pDcoNyw2pDcsNqg3MDc0Nrw3MDa8NpA2qDcsNzg2qDc4NsQ2oDacNzw2oDc8N0A3BDcINsg3BDbINrg2mDcUN0Q2mDdENug21DbQN0g21DdIN0w26DdEN0g26DdINtA3UDdUNtw3UDbcNtg21DdMN1g21DdYNsA2wDdYNzw2wDc8Npw2oDdAN1w2oDdcNow3MDaQNow3MDaMN1w2vDc0N2A2vDdgNsw2zDdgNvg2zDb4NuQ28DccNyA28DcgNqw2hDZkNvA2hDbwNqw14DYcNmQ14DZkNoQ2HDXgNVg2HDVYNaA2+DdgN2Q2+DdkN2g3TDdIN2w3TDdsN3A3WDdMN3A3WDdwN3Q3UDc4N3g3UDd4N3w3LDcoN4A3LDeAN4Q3QDc8N4g3QDeIN4w3DDcIN5A3DDeQN5Q3NDcwN5g3NDeYN5w3PDdYN3Q3PDd0N4g3GDcMN5Q3GDeUN6A2/Db4N2g2/DdoN6Q3YDc0N5w3YDecN2Q3XDdAN4w3XDeMN6g3RDcUN6w3RDesN7A3JDcgN7Q3JDe0N7g3ADb8N6Q3ADekN7w3FDcQN8A3FDfAN6w3SDdEN7A3SDewN2w3ODcsN4Q3ODeEN3g3BDcAN7w3BDe8N8Q3MDdcN6g3MDeoN5g3IDccN8g3IDfIN7Q3CDcEN8Q3CDfEN5A3oDeUN8w3oDfMN9A3pDdoN9Q3pDfUN9g3jDeIN9w3jDfcN+A3rDfAN+Q3rDfkN+g3sDesN+g3sDfoN+w3uDe0N/A3uDfwN/Q3vDekN9g3vDfYN/g3mDeoN/w3mDf8NAA7bDewN+w3bDfsNAQ7eDeENAg7eDQIOAw7xDe8N/g3xDf4NBA7cDdsNAQ7cDQEOBQ7dDdwNBQ7dDQUOBg7tDfINBw7tDQcO/A3kDfENBA7kDQQOCA7ZDecNCQ7ZDQkOCg7iDd0NBg7iDQYO9w3fDd4NAw7fDQMOCw7hDeANDA7hDQwOAg7lDeQNCA7lDQgO8w3nDeYNAA7nDQAOCQ7aDdkNCg7aDQoO9Q3qDeMN+A3qDfgN/w37DfoNDQ77DQ0ODg79DfwNDw79DQ8OEA7+DfYNEQ7+DREOEg4ADv8NEw4ADhMOFA4BDvsNDg4BDg4OFQ4DDgIOFg4DDhYOFw4EDv4NEg4EDhIOGA4FDgEOFQ4FDhUOGQ4GDgUOGQ4GDhkOGg78DQcOGw78DRsODw4IDgQOGA4IDhgOHA4KDgkOHQ4KDh0OHg73DQYOGg73DRoOHw4LDgMOFw4LDhcOIA4CDgwOIQ4CDiEOFg7zDQgOHA7zDRwOIg4JDgAOFA4JDhQOHQ71DQoOHg71DR4OIw7/DfgNJA7/DSQOEw70DfMNIg70DSIOJQ72DfUNIw72DSMOEQ74DfcNHw74DR8OJA76DfkNJg76DSYODQ4nDigOKQ4nDikOKg4rDiwOLQ4rDi0OLg4vDjAOMQ4vDjEOMg4zDjQONQ4zDjUONg43DjgOOQ43DjkOOg42DjsOPA42DjwOMw46Dj0OPg46Dj4ONw4oDj8OQA4oDkAOKQ5BDkIOQw5BDkMORA40DkUORg40DkYONQ5HDkgOSQ5HDkkOSg5LDkwOTQ5LDk0OTg4yDkEORA4yDkQOLw49Dk8OUA49DlAOPg5MDlEOUg5MDlIOTQ5TDkYORQ5TDkUOVA5VDksOTg5VDk4OVg4uDicOKg4uDioOKw5KDkMOQg5KDkIORw5UDlcOWA5UDlgOUw5WDlAOTw5WDk8OVQ5RDlkOWg5RDloOUg5bDlwOXQ5bDl0OXg4sDlgOVw4sDlcOLQ4wDlsOXg4wDl4OMQ4/DjkOOA4/DjgOQA5ZDl0OXA5ZDlwOWg5KDkkOHQ5KDh0OFA4iDhwOWA4iDlgOLA4+DlAOFw4+DhcOFg4fDhoOMA4fDjAOLw5JDjsOHg5JDh4OHQ4gDhcOUA4gDlAOVg5TDlgOHA5TDhwOGA43Dj4OFg43DhYOIQ4aDhkOWw4aDlsOMA4ZDhUOXA4ZDlwOWw4rDioOGw4rDhsOJQ4YDhIORg4YDkYOUw4qDikODw4qDg8OGw5aDlwOFQ5aDhUODg4UDhMOQw4UDkMOSg4hDl8OOA4hDjgONw41DkYOEg41DhIOEQ4pDkAOEA4pDhAODw5SDloODg5SDg4ODQ5gDjMMMgxgDjIMYQ5iDkAMPwxiDj8McQxwDD4MugxwDLoMYw5kDj0MMwxkDjMMYA49DGQOOww9DDsMOAw4DDsMOgw4DDoMdAllDnUJdAllDnQJOgwwCWYOZw4wCWcO/whoDgAJ/whoDv8IZw5pDgIJAAlpDgAJaA4SDRcNRw0SDUcNJw0nDUcNRg0nDUYNJA0kDUYNaA0kDWgNVg1qDmsO1QtqDtULYgxsDm0OuAtsDrgLtwtuDm8O7wtuDu8L6QtwDnEOAgxwDgIM2QxyDm4O6QtyDukL4wtxDvsFbANxDmwDAgzZDPsLcw7ZDHMOcA50DnIO4wt0DuML3Qt1DnYOqgt1DqoLqQt3DnMO+wt3DvsL9Qt2DnQO3Qt2Dt0LqgtvDncO9QtvDvUL7wt4DnkOdA54DnQOdg56DnsOcw56DnMOdw58DngOdg58DnYOdQ59DnoOdw59DncObw5+Dn0Obw5+Dm8Obg5/Dn4Obg5/Dm4Ocg6ADoEOcQ6ADnEOcA55Dn8Ocg55DnIOdA5wDnMOew5wDnsOgA6BDgsG+wWBDvsFcQ6CDoMOfQ6CDn0Ofg6DDoQOeg6DDnoOfQ6EDoUOew6EDnsOeg6GDocOeA6GDngOfA6ADnsOhQ6ADoUOiA6HDokOeQ6HDnkOeA6IDooOgQ6IDoEOgA6JDosOfw6JDn8OeQ6LDoIOfg6LDn4Ofw63C9ULaw63C2sObA6MDo0ObQ6MDm0ObA51Dm0OjQ51Do0OfA58Do0Ojg58Do4Ohg51DqkLuAt1DrgLbQ6PDpAOiQ6PDokOhw6QDpEOiw6QDosOiQ6RDpIOgg6RDoIOiw6SDpMOgw6SDoMOgg6TDpQOhA6TDoQOgw6VDo8Ohw6VDocOhg6WDpUOhg6WDoYOjg6XDmoOYgyXDmIMmA6YDmIMYQyYDmEMmQ6ZDmEMYAyZDmAMmg6aDmAMXwyaDl8Mmw6bDl8M5wybDucMnA6cDucMWwycDlsMnQ6dDlsMXgydDl4Mng6fDlgMTAyfDkwMng6fDmcM2AufDtgLoA6hDkkMSwyhDksMoA6hDtkLWQyhDlkMog6jDuIMSgyjDkoMog4ZAWIBKgoZASoK6AmkDvgJ6AmkDugJKgqlDmcKkwulDpMLpg6nDlAKZwqnDmcKpQ6oDogKTwqoDk8KqQ6qDokKiAqqDogKqA6rDpkKiQqrDokKqg6rDn8KggqrDoIKrA6tDowKmwqtDpsKrA6uDo0KjAquDowKrQ6vDusKjQqvDo0Krg6vDuYKAguvDgILsA6xDgwL+gqxDvoKsA6yDh0LDAuyDgwLsQ6yDhYLLguyDi4Lsw6zDi4LQguzDkILtA61DksLOgu1DjoLtA62DlsLSwu2DksLtQ62DlULbAu2DmwLtw63DmwLdAu3DnQLuA64DnQLhAu4DoQLuQ66Dn8LeQu6DnkLuQ66DoMLcwu6DnMLuw67DnMLawu7DmsLvA69Dl0LZwu9DmcLvA69DlQLRAu9DkQLvg6/Dj0LTQu/Dk0Lvg7ADiQLPQvADj0Lvw7ADi0LFQvADhULwQ7BDhULBAvBDgQLwg7DDv0KDgvDDg4Lwg7EDugK/QrEDv0Kww7EDuUKhArEDoQKxQ7GDpEKkwrGDpMKxQ7HDpIKkQrHDpEKxg7IDpAKkgrIDpIKxw7IDn4KegrIDnoKyQ7KDo4KjwrKDo8KyQ7KDn0KlQrKDpUKyw7MDpQKjwvMDo8LzQ7NDo8LjgvNDo4Lzg4sCvgJpA4sCqQOzw4sCs8O0A4sCtAOLQpSDJgOmQ5SDJkOUQxRDJkOmg5RDJoOUwxTDJoOmw5TDJsOzwvPC5sOnA7PC5wO0AvQC5wOnQ7QC50OTwxPDJ0Ong5PDJ4OTAxnDJ8Ong5nDJ4OXgxYDJ8OoA5YDKAOSwzZC6EOoA7ZC6AO2AtJDKEOog5JDKIOSgzRDv4JKwrRDisK0g7TDi4KLQrTDi0K0A7TDtQOLwrTDi8KLgqQC6UOpg6QC6YOkQuXCqcOpQ6XCqUOkAt8CqgOqQ58CqkOlgp7CqoOqA57CqgOfAp/CqsOqg5/CqoOewqZCqsOrA6ZCqwOmwqBCq0OrA6BCqwOggqFCq4OrQ6FCq0OgQrmCq8Org7mCq4OhQrrCq8OsA7rCrAO+goFC7EOsA4FC7AOAgsWC7IOsQ4WC7EOBQsdC7IOsw4dC7MONAs0C7MOtA40C7QOOgtFC7UOtA5FC7QOQgtVC7YOtQ5VC7UORQtbC7YOtw5bC7cOZAtkC7cOuA5kC7gOeAt4C7gOuQ54C7kOeQuDC7oOuQ6DC7kOhAt/C7oOuw5/C7sObgtuC7sOvA5uC7wOZwtUC70OvA5UC7wOawtdC70Ovg5dC74OTQtBC78Ovg5BC74ORAstC8AOvw4tC78OQQskC8AOwQ4kC8EOHwsfC8EOwg4fC8IODgsBC8MOwg4BC8IOBAvlCsQOww7lCsMOAQvoCsQOxQ7oCsUOkwqACsYOxQ6ACsUOhAqDCscOxg6DCsYOgAp+CsgOxw5+CscOgwqQCsgOyQ6QCskOjwp9CsoOyQ59CskOegqOCsoOyw6OCssOagpJCswOzQ5JCs0OSgpKCs0Ozg5KCs4O1Q7WDjEKLwrWDi8K1A7XDtgO2Q7XDtkO2g7aDtkO2w7aDtsO3A7cDtsO3Q7cDt0O3g7fDuAO4Q7fDuEO4g7iDuEO4w7iDuMO5A7kDuMO5Q7kDuUO5g7mDuUO5w7mDucO6A7oDucO6Q7oDukO6g7hCOAI2wjhCNsI2gj9DOII2gj9DNoI3Qj7DOcI4gj7DOII/Qz5DOoI5wj5DOcI+wz3DO0I6gj3DOoI+Qz2DPAI7Qj2DO0I9wwfDfMI8AgfDfAI9gwdDfYI8wgdDfMIHw0cDfkI9ggcDfYIHQ0ZDfwI+QgZDfkIHA0UDQEJAgkUDQIJFQ0NDQMJBgkNDQYJEA0MDQkJAwkMDQMJDQ0JDQwJCQkJDQkJDA0SCQ8J2wgSCdsI4AgUCRUJDwkUCQ8JEgkYCRkJFQkYCRUJFAkcCR0JGQkcCRkJGAkgCSMJJgkgCSYJIQkoCSkJIwkoCSMJIAksCS0JKQksCSkJKAkhCSYJHQkhCR0JHAkYDRUNAgkYDQIJaQ6MCYgJQgmMCUIJQQmACUUJPQmACT0JPAlwCTQJMwlwCTMJMgl2CXUJMAl2CTAJLwlGCYQJPwlGCT8JPglSCVQJSQlSCUkJSAlUCVYJSglUCUoJSQnpCD0JPgnpCD4J5gh6CXkJOwl6CTsJOgkXCUQJSwkXCUsJGwl9CXoJOgl9CToJOQl1CWUOZg51CWYOMAk1DH4JOAk1DDgJNwlNCVIJSAlNCUgJRwmECYoJQAmECUAJPwmKCYwJQQmKCUEJQAkbCUsJRwkbCUcJIgmHCU4JRAmHCUQJQwl5CYAJPAl5CTwJOwkHCTMJNgkHCTYJCAmICYcJQwmICUMJQglyCXAJMglyCTIJMQl+CX0JOQl+CTkJOAloDmcO+whoDvsI+gjrDjIKMQrrDjEK1g77CTIK6w77CesO7A7tDu4O7w7tDu8O8A7xDvIO8w7xDvMO9A71DvYO9w71DvcO+A75DvEO9A75DvQO+g71DvYJ9wn1DvcJ9g4ECtYO1A4ECtQOAQqIBvUO+A6IBvgOiQaIBioB9gmIBvYJ9Q7uDvkO+g7uDvoO7w4ECgMKMwoECjMK+w78Dv0O/g78Dv4O/w7pDgAPjwbpDo8GdwbnDgEPAA/nDgAP6Q7lDgIPAQ/lDgEP5w4CD+UO4w4CD+MOAw8RCqsKqgoRCqoKFQoEDxYKFQoEDxUKqgoFD/sOMwoFDzMKBg8NChAKOQoNCjkKEQoJCgwKEAoJChAKDQr/CQgKDAr/CQwKCQoICv8J/gkICv4JBQr+CdEOBw/+CQcPBQr4CSwK7Qn4Ce0J9QlHCkoK1Q5HCtUOCA8FCgcPKQoFCikKBgplAUEBBgplAQYKKQppDmgO+ghpDvoI/AgJDwoPDQkJDw0JDAkKDwsPDgkKDw4JDQkMDzEJDgkMDw4JCw9mDjcJ+whmDvsIZw4ND3EJcgkND3IJDg9gDrYJtwlgDrcJZA5hDtQJtglhDrYJYA4wCvoJ7wkwCu8J7gn6CfkJ8gn6CfIJ7wkDD+MO4Q4DD+EODw/8CfsJ7A78CewOEA/qCS0KLgrqCS4K7gliDnEMIAxiDiAMHwxlDjoMNgxlDjYMNQylCXsJNgylCTYMOQw7DGQOtwk7DLcJOQwRD/wO7g4RD+4O7Q5wDG4MIAxwDCAMcQxvCf4O/Q5vCf0ObQkLDQYNCQ0LDQkNDA0bDRYNGQ0bDRkNHA0zDTsNPg0zDT4NNA0/DUUNSA0/DUgNQA1dDWINOw1dDTsNMw1kDWcNRQ1kDUUNPw19DYINYg19DWINXQ2EDYYNZw2EDWcNZA2NDZMNgg2NDYINfQ2VDZgNhg2VDYYNhA2xDbYNkw2xDZMNjQ24DbsNmA24DZgNlQ24DcMNxg24DcYNuw3ODdQNtg3ODbYNsQ3VDdQN3w3VDd8NEg/HDcYN6A3HDegN8g3yDegN9A3yDfQNBw4SD98NCw4SDwsOEw8TDwsOIA4TDyAOFA8HDvQNJQ4HDiUOGw5NDlIODQ5NDg0OJg4vDkQOJA4vDiQOHw42DjUOEQ42DhEOIw4lDiIOLA4lDiwOKw5ADjgOXw5ADl8OEA5ODk0OJg5ODiYOFA9WDk4OFA9WDhQPIA4PD+EO4A4PD+AOFQ8YDWkO/AgYDfwIGQ0IDQkPDAkIDQwJCQ1lDjUMNwllDjcJZg4OD3IJMQkODzEJDA8WDxcP0QYWD9EG0AYYD/0O/A4YD/wOEQ8ZDygKAgoZDwIKAQr1Ce0J7An1CewJ8wkoChkP0g4oCtIOKwpsCqsKEQpsChEKOQoaD9gO1w4aD9cOGw8FD+wO6w4FD+sO+w45CjgKRgo5CkYKbAqMC90MHA+MCxwPjQvsDgUPHQ/sDh0PEA8eD5QLjQseD40LHA+UCx4PHw+UCx8PkgsgD5MLkgsgD5ILHw8HD6QOKgoHDyoKKQrRDs8OpA7RDqQOBw/PDtEO0g7PDtIO0A4ZD9MO0A4ZD9AO0g7TDhkPAQrTDgEK1A4hD/kJ/AkhD/wJIg/7DusO1g77DtYOBAojD6YOkwsjD5MLIA+mDiMPJA+mDiQPkQslD44LkQslD5ELJA8mD84OjgsmD44LJQ/ODiYPJw/ODicP1Q7VDicPKA/VDigPCA8QDx0PNQoQDzUKNAopDyoPKw8pDysPLA8QDzQKIg8QDyIP/AngDF8JZQngDGUJ8g7dDi0PFQ/dDhUP4A4tD90O2w4tD9sOLg/hDOAM8g7hDPIO8Q4uD9sO2Q4uD9kOLw8vD9kO2A4vD9gOMA//DuEM8Q7/DvEO+Q4xDzIPMw8xDzMPNA/YDhoPNQ/YDjUPMA82DzUPGg82DxoPNw83DzgPOQ83DzkPNg84DzoPOw84DzsPOQ8xDzsPOg8xDzoPPA89DzIPMQ89DzEPPA+jDqIOWQyjDlkMPg8/D0AP6AY/D+gG5waVAIkG+A6VAPgOaglqCfgO9w5qCfcOaAlBD0IPQw9BD0MPRA9FD/MOaAlFD2gJ9w5GDxYPQA9GD0APRw9ED0MPSA9ED0gPSQ9KD0sPTA9KD0wPTQ9OD0YPRw9OD0cPTw9LD04PTw9LD08PTA9QD1EPUg9QD1IPSQ9CDOYMIAdCDCAHZQRQD0oPTQ9QD00PUQ9HD0APPw9HDz8PUw9PD0cPUw9PD1MPVA9VDz0PPA9VDzwPVg87DzEPNA87DzQPVw9WDzwPOg9WDzoPWA9YDzoPOA9YDzgPWQ9aD/QO8w5aD/MORQ/0DloPWw/0DlsP+g5ZDzgPNw9ZDzcPXA9cDzcPGg9cDxoPGw9dD14PXw9dD18PYA9gD18PYQ9gD2EPYg/PCWMP2AnPCdgJ0AnOCWQPYw/OCWMPzwnUCWUPZA/UCWQPzgllD9QJYQ5lD2EOZg9mD2EOMgxmDzIMZw9nDzIMMQxnDzEMaA9pD2oPXg9pD14PXQ+vDCkEAgevDAIHaw+LC68Maw+LC2sPbA/LCc0JbQ/LCW0Pbg/JCcgJbw/JCW8P3wnICcsJbg/ICW4Pbw/NCYsLbA/NCWwPbQ9hD3APcQ9hD3EPYg9wD9wJcg9wD3IPcQ/cCdsJ4AncCeAJcg9qD2kPVw9qD1cPcw9zD1cPNA9zDzQPdA90DzQPMw90DzMPdQ9uCW0J/Q5uCf0OGA8yD3YPdw8yD3cPMw94D0EPRA94D0QPeQ96DxcPFg96DxYPRg95D0QPSQ95D0kPUg97D3wPSw97D0sPSg99D3oPRg99D0YPTg98D30PTg98D04PSw9+D1APSQ9+D0kPSA9+D3sPSg9+D0oPUA9MD08PVA9MD1QPfw+AD+8O+g6AD/oOWw+BD/AO7w6BD+8OgA+CD/AOgQ+CD4EPNwqCDzcKNgqCDzYKgw9BD4QPhQ9BD4UPQg9ND0wPfw9ND38Phg9RD00Phg9RD4YPhw9RD4cPiA9RD4gPUg9SD4gPiQ9SD4kPeQ+KD4kPiA+KD4gPPg93D4sPdQ93D3UPMw/aC6gMygnaC8oJxwmoDLEMzAmoDMwJygnjCd0J2gnjCdoJ2QnJCdsJ2gnJCdoJxglwD+EJ2QlwD9kJ3AmxDO0MiguxDIoLzAleDxUMGAxeDxgMXw9fDxgMGgxfDxoMYQ9qDx8MFQxqDxUMXg9hDxoM4QlhD+EJcA+LDykMKgyLDyoMdQ91DyoMQAx1D0AMdA/TDFMEKgTTDCoErgztDNMMrgztDK4MigtzD3QPQAxzD0AMYg5zD2IOHwxzDx8Mag8pDFoMnAspDJwLmwuGD38P4wyGD+MM4gxvCXEJ3gxvCd4M/g5xCQ0P3wxxCd8M3gzuDvwO/w7uDv8O+Q5oCfMO8g5oCfIOZQk9D4wPdg89D3YPMg8rD4UPhA8rD4QPLA83CoEPIg83CiIPNAonDyYPQg8nD0IPhQ9CDyYPJQ9CDyUPQw+ADyEPIg+ADyIPgQ8hD4APWw8hD1sPjQ9DDyUPJA9DDyQPSA9IDyQPIw9IDyMPfg/yCfkJIQ/yCSEPjQ9+DyMPIA9+DyAPew+ND1sPWg+ND1oPjg8fD3wPew8fD3sPIA/yCY0Pjg/yCY4P8QmPD/AJ8QmPD/EJjg/2DvcJ8An2DvAJjw+PD44PWg+PD1oPRQ9FD/cO9g5FD/YOjw8eD30PfA8eD3wPHw8cD3oPfQ8cD30PHg96DxwP3Qx6D90MFw8qD5APKA8qDygPKw/gDt8O3g7gDt4O3Q56DJEPKgd6DCoHKQeSD3cMkQ+SD5EPkw+ADJIPkw+ADJMPlA+VD5YPlA+VD5QPfQyXD5gPlg+XD5YPlQ+ZD5oPmA+ZD5gPlw+bD5wPmg+bD5oPmQ/MDJ0PnA/MDJwPmw+9DJ0Png+9DJ4Pnw+WD38MgAyWD4AMlA+RD3cM6AORD+gDKgecD4MMggycD4IMmg+dD70MgwydD4MMnA+FDHgMdwyFDHcMkg+YD4EMfwyYD38Mlg+aD4IMgQyaD4EMmA8wDIUMkg8wDJIPgAx2DL0Mnw92DJ8PvAwoDycPhQ8oD4UPKw+gD6EPog+gD6IPow9BD3gPoA9BD6APhA+jDywPhA+jD4QPoA8pDywPow8pD6MPpA+gD3gPpQ+gD6UPoQ+lD3gPeQ+lD3kPiQ9/D1QP5Ax/D+QM4wxUD1MP5QxUD+UM5AxTDz8P5gxTD+YM5QyHD4YP4gyHD+IMow6HD6MOPg+HDz4PiA9aDIoPPg9aDD4PWQyMD6YPpw+MD6cPdg+oD6kPqg+oD6oPqw+KD6wPpQ+KD6UPiQ+rD6oPrQ+rD60P7Q6KD4sPdw+KD3cPrA+CD4MPqA+CD6gPqw/tDvAOgg/tDoIPqw+sD3cPdg+sD3YPpw9aDCkMiw9aDIsPig+hD6UPrA+hD6wPpw/+Dt4M4Qz+DuEM/w6nD6YPog+nD6IPoQ+pD2gPMQypDzEMqg80DK0Pqg80DKoPMQytDzQMPAytDzwMrg+uDzwMNwyuDzcMrw9zCbAPrw9zCa8PNwywD3MJdgmwD3YJsQ8vCbIPsQ8vCbEPdgmyDy8J/giyD/4Isw/9CLQPsw/9CLMP/ggBCbUPtA8BCbQP/Qg5DzsPVw85D1cPaQ85D2kPXQ85D10PNg82D10PYA82D2APNQ9iDzAPNQ9iDzUPYA9xDy8PMA9xDzAPYg9yDy4PLw9yDy8PcQ/gCS0PLg/gCS4Pcg9EDkMOEw5EDhMOJA4QDl8Otg8QDrYP/Q39DbYPtw/9DbcP7g24D8kN7g24D+4Ntw+5D6wNyQ25D8kNuA+sDbkPug+sDboPog2iDboPuw+iDbsPeQ15DbsPvA95DbwPVw1XDbwPvQ9XDb0PJQ0lDb0Pvg8lDb4PJg2/DxMNJg2/DyYNvg+1DwEJFA21DxQNwA8tD+AJ3wktD98JFQ9vDw8PFQ9vDxUP3wluDwMPDw9uDw8Pbw9tDwIPAw9tDwMPbg8CD20PbA8CD2wPAQ8BD2wPaw8BD2sPAA/FCeoOdgbFCXYG9gAjDh4OOw4jDjsONg5fDiEODA5fDgwOtg/5DRMPFA/5DRQPJg6uDxEP7Q6uD+0OrQ8RD64Prw8RD68PGA+wD24JGA+wDxgPrw9uCbAPsQ9uCbEPNQnfDGAJXwnfDF8J4AwND1UJYAkND2AJ3wwOD1YJVQkOD1UJDQ9IDjwOOw5IDjsOSQ5HDkIOQQ5HDkEOSA5IDkEOMg5IDjIOPA48DjIOMQ48DjEOMw4zDjEOXg4zDl4ONA40Dl4OXQ40Dl0ORQ5ZDlQORQ5ZDkUOXQ5UDlkOUQ5UDlEOVw5MDi0OVw5MDlcOUQ5LDi4OLQ5LDi0OTA5VDicOLg5VDi4OSw4nDlUOTw4nDk8OKA4oDk8OPQ4oDj0OPw46DjkOPw46Dj8OPQ62DwwO4A22D+ANtw/KDbgPtw/KDbcP4A24D8oNqQ24D6kNuQ+gDboPuQ+gDbkPqQ26D6ANdg26D3YNuw+7D3YNVA27D1QNvA8gDb0PvA8gDbwPVA0jDb4PvQ8jDb0PIA0PDb8Pvg8PDb4PIw0GCbUPwA8GCcAPEA21DwYJBQm1DwUJtA+0DwUJCAm0DwgJsw82CbIPsw82CbMPCAmyDzYJNQmyDzUJsQ8MD0oJVgkMD1YJDg9KCQwPCw9KCQsPKwkKDywJKwkKDysJCw8JDy0JLAkJDywJCg8tCQkPCA0tCQgNLgn/DAcNPQ3/DD0NUQ08DVANUQ08DVENPQ1jDWwNUA1jDVANPA1sDWMNgw1sDYMNdA2UDZ8NdA2UDXQNgw2fDZQNtw2fDbcNpQ2lDbcN1Q2lDdUNxA0SD/ANxA0SD8QN1Q3wDRIPEw/wDRMP+Q2MDz0PVQ+MD1UPwQ+jD6IPwg+jD8IPpA+mD8MPwg+mD8IPog+mD4wPwQ+mD8EPww+QD8QPCA+QDwgPKA/FD0cKCA/FDwgPxA/GD20KaQrGD2kKSAqdCpwKUgqdClIKUQqPC5QKlwqPC5cKkAtrCpwKnwprCp8KqAqeCsUKxw+eCscPnwqvCsYPxQ+vCsUPyA/YCtQK1wrYCtcKywpMCssK1wpMCtcKTQqpDk8KUAqpDlAKpw7LDpUKlArLDpQKzA6WCqkOpw6WCqcOlwpqCssOzA5qCswOSQrFD8YPSArFD0gKRwp0CqYKyQ90CskPdgpzCqcKpgpzCqYKdAqnCnMKcAqnCnAKogpuCqMKogpuCqIKcAptCq4KowptCqMKbgrGD68KrgrGD64KbQqQDwUPBg+QDwYPxA/FD8QPBg/FDwYPyA8FD5APKg8FDyoPHQ8dDyoPKQ8dDykPNQo1CikPpA81CqQPNgo2CqQPwg82CsIPgw+DD8IPww+DD8MPqA/BD6kPqA/BD6gPww+pD8EPVQ+pD1UPaA+PAVIKUwqPAVMKkgGcCmsKUwqcClMKUgqfCscPqQqfCqkKqApsCmsKqApsCqgKqwrJD8AK4QrJD+EKyg+zCrIKpQqzCqUKpArLD6kKxw/LD8cPrAq2CrMKpAq2CqQKoQrFCrcKoArFCqAKrQrHD8UKrQrHD60KrAq3CrYKoQq3CqEKoArJD6YKpQrJD6UKwArKD+EK8grKD/IKzA/MD/IK+QrMD/kKzQ/ND/kKCwvNDwsLzg/ODwsLHAvODxwLzw/PDxwLMwvPDzML0A/QDzMLOQvQDzkL0Q/RDzkLSgvRD0oL0g/SD0oLWgvSD1oL0w/TD1oLYwvTD2ML1A/UD2MLdwvUD3cLgQuBC3cLiQuBC4kLggvID8sPrArID6wKrwoGDzMKFgoGDxYKBA8GDwQPyw8GD8sPyA+pCssPBA+pCgQPqgp6C34LiQt6C4kLfAt8C4kLiAt8C4gLewuIC4cLhguIC4YLhQt7C4gLhQt7C4ULfQt9C4UL6AJ9C+gC3gJoC9QPgQtoC4ELbwvUD2gLXgvUD14L0w/TD14LTgvTD04L0g/SD04LPgvSDz4L0Q/RDz4LJQvRDyUL0A8gC88P0A8gC9APJQvPDyALDwvPDw8Lzg/ODw8L/grOD/4KzQ/ND/4K8wrND/MKzA/MD/MKeArMD3gKyg92CskPyg92CsoPeApWD2cPaA9WD2gPVQ9YD2YPZw9YD2cPVg9ZD2UPZg9ZD2YPWA9cD2QPZQ9cD2UPWQ8bD2MPZA8bD2QPXA/XDtgJYw/XDmMPGw/YCdcO2g7YCdoO1wnXCdoO3A7XCdwO1QnVCdwO3g7VCd4O1gnfDsIJ1gnfDtYJ3g7CCd8O4g7CCeIOwwnDCeIO5A7DCeQOwAnACeQO5g7ACeYOwQnBCeYO6A7BCegOxAnECegO6g7ECeoOxQlzDJwMnQxzDJ0MdAyYDHIMdQyYDHUMoAyaDA8EGASaDBgEoQyTDJgMoAyTDKAMnwzBDJQMngzBDJ4MwgzbDJoMoQzbDKEM1gycDNsM1gycDNYMnQxsDNUPwgxsDMIMagzCDNUP7AzCDOwMwQzNDCEMJAzNDCQMjwzODM0MjwzODI8Mvgy0DKoM1g+0DNYP1w/YD9kPtgzYD7YMxQwcDLYM2Q8cDNkP2g/aD9kP2w/aD9sP3A/XD9YP3Q/XD90P3g/fD9sP2Q/fD9kP2A/cD9sP4A/cD+AP4Q/eD90P4g/eD+IP4w/kD+AP2w/kD9sP3w+fD54P5Q+fD+UP5g/PDM4M5w/PDOcP6A+7DLwM6Q+7DOkP6g/mD+kPvAzmD7wMnw+7DOoPYw67DGMOugzqDOcPzgzqDM4MvgwZDOIP3Q8ZDN0P4gnWD+MJ4gnWD+IJ3Q/hD+sP7A/hD+wP3A8cDNoP7Q8cDO0PHQztD9oP3A/tD9wP7A/jCdYPqgzjCaoM3QkXDO4P4g8XDOIPGQxvDO4PFwxvDBcMFgzvD/APbAzvD2wMbQzxD/IP6gzxD+oM6QzzD/QPbwzzD28Mbgz1D/YP9w/1D/cP+A/5D/oPcAz5D3AMYw77D/wP6Q/7D+kP5g/9D/4P/w/9D/8PABABEAIQAxABEAMQBBAFEAYQ4A8FEOAP5A/0DwcQ7g/0D+4PbwwIEAkQChAIEAoQCxAMEA0QDhAMEA4QDxAJEBAQERAJEBEQChDyDxIQ5w/yD+cP6gwNEBMQFBANEBQQDhAVEP0PABAVEAAQFhAXEPUP+A8XEPgPGBDwDxkQ1Q/wD9UPbAwaEBsQHBAaEBwQHRAeEB8QIBAeECAQIRAiECMQERAiEBEQJBAlECYQHBAlEBwQDxAnECgQ/w8nEP8PKRAEEAMQKhAEECoQKxAKEBEQIxAKECMQLBAtECcQKRAtECkQHRAYEPgPLhAYEC4QLxAPEA4QMBAPEDAQJRAWEAAQMRAWEDEQMhAzEDQQ9w8zEPcPNRA2EDcQOBA2EDgQORA3EDoQIBA3ECAQOBAOEBQQOxAOEDsQMBD4D/cPNBD4DzQQLhAdEBwQJhAdECYQLRALEAoQLBALECwQPBAhECAQOhAhEDoQPRA+EDMQNRA+EDUQPxAAEP8PKBAAECgQMRArEDsQFBArEBQQBBA8ECwQQBA8EEAQQRA9EDoQQhA9EEIQQxBEEEUQMxBEEDMQPhAxECgQRhAxEEYQRxBIEEkQOxBIEDsQKxBKEEsQIxBKECMQIhBMEE0QJhBMECYQJRBOEEYQKBBOECgQJxArECoQTxArEE8QSBAsECMQSxAsEEsQQBBQEE4QJxBQECcQLRAvEC4QURAvEFEQUhAlEDAQUxAlEFMQTBAyEDEQRxAyEEcQVBBFEFUQNBBFEDQQMxBWEFcQNxBWEDcQNhBXEEIQOhBXEDoQNxAwEDsQSRAwEEkQUxAuEDQQVRAuEFUQURAtECYQTRAtEE0QUBBYEFkQWhBYEFoQWxBcEF0QXhBcEF4QXxBgEGEQYhBgEGIQYxBkEGUQZhBkEGYQZxBoEGkQahBoEGoQaxBsEG0QbhBsEG4QbxBZEHAQcRBZEHEQWhByEHMQdBByEHQQdRBpEHYQdxBpEHcQahB4EGAQYxB4EGMQeRB6EFwQXxB6EF8QexB8EH0QcRB8EHEQfhB/EHwQfhB/EH4QZxCAEIEQYhCAEGIQghCDEIQQhRCDEIUQhhCEEIcQbhCEEG4QhRCIEIAQghCIEIIQiRCKEIsQXhCKEF4QdRCMEI0QdxCMEHcQjhCPEJAQZhCPEGYQexCREJIQkxCREJMQlBCVEJYQlxCVEJcQmBCZEJoQmxCZEJsQnBCUEJ0QnhCUEJ4QkRCfEKAQoRCfEKEQohCjEKQQpRCjEKUQphCnEKgQqRCnEKkQqhCSEKsQrBCSEKwQkxCkEJsQmhCkEJoQpRCtEK4QrxCtEK8QsBCxEKcQqhCxEKoQshCzELQQtRCzELUQthCiEKkQqBCiEKgQnxCqEKkQtxCqELcQuBCyEKoQuBCyELgQuRCcEJsQuhCcELoQuxC8EL0QlhC8EJYQlRCVEL4QvxCVEL8QvBDAEMEQkhDAEJIQkRDCEMMQpBDCEKQQoxCwEK8QxBCwEMQQxRDGEMcQyBDGEMgQtBDJEMoQoRDJEKEQyxCvEMwQzRCvEM0QxBCREJ4QzhCREM4QwBC+EMgQxxC+EMcQvxDLEKsQzxDLEM8QyRC9EM0QzBC9EMwQlhDQEJwQuxDQELsQ0RDSELcQqRDSEKkQohDTEMYQtBDTELQQsxBoEEEQQBBoEEAQaRBpEEAQSxBpEEsQdhBKENQQdhBKEHYQSxBUEFgQ1BBUENQQShBYEFQQRxBYEEcQWRBZEEcQRhBZEEYQcBBOENUQcBBOEHAQRhCTD5EPegyTD3oMeQyUD5MPeQyUD3kMfQzEDMMMswzEDLMMsgzEDLIMtAzEDLQMxQzDDMYMuQzDDLkMswzXDFgERgTXDEYExwydD8wMzwydD88Mng+nDLkM3AynDNwMsAzIDO4M7wzIDO8MxwzuDLAM3AzuDNwM7wx7DHoMKQd7DCkHQQStDJUPfQytDH0MfgwnDJcPlQ8nDJUPrQwiDJkPlw8iDJcPJwwhDJsPmQ8hDJkPIgzNDMwMmw/NDJsPIQzFDLQM1w/FDNcP2A/YD9cP3g/YD94P3w/fD94P4w/fD+MP5A+eD88M6A+eD+gP5Q/WEBUQFhDWEBYQJBACEB4QIRACECEQAxAkEBYQMhAkEDIQIhADECEQPRADED0QKhAqED0QQxAqEEMQTxAiEDIQVBAiEFQQShDUEFgQWxDUEFsQjhBzEGwQbxBzEG8QdBDFEM4QnhDFEJ4QsBDDELoQmxDDEJsQpBDBEM8QqxDBEKsQkhCiEKEQyhCiEMoQ0hBQEGQQ1RBQENUQThBkEFAQTRBkEE0QZRCKENcQ2BCKENgQ2RDaEI0Q2xDaENsQ3BDdEN4Q3xDdEN8Q4BCPEOEQ4hCPEOIQ4xDkEOUQ5hDkEOYQ5xDhEIsQ6BDhEOgQ4hDeEIEQ6RDeEOkQ3xB/EJAQ6hB/EOoQ6xDsENoQ3BDsENwQ7RDuEIcQ7xDuEO8Q8BDlEH0Q8RDlEPEQ5hCMEOQQ5xCMEOcQ8hDXEO4Q8BDXEPAQ2BB7EGYQZRB7EGUQehBMEHoQZRBMEGUQTRB6EEwQUxB6EFMQXBBcEFMQSRBcEEkQXRBIEHIQXRBIEF0QSRByEEgQTxByEE8QcxCFEG4QbRCFEG0Q8xBDEGwQcxBDEHMQTxC0EMgQ9BC0EPQQtRCuEPUQzBCuEMwQrxB1EF4QXRB1EF0QchD2EJkQnBD2EJwQ0BBnEH4Q1RBnENUQZBCGEIUQ8xCGEPMQ9xBsEEMQQhBsEEIQbRCCEGIQYRCCEGEQ+BBXEPMQbRBXEG0QQhCOEHcQdhCOEHYQ1BB+EHEQcBB+EHAQ1RBWEPcQ8xBWEPMQVxCJEIIQ+BCJEPgQ+RB4EFIQURB4EFEQYBBgEFEQVRBgEFUQYRBFEPgQYRBFEGEQVRBEEPkQ+BBEEPgQRRDLEKEQoBDLEKAQ+hCYEPsQvhCYEL4QlRD7EPQQyBD7EMgQvhCwEJ4QnRCwEJ0QrRD7EPwQ/RD7EP0Q9BCWEMwQ9RCWEPUQlxCYEP4Q/BCYEPwQ+xD+EJgQlxD+EJcQ/xD/EJcQ9RD/EPUQABGuEAERABGuEAAR9RCtEAIRARGtEAERrhACEa0QnRACEZ0QAxGUEAQRAxGUEAMRnRAEEZQQkxAEEZMQBREFEZMQrBAFEawQBhH6EAcRBhH6EAYRrBD6EKwQqxD6EKsQyxAHEfoQoBAHEaAQCBGfEAkRCBGfEAgRoBAJEZ8QqBAJEagQChGnEAsRChGnEAoRqBCxEAwRCxGxEAsRpxANEaYQpRANEaUQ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SxFNEUMRQhFNEUIRTBFOEUURQxFOEUMRTRFPEVARURFPEVERUhFTEVQRVRFTEVURVhFXEVgRVBFXEVQRUxFZEVoRWxFZEVsRXBFaEUsRShFaEUoRWxFdEV4RXxFdEV8RYBFgEV8RYRFgEWERYhFGEUcRYxFGEWMRSBFHEUURThFHEU4RYxFiEWERZBFiEWQRZRFmEWcRZRFmEWURZBFJEWgRWxFJEVsRShFoEWkRXBFoEVwRWxFqEWsRWBFqEVgRVxFQEU8RaxFQEWsRahFQEWwRbRFQEW0RURFuEW8RZxFuEWcRZhFvEW4RTRFvEU0RTBFcEWkRcBFcEXARcRFxEXARchFxEXIRcxFqEXQRbBFqEWwRUBFXEXURdBFXEXQRahF2EU8RUhF2EVIRdxFaEW8RTBFaEUwRSxFvEVoRWRFvEVkRZxFzEXIReBFzEXgReRF5EXgRdhF5EXYRehFTEXsRdRFTEXURVxFTEVYRfBFTEXwRexF6EXYRdxF6EXcRfRFnEVkRfhFnEX4RZRF/EWIRZRF/EWURfhFPEXYReBFPEXgRaxFrEXgRchFrEXIRWBFWEYARgRFWEYERfBGAEWMRThGAEU4RgRGCEXoRfRGCEX0RgxFdEYIRgxFdEYMRhBFeEV0RhBFeEYQRhRFsEV4RhRFsEYURbRF3EVIRURF3EVERbRF3EW0RhRF3EYURfRGEEYMRfRGEEX0RhRGBEU4RTRGBEU0RbhF8EYERbhF8EW4RZhF8EWYRZBF8EWQRexFhEXURexFhEXsRZBFfEXQRdRFfEXURYRFsEXQRXxFsEV8RXhFYEXIRcBFYEXARVBFUEXARaRFUEWkRVRFVEWkRaBFVEWgRhhGGEWgRSRGGEUkRSBGHEWARYhGHEWIRfxGCEV0RYBGCEWARhxGAEYYRSBGAEUgRYxGHEXkRehGHEXoRghF/EXMReRF/EXkRhxFWEVURhhFWEYYRgBF+EXERcxF+EXMRfxFZEVwRcRFZEXERfhGIEYkRihGIEYoRixGMEY0RiRGMEYkRiBGOEY8RjRGOEY0RjBGMEZARkRGMEZERjhGIEZIRkBGIEZARjBGTEZIRiBGTEYgRixGUEZMRixGUEYsRihGVEZQRihGVEYoRiRGWEZURiRGWEYkRjRGXEZgRmRGXEZkRmhGbEZwRnRGbEZ0RnhGfEZsRnhGfEZ4RoBGhEaIRoxGhEaMRpBGkEaMRkhGkEZIRkxGlEaYRpxGlEacRqBGmEakRqhGmEaoRpxGOEZERqxGOEasRjxGPEasRlhGPEZYRjRGpEawRrRGpEa0RqhGuEa0RrBGuEawRrxGQEZIRoxGQEaMRsBGwEaMRohGwEaIRsRGyEZ8RoBGyEaARsxGaEbIRsxGaEbMRlxGaEZkRtBGaEbQRtRG2Ea4RrxG2Ea8RtxG3EZQRlRG3EZURthGiEbgRuRGiEbkRsRG4EboRuxG4EbsRuRGyEZoRtRGyEbURvBGfEbIRvBGfEbwRvRG+Eb8RmBG+EZgRlxGkEZMRlBGkEZQRtxG3Ea8RoRG3EaERpBG6EcARwRG6EcERuxHAEcIRvhHAEb4RwRGbEZ8RvRGbEb0RwxGbEcMRxBGbEcQRnBHCEcURvxHCEb8RvhGvEawRxhGvEcYRoRHHEcYRrBHHEawRqRGXEbMRwRGXEcERvhGzEaARuxGzEbsRwRGcEcQRyBGcEcgRyRHJEcgRlhHJEZYRqxHKEcsRxRHKEcURwhGlEcwRyxGlEcsRyhGoEc0RzBGoEcwRpRG1EbQRzRG1Ec0RqBG/EbQRmRG/EZkRmBG/EcURzRG/Ec0RtBHMEc0RxRHMEcURyxHIEbYRlRHIEZURlhHEEa4RthHEEbYRyBHEEcMRrRHEEa0RrhGqEa0RwxGqEcMRvRGnEaoRvRGnEb0RvBG1EagRpxG1EacRvBGgEZ4RuRGgEbkRuxGeEZ0RsRGeEbERuRGdEc4RsBGdEbARsRHOEZERkBHOEZARsBHPEccRqRHPEakRphHKEc8RphHKEaYRpRHJEasRkRHJEZERzhHPEcoRwhHPEcIRwBHHEc8RwBHHEcARuhGcEckRzhGcEc4RnRHGEccRuhHGEboRuBGhEcYRuBGhEbgRohE=");var M_={hero:[1,7218210,3745310],friend:[3,2707044,1511444],sage:[0,3424088,9930360],keeper:[5,9720114,5713440],angel:[2,15590344,6373155],rich:[4,5904177,2956310],hope:[2,3235668,2431768],giant:[5,3482913,2235159]},li=12816716,Cn=5188640,cl=5596273,zo=new Int16Array(ud.slice().buffer);function b_(i,t,e,n,s){let r=zo[0],o=[],a=[],c=[],l=[],f=new Ee,d=g=>Math.max(6,Math.min(505,g));for(let g=0;g<r;g++){let m=zo[3*g+1]/1e3,p=zo[3*g+2]/1e3,M=zo[3*g+3]/1e3,T=[264,262,273,265,266,274][t]+m*249,_=[198,196,199,195,181,185][t]+(8.22-p)*240;a.push((t%3+d(T)/512)/3,1-(Math.floor(t/3)+d(_)/512)/2);let w=[1.06,1,.96,1.01,1.1,1.06][t];o.push(m*.117*w,(p-8.22)*.114,(M-.52)*.114);let E=Math.max(0,Math.min(1,(7.58-p)*13))*Math.max(0,M-.5);c.push(0,-.012*E,-.004*E);let I=.56+.44*Math.min(1,Math.max(0,M-.1));l.push(I,I,I)}f.setIndex(new We(new Uint16Array(zo.buffer,2*(1+r*3)),1));for(let[g,m]of Object.entries({position:o,uv:a,color:l}))f.setAttribute(g,new qt(m,g==="uv"?2:3));f.computeVertexNormals(),f.morphTargetsRelative=!0,f.morphAttributes.position=[new qt(c,3)];let h=new ue(f,new On({map:wr("faces.webp"),vertexColors:!0,roughness:.74}));h.castShadow=!0,i.add(h);let u=Mt(i),x=e==="sage"||e==="hero"||e==="angel";for(let g=0;g<37;g++){let m=1.07+g*.114,p=Math.sin(m),M=Math.cos(m),T=(x?.205:.138)+.016*Math.sin(g*4.1);Kt(u,g%4?n:new Xt(n).multiplyScalar(1.35).getHex(),.077*p,.088-T*.5,.101*M+.002,.016,T*.69,.025).rotation.set(-M*.12,m,-.14+p*.12)}return Kt(u,n,0,.077,-.009,.088,.063,.119),(e==="keeper"||e==="rich"||e==="hero"||e==="sage")&&(Ie(u,e==="keeper"?cl:s,[[.067,.099,1.28],[.09,.109,1.24],[.141,.09,1.24],[.169,.035,1.34,-.02],[.171,.001,1,-.02]],.047),Ie(u,e==="hero"?Cn:li,[[.069,.104,1.27],[.08,.11,1.26]],.03),e==="rich"&&Kt(u,s,.025,.14,-.01,.149,.056,.158)),re(u),h}function Qi(i,t,e,n,s,r=.009){Ie(i,t,[[e,s,n],[e+r,s,n]],.016)}function S_(i,t,e,n,s,r){let o=n?cl:Cn;if(Ie(i,e,[[-.336,.062,1],[-.306,.074,1],[-.29,.065,1],[-.268,.078,1],[-.21,.082,1],[-.16,.089,1],[-.085,.076,1],[.028,.081,1],[.064,.044,1],[.067,.001]],.066),n)for(let a=0;a<3;a++)Ie(i,cl,[[.012-a*.05,.108,1],[.097-a*.05,.046,1]],.009);Qi(i,li,n?-.09:-.163,1,.096,.008),re(i,n?.54:.04),Ie(t,e,[[-.25,.045,1],[-.195,.061,1],[-.085,.067,1],[-.064,.073,1],[-.036,.061,1],[.009,.066,1],[.04,.045,1],[.049,0]],.049),Ie(t,o,[[-.25,.048,1],[-.075,.072,1]],.015);for(let a of[-.244,-.211,-.089])Qi(t,li,a,1,.041-a*-.03+(.26+a)*.18);Kt(t,Cn,0,-.293,0,.036,.072,.046);for(let a=0;a<4;a++){let c=.028-a*.019;Bt(t,Cn,[0,-.32,c],[s*.013,-.36,c+.003],.012,.01),Bt(t,Cn,[s*.013,-.36,c+.003],[-s*(r?.051:.006),r?-.351:-.388,c],.011,.009)}Bt(t,Cn,[-s*.012,-.27,.035],[-s*.051,-.318,.031],.018,.011),re(t,n?.31:.04)}function fd(i,t,e,n,s){let r=Mt(),o=Mt(r),a=Mt(o),c=Mt(o,0,1.674,.018),[l,f,d]=M_[i],h=i==="hero",u=i==="sage",x=i==="giant",g=b_(c,l,i,d,f),m=h?.677:u||i==="angel"?.27:.544;if(Qt(Ie(a,15915722,[[m,.294],[m+.051,.29],[.807,.212],[.92,.186],[1.027,.171],[1.08,.181],[1.1,.176],[1.25,.212],[1.31,.201],[1.415,.19],[1.484,.125],[1.535,.074]],.061,50),8,.62,1.72),Qi(a,f,m+.013,.77,.301,.042),Qi(a,li,m+.056,.77,.3),t)for(let _=0;_<5;_++){let w=.205+.012*_;Ie(a,cl,[[1.017+.078*_,w],[1.123+.078*_,w-.008]],.011),Qi(a,li,1.017+.078*_,.76,w+.003)}for(let _ of[-1,1]){Bt(a,Cn,[_*.175,1.332,.082],[_*.102,1.022,.146],.023);for(let w=0;w<5;w++)Kt(a,li,_*(.11+.014*w),1.05+.079*w,.149-.009*w,.008)}Qi(a,Cn,1.009,.827,.205,.081);for(let _ of[-.043,.043])Tt(a,li,_,1.049,.174,.011,.065,.009);for(let _ of[1.018,1.081])Tt(a,li,0,_,.174,.095,.01,.01);Kt(a,Cn,-.184,.95,.093,.082,.102,.053),Kt(a,li,-.184,.966,.146,.012);for(let _=0;_<5;_++){let w=.305-.035*_;Qt(Ie(a,f,[[1.302+_*.032,w,.674+_*.08],[1.372+_*.032,w-.034,.674+_*.08],[1.414+_*.025,w-.092,.71+_*.08]],.059,48),6,1.21,2.23)}if(Kt(a,li,.11,1.362,.185,.032,.032,.015),Kt(a,2114646,.11,1.362,.199,.019,.019,.007),e){let _=Mt(a,0,1.15,-.326);Qt(Ie(_,15189913,[[-.367,.07],[-.304,.246],[-.17,.314],[.072,.326],[.248,.278],[.313,.188],[.34,.129],[.396,.176],[.429,.06]],.088,48),8,.61,2);for(let w of[-1,1])Bt(_,Cn,[w*.2,.27,-.169],[w*.148,-.29,-.169],.031),Bt(_,Cn,[w*.196,.27,-.169],[w*.166,.296,.419],.024);for(let w=0;w<3;w++)Qi(_,10187852,.322+w*.014,.84,.152,.014)}re(a,t?.25:0);let p=[];for(let _ of[-1,1]){let w=Mt(o,_*.232,1.401,0),E=Mt(w,0,-.307,0),I=Mt(w),D=Mt(E),b=_===-1&&h;S_(I,D,f,t,_,b);let y=Mt(r,_*.102,.881,0),L=Mt(y,0,-.415,.02),F=Mt(y);Ie(F,4667957,[[-.452,.057,1],[-.39,.078,1],[-.348,.081,1],[-.29,.077,1],[-.18,.098,1],[.075,.109,1]],.05),re(F),Ie(L,Cn,[[-.401,.063,1],[-.33,.059,1],[-.31,.072,1],[-.28,.061,1],[-.14,.081,1],[-.062,.079,1],[-.053,.088,1],[.028,.082,1]],.034);for(let q=0;q<3;q++)Qi(L,2496272,-.061-.031*q,1,.085,.022);Kt(L,Cn,0,-.393,.049,.071,.064,.138),Kt(L,2300181,0,-.441,.05,.074,.019,.144),re(L);let G;b&&(G=s.equip(E,h?n:0),G.position.set(.037,-.332,.012),(!h||!n)&&(G.position.y=-.392)),t&&_===1&&s.shield(E).position.set(-.03,-.26,.128),p.push({arm:w,elbow:E,leg:y,shin:L,sign:_,tool:G})}let M=Mt(o,0,1.442,-.097);Ie(M,f,[[-1.127,.362,.19,-.185],[-.989,.36,.23,-.182],[-.76,.31,.26,-.166],[-.53,.249,.31,-.097],[-.122,.235,.32,-.056],[.023,.16,.3,-.011]],.126,48),re(M);let T=i==="angel"?[-1,1].map(_=>s.wing(o,_,!1)):[];return r.scale.setScalar(x?2.74:u?.979:1),r.userData.pose=(_,w=0,E=0,I=0,D=0,b=!1)=>{let y=_*8.87,L=Math.sin(y)*w,F=Math.sin(E*Math.PI);o.rotation.set((e?.12:.008)+w*.045+F*.087-D*.17,L*.092+F*.51+.026*Math.sin(_),.019*Math.cos(y)*w),o.position.set(0,.006*Math.sin(2.4*_)+Math.abs(L)*.027,-o.rotation.x*.91),c.rotation.set((e?-.079:0)+.025*Math.sin(_*2)+(b?.072*Math.sin(_*4):0),.082*Math.sin(_*1.25)-L*.08,0),g.morphTargetInfluences[0]=b?.46+.36*Math.sin(17*_)+.17*Math.cos(27*_):0;for(let{arm:G,elbow:q,leg:H,shin:Z,sign:st,tool:Y}of p){let dt=L*st,pt=Math.max(0,-Math.cos(y)*st)*w;H.rotation.x=.452*dt-.241*pt,Z.rotation.x=.78*pt+.053,G.rotation.z=st*(.122+.032*Math.sin(_*1.4)+F*.22),G.rotation.x=.302*dt-(st<0?F*1.3:I*.94),q.rotation.x=-.26-pt*.24-(st>0?b?.61+.46*Math.sin(_*3):I*.39:Y?.77:0),Y&&(Y.rotation.x=.25-G.rotation.x-q.rotation.x+F*1.21)}M.rotation.x=.103+w*.21+.054*Math.cos(3*_)+ci.value*.097*Math.sin(5*_),T.forEach((G,q)=>G.rotation.y=(q?1:-1)*(.46+.18*Math.sin(_*2)))},r}var $e=15051857,dd=11979476,ko=5122334,Is=3425366,Vo=[-1,1];function qh(i,t,e,n,s){Kt(i,$e,t,e,n,s,s,s*.34),Kt(i,3961216,t,e,n+.015,s*.66,s*.66,s*.31)}function Yh(i,t){let e=Mt(i);if(t)if(t===1){Ce(e,ko,0,0,0,.027,.43);for(let n=0;n<14;n++)Ce(e,n%5?Is:$e,0,-.149+.022*n,0,.03,.009);qh(e,0,-.22,0,.061);for(let n of Vo)Bt(e,$e,[0,.15,0],[.205*n,.1,0],.038,.019),Bt(e,$e,[.205*n,.1,0],[.245*n,.15,0],.022,.011);qh(e,0,.158,0,.057),Bt(e,15135743,[0,.196,0],[0,1.12,0],.069,.041,4).scale.z=.023,Bt(e,dd,[0,1.12,0],[0,1.32,0],.041,1e-4,4).scale.z=.023,Tt(e,Is,0,.61,0,.02,.807,.044);for(let n=0;n<5;n++)Zt(e,"gem",$e,0,.298+n*.058,.024,.011,.024,.005)}else{e.rotation.x=-.47,Tt(e,ko,0,0,0,.32,.41,.09),Tt(e,7875616,0,0,.037,.3,.388,.026),Tt(e,$e,0,0,.052,.021,.242,.01),Tt(e,$e,0,.045,.053,.142,.023,.009);for(let n of Vo)Tt(e,$e,n*.14,0,.052,.007,.372,.006),Tt(e,$e,0,n*.18,.052,.285,.008,.007);for(let n=0;n<12;n++)Tt(e,n%4?16768921:ko,0,0,-.045-n*.003,.297,.38,.003)}else{let n=[[0,-.53,0],[.015,.18,0],[-.01,.71,0],[.018,1.04,0],[-.035,1.27,0],[.012,1.4,0]];n.slice(1).forEach((s,r)=>Qt(Bt(e,16768954,n[r],s,.031,.033+r*.003),1,.193,2.12));for(let s=0;s<15;s++){let r=s*2.4;Bt(e,s%3?ko:$e,[.034*Math.sin(r),.76+s*.011,.034*Math.cos(r)],[.034*Math.sin(r+.3),.765+s*.011,.034*Math.cos(r+.3)],.003)}for(let s=0;s<15;s++)Ce(e,s===0||s===14?$e:6500387,.01,.16+s*.014,0,.036,.012);for(let s of[-.48,1,1.04])Ce(e,$e,.014,s,0,.042,.024)}return re(e,.32),e}function Zh(i){let t=Mt(i);for(let[e,n,s]of[[$e,.39,0],[Is,.36,.02],[2576486,.305,.034]])Zt(t,new Ei(n,n,.047,48),e,0,0,s).rotation.x=Math.PI/2;for(let e=0;e<18;e++)Kt(t,$e,Math.cos(e*.349)*.337,Math.sin(e*.349)*.337,.054,.014);return Tt(t,$e,0,0,.062,.042,.56,.023),Tt(t,$e,0,.072,.063,.39,.045,.024),qh(t,0,.06,.075,.06),re(t,.38),t}function pd(i){let t=Mt(i);Qt(Kt(t,15981515,.048,-.097,.032,.066,.095,.068),8,.16,1.7);for(let e=0;e<4;e++){let n=-.043-e*.032;for(let[s,r,o,a]of[[.056,.079,.003,.092],[.003,.092,-.034,.067],[-.034,.067,-.032,.036]])Qt(Bt(t,16242878,[s,n,r],[o,n-.007,a],.021,.018),8,.139,1.77),Qt(Kt(t,16242878,s,n,r,.021),8,.139,1.77);Bt(t,9397830,[.056,n+.012,.096],[.011,n+.006,.108],.0017)}Qt(Bt(t,16770491,[.064,-.078,.021],[-.024,.004,.036],.032,.017),8,.143),Qt(Bt(t,16440504,[.061,-.14,.025],[.224,-.419,.222],.058,.096),8,.234);for(let e=0;e<3;e++){let n=e*.013;Bt(t,e===1?ko:$e,[.084+n,-.184-n*1.4,.057+n],[.09+n,-.193-n*1.4,.062+n],.073)}re(t,.063)}function T_(i,t){let e=Mt(i,t*.15,1.39,-.11);for(let n=0;n<32;n++){let s=n/32,r=Zt(e,new Ai(1,12,9),n%2?16772546:15849366,.29+.237*s,.54-1.03*s,-.12-.07*s,.062,.765-s*.32,.034);r.rotation.z=-.457-.758*s}return re(e),e.scale.x=t,e}function w_(i){let t=Mt(),e=Mt(t),n=Mt(e),s=Mt(e,0,1.64,.023),r=i==="shade"?2176322:3614537;Qt(Ie(n,r,[[.072,.106],[.45,.28],[.81,.255],[1.05,.221],[1.366,.421],[1.48,.209],[1.569,.121]],.124,43),6,.527,1.6);for(let a=0;a<7;a++){let c=1.06+a*.053;for(let l of Vo)Bt(n,Is,[0,c,.199],[l*(.231+.024*a),c+.186,0],.028,.012)}Kt(s,920342,0,0,0,.182,.221,.196),Ie(s,r,[[-.247,.275,.81,-.08],[.109,.224,.94,-.03],[.19,.167,1,.011],[.29,.024,1,.038]],.073);for(let a of Vo){Bt(s,Is,[0,.113,.199],[.171*a,.174,.103],.022,.053);for(let c=0;c<4;c++)Bt(s,Is,[a*.148,.088,-.051+c*.021],[a*(.18+c*.048),.348-c*.067,-.048],.056,.001)}re(n,.27),re(s);let o=Vo.map(a=>{let c=Mt(e,a*.344,1.382,0);Bt(c,r,[0,0,0],[.119*a,-.43,.068],.144,.082),Bt(c,r,[.119*a,-.43,.068],[.187*a,-.696,.339],.086,.17);for(let l=-2;l<=2;l++)Bt(c,Is,[.18*a,-.63,.289],[.18*a+l*.049,-.743,.436],.034,.021),Bt(c,dd,[.18*a+l*.049,-.743,.436],[.18*a+l*.064,-.89,.514],.02,.003);return re(c),c});return t.scale.setScalar(i==="wraith"?1.47:1.25),t.userData.pose=(a,c,l=0,f,d=0)=>{e.position.y=.17+.121*Math.sin(a*3.18),e.rotation.x=.097+l*.33-d*.32,s.rotation.y=.106*Math.sin(a),o.forEach((h,u)=>{h.rotation.x=-.43-l*2.1+.224*Math.cos(a*3+u),h.rotation.z=(u?1:-1)*.49})},t}function ll(i,t=!1,e=!1,n=0){return i==="fiend"?hd():i==="wraith"||i==="shade"?w_(i):fd(i,t,e,n,{equip:Yh,shield:Zh,wing:T_})}var hl=16777215,Jh=13945789,E_=11244930,zn=(i,...t)=>Qt(Tt(i,Jh,...t),0,2.65),Ke=(i,...t)=>Qt(Tt(i,E_,...t),1,1.7),Ho=[-1,1];function md(i,t,e,n,s){Tt(i,2169625,t,e,n,.95,1.53,.08),Tt(i,s?16759659:3225413,t,e,n+.047,.81,1.37,.024);for(let r of Ho){Ke(i,t+.52*r,e,n,.11,1.64,.176),Ke(i,t,e+.782*r,n,1.28,.128,.25);for(let o=0;o<4;o++)Tt(i,3483683,t+r*(.06+.105*o),e,n+.076,.018,1.35,.024)}for(let r=-3;r<=3;r++)Tt(i,3483683,t,e+r*.175,n+.075,.86,r===0?.067:.017,.035);Ke(i,t,e,n+.083,.07,1.49,.091)}function $h(i,t){let e=6.1+t()*.73,n=t()>.63?8.5:5.8;zn(i,0,.65,0,e,4.44,5),Qt(Tt(i,hl,0,(n+2.86)/2,0,e+.34,n-2.84,5.55),6,3.26,1.14);for(let s=0;s<19;s++)Qt(Tt(i,14864310,0,n+.08+s*.16,0,(e+.21)*(19-s)/19,.169,5.45),6,3,1.14);for(let s of Ho)Qt(Tt(i,t()>.3?hl:11771798,s*(e*.25+.13),n+1.26,0,e*.792,.19,6.22),2,2.73).rotation.z=-s*.747,Ke(i,s*(e*.25+.13),n+1.26,3.071,e*.79,.211,.244).rotation.z=-s*.747,md(i,1.94*s,1.52,2.514,!1);for(let s of[2.87,n]){Ke(i,0,s,2.78,e+.41,.23,.27);for(let r of Ho)Ke(i,r*(e*.5+.167),s,0,.19,.235,5.68)}for(let s=-4;s<=4;s++){let r=s*(e+.277)/8;Ke(i,r,(n+2.84)/2,2.791,.135,n-2.79,.142);let o=(4.3-Math.abs(s))*.72;Ke(i,r,n+o*.5,2.75,.116,o,.136),s%2===0&&Ke(i,r,1.366,2.537,.214,3.15,.213),Ke(i,r,2.57,2.68,.165,.79,.18).rotation.x=.72}for(let s=4.21;s<n;s+=2.72){Ke(i,0,s+1.345,2.797,e+.51,.195,.258);for(let r of Ho)md(i,1.72*r,s,2.878,t()>.45),Ke(i,2.572*r,s,2.813,.124,2.78,.152).rotation.z=.343*r}Ke(i,0,1.125,2.539,1.42,2.39,.15);for(let s of[.293,1.1,1.982])Tt(i,2367006,0,s,2.651,1.34,.104,.063);zn(i,1.407,n+2.09,-1,.775,3.94,.779),zn(i,1.407,n+4.054,-1,.97,.284,.972);for(let s=0;s<1+t()*1.4;s++){let r=Mt(i,-2.64+t()*.639,.002,3.1+s*.777);Qt(Ie(r,hl,[[0,.298],[.521,.37],[1.02,.3],[1.023,0]],.001,16),1,1.42);for(let o of[.12,.38,.73,.94])Ce(r,3157804,0,o,0,.379-Math.abs(o-.5)*.112,.05)}}function A_(i,t,e,n){let s=new nn(1.47,4.55,14,20),r=new On({color:8132885,side:Oe});r.onBeforeCompile=a=>{a.uniforms.seconds=As,a.uniforms.gale=ci,a.vertexShader=`uniform float seconds,gale;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.z+=(.11+.14*gale)*(1.-uv.y)*sin(seconds*4.+position.y*4.)+.054*cos(position.x*11.);
 transformed.x+=(.25+.29*gale)*pow(1.-uv.y,2.)*(1.+sin(seconds*2.+position.y));`),a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec2 a=abs(vUv-vec2(.5,.68));a.y*=3.1;
 if(a.x>.445||vUv.y<.034||abs(a.x+a.y-.305)<.026||a.x+a.y<.145)diffuseColor.rgb=vec3(.82,.46,.092);`)},r.defines={USE_UV:""};let o=new ue(s,r);o.position.set(t,e,n),i.add(o)}function gd(i,t){let e=Mt(t,0,0,-18);for(let n of Ho){zn(e,n*14.64,3.71,0,23.35,10.2,3.65),zn(e,n*15,8.856,0,23.1,.38,4.15);for(let r=0;r<16;r++)zn(e,n*(4+r*1.45),9.526,1.49,.822,1.22,1.06);let s=n*6.48;for(let[r,o,a]of[[15,5.85,3.391],[3,1,3.714],[.46,2.55,3.79],[.39,3,3.531],[.52,11,3.695],[1.85,12.12,3.79],[.38,13.29,3.94]])Qt(Ce(e,Jh,s,o,0,a,r),0,3);for(let r=0;r<16;r++){let o=r*Math.PI/8,a=Math.sin(o),c=Math.cos(o);zn(e,s+3.48*a,13.96,3.48*c,.93,1.28,.68).rotation.y=o,zn(e,s+3.42*a,10.59,3.42*c,.43,.86,.41).rotation.y=o,r%2===0&&(Tt(e,1644052,s+3.331*a,8.53,3.331*c,.18,1.56,.187).rotation.y=o)}A_(i,s,7.98,-14.45),Ke(e,s,10.31,3.58,2.12,.102,.105);for(let r=0;r<10;r++)zn(e,n*3.126,.425*r,0,.678,.401,4.06);for(let r of[-2,2])for(let o of[1.254,2.249,3.136])Ke(e,n*3.6,o,r,.37,.124,.34)}for(let n=0;n<27;n++){let s=(n+.5)*Math.PI/27,r=Math.cos(s)*3.23,o=3.75+3.23*Math.sin(s);Qt(Tt(e,n===13?hl:Jh,r,o,0,.387,n===13?1.213:.872,4.073),0,2.83).rotation.z=s+Math.PI/2;let a=4.06+Math.sqrt(Math.max(0,3.18**2-r*r));zn(e,r,(a+9)/2,0,.41,9-a,3.662)}for(let n=-3;n<=3;n++)zn(e,n*1.17,9.495,1.438,.68,1.046,.87);zn(e,0,8.92,0,8,.31,4.19);for(let n=-11;n<=11;n++){let s=3.945+Math.sqrt(9-(n*.24)**2);Ke(e,n*.24,s-.151,1.504,.091,1.3,.128),Zt(e,"cone",2696225,n*.24,s-.916,1.504,.097,.39).rotation.z=Math.PI}for(let n=0;n<6;n++)Ke(e,0,5.4+.251*n,1.48,5.38,.119,.134)}var zt=(i,t,e,n,s,r="",o="")=>({x:i,d:t,kind:e,name:n,text:s,effect:r,wrong:o}),kn=(i,t,...e)=>({name:i,weather:t,steps:e}),qe=[kn("\u6BC1\u706D\u57CE\u5916","\u5915\u7167",zt(0,9,"sage","\u4F20\u9053\u8005","\u4E66\u4E2D\u7684\u5BA1\u5224\u53EB\u4F60\u60E7\u6015\u5417\uFF1F\u770B\u90A3\u8FB9\u7684\u5149\u3002\u671D\u7740\u5B83\u8D70\uFF0C\u53E9\u90A3\u6247\u7A84\u95E8\u3002","book"),zt(6,27,"friend","\u6613\u8FC1","\u6211\u4E5F\u60F3\u5F97\u90A3\u6C38\u4E0D\u51CB\u6B8B\u7684\u51A0\u5195\uFF01\u5FEB\u4E00\u70B9\uFF0C\u57FA\u7763\u5F92\u3002\u4F60\u80CC\u7684\u662F\u4EC0\u4E48\uFF1F"),zt(-3,48,"stone","\u5FE7\u90C1\u6CBC","\u6613\u8FC1\u5DF2\u6323\u624E\u7740\u722C\u56DE\u6545\u4E61\u3002\u91CD\u62C5\u628A\u6211\u62D6\u5165\u6CE5\u91CC\uFF0C\u6211\u770B\u4E0D\u6E05\u811A\u4E0B\u7684\u77F3\u9636\u3002","mud"),zt(3,65,"sage","\u5E2E\u52A9","\u628A\u624B\u7ED9\u6211\uFF01\u4F60\u53EA\u987E\u7740\u5BB3\u6015\uFF0C\u624D\u6CA1\u770B\u89C1\u7ACB\u5728\u6CE5\u4E2D\u7684\u77F3\u9636\u3002","heal"),zt(-4,86,"rich","\u4E16\u6545\u667A\u8005","\u4ED6\u6307\u5411\u9053\u5FB7\u6751\u3002\u897F\u5948\u5C71\u5374\u538B\u5F97\u6211\u51E0\u4E4E\u4E27\u547D\u3002\u4F20\u9053\u8005\u8FFD\u6765\uFF0C\u6307\u56DE\u90A3\u70B9\u5FAE\u5149\u3002","gate","\u53BB\u5BFB\u5F8B\u6CD5\u5148\u751F")),kn("\u7A84\u95E8\u4E0E\u706B","\u96E8\u5E55",zt(-2,14,"arch","\u7A84\u95E8","\u53E9\u95E8\u5427\u3002\u522B\u897F\u535C\u7684\u7BAD\u4ECE\u5821\u5792\u5C04\u6765\uFF0C\u95E8\u5185\u6709\u4EBA\u4F38\u624B\u628A\u6211\u62C9\u4E86\u8FDB\u53BB\u3002"),zt(3,29,"keeper","\u5584\u610F","\u8FD9\u95E8\u5411\u4F60\u655E\u5F00\u3002\u6CBF\u7A84\u8DEF\u524D\u884C\uFF0C\u5230\u89E3\u7ECF\u8005\u5BB6\u91CC\u53BB\u3002\u91CD\u62C5\u4F1A\u5728\u8BE5\u5378\u4E0B\u65F6\u8131\u843D\u3002","bread"),zt(-6,52,"sage","\u89E3\u7ECF\u8005","\u770B\u90A3\u4E00\u56E2\u706B\u3002\u6709\u4EBA\u4E0D\u65AD\u5F80\u4E0A\u6CFC\u6C34\uFF0C\u706B\u52BF\u4E3A\u4EC0\u4E48\u53CD\u800C\u66F4\u65FA\uFF1F"),zt(4,74,"fire","\u5899\u540E\u7684\u6CB9","\u5899\u540E\u6709\u4E00\u53EA\u624B\u6084\u6084\u6D47\u6CB9\u3002\u539F\u6765\u7EF4\u7CFB\u6069\u5178\u7684\u90A3\u4E00\u4F4D\uFF0C\u5E38\u5728\u6211\u770B\u4E0D\u89C1\u7684\u5730\u65B9\u3002","oil","\u518D\u6CFC\u4E00\u76C6\u6C34")),kn("\u5341\u5B57\u67B6\u4E0B","\u6674\u5149",zt(0,25,"cross","\u5341\u5B57\u67B6","\u6211\u4EF0\u671B\u5341\u5B57\u67B6\u3002\u6346\u7D22\u5FFD\u7136\u677E\u5F00\uFF0C\u91CD\u62C5\u6EDA\u4E0B\u5761\u53BB\uFF0C\u843D\u8FDB\u7A7A\u5893\uFF0C\u518D\u4E5F\u770B\u4E0D\u89C1\u4E86\u3002","free"),zt(-3,42,"angel","\u5149\u660E\u4F7F\u8005","\u4F60\u5DF2\u8499\u8D66\u514D\u3002\u6362\u4E0A\u65B0\u8863\uFF0C\u6536\u597D\u8FD9\u5377\u76D6\u5370\u7684\u4E66\uFF0C\u5230\u4E86\u5929\u57CE\u8981\u4EA4\u7ED9\u5B88\u95E8\u4EBA\u3002","scroll"),zt(6,66,"friend","\u719F\u7761\u7684\u4E09\u4EBA","\u611A\u8499\u3001\u6020\u60F0\u548C\u81EA\u662F\u6234\u7740\u811A\u9563\u3002\u4ED6\u4EEC\u62D2\u7EDD\u4E86\u6211\u7684\u63D0\u9192\u3002\u6211\u4E0D\u80FD\u66FF\u4ED6\u4EEC\u9192\u6765\u3002"),zt(-2,87,"spring","\u5C71\u4E0B\u6E05\u6CC9","\u4E24\u6761\u5E73\u8DEF\u7ED5\u5F00\u5C71\u5CAD\uFF0C\u5374\u901A\u5F80\u5371\u9669\u4E0E\u6BC1\u706D\u3002\u6211\u4FEF\u8EAB\u996E\u6C34\uFF0C\u5411\u9661\u5761\u4E3E\u6B65\u3002","heal","\u6CBF\u5BBD\u8DEF\u7ED5\u884C")),kn("\u8270\u96BE\u5C71","\u66AE\u8272",zt(5,27,"bench","\u5C71\u8170\u51C9\u4EAD","\u6211\u5750\u4E0B\u5C55\u8BFB\u4E66\u5377\uFF0C\u7ADF\u7761\u5230\u65E5\u843D\u3002\u60CA\u9192\u4E4B\u540E\uFF0C\u6211\u6025\u5FD9\u5411\u5C71\u9876\u5954\u53BB\u3002","lost"),zt(-4,61,"friend","\u80C6\u602F","\u524D\u65B9\u6709\u72EE\u5B50\uFF01\u6211\u60F3\u53D6\u51FA\u4E66\u5377\u58EE\u80C6\uFF0C\u624D\u53D1\u73B0\u5B83\u4E0D\u5728\u6000\u91CC\u3002","return"),zt(5,27,"roll","\u9057\u843D\u7684\u4E66\u5377","\u5B83\u8FD8\u5728\u539F\u6765\u7684\u5EA7\u4F4D\u4E0B\u3002\u6211\u4EB2\u543B\u90A3\u5931\u800C\u590D\u5F97\u7684\u51ED\u636E\uFF0C\u518D\u6B21\u6500\u4E0A\u5C71\u5761\u3002","scroll"),zt(0,77,"keeper","\u8B66\u9192","\u4E24\u5934\u72EE\u5B50\u90FD\u62F4\u7740\u94FE\u5B50\u3002\u8D70\u5728\u8DEF\u4E2D\u592E\uFF0C\u522B\u8BA9\u6050\u60E7\u628A\u4F60\u8D76\u5230\u8DEF\u8FB9\u3002"),zt(0,98,"arch","\u7F8E\u5BAB\u519B\u68B0\u5E93","\u8654\u8BDA\u548C\u4EC1\u7231\u7559\u6211\u8FC7\u591C\u3002\u6E05\u6668\uFF0C\u5979\u4EEC\u4E3A\u6211\u62AB\u4E0A\u7532\u80C4\uFF0C\u4EA4\u7ED9\u6211\u5723\u7075\u7684\u5251\u548C\u4FE1\u5FB7\u7684\u76FE\u3002","armor")),kn("\u5C48\u8FB1\u8C37","\u98CE\u66B4",zt(2,14,"stone","\u4E0B\u5761\u77F3","\u80CC\u4E0A\u6CA1\u6709\u62A4\u7532\u3002\u4E0E\u5176\u80CC\u5411\u4EC7\u654C\uFF0C\u4E0D\u5982\u6B63\u9762\u7AD9\u7A33\u3002\u76FE\u6321\u98DE\u7BAD\uFF0C\u8D81\u4ED6\u6536\u62DB\u65F6\u6325\u5251\u3002","heal"),zt(0,38,"fiend","\u4E9A\u73BB\u4F26","\u4F60\u4ECE\u6211\u7684\u57CE\u91CC\u9003\u8D70\uFF0C\u5982\u4ECA\u8FD8\u60F3\u79BB\u5F00\u6211\u7684\u9886\u571F\uFF1F","duel"),zt(-4,70,"spring","\u751F\u547D\u6811\u53F6","\u6076\u8005\u8D1F\u4F24\u632F\u7FFC\u800C\u53BB\u3002\u4E00\u53EA\u624B\u9012\u6765\u751F\u547D\u6811\u7684\u53F6\u5B50\uFF0C\u6211\u6577\u5728\u4F24\u5904\uFF0C\u5750\u4E0B\u611F\u6069\u3002","leaves")),kn("\u6B7B\u836B\u5E7D\u8C37","\u591C\u96FE",zt(0,12,"book","\u4E07\u822C\u7977\u544A","\u6DF1\u5751\u4E0E\u6CE5\u6CBC\u4E00\u5DE6\u4E00\u53F3\u3002\u706B\u70DF\u903C\u8FD1\uFF0C\u5251\u950B\u65E0\u7528\uFF0C\u6211\u6536\u5251\uFF0C\u53D6\u51FA\u4E07\u822C\u7977\u544A\u3002","prayer"),zt(-1,32,"shade","\u706B\u53E3\u4F4E\u8BED","\u9ED1\u6697\u628A\u4EB5\u6E0E\u4F2A\u88C5\u6210\u6211\u7684\u5FC3\u58F0\u3002\u4EE5\u7977\u544A\u9A71\u6563\u5B83\u3002","duel"),zt(1,57,"wraith","\u6DF1\u6E0A\u7FA4\u5F71","\u5373\u4F7F\u7ECF\u8FC7\u6B7B\u836B\u7684\u5E7D\u8C37\uFF0C\u6211\u4E5F\u4E0D\u6015\u906D\u5BB3\u3002","duel"),zt(0,84,"friend","\u5FE0\u4FE1","\u6211\u8BA4\u5F97\u4F60\uFF01\u6211\u4EEC\u51FA\u81EA\u540C\u4E00\u5EA7\u57CE\u3002\u6765\uFF0C\u5F7C\u6B64\u8BB2\u8FF0\u8D70\u8FC7\u7684\u9669\u8DEF\u3002","faithful")),kn("\u6D6E\u534E\u5E02\u96C6","\u5915\u7167",zt(4,14,"sage","\u4F20\u9053\u8005","\u524D\u9762\u6709\u4EBA\u8981\u4E3A\u6240\u4FE1\u7684\u4F5C\u89C1\u8BC1\u3002\u52A1\u8981\u81F3\u6B7B\u5FE0\u5FC3\u3002"),zt(-5,36,"rich","\u6D6E\u534E\u5546\u4EBA","\u4F60\u4EEC\u8981\u4E70\u4EC0\u4E48\uFF1F\u8363\u534E\u3001\u7235\u4F4D\uFF0C\u8FD8\u662F\u4F17\u4EBA\u7684\u559D\u5F69\uFF1F","truth","\u4E70\u4E0B\u865A\u8363"),zt(3,56,"keeper","\u6068\u5584\u6CD5\u5B98","\u5FE0\u4FE1\u88AB\u8BEC\u544A\uFF0C\u53D7\u5BA1\u3001\u5B9A\u7F6A\u3002\u6211\u4E5F\u88AB\u62D8\u7981\u3002\u8FD9\u4E2A\u4E16\u754C\u80FD\u5BA1\u5224\u4EBA\uFF0C\u5374\u4E0D\u80FD\u56DA\u7981\u771F\u7406\u3002"),zt(0,73,"fire","\u5FE0\u4FE1\u7684\u89C1\u8BC1","\u5FE0\u4FE1\u6B89\u9053\u4E86\u3002\u4E00\u8F86\u706B\u8F66\u628A\u4ED6\u63A5\u53BB\uFF0C\u8D70\u4E0A\u6BD4\u6211\u66F4\u77ED\u7684\u8DEF\u3002","martyr"),zt(-5,92,"hope","\u76FC\u671B","\u6211\u56E0\u4F60\u4EEC\u7684\u8A00\u884C\u800C\u6539\u53D8\u3002\u5FE0\u4FE1\u5DF2\u53BB\uFF0C\u6211\u613F\u4E0E\u4F60\u7ACB\u7EA6\u540C\u884C\u3002","hope")),kn("\u5C94\u8DEF\u8349\u573A","\u96E8\u5E55",zt(-6,18,"rich","\u5E95\u9A6C","\u6765\u770B\u770B\u8FD9\u5EA7\u94F6\u77FF\uFF0C\u53EA\u6D88\u51E0\u6B65\u5C31\u80FD\u5BCC\u8DB3\u3002\u77FF\u5751\u8FB9\u7684\u5730\u5DF2\u7ECF\u677E\u52A8\u3002","refuse","\u8D70\u8FD1\u77FF\u5751"),zt(4,40,"spring","\u751F\u547D\u6CB3\u5CB8","\u6211\u4EEC\u5728\u6CB3\u7554\u5403\u679C\u5B50\uFF0C\u7528\u53F6\u5B50\u7597\u4F24\u3002\u79BB\u5F00\u8FD9\u91CC\uFF0C\u811A\u4E0B\u7684\u8DEF\u7A81\u7136\u5D0E\u5C96\u8D77\u6765\u3002","heal"),zt(-7,61,"bench","\u8D8A\u8FC7\u7BF1\u57A3","\u6211\u529D\u76FC\u671B\u8D70\u4E00\u6BB5\u5E73\u5766\u8349\u5730\u3002\u9886\u8DEF\u4EBA\u8DCC\u5165\u6DF1\u5751\uFF0C\u96F7\u96E8\u622A\u65AD\u5F52\u8DEF\u3002","storm"),zt(0,86,"giant","\u7EDD\u671B\u5DE8\u4EBA","\u8FD9\u7247\u5730\u5F52\u6211\u6240\u6709\u3002\u4F60\u4EEC\u64C5\u95EF\u6211\u7684\u9886\u5730\uFF0C\u8DDF\u6211\u5230\u7591\u60D1\u5821\u53BB\uFF01")),kn("\u7591\u60D1\u5821","\u591C\u96FE",zt(-2,8,"hope","\u76FC\u671B","\u8BB0\u5F97\u4F60\u5982\u4F55\u6218\u80DC\u4E9A\u73BB\u4F26\u5417\uFF1F\u4E0D\u8981\u542C\u5DE8\u4EBA\u7684\u8BDD\u3002\u8BA9\u6211\u4EEC\u4E00\u8D77\u7977\u544A\u76F4\u5230\u5929\u660E\u3002"),zt(3,19,"book","\u5348\u591C\u7977\u544A","\u5C06\u8FD1\u9ECE\u660E\uFF0C\u6211\u60F3\u8D77\u6000\u4E2D\u4E00\u76F4\u6709\u4E00\u628A\u94A5\u5319\uFF0C\u540D\u53EB\u5E94\u8BB8\u3002","key"),zt(0,31,"lock","\u5730\u7262\u94DC\u9501","\u7B2C\u4E00\u9053\u95E8\u6813\u7F29\u56DE\u4E86\u3002\u7A7F\u8FC7\u9662\u843D\uFF0C\u522B\u60CA\u52A8\u6C89\u7761\u7684\u5DE8\u4EBA\u3002","unlock"),zt(1,53,"lock","\u5EAD\u9662\u6728\u95E8","\u5E94\u8BB8\u4E5F\u80FD\u5F00\u8FD9\u6247\u95E8\u3002\u8FDC\u5904\u4F20\u6765\u6C89\u91CD\u7684\u811A\u6B65\u58F0\u3002","unlock"),zt(0,78,"lock","\u5927\u94C1\u95E8","\u9501\u5B54\u53D1\u51FA\u523A\u8033\u7684\u54CD\u58F0\u3002\u5DE8\u4EBA\u8D77\u8EAB\u8FFD\u6765\uFF0C\u5374\u7A81\u7136\u5012\u4E0B\u3002\u6211\u4EEC\u5954\u56DE\u6B63\u8DEF\u3002","unlock"),zt(3,93,"stone","\u8B66\u6212\u7891","\u6211\u4EEC\u7ACB\u7891\u63D0\u9192\u540E\u6765\u8005\uFF0C\u4E0D\u8981\u4E3A\u4E86\u7247\u523B\u8F7B\u7701\uFF0C\u8D70\u8FDB\u7EDD\u671B\u7684\u9886\u5730\u3002","heal")),kn("\u53EF\u559C\u5C71","\u6674\u5149",zt(-4,17,"sage","\u7267\u4EBA\u77E5\u8BC6","\u6B22\u8FCE\u5230\u7267\u8005\u7684\u5C71\u5CAD\u3002\u4F60\u4EEC\u8FD8\u6709\u529B\u6C14\uFF0C\u53BB\u770B\u770B\u5C71\u4E0A\u7684\u5947\u666F\u5417\uFF1F","bread"),zt(5,43,"stone","\u9519\u8BEF\u5C71","\u5728\u9661\u5D16\u4E4B\u4E0B\uFF0C\u6709\u4EBA\u56E0\u5426\u8BA4\u590D\u6D3B\u800C\u5760\u843D\u3002\u8B66\u6212\u5C71\u4E0B\u7684\u76F2\u4EBA\u66FE\u548C\u6211\u4EEC\u4E00\u6837\u8D8A\u8FC7\u7BF1\u57A3\u3002"),zt(-3,68,"glass","\u6E05\u660E\u5C71\u671B\u8FDC\u955C","\u624B\u867D\u98A4\u6296\uFF0C\u6211\u8FD8\u662F\u4ECE\u955C\u4E2D\u770B\u89C1\u4E86\u5929\u57CE\u7684\u95E8\u3002\u7267\u4EBA\u7ED9\u6211\u4E00\u5F20\u8DEF\u5F15\uFF0C\u8981\u6211\u5F53\u5FC3\u8C04\u5A9A\u8005\u3002","map")),kn("\u8FF7\u9B42\u5730","\u66AE\u8272",zt(4,15,"angel","\u8C04\u5A9A\u8005","\u767D\u8863\u4EBA\u5E26\u6211\u4EEC\u515C\u4E86\u4E00\u5708\u3002\u4E00\u5F20\u7F51\u731B\u7136\u6536\u7D27\uFF0C\u767D\u888D\u843D\u4E0B\uFF0C\u8C0E\u8A00\u663E\u9732\u3002","net"),zt(-2,29,"angel","\u5149\u660E\u4F7F\u8005","\u4ED6\u5272\u7834\u7F51\uFF0C\u8D23\u95EE\u6211\u4EEC\u4E3A\u4F55\u4E0D\u8BFB\u8DEF\u5F15\u3002\u8C04\u5A9A\u7684\u4F59\u97F3\u4ECD\u6325\u4E4B\u4E0D\u53BB\u3002","cut"),zt(3,45,"shade","\u7F51\u4E2D\u6B8B\u5F71","\u8BC6\u7834\u4F2A\u88C5\uFF0C\u65A9\u65AD\u8C04\u5A9A\u7559\u4E0B\u7684\u9634\u5F71\u3002","duel"),zt(-4,64,"rich","\u65E0\u795E\u8BBA\u8005","\u4ED6\u5632\u7B11\u6211\u4EEC\u5BFB\u627E\u4E00\u5EA7\u4E0D\u5B58\u5728\u7684\u57CE\u3002\u4F46\u6211\u4EEC\u66FE\u5728\u5C71\u4E0A\u4EB2\u773C\u8FDC\u773A\u3002"),zt(2,78,"hope","\u8FF7\u9B42\u5730","\u56F0\u610F\u6765\u4E86\u3002\u7267\u4EBA\u8B66\u544A\u8FC7\u6211\u4EEC\uFF0C\u5207\u52FF\u5728\u6B64\u7761\u4E0B\u3002\u8BA9\u6211\u4EEC\u4E00\u8DEF\u8C08\u8BBA\u6069\u5178\u3002","awake","\u95ED\u773C\u4F11\u606F"),zt(0,98,"book","\u76FC\u671B\u7684\u56DE\u5FC6","\u76FC\u671B\u8BF4\uFF0C\u66FE\u7ECF\u6211\u52AA\u529B\u7528\u65E7\u65E5\u7684\u5584\u884C\u906E\u76D6\u4E8F\u6B20\u3002\u540E\u6765\u6211\u624D\u61C2\u5F97\uFF0C\u6551\u6069\u662F\u767D\u767D\u8D50\u4E0B\u7684\u3002","heal")),kn("\u6BD4\u62C9\u5730\u4E0E\u5929\u57CE","\u6668\u8F89",zt(-3,14,"spring","\u738B\u7684\u8461\u8404\u56ED","\u4E25\u51AC\u5DF2\u8FC7\uFF0C\u767E\u9E1F\u6B4C\u5531\u3002\u6CB3\u7684\u5BF9\u5CB8\uFF0C\u6574\u5EA7\u57CE\u5728\u65E5\u5149\u91CC\u5982\u91D1\u5B50\u4E00\u822C\u3002","heal"),zt(1,34,"angel","\u65E0\u6865\u4E4B\u6CB3","\u4F60\u4EEC\u5FC5\u987B\u4EB2\u81EA\u6E21\u6CB3\u3002\u6CB3\u6C34\u7684\u6DF1\u6D45\uFF0C\u6B63\u5982\u4F60\u4EEC\u6B64\u523B\u7684\u4FE1\u5FC3\u3002","river"),zt(-2,52,"hope","\u6CB3\u5FC3\u7684\u624B","\u5F1F\u5144\uFF0C\u632F\u4F5C\uFF01\u6211\u811A\u4E0B\u78B0\u5230\u4E86\u6CB3\u5E95\uFF0C\u5730\u9762\u5F88\u575A\u5B9E\u3002","hand"),zt(2,73,"angel","\u5F7C\u5CB8","\u91CD\u6C34\u9000\u53BB\u3002\u4E24\u4E2A\u5149\u660E\u4EBA\u6276\u7740\u6211\u4EEC\u4E0A\u5C71\uFF0C\u53F7\u7B52\u58F0\u4ECE\u57CE\u5899\u4E0A\u4F20\u6765\u3002","home"),zt(0,98,"arch","\u5929\u57CE\u4E4B\u95E8","\u6211\u548C\u76FC\u671B\u4EA4\u51FA\u76D6\u5370\u7684\u4E66\u5377\u3002\u57CE\u95E8\u655E\u5F00\uFF0C\u949F\u58F0\u54CD\u5F7B\u91D1\u8272\u7684\u8857\u9053\u3002","end"))],mn={fiend:{hp:230,size:1.53,power:21,pace:2.6},shade:{hp:90,size:1.12,power:14,pace:3.2},wraith:{hp:145,size:1.31,power:17,pace:2.85}},ul=["\u884C\u8DEF\u6756","\u5723\u7075\u4E4B\u5251","\u4E07\u822C\u7977\u544A"],xd=["\u4E66\u5377","\u6069\u5178\u4E4B\u6CB9","\u65B0\u8863","\u76D6\u5370\u4E66\u5377","\u4FE1\u5FB7\u4E4B\u76FE","\u5E94\u8BB8\u4E4B\u94A5","\u7267\u4EBA\u8DEF\u5F15"];var ve=(i,t,e)=>Math.max(t,Math.min(e,i)),Be=(i,t)=>Math.hypot(i.x-t.x,i.d-t.d),be=i=>qe[i.c].steps[i.i],hi=(i,t)=>Math.atan2(t.x-i.x,t.d-i.d),fl=i=>Math.atan2(Math.sin(i),Math.cos(i)),Li=i=>({x:i===0?3:i===5?4:i===7?7:i%2?-7:7,d:i===1?3:14}),_d=i=>Math.floor(i.seals.length/2)+i.wins,ts=i=>100+_d(i)*5+8*i.gifts[0],Ps=i=>Math.floor(i.seals.length/2)-i.gifts.reduce((t,e)=>t+e,0);function vd(i,t){return!Number.isInteger(t)||t<0||t>2||Ps(i)<=0?!1:(i.gifts[t]++,t===0&&Di(i,8),!0)}var C_=[4.8,3.7,18],yd=["\u722A\u51FB","\u706B\u7BAD","\u9707\u5730","\u6251\u51FB"];function Md(i=!1,t=!1){return{version:1,footing:0,c:0,i:0,hp:100,sp:100,x:0,d:0,yaw:0,pitch:0,turn:i,third:t,bag:[0],bread:2,leaves:0,seals:[],gifts:[0,0,0],weapon:0,freed:!1,party:"",wins:0,elapsed:0,weatherTime:0,dead:!1,finished:!1,battle:null,cd:0,guard:0,dash:0,slow:0}}function bd(i){let t=JSON.parse(i);if(t?.version===1&&t.gifts===void 0&&(t.gifts=[0,0,0]),t?.version!==1||!Number.isInteger(t.c)||!qe[t.c]||!Number.isInteger(t.i)||!be(t)||t.detour!==void 0&&(typeof t.detour!="boolean"||t.detour&&!Ln(t))||t.footing!==void 0&&(!Number.isInteger(t.footing)||t.footing<0||t.footing>(Ln(t)?.points.length||0))||!["x","d","hp","sp","yaw","pitch","elapsed","weatherTime","bread","leaves","wins","cd","guard","dash","slow"].every(e=>Number.isFinite(t[e]))||Math.abs(t.x)>26||t.d<-6||t.d>110||t.battle?.aim&&(!Number.isFinite(t.battle.aim.x)||!Number.isFinite(t.battle.aim.d))||t.dead||t.hp<=0||![0,1,2].includes(t.weapon)||!Array.isArray(t.gifts)||t.gifts.length!==3||t.gifts.some(e=>!Number.isInteger(e)||e<0)||!Array.isArray(t.bag)||!Array.isArray(t.seals)||t.seals.some(e=>!Number.isInteger(e)||e<0||e>t.c)||new Set(t.seals).size!==t.seals.length||Ps(t)<0||t.hp>ts(t)||!["","friend","hope"].includes(t.party)||t.bag.some(e=>!Number.isInteger(e)||e<0||e>6)||t.battle&&(!mn[be(t).kind]||!["hp","x","d","timer","round","intent"].every(e=>Number.isFinite(t.battle[e]))))throw Error("invalid save");return t}function Vn(i,t=be(i)){i.yaw=hi(i,t),i.pitch=0}function Di(i,t){i.hp=Math.min(i.hp+t,ts(i))}function Kh(i,t,e){i.hp=Math.max(0,i.hp-t),e("hurt",t),i.hp||(i.dead=!0,e("death"))}function Sd(i,t){return i.seals.includes(i.c)||Be(i,Li(i.c))>3||i.battle?!1:(i.seals.push(i.c),i.bread++,Di(i,20),t("seal"),!0)}function Td(i,t){if(be(i).effect==="end"){i.finished=!0,t("end");return}i.detour=!1,i.footing=0,++i.i===qe[i.c].steps.length&&(i.c++,i.i=0,i.x=i.d=i.weatherTime=i.slow=0,Di(i,30),i.sp=100,t("chapter")),Vn(i),t("checkpoint")}function jh(i,t,e=!1){let n=be(i);if(i.finished||i.dead||i.battle||Be(i,n)>4||dn(i))return;if(e){if(lu(i)){t("checkpoint");return}Kh(i,14,t);return}let s=r=>{i.bag.includes(r)||i.bag.push(r)};switch(n.effect){case"duel":{let r=mn[n.kind];i.battle={hp:r.hp,x:n.x,d:n.d,round:0,intent:0,timer:2.3,disarmed:!1,fallen:!1},i.cd=i.guard=i.dash=0,i.sp=100,Vn(i),t("fight");return}case"oil":s(1);break;case"free":i.freed=!0,s(2),Di(i,100),t("free");break;case"scroll":s(3);break;case"lost":i.bag=i.bag.filter(r=>r!==3);break;case"armor":s(4),i.weapon=1,i.bread+=2,t("armor");break;case"prayer":i.weapon=2;break;case"leaves":i.leaves+=3,Di(i,100);break;case"faithful":i.party="friend";break;case"martyr":i.party="",t("martyr");break;case"hope":i.party="hope";break;case"key":s(5);break;case"unlock":if(!i.bag.includes(5))return;t("unlock");break;case"map":s(6);break;case"heal":case"hand":case"home":Di(i,160);break;case"bread":i.bread+=2;break;case"storm":i.weatherTime=34;break}Td(i,t)}function R_(i){let t=i.battle;return[0,1,2,3][t.intent]}function wd(i,t){let e=i.battle,n=Be(i,e),s=R_(i),r=i.turn||n<[4.6,22,6.6,7.4][s]&&(!e.aim||Be(e.aim,i)<(s===1?1.35:1.9));delete e.aim;let o=i.guard>0&&s!==2,a=i.dash>0;if(t("enemy",s),r&&!a&&!o){let l=mn[be(i).kind].power+(s===2?8:0);i.party==="hope"&&!e.rescued&&i.hp<=l?(e.rescued=!0,Di(i,38),t("rescue")):Kh(i,l,t),be(i).kind==="wraith"&&(i.sp=Math.max(0,i.sp-16))}else o?(t("block"),i.sp=ve(i.sp+40,0,100),e.open=!0):t("evade");e.round++;let c=i.c===10?[0,3,1,2]:be(i).kind==="shade"?[0,1,1,3]:be(i).kind==="wraith"?[0,2,1,2,3]:[0,1,2,3];e.intent=c[e.round%c.length],e.timer=e.open?2.85:be(i).kind==="fiend"&&e.hp<110?1.65:2.25,i.turn&&(i.guard=i.dash=0,i.sp=Math.min(100,i.sp+28+i.gifts[1]*2))}function Qh(i,t,e){if(i.dead||i.finished)return;let n=i.battle,s=n&&i.turn;if(n?.disarmed){(t==="strike"||t==="recover")&&(n.disarmed=!1,delete n.aim,n.timer=2.3,i.weapon=1,i.sp=100,e("armor"));return}if(!(i.cd>0&&!s)){if(t==="bread"||t==="leaves"){if(!i[t]||i.hp>=ts(i))return;i[t]--,Di(i,t==="bread"?38:75),e("heal"),i.cd=.3}else if(t==="dash"||t==="guard"){let r=t==="dash"?s?18:24:0;if(i.sp<r){e("tired");return}t==="dash"?(i.dash=.42,i.cd=.6,i.sp-=r):(i.guard=.85+.06*i.gifts[1],i.cd=.94,i.sp=Math.min(100,i.sp+16)),e(t)}else if(t==="strike"||t==="heavy"){let r=t==="heavy",o=i.weapon,a=(r?35:0)+[0,0,9][o];if(i.sp<a){e("tired");return}if(i.sp-=a,i.cd=(r?.94:.48)+(o===2?.16:0),e(t,o),!n)return;let c=Math.abs(fl(i.yaw-hi(i,n)));if(!s&&(Be(i,n)>C_[o]||c>(o===2?.52:1.08))){e("miss");return}let l=i.c===5,f=l&&o!==2?.14:o===2&&l?1.36:1,d=Math.round(([14,26,23][o]+_d(i)*2+i.gifts[2]*2)*(r?1.85:1)*f*(n.open?1.65:1));if(n.hp-=d,n.open=!1,e("hit",d),l&&o!==2&&e("prayer"),!n.fallen&&be(i).kind==="fiend"&&n.hp<=114){n.hp=Math.max(38,n.hp),n.disarmed=n.fallen=!0,e("fall");return}if(n.hp<=0){i.battle=null,i.wins++,i.sp=100,Di(i,30),e("won"),Td(i,e);return}!s&&o===0&&(n.timer+=.25),!s&&l&&(n.x=ve(i.x+(n.x<=i.x?3.6:-3.6),-5,5),n.d=ve(i.d+4.6,0,98))}else return;s&&wd(i,e)}}function Ar(i){let t=qe[i.c].weather,e=Math.floor(i.weatherTime/30)%6;return i.c===3&&i.i===1&&i.weatherTime<30?"\u591C\u96FE":i.detour&&i.footing===2?"\u98CE\u66B4":i.c===11&&i.i>2?"\u6668\u8F89":e?e>2?["\u591C\u96FE","\u6668\u8F89","\u6674\u5149"][e-3]:e===2?"\u66AE\u8272":{\u6674\u5149:"\u66AE\u8272",\u5915\u7167:"\u96E8\u5E55",\u96E8\u5E55:"\u98CE\u66B4",\u98CE\u66B4:"\u96E8\u5E55",\u591C\u96FE:"\u98CE\u66B4",\u66AE\u8272:"\u6674\u5149",\u6668\u8F89:"\u6674\u5149"}[t]:t}function I_(i){let{x:t,d:e,c:n}=i;return i.detour&&i.footing===2?Ln(i).hint:Sl(i)?"":n===0&&e>40&&e<64&&Math.abs(t)>2.5?"\u6CE5\u6CBC":n===1&&e>4&&e<13&&Math.abs(t+2)>2.8?"\u98DE\u7BAD":n===3&&e>80&&e<91&&Math.abs(t)>2.3?"\u72EE\u7FA4":n===5&&Math.abs(t)>5?"\u6DF1\u6E0A":n===8&&i.i===4&&Math.abs(t)>4?"\u5DE8\u4EBA":n===11&&(i.i===2||i.i===3)&&e>38&&e<65?"\u6CB3\u6C34":""}function Ed(i,t,e,n,s=()=>!0){if(i.dead||i.finished)return;let r=i.battle;if(i.elapsed+=t,i.weatherTime+=t,r&&(i.turn||r.disarmed))return;for(let g of["cd","dash","guard","slow"])i[g]=Math.max(0,i[g]-t);let o=I_(i);if(o&&!i.slow&&!i.dash&&(i.slow=1.35,n("danger",o),Kh(i,o==="\u6CB3\u6C34"?6:9,n),i.dead))return;let a=e.run&&i.sp>1&&e.f,c=(a?9:i.freed?5.7:4.65)*(o?.55:1),l=e.f,f=e.r;i.dash>.14&&(c=16,!l&&!f&&(l=r?-1:1));let d=c*t/Math.max(1,Math.hypot(l,f)),h=i.yaw,u=ve(i.x+d*(l*Math.sin(h)+f*Math.cos(h)),-23,23),x=ve(i.d+d*(l*Math.cos(h)-f*Math.sin(h)),-4,Math.min(106,Math.max(...qe[i.c].steps.slice(0,i.i+1).map(g=>g.d))+9));if(s(u,i.d)&&(i.x=u),s(i.x,x)){let g=be(i);(g.kind!=="lock"&&g.kind!=="arch"||x<g.d-.85)&&(i.d=x)}if(au(i,t,n,s),i.sp=ve(i.sp+t*(a?-13:i.cd>0?3:19+i.gifts[1]*3),0,100),r){let g=mn[be(i).kind],m=Be(r,i);if(m<1.8){let p=m>.005?hi(r,i):i.yaw+Math.PI;r.x=i.x-Math.sin(p)*1.8,r.d=i.d-Math.cos(p)*1.8}else if(m>2.62){let p=Math.min(m-2.62,(m>9?10:g.pace)*t);r.x+=(i.x-r.x)*p/m,r.d+=(i.d-r.d)*p/m}if(!r.aim&&(r.intent===1||r.intent===3)&&r.timer<.79&&(r.aim={x:i.x,d:i.d},n("charge")),r.intent===3&&r.aim&&r.timer<.31){let p=ve(t*6,0,1);m>2&&(r.x+=(r.aim.x-r.x)*p,r.d+=(r.aim.d-r.d)*p)}(r.timer-=t)<=0&&wd(i,n)}}var{sin:Ue,cos:Ye,abs:me}=Math,jn=i=>new Xt(i);function Rd(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function P_(){let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d"),e=Rd(812);for(let s=0;s<7;s++){let r=2**(s+3),o=document.createElement("canvas");o.width=o.height=r;let a=o.getContext("2d"),c=a.createImageData(r,r);for(let l=0;l<r*r;l++){let f=e()*255;c.data.set([f,f,f,255],4*l)}a.putImageData(c,0,0),t.globalAlpha=1/(s+1)**.72,t.drawImage(o,0,0,512,512)}let n=new gs(i);return n.wrapS=n.wrapT=Xi,n.userData.keep=!0,n}var D_=P_(),L_={\u5915\u7167:[2642296,16766361,16039560,16765332,2.45],\u6674\u5149:[1200266,16775391,11061204,16772539,2.16],\u66AE\u8272:[2367313,16752241,10056072,16758128,1.89],\u591C\u96FE:[527649,5468822,2505046,12247039,1.1],\u96E8\u5E55:[1648963,11452105,7373716,13496831,1.2],\u98CE\u66B4:[1183524,11495774,5848914,16749177,1.43],\u6668\u8F89:[1537959,16775114,16768942,16772019,2.84]};function Id(i){let t={time:As,wet:Ki,evening:{value:0},night:{value:0},landscape:{value:wr("sky.webp")},grain:{value:D_},topColor:{value:jn(0)},bottom:{value:jn(0)},sun:{value:jn(0)}},e=new ue(new Ai(395,48,24),new ln({side:Je,depthWrite:!1,uniforms:t,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform sampler2D grain;uniform vec3 topColor,bottom,sun;uniform float time,wet,evening,night;uniform sampler2D landscape;
  void main(){
   vec3 d=normalize(v);float y=max(d.y,0.);
   vec2 uv=d.xz/(y+.062)*.088+time*.0017;
   float g=texture2D(grain,uv).r*.8+texture2D(grain,uv*3.).r*.2;
   float az=atan(d.x,-d.z)/3.141593;
   float x=1.-abs(1.-abs(az+.5));
   vec3 printColor=texture2D(landscape,vec2(x,clamp(.345+d.y*.927,.01,.995))).rgb;
   vec3 col=mix(printColor*vec3(1.39,1.24,1.16),topColor,smoothstep(.54,.81,y));
   col=mix(col,col*vec3(.74,.31,.34),evening);
   float luma=dot(col,vec3(.23,.63,.14));
   col=mix(col,vec3(.016,.028,.074)+luma*vec3(.047,.111,.227),night);
   float moon=distance(d,normalize(vec3(.27,.34,-1.)));
   vec3 cells=floor(d*460.);
   float star=step(.998,fract(sin(dot(cells,vec3(37.28,61.293,34.76)))*48372.));
   col+=night*vec3(.65,.78,1.)*((1.-smoothstep(.031,.034,moon))+.081*exp(-moon*7.)+star*smoothstep(.1,.37,y));
   col=mix(col,bottom*(.13+g*.27)+topColor*g+min(luma,.5)*.15,wet*.894);
   col=mix(bottom*.46,col,smoothstep(-.23,-.015,d.y));
   col+=.05*(g-.47)*smoothstep(.07,.3,y);
   gl_FragColor=vec4(col,1.);
   #include <colorspace_fragment>
  }`}));e.renderOrder=-2,i.add(e);let n=new Eo(16777215,2.2);n.castShadow=!0,Object.assign(n.shadow.camera,{left:-24,right:24,bottom:-24,top:24,near:2,far:103}),n.shadow.mapSize.set(1536,1536),n.shadow.normalBias=.038,n.shadow.bias=-25e-5;let s=new To(14544639,11436115,1.4);return i.add(n,n.target,s),i.fog=new io(16766617,.009),(r,o,a,c)=>{let[l,f,d,h,u]=L_[a],x=o===0?1:.024;t.time.value=o;let g=a==="\u98CE\u66B4",m=g||a==="\u96E8\u5E55";Ki.value+=((m?1:0)-Ki.value)*x,ci.value+=((g?2:m?1:.35)-ci.value)*x;for(let[p,M]of[["night",a==="\u591C\u96FE"],["evening",a==="\u66AE\u8272"]])t[p].value+=((M?1:0)-t[p].value)*x;t.topColor.value.lerp(jn(l),x),t.bottom.value.lerp(jn(f),x),t.sun.value.lerp(jn(h),x),e.position.copy(r.position),i.fog.color.lerp(jn(d),x),i.fog.density+=((u<1.6?.016:.0081)-i.fog.density)*x,n.color.lerp(jn(h),x),n.intensity+=(u-n.intensity)*x,s.intensity=n.intensity*.53+.24+c,n.position.copy(r.position).add(new R(-31,26,-38)),n.target.position.copy(r.position)}}function tu(i,t){return i===0&&t<24||i===5||i===8||i===11||i===3&&t>69?0:3.5*Ue(.094*t)+1.7*Ue(.192*t)}function se(i,t,e){if(i===0&&e<22&&me(t)<13)return .06*Ue(e*.43)+.03*Ye(t*.81);let n=me(t),s=Ue(t*.23+e*.28)*.255+Ye(e*.13)*.34+Ue(t*.71+e*.8)*.048,r=ve((n-10)/22,0,1)*(5+Ue(e*.19)*4+Ye(t*.73)*1.72+Ue(e*.44+t*.22));if(i===8||i===6)return s*.12+r;if(i===11)return r+.22*s+.27*Math.max(e-67,0)-1.29*ve((18-me(e-52))/6,0,1);if(i===2&&e>87&&t>6)return s-ve((t-6)*.44,0,1)*18;if(i===7&&e>16&&e<28&&t<-8.6)return s-ve((-t-8.6)*.437,0,1)*12;if(i===9&&n>8)return s+.119*e-ve((n-8)/8,0,1)*(14+4*Ye(e*.21));if(i===7&&t>7)return s*.34-.98*ve((t-7)/2,0,1)+r;if(i===0&&me(e-55)<9){for(let[o,a]of Qo["0.3"].points)if(Math.hypot(t-o,e-a)<1.31)return-.058}return i===0&&me(e-52)<17?s*.32+r-.62*ve((17-me(e-52))/6,0,1):i===5?s+r-ve((n-5)/4,0,1)*2:s+r+(i===3?.23*e:i===9?.119*e:i===2?5*Math.exp(-(((e-27)/12)**2)):0)}function U_(i,t,e,n){let s=[4,5,8].includes(t),r=jn(s?6309442:t===10?5595502:t===0?8814902:6918461),o=new nn(138,202,n?102:188,n?140:240);o.rotateX(-Math.PI/2),o.translate(0,0,-52);let a=o.attributes.position,c=[],l=[];for(let h=0;h<a.count;h++){let u=a.getX(h),x=-a.getZ(h),g=se(t,u,x),m=t===0&&x<21||t===6||t===8,p=me(u-tu(t,x)),M=me(u)>15&&g>3;a.setY(h,g);let T=m?1:ve(3.1+Ue(x*.53)*.59+e()*.7-p,0,1),_=jn(M?12367786:m?16247005:s?9598572:t===0?16772287:15925229),w=m?ve((7-me(u))*.26,.35,1)*ve(.42+me(x-18)*.28,.5,1):1;_.multiplyScalar(w*(.95+.17*Ue(u*.78+x*.21)+.12*Ye(x*.69-u*.4)+e()*.16)),c.push(M?-1:s?1:T,m?1:0),l.push(_.r,_.g,_.b),o.attributes.uv.setXY(h,u*.51,x*.51)}o.computeVertexNormals(),o.setAttribute("color",new qt(l,3)),o.setAttribute("pattern",new qt(c,2));let f=new On({vertexColors:!0,roughness:.9});il(f,!0);let d=new ue(o,f);d.receiveShadow=!0,i.add(d)}function es(i,t,e,n,s,r,o=!1){let a=o?16771764:8745829,c=o?13932598:2635335;Ce(i,a,t,e+s*.5-4,n,r,s+8);for(let l=0;l<6;l++){let f=l*Math.PI/3,d=t+Math.sin(f)*r,h=n+Math.cos(f)*r;if(Tt(i,o?15254145:6509126,d,e+.5*s,h,.24,s+.5,.24),Zt(i,"cone",o?16764262:4274487,d,e+s+1,h,.26,2.56),o){Tt(i,8680033,t+r*Ue(f+.25),e+s*.64,n+r*Ye(f+.25),.52,s*.38,.38);for(let u=0;u<4;u++)Tt(i,16772524,t+r*Ue(f+.25),e+s*(.5+u*.08),n+r*Ye(f+.25),.54,.87,.418)}}for(let l of[.18,.72,.93,1])Ce(i,o?14924911:5261118,t,e+l*s,n,r*1.094,.32);Zt(i,"cone",c,t,e+s+r*1.15,n,r*1.24,r*2.53),Ce(i,16760916,t,e+s+r*2.55,n,.064,r*.83);for(let l=0;l<8;l++){let f=Math.PI*l/4;Tt(i,a,t+Ye(f)*r,e+s,n+r*Ue(f),.55,.97,.56);for(let d of[.83,.53])Tt(i,16761182,t+Ye(f)*r,e+s*d,n+r*Ue(f),.38,1.19,.27).rotation.y=-f}}function Ad(i,t,e){for(let n of[-1,1]){Tt(i,t,3.05*n,2.05,0,1.2,5.3,1.56);for(let s=0;s<6;s++)Tt(i,e,3.05*n,.83*s,0,1.31,.09,1.72);Tt(i,t,3.05*n,5.26,0,1.36,1.04,1.61),Zt(i,"cone",e,3.05*n,6.5,0,.81,1.68)}for(let n=0;n<=16;n++){let s=Math.PI*n/16;Tt(i,n===8?e:t,3*Ye(s),4.4+3*Ue(s),0,.69,1.16,1.52).rotation.z=s+Math.PI*.5}}function N_(i,t,e){if($h(i,t),e){let n=[9905443,1467761,7819394][Math.floor(t()*3)];for(let s=0;s<9;s++)Tt(i,s%2?n:16765577,(s-4)*.61,2.94,3.75,.625,.144,2.78).rotation.x=.38;Tt(i,8211498,0,.594,4.5,5.25,1.21,1.11);for(let s of[-1,1])Ce(i,5449745,s*2.59,1.35,5,.065,2.7);for(let s=0;s<24;s++)Zt(i,"rock",s<13?15038760:8296747,s*.2-2.35,1.291+t()*.15,4.6+t()*.2,.154)}}function Cd(i,t){i.customProgramCacheKey=()=>t?"forest":"grass",i.onBeforeCompile=e=>{e.uniforms.seconds=As,e.uniforms.strength=ci,e.vertexShader=`uniform float seconds,strength;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float bend=${t?"uv.y*uv.y":"color.r*1.6"};
 transformed.x+=bend*strength*(.14+.13*sin(seconds*2.5+position.z*.68)+.034*sin(position.x*4.+seconds*6.));`)}}function F_(i,t,e,n,s){let r=[],o=[],a=Mt(i),c=[4,5,8].includes(t);for(let g=0;g<(s?159:238);g++){let m=e()>.5?1:-1,p=m*(9+e()*38),M=-17+e()*155,T=se(t,p,M);if(Math.hypot(me(p)-11,M-(t===8?41:24+t%4*8))<3||t===0&&M<22||me(p)<12&&(t===0&&M>75||t===2&&M>81||t===7&&M<31)||me(p)<19&&([6,8].includes(t)||qe[t].steps.some(y=>Math.hypot(y.x-p,y.d-M)<4))||t===11&&me(M-52)<20||(g%4===0||c)&&(Zt(a,"rock",g%2?6315092:4407104,p,T-.45,-M,1+e()*2,1+e()*(c?9:4),1.7).rotation.z=e()*.52,c||g%8===0))continue;me(p)<23&&n.push([p,M,.63]);let _=4+e()*10,w=g%4===1,E=w?.42:.04,I=w?.998:.416,D=_*(w?.58:.39),b=T-.48;for(let y=0;y<2;y++){let L=g*53.43+y*1.571;for(let[F,G]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]])r.push(p+F*D*Ye(L),b+_*G,-M+F*D*Ue(L)),o.push(F<0?E:I,G)}}for(let g of a.children)Qt(g,7,2.2,4.42),g.material.color.setHex(9602941);if(r.length){let g=new Ee;g.setAttribute("position",new qt(r,3)),g.setAttribute("uv",new qt(o,2)),g.computeVertexNormals();let m=new dr({map:wr("grove.webp"),alphaTest:.42,side:Oe});Cd(m,!0);let p=new ue(g,m);p.castShadow=!0,i.add(p)}re(a);let l=Mt(i);for(let g=0;g<(s?426:1120);g++){let m=e()*40-20,p=e()*118-6;if(me(m-tu(t,p))>4&&g%2)continue;let M=e()**3*.22+.017;Zt(l,"rock",g%2?9796958:7888964,m,se(t,m,p),-p,M,M*.43,M*.72)}if(re(l).castShadow=!1,c)return;let f=[],d=[];for(let g=0;g<(s?2900:7200);g++){let m=e()*118-6,p=(e()-.5)*36;if(t===0&&m<21||me(p-tu(t,m))<2.61+e()*.8||t===6&&me(p)<9)continue;let M=se(t,p,m)-.064,T=e()*.38+.1,_=jn(g%13===0?16502366:g%17===0?16772567:t===0?12166226:7836739);for(let w=0;w<5;w++){let E=p+e()*.35,I=-m+e()*.35;f.push(E,M,I,E+.074,M,I+.04,E+e()*.32-.1,M+T*(.8+e()*.8),I-.06);for(let D of[.32,.49,1.42])d.push(_.r*D,_.g*D,_.b*D)}}let h=new Ee;h.setAttribute("position",new qt(f,3)),h.setAttribute("color",new qt(d,3)),h.computeVertexNormals();let u=new dr({vertexColors:!0,side:Oe});Cd(u,!1);let x=new ue(h,u);x.receiveShadow=!0,i.add(x)}function Pd(i,t,e){let n=Rd(872+t*3),s=Mt(i),r=[];if(t===4||t===5)for(let h of[-1,1])for(let u=0;u<53;u++){let x=h*(10.2+n()*10),g=u*2.43-12,m=Zt(s,"rock",12756123,x,-2,-g,2+n()*4,7+n()*(t===5?29:16),3+n()*2);m.rotation.z=-h*(.08+n()*.18),Qt(m,7,4,1.6),u%4===0&&Jn(i,h*(6.84+n()*2),t===5?-1.33:se(t,h*7,g),-g,3+n()*5)}U_(i,t,n,e),F_(i,t,n,r,e);let o=14067019,a=16773067;if(t===0){gd(i,s);for(let h=0;h<19;h++){let u=-17-n()*4,x=83+n()*19,g=Zt(s,"rock",14734012,u,4,-x,4+n()*2,10+n()*13,4.6);g.rotation.z=-.34,Qt(g,7,4)}for(let h=0;h<7;h++)Jn(i,-11.82,1+n()*3,-84-h*2.13,4);for(let h of[-1,1])Bt(s,3875869,[h*3.72,1.67,-15.88],[h*3.237,2.54,-15.42],.082,.13),Jn(i,h*3.24,2.51,-15.42,1.49);for(let h of[-1,1])for(let u=0;u<4;u++){let x=h*8.37,g=10-u*7.37,m=Mt(s,x,0,-g);m.rotation.y=-h*1.5708,$h(m,n)}}if([1,6].includes(t))for(let h of[-1,1])for(let u=0;u<(t===6?14:6);u++){let x=t===6?u*8:u*9-24,g=h*(t===6?14:17+n()*8),m=Mt(s,g,se(t,g,x),-x);m.rotation.y=-h*1.57,N_(m,n,t===6),r.push([g,x,4.4])}if(t===6)for(let h=0;h<8;h++){let u=h*12;Bt(s,4205089,[-12,6,-u],[12,6,-u],.033);for(let x=0;x<22;x++)Zt(s,"cone",[12199218,o,1402488][x%3],x-10.5,5.4,-u,.39,1.17).rotation.z=Math.PI}let c=[2,3,9,11].includes(t),l=t===0?-34:127;for(let h=0;h<(e?18:32);h++){let u=(n()-.5)*74,x=se(t,0,l)-4,g=c?Math.max(1,36-me(u)):2,m=l+h%5*(t===0?-7:7);c&&me(u)<6||es(s,u,x,-m,g+6+n()*17,1.5+n()*2.86,c)}if(c){let h=se(t,0,l);es(s,0,h,-l-23,62,4,!0);let u=Mt(s,0,h-4,-l-7);Tt(u,a,0,15,0,18,30,22);for(let g of[-1,1]){Tt(u,o,4.5*g,35,0,14.51,.45,23).rotation.z=-g*.85,Tt(u,a,11*g,10,0,6,20,22);for(let m=-10;m<12;m+=4)Bt(u,a,[17*g,4,m],[6*g,29,m],.91,.66),es(u,15*g,0,m,15,1.12,!0);es(u,9*g,0,10,42,2.63,!0),es(u,5*g,0,10,33,1.09,!0)}Tt(u,10384708,0,6,11.1,7.75,12,.31);for(let g=0;g<13;g++)Tt(u,a,0,30+g*.73,10.85,17.95-g*1.36,.76,.3);let x=Mt(u,0,23,11.12);Ce(x,3962508,0,0,0,4.5,.18).rotation.x=1.57;for(let g of[4.77,4.31,1.52])Zt(x,"ring",o,0,0,.11,g);for(let g=0;g<12;g++)Tt(x,o,0,0,.15,.124,9,.18).rotation.z=g*.2618;for(let g=0;g<12;g++){let m=g*.524;Zt(x,"gem",16771756,3.24*Ue(m),3.24*Ye(m),.212,.352,1.04,.24).rotation.z=-m}for(let g=0;g<12;g++){let m=Mt(s,8*g-44,se(t,0,112)-.6,-112);Ad(m,a,o),Tt(m,a,0,9,0,8,2,1.58);for(let p of[-1,1])Bt(m,o,[p*3,6.81,0],[p*3,16,0],.53,.018)}}for(let h of qe[t].steps){let u=Mt(s,h.x,se(t,h.x,h.d),-h.d);if(h.kind==="arch"||h.kind==="lock"){Ad(u,c?a:7825488,c?o:4471091);for(let x of[-1,1]){es(u,x*7,-2,0,12,2.5,c),Tt(u,c?a:6313814,x*15,2,0,18,7,2);for(let g=0;g<9;g++)Tt(u,c?a:6643025,x*(8+2*g),6,0,1.05,1.51,2.11);r.push([h.x+x*3,h.d,1.02])}}else if(h.kind==="cross"){Tt(u,5585191,0,3.8,0,.45,8.3,.45),Tt(u,5585191,0,5.7,0,4.15,.46,.45);for(let x=0;x<14;x++)Zt(u,"rock",6971217,n()*3-1.5,.09,n()*2-1,.62,.52,.61)}else if(h.kind==="bench"){Tt(u,7685413,0,.6,0,3,.19,1.06);for(let x of[-1,1])for(let g of[-1,1])Ce(u,6043944,1.42*x,1.5,.96*g,.104,3.5);Zt(u,"cone",3626315,0,3.59,0,2.95,1.31)}else if(h.kind==="spring"){for(let x=0;x<12;x++)Tt(u,11902848,1.13*Ue(x*.524),.26,1.13*Ye(x*.524),.619,.79,.35).rotation.y=x*.524;Ce(u,4699079,0,.58,0,1.06,.09),Ce(u,9824506,0,.92,0,.056,.84)}else if(h.kind==="stone")Qt(Zt(u,new go(1,2),14207154,0,.454,0,.735,1.196,.644),7,.962),Qt(Tt(u,12036241,0,.09,0,1.52,.427,1.34),0,1.8),Tt(u,o,0,.98,.513,.084,.56,.058),Tt(u,o,0,1.043,.513,.412,.075,.059);else if(h.kind==="fire"){Jn(i,h.x,se(t,h.x,h.d),-h.d,t===6?4.9:2.79);for(let x=0;x<6;x++){let g=x*1.047;Bt(u,3613984,[.62*Ue(g),.024,.62*Ye(g)],[.175*Ue(g),.88,.175*Ye(g)],.086)}t===1&&(Qt(Tt(u,16772058,0,1.73,-1,5.7,3.76,.4),0),cd(u),Jn(i,h.x,se(t,h.x,h.d),-h.d-1.37,1.36))}else if(h.kind==="glass"){for(let x of[-1,1])Bt(u,7424043,[x*.48,0,0],[0,1.51,0],.039);Bt(u,o,[0,1.41,.736],[0,1.8,-.721],.085,.224)}else["roll","book"].includes(h.kind)&&(Ce(u,7693133,0,.36,0,.32,.86),Tt(u,8991781,0,.94,0,.51,.084,.4),Ce(u,16771257,0,1.047,0,.076,.48).rotation.z=1.57)}if(t===8)for(let h of[-1,1])for(let u=0;u<10;u++)es(s,13*h,-1,-u*10,11+n()*6,5);if(t===7){for(let h of[-10.31,-6.4])Qt(Tt(s,14337699,h,1.26,-25,.346,4,.462),1);Qt(Tt(s,15057044,-8.31,3.14,-25,4.94,.41,.526),1);for(let h=0;h<35;h++)Zt(s,"gem",12437451,-9+n()*2,.19+n()*.71,-24+n()*1.7,.173,.41,.155).rotation.z=n()*2}if(t===7)for(let h=0;h<20;h++)Tt(s,6833199,-3-h,1,-61,.18,2.5,.23),Tt(s,8475697,-3-h,1.2,-61,1.17,.19,.19);let f=t===3?ad(i,se):null;if(t===11){for(let h=0;h<16;h++){let u=2*Math.PI*h/16;Ye(u)<-.5||es(s,54*Ue(u),-5,-156+31*Ye(u),36+14*Ye(3*u),3.1,!0)}for(let h=0;h<14;h++){let u=(h-6.5)*4.4;Tt(s,14333042,u,6.18,-109,4.3,.37,12)}}if(t===0)for(let[h,u]of Qo["0.3"].points)Qt(Zt(s,"rock",14538687,h,-.349,-u,1.27,.376,1.24),7,1.78,2.2);s.traverse(h=>{if(!h.isMesh||h.userData.finish)return;let{x:u,y:x,z:g}=h.scale;if(Math.max(u,x,g)<1.5)return;let m=h.material.color.r>.71,p=m?6:h.material.color.r>h.material.color.b*1.7?1:0;Qt(h,p,p===6?6.3:2.84,m?1.78:4.5)}),re(s);let d;return[0,5,7,11].includes(t)&&(d=new ue(new nn(80,t===5||t===7?153:t===0?26:29,88,116),new Mo({color:t===0?6377530:t===5?13912098:2791083,transparent:!0,opacity:.76,specular:16768936,shininess:33})),d.geometry.rotateX(-Math.PI/2),d.position.set(t===7?47:0,t===5?-1.03:-.196,-52),i.add(d)),{canWalk(h,u){return!(t===1&&me(h-4)<3.18&&me(u-75)<.6)&&!(t===0&&(u<14&&me(h)>4.21||me(u-18)<2.44&&me(h)>2.48||u>14&&u<22&&me(h)>3.22))&&!(t===0&&h<-10.7&&me(u-91)<15)&&!(t===7&&h<-8.55&&u>16&&u<28)&&!(t===2&&u>87&&h>6.41)&&!(t===9&&me(h)>8.2)&&!r.some(([x,g,m])=>Math.hypot(h-x,u-g)<m)&&!qe[t].steps.some(x=>(x.kind==="lock"||x.kind==="arch")&&me(x.d-u)<1.26&&me(x.x-h)>2.37)},update(h,u){if(f?.(h,u),!d)return;let x=d.geometry.attributes.position;for(let g=0;g<x.count;g++)x.setY(g,Ue(x.getX(g)*2+h*2+x.getZ(g))*.052+Ue(x.getZ(g)*3.9+h)*.043);x.needsUpdate=!0,d.geometry.computeVertexNormals()}}}var{sin:oe,cos:Hn}=Math;function O_(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"#fff"),e.addColorStop(.128,"#fffe"),e.addColorStop(.3,"#fff7"),e.addColorStop(1,"#fff0"),t.fillStyle=e,t.fillRect(0,0,128,128),new gs(i)}var Dd=O_();function Rn(i,t,e,n,s,r){let o=new oo(new cr({map:Dd,color:r,blending:vs,transparent:!0,depthWrite:!1}));return o.material.userData.keep=!0,o.position.set(t,e,n),o.scale.set(s,s,s),i.add(o),o}var gn=(i,t,e,n,s=0)=>i.position.set(e,se(t,e,n)+s,-n);function Ld(i){let t=new el({canvas:i,antialias:!0,powerPreference:"high-performance"});t.shadowMap.type=Ao;let e=t.getContext(),n=e.getExtension("WEBGL_debug_renderer_info"),s=n&&/SwiftShader|llvmpipe|software/i.test(e.getParameter(n.UNMASKED_RENDERER_WEBGL));t.shadowMap.enabled=!s;let r=new so,o=new Ze(68,1,.052,490),a=Id(r),c=Mt(r),l=Mt(r),f=Mt(r),d=Mt(o);r.add(o);let h=new gr(16760686,6,7);r.add(h);let u=new gr(16741934,5,7);r.add(u);let x=Rn(r,0,0,0,1,16765814),g=Mt(r);Zt(g,"gem",16761670,0,0,0,.142,.277,.142),Rn(g,0,0,0,1.33,16755266);let m=Mt(r);Zt(m,"ring",16766825,0,0,0,.32);for(let C=0;C<8;C++)Zt(m,"gem",16761411,0,0,0,.056,.417,.04).rotation.z=C*.785;Rn(m,0,0,0,1.95,16757542);let p=Array.from({length:48},()=>Rn(r,0,0,0,.23,16761974)),M=new Ee,T=new Float32Array(600*6);M.setAttribute("position",new We(T,3));let _=new co(M,new hr({color:13362428,transparent:!0,opacity:.46,depthWrite:!1}));_.frustumCulled=!1,r.add(_);let w=new ue(new xs(.73,.762,58,1,.14,2.36),new ii({side:Oe,color:16772533,transparent:!0,blending:vs,depthWrite:!1}));o.add(w);let E=Rn(r,0,0,0,2,16758073),I=Array.from({length:24},()=>Rn(r,0,0,0,.19,16764997)),D=Jn(r,0,0,0,1),b=Jn(r,0,0,0,1),y=-1,L=Array.from({length:3},()=>Rn(r,0,0,0,.48,16733974)),F=[];for(let C=0;C<13;C++){let z=Mt(r);for(let ct of[-1,1])Tt(z,1712164,ct*.38,0,0,.8,.055,.26);F.push(z)}let G,q,H,Z,st,Y,dt="",pt="",nt=0,$t=0,te=0,le=0,ne=0,K=0,Q=0,St=0,Ut=0,Dt=0,ie=Array.from({length:3},()=>{let C=new ue(new nn(2.4,1.65),new ii({map:Dd,transparent:!0,color:525579,opacity:.93,depthWrite:!1}));return C.rotation.x=-Math.PI/2,r.add(C),C}),Fe=0,P=Mt(r);for(let C=-6;C<=6;C++)Ce(P,2630186,.37*C,2.39,0,.063,5.64);for(let C=0;C<4;C++)Tt(P,5720375,0,1.372*C,0,5,.18,.152);Tt(P,11565865,0,1.44,.155,.54,.73,.123),re(P,.41);let Se=Mt(r);for(let C=0;C<13;C++){let z=Rn(Se,C*6-36,25+Math.sin(C)*10,-142,9,16773013);z.scale.set(12,77,1),z.material.opacity=.36}let Wt=new ue(new xs(.86,1,64),new ii({color:16747041,blending:vs,transparent:!0,side:Oe,depthWrite:!1}));r.add(Wt),Wt.rotation.x=-Math.PI/2;let Nt=new ue(new xs(1.02,1.075,48),new ii({color:16767618,side:Oe,transparent:!0,depthWrite:!1}));Nt.rotation.x=-Math.PI/2,r.add(Nt);let At=Mt(r),ge=Mt(r);for(let C=0;C<7;C++){let z=Mt(ge);Ce(z,8212006,0,0,0,.019,1.3),Zt(z,"cone",12171181,0,.71,0,.06,.21),Rn(z,0,-.59,0,.36,16739095),z.rotation.z=2.24}let Rt=Array.from({length:26},(C,z)=>{let ct=Rn(At,Math.sin(z*73)*17,Math.cos(z*3.5)*22+24,-109,1.45,16768134);return ct.material.opacity=.94,ct}),Vt=Mt(r);Kt(Vt,9724726,0,0,0,.43,.38,.37);for(let C of[-.19,.19])Zt(Vt,"ring",4531225,C,0,0,.366).rotation.y=1.57;let Le=new R,Te=new R,A=new R,v=new R;function V(){let C=innerWidth,z=innerHeight;o.aspect=C/z,o.fov=C<z?81:66,o.updateProjectionMatrix(),t.setPixelRatio(Math.min(devicePixelRatio,1.45,Math.sqrt((s?508e3:216e4)/(C*z)))),t.setSize(C,z,!1)}V(),addEventListener("resize",V);let J=od(r),tt=rd(r),$=Rn(J,0,1,0,6.18,16768104);$.material.opacity=.67;let Lt,lt,It=-1,Ct=[],rt=[],ht,Ht,_t,ut=0,Yt=Mt(r);function N(C){Cs(Yt),_t=null,Ht=C;let z=(ct,vt,et)=>{let xt=ll(ct);return gn(xt,C.c,vt,et),Yt.add(xt),xt};if(Ct=qe[C.c].steps.map(ct=>!["sage","friend","rich","keeper","angel","hope","giant"].includes(ct.kind)||C.c>6&&ct.kind==="hope"?null:z(ct.kind,ct.x,ct.d)),ht=C.party?z(C.party,C.x+1.48,C.d-.8):null,rt=[],C.c===6||C.c===0){let ct=C.c===6;for(let vt=0;vt<(ct?10:4);vt++){let et=(vt%2?1:-1)*(ct?7:3.57),xt=ct?9+vt*9:1.45+vt*3.61,Ft=z(["rich","keeper","friend","hope"][vt%4],et,xt);Ft.userData.station=xt,rt.push(Ft)}}if(C.c===2)for(let ct of[4.57,7.53])rt.push(z("friend",ct,66));C.c===8&&rt.push(z("giant",6,66))}function ot(C){if(dt!==C.c&&(Cs(c),G=Pd(c,C.c,s),dt=C.c,pt="",gn(m,C.c,Li(C.c).x,Li(C.c).d,1.3),a(o,0,Ar(C),0)),Ht!==C||It!==C.c){if(Ut=te=K=Q=le=St=ne=0,!G.canWalk(C.x,C.d))t:for(let et=.42;et<26;et+=.42)for(let xt=0;xt<24;xt++){let Ft=C.x+et*Hn(xt*Math.PI/12),fe=C.d+et*oe(xt*Math.PI/12);if(Math.abs(Ft)<=23&&fe>=-4&&fe<=106&&G.canWalk(Ft,fe)){C.x=Ft,C.d=fe;break t}}N(C),It=C.c,pt="",Lt=lt=null}let z=be(C),ct=[C.c,C.i,C.weapon,C.battle?.disarmed,C.finished].join("-");if(ct===pt)return;pt=ct;let vt=[C.weapon,C.freed,C.bag.includes(4)].join("-");if(vt!==Lt){Lt=vt,Cs(f),Cs(d);let et=C.bag.includes(4);q=ll("hero",et,!C.freed,C.weapon),f.add(q);let xt=Mt(d),Ft=Yh(xt,C.weapon);Ft.rotation.y=Math.PI,C.weapon===2&&(Ft.rotation.x=.23),pd(xt),st=xt,Y=et?Zh(d):null}if(lt!==z){if(lt=z,H&&H.parent===l&&H.userData.flying&&(_t=H,ut=0,Yt.add(H)),Cs(l),!ht&&C.party&&(ht=Ct[C.i-1]),ht&&!C.party&&(_t=ht,ht=null,ut=0),H=mn[z.kind]?ll(z.kind):z.kind==="hope"&&ht?ht:Ct[C.i],mn[z.kind]){l.add(H);for(let et of[-1,1]){let xt=Rn(H.children[0].children[1],et*(z.kind==="fiend"?.125:.081),z.kind==="fiend"?.087:.056,z.kind==="fiend"?.334:.19,.193,z.kind==="fiend"?16737543:8574719);xt.material.depthTest=!1}}if(mn[z.kind]&&z.kind!=="fiend"){let et=C.c===10?10368132:z.kind==="wraith"?6445741:2655384;H.traverse(Ft=>{Ft.isMesh&&(Ft.material.emissive.set(et),Ft.material.emissiveIntensity=.33)});let xt=Mt(H.children[0]);if(z.kind==="wraith")for(let Ft=0;Ft<7;Ft++){let fe=Ft*.56-1.68,vn=Zt(xt,"gem",12302847,Math.sin(fe)*.647,1.7+Hn(fe)*.65,-.24,.078,.32,.066);vn.rotation.z=-fe}C.c===10&&Zt(xt,"ring",16437996,0,1.66,-.32,.54);for(let Ft=0;Ft<11;Ft++){let fe=Ft*2.4,vn=oe(fe)*.29;Zt(xt,"cone",et,vn,.37,-.18+Hn(fe)*.19,.19,1.64+oe(Ft)*.36).rotation.z=Math.PI+vn}re(xt,.14),Rn(H,0,.99,0,2.46,et)}P.visible=z.kind==="lock",gn(P,C.c,z.x,z.d),Se.visible=C.c===11,C.finished||(Fe=0),Z=ht===H?null:ht}}function ft(C,z){C==="won"&&H&&(H.userData.flying=!0),(C==="heavy"||C==="strike")&&(te=1),C==="hurt"&&(le=1),C==="enemy"&&(K=1,y=z,z===1&&(St=1,A.copy(H.position),A.y+=1.59,v.copy(f.position),v.y+=1.41)),(C==="hit"||C==="block"||C==="heal"||C==="seal"||C==="armor"||C==="free")&&(Q=1,C==="hit"?(ne=1,Te.copy(H.position),Te.y+=1.55):(Te.copy(o.position),Te.addScaledVector(o.getWorldDirection(new R),1.43)),Le.copy(Te)),C==="free"&&(Ut=1,Vt.position.copy(f.position),Vt.position.y+=1.2),C==="chapter"&&(y=-1,Dt=.68,Ut=0,K=0,St=0)}function wt(C,z,ct,vt){ot(C);let et=C.c,xt=C.battle,Ft=be(C),fe=xt||Ft,vn=Be(fe,C),je=(k,j)=>Math.max(0,k-z*j);nt+=z,$t+=z*(ct?1:0),te=je(te,2.29),le=je(le,2.8),ne=je(ne,3),K=je(K,1.8),Q=je(Q,1.59),St=je(St,3.1),Ut=je(Ut,.44),Dt=je(Dt,.71);let Os=C.finished?"\u6668\u8F89":Ar(C),Yo=Os==="\u98CE\u66B4",Zo=Yo&&C.weatherTime%9.7<.19;a(o,nt,Os,Zo?2.1:0),G.update(nt,C.d),tt.visible=et===10&&C.i===1,tt.visible&&(gn(tt,et,C.x,C.d),tt.rotation.y=oe(nt)*.055),J.visible=!!_t&&et===6,gn(f,et,C.x,C.d),f.rotation.y=Math.PI-C.yaw,f.visible=C.third;let un=C.yaw,Jo=ct?1:0,di=C.guard>0?1:0,Ni=C.battle?.disarmed;q.userData.pose(nt,Jo,te,di,le),q.rotation.x=Ni?.87:0;let $o=f.position.y,Lr=mn[Ft.kind],Ur=vt&&H,rs=Ur&&!Lr&&Ft.kind!=="giant"&&!(et===2&&Ft.kind==="friend"),Ko=Ur?Math.max(0,(Lr?4.33:Ft.kind==="giant"?6:2.1)-vn):C.third&&!vt?4.3:0,pi=Ko;for(let k=.4;k<Ko;k+=.36)if(!G.canWalk(C.x-oe(un)*k,C.d-Hn(un)*k)){pi=k-.34;break}(vt||pi<1.15)&&(f.visible=!1);let jo=C.x-oe(un)*pi,S=C.d-Hn(un)*pi,O=$o+1.62+oe($t*11)*.036+pi*.26;if(o.position.set(jo,Math.max(se(et,jo,S)+.55,O-(Ni?.67:0)-C.dash*.36),-S),o.rotation.order="YXZ",o.rotation.set((vt&&H&&!mn[Ft.kind]&&Ft.kind!=="giant"?-.177:C.pitch)-pi*.064-(Ni?.16:0)+le*.073,-un,le*.06+oe($t*5.5)*.006+te*.039),Ur){let k=Lr?1.86:Ft.kind==="giant"?3:1.22;o.rotation.x=Math.atan2(se(et,fe.x,fe.d)+k-o.position.y,vn+pi)}else xt&&!C.third&&!Ni&&(o.rotation.x+=ve((3.7-vn)*.15,0,.31)+(Ft.kind==="fiend"?.126:.01));if(vt&&Ft.kind==="arch"&&(o.rotation.x=.71),Ut&&et===2&&!vt&&!ct){let k=se(et,0,25);o.position.set(-4.5,k+1.29,-21),o.lookAt(0,k+.73,-24),f.visible=!0}if(J.visible&&!ct&&!vt&&ut<2.47){let k=_t.position;o.position.set(k.x-4.62,se(et,0,73)+1.349,-67.8),o.lookAt(k.x,k.y+.852,k.z),f.visible=!1}if(vt&&Ft.kind==="fire"&&et===1&&(o.position.set(4.96,se(et,4,74)+1.56,-77.23),o.lookAt(4.06,se(et,4,74)+.87,-75.41)),vt&&Ft.kind==="glass"&&(o.position.set(0,se(et,0,72)+4.31,-72),o.lookAt(0,se(et,0,127)+24,-131)),rs){tt.visible=!1,H===ht&&gn(H,et,Ft.x,Ft.d);let k=H.position,j=un+.156+.038*oe(nt*.6);o.position.set(k.x-oe(j)*1.172,k.y+1.615,k.z+Hn(j)*1.172),o.lookAt(k.x,k.y+(o.aspect<1?1.413:1.464),k.z)}if(At.visible=C.finished,C.finished){Rt.forEach((at,Pt)=>at.position.set(Math.sin(nt*.37+Pt*53)*27,9+(Pt*3.8+nt*4)%36,-73+Math.sin(Pt*62)*17)),Fe+=z;let k=Math.min(1,Fe/6),j=k*k*(3-2*k);o.position.set(-23*j+Math.sin(Fe*.16)*3,9+j*33,-81+j*55),o.lookAt(0,26+j*2,-124),r.fog.density=.0056}o.fov=C.finished?53:(vt&&H?rs?o.aspect<1?46:35:o.aspect<1?64:55:o.aspect<1?81:66)+C.dash*16+Dt*14,vt&&Ft.kind==="glass"&&(o.fov=28),o.updateProjectionMatrix(),d.visible=!vt&&!C.third&&!Ni&&!C.finished,!ct&&(Ut&&et===2||J.visible&&ut<2.47)&&(d.visible=!1);let W=Math.min(o.aspect,1),X=C.weapon===2,B=oe(te*Math.PI);st.position.set(.39*W+oe($t*6)*.014-B*.42,-.31+Hn($t*11)*.016+B*.19,-.613),st.rotation.set((X?-.14:C.weapon?-.87:-.92)-B*1.33,-.18,.03-B*.96+.11*oe(te*6)),st.scale.setScalar(X?.96:.71),Y&&(Y.position.set((-.49+.35*di)*W,-.445+.27*di,-.69),Y.rotation.y=.58-.43*di,Y.scale.setScalar(.796)),w.visible=te>0,w.position.set(0,-.14,-1.28),w.rotation.z=te*2.5-1.7,w.rotation.x=.83,w.material.opacity=B*.89,h.position.copy(o.position),h.position.y+=.93,rs&&(h.position.copy(o.position),h.position.y+=.46,h.position.x+=.49),h.intensity=rs?3.1:4,H&&(H!==ht&&gn(H,et,fe.x,fe.d),H.rotation.y=hi(C,fe)*-1,H.userData.pose(nt,xt&&!C.turn&&vn>2.7?1:0,xt&&xt.timer<.63?.61:K,0,ne,vt));let it=xt?.aim,mt=xt?.intent===1?ve(1-xt.timer,0,1):0;if(D.visible=!!H&&Ft.kind==="fiend",D.visible){let k=H.localToWorld(new R(0,1.33,.473));D.position.copy(k);let j=1.08+mt*1.32+oe(nt*13)*.07;D.scale.set(j*.64,j,1),u.color.setHex(16726789)}else u.color.setHex(16741934);if(b.visible=!!it&&xt.intent===1&&xt.timer<.54&&!xt.disarmed,b.visible){let k=ve(1-xt.timer/.54,0,1);b.position.copy(H.position),b.position.y+=1.5,b.position.lerp(new R(it.x,se(et,it.x,it.d)+1.34,-it.d),k),b.scale.set(.85,1.29,1)}if(Wt.visible=!!xt&&K>0&&y===2,Wt.visible&&(Wt.scale.setScalar(6*(1-K)),Wt.material.opacity=K*.78,gn(Wt,et,xt.x,xt.d,.19)),_t&&(ut+=z,_t.position.y+=z*(2+ut*3),_t.position.z-=z*6,et===6?(J.position.copy(_t.position),J.position.y-=.195):_t.rotation.y+=z*.86,_t.userData.pose(nt,0,.36),ut>5&&(Cs(_t),Yt.remove(_t),_t=null)),Z){let k=Z.position,j=C.x+1.52*Hn(un)-k.x,at=-C.d+1.52*oe(un)-k.z,Ot=Math.hypot(j,at)<1.24?0:Math.min(1,z*5),de=k.x+j*Ot,ae=k.z+at*Ot;G.canWalk(de,-ae)?(k.x=de,k.z=ae):(k.x+=(C.x-k.x)*Ot,k.z+=(-C.d-k.z)*Ot),k.y=se(et,k.x,-k.z),Z.rotation.y=Ot?Math.atan2(j,at):Math.PI-un,Z.userData.pose(nt+.61,Ot?1:0)}for(let[k,j]of Ct.entries()){if(!j||j===ht||j===_t)continue;let at=qe[et].steps[k];if(et===2&&at.kind==="friend"){j.rotation.x=-1.48,j.position.y=se(et,at.x,at.d)+.222;continue}if(j===H)continue;if(k<C.i&&at.x===0&&at.kind!=="giant"){let Ot=Math.max(-1.66,j.position.x-z*1.85);gn(j,et,Ot,at.d),j.rotation.y=Ot>-1.66?-1.57:Math.atan2(C.x-Ot,at.d-C.d),j.userData.pose(nt+k,Ot>-1.66?1:0);continue}let Pt=0;if(et===0&&k===1&&C.i>=2){let Ot=C.i>2||C.d>39||j.userData.retreat;j.userData.retreat=Ot;let de=(Ot?2:C.x+1.34)-j.position.x,ae=(Ot?-22:-C.d-1.2)-j.position.z;if(Math.hypot(de,ae)>.69){j.rotation.y=Math.atan2(de,ae);let pe=Math.min(1,z*(Ot?5.83:5.16)/Math.hypot(de,ae));j.position.x+=pe*de,j.position.z+=pe*ae,j.position.y=se(et,j.position.x,-j.position.z),Pt=1}}Pt||(j.rotation.y=Be(C,at)<7?-hi(C,at):.64*oe(nt*.461+k)),j.userData.pose(nt+k,Pt)}if(H===ht&&H){let k=new R(Ft.x,se(et,Ft.x,Ft.d),-Ft.d),j=H.position.distanceTo(k),at=vt||j<.02?1:Math.min(1,z*6.43/j);at<1&&(H.rotation.y=Math.atan2(k.x-H.position.x,k.z-H.position.z),H.userData.pose(nt,1)),H.position.lerp(k,at),H.position.y=se(et,H.position.x,-H.position.z)}for(let k of rt){let j=k.userData.station;if(et===8)k.position.x=6+2*oe(nt*.7),k.position.z=-64-3.5*oe(nt*.7),k.rotation.y=oe(nt*.7)*1.38;else if(et===2)k.rotation.x=-1.46,k.position.y=se(et,k.position.x,66)+.24;else{let at=j+nt*.53,Pt=j+1.19*oe(at);k.position.z=-Pt,k.position.y=se(et,k.position.x,Pt),k.rotation.y=Math.atan2(-Math.sign(k.position.x)*.38,-Hn(at))}k.userData.pose(nt+k.position.x,et===8?.74:et===2?0:.33)}let Et=Ft.kind==="giant"?5:H?mn[Ft.kind]?3.69:2.47:1.83,yt=dn(C)||fe;Nt.visible=yt!==fe&&!vt,Nt.visible&&(gn(Nt,et,yt.x,yt.d,.22),et===11&&(Nt.position.y=-.073),Nt.material.opacity=.7+.26*oe(nt*3)),gn(g,et,yt.x,yt.d,(Nt.visible?et===11?1.79:.88:Et)+.113*oe(nt*3)),g.rotation.y=nt*2,g.scale.setScalar(ve(vn*.044,.24,1)),g.visible=!vt&&!xt&&!C.finished&&!(J.visible&&ut<2.47),m.visible=!vt&&!C.seals.includes(et),m.rotation.y=nt*1.6,m.rotation.z=nt*.24,gn(x,et,yt.x,yt.d,Nt.visible&&et===11?1.27:xt?1.83:.3),x.scale.setScalar(Ft.kind==="fire"?4+oe(nt*13):xt?1.23:1.13),x.material.color.set(xt?16724749:16760912),u.position.copy(x.position),u.position.y+=.7,u.intensity=rs?0:Ft.kind==="fire"?15+oe(nt*13)*4:xt?8:3,D.visible&&(u.position.copy(D.position),u.position.z+=.44,u.intensity=7+oe(nt*14)*2+mt*19),Ut&&(Vt.position.z+=z*(2+5*(1-Ut)),Vt.position.y=se(et,Vt.position.x,-Vt.position.z)+.35,Vt.rotation.x=nt*4,Vt.scale.setScalar(Math.min(1,Ut*3))),Vt.visible=!!Ut;for(let k=0;k<F.length;k++){let j=F[k];j.position.set(24*oe(k*2.4+nt*.13)+8,14+oe(k*3)*5+et%4*3,-64+12*Hn(nt*.13+k*2.4)),j.rotation.y=nt*.13+k*2.4,j.children.forEach((at,Pt)=>at.rotation.z=(Pt?1:-1)*oe(4*nt+k)*.51)}if(ge.visible=et===1&&C.i===0,ge.visible&&ge.children.forEach((k,j)=>{let at=(nt*.68+j*.29)%1;k.position.set(-12+at*11.7,8-at*8.422,-6-j*1.37)}),_.visible=Ki.value>.045,_.material.opacity=Ki.value*.47,_.visible){for(let k=0;k<600;k++){let j=6*k,at=C.x+oe(k*33.7)*10,Pt=o.position.y+8-(nt*16+k*5.23)%14,Ot=-C.d+Hn(k*13.72)*10;T.set([at,Pt,Ot,at+.08*ci.value,Pt-.41,Ot],j)}M.attributes.position.needsUpdate=!0}p.forEach((k,j)=>{let at=oe(j*57.1)*22+oe(j+nt),Pt=(j*16.3+nt*.48-C.d+1200)%30+C.d-10;gn(k,et,at,Pt,1.61+1.38*oe(nt*.62+j*235)),k.material.opacity=.74+.26*oe(nt*2+j)}),E.visible=Q>0,E.position.copy(Le),E.material.opacity=Q,E.material.color.set(C.weapon===2?9101311:16758073),C.weapon===2&&te>0?(w.material.color.set(8448767),w.rotation.x=0,w.rotation.z=nt*13):w.material.color.set(16772533),I.forEach((k,j)=>{k.visible=Q>0,k.position.copy(Le),k.position.x+=oe(j*62)*(1-Q)*2.58,k.position.z+=Hn(j*83)*(1-Q)*1.51,k.position.y+=(1-Q)*(oe(j*51)*1.94+Q*3-1),k.material.opacity=Q}),L.forEach((k,j)=>{k.visible=!!St&&C.turn,k.position.lerpVectors(v,A,St),k.position.x+=(j-1)*.42}),[f,H,Z].forEach((k,j)=>{let at=ie[j];if(at.visible=!!k&&k.visible,at.visible){let{x:Pt,z:Ot}=k.position;gn(at,et,Pt,-Ot,.043),at.scale.setScalar(k.scale.x),at.rotation.set(-Math.PI/2+Math.atan(se(et,Pt,-Ot+.5)-se(et,Pt,-Ot-.5)),0,Math.atan(se(et,Pt+.5,-Ot)-se(et,Pt-.5,-Ot)),"ZXY")}}),t.render(r,o)}return{resize:V,stage:ot,draw:wt,trigger:ft,canWalk:(C,z)=>G.canWalk(C,z)}}function Ud(i,t,e){function n(o,a){let c=Math.ceil(Be(o,a)*3);for(let l=1;l<=c;l++)if(!e(o.x+(a.x-o.x)*l/c,o.d+(a.d-o.d)*l/c))return!1;return!0}if(n(i,t))return[t];let s=[{x:i.x,d:i.d}],r=new Set;for(let o=0;o<s.length;o++){let a=s[o];if(Be(a,t)<2){let c=a,l=[t];for(;c.parent;)n(c.parent,l[0])||l.unshift(c),c=c.parent;return l}for(let[c,l]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let f={x:a.x+c,d:a.d+l,parent:a},d=Math.round(f.x)+","+Math.round(f.d);r.has(d)||Math.abs(f.x)>22||f.d<-3||f.d>Math.max(i.d,t.d)+3||!n(a,f)||(r.add(d),s.push(f))}}return[t]}var B_={cross:"M10 2h4v6h6v4h-6v10h-4V12H4V8h6z",back:"M21 12H3m8-8-8 8 8 8",arrow:"M2 12h19m-7-7 7 7-7 7",close:"M5 5l14 14M5 19 19 5",menu:"M3 5h18M3 12h18M3 19h18",sound:"M3 9h4l6-5v16l-6-5H3zM16 8q4 4 0 8M19 5q7 7 0 14",mute:"M3 9h4l6-5v16l-6-5H3zM16 9l6 6m0-6-6 6",book:"M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15M6 9l3 1M6 13l3 1",bag:"M8 5V3h8v2M4 12V9q0-4 5-4h6q5 0 5 4v10q0 3-3 3H7q-3 0-3-3zM4 9l8 4 8-4M10 13v3h4v-3M8 18v3M16 18v3",save:"M4 4l14-1q4-1 4 5h-4v11H7V8Q7 4 4 4T1 8h6m11 11q0 3-3 3H5q-3 0-3-6h12q0 6 3 6M10 8h5m-5 4h5",sword:"M3 21l6-6m-4-3 7 7m-5-5L17 3l5-1-1 5-11 10",shield:"M3 5q6 0 9-3 3 3 9 3 0 13-9 17Q3 18 3 5zM12 6v12M8 10h8",eye:"M1 12Q12-4 23 12 12 28 1 12ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",compass:"M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M16 6l-2 8-6 4 2-8z",bread:"M2 14Q0 6 12 6t10 8l-1 4H3zM7 7l2 5m3-6 2 5m2-5 2 4",leaf:"M3 21 15 9M6 18Q-1 7 21 3 20 23 6 18Z",dash:"M3 7h6M2 12h6m-5 5h6m2-13 10 8-10 8 4-8z",heavy:"M12 1 14 9 22 12 14 14 12 23 9 14 1 12 9 9zM5 4l1 2m12 12 2 2M20 4l-2 2M5 20l1-2",staff:"M6 22l9-16-1-3 5-1 2 3-5 5m-6 1 4 2",turn:"M3 6h17l-4-4m5 16H4l4 4M3 6v5m18 7v-5"},ui=i=>'<i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="'+B_[i]+'"/></svg></i>';var Re,Ls,nu,pl,ml,Go,dl=0,Nd=0,eu=0,Cr=!1;function Fd(){if(!window.AudioContext)return;if(Re){Re.resume().catch(()=>{});return}Re=new AudioContext,Ls=Re.createGain(),Ls.gain.value=.54;let i=Re.createDynamicsCompressor();Ls.connect(i).connect(Re.destination);let t=(s,r)=>{let o=Re.createBuffer(2,Re.sampleRate*s,Re.sampleRate);for(let a=0;a<2;a++){let c=o.getChannelData(a);for(let l=0;l<c.length;l++)c[l]=(Math.random()*2-1)*(1-l/c.length)**r}return o};nu=t(2,0),pl=Re.createConvolver(),pl.buffer=t(2.7,3.6);let e=Re.createGain();e.gain.value=.236,pl.connect(e).connect(Ls);let n=Re.createBufferSource();n.buffer=nu,n.loop=!0,Go=Re.createBiquadFilter(),Go.type="lowpass",Go.frequency.value=400,ml=Re.createGain(),ml.gain.value=.05,n.connect(Go).connect(ml).connect(Ls),n.start()}function Od(){return Cr=!Cr,Re&&Ls.gain.setTargetAtTime(Cr?0:.54,Re.currentTime,.03),Cr}function Ne(i,t,e,n="sine",s=0,r=.012,o=i,a=0){let c=Re.currentTime+s,l=Re.createGain(),f=n==="air"?Re.createBufferSource():Re.createOscillator(),d=f;if(n==="air"){f.buffer=nu;let u=Re.createBiquadFilter();u.type="bandpass",u.Q.value=.7,d=f.connect(u)}else f.type=n;d.frequency.setValueAtTime(i,c),d.frequency.exponentialRampToValueAtTime(o,c+t),l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(e,c+r),l.gain.exponentialRampToValueAtTime(1e-4,c+t);let h=Re.createStereoPanner();h.pan.value=a,d.connect(l).connect(h),h.connect(pl),h.connect(Ls),f.start(c),f.stop(c+t+.02)}function Ds(i,t,e=0){for(let[n,s]of[[1,1],[2,.49],[2.99,.2],[4.15,.081],[6.82,.034]])Ne(i*n,2.37/Math.sqrt(n),t*s,"sine",e,.006)}function xn(i){if(!(!Re||Cr))switch(i){case"strike":case"heavy":case"dash":Ne(540,.42,.34,"air",0,.11,3400),Ne(280,.36,.16,"triangle",.02,.062,46),i==="heavy"&&Ds(659,.08,.14);break;case"hurt":case"hit":case"enemy":case"fall":case"fight":if(Ne(131,.41,.47,"sine",0,.009,28),Ne(1854,.28,.46,"air",0,.009,140),i==="fight"||i==="enemy")for(let t of[74,76,112])Ne(t,1.31,.091,"sawtooth",.02,.13,32);break;case"block":case"armor":case"unlock":Ds(865,.23),Ds(1256,.11,.06),Ne(2596,.25,.32,"air");break;case"charge":case"roar":for(let t of[49,51,69,97])Ne(t,1.15,.094,"sawtooth",0,.144,27);Ne(317,1.27,.64,"air",0,.24,107);break;case"step":Ds(392,.065),Ne(530,.41,.14,"air",0,.032,146);break;case"toll":for(let t of[0,1.74,3.72])Ds(98,.162,t);break;case"thunder":Ne(138,1.91,.57,"air",0,.07,42),Ne(84,2,.25,"sine",.15,.19,27);break;case"end":case"free":case"won":case"seal":case"heal":case"chapter":[293.66,440,587,740,880].forEach((t,e)=>Ds(t,.096,e*.133));break;case"death":Ne(174,3,.23,"triangle",0,.03,54);break;default:Ne(480,.083,.084,"air"),Ne(392,.23,.053,"sine",.02)}}function iu(i,t,e){if(!Re||Cr)return;let n=Re.currentTime,s=!!i?.battle,r=s||[5,8].includes(i?.c);e&&n>eu&&(Ne(140+Math.random()*75,.18,.19,"air",0,.013,62,Math.sin(eu*11)*.32),Ne(1100,.127,.063,"air",.01),eu=n+.28);let o=t==="\u98CE\u66B4",a=t==="\u96E8\u5E55"||o;if(ml.gain.setTargetAtTime(a?.13:.064,n,.6),Go.frequency.setTargetAtTime(a?2300:390+122*z_(n),n,.51),Nd>n)return;let c=r?[0,1,3,5,7,8,10,12,15,17]:[0,2,4,7,9,12,14,16,19,21],l=[0,-5,-3,-7,0,-3,-5,-7][Math.floor(dl/8)%8],f=146.832*2**(l/12),d=dl%16,h=s?.212:.451;if(dl%8===0)for(let u of[0,7,12,19])Ne(f*2**(u/12),h*12,u===0?.114:.055,"triangle",0,h*2);if(!s&&![3,6,7,9,12,14].includes(d)){let u=f*2**(c[[2,3,4,0,5,4,0,0,3,0,2,4,0,1,0,0][d]]/12);Ds(u,.059),Ne(u*2.001,1.95,.032,"sine",0,.32)}else s&&([0,3,4,7,8,12,14].includes(d)&&(Ne(129,.33,.36,"sine",0,.007,36),Ne(630,.19,.12,"air")),Ne(f*2**(c[[0,4,3,4,1,4,3,4][d%8]]/12),.38,.081,"triangle"));Nd=n+h,dl++}var{sin:z_}=Math;var kt=i=>document.getElementById(i),is=(i,t)=>{kt(i).dataset.text!==String(t)&&(kt(i).textContent=t,kt(i).dataset.text=t)},Us=(i,t)=>{kt(i).dataset.html!==t&&(kt(i).innerHTML=t,kt(i).dataset.html=t)},ye=(i,t,e="outline",n="")=>'<button class="'+e+'" data-a="'+i+'">'+(n?ui(n):"")+t+"</button>",Qn=(i,t,e,n="",s="")=>'<button data-a="'+i+'" title="'+e+'" aria-label="'+e+'">'+ui(t)+(s!==""?"<strong>"+s+"</strong>":"")+(n?"<kbd>"+n+"</kbd>":"")+"<span hidden>"+e+"</span></button>",Wd="I II III IV V VI VII VIII IX X XI XII".split(" "),vl=i=>Wd[i.c]+" \xB7 "+qe[i.c].name,U,Fs,ze="",Wo=0,Xo=0,Pr=0,su=!1,In=!1,_l="",Xd,Bd="",qd="dreamgame.narrow-way.v1.",Yd=[[1,2],[2,0,1],[3,1,0,2]],Rr=[],Ir=[],yl=new Set,fi={f:0,r:0},ns=i=>{try{return bd(localStorage.getItem(qd+i))}catch{return null}};function Ui(i){if(!U.dead){i===0&&(Xd=structuredClone(U));try{return localStorage.setItem(qd+i,JSON.stringify(U)),i&&_n("\u5B58\u6863\u5DF2\u4FDD\u5B58"),!0}catch{return _n("\u65E0\u6CD5\u5199\u5165\u672C\u5730\u5B58\u6863"),!1}}}function _n(i){Wo=2.4,is("notice",i)}function qo(){let i=Qn("music",su?"mute":"sound",su?"\u5F00\u542F\u58F0\u97F3":"\u9759\u97F3");Us("nav",(U?Qn("view","eye","\u5207\u6362\u89C6\u89D2")+Qn("bag","bag","\u884C\u56CA")+Qn("mode","turn",U.turn?"\u56DE\u5408\u5236":"\u5B9E\u65F6\u5236"):"")+i+Qn("pause","menu","\u83DC\u5355"))}function Zd(){U=null,In=!1,ze="",kt("screen").hidden=kt("hud").hidden=!0,kt("home").hidden=!1,kt("chapter").className="",kt("blood").style.opacity=0;let i=ns(0);Us("playMenu",ye(i&&!i.finished?"continue":"new",i&&!i.finished?"\u7EE7\u7EED\u65C5\u7A0B":"\u5F00\u59CB\u65C5\u7A0B","primary","sword")),qo()}function ru(){yl.clear(),fi.f=fi.r=0,kt("stick").firstChild.style.transform="",In=!1,hn=null}function Gn(){ze="",kt("hud").hidden=!U,kt("screen").hidden=!0,ru(),_l=""}function rn(i,t,e,n=!1){kt("chapter").className="",ru(),ze=i,kt("screen").className=i,kt("screen").hidden=!1,kt("panel").innerHTML=(n?"":ye("close","","close","close"))+"<h2>"+t+"</h2>"+e,kt("panel").scrollTop=0}function k_(i){let t=ns(i);if(!t){_n("\u6CA1\u6709\u5B58\u6863");return}U&&!U.finished?rn("confirm","\u8BFB\u53D6\u5B58\u6863","<p>\u5F53\u524D\u672A\u4FDD\u5B58\u7684\u8FDB\u5EA6\u5C06\u4E22\u5931\u3002</p>"+ye("load"+i,"\u8BFB\u53D6\u5B58\u6863","primary wide")):gl(t)}function gl(i){try{Fs??=Ld(kt("land")),Fs.stage(i)}catch(t){console.error(t),rn("error","\u65E0\u6CD5\u5F00\u542F\u4E09\u7EF4\u573A\u666F","<p>\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\uFF0C\u5E76\u542F\u7528\u786C\u4EF6\u52A0\u901F\u3002</p>");return}U=i,Gn(),kt("home").hidden=!0,kt("hud").hidden=!1,Xo=Pr=Wo=0,qo(),Ui(0),Jd(),!U.elapsed&&U.c===0&&(xn("toll"),Wo=6.7,is("notice","\u6211\u80CC\u7740\u91CD\u62C5\uFF0C\u624B\u91CC\u62FF\u7740\u4E00\u672C\u4E66\u3002\u6211\u5F53\u600E\u6837\u884C\u624D\u53EF\u4EE5\u5F97\u6551\uFF1F")),U.finished&&$d()}function Jd(){is("chapter",vl(U)),kt("chapter").className="",kt("chapter").offsetWidth,kt("chapter").className="show"}function $d(){Ui(0),rn("finish","\u5929\u57CE\u4E4B\u95E8",'<p>\u95E8\u5185\u7684\u8857\u9053\u94FA\u7740\u9EC4\u91D1\uFF0C\u4F17\u4EBA\u624B\u6301\u7434\u548C\u51A0\u5195\u3002\u6211\u770B\u89C1\u90A3\u9053\u5149\uFF0C\u6068\u4E0D\u5F97\u81EA\u5DF1\u4E5F\u5728\u90A3\u91CC\u3002</p><p>\u57FA\u7763\u5F92\u4E0E\u76FC\u671B\u5DF2\u62B5\u5929\u57CE\u3002\u68A6\u9192\u65F6\uFF0C\u7A84\u8DEF\u4ECD\u5728\u773C\u524D\u3002</p><div class="tags"><span>\u7AE0\u8282 12 / 12</span><span>\u6218\u80DC\u4EC7\u654C '+U.wins+"</span><span>\u661F\u5370 "+U.seals.length+" / 12</span><span>"+Math.floor(U.elapsed/60)+" min</span></div>"+ye("home","\u8FD4\u56DE\u6807\u9898","primary wide"),!0)}function Ml(){rn("menu",U?"\u65C5\u9014\u6682\u505C":"\u5929\u8DEF\u5386\u7A0B",(U?"<small>"+vl(U)+" \xB7 "+be(U).name+"</small>":"")+'<div class="grid">'+(U?ye("close","\u7EE7\u7EED\u65C5\u7A0B","primary","arrow")+ye("bag","\u884C\u56CA","outline","bag")+ye("journal","\u65C5\u9014\u624B\u8BB0","outline","book"):"")+ye("new","\u65B0\u7684\u65C5\u7A0B","outline","compass")+ye("slots","\u672C\u5730\u5B58\u6863","outline","save")+ye("help","\u64CD\u4F5C\u6307\u5357","outline","book")+(U?ye("mode",U.turn?"\u56DE\u5408\u5236":"\u5B9E\u65F6\u5236","outline","turn")+ye("home","\u8FD4\u56DE\u6807\u9898"):"")+"</div>")}function zd(){let i="";for(let t=0;t<4;t++){let e=ns(t);i+='<div class="slot">'+ui("save")+"<div><b>"+(t?"\u624B\u52A8\u5B58\u6863 "+t:"\u81EA\u52A8\u5B58\u6863")+"</b><small>"+(e?vl(e)+" \xB7 "+(e.finished?"\u62B5\u8FBE\u5929\u57CE":be(e).name):"\u7A7A\u4F4D")+"</small></div>"+(U&&t?ye("write"+t,"\u4FDD\u5B58"):"")+(e?ye("select"+t,"\u8BFB\u53D6"):"")+"</div>"}rn("slots","\u672C\u5730\u5B58\u6863",i+"<small>\u8FDB\u5EA6\u4EC5\u4FDD\u5B58\u5728\u672C\u673A\u6D4F\u89C8\u5668\u3002\u5B8C\u6210\u76EE\u6807\u540E\u81EA\u52A8\u8BB0\u5F55\u3002</small>")}function kd(){rn("virtues","\u65C5\u9014\u6210\u957F","<small>\u53EF\u7528\u70B9\u6570 "+Ps(U)+"</small>"+["\u575A\u5FCD","\u8B66\u9192","\u52C7\u6BC5"].map((i,t)=>'<div class="row">'+ui(["cross","shield","sword"][t])+"<div><b>"+i+"\u3000"+U.gifts[t]+"</b><small>"+["\u751F\u547D\u4E0A\u9650 +8","\u5EF6\u957F\u683C\u6321\uFF0C\u6062\u590D\u4F53\u529B","\u653B\u51FB +2"][t]+"</small></div>"+(Ps(U)>0?ye("boost"+t,"\u63D0\u5347"):"")+"</div>").join("")+ye("bag","\u884C\u56CA","outline wide","back"))}function V_(){let i=[0,...U.bag.includes(4)?[1]:[],...U.c>=5?[2]:[]];rn("bag","\u884C\u56CA",'<div class="tags">'+U.bag.map(t=>"<span>"+xd[t]+"</span>").join("")+"</div><h3>\u6B66\u5668</h3>"+i.map(t=>'<div class="row">'+ui(["staff","sword","book"][t])+"<div><b>"+ul[t]+"</b><small>"+["\u957F\u8DDD\u6253\u51FB\uFF0C\u5EF6\u7F13\u654C\u4EBA","\u8FD1\u6218\u9AD8\u4F24\uFF0C\u683C\u6321\u540E\u53CD\u51FB","\u8FDC\u8DDD\u5723\u5149\uFF0C\u9A71\u6563\u5E7D\u5F71"][t]+"</small></div>"+ye("weapon"+t,U.weapon===t?"\u5DF2\u88C5\u5907":"\u88C5\u5907",U.weapon===t?"outline sel":"outline")+"</div>").join("")+"<h3>\u8865\u7ED9</h3>"+["bread","leaves"].map((t,e)=>'<div class="row">'+ui(e?"leaf":"bread")+"<div>"+["\u9762\u5305","\u751F\u547D\u6811\u53F6"][e]+" \xD7 "+U[t]+"<small>\u751F\u547D +"+[38,75][e]+"</small></div>"+(U[t]&&U.hp<ts(U)?ye(t,"\u4F7F\u7528"):"")+"</div>").join("")+"<small>\u661F\u5370 "+U.seals.length+" / 12 \xB7 \u6BCF\u4E24\u679A\u63D0\u5347\u751F\u547D\u4E0E\u653B\u51FB\u3002</small>"+ye("virtues","\u65C5\u9014\u6210\u957F \xB7 "+Ps(U),"outline wide","heavy"))}function H_(){let i=qe.map((t,e)=>'<div class="row"><div><b>'+Wd[e]+" \xB7 "+t.name+"</b><small>"+t.steps.map((n,s)=>e<U.c||e===U.c&&s<U.i?"\u2713 "+n.name:e===U.c&&s===U.i?"\u25C6 "+n.name:n.name).join(" \xB7 ")+"</small></div>"+(U.seals.includes(e)?ui("heavy"):"")+"</div>").join("");rn("journal","\u65C5\u9014\u624B\u8BB0","<p>"+be(U).name+" \xB7 "+(U.battle?"\u6218\u6597\u4E2D":"\u6CBF\u91D1\u8272\u8DEF\u6807\u524D\u884C")+"</p>"+(!U.battle&&!U.seals.includes(U.c)?ye("find","\u5BFB\u627E\u672C\u7AE0\u661F\u5370","primary wide","heavy"):"")+i)}function G_(){rn("help","\u64CD\u4F5C\u6307\u5357","<p>\u4F60\u662F\u57FA\u7763\u5F92\u3002\u4ECE\u6BC1\u706D\u57CE\u8D70\u5230\u5929\u57CE\uFF0C\u5FAA\u91D1\u8272\u8DEF\u6807\u63A5\u8FD1\u76EE\u6807\uFF0C\u6309 E \u4E92\u52A8\u3002\u6CBF\u9014\u7D2B\u91D1\u661F\u5370\u4F1A\u5F3A\u5316\u4F60\u3002</p><p>WASD \u79FB\u52A8\uFF0C\u62D6\u52A8\u89C6\u91CE\u6216\u7528\u65B9\u5411\u952E\u8F6C\u8EAB\u3002Shift \u5954\u8DD1\uFF0CF \u81EA\u52A8\u5F15\u8DEF\uFF0CV \u5207\u6362\u89C6\u89D2\u3002\u89E6\u5C4F\u4F7F\u7528\u5DE6\u6447\u6746\uFF0C\u53F3\u4FA7\u5212\u52A8\u89C6\u91CE\u3002</p><p>\u9F20\u6807\u8F7B\u70B9\u6216 J \u666E\u653B\uFF0CK \u91CD\u51FB\uFF0CQ \u4E3E\u76FE\uFF0C\u7A7A\u683C\u95EA\u907F\uFF0CH \u6CBB\u7597\u3002\u6321\u4E0B\u653B\u51FB\u540E\u8D81\u9699\u53CD\u51FB\uFF0C\u9707\u5730\u5FC5\u987B\u95EA\u907F\u3002</p><p>T \u5207\u6362\u6218\u6597\u6A21\u5F0F\u3002\u56DE\u5408\u5236\u4E0B\u654C\u4EBA\u7B49\u4F60\u51FA\u62DB\uFF0C\u683C\u6321\u53EF\u6062\u590D\u4F53\u529B\u3002I \u884C\u56CA\uFF0CM \u624B\u8BB0\uFF0CEsc \u83DC\u5355\u3002</p>"+ye("close","\u660E\u767D\u4E86","primary wide"))}function W_(){U.turn=!U.turn,U.battle&&(delete U.battle.aim,Vn(U,U.battle),U.battle.timer=Math.max(U.battle.timer,1.4),U.dash=U.guard=0),_n(U.turn?"\u56DE\u5408\u5236":"\u5B9E\u65F6\u5236"),qo(),_l="",ze==="menu"&&Ml()}function Vd(i=!1){i||(Ir=[]);let t=["heavy","cross","leaf","book"],e=Yd[U.i-2];if(Ir.length===e.length){Gn(),jh(U,Dr);return}rn("lock",be(U).name,'<p>\u4F9D\u6B21\u70B9\u4EAE\u9501\u4E0A\u7684\u5370\u8BB0</p><div class="sequence">'+e.map((n,s)=>'<b class="'+(s<Ir.length?"gold":"")+'">'+ui(t[n])+"</b>").join("")+'</div><div class="keypad">'+t.map((n,s)=>ye("glyph"+s,"","outline",n)).join("")+"</div>")}function Kd(){if(!(In||U.battle))return qe[U.c].steps.slice(0,U.i).map(i=>i.x===0?{...i,x:-1.66}:i).find(i=>["friend","sage","rich","keeper","angel"].includes(i.kind)&&!(U.c===0&&i.name==="\u6613\u8FC1")&&Be(U,i)<3.21&&Math.abs(fl(hi(U,i)-U.yaw))<.71)}function xl(){let i=dn(U);Vn(U,i||be(U)),i&&(U.pitch=-.21)}function X_(){if(U.battle){Qh(U,"recover",Dr);return}if(Sd(U,Dr)){Ui(0);return}let i=be(U);if(dn(U)||Be(U,i)>3.21){let t=Kd();if(t){Vn(U,t),rn("recall",t.name,"<p>"+t.text+"</p><footer>"+ye("recall","\u7EE7\u7EED","primary")+"</footer>"),kt("screen").className="talk";return}if(xl(),dn(U))return _n(Ln(U).hint);_n("\u6CBF\u91D1\u8272\u8DEF\u6807\u524D\u884C");return}Vn(U),U.pitch=i.kind==="giant"?.32:i.kind==="cross"?.39:0,rn("talk",i.name,"<p>"+i.text+"</p><footer>"+(i.wrong&&!U.detour?ye("wrong",i.wrong):"")+ye("accept",{duel:"\u8FCE\u6218",end:"\u5448\u4E0A\u4E66\u5377",truth:"\u53EA\u4E70\u771F\u7406",awake:"\u5F7C\u6B64\u4EA4\u8C08",refuse:"\u8FDC\u79BB\u77FF\u5751",gate:"\u56DE\u5230\u7A84\u8DEF",oil:"\u5BDF\u770B\u5899\u540E",heal:"\u7EE7\u7EED\u524D\u884C",key:"\u53D6\u51FA\u94A5\u5319",unlock:"\u4F7F\u7528\u5E94\u8BB8\u4E4B\u94A5"}[i.effect]||"\u7EE7\u7EED","primary")+"</footer>",i.effect==="duel")}function Dr(i,t){switch(Fs.trigger(i,t),["strike","dash","heavy","armor","enemy","hurt","hit","won","death","seal","end","chapter","heal","fight","free","block","unlock","fall"].includes(i)&&xn(i),i){case"rumble":xn("thunder"),Pr=.47;break;case"charge":xn("charge");break;case"step":xn("step");break;case"martyr":xn("free");break;case"checkpoint":Ui(0);break;case"chapter":Fs.stage(U),Jd();break;case"end":$d();break;case"death":rn("dead","\u8DCC\u5012\u4E4B\u540E","<p>\u6211\u867D\u8DCC\u5012\uFF0C\u5374\u8981\u8D77\u6765\u3002</p>"+ye("retry","\u4ECE\u68C0\u67E5\u70B9\u518D\u8D77","primary wide")+ye("home","\u8FD4\u56DE\u6807\u9898","outline wide"),!0);break;case"fight":U.c===4&&xn("roar"),Ui(0),_n(U.c===5?"\u4F7F\u7528\u4E07\u822C\u7977\u544A":"\u683C\u6321\u540E\u53CD\u51FB\uFF0C\u9707\u5730\u65F6\u95EA\u907F");break;case"danger":_n(t);break;case"hurt":Pr=.46;break;case"hit":Xo=.61,is("speech","\u2212 "+t);break;default:{let e={rescue:"\u76FC\u671B\u6276\u4F4F\u4E86\u4F60",miss:"\u9760\u8FD1\u5E76\u9762\u5BF9\u654C\u4EBA",prayer:"\u4F7F\u7528\u4E07\u822C\u7977\u544A",block:"\u683C\u6321\u6210\u529F\uFF0C\u8D81\u9699\u53CD\u51FB",evade:"\u95EA\u907F\u6210\u529F",won:"\u4EC7\u654C\u9000\u53BB",seal:"\u83B7\u5F97\u661F\u5370\u4E0E\u9762\u5305",heal:"\u6062\u590D\u751F\u547D",tired:"\u4F53\u529B\u4E0D\u8DB3",fall:"\u6211\u867D\u8DCC\u5012\uFF0C\u5374\u8981\u8D77\u6765\u3002",free:"\u91CD\u62C5\u5378\u4E0B"};e[i]&&_n(i==="seal"&&Ps(U)>0?"\u6253\u5F00\u884C\u56CA\u5206\u914D\u6210\u957F\u70B9":e[i])}}}function Ns(i){if(i){if(Fd(),i==="music"){su=Od(),qo();return}if(["strike","heavy","dash","guard"].includes(i)||xn("ui"),i==="close")return Gn();if(i==="pause")return Ml();if(i==="help")return G_();if(i==="slots")return zd();if(i==="new"){ns(0)&&!ns(0).finished?rn("confirm","\u65B0\u7684\u65C5\u7A0B","<p>\u65B0\u7684\u65C5\u7A0B\u4F1A\u66FF\u6362\u81EA\u52A8\u5B58\u6863\uFF0C\u624B\u52A8\u5B58\u6863\u5C06\u4FDD\u7559\u3002</p>"+ye("begin","\u5F00\u59CB\u65C5\u7A0B","primary wide")):Ns("begin");return}if(i==="begin"||i==="continue"){let t=i==="begin"?Md():ns(0);if(!t)return zd();gl(t);return}if(i.startsWith("select"))return k_(+i.at(-1));if(i.startsWith("load"))return gl(ns(+i.at(-1)));if(U){if(i==="retry")return gl(structuredClone(Xd));if(i==="home")return U.dead||Ui(0),Zd();if(i.startsWith("write")){let t=+i.at(-1);ns(t)?rn("confirm","\u8986\u76D6\u5B58\u6863",ye("save"+t,"\u786E\u8BA4\u8986\u76D6","primary wide")):Ns("save"+t);return}if(i.startsWith("save")){Ui(+i.at(-1))?Gn():rn("error","\u65E0\u6CD5\u5199\u5165\u672C\u5730\u5B58\u6863","<p>\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u5B58\u50A8\u6743\u9650\u3002</p>");return}if(i==="virtues")return kd();if(i.startsWith("boost"))return vd(U,+i.at(-1))&&(xn("seal"),Ui(0)),kd();if(i==="bag")return V_();if(i==="journal")return H_();if(i==="mode")return W_();if(i==="view"){U.third=!U.third;return}if(i==="recall"){Gn(),xl();return}if(i==="use")return X_();if(i.startsWith("glyph")){let t=Yd[U.i-2];return+i.at(-1)===t[Ir.length]?(Ir.push(+i.at(-1)),xn("unlock")):(Ir=[],xn("hurt")),Vd(!0)}if(i==="accept"&&be(U).kind==="lock")return Vd();if(i==="accept"||i==="wrong"){Gn(),jh(U,Dr,i==="wrong"),dn(U)&&(xl(),_n("\u624B\u52A8\u8D70\u5165\u5149\u5708\uFF0C\u5F15\u8DEF\u53EF\u8C03\u6574\u671D\u5411")),i==="wrong"&&!U.dead&&_n(U.detour?Ln(U).hint:"\u504F\u79BB\u6B63\u8DEF\uFF0C\u91CD\u8BD5");return}if(i==="guide"||i==="find"){if(U.battle){Vn(U,U.battle);return}if(i==="guide"&&dn(U)){Gn(),xl(),_n(Ln(U).hint);return}let t=In;if(Gn(),In=t===i?!1:i,In){let e=i==="guide"?be(U):Li(U.c);Rr=Ud(U,e,Fs.canWalk),Vn(U,Rr[0])}return}if(i.startsWith("weapon")){U.weapon=+i.at(-1),Gn();return}if(i==="switch"){U.weapon=(U.weapon+1)%(U.c>=5?3:U.bag.includes(4)?2:1),_n(ul[U.weapon]);return}if(i==="heal"&&(i=U.bread?"bread":"leaves"),i==="bread"||i==="leaves"){if(!U[i]||U.hp>=ts(U)){_n(U[i]?"\u751F\u547D\u5DF2\u6EE1":"\u8865\u7ED9\u7528\u5C3D");return}Gn()}U.battle&&i!=="dash"&&i!=="guard"&&Vn(U,U.battle),Qh(U,i,Dr)}}}document.addEventListener("click",i=>{let t=i.target.closest("button");t?Ns(t.dataset.a):i.target===kt("screen")&&kt("panel").querySelector(".close")&&Gn()});var Hd={KeyE:"use",KeyI:"bag",KeyM:"journal",KeyV:"view",KeyT:"mode",KeyH:"heal",KeyJ:"strike",KeyK:"heavy",KeyQ:"guard",Space:"dash",KeyF:"guide",KeyR:"switch"};addEventListener("keydown",i=>{if(i.ctrlKey||i.altKey||i.metaKey||i.composedPath()[0]?.tagName==="SELECT")return;let t=i.code;if((t==="Space"||t.startsWith("Arrow"))&&i.preventDefault(),!i.repeat){if(t==="Escape"){ze?kt("panel").querySelector(".close")&&Gn():Ml();return}if(ze){if(ze==="recall"&&["KeyE","Enter","Space"].includes(t))return Ns("recall");ze==="talk"&&["KeyE","Enter","Space"].includes(t)&&(i.preventDefault(),Ns("accept"));return}if(U){if(Hd[t]){i.preventDefault(),Ns(Hd[t]);return}(t.startsWith("Arrow")||["KeyW","KeyS","KeyA","KeyD"].includes(t))&&(In=!1),yl.add(t)}}});addEventListener("keyup",i=>yl.delete(i.code));addEventListener("blur",()=>{ru(),U&&!ze&&Ml()});addEventListener("pagehide",()=>{U&&!U.dead&&Ui(0)});var hn=null;kt("land").oncontextmenu=i=>i.preventDefault();kt("land").onpointerdown=i=>{!U||ze||(kt("land").setPointerCapture(i.pointerId),hn={x:i.clientX,y:i.clientY,dist:0,id:i.pointerId})};kt("land").onpointermove=i=>{if(!hn||hn.id!==i.pointerId||ze)return;let t=i.clientX-hn.x,e=i.clientY-hn.y;hn.dist+=Math.hypot(t,e),hn.x=i.clientX,hn.y=i.clientY,(!U.turn||!U.battle)&&(U.yaw+=t*.005,U.pitch=ve(U.pitch-e*.004,-1.08,1.1)),hn.dist>5&&(In=!1)};kt("land").onpointerup=i=>{!hn||hn.id!==i.pointerId||(hn.dist<7&&!ze&&Ns(i.button===2?"guard":!U.battle&&Be(U,be(U))<3.21?"use":"strike"),hn=null)};kt("land").onpointercancel=()=>hn=null;var ss=kt("stick");function jd(i){let t=ss.getBoundingClientRect(),e=i.clientX-t.x-t.width/2,n=i.clientY-t.y-t.height/2,s=Math.max(t.width*.34,Math.hypot(e,n));fi.f=-n/s,fi.r=e/s,ss.firstChild.style.transform="translate("+fi.r*31+"px,"+-fi.f*31+"px)"}ss.onpointerdown=i=>{In=!1,ss.setPointerCapture(i.pointerId),jd(i)};ss.onpointermove=i=>{ss.hasPointerCapture(i.pointerId)&&jd(i)};ss.onlostpointercapture=()=>{fi.f=fi.r=0,ss.firstChild.style.transform=""};function q_(i){let t=n=>+yl.has(n);U.yaw+=i*2.4*(t("ArrowRight")-t("ArrowLeft")),U.pitch=ve(U.pitch+i*1.36*(t("ArrowUp")-t("ArrowDown")),-1.07,1.07);let e={f:fi.f+t("KeyW")-t("KeyS"),r:fi.r+t("KeyD")-t("KeyA"),run:t("ShiftLeft")||t("ShiftRight")};if(In&&!U.battle){let n=In==="find"?Li(U.c):be(U);if(Be(U,n)<2.47)In=!1,Vn(U,n);else{Rr.length>1&&Be(U,Rr[0])<.6&&Rr.shift();let s=Rr[0]||n;U.yaw=hi(U,s),U.pitch*=.83,e.f=1}}return U.battle&&U.turn&&Vn(U,U.battle),e}function Y_(){let i=U.battle,t=be(U),e=!dn(U)&&Be(U,t)<3.21,n=!U.seals.includes(U.c)&&Be(U,Li(U.c))<3,s=[U.c,U.i,U.footing,U.detour,U.weapon,U.bread,U.leaves,!!i,U.turn,U.third,i?.disarmed].join(":");_l!==s&&(qo(),_l=s,kt("hud").className=i&&U.turn?"turn":"",kt("quest").hidden=!!i,kt("guide").hidden=!!i,kt("compass").hidden=kt("distance").hidden=!!i,kt("weather").hidden=!!i,Us("quest","<b>"+vl(U)+"</b><div>\u25C6 "+t.name+"\u3000"+(U.i+1)+" / "+qe[U.c].steps.length+"</div>"+(dn(U)?"<small>"+Ln(U).hint+" \xB7 "+(U.footing||0)+" / "+Ln(U).points.length+"</small>":U.c===0&&U.i===0?"<small>\u9760\u8FD1\u4F20\u9053\u8005\uFF0C\u8BE2\u95EE\u5F97\u6551\u7684\u8DEF</small>":"")),Us("quick",Qn("heal","bread","\u6CBB\u7597","H",U.bread+U.leaves)+Qn("switch",["staff","sword","book"][U.weapon],ul[U.weapon],"R")),Us("actions",Qn("dash","dash","\u95EA\u907F","\u2423")+(U.bag.includes(4)?Qn("guard","shield","\u683C\u6321","Q"):"")+Qn("heavy","heavy","\u91CD\u51FB","K")+Qn("strike",["staff","sword","book"][U.weapon],"\u666E\u653B","J")),kt("boss").hidden=!i,i&&Us("boss","<b>"+t.name+'</b><div class="bar"><s id="enemyHp"></s></div><span id="attack"></span>')),kt("notice").style.top=i?"67%":"",i&&(kt("enemyHp").style.width=100*i.hp/mn[t.kind].hp+"%",is("attack",(U.turn?"\u56DE\u5408\u5236":"\u5B9E\u65F6\u5236")+" \xB7 "+yd[i.intent]+(U.turn?"":" "+i.timer.toFixed(1)+"s")+" \xB7 "+(i.intent===2?"\u95EA\u907F":"\u683C\u6321")));let r=In==="find"?Li(U.c):dn(U)||t,o=fl(hi(U,r)-U.yaw);kt("needle").style.left=ve(50+o*49,1,99)+"%",is("distance",(Math.abs(o)>1?o>0?"\u2192 ":"\u2190 ":"")+Math.round(Be(U,r))+" m"),is("weather",Ar(U)+" \xB7 "+(U.turn?"\u56DE\u5408\u5236":"\u5B9E\u65F6\u5236")),is("hpnum",U.hp+" / "+ts(U)),kt("hp").style.width=U.hp/ts(U)*100+"%",kt("sp").style.width=U.sp+"%";let a=i?i.disarmed?"\u62FE\u56DE\u5723\u5251":"":n?"\u6536\u96C6\u661F\u5370":e?t.name:Kd()?.name||"";Us("prompt",a?"<kbd>E</kbd>"+a:""),kt("notice").style.opacity=Wo>0?1:0,kt("blood").style.opacity=Math.min(1,Pr*2),kt("speech").style.opacity=Xo>0?1:0,kt("actions").querySelector("[data-a=guard]")?.classList.toggle("lit",U.guard>0)}var Gd=performance.now();function Qd(i){let t=ve((i-Gd)/1e3,0,.092);if(Gd=i,requestAnimationFrame(Qd),!U){iu(null,"",!1);return}if(ze&&ze!=="talk"&&ze!=="recall"&&ze!=="finish")return;let e=ze?{f:0,r:0}:q_(t),n=!!(e.f||e.r)&&!(U.turn&&U.battle);ze||(Ed(U,t,e,Dr,Fs.canWalk),Wo-=t,Xo=Math.max(0,Xo-t),Pr=Math.max(0,Pr-t));let s=Ar(U);!ze&&s==="\u98CE\u66B4"&&U.weatherTime%9.7<t&&xn("thunder"),s!==Bd&&(s==="\u98CE\u66B4"&&xn("thunder"),Bd=s),iu(U,s,n),kt("hud").hidden=!!ze,Fs.draw(U,t,n,ze==="talk"),Y_()}document.querySelectorAll("[data-icon]").forEach(i=>i.outerHTML=ui(i.dataset.icon));for(let i=0;i<56;i++){let t=document.createElement("b"),e=1+Math.random()*3;t.style.cssText="left:"+Math.random()*98+"%;top:"+Math.random()*104+"%;width:"+e+"px;height:"+e+"px;animation-delay:-"+Math.random()*10+"s",kt("embers").append(t)}Zd();requestAnimationFrame(Qd);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
