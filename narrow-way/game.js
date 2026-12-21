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
(()=>{var du=(()=>{for(var n=new Uint8Array(128),t=0;t<64;t++)n[t<26?t+65:t<52?t+71:t<62?t-4:t*4-205]=t;return e=>{for(var i=e.length,r=new Uint8Array((i-(e[i-1]=="=")-(e[i-2]=="="))*3/4|0),s=0,a=0;s<i;){var o=n[e.charCodeAt(s++)],c=n[e.charCodeAt(s++)],l=n[e.charCodeAt(s++)],u=n[e.charCodeAt(s++)];r[a++]=o<<2|c>>4,r[a++]=c<<4|l>>2,r[a++]=l<<6|u}return r}})();var ia={.3:{hint:"\u8E29\u7A33\u6CBC\u4E2D\u7684\u77F3\u9636\uFF0C\u4F38\u624B\u6C42\u52A9",points:[[-1,50],[1.77,54],[-.87,58],[1,61.75]]},1.3:{hint:"\u7ED5\u8FC7\u706B\u5899\uFF0C\u627E\u51FA\u706B\u7130\u4E0D\u706D\u7684\u539F\u56E0",points:[[4,71.6],[-.65,73],[-.65,77.38],[4,77.2]]},3.4:{hint:"\u4E24\u5934\u72EE\u5B50\u90FD\u62F4\u7740\u94FE\u5B50\uFF0C\u8D70\u8DEF\u4E2D\u592E",points:[[0,81.4],[0,85.4],[0,89.7]]},11.2:{hint:"\u9006\u6D41\u6E21\u6CB3\uFF0C\u63E1\u4F4F\u76FC\u671B\u7684\u624B",points:[[1.5,39],[-1.8,43],[.66,47.52]]},11.3:{hint:"\u4E0E\u76FC\u671B\u540C\u884C\uFF0C\u8E0F\u4E0A\u5BF9\u5CB8",points:[[-1.7,55],[1.5,59],[0,63]]}};function Gn(n){return(n.detour?mu:ia)[n.c+"."+n.i]}function An(n){let t=Gn(n),e=t?.points[n.footing||0];if(e)return{x:e[0],d:e[1]}}function Al(n){let t=Gn(n)?.points[(n.footing||0)-1];return t&&Math.hypot(t[0]-n.x,t[1]-n.d)<1.51}function pu(n,t,e,i){let r=An(n);if(r){if(n.c===11&&n.d>37&&!Al(n)){let s=n.x+t*(1.02+Math.sin(n.elapsed*2)*.57);s<22&&i(s,n.d)&&(n.x=s)}Math.hypot(r.x-n.x,r.d-n.d)>1.35||(n.footing=(n.footing||0)+1,n.sp=100,(n.c===0||n.c===11)&&(n.hp=Math.min(n.hp+6,Math.max(100,n.hp))),n.detour&&n.footing===2&&e("rumble"),e("step"),e("checkpoint"))}}var mu={.4:{hint:"\u897F\u5948\u5C71\u538B\u9876\uFF0C\u5FAA\u5FAE\u5149\u6298\u8FD4",points:[[-8,88],[-9,91],[-5,89]]},2.3:{hint:"\u5BBD\u8DEF\u901A\u5411\u60AC\u5D16\uFF0C\u6298\u8FD4\u6E05\u6CC9",points:[[3,88],[6,92],[1,90]]},"7.0":{hint:"\u94F6\u77FF\u8FB9\u7F18\u6B63\u5728\u5D29\u584C\uFF0C\u9000\u56DE\u6CB3\u5CB8",points:[[-8,22],[-5,25],[-2,21]]}};function gu(n){return!mu[n.c+"."+n.i]||n.detour?!1:(n.detour=!0,n.footing=0,!0)}function Zs(n){if(n.c!==1||n.i!==0)return;let t=Math.floor(n.weatherTime/2.4);return{d:t%2?10.5:6.1,until:1.61-(n.weatherTime-t*2.4)}}var Wu=0,uh=1,Xu=2;var No=1,qu=2,vi=3,Ni=0,cn=1,$e=2,ki=0,Tr=1,Or=2,fh=3,dh=4,Yu=5,tr=100,Zu=101,Ju=102,$u=103,Ku=104,ju=200,Qu=201,tf=202,ef=203,Ia=204,Pa=205,nf=206,rf=207,sf=208,of=209,af=210,cf=211,lf=212,hf=213,uf=214,uc=0,fc=1,dc=2,Er=3,pc=4,mc=5,gc=6,xc=7,Fo=0,ff=1,df=2,Vi=0,pf=1,mf=2,gf=3,xf=4,_f=5,vf=6,yf=7;var ph=300,Br=301,zr=302,_c=303,vc=304,Oo=306,mi=1e3,ji=1001,Da=1002,Cn=1003,Mf=1004;var Bo=1005;var Mn=1006,yc=1007;var Jn=1008;var Bn=1009,mh=1010,gh=1011,Ps=1012,Mc=1013,sr=1014,yi=1015,or=1016,bc=1017,Sc=1018,Ds=1020,xh=35902,_h=35899,vh=1021,yh=1022,$n=1023,vs=1026,Ls=1027,Mh=1028,wc=1029,bh=1030,Tc=1031;var Ec=1033,zo=33776,ko=33777,Vo=33778,Ho=33779,Ac=35840,Cc=35841,Rc=35842,Ic=35843,Pc=36196,Dc=37492,Lc=37496,Uc=37808,Nc=37809,Fc=37810,Oc=37811,Bc=37812,zc=37813,kc=37814,Vc=37815,Hc=37816,Gc=37817,Wc=37818,Xc=37819,qc=37820,Yc=37821,Zc=36492,Jc=36494,$c=36495,Kc=36283,jc=36284,Qc=36285,tl=36286;var oo=2300,La=2301,Ca=2302,rh=2400,sh=2401,oh=2402;var bf=3200,Sf=3201;var Go=0,wf=1,Hi="",dn="srgb",Ar="srgb-linear",ao="linear",Ie="srgb";var wr=7680;var ah=519,Tf=512,Ef=513,Af=514,Sh=515,Cf=516,Rf=517,If=518,Pf=519,Ua=35044;var wh="300 es",oi=2e3,co=2001;var Fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cl=Math.PI/180,Na=180/Math.PI;function Qi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function he(n,t,e){return Math.max(t,Math.min(e,n))}function gp(n,t){return(n%t+t)%t}function Rl(n,t,e){return(1-e)*n+e*t}function pi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Le(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var xt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*r+t.x,this.y=s*r+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Oi=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,a,o){let c=i[r+0],l=i[r+1],u=i[r+2],d=i[r+3],p=s[a+0],h=s[a+1],g=s[a+2],x=s[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=p,t[e+1]=h,t[e+2]=g,t[e+3]=x;return}if(d!==x||c!==p||l!==h||u!==g){let m=1-o,f=c*p+l*h+u*g+d*x,v=f>=0?1:-1,w=1-f*f;if(w>Number.EPSILON){let T=Math.sqrt(w),E=Math.atan2(T,f*v);m=Math.sin(m*E)/T,o=Math.sin(o*E)/T}let y=o*v;if(c=c*m+p*y,l=l*m+h*y,u=u*m+g*y,d=d*m+x*y,m===1-o){let T=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=T,l*=T,u*=T,d*=T}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,r,s,a){let o=i[r],c=i[r+1],l=i[r+2],u=i[r+3],d=s[a],p=s[a+1],h=s[a+2],g=s[a+3];return t[e]=o*g+u*d+c*h-l*p,t[e+1]=c*g+u*p+l*d-o*h,t[e+2]=l*g+u*h+o*p-c*d,t[e+3]=u*g-o*d-c*p-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(r/2),d=o(s/2),p=c(i/2),h=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=p*u*d+l*h*g,this._y=l*h*d-p*u*g,this._z=l*u*g+p*h*d,this._w=l*u*d-p*h*g;break;case"YXZ":this._x=p*u*d+l*h*g,this._y=l*h*d-p*u*g,this._z=l*u*g-p*h*d,this._w=l*u*d+p*h*g;break;case"ZXY":this._x=p*u*d-l*h*g,this._y=l*h*d+p*u*g,this._z=l*u*g+p*h*d,this._w=l*u*d-p*h*g;break;case"ZYX":this._x=p*u*d-l*h*g,this._y=l*h*d+p*u*g,this._z=l*u*g-p*h*d,this._w=l*u*d+p*h*g;break;case"YZX":this._x=p*u*d+l*h*g,this._y=l*h*d+p*u*g,this._z=l*u*g-p*h*d,this._w=l*u*d-p*h*g;break;case"XZY":this._x=p*u*d-l*h*g,this._y=l*h*d-p*u*g,this._z=l*u*g+p*h*d,this._w=l*u*d+p*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],d=e[10],p=i+o+d;if(p>0){let h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(u-c)*h,this._y=(s-l)*h,this._z=(a-r)*h}else if(i>o&&i>d){let h=2*Math.sqrt(1+i-o-d);this._w=(u-c)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(s+l)/h}else if(o>d){let h=2*Math.sqrt(1+o-i-d);this._w=(s-l)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+d-i-o);this._w=(a-r)/h,this._x=(s+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-i*l,this._z=s*u+a*l+i*c-r*o,this._w=a*u-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*t._w+i*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let h=1-e;return this._w=h*a+e*this._w,this._x=h*i+e*this._x,this._y=h*r+e*this._y,this._z=h*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),d=Math.sin((1-e)*u)/l,p=Math.sin(e*u)/l;return this._w=a*d+this._w*p,this._x=i*d+this._x*p,this._y=r*d+this._y*p,this._z=s*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*r-o*i),u=2*(o*e-s*r),d=2*(s*i-a*e);return this.x=e+c*l+a*d-o*u,this.y=i+c*u+o*l-s*d,this.z=r+c*d+s*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Il.copy(this).projectOnVector(t),this.sub(Il)}reflect(t){return this.sub(Il.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Il=new R,xu=new Oi,ee=class n{constructor(t,e,i,r,s,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,c,l)}set(t,e,i,r,s,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=r,u[2]=o,u[3]=e,u[4]=s,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],d=i[7],p=i[2],h=i[5],g=i[8],x=r[0],m=r[3],f=r[6],v=r[1],w=r[4],y=r[7],T=r[2],E=r[5],A=r[8];return s[0]=a*x+o*v+c*T,s[3]=a*m+o*w+c*E,s[6]=a*f+o*y+c*A,s[1]=l*x+u*v+d*T,s[4]=l*m+u*w+d*E,s[7]=l*f+u*y+d*A,s[2]=p*x+h*v+g*T,s[5]=p*m+h*w+g*E,s[8]=p*f+h*y+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-i*s*u+i*o*c+r*s*l-r*a*c}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=u*a-o*l,p=o*c-u*s,h=l*s-a*c,g=e*d+i*p+r*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(r*l-u*i)*x,t[2]=(o*i-r*a)*x,t[3]=p*x,t[4]=(u*e-r*c)*x,t[5]=(r*s-o*e)*x,t[6]=h*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-r*l,r*c,-r*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Pl.makeScale(t,e)),this}rotate(t){return this.premultiply(Pl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Pl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Pl=new ee;function Th(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ys(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Df(){let n=ys("canvas");return n.style.display="block",n}var _u={};function Ms(n){n in _u||(_u[n]=!0,console.warn(n))}function Lf(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var vu=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yu=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xp(){let n={enabled:!0,workingColorSpace:Ar,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ie&&(r.r=Ui(r.r),r.g=Ui(r.g),r.b=Ui(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ie&&(r.r=_s(r.r),r.g=_s(r.g),r.b=_s(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Hi?ao:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ms("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ms("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ar]:{primaries:t,whitePoint:i,transfer:ao,toXYZ:vu,fromXYZ:yu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:i,transfer:Ie,toXYZ:vu,fromXYZ:yu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),n}var xe=xp();function Ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _s(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var es,Fa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{es===void 0&&(es=ys("canvas")),es.width=t.width,es.height=t.height;let r=es.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=es}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ys("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ui(s[a]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ui(e[i]/255)*255):e[i]=Ui(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_p=0,bs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Qi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Dl(r[a].image)):s.push(Dl(r[a]))}else s=Dl(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function Dl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vp=0,Ll=new R,pn=class n extends Fi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ji,r=ji,s=Mn,a=Jn,o=$n,c=Bn,l=n.DEFAULT_ANISOTROPY,u=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Qi(),this.name="",this.source=new bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ll).x}get height(){return this.source.getSize(Ll).y}get depth(){return this.source.getSize(Ll).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mi:t.x=t.x-Math.floor(t.x);break;case ji:t.x=t.x<0?0:1;break;case Da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mi:t.y=t.y-Math.floor(t.y);break;case ji:t.y=t.y<0?0:1;break;case Da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=ph;pn.DEFAULT_ANISOTROPY=1;var Re=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,c=t.elements,l=c[0],u=c[4],d=c[8],p=c[1],h=c[5],g=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(u-p)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+h+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,y=(h+1)/2,T=(f+1)/2,E=(u+p)/4,A=(d+x)/4,I=(g+m)/4;return w>y&&w>T?w<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(w),r=E/i,s=A/i):y>T?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=E/r,s=I/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=A/s,r=I/s),this.set(i,r,s,e),this}let v=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(p-u)*(p-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-x)/v,this.z=(p-u)/v,this.w=Math.acos((l+h+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oa=class extends Fi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);let r={width:t,height:e,depth:i.depth},s=new pn(r);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new bs(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends Oa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Cr=class extends pn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ba=class extends pn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var er=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ii):ii.fromBufferAttribute(s,a),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ra.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ra.copy(i.boundingBox)),ra.applyMatrix4(t.matrixWorld),this.union(ra)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Js),sa.subVectors(this.max,Js),ns.subVectors(t.a,Js),is.subVectors(t.b,Js),rs.subVectors(t.c,Js),qi.subVectors(is,ns),Yi.subVectors(rs,is),yr.subVectors(ns,rs);let e=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-yr.z,yr.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,yr.z,0,-yr.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-yr.y,yr.x,0];return!Ul(e,ns,is,rs,sa)||(e=[1,0,0,0,1,0,0,0,1],!Ul(e,ns,is,rs,sa))?!1:(oa.crossVectors(qi,Yi),e=[oa.x,oa.y,oa.z],Ul(e,ns,is,rs,sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ai=[new R,new R,new R,new R,new R,new R,new R,new R],ii=new R,ra=new er,ns=new R,is=new R,rs=new R,qi=new R,Yi=new R,yr=new R,Js=new R,sa=new R,oa=new R,Mr=new R;function Ul(n,t,e,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Mr.fromArray(n,s);let o=r.x*Math.abs(Mr.x)+r.y*Math.abs(Mr.y)+r.z*Math.abs(Mr.z),c=t.dot(Mr),l=e.dot(Mr),u=i.dot(Mr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var yp=new er,$s=new R,Nl=new R,Rr=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):yp.setFromPoints(t).getCenter(i);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);let e=$s.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector($s,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(Nl)),this.expandByPoint($s.copy(t.center).sub(Nl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ci=new R,Fl=new R,aa=new R,Zi=new R,Ol=new R,ca=new R,Bl=new R,lo=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Fl.copy(t).add(e).multiplyScalar(.5),aa.copy(e).sub(t).normalize(),Zi.copy(this.origin).sub(Fl);let s=t.distanceTo(e)*.5,a=-this.direction.dot(aa),o=Zi.dot(this.direction),c=-Zi.dot(aa),l=Zi.lengthSq(),u=Math.abs(1-a*a),d,p,h,g;if(u>0)if(d=a*c-o,p=a*o-c,g=s*u,d>=0)if(p>=-g)if(p<=g){let x=1/u;d*=x,p*=x,h=d*(d+a*p+2*o)+p*(a*d+p+2*c)+l}else p=s,d=Math.max(0,-(a*p+o)),h=-d*d+p*(p+2*c)+l;else p=-s,d=Math.max(0,-(a*p+o)),h=-d*d+p*(p+2*c)+l;else p<=-g?(d=Math.max(0,-(-a*s+o)),p=d>0?-s:Math.min(Math.max(-s,-c),s),h=-d*d+p*(p+2*c)+l):p<=g?(d=0,p=Math.min(Math.max(-s,-c),s),h=p*(p+2*c)+l):(d=Math.max(0,-(a*s+o)),p=d>0?s:Math.min(Math.max(-s,-c),s),h=-d*d+p*(p+2*c)+l);else p=a>0?-s:s,d=Math.max(0,-(a*p+o)),h=-d*d+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Fl).addScaledVector(aa,p),h}intersectSphere(t,e){Ci.subVectors(t.center,this.origin);let i=Ci.dot(this.direction),r=Ci.dot(Ci)-i*i,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(i=(t.min.x-p.x)*l,r=(t.max.x-p.x)*l):(i=(t.max.x-p.x)*l,r=(t.min.x-p.x)*l),u>=0?(s=(t.min.y-p.y)*u,a=(t.max.y-p.y)*u):(s=(t.max.y-p.y)*u,a=(t.min.y-p.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(t.min.z-p.z)*d,c=(t.max.z-p.z)*d):(o=(t.max.z-p.z)*d,c=(t.min.z-p.z)*d),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,i,r,s){Ol.subVectors(e,t),ca.subVectors(i,t),Bl.crossVectors(Ol,ca);let a=this.direction.dot(Bl),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Zi.subVectors(this.origin,t);let c=o*this.direction.dot(ca.crossVectors(Zi,ca));if(c<0)return null;let l=o*this.direction.dot(Ol.cross(Zi));if(l<0||c+l>a)return null;let u=-o*Zi.dot(Bl);return u<0?null:this.at(u/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class n{constructor(t,e,i,r,s,a,o,c,l,u,d,p,h,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,c,l,u,d,p,h,g,x,m)}set(t,e,i,r,s,a,o,c,l,u,d,p,h,g,x,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=u,f[10]=d,f[14]=p,f[3]=h,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/ss.setFromMatrixColumn(t,0).length(),s=1/ss.setFromMatrixColumn(t,1).length(),a=1/ss.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let p=a*u,h=a*d,g=o*u,x=o*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=h+g*l,e[5]=p-x*l,e[9]=-o*c,e[2]=x-p*l,e[6]=g+h*l,e[10]=a*c}else if(t.order==="YXZ"){let p=c*u,h=c*d,g=l*u,x=l*d;e[0]=p+x*o,e[4]=g*o-h,e[8]=a*l,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=h*o-g,e[6]=x+p*o,e[10]=a*c}else if(t.order==="ZXY"){let p=c*u,h=c*d,g=l*u,x=l*d;e[0]=p-x*o,e[4]=-a*d,e[8]=g+h*o,e[1]=h+g*o,e[5]=a*u,e[9]=x-p*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let p=a*u,h=a*d,g=o*u,x=o*d;e[0]=c*u,e[4]=g*l-h,e[8]=p*l+x,e[1]=c*d,e[5]=x*l+p,e[9]=h*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let p=a*c,h=a*l,g=o*c,x=o*l;e[0]=c*u,e[4]=x-p*d,e[8]=g*d+h,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=h*d+g,e[10]=p-x*d}else if(t.order==="XZY"){let p=a*c,h=a*l,g=o*c,x=o*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=p*d+x,e[5]=a*u,e[9]=h*d-g,e[2]=g*d-h,e[6]=o*u,e[10]=x*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mp,t,bp)}lookAt(t,e,i){let r=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Ji.crossVectors(i,Un),Ji.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Ji.crossVectors(i,Un)),Ji.normalize(),la.crossVectors(Un,Ji),r[0]=Ji.x,r[4]=la.x,r[8]=Un.x,r[1]=Ji.y,r[5]=la.y,r[9]=Un.y,r[2]=Ji.z,r[6]=la.z,r[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],d=i[5],p=i[9],h=i[13],g=i[2],x=i[6],m=i[10],f=i[14],v=i[3],w=i[7],y=i[11],T=i[15],E=r[0],A=r[4],I=r[8],b=r[12],M=r[1],L=r[5],F=r[9],V=r[13],X=r[2],Y=r[6],Z=r[10],q=r[14],W=r[3],ct=r[7],pt=r[11],Pt=r[15];return s[0]=a*E+o*M+c*X+l*W,s[4]=a*A+o*L+c*Y+l*ct,s[8]=a*I+o*F+c*Z+l*pt,s[12]=a*b+o*V+c*q+l*Pt,s[1]=u*E+d*M+p*X+h*W,s[5]=u*A+d*L+p*Y+h*ct,s[9]=u*I+d*F+p*Z+h*pt,s[13]=u*b+d*V+p*q+h*Pt,s[2]=g*E+x*M+m*X+f*W,s[6]=g*A+x*L+m*Y+f*ct,s[10]=g*I+x*F+m*Z+f*pt,s[14]=g*b+x*V+m*q+f*Pt,s[3]=v*E+w*M+y*X+T*W,s[7]=v*A+w*L+y*Y+T*ct,s[11]=v*I+w*F+y*Z+T*pt,s[15]=v*b+w*V+y*q+T*Pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],d=t[6],p=t[10],h=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+s*c*d-r*l*d-s*o*p+i*l*p+r*o*h-i*c*h)+x*(+e*c*h-e*l*p+s*a*p-r*a*h+r*l*u-s*c*u)+m*(+e*l*d-e*o*h-s*a*d+i*a*h+s*o*u-i*l*u)+f*(-r*o*u-e*c*d+e*o*p+r*a*d-i*a*p+i*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=t[9],p=t[10],h=t[11],g=t[12],x=t[13],m=t[14],f=t[15],v=d*m*l-x*p*l+x*c*h-o*m*h-d*c*f+o*p*f,w=g*p*l-u*m*l-g*c*h+a*m*h+u*c*f-a*p*f,y=u*x*l-g*d*l+g*o*h-a*x*h-u*o*f+a*d*f,T=g*d*c-u*x*c-g*o*p+a*x*p+u*o*m-a*d*m,E=e*v+i*w+r*y+s*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=v*A,t[1]=(x*p*s-d*m*s-x*r*h+i*m*h+d*r*f-i*p*f)*A,t[2]=(o*m*s-x*c*s+x*r*l-i*m*l-o*r*f+i*c*f)*A,t[3]=(d*c*s-o*p*s-d*r*l+i*p*l+o*r*h-i*c*h)*A,t[4]=w*A,t[5]=(u*m*s-g*p*s+g*r*h-e*m*h-u*r*f+e*p*f)*A,t[6]=(g*c*s-a*m*s-g*r*l+e*m*l+a*r*f-e*c*f)*A,t[7]=(a*p*s-u*c*s+u*r*l-e*p*l-a*r*h+e*c*h)*A,t[8]=y*A,t[9]=(g*d*s-u*x*s-g*i*h+e*x*h+u*i*f-e*d*f)*A,t[10]=(a*x*s-g*o*s+g*i*l-e*x*l-a*i*f+e*o*f)*A,t[11]=(u*o*s-a*d*s-u*i*l+e*d*l+a*i*h-e*o*h)*A,t[12]=T*A,t[13]=(u*x*r-g*d*r+g*i*p-e*x*p-u*i*m+e*d*m)*A,t[14]=(g*o*r-a*x*r-g*i*c+e*x*c+a*i*m-e*o*m)*A,t[15]=(a*d*r-u*o*r+u*i*c-e*d*c-a*i*p+e*o*p)*A,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,a=t.x,o=t.y,c=t.z,l=s*a,u=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+i,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,a){return this.set(1,i,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,l=s+s,u=a+a,d=o+o,p=s*l,h=s*u,g=s*d,x=a*u,m=a*d,f=o*d,v=c*l,w=c*u,y=c*d,T=i.x,E=i.y,A=i.z;return r[0]=(1-(x+f))*T,r[1]=(h+y)*T,r[2]=(g-w)*T,r[3]=0,r[4]=(h-y)*E,r[5]=(1-(p+f))*E,r[6]=(m+v)*E,r[7]=0,r[8]=(g+w)*A,r[9]=(m-v)*A,r[10]=(1-(p+x))*A,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=ss.set(r[0],r[1],r[2]).length(),a=ss.set(r[4],r[5],r[6]).length(),o=ss.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],ri.copy(this);let l=1/s,u=1/a,d=1/o;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=u,ri.elements[5]*=u,ri.elements[6]*=u,ri.elements[8]*=d,ri.elements[9]*=d,ri.elements[10]*=d,e.setFromRotationMatrix(ri),i.x=s,i.y=a,i.z=o,this}makePerspective(t,e,i,r,s,a,o=oi,c=!1){let l=this.elements,u=2*s/(e-t),d=2*s/(i-r),p=(e+t)/(e-t),h=(i+r)/(i-r),g,x;if(c)g=s/(a-s),x=a*s/(a-s);else if(o===oi)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===co)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,a,o=oi,c=!1){let l=this.elements,u=2/(e-t),d=2/(i-r),p=-(e+t)/(e-t),h=-(i+r)/(i-r),g,x;if(c)g=1/(a-s),x=a/(a-s);else if(o===oi)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===co)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=d,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ss=new R,ri=new Ne,Mp=new R(0,0,0),bp=new R(1,1,1),Ji=new R,la=new R,Un=new R,Mu=new Ne,bu=new Oi,Fn=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],d=r[2],p=r[6],h=r[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(he(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-he(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(he(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Mu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bu.setFromEuler(this),this.setFromQuaternion(bu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sp=0,Su=new R,os=new Oi,Ri=new Ne,ha=new R,Ks=new R,wp=new R,Tp=new Oi,wu=new R(1,0,0),Tu=new R(0,1,0),Eu=new R(0,0,1),Au={type:"added"},Ep={type:"removed"},as={type:"childadded",child:null},zl={type:"childremoved",child:null},rn=class n extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new R,e=new Fn,i=new Oi,r=new R(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ne},normalMatrix:{value:new ee}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(wu,t)}rotateY(t){return this.rotateOnAxis(Tu,t)}rotateZ(t){return this.rotateOnAxis(Eu,t)}translateOnAxis(t,e){return Su.copy(t).applyQuaternion(this.quaternion),this.position.add(Su.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wu,t)}translateY(t){return this.translateOnAxis(Tu,t)}translateZ(t){return this.translateOnAxis(Eu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ha.copy(t):ha.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Ks,ha,this.up):Ri.lookAt(ha,Ks,this.up),this.quaternion.setFromRotationMatrix(Ri),r&&(Ri.extractRotation(r.matrixWorld),os.setFromRotationMatrix(Ri),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Au),as.child=t,this.dispatchEvent(as),as.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ep),zl.child=t,this.dispatchEvent(zl),zl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Au),as.child=t,this.dispatchEvent(as),as.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,t,wp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,Tp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];s(t.shapes,d)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),d=a(t.shapes),p=a(t.skeletons),h=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};rn.DEFAULT_UP=new R(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=new R,Ii=new R,kl=new R,Pi=new R,cs=new R,ls=new R,Cu=new R,Vl=new R,Hl=new R,Gl=new R,Wl=new Re,Xl=new Re,ql=new Re,Di=class n{constructor(t=new R,e=new R,i=new R){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),si.subVectors(t,e),r.cross(si);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){si.subVectors(r,e),Ii.subVectors(i,e),kl.subVectors(t,e);let a=si.dot(si),o=si.dot(Ii),c=si.dot(kl),l=Ii.dot(Ii),u=Ii.dot(kl),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;let p=1/d,h=(l*c-o*u)*p,g=(a*u-o*c)*p;return s.set(1-h-g,g,h)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,i,r,s,a,o,c){return this.getBarycoord(t,e,i,r,Pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Pi.x),c.addScaledVector(a,Pi.y),c.addScaledVector(o,Pi.z),c)}static getInterpolatedAttribute(t,e,i,r,s,a){return Wl.setScalar(0),Xl.setScalar(0),ql.setScalar(0),Wl.fromBufferAttribute(t,e),Xl.fromBufferAttribute(t,i),ql.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Wl,s.x),a.addScaledVector(Xl,s.y),a.addScaledVector(ql,s.z),a}static isFrontFacing(t,e,i,r){return si.subVectors(i,e),Ii.subVectors(t,e),si.cross(Ii).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),si.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,a,o;cs.subVectors(r,i),ls.subVectors(s,i),Vl.subVectors(t,i);let c=cs.dot(Vl),l=ls.dot(Vl);if(c<=0&&l<=0)return e.copy(i);Hl.subVectors(t,r);let u=cs.dot(Hl),d=ls.dot(Hl);if(u>=0&&d<=u)return e.copy(r);let p=c*d-u*l;if(p<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(i).addScaledVector(cs,a);Gl.subVectors(t,s);let h=cs.dot(Gl),g=ls.dot(Gl);if(g>=0&&h<=g)return e.copy(s);let x=h*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(ls,o);let m=u*g-h*d;if(m<=0&&d-u>=0&&h-g>=0)return Cu.subVectors(s,r),o=(d-u)/(d-u+(h-g)),e.copy(r).addScaledVector(Cu,o);let f=1/(m+x+p);return a=x*f,o=p*f,e.copy(i).addScaledVector(cs,a).addScaledVector(ls,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},ua={h:0,s:0,l:0};function Yl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Jt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=xe.workingColorSpace){if(t=gp(t,1),e=he(e,0,1),i=he(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=Yl(a,s,t+1/3),this.g=Yl(a,s,t),this.b=Yl(a,s,t-1/3)}return xe.colorSpaceToWorking(this,r),this}setStyle(t,e=dn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){let i=Uf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return xe.workingToColorSpace(fn.copy(this),t),Math.round(he(fn.r*255,0,255))*65536+Math.round(he(fn.g*255,0,255))*256+Math.round(he(fn.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(fn.copy(this),e);let i=fn.r,r=fn.g,s=fn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=dn){xe.workingToColorSpace(fn.copy(this),t);let e=fn.r,i=fn.g,r=fn.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL($i),t.getHSL(ua);let i=Rl($i.h,ua.h,e),r=Rl($i.s,ua.s,e),s=Rl($i.l,ua.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Jt;Jt.NAMES=Uf;var Ap=0,qn=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=Tr,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ia,this.blendDst=Pa,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wr,this.stencilZFail=wr,this.stencilZPass=wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Tr&&(i.blending=this.blending),this.side!==Ni&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ia&&(i.blendSrc=this.blendSrc),this.blendDst!==Pa&&(i.blendDst=this.blendDst),this.blendEquation!==tr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Er&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ah&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==wr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==wr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},gi=class extends qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var je=new R,fa=new xt,Cp=0,nn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ua,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)fa.fromBufferAttribute(this,e),fa.applyMatrix3(t),this.setXY(e,fa.x,fa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Le(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),r=Le(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),r=Le(r,this.array),s=Le(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ua&&(t.usage=this.usage),t}};var uo=class extends nn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var fo=class extends nn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Kt=class extends nn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Rp=0,Wn=new Ne,Zl=new rn,hs=new R,Nn=new er,js=new er,en=new R,Oe=class n extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Th(t)?fo:uo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ee().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,i){return Wn.makeTranslation(t,e,i),this.applyMatrix4(Wn),this}scale(t,e,i){return Wn.makeScale(t,e,i),this.applyMatrix4(Wn),this}lookAt(t){return Zl.lookAt(t),Zl.updateMatrix(),this.applyMatrix4(Zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new er);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];Nn.setFromBufferAttribute(s),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];js.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Nn.min,js.min),Nn.expandByPoint(en),en.addVectors(Nn.max,js.max),Nn.expandByPoint(en)):(Nn.expandByPoint(js.min),Nn.expandByPoint(js.max))}Nn.getCenter(i);let r=0;for(let s=0,a=t.count;s<a;s++)en.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(en));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)en.fromBufferAttribute(o,l),c&&(hs.fromBufferAttribute(t,l),en.add(hs)),r=Math.max(r,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<i.count;I++)o[I]=new R,c[I]=new R;let l=new R,u=new R,d=new R,p=new xt,h=new xt,g=new xt,x=new R,m=new R;function f(I,b,M){l.fromBufferAttribute(i,I),u.fromBufferAttribute(i,b),d.fromBufferAttribute(i,M),p.fromBufferAttribute(s,I),h.fromBufferAttribute(s,b),g.fromBufferAttribute(s,M),u.sub(l),d.sub(l),h.sub(p),g.sub(p);let L=1/(h.x*g.y-g.x*h.y);isFinite(L)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(d,-h.y).multiplyScalar(L),m.copy(d).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(L),o[I].add(x),o[b].add(x),o[M].add(x),c[I].add(m),c[b].add(m),c[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let I=0,b=v.length;I<b;++I){let M=v[I],L=M.start,F=M.count;for(let V=L,X=L+F;V<X;V+=3)f(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let w=new R,y=new R,T=new R,E=new R;function A(I){T.fromBufferAttribute(r,I),E.copy(T);let b=o[I];w.copy(b),w.sub(T.multiplyScalar(T.dot(b))).normalize(),y.crossVectors(E,b);let L=y.dot(c[I])<0?-1:1;a.setXYZW(I,w.x,w.y,w.z,L)}for(let I=0,b=v.length;I<b;++I){let M=v[I],L=M.start,F=M.count;for(let V=L,X=L+F;V<X;V+=3)A(t.getX(V+0)),A(t.getX(V+1)),A(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,h=i.count;p<h;p++)i.setXYZ(p,0,0,0);let r=new R,s=new R,a=new R,o=new R,c=new R,l=new R,u=new R,d=new R;if(t)for(let p=0,h=t.count;p<h;p+=3){let g=t.getX(p+0),x=t.getX(p+1),m=t.getX(p+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,h=e.count;p<h;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,d=o.normalized,p=new l.constructor(c.length*u),h=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?h=c[x]*o.data.stride+o.offset:h=c[x]*u;for(let f=0;f<u;f++)p[g++]=l[h++]}return new nn(p,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=t(c,i);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let u=0,d=l.length;u<d;u++){let p=l[u],h=t(p,i);c.push(h)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,p=l.length;d<p;d++){let h=l[d];u.push(h.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(e))}let s=t.morphAttributes;for(let l in s){let u=[],d=s[l];for(let p=0,h=d.length;p<h;p++)u.push(d[p].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ru=new Ne,br=new lo,da=new Rr,Iu=new R,pa=new R,ma=new R,ga=new R,Jl=new R,xa=new R,Pu=new R,_a=new R,fe=class extends rn{constructor(t=new Oe,e=new gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){xa.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=o[c],d=s[c];u!==0&&(Jl.fromBufferAttribute(d,t),a?xa.addScaledVector(Jl,u):xa.addScaledVector(Jl.sub(e),u))}e.add(xa)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),da.copy(i.boundingSphere),da.applyMatrix4(s),br.copy(t.ray).recast(t.near),!(da.containsPoint(br.origin)===!1&&(br.intersectSphere(da,Iu)===null||br.origin.distanceToSquared(Iu)>(t.far-t.near)**2))&&(Ru.copy(s).invert(),br.copy(t.ray).applyMatrix4(Ru),!(i.boundingBox!==null&&br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,br)))}_computeIntersections(t,e,i){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,p=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){let m=p[g],f=a[m.materialIndex],v=Math.max(m.start,h.start),w=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let y=v,T=w;y<T;y+=3){let E=o.getX(y),A=o.getX(y+1),I=o.getX(y+2);r=va(this,f,t,i,l,u,d,E,A,I),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let m=g,f=x;m<f;m+=3){let v=o.getX(m),w=o.getX(m+1),y=o.getX(m+2);r=va(this,a,t,i,l,u,d,v,w,y),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){let m=p[g],f=a[m.materialIndex],v=Math.max(m.start,h.start),w=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let y=v,T=w;y<T;y+=3){let E=y,A=y+1,I=y+2;r=va(this,f,t,i,l,u,d,E,A,I),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,h.start),x=Math.min(c.count,h.start+h.count);for(let m=g,f=x;m<f;m+=3){let v=m,w=m+1,y=m+2;r=va(this,a,t,i,l,u,d,v,w,y),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function Ip(n,t,e,i,r,s,a,o){let c;if(t.side===cn?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,t.side===Ni,o),c===null)return null;_a.copy(o),_a.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(_a);return l<e.near||l>e.far?null:{distance:l,point:_a.clone(),object:n}}function va(n,t,e,i,r,s,a,o,c,l){n.getVertexPosition(o,pa),n.getVertexPosition(c,ma),n.getVertexPosition(l,ga);let u=Ip(n,t,e,i,pa,ma,ga,Pu);if(u){let d=new R;Di.getBarycoord(Pu,pa,ma,ga,d),r&&(u.uv=Di.getInterpolatedAttribute(r,o,c,l,d,new xt)),s&&(u.uv1=Di.getInterpolatedAttribute(s,o,c,l,d,new xt)),a&&(u.normal=Di.getInterpolatedAttribute(a,o,c,l,d,new R),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:c,c:l,normal:new R,materialIndex:0};Di.getNormal(pa,ma,ga,p.normal),u.face=p,u.barycoord=d}return u}var nr=class n extends Oe{constructor(t=1,e=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],u=[],d=[],p=0,h=0;g("z","y","x",-1,-1,i,e,t,a,s,0),g("z","y","x",1,-1,i,e,-t,a,s,1),g("x","z","y",1,1,t,i,e,r,a,2),g("x","z","y",1,-1,t,i,-e,r,a,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(d,2));function g(x,m,f,v,w,y,T,E,A,I,b){let M=y/A,L=T/I,F=y/2,V=T/2,X=E/2,Y=A+1,Z=I+1,q=0,W=0,ct=new R;for(let pt=0;pt<Z;pt++){let Pt=pt*L-V;for(let ie=0;ie<Y;ie++){let yt=ie*M-F;ct[x]=yt*v,ct[m]=Pt*w,ct[f]=X,l.push(ct.x,ct.y,ct.z),ct[x]=0,ct[m]=0,ct[f]=E>0?1:-1,u.push(ct.x,ct.y,ct.z),d.push(ie/A),d.push(1-pt/I),q+=1}}for(let pt=0;pt<I;pt++)for(let Pt=0;Pt<A;Pt++){let ie=p+Pt+Y*pt,yt=p+Pt+Y*(pt+1),Se=p+(Pt+1)+Y*(pt+1),re=p+(Pt+1)+Y*pt;c.push(ie,yt,re),c.push(yt,Se,re),W+=6}o.addGroup(h,W,b),h+=W,p+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function kr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function mn(n){let t={};for(let e=0;e<n.length;e++){let i=kr(n[e]);for(let r in i)t[r]=i[r]}return t}function Pp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Eh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Nf={clone:kr,merge:mn},Dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Je=class extends qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dp,this.fragmentShader=Lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=kr(t.uniforms),this.uniformsGroups=Pp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},po=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ki=new R,Du=new xt,Lu=new xt,an=class extends po{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Na*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Na*2*Math.atan(Math.tan(Cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,Du,Lu),e.subVectors(Lu,Du)}setViewOffset(t,e,i,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cl*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,e-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},us=-90,fs=1,za=class extends rn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new an(us,fs,t,e);r.layers=this.layers,this.add(r);let s=new an(us,fs,t,e);s.layers=this.layers,this.add(s);let a=new an(us,fs,t,e);a.layers=this.layers,this.add(a);let o=new an(us,fs,t,e);o.layers=this.layers,this.add(o);let c=new an(us,fs,t,e);c.layers=this.layers,this.add(c);let l=new an(us,fs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,a,o,c]=e;for(let l of e)this.remove(l);if(t===oi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===co)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,u]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,a),t.setRenderTarget(i,2,r),t.render(e,o),t.setRenderTarget(i,3,r),t.render(e,c),t.setRenderTarget(i,4,r),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(e,u),t.setRenderTarget(d,p,h),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},mo=class extends pn{constructor(t=[],e=Br,i,r,s,a,o,c,l,u){super(t,e,i,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ka=class extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new mo(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nr(5,5,5),s=new Je({name:"CubemapFromEquirect",uniforms:kr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:ki});s.uniforms.tEquirect.value=e;let a=new fe(r,s),o=e.minFilter;return e.minFilter===Jn&&(e.minFilter=Mn),new za(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,r);t.setRenderTarget(s)}},Li=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Up={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=u.position.distanceTo(d.position),h=.02,g=.005;l.inputState.pinching&&p>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Up)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Li;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},go=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Jt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ir=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Va=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ua,this.updateRanges=[],this.version=0,this.uuid=Qi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},yn=new R,xo=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Le(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=pi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=pi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=pi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=pi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),r=Le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),r=Le(r,this.array),s=Le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new nn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ws=class extends qn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ds,Qs=new R,ps=new R,ms=new R,gs=new xt,to=new xt,Ff=new Ne,ya=new R,eo=new R,Ma=new R,Uu=new xt,$l=new xt,Nu=new xt,_o=class extends rn{constructor(t=new ws){if(super(),this.isSprite=!0,this.type="Sprite",ds===void 0){ds=new Oe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Va(e,5);ds.setIndex([0,1,2,0,2,3]),ds.setAttribute("position",new xo(i,3,0,!1)),ds.setAttribute("uv",new xo(i,2,3,!1))}this.geometry=ds,this.material=t,this.center=new xt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ps.setFromMatrixScale(this.matrixWorld),Ff.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ms.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ps.multiplyScalar(-ms.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;ba(ya.set(-.5,-.5,0),ms,a,ps,r,s),ba(eo.set(.5,-.5,0),ms,a,ps,r,s),ba(Ma.set(.5,.5,0),ms,a,ps,r,s),Uu.set(0,0),$l.set(1,0),Nu.set(1,1);let o=t.ray.intersectTriangle(ya,eo,Ma,!1,Qs);if(o===null&&(ba(eo.set(-.5,.5,0),ms,a,ps,r,s),$l.set(0,1),o=t.ray.intersectTriangle(ya,Ma,eo,!1,Qs),o===null))return;let c=t.ray.origin.distanceTo(Qs);c<t.near||c>t.far||e.push({distance:c,point:Qs.clone(),uv:Di.getInterpolation(Qs,ya,eo,Ma,Uu,$l,Nu,new xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ba(n,t,e,i,r,s){gs.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(to.x=s*gs.x-r*gs.y,to.y=r*gs.x+s*gs.y):to.copy(gs),n.copy(t),n.x+=to.x,n.y+=to.y,n.applyMatrix4(Ff)}var vo=class extends pn{constructor(t=null,e=1,i=1,r,s,a,o,c,l=Cn,u=Cn,d,p){super(null,a,o,c,l,u,r,s,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kl=new R,Np=new R,Fp=new ee,di=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=Kl.subVectors(i,e).cross(Np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Kl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Fp.getNormalMatrix(t),r=this.coplanarPoint(Kl).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Sr=new Rr,Op=new xt(.5,.5),Sa=new R,Ts=class{constructor(t=new di,e=new di,i=new di,r=new di,s=new di,a=new di){this.planes=[t,e,i,r,s,a]}set(t,e,i,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=oi,i=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],c=s[2],l=s[3],u=s[4],d=s[5],p=s[6],h=s[7],g=s[8],x=s[9],m=s[10],f=s[11],v=s[12],w=s[13],y=s[14],T=s[15];if(r[0].setComponents(l-a,h-u,f-g,T-v).normalize(),r[1].setComponents(l+a,h+u,f+g,T+v).normalize(),r[2].setComponents(l+o,h+d,f+x,T+w).normalize(),r[3].setComponents(l-o,h-d,f-x,T-w).normalize(),i)r[4].setComponents(c,p,m,y).normalize(),r[5].setComponents(l-c,h-p,f-m,T-y).normalize();else if(r[4].setComponents(l-c,h-p,f-m,T-y).normalize(),e===oi)r[5].setComponents(l+c,h+p,f+m,T+y).normalize();else if(e===co)r[5].setComponents(c,p,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Sr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Sr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Sr)}intersectsSprite(t){Sr.center.set(0,0,0);let e=Op.distanceTo(t.center);return Sr.radius=.7071067811865476+e,Sr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Sr)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(Sa.x=r.normal.x>0?t.max.x:t.min.x,Sa.y=r.normal.y>0?t.max.y:t.min.y,Sa.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Es=class extends qn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ha=new R,Ga=new R,Fu=new Ne,no=new lo,wa=new Rr,jl=new R,Ou=new R,Wa=class extends rn{constructor(t=new Oe,e=new Es){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let r=1,s=e.count;r<s;r++)Ha.fromBufferAttribute(e,r-1),Ga.fromBufferAttribute(e,r),i[r]=i[r-1],i[r]+=Ha.distanceTo(Ga);t.setAttribute("lineDistance",new Kt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(r),wa.radius+=s,t.ray.intersectsSphere(wa)===!1)return;Fu.copy(r).invert(),no.copy(t.ray).applyMatrix4(Fu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=i.index,p=i.attributes.position;if(u!==null){let h=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=h,m=g-1;x<m;x+=l){let f=u.getX(x),v=u.getX(x+1),w=Ta(this,t,no,c,f,v,x);w&&e.push(w)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(h),f=Ta(this,t,no,c,x,m,g-1);f&&e.push(f)}}else{let h=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let x=h,m=g-1;x<m;x+=l){let f=Ta(this,t,no,c,x,x+1,x);f&&e.push(f)}if(this.isLineLoop){let x=Ta(this,t,no,c,g-1,h,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ta(n,t,e,i,r,s,a){let o=n.geometry.attributes.position;if(Ha.fromBufferAttribute(o,r),Ga.fromBufferAttribute(o,s),e.distanceSqToSegment(Ha,Ga,jl,Ou)>i)return;jl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(jl);if(!(l<t.near||l>t.far))return{distance:l,point:Ou.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Bu=new R,zu=new R,yo=class extends Wa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let r=0,s=e.count;r<s;r+=2)Bu.fromBufferAttribute(e,r),zu.fromBufferAttribute(e,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Bu.distanceTo(zu);t.setAttribute("lineDistance",new Kt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Pr=class extends pn{constructor(t,e,i,r,s,a,o,c,l){super(t,e,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Dr=class extends pn{constructor(t,e,i=sr,r,s,a,o=Cn,c=Cn,l,u=vs,d=1){if(u!==vs&&u!==Ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:d};super(p,r,s,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Mo=class extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Bi=class n extends Oe{constructor(t=1,e=1,i=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],p=[],h=[],g=0,x=[],m=i/2,f=0;v(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(p,3)),this.setAttribute("uv",new Kt(h,2));function v(){let y=new R,T=new R,E=0,A=(e-t)/i;for(let I=0;I<=s;I++){let b=[],M=I/s,L=M*(e-t)+t;for(let F=0;F<=r;F++){let V=F/r,X=V*c+o,Y=Math.sin(X),Z=Math.cos(X);T.x=L*Y,T.y=-M*i+m,T.z=L*Z,d.push(T.x,T.y,T.z),y.set(Y,A,Z).normalize(),p.push(y.x,y.y,y.z),h.push(V,1-M),b.push(g++)}x.push(b)}for(let I=0;I<r;I++)for(let b=0;b<s;b++){let M=x[b][I],L=x[b+1][I],F=x[b+1][I+1],V=x[b][I+1];(t>0||b!==0)&&(u.push(M,L,V),E+=3),(e>0||b!==s-1)&&(u.push(L,F,V),E+=3)}l.addGroup(f,E,0),f+=E}function w(y){let T=g,E=new xt,A=new R,I=0,b=y===!0?t:e,M=y===!0?1:-1;for(let F=1;F<=r;F++)d.push(0,m*M,0),p.push(0,M,0),h.push(.5,.5),g++;let L=g;for(let F=0;F<=r;F++){let X=F/r*c+o,Y=Math.cos(X),Z=Math.sin(X);A.x=b*Z,A.y=m*M,A.z=b*Y,d.push(A.x,A.y,A.z),p.push(0,M,0),E.x=Y*.5+.5,E.y=Z*.5*M+.5,h.push(E.x,E.y),g++}for(let F=0;F<r;F++){let V=T+F,X=L+F;y===!0?u.push(X,X+1,V):u.push(X+1,X,V),I+=3}l.addGroup(f,I,y===!0?1:2),f+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bo=class n extends Bi{constructor(t=1,e=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},As=class n extends Oe{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],a=[];o(r),l(i),u(),this.setAttribute("position",new Kt(s,3)),this.setAttribute("normal",new Kt(s.slice(),3)),this.setAttribute("uv",new Kt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let w=new R,y=new R,T=new R;for(let E=0;E<e.length;E+=3)h(e[E+0],w),h(e[E+1],y),h(e[E+2],T),c(w,y,T,v)}function c(v,w,y,T){let E=T+1,A=[];for(let I=0;I<=E;I++){A[I]=[];let b=v.clone().lerp(y,I/E),M=w.clone().lerp(y,I/E),L=E-I;for(let F=0;F<=L;F++)F===0&&I===E?A[I][F]=b:A[I][F]=b.clone().lerp(M,F/L)}for(let I=0;I<E;I++)for(let b=0;b<2*(E-I)-1;b++){let M=Math.floor(b/2);b%2===0?(p(A[I][M+1]),p(A[I+1][M]),p(A[I][M])):(p(A[I][M+1]),p(A[I+1][M+1]),p(A[I+1][M]))}}function l(v){let w=new R;for(let y=0;y<s.length;y+=3)w.x=s[y+0],w.y=s[y+1],w.z=s[y+2],w.normalize().multiplyScalar(v),s[y+0]=w.x,s[y+1]=w.y,s[y+2]=w.z}function u(){let v=new R;for(let w=0;w<s.length;w+=3){v.x=s[w+0],v.y=s[w+1],v.z=s[w+2];let y=m(v)/2/Math.PI+.5,T=f(v)/Math.PI+.5;a.push(y,1-T)}g(),d()}function d(){for(let v=0;v<a.length;v+=6){let w=a[v+0],y=a[v+2],T=a[v+4],E=Math.max(w,y,T),A=Math.min(w,y,T);E>.9&&A<.1&&(w<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function p(v){s.push(v.x,v.y,v.z)}function h(v,w){let y=v*3;w.x=t[y+0],w.y=t[y+1],w.z=t[y+2]}function g(){let v=new R,w=new R,y=new R,T=new R,E=new xt,A=new xt,I=new xt;for(let b=0,M=0;b<s.length;b+=9,M+=6){v.set(s[b+0],s[b+1],s[b+2]),w.set(s[b+3],s[b+4],s[b+5]),y.set(s[b+6],s[b+7],s[b+8]),E.set(a[M+0],a[M+1]),A.set(a[M+2],a[M+3]),I.set(a[M+4],a[M+5]),T.copy(v).add(w).add(y).divideScalar(3);let L=m(T);x(E,M+0,v,L),x(A,M+2,w,L),x(I,M+4,y,L)}}function x(v,w,y,T){T<0&&v.x===1&&(a[w]=v.x-1),y.x===0&&y.z===0&&(a[w]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},So=class n extends As{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,s=i.length,a;e?a=e:a=t*i[s-1];let o=0,c=s-1,l;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=i[r]-a,l<0)o=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===a)return r/(s-1);let u=i[r],p=i[r+1]-u,h=(a-u)/p;return(r+h)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=e||(a.isVector2?new xt:new R);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new R,r=[],s=[],a=[],o=new R,c=new Ne;for(let h=0;h<=t;h++){let g=h/t;r[h]=this.getTangentAt(g,new R)}s[0]=new R,a[0]=new R;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),p=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),p<=l&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let h=1;h<=t;h++){if(s[h]=s[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(r[h-1],r[h]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(he(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(c.makeRotationAxis(o,g))}a[h].crossVectors(r[h],s[h])}if(e===!0){let h=Math.acos(he(s[0].dot(s[t]),-1,1));h/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(h=-h);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],h*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},wo=class extends Yn{constructor(t=0,e=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new xt){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,h=l-this.aY;c=p*u-h*d+this.aX,l=p*d+h*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Xa=class extends wo{constructor(t,e,i,r,s,a){super(t,e,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ah(){let n=0,t=0,e=0,i=0;function r(s,a,o,c){n=s,t=o,e=-3*s+3*a-2*o-c,i=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,u,d){let p=(a-s)/l-(o-s)/(l+u)+(o-a)/u,h=(o-a)/u-(c-a)/(u+d)+(c-o)/d;p*=u,h*=u,r(a,o,p,h)},calc:function(s){let a=s*s,o=a*s;return n+t*s+e*a+i*o}}}var Ea=new R,Ql=new Ah,th=new Ah,eh=new Ah,xi=class extends Yn{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new R){let i=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,u;this.closed||o>0?l=r[(o-1)%s]:(Ea.subVectors(r[0],r[1]).add(r[0]),l=Ea);let d=r[o%s],p=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Ea.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Ea),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),h),x=Math.pow(d.distanceToSquared(p),h),m=Math.pow(p.distanceToSquared(u),h);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ql.initNonuniformCatmullRom(l.x,d.x,p.x,u.x,g,x,m),th.initNonuniformCatmullRom(l.y,d.y,p.y,u.y,g,x,m),eh.initNonuniformCatmullRom(l.z,d.z,p.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Ql.initCatmullRom(l.x,d.x,p.x,u.x,this.tension),th.initCatmullRom(l.y,d.y,p.y,u.y,this.tension),eh.initCatmullRom(l.z,d.z,p.z,u.z,this.tension));return i.set(Ql.calc(c),th.calc(c),eh.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new R().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ku(n,t,e,i,r){let s=(i-t)*.5,a=(r-e)*.5,o=n*n,c=n*o;return(2*e-2*i+s+a)*c+(-3*e+3*i-2*s-a)*o+s*n+e}function Bp(n,t){let e=1-n;return e*e*t}function zp(n,t){return 2*(1-n)*n*t}function kp(n,t){return n*n*t}function ro(n,t,e,i){return Bp(n,t)+zp(n,e)+kp(n,i)}function Vp(n,t){let e=1-n;return e*e*e*t}function Hp(n,t){let e=1-n;return 3*e*e*n*t}function Gp(n,t){return 3*(1-n)*n*n*t}function Wp(n,t){return n*n*n*t}function so(n,t,e,i,r){return Vp(n,t)+Hp(n,e)+Gp(n,i)+Wp(n,r)}var qa=class extends Yn{constructor(t=new xt,e=new xt,i=new xt,r=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new xt){let i=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(so(t,r.x,s.x,a.x,o.x),so(t,r.y,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ya=class extends Yn{constructor(t=new R,e=new R,i=new R,r=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new R){let i=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(so(t,r.x,s.x,a.x,o.x),so(t,r.y,s.y,a.y,o.y),so(t,r.z,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Za=class extends Yn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ja=class extends Yn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends Yn{constructor(t=new xt,e=new xt,i=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new xt){let i=e,r=this.v0,s=this.v1,a=this.v2;return i.set(ro(t,r.x,s.x,a.x),ro(t,r.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},To=class extends Yn{constructor(t=new R,e=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new R){let i=e,r=this.v0,s=this.v1,a=this.v2;return i.set(ro(t,r.x,s.x,a.x),ro(t,r.y,s.y,a.y),ro(t,r.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ka=class extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let i=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],l=r[a],u=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return i.set(ku(o,c.x,l.x,u.x,d.x),ku(o,c.y,l.y,u.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new xt().fromArray(r))}return this}},Xp=Object.freeze({__proto__:null,ArcCurve:Xa,CatmullRomCurve3:xi,CubicBezierCurve:qa,CubicBezierCurve3:Ya,EllipseCurve:wo,LineCurve:Za,LineCurve3:Ja,QuadraticBezierCurve:$a,QuadraticBezierCurve3:To,SplineCurve:Ka});var Eo=class n extends As{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ao=class n extends Oe{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=he(r,0,Math.PI*2);let s=[],a=[],o=[],c=[],l=[],u=1/e,d=new R,p=new xt,h=new R,g=new R,x=new R,m=0,f=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,h.x=f*1,h.y=-m,h.z=f*0,x.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,h.x=f*1,h.y=-m,h.z=f*0,g.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),c.push(h.x,h.y,h.z),x.copy(g)}for(let v=0;v<=e;v++){let w=i+v*u*r,y=Math.sin(w),T=Math.cos(w);for(let E=0;E<=t.length-1;E++){d.x=t[E].x*y,d.y=t[E].y,d.z=t[E].x*T,a.push(d.x,d.y,d.z),p.x=v/e,p.y=E/(t.length-1),o.push(p.x,p.y);let A=c[3*E+0]*y,I=c[3*E+1],b=c[3*E+0]*T;l.push(A,I,b)}}for(let v=0;v<e;v++)for(let w=0;w<t.length-1;w++){let y=w+v*t.length,T=y,E=y+t.length,A=y+t.length+1,I=y+1;s.push(T,E,I),s.push(A,I,E)}this.setIndex(s),this.setAttribute("position",new Kt(a,3)),this.setAttribute("uv",new Kt(o,2)),this.setAttribute("normal",new Kt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Co=class n extends As{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ge=class n extends Oe{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(i),c=Math.floor(r),l=o+1,u=c+1,d=t/o,p=e/c,h=[],g=[],x=[],m=[];for(let f=0;f<u;f++){let v=f*p-a;for(let w=0;w<l;w++){let y=w*d-s;g.push(y,-v,0),x.push(0,0,1),m.push(w/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<o;v++){let w=v+l*f,y=v+l*(f+1),T=v+1+l*(f+1),E=v+1+l*f;h.push(w,y,E),h.push(y,T,E)}this.setIndex(h),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Lr=class n extends Oe{constructor(t=.5,e=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],c=[],l=[],u=[],d=t,p=(e-t)/r,h=new R,g=new xt;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){let f=s+m/i*a;h.x=d*Math.cos(f),h.y=d*Math.sin(f),c.push(h.x,h.y,h.z),l.push(0,0,1),g.x=(h.x/e+1)/2,g.y=(h.y/e+1)/2,u.push(g.x,g.y)}d+=p}for(let x=0;x<r;x++){let m=x*(i+1);for(let f=0;f<i;f++){let v=f+m,w=v,y=v+i+1,T=v+i+2,E=v+1;o.push(w,y,E),o.push(y,T,E)}}this.setIndex(o),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var zi=class n extends Oe{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new R,p=new R,h=[],g=[],x=[],m=[];for(let f=0;f<=i;f++){let v=[],w=f/i,y=0;f===0&&a===0?y=.5/e:f===i&&c===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){let E=T/e;d.x=-t*Math.cos(r+E*s)*Math.sin(a+w*o),d.y=t*Math.cos(a+w*o),d.z=t*Math.sin(r+E*s)*Math.sin(a+w*o),g.push(d.x,d.y,d.z),p.copy(d).normalize(),x.push(p.x,p.y,p.z),m.push(E+y,1-w),v.push(l++)}u.push(v)}for(let f=0;f<i;f++)for(let v=0;v<e;v++){let w=u[f][v+1],y=u[f][v],T=u[f+1][v],E=u[f+1][v+1];(f!==0||a>0)&&h.push(w,y,E),(f!==i-1||c<Math.PI)&&h.push(y,T,E)}this.setIndex(h),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ro=class n extends Oe{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],c=[],l=[],u=new R,d=new R,p=new R;for(let h=0;h<=i;h++)for(let g=0;g<=r;g++){let x=g/r*s,m=h/i*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(d,u).normalize(),c.push(p.x,p.y,p.z),l.push(g/r),l.push(h/i)}for(let h=1;h<=i;h++)for(let g=1;g<=r;g++){let x=(r+1)*h+g-1,m=(r+1)*(h-1)+g-1,f=(r+1)*(h-1)+g,v=(r+1)*h+g;a.push(x,m,v),a.push(m,f,v)}this.setIndex(a),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var _i=class n extends Oe{constructor(t=new To(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:s};let a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,c=new R,l=new xt,u=new R,d=[],p=[],h=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(p,3)),this.setAttribute("uv",new Kt(h,2));function x(){for(let w=0;w<e;w++)m(w);m(s===!1?e:0),v(),f()}function m(w){u=t.getPointAt(w/e,u);let y=a.normals[w],T=a.binormals[w];for(let E=0;E<=r;E++){let A=E/r*Math.PI*2,I=Math.sin(A),b=-Math.cos(A);c.x=b*y.x+I*T.x,c.y=b*y.y+I*T.y,c.z=b*y.z+I*T.z,c.normalize(),p.push(c.x,c.y,c.z),o.x=u.x+i*c.x,o.y=u.y+i*c.y,o.z=u.z+i*c.z,d.push(o.x,o.y,o.z)}}function f(){for(let w=1;w<=e;w++)for(let y=1;y<=r;y++){let T=(r+1)*(w-1)+(y-1),E=(r+1)*w+(y-1),A=(r+1)*w+y,I=(r+1)*(w-1)+y;g.push(T,E,I),g.push(E,A,I)}}function v(){for(let w=0;w<=e;w++)for(let y=0;y<=r;y++)l.x=w/e,l.y=y/r,h.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Xp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Zn=class extends qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Io=class extends qn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Jt(16777215),this.specular=new Jt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Cs=class extends qn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Go,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ja=class extends qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qa=class extends qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Aa(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function qp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ur=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];t:{e:{let a;n:{i:if(!(t<r)){for(let o=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=e[++i],t<r)break e}a=e.length;break n}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=e[--i-1],t>=s)break e}a=i,i=0;break n}break t}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},tc=class extends Ur{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rh,endingEnd:rh}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case sh:s=t,o=2*e-i;break;case oh:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case sh:a=t,c=2*i-e;break;case oh:a=1,c=i+r[1]-r[0];break;default:a=t-1,c=e}let l=(i-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,h=this._weightNext,g=(i-e)/(r-e),x=g*g,m=x*g,f=-p*m+2*p*x-p*g,v=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*g+1,w=(-1-h)*m+(1.5+h)*x+.5*g,y=h*m-h*x;for(let T=0;T!==o;++T)s[T]=f*a[u+T]+v*a[l+T]+w*a[c+T]+y*a[d+T];return s}},ec=class extends Ur{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(i-e)/(r-e),d=1-u;for(let p=0;p!==o;++p)s[p]=a[l+p]*d+a[c+p]*u;return s}},nc=class extends Ur{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},On=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Aa(e,this.TimeBufferType),this.values=Aa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Aa(t.times,Array),values:Aa(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new tc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case oo:e=this.InterpolantFactoryMethodDiscrete;break;case La:e=this.InterpolantFactoryMethodLinear;break;case Ca:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return La;case this.InterpolantFactoryMethodSmooth:return Ca}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(r!==void 0&&qp(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ca,s=t.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(r)c=!0;else{let d=o*i,p=d-i,h=d+i;for(let g=0;g!==i;++g){let x=e[d+g];if(x!==e[p+g]||x!==e[h+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*i,p=a*i;for(let h=0;h!==i;++h)e[p+h]=e[d+h]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=La;var ir=class extends On{constructor(t,e,i){super(t,e,i)}};ir.prototype.ValueTypeName="bool";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=oo;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends On{constructor(t,e,i,r){super(t,e,i,r)}};ic.prototype.ValueTypeName="color";var rc=class extends On{constructor(t,e,i,r){super(t,e,i,r)}};rc.prototype.ValueTypeName="number";var sc=class extends Ur{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(r-e),l=t*o;for(let u=l+o;l!==u;l+=4)Oi.slerpFlat(s,0,a,l-o,a,l,c);return s}},Po=class extends On{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new sc(this.times,this.values,this.getValueSize(),t)}};Po.prototype.ValueTypeName="quaternion";Po.prototype.InterpolantFactoryMethodSmooth=void 0;var rr=class extends On{constructor(t,e,i){super(t,e,i)}};rr.prototype.ValueTypeName="string";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=oo;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends On{constructor(t,e,i,r){super(t,e,i,r)}};oc.prototype.ValueTypeName="vector";var Ra={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},ac=class{constructor(t,e,i){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,p=l.length;d<p;d+=2){let h=l[d],g=l[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Of=new ac,Rs=class{constructor(t){this.manager=t!==void 0?t:Of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Rs.DEFAULT_MATERIAL_NAME="__DEFAULT";var xs=new WeakMap,cc=class extends Rs{constructor(t){super(t)}load(t,e,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,a=Ra.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let d=xs.get(a);d===void 0&&(d=[],xs.set(a,d)),d.push({onLoad:e,onError:r})}return a}let o=ys("img");function c(){u(),e&&e(this);let d=xs.get(this)||[];for(let p=0;p<d.length;p++){let h=d[p];h.onLoad&&h.onLoad(this)}xs.delete(this),s.manager.itemEnd(t)}function l(d){u(),r&&r(d),Ra.remove(`image:${t}`);let p=xs.get(this)||[];for(let h=0;h<p.length;h++){let g=p[h];g.onError&&g.onError(d)}xs.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ra.add(`image:${t}`,o),s.manager.itemStart(t),o.src=t,o}};var Do=class extends Rs{constructor(t){super(t)}load(t,e,i,r){let s=new pn,a=new cc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},i,r),s}},Is=class extends rn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Lo=class extends Is{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},nh=new Ne,Vu=new R,Hu=new R,lc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Vu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vu),Hu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hu),e.updateMatrixWorld(),nh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(nh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Gu=new Ne,io=new R,ih=new R,ch=class extends lc{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xt(4,2),this._viewportCount=6,this._viewports=[new Re(2,1,1,1),new Re(0,1,1,1),new Re(3,1,1,1),new Re(1,1,1,1),new Re(3,0,1,1),new Re(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),io.setFromMatrixPosition(t.matrixWorld),i.position.copy(io),ih.copy(i.position),ih.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(ih),i.updateMatrixWorld(),r.makeTranslation(-io.x,-io.y,-io.z),Gu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gu,i.coordinateSystem,i.reversedDepth)}},Nr=class extends Is{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new ch}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Fr=class extends po{constructor(t=-1,e=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,a=i+t,o=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lh=class extends lc{constructor(){super(new Fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Uo=class extends Is{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new lh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var hc=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ch="\\[\\]\\.:\\/",Yp=new RegExp("["+Ch+"]","g"),Rh="[^"+Ch+"]",Zp="[^"+Ch.replace("\\.","")+"]",Jp=/((?:WC+[\/:])*)/.source.replace("WC",Rh),$p=/(WCOD+)?/.source.replace("WCOD",Zp),Kp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),jp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),Qp=new RegExp("^"+Jp+$p+Kp+jp+"$"),t0=["material","materials","bones","map"],hh=class{constructor(t,e,i){let r=i||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ke=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yp,"")}static parseTrackName(t){let e=Qp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);t0.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[r];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=hh;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x1=new Float32Array(1);function Ih(n,t,e,i){let r=e0(i);switch(e){case vh:return n*t;case Mh:return n*t/r.components*r.byteLength;case wc:return n*t/r.components*r.byteLength;case bh:return n*t*2/r.components*r.byteLength;case Tc:return n*t*2/r.components*r.byteLength;case yh:return n*t*3/r.components*r.byteLength;case $n:return n*t*4/r.components*r.byteLength;case Ec:return n*t*4/r.components*r.byteLength;case zo:case ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vo:case Ho:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Cc:case Ic:return Math.max(n,16)*Math.max(t,8)/4;case Ac:case Rc:return Math.max(n,8)*Math.max(t,8)/2;case Pc:case Dc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Lc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case zc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case kc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case qc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Yc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Zc:case Jc:case $c:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Kc:case jc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Qc:case tl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function e0(n){switch(n){case Bn:case mh:return{byteLength:1,components:1};case Ps:case gh:case or:return{byteLength:2,components:1};case bc:case Sc:return{byteLength:2,components:4};case sr:case Mc:case yi:return{byteLength:4,components:1};case xh:case _h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ad(){let n=null,t=!1,e=null,i=null;function r(s,a){e(s,a),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function i0(n){let t=new WeakMap;function e(o,c){let l=o.array,u=o.usage,d=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,u),o.onUploadCallback();let h;if(l instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=n.SHORT;else if(l instanceof Uint32Array)h=n.UNSIGNED_INT;else if(l instanceof Int32Array)h=n.INT;else if(l instanceof Int8Array)h=n.BYTE;else if(l instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let u=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,u);else{d.sort((h,g)=>h.start-g.start);let p=0;for(let h=1;h<d.length;h++){let g=d[p],x=d[h];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,d[p]=x)}d.length=p+1;for(let h=0,g=d.length;h<g;h++){let x=d[h];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var r0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s0=`#ifdef USE_ALPHAHASH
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
#endif`,o0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,h0=`#ifdef USE_AOMAP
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
#endif`,u0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,f0=`#ifdef USE_BATCHING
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
#endif`,d0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,p0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,m0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,g0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,x0=`#ifdef USE_IRIDESCENCE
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
#endif`,_0=`#ifdef USE_BUMPMAP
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
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,S0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,A0=`#define PI 3.141592653589793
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
} // validated`,C0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,R0=`vec3 transformedNormal = objectNormal;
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
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U0="gl_FragColor = linearToOutputTexel( gl_FragColor );",N0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,B0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,W0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,X0=`#ifdef USE_GRADIENTMAP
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
}`,q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Y0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J0=`uniform bool receiveShadow;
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
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,K0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Q0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,em=`PhysicalMaterial material;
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
#endif`,nm=`struct PhysicalMaterial {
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
}`,im=`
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dm=`#if defined( USE_POINTS_UV )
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
#endif`,pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`#ifdef USE_MORPHTARGETS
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
#endif`,ym=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Em=`#ifdef USE_NORMALMAP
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
#endif`,Am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Om=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hm=`float getShadowMask() {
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
}`,Gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,Xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$m=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Km=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rg=`uniform sampler2D t2D;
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`#include <common>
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
}`,hg=`#if DEPTH_PACKING == 3200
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
}`,ug=`#define DISTANCE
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
}`,fg=`#define DISTANCE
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`uniform float scale;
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
}`,gg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,_g=`uniform vec3 diffuse;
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
}`,vg=`#define LAMBERT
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
}`,yg=`#define LAMBERT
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
}`,Mg=`#define MATCAP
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
}`,bg=`#define MATCAP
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
}`,Sg=`#define NORMAL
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
}`,wg=`#define NORMAL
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
}`,Tg=`#define PHONG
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
}`,Eg=`#define PHONG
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
}`,Ag=`#define STANDARD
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
}`,Cg=`#define STANDARD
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
}`,Rg=`#define TOON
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
}`,Ig=`#define TOON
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
}`,Pg=`uniform float size;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Lg=`#include <common>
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
}`,Ug=`uniform vec3 color;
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
}`,Ng=`uniform float rotation;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:r0,alphahash_pars_fragment:s0,alphamap_fragment:o0,alphamap_pars_fragment:a0,alphatest_fragment:c0,alphatest_pars_fragment:l0,aomap_fragment:h0,aomap_pars_fragment:u0,batching_pars_vertex:f0,batching_vertex:d0,begin_vertex:p0,beginnormal_vertex:m0,bsdfs:g0,iridescence_fragment:x0,bumpmap_pars_fragment:_0,clipping_planes_fragment:v0,clipping_planes_pars_fragment:y0,clipping_planes_pars_vertex:M0,clipping_planes_vertex:b0,color_fragment:S0,color_pars_fragment:w0,color_pars_vertex:T0,color_vertex:E0,common:A0,cube_uv_reflection_fragment:C0,defaultnormal_vertex:R0,displacementmap_pars_vertex:I0,displacementmap_vertex:P0,emissivemap_fragment:D0,emissivemap_pars_fragment:L0,colorspace_fragment:U0,colorspace_pars_fragment:N0,envmap_fragment:F0,envmap_common_pars_fragment:O0,envmap_pars_fragment:B0,envmap_pars_vertex:z0,envmap_physical_pars_fragment:$0,envmap_vertex:k0,fog_vertex:V0,fog_pars_vertex:H0,fog_fragment:G0,fog_pars_fragment:W0,gradientmap_pars_fragment:X0,lightmap_pars_fragment:q0,lights_lambert_fragment:Y0,lights_lambert_pars_fragment:Z0,lights_pars_begin:J0,lights_toon_fragment:K0,lights_toon_pars_fragment:j0,lights_phong_fragment:Q0,lights_phong_pars_fragment:tm,lights_physical_fragment:em,lights_physical_pars_fragment:nm,lights_fragment_begin:im,lights_fragment_maps:rm,lights_fragment_end:sm,logdepthbuf_fragment:om,logdepthbuf_pars_fragment:am,logdepthbuf_pars_vertex:cm,logdepthbuf_vertex:lm,map_fragment:hm,map_pars_fragment:um,map_particle_fragment:fm,map_particle_pars_fragment:dm,metalnessmap_fragment:pm,metalnessmap_pars_fragment:mm,morphinstance_vertex:gm,morphcolor_vertex:xm,morphnormal_vertex:_m,morphtarget_pars_vertex:vm,morphtarget_vertex:ym,normal_fragment_begin:Mm,normal_fragment_maps:bm,normal_pars_fragment:Sm,normal_pars_vertex:wm,normal_vertex:Tm,normalmap_pars_fragment:Em,clearcoat_normal_fragment_begin:Am,clearcoat_normal_fragment_maps:Cm,clearcoat_pars_fragment:Rm,iridescence_pars_fragment:Im,opaque_fragment:Pm,packing:Dm,premultiplied_alpha_fragment:Lm,project_vertex:Um,dithering_fragment:Nm,dithering_pars_fragment:Fm,roughnessmap_fragment:Om,roughnessmap_pars_fragment:Bm,shadowmap_pars_fragment:zm,shadowmap_pars_vertex:km,shadowmap_vertex:Vm,shadowmask_pars_fragment:Hm,skinbase_vertex:Gm,skinning_pars_vertex:Wm,skinning_vertex:Xm,skinnormal_vertex:qm,specularmap_fragment:Ym,specularmap_pars_fragment:Zm,tonemapping_fragment:Jm,tonemapping_pars_fragment:$m,transmission_fragment:Km,transmission_pars_fragment:jm,uv_pars_fragment:Qm,uv_pars_vertex:tg,uv_vertex:eg,worldpos_vertex:ng,background_vert:ig,background_frag:rg,backgroundCube_vert:sg,backgroundCube_frag:og,cube_vert:ag,cube_frag:cg,depth_vert:lg,depth_frag:hg,distanceRGBA_vert:ug,distanceRGBA_frag:fg,equirect_vert:dg,equirect_frag:pg,linedashed_vert:mg,linedashed_frag:gg,meshbasic_vert:xg,meshbasic_frag:_g,meshlambert_vert:vg,meshlambert_frag:yg,meshmatcap_vert:Mg,meshmatcap_frag:bg,meshnormal_vert:Sg,meshnormal_frag:wg,meshphong_vert:Tg,meshphong_frag:Eg,meshphysical_vert:Ag,meshphysical_frag:Cg,meshtoon_vert:Rg,meshtoon_frag:Ig,points_vert:Pg,points_frag:Dg,shadow_vert:Lg,shadow_frag:Ug,sprite_vert:Ng,sprite_frag:Fg},_t={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Mi={basic:{uniforms:mn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:mn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Jt(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:mn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:mn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:mn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Jt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:mn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:mn([_t.points,_t.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:mn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:mn([_t.common,_t.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:mn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:mn([_t.sprite,_t.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:mn([_t.common,_t.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:mn([_t.lights,_t.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Mi.physical={uniforms:mn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var el={r:0,b:0,g:0},Vr=new Fn,Og=new Ne;function Bg(n,t,e,i,r,s,a){let o=new Jt(0),c=s===!0?0:1,l,u,d=null,p=0,h=null;function g(w){let y=w.isScene===!0?w.background:null;return y&&y.isTexture&&(y=(w.backgroundBlurriness>0?e:t).get(y)),y}function x(w){let y=!1,T=g(w);T===null?f(o,c):T&&T.isColor&&(f(T,1),y=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,y){let T=g(y);T&&(T.isCubeTexture||T.mapping===Oo)?(u===void 0&&(u=new fe(new nr(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:kr(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Vr.copy(y.backgroundRotation),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Og.makeRotationFromEuler(Vr)),u.material.toneMapped=xe.getTransfer(T.colorSpace)!==Ie,(d!==T||p!==T.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,d=T,p=T.version,h=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new fe(new Ge(2,2),new Je({name:"BackgroundMaterial",uniforms:kr(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=xe.getTransfer(T.colorSpace)!==Ie,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||p!==T.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,d=T,p=T.version,h=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function f(w,y){w.getRGB(el,Eh(n)),i.buffers.color.setClear(el.r,el.g,el.b,y,a)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,y=1){o.set(w),c=y,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,f(o,c)},render:x,addToRenderList:m,dispose:v}}function zg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=p(null),s=r,a=!1;function o(M,L,F,V,X){let Y=!1,Z=d(V,F,L);s!==Z&&(s=Z,l(s.object)),Y=h(M,V,F,X),Y&&g(M,V,F,X),X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,y(M,L,F,V),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function d(M,L,F){let V=F.wireframe===!0,X=i[M.id];X===void 0&&(X={},i[M.id]=X);let Y=X[L.id];Y===void 0&&(Y={},X[L.id]=Y);let Z=Y[V];return Z===void 0&&(Z=p(c()),Y[V]=Z),Z}function p(M){let L=[],F=[],V=[];for(let X=0;X<e;X++)L[X]=0,F[X]=0,V[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:V,object:M,attributes:{},index:null}}function h(M,L,F,V){let X=s.attributes,Y=L.attributes,Z=0,q=F.getAttributes();for(let W in q)if(q[W].location>=0){let pt=X[W],Pt=Y[W];if(Pt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(Pt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(Pt=M.instanceColor)),pt===void 0||pt.attribute!==Pt||Pt&&pt.data!==Pt.data)return!0;Z++}return s.attributesNum!==Z||s.index!==V}function g(M,L,F,V){let X={},Y=L.attributes,Z=0,q=F.getAttributes();for(let W in q)if(q[W].location>=0){let pt=Y[W];pt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor));let Pt={};Pt.attribute=pt,pt&&pt.data&&(Pt.data=pt.data),X[W]=Pt,Z++}s.attributes=X,s.attributesNum=Z,s.index=V}function x(){let M=s.newAttributes;for(let L=0,F=M.length;L<F;L++)M[L]=0}function m(M){f(M,0)}function f(M,L){let F=s.newAttributes,V=s.enabledAttributes,X=s.attributeDivisors;F[M]=1,V[M]===0&&(n.enableVertexAttribArray(M),V[M]=1),X[M]!==L&&(n.vertexAttribDivisor(M,L),X[M]=L)}function v(){let M=s.newAttributes,L=s.enabledAttributes;for(let F=0,V=L.length;F<V;F++)L[F]!==M[F]&&(n.disableVertexAttribArray(F),L[F]=0)}function w(M,L,F,V,X,Y,Z){Z===!0?n.vertexAttribIPointer(M,L,F,X,Y):n.vertexAttribPointer(M,L,F,V,X,Y)}function y(M,L,F,V){x();let X=V.attributes,Y=F.getAttributes(),Z=L.defaultAttributeValues;for(let q in Y){let W=Y[q];if(W.location>=0){let ct=X[q];if(ct===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor)),ct!==void 0){let pt=ct.normalized,Pt=ct.itemSize,ie=t.get(ct);if(ie===void 0)continue;let yt=ie.buffer,Se=ie.type,re=ie.bytesPerElement,K=Se===n.INT||Se===n.UNSIGNED_INT||ct.gpuType===Mc;if(ct.isInterleavedBufferAttribute){let Q=ct.data,vt=Q.stride,Ot=ct.offset;if(Q.isInstancedInterleavedBuffer){for(let Ct=0;Ct<W.locationSize;Ct++)f(W.location+Ct,Q.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Ct=0;Ct<W.locationSize;Ct++)m(W.location+Ct);n.bindBuffer(n.ARRAY_BUFFER,yt);for(let Ct=0;Ct<W.locationSize;Ct++)w(W.location+Ct,Pt/W.locationSize,Se,pt,vt*re,(Ot+Pt/W.locationSize*Ct)*re,K)}else{if(ct.isInstancedBufferAttribute){for(let Q=0;Q<W.locationSize;Q++)f(W.location+Q,ct.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Q=0;Q<W.locationSize;Q++)m(W.location+Q);n.bindBuffer(n.ARRAY_BUFFER,yt);for(let Q=0;Q<W.locationSize;Q++)w(W.location+Q,Pt/W.locationSize,Se,pt,Pt*re,Pt/W.locationSize*Q*re,K)}}else if(Z!==void 0){let pt=Z[q];if(pt!==void 0)switch(pt.length){case 2:n.vertexAttrib2fv(W.location,pt);break;case 3:n.vertexAttrib3fv(W.location,pt);break;case 4:n.vertexAttrib4fv(W.location,pt);break;default:n.vertexAttrib1fv(W.location,pt)}}}}v()}function T(){I();for(let M in i){let L=i[M];for(let F in L){let V=L[F];for(let X in V)u(V[X].object),delete V[X];delete L[F]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;let L=i[M.id];for(let F in L){let V=L[F];for(let X in V)u(V[X].object),delete V[X];delete L[F]}delete i[M.id]}function A(M){for(let L in i){let F=i[L];if(F[M.id]===void 0)continue;let V=F[M.id];for(let X in V)u(V[X].object),delete V[X];delete F[M.id]}}function I(){b(),a=!0,s!==r&&(s=r,l(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:I,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function kg(n,t,e){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function a(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),e.update(u,i,d))}function o(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let h=0;for(let g=0;g<d;g++)h+=u[g];e.update(h,i,1)}function c(l,u,d,p){if(d===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<l.length;g++)a(l[g],u[g],p[g]);else{h.multiDrawArraysInstancedWEBGL(i,l,0,u,0,p,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x]*p[x];e.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Vg(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==$n&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let I=A===or&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Bn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==yi&&!I)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:y,vertexTextures:T,maxSamples:E}}function Hg(n){let t=this,e=null,i=0,r=!1,s=!1,a=new di,o=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let h=d.length!==0||p||i!==0||r;return r=p,i=d.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,p){e=u(d,p,0)},this.setState=function(d,p,h){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{let v=s?0:i,w=v*4,y=f.clippingState||null;c.value=y,y=u(g,p,w,h);for(let T=0;T!==w;++T)y[T]=e[T];f.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,p,h,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let f=h+x*4,v=p.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let w=0,y=h;w!==x;++w,y+=4)a.copy(d[w]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Gg(n){let t=new WeakMap;function e(a,o){return o===_c?a.mapping=Br:o===vc&&(a.mapping=zr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===_c||o===vc)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ka(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",r),e(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var Ns=4,Bf=[.125,.215,.35,.446,.526,.582],Wr=20,Ph=new Fr,zf=new Jt,Dh=null,Lh=0,Uh=0,Nh=!1,Gr=(1+Math.sqrt(5))/2,Us=1/Gr,kf=[new R(-Gr,Us,0),new R(Gr,Us,0),new R(-Us,0,Gr),new R(Us,0,Gr),new R(0,Gr,-Us),new R(0,Gr,Us),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Wg=new R,rl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){let{size:a=256,position:o=Wg}=s;Dh=this._renderer.getRenderTarget(),Lh=this._renderer.getActiveCubeFace(),Uh=this._renderer.getActiveMipmapLevel(),Nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,r,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Dh,Lh,Uh),this._renderer.xr.enabled=Nh,t.scissorTest=!1,nl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Br||t.mapping===zr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Dh=this._renderer.getRenderTarget(),Lh=this._renderer.getActiveCubeFace(),Uh=this._renderer.getActiveMipmapLevel(),Nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:or,format:$n,colorSpace:Ar,depthBuffer:!1},r=Vf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vf(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xg(s)),this._blurMaterial=qg(s,t,e)}return r}_compileMaterial(t){let e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,Ph)}_sceneToCubeUV(t,e,i,r,s){let c=new an(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,h=d.toneMapping;d.getClearColor(zf),d.toneMapping=Vi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));let x=new gi({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),m=new fe(new nr,x),f=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,f=!0):(x.color.copy(zf),f=!0);for(let w=0;w<6;w++){let y=w%3;y===0?(c.up.set(0,l[w],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[w],s.y,s.z)):y===1?(c.up.set(0,0,l[w]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[w],s.z)):(c.up.set(0,l[w],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[w]));let T=this._cubeSize;nl(r,y*T,w>2?T:0,T,T),d.setRenderTarget(r),f&&d.render(m,c),d.render(t,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=h,d.autoClear=p,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===Br||t.mapping===zr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hf());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new fe(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;let c=this._cubeSize;nl(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,Ph)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=kf[(r-s-1)%kf.length];this._blur(t,s-1,s,a,o)}e.autoClear=i}_blur(t,e,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,r,"latitudinal",s),this._halfBlur(a,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new fe(this._lodPlanes[r],l),p=l.uniforms,h=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*Wr-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):Wr;m>Wr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Wr}`);let f=[],v=0;for(let A=0;A<Wr;++A){let I=A/x,b=Math.exp(-I*I/2);f.push(b),A===0?v+=b:A<m&&(v+=2*b)}for(let A=0;A<f.length;A++)f[A]=f[A]/v;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:w}=this;p.dTheta.value=g,p.mipInt.value=w-i;let y=this._sizeLods[r],T=3*y*(r>w-Ns?r-w+Ns:0),E=4*(this._cubeSize-y);nl(e,T,E,3*y,2*y),c.setRenderTarget(e),c.render(d,Ph)}};function Xg(n){let t=[],e=[],i=[],r=n,s=n-Ns+1+Bf.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);e.push(o);let c=1/o;a>n-Ns?c=Bf[a-n+Ns-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),u=-l,d=1+l,p=[u,u,d,u,d,d,u,u,d,d,u,d],h=6,g=6,x=3,m=2,f=1,v=new Float32Array(x*g*h),w=new Float32Array(m*g*h),y=new Float32Array(f*g*h);for(let E=0;E<h;E++){let A=E%3*2/3-1,I=E>2?0:-1,b=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];v.set(b,x*g*E),w.set(p,m*g*E);let M=[E,E,E,E,E,E];y.set(M,f*g*E)}let T=new Oe;T.setAttribute("position",new nn(v,x)),T.setAttribute("uv",new nn(w,m)),T.setAttribute("faceIndex",new nn(y,f)),t.push(T),r>Ns&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Vf(n,t,e){let i=new Xn(n,t,e);return i.texture.mapping=Oo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function nl(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function qg(n,t,e){let i=new Float32Array(Wr),r=new R(0,1,0);return new Je({name:"SphericalGaussianBlur",defines:{n:Wr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Xh(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Hf(){return new Je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xh(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Gf(){return new Je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Xh(){return`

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
	`}function Yg(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===_c||c===vc,u=c===Br||c===zr;if(l||u){let d=t.get(o),p=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new rl(n)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let h=o.image;return l&&h&&h.height>0||u&&h&&r(h)?(e===null&&(e=new rl(n)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function r(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Zg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&Ms("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Jg(n,t,e,i){let r={},s=new WeakMap;function a(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete r[p.id];let h=s.get(p);h&&(t.remove(h),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(d,p){return r[p.id]===!0||(p.addEventListener("dispose",a),r[p.id]=!0,e.memory.geometries++),p}function c(d){let p=d.attributes;for(let h in p)t.update(p[h],n.ARRAY_BUFFER)}function l(d){let p=[],h=d.index,g=d.attributes.position,x=0;if(h!==null){let v=h.array;x=h.version;for(let w=0,y=v.length;w<y;w+=3){let T=v[w+0],E=v[w+1],A=v[w+2];p.push(T,E,E,A,A,T)}}else if(g!==void 0){let v=g.array;x=g.version;for(let w=0,y=v.length/3-1;w<y;w+=3){let T=w+0,E=w+1,A=w+2;p.push(T,E,E,A,A,T)}}else return;let m=new(Th(p)?fo:uo)(p,1);m.version=x;let f=s.get(d);f&&t.remove(f),s.set(d,m)}function u(d){let p=s.get(d);if(p){let h=d.index;h!==null&&p.version<h.version&&l(d)}else l(d);return s.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function $g(n,t,e){let i;function r(p){i=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function c(p,h){n.drawElements(i,h,s,p*a),e.update(h,i,1)}function l(p,h,g){g!==0&&(n.drawElementsInstanced(i,h,s,p*a,g),e.update(h,i,g))}function u(p,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,p,0,g);let m=0;for(let f=0;f<g;f++)m+=h[f];e.update(m,i,1)}function d(p,h,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)l(p[f]/a,h[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,s,p,0,x,0,g);let f=0;for(let v=0;v<g;v++)f+=h[v]*x[v];e.update(f,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Kg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(s/3);break;case n.LINES:e.lines+=o*(s/2);break;case n.LINE_STRIP:e.lines+=o*(s-1);break;case n.LINE_LOOP:e.lines+=o*s;break;case n.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function jg(n,t,e){let i=new WeakMap,r=new Re;function s(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,p=i.get(o);if(p===void 0||p.count!==d){let b=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",b)};p!==void 0&&p.texture.dispose();let h=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],w=0;h===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let y=o.attributes.position.count*w,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*T*4*d),A=new Cr(E,y,T,d);A.type=yi,A.needsUpdate=!0;let I=w*4;for(let M=0;M<d;M++){let L=m[M],F=f[M],V=v[M],X=y*T*4*M;for(let Y=0;Y<L.count;Y++){let Z=Y*I;h===!0&&(r.fromBufferAttribute(L,Y),E[X+Z+0]=r.x,E[X+Z+1]=r.y,E[X+Z+2]=r.z,E[X+Z+3]=0),g===!0&&(r.fromBufferAttribute(F,Y),E[X+Z+4]=r.x,E[X+Z+5]=r.y,E[X+Z+6]=r.z,E[X+Z+7]=0),x===!0&&(r.fromBufferAttribute(V,Y),E[X+Z+8]=r.x,E[X+Z+9]=r.y,E[X+Z+10]=r.z,E[X+Z+11]=V.itemSize===4?r.w:1)}}p={count:d,texture:A,size:new xt(y,T)},i.set(o,p),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let h=0;for(let x=0;x<l.length;x++)h+=l[x];let g=o.morphTargetsRelative?1:1-h;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:s}}function Qg(n,t,e,i){let r=new WeakMap;function s(c){let l=i.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==l&&(t.update(d),r.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return d}function a(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:a}}var cd=new pn,Wf=new Dr(1,1),ld=new Cr,hd=new Ba,ud=new mo,Xf=[],qf=[],Yf=new Float32Array(16),Zf=new Float32Array(9),Jf=new Float32Array(4);function Os(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=Xf[r];if(s===void 0&&(s=new Float32Array(r),Xf[r]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(s,o)}return s}function Qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function tn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ol(n,t){let e=qf[t];e===void 0&&(e=new Int32Array(t),qf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function tx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ex(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2fv(this.addr,t),tn(e,t)}}function nx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;n.uniform3fv(this.addr,t),tn(e,t)}}function ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4fv(this.addr,t),tn(e,t)}}function rx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;Jf.set(i),n.uniformMatrix2fv(this.addr,!1,Jf),tn(e,i)}}function sx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;Zf.set(i),n.uniformMatrix3fv(this.addr,!1,Zf),tn(e,i)}}function ox(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;Yf.set(i),n.uniformMatrix4fv(this.addr,!1,Yf),tn(e,i)}}function ax(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function cx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2iv(this.addr,t),tn(e,t)}}function lx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3iv(this.addr,t),tn(e,t)}}function hx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4iv(this.addr,t),tn(e,t)}}function ux(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2uiv(this.addr,t),tn(e,t)}}function dx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3uiv(this.addr,t),tn(e,t)}}function px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4uiv(this.addr,t),tn(e,t)}}function mx(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Wf.compareFunction=Sh,s=Wf):s=cd,e.setTexture2D(t||s,r)}function gx(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||hd,r)}function xx(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||ud,r)}function _x(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||ld,r)}function vx(n){switch(n){case 5126:return tx;case 35664:return ex;case 35665:return nx;case 35666:return ix;case 35674:return rx;case 35675:return sx;case 35676:return ox;case 5124:case 35670:return ax;case 35667:case 35671:return cx;case 35668:case 35672:return lx;case 35669:case 35673:return hx;case 5125:return ux;case 36294:return fx;case 36295:return dx;case 36296:return px;case 35678:case 36198:case 36298:case 36306:case 35682:return mx;case 35679:case 36299:case 36307:return gx;case 35680:case 36300:case 36308:case 36293:return xx;case 36289:case 36303:case 36311:case 36292:return _x}}function yx(n,t){n.uniform1fv(this.addr,t)}function Mx(n,t){let e=Os(t,this.size,2);n.uniform2fv(this.addr,e)}function bx(n,t){let e=Os(t,this.size,3);n.uniform3fv(this.addr,e)}function Sx(n,t){let e=Os(t,this.size,4);n.uniform4fv(this.addr,e)}function wx(n,t){let e=Os(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Tx(n,t){let e=Os(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ex(n,t){let e=Os(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ax(n,t){n.uniform1iv(this.addr,t)}function Cx(n,t){n.uniform2iv(this.addr,t)}function Rx(n,t){n.uniform3iv(this.addr,t)}function Ix(n,t){n.uniform4iv(this.addr,t)}function Px(n,t){n.uniform1uiv(this.addr,t)}function Dx(n,t){n.uniform2uiv(this.addr,t)}function Lx(n,t){n.uniform3uiv(this.addr,t)}function Ux(n,t){n.uniform4uiv(this.addr,t)}function Nx(n,t,e){let i=this.cache,r=t.length,s=ol(e,r);Qe(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||cd,s[a])}function Fx(n,t,e){let i=this.cache,r=t.length,s=ol(e,r);Qe(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||hd,s[a])}function Ox(n,t,e){let i=this.cache,r=t.length,s=ol(e,r);Qe(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||ud,s[a])}function Bx(n,t,e){let i=this.cache,r=t.length,s=ol(e,r);Qe(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||ld,s[a])}function zx(n){switch(n){case 5126:return yx;case 35664:return Mx;case 35665:return bx;case 35666:return Sx;case 35674:return wx;case 35675:return Tx;case 35676:return Ex;case 5124:case 35670:return Ax;case 35667:case 35671:return Cx;case 35668:case 35672:return Rx;case 35669:case 35673:return Ix;case 5125:return Px;case 36294:return Dx;case 36295:return Lx;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return Fx;case 35680:case 36300:case 36308:case 36293:return Ox;case 36289:case 36303:case 36311:case 36292:return Bx}}var Oh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=vx(e.type)}},Bh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zx(e.type)}},zh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],i)}}},Fh=/(\w+)(\])?(\[|\.)?/g;function $f(n,t){n.seq.push(t),n.map[t.id]=t}function kx(n,t,e){let i=n.name,r=i.length;for(Fh.lastIndex=0;;){let s=Fh.exec(i),a=Fh.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){$f(e,l===void 0?new Oh(o,n,t):new Bh(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new zh(o),$f(e,d)),e=d}}}var Fs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);kx(s,a,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&i.push(a)}return i}};function Kf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Vx=37297,Hx=0;function Gx(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var jf=new ee;function Wx(n){xe._getMatrix(jf,xe.workingColorSpace,n);let t=`mat3( ${jf.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(n)){case ao:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Qf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Gx(n.getShaderSource(t),o)}else return s}function Xx(n,t){let e=Wx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function qx(n,t){let e;switch(t){case pf:e="Linear";break;case mf:e="Reinhard";break;case gf:e="Cineon";break;case xf:e="ACESFilmic";break;case vf:e="AgX";break;case yf:e="Neutral";break;case _f:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var il=new R;function Yx(){xe.getLuminanceCoefficients(il);let n=il.x.toFixed(4),t=il.y.toFixed(4),e=il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function Jx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function $x(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Wo(n){return n!==""}function td(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ed(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Kx=/^[ \t]*#include +<([\w\d./]+)>/gm;function kh(n){return n.replace(Kx,Qx)}var jx=new Map;function Qx(n,t){let e=le[t];if(e===void 0){let i=jx.get(t);if(i!==void 0)e=le[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return kh(e)}var t_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nd(n){return n.replace(t_,e_)}function e_(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function id(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function n_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===No?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===qu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===vi&&(t="SHADOWMAP_TYPE_VSM"),t}function i_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Br:case zr:t="ENVMAP_TYPE_CUBE";break;case Oo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function r_(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case zr:t="ENVMAP_MODE_REFRACTION";break}return t}function s_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Fo:t="ENVMAP_BLENDING_MULTIPLY";break;case ff:t="ENVMAP_BLENDING_MIX";break;case df:t="ENVMAP_BLENDING_ADD";break}return t}function o_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function a_(n,t,e,i){let r=n.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,c=n_(e),l=i_(e),u=r_(e),d=s_(e),p=o_(e),h=Zx(e),g=Jx(s),x=r.createProgram(),m,f,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wo).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wo).join(`
`),f.length>0&&(f+=`
`)):(m=[id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),f=[id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?le.tonemapping_pars_fragment:"",e.toneMapping!==Vi?qx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Xx("linearToOutputTexel",e.outputColorSpace),Yx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wo).join(`
`)),a=kh(a),a=td(a,e),a=ed(a,e),o=kh(o),o=td(o,e),o=ed(o,e),a=nd(a),o=nd(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let w=v+m+a,y=v+f+o,T=Kf(r,r.VERTEX_SHADER,w),E=Kf(r,r.FRAGMENT_SHADER,y);r.attachShader(x,T),r.attachShader(x,E),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function A(L){if(n.debug.checkShaderErrors){let F=r.getProgramInfoLog(x)||"",V=r.getShaderInfoLog(T)||"",X=r.getShaderInfoLog(E)||"",Y=F.trim(),Z=V.trim(),q=X.trim(),W=!0,ct=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,T,E);else{let pt=Qf(r,T,"vertex"),Pt=Qf(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+Y+`
`+pt+`
`+Pt)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(Z===""||q==="")&&(ct=!1);ct&&(L.diagnostics={runnable:W,programLog:Y,vertexShader:{log:Z,prefix:m},fragmentShader:{log:q,prefix:f}})}r.deleteShader(T),r.deleteShader(E),I=new Fs(r,x),b=$x(r,x)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(x,Vx)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=E,this}var c_=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Hh(t),e.set(t,i)),i}},Hh=class{constructor(t){this.id=c_++,this.code=t,this.usedTimes=0}};function l_(n,t,e,i,r,s,a){let o=new ho,c=new Vh,l=new Set,u=[],d=r.logarithmicDepthBuffer,p=r.vertexTextures,h=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,M,L,F,V){let X=F.fog,Y=V.geometry,Z=b.isMeshStandardMaterial?F.environment:null,q=(b.isMeshStandardMaterial?e:t).get(b.envMap||Z),W=q&&q.mapping===Oo?q.image.height:null,ct=g[b.type];b.precision!==null&&(h=r.getMaxPrecision(b.precision),h!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",h,"instead."));let pt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Pt=pt!==void 0?pt.length:0,ie=0;Y.morphAttributes.position!==void 0&&(ie=1),Y.morphAttributes.normal!==void 0&&(ie=2),Y.morphAttributes.color!==void 0&&(ie=3);let yt,Se,re,K;if(ct){let ve=Mi[ct];yt=ve.vertexShader,Se=ve.fragmentShader}else yt=b.vertexShader,Se=b.fragmentShader,c.update(b),re=c.getVertexShaderID(b),K=c.getFragmentShaderID(b);let Q=n.getRenderTarget(),vt=n.state.buffers.depth.getReversed(),Ot=V.isInstancedMesh===!0,Ct=V.isBatchedMesh===!0,jt=!!b.map,Ye=!!b.matcap,D=!!q,Ce=!!b.aoMap,Zt=!!b.lightMap,Wt=!!b.bumpMap,St=!!b.normalMap,me=!!b.displacementMap,Rt=!!b.emissiveMap,te=!!b.metalnessMap,Be=!!b.roughnessMap,Ve=b.anisotropy>0,C=b.clearcoat>0,_=b.dispersion>0,k=b.iridescence>0,$=b.sheen>0,nt=b.transmission>0,J=Ve&&!!b.anisotropyMap,Lt=C&&!!b.clearcoatMap,ot=C&&!!b.clearcoatNormalMap,Et=C&&!!b.clearcoatRoughnessMap,Nt=k&&!!b.iridescenceMap,st=k&&!!b.iridescenceThicknessMap,mt=$&&!!b.sheenColorMap,Gt=$&&!!b.sheenRoughnessMap,It=!!b.specularMap,ut=!!b.specularColorMap,zt=!!b.specularIntensityMap,U=nt&&!!b.transmissionMap,tt=nt&&!!b.thicknessMap,at=!!b.gradientMap,bt=!!b.alphaMap,rt=b.alphaTest>0,j=!!b.alphaHash,Tt=!!b.extensions,Xt=Vi;b.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Xt=n.toneMapping);let De={shaderID:ct,shaderType:b.type,shaderName:b.name,vertexShader:yt,fragmentShader:Se,defines:b.defines,customVertexShaderID:re,customFragmentShaderID:K,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:h,batching:Ct,batchingColor:Ct&&V._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&V.instanceColor!==null,instancingMorph:Ot&&V.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ar,alphaToCoverage:!!b.alphaToCoverage,map:jt,matcap:Ye,envMap:D,envMapMode:D&&q.mapping,envMapCubeUVHeight:W,aoMap:Ce,lightMap:Zt,bumpMap:Wt,normalMap:St,displacementMap:p&&me,emissiveMap:Rt,normalMapObjectSpace:St&&b.normalMapType===wf,normalMapTangentSpace:St&&b.normalMapType===Go,metalnessMap:te,roughnessMap:Be,anisotropy:Ve,anisotropyMap:J,clearcoat:C,clearcoatMap:Lt,clearcoatNormalMap:ot,clearcoatRoughnessMap:Et,dispersion:_,iridescence:k,iridescenceMap:Nt,iridescenceThicknessMap:st,sheen:$,sheenColorMap:mt,sheenRoughnessMap:Gt,specularMap:It,specularColorMap:ut,specularIntensityMap:zt,transmission:nt,transmissionMap:U,thicknessMap:tt,gradientMap:at,opaque:b.transparent===!1&&b.blending===Tr&&b.alphaToCoverage===!1,alphaMap:bt,alphaTest:rt,alphaHash:j,combine:b.combine,mapUv:jt&&x(b.map.channel),aoMapUv:Ce&&x(b.aoMap.channel),lightMapUv:Zt&&x(b.lightMap.channel),bumpMapUv:Wt&&x(b.bumpMap.channel),normalMapUv:St&&x(b.normalMap.channel),displacementMapUv:me&&x(b.displacementMap.channel),emissiveMapUv:Rt&&x(b.emissiveMap.channel),metalnessMapUv:te&&x(b.metalnessMap.channel),roughnessMapUv:Be&&x(b.roughnessMap.channel),anisotropyMapUv:J&&x(b.anisotropyMap.channel),clearcoatMapUv:Lt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ot&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:st&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&x(b.sheenRoughnessMap.channel),specularMapUv:It&&x(b.specularMap.channel),specularColorMapUv:ut&&x(b.specularColorMap.channel),specularIntensityMapUv:zt&&x(b.specularIntensityMap.channel),transmissionMapUv:U&&x(b.transmissionMap.channel),thicknessMapUv:tt&&x(b.thicknessMap.channel),alphaMapUv:bt&&x(b.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(St||Ve),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Y.attributes.uv&&(jt||bt),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:vt,skinning:V.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:ie,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xt,decodeVideoTexture:jt&&b.map.isVideoTexture===!0&&xe.getTransfer(b.map.colorSpace)===Ie,decodeVideoTextureEmissive:Rt&&b.emissiveMap.isVideoTexture===!0&&xe.getTransfer(b.emissiveMap.colorSpace)===Ie,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===$e,flipSided:b.side===cn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Tt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&b.extensions.multiDraw===!0||Ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function f(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)M.push(L),M.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(v(M,b),w(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function v(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function w(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){let M=g[b.type],L;if(M){let F=Mi[M];L=Nf.clone(F.uniforms)}else L=b.uniforms;return L}function T(b,M){let L;for(let F=0,V=u.length;F<V;F++){let X=u[F];if(X.cacheKey===M){L=X,++L.usedTimes;break}}return L===void 0&&(L=new a_(n,M,b,s),u.push(L)),L}function E(b){if(--b.usedTimes===0){let M=u.indexOf(b);u[M]=u[u.length-1],u.pop(),b.destroy()}}function A(b){c.remove(b)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:T,releaseProgram:E,releaseShaderCache:A,programs:u,dispose:I}}function h_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function u_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function rd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function sd(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function a(d,p,h,g,x,m){let f=n[t];return f===void 0?(f={id:d.id,object:d,geometry:p,material:h,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},n[t]=f):(f.id=d.id,f.object=d,f.geometry=p,f.material=h,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=x,f.group=m),t++,f}function o(d,p,h,g,x,m){let f=a(d,p,h,g,x,m);h.transmission>0?i.push(f):h.transparent===!0?r.push(f):e.push(f)}function c(d,p,h,g,x,m){let f=a(d,p,h,g,x,m);h.transmission>0?i.unshift(f):h.transparent===!0?r.unshift(f):e.unshift(f)}function l(d,p){e.length>1&&e.sort(d||u_),i.length>1&&i.sort(p||rd),r.length>1&&r.sort(p||rd)}function u(){for(let d=t,p=n.length;d<p;d++){let h=n[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:u,sort:l}}function f_(){let n=new WeakMap;function t(i,r){let s=n.get(i),a;return s===void 0?(a=new sd,n.set(i,[a])):r>=s.length?(a=new sd,s.push(a)):a=s[r],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function d_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Jt};break;case"SpotLight":e={position:new R,direction:new R,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new R,halfWidth:new R,halfHeight:new R};break}return n[t.id]=e,e}}}function p_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var m_=0;function g_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function x_(n){let t=new d_,e=p_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new R);let r=new R,s=new Ne,a=new Ne;function o(l){let u=0,d=0,p=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let h=0,g=0,x=0,m=0,f=0,v=0,w=0,y=0,T=0,E=0,A=0;l.sort(g_);for(let b=0,M=l.length;b<M;b++){let L=l[b],F=L.color,V=L.intensity,X=L.distance,Y=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=F.r*V,d+=F.g*V,p+=F.b*V;else if(L.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(L.sh.coefficients[Z],V);A++}else if(L.isDirectionalLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,W=e.get(L);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,i.directionalShadow[h]=W,i.directionalShadowMap[h]=Y,i.directionalShadowMatrix[h]=L.shadow.matrix,v++}i.directional[h]=Z,h++}else if(L.isSpotLight){let Z=t.get(L);Z.position.setFromMatrixPosition(L.matrixWorld),Z.color.copy(F).multiplyScalar(V),Z.distance=X,Z.coneCos=Math.cos(L.angle),Z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Z.decay=L.decay,i.spot[x]=Z;let q=L.shadow;if(L.map&&(i.spotLightMap[T]=L.map,T++,q.updateMatrices(L),L.castShadow&&E++),i.spotLightMatrix[x]=q.matrix,L.castShadow){let W=e.get(L);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=Y,y++}x++}else if(L.isRectAreaLight){let Z=t.get(L);Z.color.copy(F).multiplyScalar(V),Z.halfWidth.set(L.width*.5,0,0),Z.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=Z,m++}else if(L.isPointLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),Z.distance=L.distance,Z.decay=L.decay,L.castShadow){let q=L.shadow,W=e.get(L);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,W.shadowCameraNear=q.camera.near,W.shadowCameraFar=q.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=L.shadow.matrix,w++}i.point[g]=Z,g++}else if(L.isHemisphereLight){let Z=t.get(L);Z.skyColor.copy(L.color).multiplyScalar(V),Z.groundColor.copy(L.groundColor).multiplyScalar(V),i.hemi[f]=Z,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=p;let I=i.hash;(I.directionalLength!==h||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==f||I.numDirectionalShadows!==v||I.numPointShadows!==w||I.numSpotShadows!==y||I.numSpotMaps!==T||I.numLightProbes!==A)&&(i.directional.length=h,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=y+T-E,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,I.directionalLength=h,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=f,I.numDirectionalShadows=v,I.numPointShadows=w,I.numSpotShadows=y,I.numSpotMaps=T,I.numLightProbes=A,i.version=m_++)}function c(l,u){let d=0,p=0,h=0,g=0,x=0,m=u.matrixWorldInverse;for(let f=0,v=l.length;f<v;f++){let w=l[f];if(w.isDirectionalLight){let y=i.directional[d];y.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),d++}else if(w.isSpotLight){let y=i.spot[h];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),h++}else if(w.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(w.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){let y=i.point[p];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),p++}else if(w.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:i}}function od(n){let t=new x_(n),e=[],i=[];function r(u){l.camera=u,e.length=0,i.length=0}function s(u){e.push(u)}function a(u){i.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function __(n){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new od(n),t.set(r,[o])):s>=a.length?(o=new od(n),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var v_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y_=`uniform sampler2D shadow_pass;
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
}`;function M_(n,t,e){let i=new Ts,r=new xt,s=new xt,a=new Re,o=new ja({depthPacking:Sf}),c=new Qa,l={},u=e.maxTextureSize,d={[Ni]:cn,[cn]:Ni,[$e]:$e},p=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:v_,fragmentShader:y_}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let g=new Oe;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new fe(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=No;let f=this.type;this.render=function(E,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),F=n.state;F.setBlending(ki),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let V=f!==vi&&this.type===vi,X=f===vi&&this.type!==vi;for(let Y=0,Z=E.length;Y<Z;Y++){let q=E[Y],W=q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);let ct=W.getFrameExtents();if(r.multiply(ct),s.copy(W.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ct.x),r.x=s.x*ct.x,W.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ct.y),r.y=s.y*ct.y,W.mapSize.y=s.y)),W.map===null||V===!0||X===!0){let Pt=this.type!==vi?{minFilter:Cn,magFilter:Cn}:{};W.map!==null&&W.map.dispose(),W.map=new Xn(r.x,r.y,Pt),W.map.texture.name=q.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let pt=W.getViewportCount();for(let Pt=0;Pt<pt;Pt++){let ie=W.getViewport(Pt);a.set(s.x*ie.x,s.y*ie.y,s.x*ie.z,s.y*ie.w),F.viewport(a),W.updateMatrices(q,Pt),i=W.getFrustum(),y(A,I,W.camera,q,this.type)}W.isPointLightShadow!==!0&&this.type===vi&&v(W,I),W.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(b,M,L)};function v(E,A){let I=t.update(x);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Xn(r.x,r.y)),p.uniforms.shadow_pass.value=E.map.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,I,p,x,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,I,h,x,null)}function w(E,A,I,b){let M=null,L=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)M=L;else if(M=I.isPointLight===!0?c:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let F=M.uuid,V=A.uuid,X=l[F];X===void 0&&(X={},l[F]=X);let Y=X[V];Y===void 0&&(Y=M.clone(),X[V]=Y,A.addEventListener("dispose",T)),M=Y}if(M.visible=A.visible,M.wireframe=A.wireframe,b===vi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:d[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=n.properties.get(M);F.light=I}return M}function y(E,A,I,b,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===vi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let V=t.update(E),X=E.material;if(Array.isArray(X)){let Y=V.groups;for(let Z=0,q=Y.length;Z<q;Z++){let W=Y[Z],ct=X[W.materialIndex];if(ct&&ct.visible){let pt=w(E,ct,b,M);E.onBeforeShadow(n,E,A,I,V,pt,W),n.renderBufferDirect(I,null,V,pt,E,W),E.onAfterShadow(n,E,A,I,V,pt,W)}}}else if(X.visible){let Y=w(E,X,b,M);E.onBeforeShadow(n,E,A,I,V,Y,null),n.renderBufferDirect(I,null,V,Y,E,null),E.onAfterShadow(n,E,A,I,V,Y,null)}}let F=E.children;for(let V=0,X=F.length;V<X;V++)y(F[V],A,I,b,M)}function T(E){E.target.removeEventListener("dispose",T);for(let I in l){let b=l[I],M=E.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var b_={[uc]:fc,[dc]:gc,[pc]:xc,[Er]:mc,[fc]:uc,[gc]:dc,[xc]:pc,[mc]:Er};function S_(n,t){function e(){let U=!1,tt=new Re,at=null,bt=new Re(0,0,0,0);return{setMask:function(rt){at!==rt&&!U&&(n.colorMask(rt,rt,rt,rt),at=rt)},setLocked:function(rt){U=rt},setClear:function(rt,j,Tt,Xt,De){De===!0&&(rt*=Xt,j*=Xt,Tt*=Xt),tt.set(rt,j,Tt,Xt),bt.equals(tt)===!1&&(n.clearColor(rt,j,Tt,Xt),bt.copy(tt))},reset:function(){U=!1,at=null,bt.set(-1,0,0,0)}}}function i(){let U=!1,tt=!1,at=null,bt=null,rt=null;return{setReversed:function(j){if(tt!==j){let Tt=t.get("EXT_clip_control");j?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),tt=j;let Xt=rt;rt=null,this.setClear(Xt)}},getReversed:function(){return tt},setTest:function(j){j?Q(n.DEPTH_TEST):vt(n.DEPTH_TEST)},setMask:function(j){at!==j&&!U&&(n.depthMask(j),at=j)},setFunc:function(j){if(tt&&(j=b_[j]),bt!==j){switch(j){case uc:n.depthFunc(n.NEVER);break;case fc:n.depthFunc(n.ALWAYS);break;case dc:n.depthFunc(n.LESS);break;case Er:n.depthFunc(n.LEQUAL);break;case pc:n.depthFunc(n.EQUAL);break;case mc:n.depthFunc(n.GEQUAL);break;case gc:n.depthFunc(n.GREATER);break;case xc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}bt=j}},setLocked:function(j){U=j},setClear:function(j){rt!==j&&(tt&&(j=1-j),n.clearDepth(j),rt=j)},reset:function(){U=!1,at=null,bt=null,rt=null,tt=!1}}}function r(){let U=!1,tt=null,at=null,bt=null,rt=null,j=null,Tt=null,Xt=null,De=null;return{setTest:function(ve){U||(ve?Q(n.STENCIL_TEST):vt(n.STENCIL_TEST))},setMask:function(ve){tt!==ve&&!U&&(n.stencilMask(ve),tt=ve)},setFunc:function(ve,N,ft){(at!==ve||bt!==N||rt!==ft)&&(n.stencilFunc(ve,N,ft),at=ve,bt=N,rt=ft)},setOp:function(ve,N,ft){(j!==ve||Tt!==N||Xt!==ft)&&(n.stencilOp(ve,N,ft),j=ve,Tt=N,Xt=ft)},setLocked:function(ve){U=ve},setClear:function(ve){De!==ve&&(n.clearStencil(ve),De=ve)},reset:function(){U=!1,tt=null,at=null,bt=null,rt=null,j=null,Tt=null,Xt=null,De=null}}}let s=new e,a=new i,o=new r,c=new WeakMap,l=new WeakMap,u={},d={},p=new WeakMap,h=[],g=null,x=!1,m=null,f=null,v=null,w=null,y=null,T=null,E=null,A=new Jt(0,0,0),I=0,b=!1,M=null,L=null,F=null,V=null,X=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,q=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(W)[1]),Z=q>=1):W.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Z=q>=2);let ct=null,pt={},Pt=n.getParameter(n.SCISSOR_BOX),ie=n.getParameter(n.VIEWPORT),yt=new Re().fromArray(Pt),Se=new Re().fromArray(ie);function re(U,tt,at,bt){let rt=new Uint8Array(4),j=n.createTexture();n.bindTexture(U,j),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Tt=0;Tt<at;Tt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(tt,0,n.RGBA,1,1,bt,0,n.RGBA,n.UNSIGNED_BYTE,rt):n.texImage2D(tt+Tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,rt);return j}let K={};K[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(n.DEPTH_TEST),a.setFunc(Er),Wt(!1),St(uh),Q(n.CULL_FACE),Ce(ki);function Q(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function vt(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function Ot(U,tt){return d[U]!==tt?(n.bindFramebuffer(U,tt),d[U]=tt,U===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=tt),U===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=tt),!0):!1}function Ct(U,tt){let at=h,bt=!1;if(U){at=p.get(tt),at===void 0&&(at=[],p.set(tt,at));let rt=U.textures;if(at.length!==rt.length||at[0]!==n.COLOR_ATTACHMENT0){for(let j=0,Tt=rt.length;j<Tt;j++)at[j]=n.COLOR_ATTACHMENT0+j;at.length=rt.length,bt=!0}}else at[0]!==n.BACK&&(at[0]=n.BACK,bt=!0);bt&&n.drawBuffers(at)}function jt(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let Ye={[tr]:n.FUNC_ADD,[Zu]:n.FUNC_SUBTRACT,[Ju]:n.FUNC_REVERSE_SUBTRACT};Ye[$u]=n.MIN,Ye[Ku]=n.MAX;let D={[ju]:n.ZERO,[Qu]:n.ONE,[tf]:n.SRC_COLOR,[Ia]:n.SRC_ALPHA,[af]:n.SRC_ALPHA_SATURATE,[sf]:n.DST_COLOR,[nf]:n.DST_ALPHA,[ef]:n.ONE_MINUS_SRC_COLOR,[Pa]:n.ONE_MINUS_SRC_ALPHA,[of]:n.ONE_MINUS_DST_COLOR,[rf]:n.ONE_MINUS_DST_ALPHA,[cf]:n.CONSTANT_COLOR,[lf]:n.ONE_MINUS_CONSTANT_COLOR,[hf]:n.CONSTANT_ALPHA,[uf]:n.ONE_MINUS_CONSTANT_ALPHA};function Ce(U,tt,at,bt,rt,j,Tt,Xt,De,ve){if(U===ki){x===!0&&(vt(n.BLEND),x=!1);return}if(x===!1&&(Q(n.BLEND),x=!0),U!==Yu){if(U!==m||ve!==b){if((f!==tr||y!==tr)&&(n.blendEquation(n.FUNC_ADD),f=tr,y=tr),ve)switch(U){case Tr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Or:n.blendFunc(n.ONE,n.ONE);break;case fh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Or:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case fh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,w=null,T=null,E=null,A.set(0,0,0),I=0,m=U,b=ve}return}rt=rt||tt,j=j||at,Tt=Tt||bt,(tt!==f||rt!==y)&&(n.blendEquationSeparate(Ye[tt],Ye[rt]),f=tt,y=rt),(at!==v||bt!==w||j!==T||Tt!==E)&&(n.blendFuncSeparate(D[at],D[bt],D[j],D[Tt]),v=at,w=bt,T=j,E=Tt),(Xt.equals(A)===!1||De!==I)&&(n.blendColor(Xt.r,Xt.g,Xt.b,De),A.copy(Xt),I=De),m=U,b=!1}function Zt(U,tt){U.side===$e?vt(n.CULL_FACE):Q(n.CULL_FACE);let at=U.side===cn;tt&&(at=!at),Wt(at),U.blending===Tr&&U.transparent===!1?Ce(ki):Ce(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);let bt=U.stencilWrite;o.setTest(bt),bt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Rt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(U){M!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),M=U)}function St(U){U!==Wu?(Q(n.CULL_FACE),U!==L&&(U===uh?n.cullFace(n.BACK):U===Xu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):vt(n.CULL_FACE),L=U}function me(U){U!==F&&(Z&&n.lineWidth(U),F=U)}function Rt(U,tt,at){U?(Q(n.POLYGON_OFFSET_FILL),(V!==tt||X!==at)&&(n.polygonOffset(tt,at),V=tt,X=at)):vt(n.POLYGON_OFFSET_FILL)}function te(U){U?Q(n.SCISSOR_TEST):vt(n.SCISSOR_TEST)}function Be(U){U===void 0&&(U=n.TEXTURE0+Y-1),ct!==U&&(n.activeTexture(U),ct=U)}function Ve(U,tt,at){at===void 0&&(ct===null?at=n.TEXTURE0+Y-1:at=ct);let bt=pt[at];bt===void 0&&(bt={type:void 0,texture:void 0},pt[at]=bt),(bt.type!==U||bt.texture!==tt)&&(ct!==at&&(n.activeTexture(at),ct=at),n.bindTexture(U,tt||K[U]),bt.type=U,bt.texture=tt)}function C(){let U=pt[ct];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function _(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Nt(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(U){yt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),yt.copy(U))}function Gt(U){Se.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Se.copy(U))}function It(U,tt){let at=l.get(tt);at===void 0&&(at=new WeakMap,l.set(tt,at));let bt=at.get(U);bt===void 0&&(bt=n.getUniformBlockIndex(tt,U.name),at.set(U,bt))}function ut(U,tt){let bt=l.get(tt).get(U);c.get(tt)!==bt&&(n.uniformBlockBinding(tt,bt,U.__bindingPointIndex),c.set(tt,bt))}function zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ct=null,pt={},d={},p=new WeakMap,h=[],g=null,x=!1,m=null,f=null,v=null,w=null,y=null,T=null,E=null,A=new Jt(0,0,0),I=0,b=!1,M=null,L=null,F=null,V=null,X=null,yt.set(0,0,n.canvas.width,n.canvas.height),Se.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Q,disable:vt,bindFramebuffer:Ot,drawBuffers:Ct,useProgram:jt,setBlending:Ce,setMaterial:Zt,setFlipSided:Wt,setCullFace:St,setLineWidth:me,setPolygonOffset:Rt,setScissorTest:te,activeTexture:Be,bindTexture:Ve,unbindTexture:C,compressedTexImage2D:_,compressedTexImage3D:k,texImage2D:Nt,texImage3D:st,updateUBOMapping:It,uniformBlockBinding:ut,texStorage2D:ot,texStorage3D:Et,texSubImage2D:$,texSubImage3D:nt,compressedTexSubImage2D:J,compressedTexSubImage3D:Lt,scissor:mt,viewport:Gt,reset:zt}}function w_(n,t,e,i,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xt,u=new WeakMap,d,p=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,_){return h?new OffscreenCanvas(C,_):ys("canvas")}function x(C,_,k){let $=1,nt=Ve(C);if((nt.width>k||nt.height>k)&&($=k/Math.max(nt.width,nt.height)),$<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let J=Math.floor($*nt.width),Lt=Math.floor($*nt.height);d===void 0&&(d=g(J,Lt));let ot=_?g(J,Lt):d;return ot.width=J,ot.height=Lt,ot.getContext("2d").drawImage(C,0,0,J,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+J+"x"+Lt+")."),ot}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),C;return C}function m(C){return C.generateMipmaps}function f(C){n.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(C,_,k,$,nt=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let J=_;if(_===n.RED&&(k===n.FLOAT&&(J=n.R32F),k===n.HALF_FLOAT&&(J=n.R16F),k===n.UNSIGNED_BYTE&&(J=n.R8)),_===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.R8UI),k===n.UNSIGNED_SHORT&&(J=n.R16UI),k===n.UNSIGNED_INT&&(J=n.R32UI),k===n.BYTE&&(J=n.R8I),k===n.SHORT&&(J=n.R16I),k===n.INT&&(J=n.R32I)),_===n.RG&&(k===n.FLOAT&&(J=n.RG32F),k===n.HALF_FLOAT&&(J=n.RG16F),k===n.UNSIGNED_BYTE&&(J=n.RG8)),_===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RG8UI),k===n.UNSIGNED_SHORT&&(J=n.RG16UI),k===n.UNSIGNED_INT&&(J=n.RG32UI),k===n.BYTE&&(J=n.RG8I),k===n.SHORT&&(J=n.RG16I),k===n.INT&&(J=n.RG32I)),_===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RGB8UI),k===n.UNSIGNED_SHORT&&(J=n.RGB16UI),k===n.UNSIGNED_INT&&(J=n.RGB32UI),k===n.BYTE&&(J=n.RGB8I),k===n.SHORT&&(J=n.RGB16I),k===n.INT&&(J=n.RGB32I)),_===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),k===n.UNSIGNED_INT&&(J=n.RGBA32UI),k===n.BYTE&&(J=n.RGBA8I),k===n.SHORT&&(J=n.RGBA16I),k===n.INT&&(J=n.RGBA32I)),_===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),_===n.RGBA){let Lt=nt?ao:xe.getTransfer($);k===n.FLOAT&&(J=n.RGBA32F),k===n.HALF_FLOAT&&(J=n.RGBA16F),k===n.UNSIGNED_BYTE&&(J=Lt===Ie?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(C,_){let k;return C?_===null||_===sr||_===Ds?k=n.DEPTH24_STENCIL8:_===yi?k=n.DEPTH32F_STENCIL8:_===Ps&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===sr||_===Ds?k=n.DEPTH_COMPONENT24:_===yi?k=n.DEPTH_COMPONENT32F:_===Ps&&(k=n.DEPTH_COMPONENT16),k}function T(C,_){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Cn&&C.minFilter!==Mn?Math.log2(Math.max(_.width,_.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?_.mipmaps.length:1}function E(C){let _=C.target;_.removeEventListener("dispose",E),I(_),_.isVideoTexture&&u.delete(_)}function A(C){let _=C.target;_.removeEventListener("dispose",A),M(_)}function I(C){let _=i.get(C);if(_.__webglInit===void 0)return;let k=C.source,$=p.get(k);if($){let nt=$[_.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&b(C),Object.keys($).length===0&&p.delete(k)}i.remove(C)}function b(C){let _=i.get(C);n.deleteTexture(_.__webglTexture);let k=C.source,$=p.get(k);delete $[_.__cacheKey],a.memory.textures--}function M(C){let _=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(_.__webglFramebuffer[$]))for(let nt=0;nt<_.__webglFramebuffer[$].length;nt++)n.deleteFramebuffer(_.__webglFramebuffer[$][nt]);else n.deleteFramebuffer(_.__webglFramebuffer[$]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[$])}else{if(Array.isArray(_.__webglFramebuffer))for(let $=0;$<_.__webglFramebuffer.length;$++)n.deleteFramebuffer(_.__webglFramebuffer[$]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let $=0;$<_.__webglColorRenderbuffer.length;$++)_.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[$]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let k=C.textures;for(let $=0,nt=k.length;$<nt;$++){let J=i.get(k[$]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),a.memory.textures--),i.remove(k[$])}i.remove(C)}let L=0;function F(){L=0}function V(){let C=L;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),L+=1,C}function X(C){let _=[];return _.push(C.wrapS),_.push(C.wrapT),_.push(C.wrapR||0),_.push(C.magFilter),_.push(C.minFilter),_.push(C.anisotropy),_.push(C.internalFormat),_.push(C.format),_.push(C.type),_.push(C.generateMipmaps),_.push(C.premultiplyAlpha),_.push(C.flipY),_.push(C.unpackAlignment),_.push(C.colorSpace),_.join()}function Y(C,_){let k=i.get(C);if(C.isVideoTexture&&te(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let $=C.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(k,C,_);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+_)}function Z(C,_){let k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){K(k,C,_);return}e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+_)}function q(C,_){let k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){K(k,C,_);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+_)}function W(C,_){let k=i.get(C);if(C.version>0&&k.__version!==C.version){Q(k,C,_);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+_)}let ct={[mi]:n.REPEAT,[ji]:n.CLAMP_TO_EDGE,[Da]:n.MIRRORED_REPEAT},pt={[Cn]:n.NEAREST,[Mf]:n.NEAREST_MIPMAP_NEAREST,[Bo]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[yc]:n.LINEAR_MIPMAP_NEAREST,[Jn]:n.LINEAR_MIPMAP_LINEAR},Pt={[Tf]:n.NEVER,[Pf]:n.ALWAYS,[Ef]:n.LESS,[Sh]:n.LEQUAL,[Af]:n.EQUAL,[If]:n.GEQUAL,[Cf]:n.GREATER,[Rf]:n.NOTEQUAL};function ie(C,_){if(_.type===yi&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Mn||_.magFilter===yc||_.magFilter===Bo||_.magFilter===Jn||_.minFilter===Mn||_.minFilter===yc||_.minFilter===Bo||_.minFilter===Jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ct[_.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ct[_.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ct[_.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,pt[_.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,pt[_.minFilter]),_.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Pt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Cn||_.minFilter!==Bo&&_.minFilter!==Jn||_.type===yi&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function yt(C,_){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,_.addEventListener("dispose",E));let $=_.source,nt=p.get($);nt===void 0&&(nt={},p.set($,nt));let J=X(_);if(J!==C.__cacheKey){nt[J]===void 0&&(nt[J]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),nt[J].usedTimes++;let Lt=nt[C.__cacheKey];Lt!==void 0&&(nt[C.__cacheKey].usedTimes--,Lt.usedTimes===0&&b(_)),C.__cacheKey=J,C.__webglTexture=nt[J].texture}return k}function Se(C,_,k){return Math.floor(Math.floor(C/k)/_)}function re(C,_,k,$){let J=C.updateRanges;if(J.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,k,$,_.data);else{J.sort((st,mt)=>st.start-mt.start);let Lt=0;for(let st=1;st<J.length;st++){let mt=J[Lt],Gt=J[st],It=mt.start+mt.count,ut=Se(Gt.start,_.width,4),zt=Se(mt.start,_.width,4);Gt.start<=It+1&&ut===zt&&Se(Gt.start+Gt.count-1,_.width,4)===ut?mt.count=Math.max(mt.count,Gt.start+Gt.count-mt.start):(++Lt,J[Lt]=Gt)}J.length=Lt+1;let ot=n.getParameter(n.UNPACK_ROW_LENGTH),Et=n.getParameter(n.UNPACK_SKIP_PIXELS),Nt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let st=0,mt=J.length;st<mt;st++){let Gt=J[st],It=Math.floor(Gt.start/4),ut=Math.ceil(Gt.count/4),zt=It%_.width,U=Math.floor(It/_.width),tt=ut,at=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,zt),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),e.texSubImage2D(n.TEXTURE_2D,0,zt,U,tt,at,k,$,_.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ot),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Et),n.pixelStorei(n.UNPACK_SKIP_ROWS,Nt)}}function K(C,_,k){let $=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&($=n.TEXTURE_3D);let nt=yt(C,_),J=_.source;e.bindTexture($,C.__webglTexture,n.TEXTURE0+k);let Lt=i.get(J);if(J.version!==Lt.__version||nt===!0){e.activeTexture(n.TEXTURE0+k);let ot=xe.getPrimaries(xe.workingColorSpace),Et=_.colorSpace===Hi?null:xe.getPrimaries(_.colorSpace),Nt=_.colorSpace===Hi||ot===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let st=x(_.image,!1,r.maxTextureSize);st=Be(_,st);let mt=s.convert(_.format,_.colorSpace),Gt=s.convert(_.type),It=w(_.internalFormat,mt,Gt,_.colorSpace,_.isVideoTexture);ie($,_);let ut,zt=_.mipmaps,U=_.isVideoTexture!==!0,tt=Lt.__version===void 0||nt===!0,at=J.dataReady,bt=T(_,st);if(_.isDepthTexture)It=y(_.format===Ls,_.type),tt&&(U?e.texStorage2D(n.TEXTURE_2D,1,It,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,It,st.width,st.height,0,mt,Gt,null));else if(_.isDataTexture)if(zt.length>0){U&&tt&&e.texStorage2D(n.TEXTURE_2D,bt,It,zt[0].width,zt[0].height);for(let rt=0,j=zt.length;rt<j;rt++)ut=zt[rt],U?at&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,ut.width,ut.height,mt,Gt,ut.data):e.texImage2D(n.TEXTURE_2D,rt,It,ut.width,ut.height,0,mt,Gt,ut.data);_.generateMipmaps=!1}else U?(tt&&e.texStorage2D(n.TEXTURE_2D,bt,It,st.width,st.height),at&&re(_,st,mt,Gt)):e.texImage2D(n.TEXTURE_2D,0,It,st.width,st.height,0,mt,Gt,st.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){U&&tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,It,zt[0].width,zt[0].height,st.depth);for(let rt=0,j=zt.length;rt<j;rt++)if(ut=zt[rt],_.format!==$n)if(mt!==null)if(U){if(at)if(_.layerUpdates.size>0){let Tt=Ih(ut.width,ut.height,_.format,_.type);for(let Xt of _.layerUpdates){let De=ut.data.subarray(Xt*Tt/ut.data.BYTES_PER_ELEMENT,(Xt+1)*Tt/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,Xt,ut.width,ut.height,1,mt,De)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,ut.width,ut.height,st.depth,mt,ut.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,It,ut.width,ut.height,st.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?at&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,ut.width,ut.height,st.depth,mt,Gt,ut.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,It,ut.width,ut.height,st.depth,0,mt,Gt,ut.data)}else{U&&tt&&e.texStorage2D(n.TEXTURE_2D,bt,It,zt[0].width,zt[0].height);for(let rt=0,j=zt.length;rt<j;rt++)ut=zt[rt],_.format!==$n?mt!==null?U?at&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,ut.width,ut.height,mt,ut.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,It,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?at&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,ut.width,ut.height,mt,Gt,ut.data):e.texImage2D(n.TEXTURE_2D,rt,It,ut.width,ut.height,0,mt,Gt,ut.data)}else if(_.isDataArrayTexture)if(U){if(tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,It,st.width,st.height,st.depth),at)if(_.layerUpdates.size>0){let rt=Ih(st.width,st.height,_.format,_.type);for(let j of _.layerUpdates){let Tt=st.data.subarray(j*rt/st.data.BYTES_PER_ELEMENT,(j+1)*rt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,st.width,st.height,1,mt,Gt,Tt)}_.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,mt,Gt,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,It,st.width,st.height,st.depth,0,mt,Gt,st.data);else if(_.isData3DTexture)U?(tt&&e.texStorage3D(n.TEXTURE_3D,bt,It,st.width,st.height,st.depth),at&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,mt,Gt,st.data)):e.texImage3D(n.TEXTURE_3D,0,It,st.width,st.height,st.depth,0,mt,Gt,st.data);else if(_.isFramebufferTexture){if(tt)if(U)e.texStorage2D(n.TEXTURE_2D,bt,It,st.width,st.height);else{let rt=st.width,j=st.height;for(let Tt=0;Tt<bt;Tt++)e.texImage2D(n.TEXTURE_2D,Tt,It,rt,j,0,mt,Gt,null),rt>>=1,j>>=1}}else if(zt.length>0){if(U&&tt){let rt=Ve(zt[0]);e.texStorage2D(n.TEXTURE_2D,bt,It,rt.width,rt.height)}for(let rt=0,j=zt.length;rt<j;rt++)ut=zt[rt],U?at&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,mt,Gt,ut):e.texImage2D(n.TEXTURE_2D,rt,It,mt,Gt,ut);_.generateMipmaps=!1}else if(U){if(tt){let rt=Ve(st);e.texStorage2D(n.TEXTURE_2D,bt,It,rt.width,rt.height)}at&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,Gt,st)}else e.texImage2D(n.TEXTURE_2D,0,It,mt,Gt,st);m(_)&&f($),Lt.__version=J.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function Q(C,_,k){if(_.image.length!==6)return;let $=yt(C,_),nt=_.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+k);let J=i.get(nt);if(nt.version!==J.__version||$===!0){e.activeTexture(n.TEXTURE0+k);let Lt=xe.getPrimaries(xe.workingColorSpace),ot=_.colorSpace===Hi?null:xe.getPrimaries(_.colorSpace),Et=_.colorSpace===Hi||Lt===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Nt=_.isCompressedTexture||_.image[0].isCompressedTexture,st=_.image[0]&&_.image[0].isDataTexture,mt=[];for(let j=0;j<6;j++)!Nt&&!st?mt[j]=x(_.image[j],!0,r.maxCubemapSize):mt[j]=st?_.image[j].image:_.image[j],mt[j]=Be(_,mt[j]);let Gt=mt[0],It=s.convert(_.format,_.colorSpace),ut=s.convert(_.type),zt=w(_.internalFormat,It,ut,_.colorSpace),U=_.isVideoTexture!==!0,tt=J.__version===void 0||$===!0,at=nt.dataReady,bt=T(_,Gt);ie(n.TEXTURE_CUBE_MAP,_);let rt;if(Nt){U&&tt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,zt,Gt.width,Gt.height);for(let j=0;j<6;j++){rt=mt[j].mipmaps;for(let Tt=0;Tt<rt.length;Tt++){let Xt=rt[Tt];_.format!==$n?It!==null?U?at&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt,0,0,Xt.width,Xt.height,It,Xt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt,zt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt,0,0,Xt.width,Xt.height,It,ut,Xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt,zt,Xt.width,Xt.height,0,It,ut,Xt.data)}}}else{if(rt=_.mipmaps,U&&tt){rt.length>0&&bt++;let j=Ve(mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,zt,j.width,j.height)}for(let j=0;j<6;j++)if(st){U?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,mt[j].width,mt[j].height,It,ut,mt[j].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,zt,mt[j].width,mt[j].height,0,It,ut,mt[j].data);for(let Tt=0;Tt<rt.length;Tt++){let De=rt[Tt].image[j].image;U?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt+1,0,0,De.width,De.height,It,ut,De.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt+1,zt,De.width,De.height,0,It,ut,De.data)}}else{U?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,It,ut,mt[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,zt,It,ut,mt[j]);for(let Tt=0;Tt<rt.length;Tt++){let Xt=rt[Tt];U?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt+1,0,0,It,ut,Xt.image[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt+1,zt,It,ut,Xt.image[j])}}}m(_)&&f(n.TEXTURE_CUBE_MAP),J.__version=nt.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function vt(C,_,k,$,nt,J){let Lt=s.convert(k.format,k.colorSpace),ot=s.convert(k.type),Et=w(k.internalFormat,Lt,ot,k.colorSpace),Nt=i.get(_),st=i.get(k);if(st.__renderTarget=_,!Nt.__hasExternalTextures){let mt=Math.max(1,_.width>>J),Gt=Math.max(1,_.height>>J);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,J,Et,mt,Gt,_.depth,0,Lt,ot,null):e.texImage2D(nt,J,Et,mt,Gt,0,Lt,ot,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),Rt(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,nt,st.__webglTexture,0,me(_)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,nt,st.__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ot(C,_,k){if(n.bindRenderbuffer(n.RENDERBUFFER,C),_.depthBuffer){let $=_.depthTexture,nt=$&&$.isDepthTexture?$.type:null,J=y(_.stencilBuffer,nt),Lt=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=me(_);Rt(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot,J,_.width,_.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,J,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,J,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,C)}else{let $=_.textures;for(let nt=0;nt<$.length;nt++){let J=$[nt],Lt=s.convert(J.format,J.colorSpace),ot=s.convert(J.type),Et=w(J.internalFormat,Lt,ot,J.colorSpace),Nt=me(_);k&&Rt(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt,Et,_.width,_.height):Rt(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt,Et,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Et,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ct(C,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(_.depthTexture);$.__renderTarget=_,(!$.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Y(_.depthTexture,0);let nt=$.__webglTexture,J=me(_);if(_.depthTexture.format===vs)Rt(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(_.depthTexture.format===Ls)Rt(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function jt(C){let _=i.get(C),k=C.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==C.depthTexture){let $=C.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),$){let nt=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,$.removeEventListener("dispose",nt)};$.addEventListener("dispose",nt),_.__depthDisposeCallback=nt}_.__boundDepthTexture=$}if(C.depthTexture&&!_.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let $=C.texture.mipmaps;$&&$.length>0?Ct(_.__webglFramebuffer[0],C):Ct(_.__webglFramebuffer,C)}else if(k){_.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[$]),_.__webglDepthbuffer[$]===void 0)_.__webglDepthbuffer[$]=n.createRenderbuffer(),Ot(_.__webglDepthbuffer[$],C,!1);else{let nt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=_.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,J)}}else{let $=C.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Ot(_.__webglDepthbuffer,C,!1);else{let nt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,J)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(C,_,k){let $=i.get(C);_!==void 0&&vt($.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&jt(C)}function D(C){let _=C.texture,k=i.get(C),$=i.get(_);C.addEventListener("dispose",A);let nt=C.textures,J=C.isWebGLCubeRenderTarget===!0,Lt=nt.length>1;if(Lt||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=_.version,a.memory.textures++),J){k.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer[ot]=[];for(let Et=0;Et<_.mipmaps.length;Et++)k.__webglFramebuffer[ot][Et]=n.createFramebuffer()}else k.__webglFramebuffer[ot]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer=[];for(let ot=0;ot<_.mipmaps.length;ot++)k.__webglFramebuffer[ot]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let ot=0,Et=nt.length;ot<Et;ot++){let Nt=i.get(nt[ot]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&Rt(C)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ot=0;ot<nt.length;ot++){let Et=nt[ot];k.__webglColorRenderbuffer[ot]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[ot]);let Nt=s.convert(Et.format,Et.colorSpace),st=s.convert(Et.type),mt=w(Et.internalFormat,Nt,st,Et.colorSpace,C.isXRRenderTarget===!0),Gt=me(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt,mt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,k.__webglColorRenderbuffer[ot])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Ot(k.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),ie(n.TEXTURE_CUBE_MAP,_);for(let ot=0;ot<6;ot++)if(_.mipmaps&&_.mipmaps.length>0)for(let Et=0;Et<_.mipmaps.length;Et++)vt(k.__webglFramebuffer[ot][Et],C,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Et);else vt(k.__webglFramebuffer[ot],C,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);m(_)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let ot=0,Et=nt.length;ot<Et;ot++){let Nt=nt[ot],st=i.get(Nt),mt=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(mt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,st.__webglTexture),ie(mt,Nt),vt(k.__webglFramebuffer,C,Nt,n.COLOR_ATTACHMENT0+ot,mt,0),m(Nt)&&f(mt)}e.unbindTexture()}else{let ot=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ot=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ot,$.__webglTexture),ie(ot,_),_.mipmaps&&_.mipmaps.length>0)for(let Et=0;Et<_.mipmaps.length;Et++)vt(k.__webglFramebuffer[Et],C,_,n.COLOR_ATTACHMENT0,ot,Et);else vt(k.__webglFramebuffer,C,_,n.COLOR_ATTACHMENT0,ot,0);m(_)&&f(ot),e.unbindTexture()}C.depthBuffer&&jt(C)}function Ce(C){let _=C.textures;for(let k=0,$=_.length;k<$;k++){let nt=_[k];if(m(nt)){let J=v(C),Lt=i.get(nt).__webglTexture;e.bindTexture(J,Lt),f(J),e.unbindTexture()}}}let Zt=[],Wt=[];function St(C){if(C.samples>0){if(Rt(C)===!1){let _=C.textures,k=C.width,$=C.height,nt=n.COLOR_BUFFER_BIT,J=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(C),ot=_.length>1;if(ot)for(let Nt=0;Nt<_.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);let Et=C.texture.mipmaps;Et&&Et.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Nt=0;Nt<_.length;Nt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),ot){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Nt]);let st=i.get(_[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,k,$,0,0,k,$,nt,n.NEAREST),c===!0&&(Zt.length=0,Wt.length=0,Zt.push(n.COLOR_ATTACHMENT0+Nt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Zt.push(J),Wt.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Wt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Zt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ot)for(let Nt=0;Nt<_.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Nt]);let st=i.get(_[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,st,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let _=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function me(C){return Math.min(r.maxSamples,C.samples)}function Rt(C){let _=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function te(C){let _=a.render.frame;u.get(C)!==_&&(u.set(C,_),C.update())}function Be(C,_){let k=C.colorSpace,$=C.format,nt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==Ar&&k!==Hi&&(xe.getTransfer(k)===Ie?($!==$n||nt!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),_}function Ve(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=F,this.setTexture2D=Y,this.setTexture2DArray=Z,this.setTexture3D=q,this.setTextureCube=W,this.rebindTextures=Ye,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Ce,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Rt}function T_(n,t){function e(i,r=Hi){let s,a=xe.getTransfer(r);if(i===Bn)return n.UNSIGNED_BYTE;if(i===bc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Sc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===xh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_h)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===mh)return n.BYTE;if(i===gh)return n.SHORT;if(i===Ps)return n.UNSIGNED_SHORT;if(i===Mc)return n.INT;if(i===sr)return n.UNSIGNED_INT;if(i===yi)return n.FLOAT;if(i===or)return n.HALF_FLOAT;if(i===vh)return n.ALPHA;if(i===yh)return n.RGB;if(i===$n)return n.RGBA;if(i===vs)return n.DEPTH_COMPONENT;if(i===Ls)return n.DEPTH_STENCIL;if(i===Mh)return n.RED;if(i===wc)return n.RED_INTEGER;if(i===bh)return n.RG;if(i===Tc)return n.RG_INTEGER;if(i===Ec)return n.RGBA_INTEGER;if(i===zo||i===ko||i===Vo||i===Ho)if(a===Ie)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===zo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===zo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ko)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ho)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ac||i===Cc||i===Rc||i===Ic)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ac)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Cc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ic)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pc||i===Dc||i===Lc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Pc||i===Dc)return a===Ie?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Lc)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Uc||i===Nc||i===Fc||i===Oc||i===Bc||i===zc||i===kc||i===Vc||i===Hc||i===Gc||i===Wc||i===Xc||i===qc||i===Yc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Uc)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nc)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fc)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Oc)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bc)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zc)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kc)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vc)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hc)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gc)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wc)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xc)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===qc)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yc)return a===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zc||i===Jc||i===$c)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Zc)return a===Ie?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$c)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kc||i===jc||i===Qc||i===tl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Kc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===jc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Qc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ds?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var E_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A_=`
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

}`,Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Mo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Je({vertexShader:E_,fragmentShader:A_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new Ge(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends Fi{constructor(t,e){super();let i=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,p=null,h=null,g=null,x=typeof XRWebGLBinding<"u",m=new Gh,f={},v=e.getContextAttributes(),w=null,y=null,T=[],E=[],A=new xt,I=null,b=new an;b.viewport=new Re;let M=new an;M.viewport=new Re;let L=[b,M],F=new hc,V=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Q=T[K];return Q===void 0&&(Q=new Ss,T[K]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(K){let Q=T[K];return Q===void 0&&(Q=new Ss,T[K]=Q),Q.getGripSpace()},this.getHand=function(K){let Q=T[K];return Q===void 0&&(Q=new Ss,T[K]=Q),Q.getHandSpace()};function Y(K){let Q=E.indexOf(K.inputSource);if(Q===-1)return;let vt=T[Q];vt!==void 0&&(vt.update(K.inputSource,K.frame,l||a),vt.dispatchEvent({type:K.type,data:K.inputSource}))}function Z(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",Z),r.removeEventListener("inputsourceschange",q);for(let K=0;K<T.length;K++){let Q=E[K];Q!==null&&(E[K]=null,T[K].disconnect(Q))}V=null,X=null,m.reset();for(let K in f)delete f[K];t.setRenderTarget(w),h=null,p=null,d=null,r=null,y=null,re.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,e)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(w=t.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",Z),r.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Ot=null,Ct=null;v.depth&&(Ct=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=v.stencil?Ls:vs,Ot=v.stencil?Ds:sr);let jt={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:s};d=this.getBinding(),p=d.createProjectionLayer(jt),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new Xn(p.textureWidth,p.textureHeight,{format:$n,type:Bn,depthTexture:new Dr(p.textureWidth,p.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let vt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,e,vt),r.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Xn(h.framebufferWidth,h.framebufferHeight,{format:$n,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(K){for(let Q=0;Q<K.removed.length;Q++){let vt=K.removed[Q],Ot=E.indexOf(vt);Ot>=0&&(E[Ot]=null,T[Ot].disconnect(vt))}for(let Q=0;Q<K.added.length;Q++){let vt=K.added[Q],Ot=E.indexOf(vt);if(Ot===-1){for(let jt=0;jt<T.length;jt++)if(jt>=E.length){E.push(vt),Ot=jt;break}else if(E[jt]===null){E[jt]=vt,Ot=jt;break}if(Ot===-1)break}let Ct=T[Ot];Ct&&Ct.connect(vt)}}let W=new R,ct=new R;function pt(K,Q,vt){W.setFromMatrixPosition(Q.matrixWorld),ct.setFromMatrixPosition(vt.matrixWorld);let Ot=W.distanceTo(ct),Ct=Q.projectionMatrix.elements,jt=vt.projectionMatrix.elements,Ye=Ct[14]/(Ct[10]-1),D=Ct[14]/(Ct[10]+1),Ce=(Ct[9]+1)/Ct[5],Zt=(Ct[9]-1)/Ct[5],Wt=(Ct[8]-1)/Ct[0],St=(jt[8]+1)/jt[0],me=Ye*Wt,Rt=Ye*St,te=Ot/(-Wt+St),Be=te*-Wt;if(Q.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Be),K.translateZ(te),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ct[10]===-1)K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Ve=Ye+te,C=D+te,_=me-Be,k=Rt+(Ot-Be),$=Ce*D/C*Ve,nt=Zt*D/C*Ve;K.projectionMatrix.makePerspective(_,k,$,nt,Ve,C),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Pt(K,Q){Q===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Q.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let Q=K.near,vt=K.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),F.near=M.near=b.near=Q,F.far=M.far=b.far=vt,(V!==F.near||X!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),V=F.near,X=F.far),F.layers.mask=K.layers.mask|6,b.layers.mask=F.layers.mask&3,M.layers.mask=F.layers.mask&5;let Ot=K.parent,Ct=F.cameras;Pt(F,Ot);for(let jt=0;jt<Ct.length;jt++)Pt(Ct[jt],Ot);Ct.length===2?pt(F,b,M):F.projectionMatrix.copy(b.projectionMatrix),ie(K,F,Ot)};function ie(K,Q,vt){vt===null?K.matrix.copy(Q.matrixWorld):(K.matrix.copy(vt.matrixWorld),K.matrix.invert(),K.matrix.multiply(Q.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Na*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(p===null&&h===null))return c},this.setFoveation=function(K){c=K,p!==null&&(p.fixedFoveation=K),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(K){return f[K]};let yt=null;function Se(K,Q){if(u=Q.getViewerPose(l||a),g=Q,u!==null){let vt=u.views;h!==null&&(t.setRenderTargetFramebuffer(y,h.framebuffer),t.setRenderTarget(y));let Ot=!1;vt.length!==F.cameras.length&&(F.cameras.length=0,Ot=!0);for(let D=0;D<vt.length;D++){let Ce=vt[D],Zt=null;if(h!==null)Zt=h.getViewport(Ce);else{let St=d.getViewSubImage(p,Ce);Zt=St.viewport,D===0&&(t.setRenderTargetTextures(y,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(y))}let Wt=L[D];Wt===void 0&&(Wt=new an,Wt.layers.enable(D),Wt.viewport=new Re,L[D]=Wt),Wt.matrix.fromArray(Ce.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Ce.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),D===0&&(F.matrix.copy(Wt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ot===!0&&F.cameras.push(Wt)}let Ct=r.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let D=d.getDepthInformation(vt[0]);D&&D.isValid&&D.texture&&m.init(D,r.renderState)}if(Ct&&Ct.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let D=0;D<vt.length;D++){let Ce=vt[D].camera;if(Ce){let Zt=f[Ce];Zt||(Zt=new Mo,f[Ce]=Zt);let Wt=d.getCameraImage(Ce);Zt.sourceTexture=Wt}}}}for(let vt=0;vt<T.length;vt++){let Ot=E[vt],Ct=T[vt];Ot!==null&&Ct!==void 0&&Ct.update(Ot,Q,l||a)}yt&&yt(K,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}let re=new ad;re.setAnimationLoop(Se),this.setAnimationLoop=function(K){yt=K},this.dispose=function(){}}},Hr=new Fn,C_=new Ne;function R_(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Eh(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,v,w,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),d(m,f)):f.isMeshPhongMaterial?(s(m,f),u(m,f)):f.isMeshStandardMaterial?(s(m,f),p(m,f),f.isMeshPhysicalMaterial&&h(m,f,y)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),x(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,v,w):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===cn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===cn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let v=t.get(f),w=v.envMap,y=v.envMapRotation;w&&(m.envMap.value=w,Hr.copy(y),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),m.envMapRotation.value.setFromMatrix4(C_.makeRotationFromEuler(Hr)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,v,w){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=w*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function h(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===cn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let v=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function I_(n,t,e,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,w){let y=w.program;i.uniformBlockBinding(v,y)}function l(v,w){let y=r[v.id];y===void 0&&(g(v),y=u(v),r[v.id]=y,v.addEventListener("dispose",m));let T=w.program;i.updateUBOMapping(v,T);let E=t.render.frame;s[v.id]!==E&&(p(v),s[v.id]=E)}function u(v){let w=d();v.__bindingPointIndex=w;let y=n.createBuffer(),T=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,T,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,y),y}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){let w=r[v.id],y=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let E=0,A=y.length;E<A;E++){let I=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,M=I.length;b<M;b++){let L=I[b];if(h(L,E,b,T)===!0){let F=L.__offset,V=Array.isArray(L.value)?L.value:[L.value],X=0;for(let Y=0;Y<V.length;Y++){let Z=V[Y],q=x(Z);typeof Z=="number"||typeof Z=="boolean"?(L.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,F+X,L.__data)):Z.isMatrix3?(L.__data[0]=Z.elements[0],L.__data[1]=Z.elements[1],L.__data[2]=Z.elements[2],L.__data[3]=0,L.__data[4]=Z.elements[3],L.__data[5]=Z.elements[4],L.__data[6]=Z.elements[5],L.__data[7]=0,L.__data[8]=Z.elements[6],L.__data[9]=Z.elements[7],L.__data[10]=Z.elements[8],L.__data[11]=0):(Z.toArray(L.__data,X),X+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,w,y,T){let E=v.value,A=w+"_"+y;if(T[A]===void 0)return typeof E=="number"||typeof E=="boolean"?T[A]=E:T[A]=E.clone(),!0;{let I=T[A];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return T[A]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function g(v){let w=v.uniforms,y=0,T=16;for(let A=0,I=w.length;A<I;A++){let b=Array.isArray(w[A])?w[A]:[w[A]];for(let M=0,L=b.length;M<L;M++){let F=b[M],V=Array.isArray(F.value)?F.value:[F.value];for(let X=0,Y=V.length;X<Y;X++){let Z=V[X],q=x(Z),W=y%T,ct=W%q.boundary,pt=W+ct;y+=ct,pt!==0&&T-pt<q.storage&&(y+=T-pt),F.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=q.storage}}}let E=y%T;return E>0&&(y+=T-E),v.__size=y,v.__cache={},this}function x(v){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),w}function m(v){let w=v.target;w.removeEventListener("dispose",m);let y=a.indexOf(w.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function f(){for(let v in r)n.deleteBuffer(r[v]);a=[],r={},s={}}return{bind:c,update:l,dispose:f}}var sl=class{constructor(t={}){let{canvas:e=Df(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,v=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=dn;let E=0,A=0,I=null,b=-1,M=null,L=new Re,F=new Re,V=null,X=new Jt(0),Y=0,Z=e.width,q=e.height,W=1,ct=null,pt=null,Pt=new Re(0,0,Z,q),ie=new Re(0,0,Z,q),yt=!1,Se=new Ts,re=!1,K=!1,Q=new Ne,vt=new R,Ot=new Re,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function Ye(){return I===null?W:1}let D=i;function Ce(S,O){return e.getContext(S,O)}try{let S={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",rt,!1),D===null){let O="webgl2";if(D=Ce(O,S),D===null)throw Ce(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Zt,Wt,St,me,Rt,te,Be,Ve,C,_,k,$,nt,J,Lt,ot,Et,Nt,st,mt,Gt,It,ut,zt;function U(){Zt=new Zg(D),Zt.init(),It=new T_(D,Zt),Wt=new Vg(D,Zt,t,It),St=new S_(D,Zt),Wt.reversedDepthBuffer&&p&&St.buffers.depth.setReversed(!0),me=new Kg(D),Rt=new h_,te=new w_(D,Zt,St,Rt,Wt,It,me),Be=new Gg(y),Ve=new Yg(y),C=new i0(D),ut=new zg(D,C),_=new Jg(D,C,me,ut),k=new Qg(D,_,C,me),st=new jg(D,Wt,te),ot=new Hg(Rt),$=new l_(y,Be,Ve,Zt,Wt,ut,ot),nt=new R_(y,Rt),J=new f_,Lt=new __(Zt),Nt=new Bg(y,Be,Ve,St,k,h,c),Et=new M_(y,k,Wt),zt=new I_(D,me,Wt,St),mt=new kg(D,Zt,me),Gt=new $g(D,Zt,me),me.programs=$.programs,y.capabilities=Wt,y.extensions=Zt,y.properties=Rt,y.renderLists=J,y.shadowMap=Et,y.state=St,y.info=me}U();let tt=new Wh(y,D);this.xr=tt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let S=Zt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Zt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(S){S!==void 0&&(W=S,this.setSize(Z,q,!1))},this.getSize=function(S){return S.set(Z,q)},this.setSize=function(S,O,G=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=S,q=O,e.width=Math.floor(S*W),e.height=Math.floor(O*W),G===!0&&(e.style.width=S+"px",e.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(Z*W,q*W).floor()},this.setDrawingBufferSize=function(S,O,G){Z=S,q=O,W=G,e.width=Math.floor(S*G),e.height=Math.floor(O*G),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(Pt)},this.setViewport=function(S,O,G,H){S.isVector4?Pt.set(S.x,S.y,S.z,S.w):Pt.set(S,O,G,H),St.viewport(L.copy(Pt).multiplyScalar(W).round())},this.getScissor=function(S){return S.copy(ie)},this.setScissor=function(S,O,G,H){S.isVector4?ie.set(S.x,S.y,S.z,S.w):ie.set(S,O,G,H),St.scissor(F.copy(ie).multiplyScalar(W).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(S){St.setScissorTest(yt=S)},this.setOpaqueSort=function(S){ct=S},this.setTransparentSort=function(S){pt=S},this.getClearColor=function(S){return S.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,G=!0){let H=0;if(S){let z=!1;if(I!==null){let it=I.texture.format;z=it===Ec||it===Tc||it===wc}if(z){let it=I.texture.type,gt=it===Bn||it===sr||it===Ps||it===Ds||it===bc||it===Sc,At=Nt.getClearColor(),wt=Nt.getClearAlpha(),Ht=At.r,Yt=At.g,Ft=At.b;gt?(g[0]=Ht,g[1]=Yt,g[2]=Ft,g[3]=wt,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Ht,x[1]=Yt,x[2]=Ft,x[3]=wt,D.clearBufferiv(D.COLOR,0,x))}else H|=D.COLOR_BUFFER_BIT}O&&(H|=D.DEPTH_BUFFER_BIT),G&&(H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),Nt.dispose(),J.dispose(),Lt.dispose(),Rt.dispose(),Be.dispose(),Ve.dispose(),k.dispose(),ut.dispose(),zt.dispose(),$.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",ft),tt.removeEventListener("sessionend",we),Qt.stop()};function at(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let S=me.autoReset,O=Et.enabled,G=Et.autoUpdate,H=Et.needsUpdate,z=Et.type;U(),me.autoReset=S,Et.enabled=O,Et.autoUpdate=G,Et.needsUpdate=H,Et.type=z}function rt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function j(S){let O=S.target;O.removeEventListener("dispose",j),Tt(O)}function Tt(S){Xt(S),Rt.remove(S)}function Xt(S){let O=Rt.get(S).programs;O!==void 0&&(O.forEach(function(G){$.releaseProgram(G)}),S.isShaderMaterial&&$.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,G,H,z,it){O===null&&(O=Ct);let gt=z.isMesh&&z.matrixWorld.determinant()<0,At=wl(S,O,G,H,z);St.setMaterial(H,gt);let wt=G.index,Ht=1;if(H.wireframe===!0){if(wt=_.getWireframeAttribute(G),wt===void 0)return;Ht=2}let Yt=G.drawRange,Ft=G.attributes.position,se=Yt.start*Ht,Me=(Yt.start+Yt.count)*Ht;it!==null&&(se=Math.max(se,it.start*Ht),Me=Math.min(Me,(it.start+it.count)*Ht)),wt!==null?(se=Math.max(se,0),Me=Math.min(Me,wt.count)):Ft!=null&&(se=Math.max(se,0),Me=Math.min(Me,Ft.count));let He=Me-se;if(He<0||He===1/0)return;ut.setup(z,H,At,G,wt);let ge,ce=mt;if(wt!==null&&(ge=C.get(wt),ce=Gt,ce.setIndex(ge)),z.isMesh)H.wireframe===!0?(St.setLineWidth(H.wireframeLinewidth*Ye()),ce.setMode(D.LINES)):ce.setMode(D.TRIANGLES);else if(z.isLine){let B=H.linewidth;B===void 0&&(B=1),St.setLineWidth(B*Ye()),z.isLineSegments?ce.setMode(D.LINES):z.isLineLoop?ce.setMode(D.LINE_LOOP):ce.setMode(D.LINE_STRIP)}else z.isPoints?ce.setMode(D.POINTS):z.isSprite&&ce.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Ms("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Zt.get("WEBGL_multi_draw"))ce.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let B=z._multiDrawStarts,et=z._multiDrawCounts,Mt=z._multiDrawCount,oe=wt?C.get(wt).bytesPerElement:1,pe=Rt.get(H).currentProgram.getUniforms();for(let Ze=0;Ze<Mt;Ze++)pe.setValue(D,"_gl_DrawID",Ze),ce.render(B[Ze]/oe,et[Ze])}else if(z.isInstancedMesh)ce.renderInstances(se,He,z.count);else if(G.isInstancedBufferGeometry){let B=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,et=Math.min(G.instanceCount,B);ce.renderInstances(se,He,et)}else ce.render(se,He)};function De(S,O,G){S.transparent===!0&&S.side===$e&&S.forceSinglePass===!1?(S.side=cn,S.needsUpdate=!0,Tn(S,O,G),S.side=Ni,S.needsUpdate=!0,Tn(S,O,G),S.side=$e):Tn(S,O,G)}this.compile=function(S,O,G=null){G===null&&(G=S),f=Lt.get(G),f.init(O),w.push(f),G.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),S!==G&&S.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),f.setupLights();let H=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let it=z.material;if(it)if(Array.isArray(it))for(let gt=0;gt<it.length;gt++){let At=it[gt];De(At,G,z),H.add(At)}else De(it,G,z),H.add(it)}),f=w.pop(),H},this.compileAsync=function(S,O,G=null){let H=this.compile(S,O,G);return new Promise(z=>{function it(){if(H.forEach(function(gt){Rt.get(gt).currentProgram.isReady()&&H.delete(gt)}),H.size===0){z(S);return}setTimeout(it,10)}Zt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let ve=null;function N(S){ve&&ve(S)}function ft(){Qt.stop()}function we(){Qt.start()}let Qt=new ad;Qt.setAnimationLoop(N),typeof self<"u"&&Qt.setContext(self),this.setAnimationLoop=function(S){ve=S,tt.setAnimationLoop(S),S===null?Qt.stop():Qt.start()},tt.addEventListener("sessionstart",ft),tt.addEventListener("sessionend",we),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(O),O=tt.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,O,I),f=Lt.get(S,w.length),f.init(O),w.push(f),Q.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Se.setFromProjectionMatrix(Q,oi,O.reversedDepth),K=this.localClippingEnabled,re=ot.init(this.clippingPlanes,K),m=J.get(S,v.length),m.init(),v.push(m),tt.enabled===!0&&tt.isPresenting===!0){let it=y.xr.getDepthSensingMesh();it!==null&&lt(it,O,-1/0,y.sortObjects)}lt(S,O,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ct,pt),jt=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,jt&&Nt.addToRenderList(m,S),this.info.render.frame++,re===!0&&ot.beginShadows();let G=f.state.shadowsArray;Et.render(G,S,O),re===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,z=m.transmissive;if(f.setupLights(),O.isArrayCamera){let it=O.cameras;if(z.length>0)for(let gt=0,At=it.length;gt<At;gt++){let wt=it[gt];qt(H,z,S,wt)}jt&&Nt.render(S);for(let gt=0,At=it.length;gt<At;gt++){let wt=it[gt];$t(m,S,wt,wt.viewport)}}else z.length>0&&qt(H,z,S,O),jt&&Nt.render(S),$t(m,S,O);I!==null&&A===0&&(te.updateMultisampleRenderTarget(I),te.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(y,S,O),ut.resetDefaultState(),b=-1,M=null,w.pop(),w.length>0?(f=w[w.length-1],re===!0&&ot.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function lt(S,O,G,H){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Se.intersectsSprite(S)){H&&Ot.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Q);let gt=k.update(S),At=S.material;At.visible&&m.push(S,gt,At,G,Ot.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Se.intersectsObject(S))){let gt=k.update(S),At=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ot.copy(S.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ot.copy(gt.boundingSphere.center)),Ot.applyMatrix4(S.matrixWorld).applyMatrix4(Q)),Array.isArray(At)){let wt=gt.groups;for(let Ht=0,Yt=wt.length;Ht<Yt;Ht++){let Ft=wt[Ht],se=At[Ft.materialIndex];se&&se.visible&&m.push(S,gt,se,G,Ot.z,Ft)}}else At.visible&&m.push(S,gt,At,G,Ot.z,null)}}let it=S.children;for(let gt=0,At=it.length;gt<At;gt++)lt(it[gt],O,G,H)}function $t(S,O,G,H){let z=S.opaque,it=S.transmissive,gt=S.transparent;f.setupLightsView(G),re===!0&&ot.setGlobalState(y.clippingPlanes,G),H&&St.viewport(L.copy(H)),z.length>0&&ze(z,O,G),it.length>0&&ze(it,O,G),gt.length>0&&ze(gt,O,G),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function qt(S,O,G,H){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[H.id]===void 0&&(f.state.transmissionRenderTarget[H.id]=new Xn(1,1,{generateMipmaps:!0,type:Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float")?or:Bn,minFilter:Jn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));let it=f.state.transmissionRenderTarget[H.id],gt=H.viewport||L;it.setSize(gt.z*y.transmissionResolutionScale,gt.w*y.transmissionResolutionScale);let At=y.getRenderTarget(),wt=y.getActiveCubeFace(),Ht=y.getActiveMipmapLevel();y.setRenderTarget(it),y.getClearColor(X),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),jt&&Nt.render(G);let Yt=y.toneMapping;y.toneMapping=Vi;let Ft=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),f.setupLightsView(H),re===!0&&ot.setGlobalState(y.clippingPlanes,H),ze(S,G,H),te.updateMultisampleRenderTarget(it),te.updateRenderTargetMipmap(it),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Me=0,He=O.length;Me<He;Me++){let ge=O[Me],ce=ge.object,B=ge.geometry,et=ge.material,Mt=ge.group;if(et.side===$e&&ce.layers.test(H.layers)){let oe=et.side;et.side=cn,et.needsUpdate=!0,Dn(ce,G,H,B,et,Mt),et.side=oe,et.needsUpdate=!0,se=!0}}se===!0&&(te.updateMultisampleRenderTarget(it),te.updateRenderTargetMipmap(it))}y.setRenderTarget(At,wt,Ht),y.setClearColor(X,Y),Ft!==void 0&&(H.viewport=Ft),y.toneMapping=Yt}function ze(S,O,G){let H=O.isScene===!0?O.overrideMaterial:null;for(let z=0,it=S.length;z<it;z++){let gt=S[z],At=gt.object,wt=gt.geometry,Ht=gt.group,Yt=gt.material;Yt.allowOverride===!0&&H!==null&&(Yt=H),At.layers.test(G.layers)&&Dn(At,O,G,wt,Yt,Ht)}}function Dn(S,O,G,H,z,it){S.onBeforeRender(y,O,G,H,z,it),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(y,O,G,H,S,it),z.transparent===!0&&z.side===$e&&z.forceSinglePass===!1?(z.side=cn,z.needsUpdate=!0,y.renderBufferDirect(G,O,H,z,S,it),z.side=Ni,z.needsUpdate=!0,y.renderBufferDirect(G,O,H,z,S,it),z.side=$e):y.renderBufferDirect(G,O,H,z,S,it),S.onAfterRender(y,O,G,H,z,it)}function Tn(S,O,G){O.isScene!==!0&&(O=Ct);let H=Rt.get(S),z=f.state.lights,it=f.state.shadowsArray,gt=z.state.version,At=$.getParameters(S,z.state,it,O,G),wt=$.getProgramCacheKey(At),Ht=H.programs;H.environment=S.isMeshStandardMaterial?O.environment:null,H.fog=O.fog,H.envMap=(S.isMeshStandardMaterial?Ve:Be).get(S.envMap||H.environment),H.envMapRotation=H.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,Ht===void 0&&(S.addEventListener("dispose",j),Ht=new Map,H.programs=Ht);let Yt=Ht.get(wt);if(Yt!==void 0){if(H.currentProgram===Yt&&H.lightsStateVersion===gt)return na(S,At),Yt}else At.uniforms=$.getUniforms(S),S.onBeforeCompile(At,y),Yt=$.acquireProgram(At,wt),Ht.set(wt,Yt),H.uniforms=At.uniforms;let Ft=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ft.clippingPlanes=ot.uniform),na(S,At),H.needsLights=ni(S),H.lightsStateVersion=gt,H.needsLights&&(Ft.ambientLightColor.value=z.state.ambient,Ft.lightProbe.value=z.state.probe,Ft.directionalLights.value=z.state.directional,Ft.directionalLightShadows.value=z.state.directionalShadow,Ft.spotLights.value=z.state.spot,Ft.spotLightShadows.value=z.state.spotShadow,Ft.rectAreaLights.value=z.state.rectArea,Ft.ltc_1.value=z.state.rectAreaLTC1,Ft.ltc_2.value=z.state.rectAreaLTC2,Ft.pointLights.value=z.state.point,Ft.pointLightShadows.value=z.state.pointShadow,Ft.hemisphereLights.value=z.state.hemi,Ft.directionalShadowMap.value=z.state.directionalShadowMap,Ft.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ft.spotShadowMap.value=z.state.spotShadowMap,Ft.spotLightMatrix.value=z.state.spotLightMatrix,Ft.spotLightMap.value=z.state.spotLightMap,Ft.pointShadowMap.value=z.state.pointShadowMap,Ft.pointShadowMatrix.value=z.state.pointShadowMatrix),H.currentProgram=Yt,H.uniformsList=null,Yt}function Ys(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=Fs.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function na(S,O){let G=Rt.get(S);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function wl(S,O,G,H,z){O.isScene!==!0&&(O=Ct),te.resetTextureUnits();let it=O.fog,gt=H.isMeshStandardMaterial?O.environment:null,At=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ar,wt=(H.isMeshStandardMaterial?Ve:Be).get(H.envMap||gt),Ht=H.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Yt=!!G.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ft=!!G.morphAttributes.position,se=!!G.morphAttributes.normal,Me=!!G.morphAttributes.color,He=Vi;H.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(He=y.toneMapping);let ge=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ce=ge!==void 0?ge.length:0,B=Rt.get(H),et=f.state.lights;if(re===!0&&(K===!0||S!==M)){let vn=S===M&&H.id===b;ot.setState(H,S,vn)}let Mt=!1;H.version===B.__version?(B.needsLights&&B.lightsStateVersion!==et.state.version||B.outputColorSpace!==At||z.isBatchedMesh&&B.batching===!1||!z.isBatchedMesh&&B.batching===!0||z.isBatchedMesh&&B.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&B.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&B.instancing===!1||!z.isInstancedMesh&&B.instancing===!0||z.isSkinnedMesh&&B.skinning===!1||!z.isSkinnedMesh&&B.skinning===!0||z.isInstancedMesh&&B.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&B.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&B.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&B.instancingMorph===!1&&z.morphTexture!==null||B.envMap!==wt||H.fog===!0&&B.fog!==it||B.numClippingPlanes!==void 0&&(B.numClippingPlanes!==ot.numPlanes||B.numIntersection!==ot.numIntersection)||B.vertexAlphas!==Ht||B.vertexTangents!==Yt||B.morphTargets!==Ft||B.morphNormals!==se||B.morphColors!==Me||B.toneMapping!==He||B.morphTargetsCount!==ce)&&(Mt=!0):(Mt=!0,B.__version=H.version);let oe=B.currentProgram;Mt===!0&&(oe=Tn(H,O,z));let pe=!1,Ze=!1,Ln=!1,Fe=oe.getUniforms(),Vn=B.uniforms;if(St.useProgram(oe.program)&&(pe=!0,Ze=!0,Ln=!0),H.id!==b&&(b=H.id,Ze=!0),pe||M!==S){St.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Fe.setValue(D,"projectionMatrix",S.projectionMatrix),Fe.setValue(D,"viewMatrix",S.matrixWorldInverse);let En=Fe.map.cameraPosition;En!==void 0&&En.setValue(D,vt.setFromMatrixPosition(S.matrixWorld)),Wt.logarithmicDepthBuffer&&Fe.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Fe.setValue(D,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,Ze=!0,Ln=!0)}if(z.isSkinnedMesh){Fe.setOptional(D,z,"bindMatrix"),Fe.setOptional(D,z,"bindMatrixInverse");let vn=z.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),Fe.setValue(D,"boneTexture",vn.boneTexture,te))}z.isBatchedMesh&&(Fe.setOptional(D,z,"batchingTexture"),Fe.setValue(D,"batchingTexture",z._matricesTexture,te),Fe.setOptional(D,z,"batchingIdTexture"),Fe.setValue(D,"batchingIdTexture",z._indirectTexture,te),Fe.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&Fe.setValue(D,"batchingColorTexture",z._colorsTexture,te));let Hn=G.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&st.update(z,G,oe),(Ze||B.receiveShadow!==z.receiveShadow)&&(B.receiveShadow=z.receiveShadow,Fe.setValue(D,"receiveShadow",z.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Vn.envMap.value=wt,Vn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&O.environment!==null&&(Vn.envMapIntensity.value=O.environmentIntensity),Ze&&(Fe.setValue(D,"toneMappingExposure",y.toneMappingExposure),B.needsLights&&xr(Vn,Ln),it&&H.fog===!0&&nt.refreshFogUniforms(Vn,it),nt.refreshMaterialUniforms(Vn,H,W,q,f.state.transmissionRenderTarget[S.id]),Fs.upload(D,Ys(B),Vn,te)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Fs.upload(D,Ys(B),Vn,te),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Fe.setValue(D,"center",z.center),Fe.setValue(D,"modelViewMatrix",z.modelViewMatrix),Fe.setValue(D,"normalMatrix",z.normalMatrix),Fe.setValue(D,"modelMatrix",z.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let vn=H.uniformsGroups;for(let En=0,El=vn.length;En<El;En++){let vr=vn[En];zt.update(vr,oe),zt.bind(vr,oe)}}return oe}function xr(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function ni(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,O,G){let H=Rt.get(S);H.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Rt.get(S.texture).__webglTexture=O,Rt.get(S.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:G,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,O){let G=Rt.get(S);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0};let Tl=D.createFramebuffer();this.setRenderTarget=function(S,O=0,G=0){I=S,E=O,A=G;let H=!0,z=null,it=!1,gt=!1;if(S){let wt=Rt.get(S);if(wt.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(D.FRAMEBUFFER,null),H=!1;else if(wt.__webglFramebuffer===void 0)te.setupRenderTarget(S);else if(wt.__hasExternalTextures)te.rebindTextures(S,Rt.get(S.texture).__webglTexture,Rt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ft=S.depthTexture;if(wt.__boundDepthTexture!==Ft){if(Ft!==null&&Rt.has(Ft)&&(S.width!==Ft.image.width||S.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(S)}}let Ht=S.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(gt=!0);let Yt=Rt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Yt[O])?z=Yt[O][G]:z=Yt[O],it=!0):S.samples>0&&te.useMultisampledRTT(S)===!1?z=Rt.get(S).__webglMultisampledFramebuffer:Array.isArray(Yt)?z=Yt[G]:z=Yt,L.copy(S.viewport),F.copy(S.scissor),V=S.scissorTest}else L.copy(Pt).multiplyScalar(W).floor(),F.copy(ie).multiplyScalar(W).floor(),V=yt;if(G!==0&&(z=Tl),St.bindFramebuffer(D.FRAMEBUFFER,z)&&H&&St.drawBuffers(S,z),St.viewport(L),St.scissor(F),St.setScissorTest(V),it){let wt=Rt.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,wt.__webglTexture,G)}else if(gt){let wt=O;for(let Ht=0;Ht<S.textures.length;Ht++){let Yt=Rt.get(S.textures[Ht]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ht,Yt.__webglTexture,G,wt)}}else if(S!==null&&G!==0){let wt=Rt.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,wt.__webglTexture,G)}b=-1},this.readRenderTargetPixels=function(S,O,G,H,z,it,gt,At=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Rt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&gt!==void 0&&(wt=wt[gt]),wt){St.bindFramebuffer(D.FRAMEBUFFER,wt);try{let Ht=S.textures[At],Yt=Ht.format,Ft=Ht.type;if(!Wt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-H&&G>=0&&G<=S.height-z&&(S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+At),D.readPixels(O,G,H,z,It.convert(Yt),It.convert(Ft),it))}finally{let Ht=I!==null?Rt.get(I).__webglFramebuffer:null;St.bindFramebuffer(D.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(S,O,G,H,z,it,gt,At=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Rt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&gt!==void 0&&(wt=wt[gt]),wt)if(O>=0&&O<=S.width-H&&G>=0&&G<=S.height-z){St.bindFramebuffer(D.FRAMEBUFFER,wt);let Ht=S.textures[At],Yt=Ht.format,Ft=Ht.type;if(!Wt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let se=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,se),D.bufferData(D.PIXEL_PACK_BUFFER,it.byteLength,D.STREAM_READ),S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+At),D.readPixels(O,G,H,z,It.convert(Yt),It.convert(Ft),0);let Me=I!==null?Rt.get(I).__webglFramebuffer:null;St.bindFramebuffer(D.FRAMEBUFFER,Me);let He=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Lf(D,He,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,se),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,it),D.deleteBuffer(se),D.deleteSync(He),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,O=null,G=0){let H=Math.pow(2,-G),z=Math.floor(S.image.width*H),it=Math.floor(S.image.height*H),gt=O!==null?O.x:0,At=O!==null?O.y:0;te.setTexture2D(S,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,gt,At,z,it),St.unbindTexture()};let ts=D.createFramebuffer(),_r=D.createFramebuffer();this.copyTextureToTexture=function(S,O,G=null,H=null,z=0,it=null){it===null&&(z!==0?(Ms("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=z,z=0):it=0);let gt,At,wt,Ht,Yt,Ft,se,Me,He,ge=S.isCompressedTexture?S.mipmaps[it]:S.image;if(G!==null)gt=G.max.x-G.min.x,At=G.max.y-G.min.y,wt=G.isBox3?G.max.z-G.min.z:1,Ht=G.min.x,Yt=G.min.y,Ft=G.isBox3?G.min.z:0;else{let Hn=Math.pow(2,-z);gt=Math.floor(ge.width*Hn),At=Math.floor(ge.height*Hn),S.isDataArrayTexture?wt=ge.depth:S.isData3DTexture?wt=Math.floor(ge.depth*Hn):wt=1,Ht=0,Yt=0,Ft=0}H!==null?(se=H.x,Me=H.y,He=H.z):(se=0,Me=0,He=0);let ce=It.convert(O.format),B=It.convert(O.type),et;O.isData3DTexture?(te.setTexture3D(O,0),et=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(te.setTexture2DArray(O,0),et=D.TEXTURE_2D_ARRAY):(te.setTexture2D(O,0),et=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);let Mt=D.getParameter(D.UNPACK_ROW_LENGTH),oe=D.getParameter(D.UNPACK_IMAGE_HEIGHT),pe=D.getParameter(D.UNPACK_SKIP_PIXELS),Ze=D.getParameter(D.UNPACK_SKIP_ROWS),Ln=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ge.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ge.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ht),D.pixelStorei(D.UNPACK_SKIP_ROWS,Yt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ft);let Fe=S.isDataArrayTexture||S.isData3DTexture,Vn=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){let Hn=Rt.get(S),vn=Rt.get(O),En=Rt.get(Hn.__renderTarget),El=Rt.get(vn.__renderTarget);St.bindFramebuffer(D.READ_FRAMEBUFFER,En.__webglFramebuffer),St.bindFramebuffer(D.DRAW_FRAMEBUFFER,El.__webglFramebuffer);for(let vr=0;vr<wt;vr++)Fe&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rt.get(S).__webglTexture,z,Ft+vr),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Rt.get(O).__webglTexture,it,He+vr)),D.blitFramebuffer(Ht,Yt,gt,At,se,Me,gt,At,D.DEPTH_BUFFER_BIT,D.NEAREST);St.bindFramebuffer(D.READ_FRAMEBUFFER,null),St.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||S.isRenderTargetTexture||Rt.has(S)){let Hn=Rt.get(S),vn=Rt.get(O);St.bindFramebuffer(D.READ_FRAMEBUFFER,ts),St.bindFramebuffer(D.DRAW_FRAMEBUFFER,_r);for(let En=0;En<wt;En++)Fe?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Hn.__webglTexture,z,Ft+En):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Hn.__webglTexture,z),Vn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vn.__webglTexture,it,He+En):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,vn.__webglTexture,it),z!==0?D.blitFramebuffer(Ht,Yt,gt,At,se,Me,gt,At,D.COLOR_BUFFER_BIT,D.NEAREST):Vn?D.copyTexSubImage3D(et,it,se,Me,He+En,Ht,Yt,gt,At):D.copyTexSubImage2D(et,it,se,Me,Ht,Yt,gt,At);St.bindFramebuffer(D.READ_FRAMEBUFFER,null),St.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Vn?S.isDataTexture||S.isData3DTexture?D.texSubImage3D(et,it,se,Me,He,gt,At,wt,ce,B,ge.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(et,it,se,Me,He,gt,At,wt,ce,ge.data):D.texSubImage3D(et,it,se,Me,He,gt,At,wt,ce,B,ge):S.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,it,se,Me,gt,At,ce,B,ge.data):S.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,it,se,Me,ge.width,ge.height,ce,ge.data):D.texSubImage2D(D.TEXTURE_2D,it,se,Me,gt,At,ce,B,ge);D.pixelStorei(D.UNPACK_ROW_LENGTH,Mt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,oe),D.pixelStorei(D.UNPACK_SKIP_PIXELS,pe),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ze),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ln),it===0&&O.generateMipmaps&&D.generateMipmap(et),St.unbindTexture()},this.initRenderTarget=function(S){Rt.get(S).__webglFramebuffer===void 0&&te.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?te.setTextureCube(S,0):S.isData3DTexture?te.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?te.setTexture2DArray(S,0):te.setTexture2D(S,0),St.unbindTexture()},this.resetState=function(){E=0,A=0,I=null,St.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};function fd(n,t){let e=new Ir,i=new Fr(-1,1,1,-1,0,1),r=!t&&n.extensions.has("EXT_color_buffer_float"),s=new Xn(1,1,{type:r?or:Bn,depthTexture:new Dr(1,1),samples:t||matchMedia("(pointer: coarse)").matches?0:2}),a=new xt,o={colorTex:{value:s.texture},depthTex:{value:s.depthTexture},px:{value:new xt},lens:{value:new xt},focus:{value:0},punch:{value:0}},c=new Je({depthTest:!1,depthWrite:!1,uniforms:o,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
    varying vec2 coord;
    uniform sampler2D colorTex,depthTex;
    uniform vec2 px,lens;
    uniform float focus,punch;
    float depthAt(vec2 p){
      return lens.x*lens.y/(lens.y-texture2D(depthTex,p).x*(lens.y-lens.x));
    }
    void main(){
      vec2 p=coord,uv=p-.5;
      float z=depthAt(p);
      float coc=focus*smoothstep(1.47,3.1,z);
      float radius=clamp(.19/z,.006,.032);
      vec2 aspect=vec2(px.x/px.y,1.);
      float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
      vec2 spiral=vec2(cos(noise*6.28),sin(noise*6.28));
      vec3 center=texture2D(colorTex,p).rgb,halo=vec3(0.),blur=vec3(0.);
      float occ=0.,weight=0.;
      for(int i=0;i<12;i++){
        float r=(float(i)+.5)/12.;
        spiral=mat2(-.737,.676,-.676,-.737)*spiral;
        vec2 off=aspect*spiral*sqrt(r);
        float delta=z-depthAt(p+off*radius);
        occ+=smoothstep(.009,.105,delta)*(1.-smoothstep(.18,.92,delta));
        vec2 sampleUv=p+off*(.014+.012*punch);
        vec3 c=min(vec3(2.2),texture2D(colorTex,sampleUv).rgb);
        halo+=max(vec3(0.),c-.49);
        if(coc>.0){
          float w=smoothstep(1.37,1.65,depthAt(sampleUv));
          blur+=w*c;
          weight+=w;
        }
      }
      vec3 light=mix(center,blur/max(1.,weight),coc*.94);
      light*=1.-.068*occ*(1.-smoothstep(12.,40.,z))*(1.-.74*focus);
      light+=halo*(.036+.04*punch);
      // Cool bounced skylight and a soft shoulder for sunlit stone and fire.
      light*=vec3(1.06,1.035,1.);
      light+=vec3(.002,.004,.009)*(1.-smoothstep(.01,.21,light.g));
      light=pow(max(vec3(0.),light),vec3(1.085))*1.24;
      light=light/(1.+.37*light);
      light*=1.-.67*dot(uv,uv);
      gl_FragColor=vec4(light,1.);
      #include <colorspace_fragment>
    }`});return e.add(new fe(new Ge(2,2),c)),(l,u,d,p)=>{n.getDrawingBufferSize(a),(s.width!==a.x||s.height!==a.y)&&s.setSize(a.x,a.y),o.px.value.set(1/a.x,1/a.y),o.lens.value.set(u.near,u.far),o.focus.value=d?1:0,o.punch.value=p,n.setRenderTarget(s),n.render(l,u),n.setRenderTarget(null),n.render(e,i)}}var qh=new Map;function Bs(n){if(!qh.has(n)){let t=new Do().load(n);t.colorSpace=dn,t.anisotropy=1,t.userData.keep=!0,qh.set(n,t)}return qh.get(n)}var dd={value:null},pd={value:null},md={value:0},gd=!1;async function P_(){gd=!0;let n=matchMedia("(pointer: coarse)").matches||navigator.deviceMemory<=4?512:1024,t=document.createElement("canvas");t.width=t.height=n;let e=t.getContext("2d",{willReadFrequently:!0});e.setTransform(1,0,0,-1,0,n);let i=n*n*4,r=[new Uint8Array(i*12),new Uint8Array(i*12)];for(let s=0;s<24;s+=4)await Promise.all(Array.from({length:4},async(a,o)=>{let c=s+o>>1,l=o%2,u=new Image;u.src="surfaces/"+String(c).padStart(2,"0")+(l?"-n":"")+".webp",await u.decode(),e.drawImage(u,0,0,n,n),r[l].set(e.getImageData(0,0,n,n).data,c*i)}));for(let[s,a]of[dd,pd].entries()){let o=new Cr(r[s],n,n,12);s||(o.colorSpace=dn),o.wrapS=o.wrapT=mi,o.generateMipmaps=!0,o.minFilter=Jn,o.magFilter=Mn,o.anisotropy=4,o.needsUpdate=!0,a.value=o}md.value=1}var D_=`
uniform highp sampler2DArray dye,relief;
uniform float detailed;
struct Fabric{vec3 rgb;vec2 slope;float grit;};
Fabric layer(float id,vec2 st){
 if(detailed<.5){
   float i=id>=11.?3.:(id>=10.?0.:(id>=9.?6.:id));
   vec2 offset=vec2(mod(i,3.),2.-floor(i/3.));
   vec2 cell=1.-abs(mod(st,2.)-1.);
   return Fabric(texture2D(map,(offset+.012+.976*cell)/3.).rgb,vec2(0.),.77);
 }
 vec3 uvw=vec3(st,id);
 vec3 base=texture(dye,uvw).rgb;
 vec3 packedMap=texture(relief,uvw).rgb;
 if(id==6.||id==9.)base=vec3(dot(base,vec3(.25,.61,.14)))*(id==6.?1.38:5.7);
 if(id==8.)base*=vec3(6.,11.,16.);
 return Fabric(base,(packedMap.xy*2.-1.),packedMap.z);
}
Fabric blendLayer(Fabric a,Fabric b,float w){
 return Fabric(mix(a.rgb,b.rgb,w),mix(a.slope,b.slope,w),mix(a.grit,b.grit,w));
}
`,L_=`
 vec2 p=vMapUv;
 float variation=.5+.24*sin(p.x*1.9+p.y*.8)+.25*cos(p.y*2.2-p.x*.7);
 Fabric grass=layer(4.,p*.72);
 grass.rgb*=vec3(1.45,2.62,1.2)*(1.5+variation);
 Fabric track=layer(5.,p*.54+grass.rgb.r*.036);
 track.rgb*=.91;
 Fabric stone=layer(3.,p*.81);
 Fabric moss=layer(11.,p*.68);
 float kerb=smoothstep(.64,1.07,abs(p.x)*.36+variation*.5);
 Fabric paving=blendLayer(stone,moss,kerb);
 paving.rgb*=1.09+variation*.4;
 Fabric path=blendLayer(track,paving,layers.y);
 Fabric texel=blendLayer(grass,path,smoothstep(.02,.98,layers.x+grass.rgb.g*.56-.063));
 texel=blendLayer(texel,layer(7.,p*.35),clamp(-layers.x,0.,1.));
 float water=clamp(wet*.92+layers.y*.37*smoothstep(.34,.9,variation),0.,1.);
`,U_=`
 float id=floor(layers.x+.5);
 Fabric texel=layer(max(0.,id),vMapUv);
 texel.rgb*=layers.y;
 if(id<0.)texel=Fabric(vec3(.91),vec2(0.),.8);
 float water=wet*(id==6.||id==9.?.29:.88);
`,Xr={value:0},Si={value:0},ar={value:0};function al(n,t=!1){gd||P_().catch(()=>console.warn("Using compact material atlas")),n.map=Bs("atlas.webp"),n.customProgramCacheKey=()=>t?"hills":"walls",n.onBeforeCompile=e=>{Object.assign(e.uniforms,{wet:ar,dye:dd,relief:pd,detailed:md}),e.vertexShader=`attribute vec2 pattern;varying vec2 layers;
`+e.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
layers=pattern;`),e.fragmentShader=`varying vec2 layers; uniform float wet;
`+e.fragmentShader.replace("#include <map_fragment>",(t?L_:U_)+`
 diffuseColor.rgb*=texel.rgb*(1.-water*.38);`).replace("#include <map_pars_fragment>",`#include <map_pars_fragment>
`+D_).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=clamp(mix(roughnessFactor,texel.grit,.69)*(1.-.72*water),.16,.99);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
 vec2 du=dFdx(vMapUv),dv=dFdy(vMapUv);
 vec3 U=cross(dy,normal),V=cross(normal,dx);
 vec3 T=U*du.x+V*dv.x,B=U*du.y+V*dv.y;
 float scaleTB=inversesqrt(max(1e-14,max(dot(T,T),dot(B,B))));
 normal=normalize(normal+scaleTB*(T*texel.slope.x+B*texel.slope.y)*1.31);`).replace("#include <opaque_fragment>",`
 vec3 reflected=reflect(-normalize(vViewPosition),normal);
 vec3 horizon=reflected*mat3(viewMatrix);
 outgoingLight+=water*vec3(.19,.23,.29)*smoothstep(.02,.68,horizon.y)
  *(.09+pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.));
 #include <opaque_fragment>`)}}function kt(n,t,e=2,i=1.6){return n.userData.finish=[t,e,i],n}var Zh=new Uint8Array(16384*4);for(let n=0;n<Zh.length;n+=4){let t=176+Math.floor(79*Math.abs(Math.sin(n*n*512.15+1.3)));Zh.set([t,t,t,255],n)}var cr=new vo(Zh,128,128);cr.wrapS=cr.wrapT=mi;cr.generateMipmaps=!0;cr.magFilter=Mn;cr.minFilter=Jn;cr.needsUpdate=!0;var Yh=new Map,cl=new Map;function ht(n,t=0,e=0,i=0){let r=new Li;return n?.add(r),r.position.set(t,e,i),r}function N_(n){if(!Yh.has(n)){let t={box:()=>new nr,sphere:()=>new zi(1,14,10),rock:()=>new So,cone:()=>new bo(1,1,9),pole:()=>new Bi(1,1,1,12),ring:()=>new Ro(1,.06,6,24),gem:()=>new Co}[n]();t.userData.keep=!0,Yh.set(n,t)}return Yh.get(n)}function Dt(n,t,e,i,r,s,a=1,o=a,c=a){cl.has(e)||cl.set(e,new Zn({color:e,roughness:.77}));let l=new fe(typeof t=="string"?N_(t):t,cl.get(e));return l.position.set(i,r,s),l.scale.set(a,o,c),n.add(l),l.castShadow=l.receiveShadow=!0,l}var dt=(n,...t)=>Dt(n,"box",...t),ne=(n,...t)=>Dt(n,"sphere",...t),be=(n,...t)=>Dt(n,"pole",...t);function Ut(n,t,e,i,r,s=r,a=8){let o=new R(...e),c=new R(...i),l=o.clone().lerp(c,.5),u=Dt(n,r===s?"pole":new Bi(s/r,1,1,a),t,...l.toArray(),r,o.distanceTo(c),r);return u.quaternion.setFromUnitVectors(new R(0,1,0),c.sub(o).normalize()),u}function ue(n,t=0){if(!n.children.length)return;n.updateWorldMatrix(!0,!0);let e=n.matrixWorld.clone().invert(),i=[],r=[],s=[],a=[],o=[],c=[],l=new R,u=new Ne,d=new ee;if(n.traverse(g=>{if(!g.isMesh)return;u.multiplyMatrices(e,g.matrixWorld),d.getNormalMatrix(u);let x=g.geometry,m=i.length/3,f=g.material.color,v=x.attributes.position,w=x.attributes.normal,[y,T,E]=g.userData.finish||[-1,1,1];for(let A=0;A<v.count;A++){l.fromBufferAttribute(v,A).applyMatrix4(u),i.push(l.x,l.y,l.z);let{x:I,y:b,z:M}=l;if(a.push(y,E),y<0&&s.push((I+M*.69)*1.83,(b+.24*M)*1.98),l.fromBufferAttribute(w,A).applyNormalMatrix(d),r.push(l.x,l.y,l.z),y>=0)if(x.type==="LatheGeometry"||x.userData.wrap)s.push(x.attributes.uv.getX(A)*1.12/T,x.attributes.uv.getY(A)*.73/T);else if(x.type==="CylinderGeometry"&&Math.abs(w.getY(A))<.95)s.push(x.attributes.uv.getX(A)*Math.PI*2*g.scale.x/T,b/T);else{let F=Math.abs(l.x)>Math.abs(l.z),V=Math.abs(l.y)>.87;s.push((V||!F?I:M)/T,(V?M:b)/T)}let L=1.02+.14*l.y+.05*l.x;o.push(f.r*L,f.g*L,f.b*L)}if(x.index)for(let A of x.index.array)c.push(m+A);else for(let A=0;A<v.count;A++)c.push(m+A)}),n.clear(),!i.length)return;let p=new Oe;for(let[g,x]of Object.entries({position:i,normal:r,color:o}))p.setAttribute(g,new Kt(x,3));p.setIndex(c),p.setAttribute("uv",new Kt(s,2));let h=new fe(p,new Zn({vertexColors:!0,map:cr,side:$e,metalness:t,roughness:.83-t*.7}));return a.some((g,x)=>!(x%2)&&g>=0)&&(p.setAttribute("pattern",new Kt(a,2)),al(h.material)),h.castShadow=h.receiveShadow=!0,n.add(h),h}function qr(n){n.traverse(t=>{t.geometry&&(t.geometry.userData.keep||t.geometry.dispose(),t.material&&!t.material.userData.keep&&![...cl.values()].includes(t.material)&&(t.material.map!==cr&&!t.material.map?.userData.keep&&t.material.map?.dispose(),t.material.dispose()))}),n.clear()}function We(n,t,e,i=.025,r=28){let s=new Ao(e.map(([o,c])=>new xt(c,o)),r),a=s.attributes.position;for(let o=0;o<a.count;o++){let c=o%e.length,l=Math.floor(o/e.length)*Math.PI*2/r,u=1+i*Math.cos(l*9+c*.3);a.setXYZ(o,a.getX(o)*u,a.getY(o),a.getZ(o)*u*(e[c][2]||.76)+(e[c][3]||0))}return s.computeVertexNormals(),Dt(n,s,t,0,0,0)}var F_=`
varying vec2 st;
void main(){
 st=uv;
 vec4 v=modelViewMatrix*vec4(0.,0.,0.,1.);
 v.xy+=position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));
 gl_Position=projectionMatrix*v;
}`,O_=`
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
}`;function ai(n,t,e,i,r){let s=new Je({vertexShader:F_,fragmentShader:O_,transparent:!0,depthWrite:!1,uniforms:{time:Xr,phase:{value:t+i},heat:{value:1}}}),a=new fe(new Ge(1,1),s);return a.position.set(t,e+r*.39,i),a.scale.set(r*.59,r,1),n.add(a),a}var{sin:zs,cos:Jh,PI:ll}=Math;function xd(n){let t=ht(n),e=(i,r)=>[(1.7-.24*r)*Jh(i),r,(1.7-.24*r)*zs(i)];for(let i=0;i<18;i++)for(let r=0;r<8;r++){let s=i*ll/9+r*.18,a=r*.364;for(let o of[-1,1])Ut(t,9985332,e(s,a),e(s+o*.18,a+.368),.012)}return ue(t),t}function _d(n){let t=ht(n),e=ht(t);kt(dt(e,15185263,0,.126,0,1.9,.225,1.36),1,1.5,2.9);for(let i of[-1,1]){let r=ht(e,1.02*i,.157,0);r.rotation.y=ll/2,Dt(r,"ring",16760403,0,0,0,.68);for(let s=0;s<8;s++)dt(r,16763510,0,0,0,.039,1.32,.042).rotation.z=s*ll/8;for(let s=0;s<7;s++)Ut(e,14855239,[i*.893,.19,.54-s*.18],[i*.936,.62+s*.109,.54-s*.21],.034);ai(t,i*.991,-.35,0,2.5)}return ue(e,.32),t}function vd(n,t){let e=[-1,1].map(i=>{let r=ht(n,i*4.47,t(3,4.47,85),-85);r.rotation.y=-i*ll/2;let s=ht(r),a=13470274;ne(s,a,0,.864,0,.402,.427,.923);for(let c of[-.243,.243])for(let l of[-.596,.596])ne(s,a,c,.733,l,.192,.442,.277),Ut(s,a,[c,.69,l],[c,.171,l+.133],.129,.087),ne(s,12947551,c,.118,l+.199,.141,.089,.188);for(let c=0;c<9;c++)Ut(s,a,[.385*zs(c*.44),.954-.06*c,-.73-c*.099],[.385*zs((c+1)*.44),.894-.06*c,-.829-c*.099],.036);for(let c=0;c<18;c++)Dt(s,"ring",4931639,0,1.1-c*.066,-c*.181,.136).rotation.y=c%2?1.57:0;be(s,5847850,0,.33,-3.23,.164,1.16),ue(s);let o=ht(r,0,1.22,.891);for(let c=0;c<57;c++){let l=c*2.4,u=ne(o,[7092507,8603169,9785898][c%3],.404*zs(l),.388*Jh(l)-.094,-.267+.068*(c%6),.111,.212,.139);u.rotation.z=-l+.16}ne(o,a,0,.007,.052,.38,.356,.291);for(let c of[-1,1])ne(o,a,c*.276,.263,.017,.089,.111,.052),ne(o,3743765,c*.148,.063,.328,.052,.022,.019).rotation.z=c*.27,ne(o,15121538,c*.078,-.129,.308,.119,.092,.123);return ne(o,3678745,0,-.063,.404,.077,.046,.043),ue(o),{beast:r,head:o,s:i}});return(i,r)=>e.forEach(({beast:s,head:a,s:o})=>{let c=Math.max(0,1-Math.abs(r-85)/11);s.position.x=o*(4.47-.492*c*(1+zs(4*i))),a.rotation.y=o*.41*Jh(1.64*i),a.rotation.x=.056*zs(5*i)-c*.142})}function yd(n){let t=ht(n,-.028,1.357,-1.542);t.rotation.z=-1.94,kt(We(t,16756844,[[-.231,.102,1],[-.201,.14,1],[-.134,.172,1],[-.012,.194,1],[.067,.172,1],[.16,.071,1],[.239,.06,1],[.25,.081,1],[.277,.084,1],[.28,.053,1]],.002,32),6,.425,1.43);for(let[r,s]of[[-.114,.183],[-.079,.191],[.218,.067],[.256,.087]])be(t,9462058,0,r,0,s,.014);Dt(t,"ring",12548918,-.143,.124,0,.086,.123,.091),Ut(n,13937762,[.233,1.261,-1.54],[.239,.26,-1.542],.009);let e=[-.79,1.52,-1.622],i=[-.284,1.463,-1.548];Ut(n,7364176,[-.98,2.17,-1.335],e,.18,.112),kt(Ut(n,16313041,e,i,.134,.091),6,.47),Ut(n,13938544,[-.356,1.467,-1.548],i,.106,.099),ne(n,11761741,-.213,1.451,-1.566,.122,.078,.074);for(let r=0;r<4;r++){let s=1.506-r*.033;Ut(n,13473126,[-.232,s,-1.586],[-.111,s,-1.633],.021,.017),Ut(n,13473126,[-.111,s,-1.633],[-.069,s-.009,-1.621],.017,.013)}}var Xo=2365986,qo=3418421,Md=12949605,ci=5653321,Yo=[-1,1],{sin:gn,cos:ks,PI:wi}=Math;function Rn(n,t,e,i=Md){let r=new xi(t.map(o=>new R(...o))),s=new _i(r,13,e,8,!1),a=s.attributes.position;for(let o=0;o<a.count;o++){let c=Math.floor(o/9)/13,l=r.getPointAt(c),u=new R().fromBufferAttribute(a,o).lerp(l,c*.99);a.setXYZ(o,u.x,u.y,u.z)}s.computeVertexNormals(),s.userData.wrap=!0,kt(Dt(n,s,i,0,0,0),7,.63,6.4)}function B_(n,t){let e=ht(n,t*.255,1.56,-.33),i=[.32,.51,-.46],r=[1.29,1.176,.038],s=[[3.26,.13,-.266],[2.56,-.38,-.28],[1.76,-.701,-.44],[.911,-.823,-.56],[.147,-.567,-.338]];Ut(e,ci,[0,0,0],i,.152,.089),Ut(e,ci,i,r,.087,.067),Rn(e,[r,[1.47,1.44,-.06],[1.399,1.68,.02]],.09);let a=(o,c)=>{let l=s[o];return new R(...r).lerp(new R(...l),c).add(new R(.136*gn(wi*c),(.31-o*.062)*gn(wi*c),-.17*gn(wi*c)))};for(let o=0;o<s.length;o++){let c=Array.from({length:6},(p,h)=>a(o,h/5).toArray());Rn(e,c,o?.042:.099,ci);let l=c.at(-1);if(Rn(e,[c.at(-2),l,[l[0]+.049,l[1]-.139,l[2]+.083]],.032),!o)continue;let u=new Ge(1,1,12,14),d=u.attributes.position;for(let p=0;p<d.count;p++){let h=p%13/12,g=(Math.floor(p/13)+.01)/14,x=a(o-1,g).lerp(a(o,g),h),m=gn(wi*h);d.setXYZ(p,x.x,x.y+m*.192*g*g,x.z-.192*m*gn(wi*g))}u.computeVertexNormals(),u.userData.wrap=!0,kt(Dt(e,u,16409159,0,0,0),8,.72,2.89);for(let p=1;p<6;p++){let h=p/6,g=[.1,.39,.68,.94].map(x=>{let m=a(o-1,x).lerp(a(o,x),h+.035*gn(x*33+p));return m.y+=gn(wi*h)*.192*x*x,m.z+=.009-.192*gn(wi*h)*gn(wi*x),m.toArray()});Rn(e,g,.014,8658453)}}return ue(e,.18),e.scale.x=t,e}function bd(){let n=ht(),t=ht(n),e=ht(t),i=ht(t,0,1.887,.28),r=Yo.map(o=>B_(t,o));kt(We(e,7889506,[[.51,.157],[.746,.278],[.99,.269],[1.286,.425],[1.594,.573],[1.75,.373],[1.86,.269,1,.113]],.055,37),8,.516,2.9);for(let o=0;o<12;o++){let c=.276+Math.max(0,o-3)*.032;for(let l=0;l<16;l++){let u=(l+o*.5)*wi/8,d=Dt(e,"gem",[5258039,ci,3549232][(o+l)%3],gn(u)*c,.779+o*.082,ks(u)*c*.78,c*.228,.123,.051);d.rotation.order="YXZ",d.rotation.set(-.274,u,0)}}for(let o=0;o<7;o++)Rn(e,[[0,1.434+o*.062,-.23],[0,1.54+o*.064,-.46],[0,1.623+o*.083,-.726]],.116,ci);for(let o=0;o<9;o++){let c=o/9;Ut(e,qo,[0,.86-.635*c,-.13-1.58*c],[0,.79-.635*c,-.32-1.58*c],.18-.15*c,.166-.15*c)}ue(e,.38),ne(i,qo,0,0,0,.333,.333,.341),ne(i,Xo,0,-.14,.29,.215,.201,.161),ne(i,15289368,0,-.153,.401,.129,.112,.054),ne(i,Xo,0,.003,.478,.129,.065,.07);for(let o of Yo){for(let c=0;c<19;c++){let l=c*2.4;Rn(i,[[o*(.177+.079*ks(l)),.194-c*.021,.14],[o*(.35+.05*gn(l)),.267-c*.032,-.04],[o*(.566+.105*ks(l)),.304-c*.054,-.28+.096*gn(l)]],.086,c%2?4727590:Xo)}Rn(i,[[o*.135,.191,.009],[o*.302,.34,-.069],[o*.449,.49,-.31],[o*.42,.715,-.41],[o*.314,.831,-.35]],.145),Rn(i,[[o*.023,.118,.331],[o*.15,.178,.274],[o*.34,.24,.026]],.072,ci),ne(i,16741135,o*.125,.087,.271,.091,.029,.061).rotation.z=o*.38,ne(i,7355953,o*.095,-.05,.376,.116,.084,.125),Rn(i,[[o*.141,-.067,.435],[o*.176,-.181,.432],[o*.129,-.283,.472]],.041);for(let c=0;c<4;c++)Ut(i,Md,[o*(.022+.028*c),-.098,.475],[o*(.022+.028*c),-.16,.47],.016,.001)}for(let o of Yo){for(let c=0;c<6;c++)for(let l=0;l<4;l++){let u=.135-l*.081;Dt(i,"gem",c%2?9593932:5719114,o*(.183+.032*c),u+.037*c,.281-.036*c,.059,.111,.045).rotation.set(-.25,.24*o,o*(.75+c*.057))}for(let c=0;c<9;c++){let l=o*(.052+.018*c),u=.503-.0021*c*c;Ut(i,Xo,[l,-.048,u],[l+o*.013,-.042,u+.008],.006)}}for(let o of i.children)o.geometry.type==="SphereGeometry"&&o.material.color.r<.9&&kt(o,7,.32,6.5);ue(i,.143),n.userData.muzzle=ht(i,0,-.164,.511);let s=ht(i,0,-.199,.124);ne(s,ci,0,-.038,.194,.192,.094,.203);for(let o of Yo)Rn(s,[[o*.115,-.03,.31],[o*.117,.02,.333],[o*.11,.115,.376]],.034);kt(s.children[0],7,.33,6),ue(s);let a=[];for(let o of Yo){let c=ht(t,o*.493,1.536,0);ne(c,qo,0,-.052,0,.246,.279,.24);for(let u=0;u<4;u++)Rn(c,[[0,.024,.074-u*.069],[o*.208,.159,-u*.069],[o*(.36+.075*u),.422,-.19-u*.064]],.096,ci);Ut(c,ci,[0,0,0],[o*.17,-.503,-.069],.162,.103),Ut(c,qo,[o*.17,-.448,-.078],[o*.227,-.883,.304],.176,.096);for(let u=0;u<4;u++){let d=o*(.094+u*.093);Rn(c,[[o*.218,-.82,.253],[d,-.953,.383],[d,-1.157,.489]],.083,ci),Rn(c,[[d,-1.042,.413],[d,-1.144,.493],[d-o*.026,-1.19,.644]],.037)}for(let u=0;u<9;u++)for(let d=0;d<4;d++){let p=u*.36-1.3,h=Dt(c,"gem",d%2?6639178:4272177,o*(.014*d+.242*gn(p)),.036-.081*d,.243*ks(p),.069,.104,.041);h.rotation.set(.17,o*p,o*.21),kt(h,7,.275,6.2)}kt(c.children[0],7,.518,6.4),ue(c,.235);let l=ht(n,o*.176,.828,0);Ut(l,qo,[0,0,0],[o*.108,-.391,.103],.186,.124),Ut(l,ci,[o*.108,-.353,.108],[o*.108,-.704,-.067],.129,.113),ne(l,Xo,o*.112,-.71,.079,.191,.127,.289);for(let u=-2;u<=2;u++)Rn(l,[[o*.107+u*.067,-.701,.162],[o*.107+u*.069,-.682,.334],[o*.107+u*.076,-.775,.427]],.051);ue(l),a.push({leg:l,arm:c,i:o})}return n.scale.setScalar(1.38),n.userData.pose=(o,c=0,l=0,u=0,d=0)=>{let p=gn(o*3.4),h=gn(l*wi);t.position.set(0,.079+.071*p,-.15+.125*h),t.rotation.set(.18*h-d*.189,h*.197,.022*p),i.rotation.x=.099+.12*p+.217*d,i.rotation.y=.122*ks(o*1.7),s.rotation.x=.112+.36*h+.085*p,r.forEach((g,x)=>{g.rotation.y=(x?1:-1)*(.32+.274*p),g.rotation.z=(x?1:-1)*(.14*ks(o*3.4)+h*.33)});for(let{leg:g,arm:x,i:m}of a)g.rotation.x=c*.32*gn(o*7)*m,x.rotation.x=-.24+.165*p-h*(m>0?1.87:1.294),x.rotation.z=m*(.159+.22*h)},n}var Sd=du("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ewWWAOoe9wS9AB4fJgS+AO8eSgPfAkEgZgF1Ah4heQOEAj4hOAOXAloh8QKnAm4hpQK2AnchVALCAv4gewLNAgghQQKUAqEgMAOeAskg9gK0AucguwLNAqcgaALUArEgNgKvAhsg6AK3AmEgwwLBAowgmgKFAqgefwF6AoQenQGlAhUfTgGUAt0eZAF3AlweyQFxAj4eBgLYAqsgAgLVAgwh9QHGAm4h9QGyApcf3QLUAj4g3wHdAiogsAHnAqAfagHcAlkfaQGsAp4ejAKzAhwfqgIiA/kfjwElAxMgnQFGAyMgjwFFA/4fdAGuAkUeRQKmAmAebQK4Apse2QG3Amse9gG+ArAfnwK9AmofnAK8Al4fiAK+ApgfiALmApwe2QHrAr4evgEZA7geqwESA5YezAHEAjogiQLKAlMgZAK2An8ftwLtAi8gIALgAiggQALxAhsgQQIPAzkgKALYAkceNgLbAkkeEgL2AkseBgL4AlYeLgLUAhsgYQLYAvsfXALKAhYffgHoAmEe8QEDA18e7AHBAuMfkgLBAsUfgAIhA9UfgQFCA9AfYgHiAhQglAG6ApwedALIAl4eYALgAnAeTwLEAqAeagL3Au0eowH/AhcfjgEaAxAfcwEZA+cehwHXAscfYQLvAuIfVwLMAuEfbgICA2weIALjAosePwLHAhUfZgLAAlgfbgLCAhMfgAI0A7cergErA58eyQEKAwIgQwLJAr0eXQJzA+QfhQFyA8AfdQELA1oeCgLCAocfbgLIAq4fagJfAzMgxwFvAwognQFAA0gguwFeA4MfYAFSA04fXwErA1UfZAE6A5UfWAE/AwgfdQEWA2oe5QElAxsgKgI+A+seiAFKAzwg9AE0A14g7AEBA+ofPAITAwAgIgJOAxgfggFEA/QemAE0AxUg8AFHAxIgyAHDAlIfWwLEAnkfYQIyA60e1gEjA5Ee5gHdArQfWALuAssfTwL3ApUeIwLbAqceOQLTAhsfUwI5A9QesQHMAsseUwJSA9sfkgFSA7kfgAERA4oeBwLLApwfXQJOA/wfqQFSA38fdwFVA0YfdgHUApEfVwLIAm4fVwLDAmgfTgLRAoYfUAIJA6YeCgIZA7Ye8gEQA88e+gEEA7keFAI5A9EfmAEzA+4frwEzA+YfvwE6A8cfrAHEAtoeSALfAr0eOALZAs0eNQK+AuYeQAICA/kfGAL4At4fMwLsAtMfLgLpAvEfFgI4AwMfnAFEAyMfjwFIAy0fmAE6AxAfpwHBAksfTALAAkofRQIdA84e2wEmA+cetwEpA/0evAEVA+Ae3gHrArwfRgLrArcfPwI8A64fiQFEA6YfowH0AqweJgL/Ar8eKwLOAi4fKAK8AkwfQALWAiofKwK3AuoeOwIiA+8f2AEwA9wfxgEnA/0f0AFOA2wfoQFPA0MfnAFMA0EflgFMA3AfmgFKAzAfoAEMA+0f8wETA/4f8AEWA/Ee5QEUA+UeAwLfApgfQgLoArAfOALiAqIfSgICA9YeJgLFAtQeMAKhAvYe/wGrAvge7AGgAgsf5gGcAgsfAQLLAmkfMAK+AlofMAK+AlgfJALGAmIfJAL4Aowf7wH+Aogf5wESA5Qf5gEGA5gf8gGYAh8fDAKYAgEfFgLZAj4fwQHPAiwfxgHfAhUfwgHuAisfuwEdA38f0AEaA40f3AH/AoIf3QH8Anof1QHqAlsfvAHfAlAfvgH6AkIfuAEIA1QfugG2Av0e3gGsAhQf1QGbAjIfDgKoAkAfFAKtAkEfIQKUAhIfIALzAmofxQETA2cfwQHiApofDQLYApYfGALWAocfDALdAosfBgInAzwftAEvA1MftgEzA2sfuwEjA60f4gEUA7Mf7QHPAnEfOQLAAl4fOgLWAnkfKQLYAoQfMwLhAt4eFQL0AugeDAI2A4ofxwEuA6Af1QG0AjsfKwKcAvceKwLVAqYfGgLdApYfKQLZAogfHwLuAvwe4wEDAxIfygHJAgEf0QG2Ak8fLAK6Ak4fNwKjAuQeIQLpAvAe9AH4Apsf/QH9ArYf+QEVAygfvAHfArEfCgLhAqkfUgLbAiQfPALJAgMgfAIwAwofwQElAxMfygEQA/8e6gHZAs0fJgLiAqYfMgLVArwfIAJGA6IfrQE6A8MftgE6A7UfxgFEA5gfuAEPA9oeHAIDA+oeFwLxAt8eHQLRAn4fSALCAmQfSALAAmEfQQLQAncfQgIIA/ceAAIsA8of1QGuAtYeLAKnAuoeMwLYAuIfEQLaAswfEAI+AxgfrwFNAzcfqgFAAyMfuQG7Ak4fPQLeAo8fOwJGAz8fhwHRAnsfEgK2Ak4fHQLwAo4f+AFEA3MfiQEqAwsgyAEbAw8g6wG9AhwfzAHMAm4fHAK8AmcfEALBAnIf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WQBZAFoAWwBZAFsAXABdACEAHgBdAB4AXgBeAB4AGwBeABsAXwBfABsAGABfABgAYABgABgAFQBgABUAYQBhABUAEgBhABIAYgBiABIADwBiAA8AYwBkAAwACgBkAAoAZQBmAAQABwBmAAcAZwBnAAcANwBnADcAaABlAAoABABlAAQAZgBpADkAPQBpAD0AagBoADcAOQBoADkAaQBjAGQAawBjAGsAbABtAEYARQBtAEUAbgBuAEUATQBuAE0AbwBvAE0AUQBvAFEAcABxAG0AcgBxAHIAcwBGAEEAQgBGAEIARwBKAEMARABKAEQASwBqAHEAcwBqAHMAdAB1AHMAcgB1AHIAdgB2AHIAdwB2AHcAeAB4AHcAeQB4AHkAegB6AHkAewB6AHsAfAB9AH4AfwB9AH8AgACBAIIAgwCBAIMAhACEAIMAhQCEAIUAhgCAAH8AggCAAIIAgQCHAH0AgACHAIAAiACIAIAAgQCIAIEAiQCJAIEAhACJAIQAigCKAIQAhgCKAIYAiwCMAIcAiACMAIgAjQCOAI8AkACOAJAAiwCNAIgAiQCNAIkAkQCRAIkAigCRAIoAkgCSAIoAiwCSAIsAkACTAIwAjQCTAI0AlACPAJUAlgCPAJYAkACUAI0AkQCUAJEAlwCXAJEAkgCXAJIAmACYAJIAkACYAJAAlgBbAJkAmgBbAJoAXACbAJwAXACbAFwAmgCdAJ4AnACdAJwAmwCfAKAAoQCfAKEAogCjAKQApQCjAKUApgCnAKgAqQCnAKkAqgCmAKUAqwCmAKsArACqAKkApACqAKQAowCsAKsAbACsAGwArQCuAGsArwCuAK8AsACxALIAswCxALMAtACwAK8AtQCwALUAtgC3ALgAsgC3ALIAsQC0ALMAdAC0AHQAuQC2ALUAuAC2ALgAtwB1ALkAdAB1AHQAcwBsAGsArgBsAK4ArQB+AH0AugB+ALoAuwB9AIcAvAB9ALwAugCHAIwAvQCHAL0AvACMAJMAvgCMAL4AvQC/AMAAwQC/AMEAwgDDAMQAwADDAMAAvwDFAMYAxwDFAMcAyADJAMoAxgDJAMYAxQDIAMcAxADIAMQAwwC7ALoAwgC7AMIAwQDLAMwAzQDLAM0AzgDOAM0AzwDOAM8A0ADRANIAzADRAMwAywDQAM8A0wDQANMA1ADUANMA1QDUANUA1gDKAMkA1gDKANYA1QDXAMkAxQDXAMUA2ADJANcA2QDJANkA1gDaAMMAvwDaAL8A2wDbAL8AwgDbAMIA3ADdAMsAzgDdAM4A3gDeAM4A0ADeANAA3wDgANEAywDgAMsA3QDfANAA1ADfANQA4QDiAMgAwwDiAMMA2gDjAOQA0QDjANEA4ADhANQA1gDhANYA2QDYAMUAyADYAMgA4gC6ALwA3AC6ANwAwgC8AL0A5QC8AOUA3AC9AL4A5gC9AOYA5QDnANcA2ADnANgA6ADoANgA4gDoAOIA6QDpAOIA2gDpANoA6gDrAOUA5gDrAOYA7ADtANsA6wDtAOsA7gDvAOkA6gDvAOoA8ADbANwA5QDbAOUA6wDxAOcA6ADxAOgA8gDuAOsA7ADuAOwA8wDyAOgA6QDyAOkA7wD0AO0A7gD0AO4A9QD1AO4A8wD1APMA9gD3APgA+QD3APkA+gD6APkA+wD6APsA/AD8APsA/QD8AP0A/gD/AOAA3QD/AN0AAAEBAd4A3wABAd8AAgEAAd0A3gAAAd4AAQEDAeEA2QADAdkABAEFAeMA4AAFAeAA/wACAd8A4QACAeEAAwEGAQMBBAEGAQQBBwEIAQIBAwEIAQMBBgEJAQEBAgEJAQIBCAHnAAQB2QDnANkA1wDnAPEABwHnAAcBBAEKAQsBDAEKAQwBDQH3AA4BDwH3AA8BDQEQAfgADAEQAQwBEQESAQoBEwESARMBFAEVARYBFwEVARcBGAEZARoBGwEZARsBHAEdAR4BHwEdAR8BIAEhAR0BIAEhASABIgEjASQBIAEjASABHwEiASABJAEiASQBJQEmAScBGwEmARsBKAEpASoBKwEpASsBKAErASwBJgErASYBKAEnAS0BHAEnARwBGwEaASkBKAEaASgBGwEuAS8BMAEuATABMQEsASMBHwEsAR8BJgEyATMBNAEyATQBNQE2ATcBOAE2ATgBOQE6ATsBPAE6ATwBPQEzAT4BPwEzAT8BNAFAAUEBPQFAAT0BPAE7AUIBQwE7AUMBPAE+AUQBRQE+AUUBPwFGAUABPAFGATwBQwFCAUcBSAFCAUgBQwFEAUkBSgFEAUoBRQFLAUYBQwFLAUMBSAFMAU0BTgFMAU4BTwFQAUwBUQFQAVEBUgFTAVQBMgFTATIBVQFWAVcBWAFWAVgBWQFaAVYBWQFaAVkBWwEzATIBVAEzAVQBXAE+ATMBXAE+AVwBXQFEAT4BXQFEAV0BXgFJAUQBXgFJAV4BXwFPAUkBXwFPAV8BYAFMAU8BYAFMAWABUQFQAVIBWgFQAVoBWwE4AVsBWQE4AVkBOQE5AVkBWAE5AVgBYQFiAWMBZAFiAWQBZQFVAWYBYQFVAWEBWAFnAR4BHQFnAR0BaAEhAWkBagEhAWoBawFpAWwBbQFpAW0BagFuAVABWwFuAVsBOAFvAXABcQFvAXEBcgFHAXMBdAFHAXQBSAF1AUsBSAF1AUgBdAFSAXYBdwFSAXcBWgF2AVIBUQF2AVEBeAFeAXkBegFeAXoBXwFUAXsBfAFUAXwBXAF9AVYBWgF9AVoBdwFcAXwBfgFcAX4BXQFTAX8BewFTAXsBVAFfAXoBgAFfAYABYAGBAVcBVgGBAVYBfQF4AVEBYAF4AWABgAFdAX4BeQFdAXkBXgGCAXUBdAGCAXQBgwGEAYUBhgGEAYYBhwGIAYkBigGIAYoBiwFPAU4BSgFPAUoBSQFNAUwBUAFNAVABbgFXAVMBVQFXAVUBWAEyATUBZgEyAWYBVQFXAYEBfwFXAX8BUwGMAY0BiQGMAYkBiAGOAY8BkAGOAZABkQGSAYIBgwGSAYMBkwF6AZQBlQF6AZUBgAGWAX0BdwGWAXcBlwGYAXgBgAGYAYABlQF2AZkBlwF2AZcBdwF7AZoBmwF7AZsBfAF8AZsBnAF8AZwBfgGZAXYBeAGZAXgBmAGdAX8BgQGdAYEBngF+AZwBnwF+AZ8BeQF/AZ0BmgF/AZoBewF5AZ8BlAF5AZQBegGeAYEBfQGeAX0BlgGgAZ0BngGgAZ4BoQGhAZ4BlgGhAZYBogGjAaABoQGjAaEBpAGkAaEBogGkAaIBpQGgAZsBmgGgAZoBnQGWAZcBmQGWAZkBogGZAZgBpQGZAaUBogGlAZgBlQGlAZUBlAGkAaUBlAGkAZQBnwGjAaQBnwGjAZ8BnAGgAaMBnAGgAZwBmwGNAaYBpwGNAacBiQGJAacBqAGJAagBigGHAYYBqQGHAakBqgGrAZMBgwGrAYMBrAGqAa0BrgGqAa4BrwGtAbABsQGtAbEBrgGyAbMBtAGyAbQBtQGzAbYBtwGzAbcBtAG2AbgBuQG2AbkBtwG6AbsBvAG6AbwBvQG+AboBvQG+Ab0BvwHAAcEBwgHAAcIBwwHEAcABwwHEAcMBxQHGAccByAHGAcgByQHKAcsBzAHKAcwBzQHOAa0BqgHOAaoBqQGwAa0BzgGwAc4BzwGyAbABzwGyAc8B0AG2AbMB0QG2AdEB0gG4AbYB0gG4AdIB0wHUAdUB1gHUAdYB1wHYAdkBxwHYAccBxgHNAcwB2gHNAdoB2wGMAYgByQGMAckByAHcAd0B3gHcAd4B3wHgAeEB4gHgAeIB4wHkAeUB5gHkAeYB5wHoAekB6gHoAeoB6wHsAe0B7gHsAe4B7wHwAfEB8gHwAfIB8wH0AfUB9gH0AfYB9wH4AfAB8wH4AfMB+QH6AfQB9wH6AfcB+wH8AfgB+QH8AfkB/QH+AfoB+wH+AfsB/wEAAvwB/QEAAv0BAQICAv4B/wECAv8BAwIEAgUC8gEEAvIB5wHzAfIBBQLzAQUCBgL5AfMBBgL5AQYCBwL9AfkBBwL9AQcCCAIBAv0BCAIBAggCCQLvAe4B4QHvAeEB4AH1AfQB3gH1Ad4BCgLfAd4B9AHfAfQB+gH6Af4BkQH6AZEB3wGOAZEB/gGOAf4BAgILAsYByQELAskBDAINAs0B2wENAtsBDgIPAtgBxgEPAsYBCwKIAYsBDAKIAQwCyQEQAhECDAIQAgwCiwELAgwCEQILAhECEgIPAgsCEgIPAhICEwITAhQCDgITAg4CDwINAg4CFAINAhQCFQIWAhMCEgIWAhICFwIXAhICEQIXAhECGAIZAhoCGwIZAhsCHAIQAh0CGAIQAhgCEQIeAhUCFAIeAhQCHwKwAbIBtQGwAbUBsQHBAb4BvwHBAb8BwgGzAbIB0AGzAdAB0QHbAdoB2QHbAdkB2AHjAeIB5QHjAeUB5AH3AfYB8QH3AfEB8AH7AfcB8AH7AfAB+AH/AfsB+AH/AfgB/AEDAv8B/AEDAvwBAAIOAtsB2AEOAtgBDwIVAiACIQIVAiECDQIfAhQCEwIfAhMCFgIgAhUCHgIgAh4CIgIFAiMCJAIFAiQCBgIGAiQCJQIGAiUCBwIEAiYCIwIEAiMCBQIgAicCKAIgAigCIQLKAc0BDQLKAQ0CIQIIAikCKgIIAioCCQIHAiUCKQIHAikCCAIrAsQBxQErAsUBLAIpAi0CLgIpAi4CKgIvArgB0wEvAtMBMAIjAjECMgIjAjICJAIzAssBygEzAsoBNAInAjUCNgInAjYCKAIlAjcCLQIlAi0CKQInAiACIgInAiICOAIkAjICNwIkAjcCJQI0AsoBIQI0AiECKAImAjkCMQImAjECIwK4AS8COgK4AToCuQEtAjsCPAItAjwCLgIyAj0CPgIyAj4CNwI3Aj4COwI3AjsCLQI1AicCOAI1AjgCPwI5AkACQQI5AkECMQJCAjMCNAJCAjQCQwJEAi8CMAJEAjACRQIvAkQCRgIvAkYCOgIxAkECPQIxAj0CMgJHAjYCNQJHAjUCSAJDAjQCKAJDAigCNgJJAisCLAJJAiwCSgJLAkMCNgJLAjYCRwJMAkkCSgJMAkoCTQI7Ak4CTwI7Ak8CPAI9AlACUQI9AlECPgI+AlECTgI+Ak4COwJIAjUCPwJIAj8CUgJAAlMCVAJAAlQCQQJVAkICQwJVAkMCSwJWAkQCRQJWAkUCVwJEAlYCWAJEAlgCRgJBAlQCUAJBAlACPQJIAlkCWgJIAloCRwJbAloCWQJbAlkCXAJdAksCRwJdAkcCWgJeAkwCTQJeAk0CXwJOAmACYQJOAmECTwJQAmICYwJQAmMCUQJRAmMCYAJRAmACTgJZAkgCUgJZAlICZAJTAmUCZgJTAmYCVAJnAlUCSwJnAksCXQJoAlYCVwJoAlcCaQJWAmgCagJWAmoCWAJrAmwCbQJrAm0CbgJUAmYCYgJUAmICUAJvAmgCaQJvAmkCcAJoAm8CcQJoAnECagJyAnMCbAJyAmwCawJmAnQCdQJmAnUCYgJcAnYCdwJcAncCWwJ4Al0CWgJ4AloCWwJzAnICeQJzAnkCegJ7Al4CXwJ7Al8CfAJgAn0CfgJgAn4CYQJ6AnkCfwJ6An8CgAJiAnUCgQJiAoECYwJjAoECfQJjAn0CYAJcAlkCZAJcAmQCggJlAoMCdAJlAnQCZgKEAmcCXQKEAl0CeAJ9AoUChgJ9AoYCfgJ/AoIChwJ/AocCgAJ1AogCiQJ1AokCgQKBAokChQKBAoUCfQJ2AlwCggJ2AoICfwKDAooCiwKDAosCdAKMAoQCeAKMAngCjQKOAm8CcAKOAnACjwJvAo4CkAJvApACcQKRAocCggKRAoICZAJ0AosCiAJ0AogCdQKSAncCdgKSAnYCkwKNAngCWwKNAlsCdwJkAlIClAJkApQCkQKVAnsCfAKVAnwClgKXAo0CdwKXAncCkgJSAj8CmAJSApgClAKZApUClgKZApYCmgKFApsCnAKFApwChgI/AjgCnQI/Ap0CmAKIAp4CnwKIAp8CiQKJAp8CmwKJApsChQKTAnYCfwKTAn8CeQKKAqACoQKKAqECiwKiAowCjQKiAo0ClwKjAo4CjwKjAo8CpAKOAqMCpQKOAqUCkAI4AiICpgI4AqYCnQKLAqECngKLAp4CiAKSApMCpwKSAqcCqAKpAqoCqAKpAqgCpwKrApcCkgKrApICqAIiAh4CrAIiAqwCpgKtApkCmgKtApoCrgKbAq8CsAKbArACnAIeAh8CsQIeArECrAKeArICswKeArMCnwKfArMCrwKfAq8CmwKnApMCeQKnAnkCcgKgArQCtQKgArUCoQK2AqIClwK2ApcCqwK3AqMCpAK3AqQCuAKjArcCuQKjArkCpQK6ArECHwK6Ah8CFgKhArUCsgKhArICngKvArsCvAKvArwCsAIWAhcCvQIWAr0CugKyAr4CvwKyAr8CswKzAr8CuwKzArsCrwKpAqcCcgKpAnICawK0AsACwQK0AsECtQLCArYCqwLCAqsCwwLEArcCuALEArgCxQK3AsQCxgK3AsYCuQIXAhgCxwIXAscCvQK1AsECvgK1Ar4CsgLIAskCqgLIAqoCqQLDAqsCqALDAqgCqgLKAscCGALKAhgCHQLLAq0CrgLLAq4CzALNAsQCxQLNAsUCzgLEAs0CzwLEAs8CxgLBAtAC0QLBAtECvgLSAsMCqgLSAqoCyQLTAssCzALTAswC1AK7AtUC1gK7AtYCvAK+AtEC1wK+AtcCvwK/AtcC1QK/AtUCuwLIAqkCawLIAmsCbgLAAtgC0ALAAtACwQLZAsICwwLZAsMC0gLaAtkC0gLaAtIC2wLcAt0CyQLcAskCyAJuAm0C3gJuAt4C3wLgAs0CzgLgAs4C4QLNAuAC4gLNAuICzwLjAs8C4gLjAuIC5ALbAtICyQLbAskC3QLlAtMC1ALlAtQC5gLVAucC6ALVAugC1gLRAukC6gLRAuoC1wLXAuoC5wLXAucC1QLIAm4C3wLIAt8C3ALYAusC7ALYAuwC0ALsAukC0QLsAtEC0ALrAuQC4gLrAuIC4ALaAtsC4ALaAuAC4QL+AP0A7QL+AO0C7gLvAhwCGwLvAhsC8ALxAvIC8wLxAvMC9AKmAfUC9gKmAfYCpwHXAdYBvAHXAbwBuwH2AvcCqAH2AqgBpwH4AvkC+gL4AvoC+wL8Av0C/gL8Av4C/wIAAwEDAgMAAwIDAwMEAwADAwMEAwMDBQMGAwQDBQMGAwUDBwMIAwYDBwMIAwcDCQMKAwgDCQMKAwkDCwMMAwoDCwMMAwsDDQMOAw8DEAMOAxADEQMSAw4DEQMSAxEDEwMUAxIDEwMUAxMDFQMWAxQDFQMWAxUDFwMYAxYDFwMYAxcDGQMaAxgDGQMaAxkDGwP/Av4CHAP/AhwDHQMeAx8DIAMeAyADIQMfAyIDIwMfAyMDIAMiAyQDJQMiAyUDIwMkAyYDJwMkAycDJQMoAykDKgMoAyoDKwMsAy0DKQMsAykDLgMmAy0DLwMmAy8DJwMtAywDMAMtAzADLwMxAy4DKQMxAykDKAMtAyYDKgMtAyoDKQMrAzIDMwMrAzMDNAMvAzADNQMvAzUDNgM3AzgDLgM3Ay4DMQMYAxoDOQMYAzkDOgMWAxgDOgMWAzoDOwMUAxYDOwMUAzsDPAMjAyUDPQMjAz0DPgM/A0AD/QI/A/0C/AIOAfcA+gAOAfoAQQMBAwADEQMBAxEDEAMAAwQDEwMAAxMDEQMEAwYDFQMEAxUDEwMGAwgDFwMGAxcDFQMIAwoDGQMIAxkDFwMKAwwDGwMKAxsDGQMDA0IDQwMDA0MDBQMLA0QDRQMLA0UDDQMJA0YDRAMJA0QDCwMHA0cDRgMHA0YDCQMFA0MDRwMFA0cDBwNCA0gDSQNCA0kDQwNEA0oDSwNEA0sDRQNDA0kDTANDA0wDRwNHA0wDTQNHA00DRgNGA00DSgNGA0oDRANIA04DTwNIA08DSQNKA1ADUQNKA1EDSwNJA08DUgNJA1IDTANMA1IDUwNMA1MDTQNNA1MDUANNA1ADSgNOA1QDVQNOA1UDTwNQA1YDVwNQA1cDUQNPA1UDWANPA1gDUgNSA1gDWQNSA1kDUwNTA1kDVgNTA1YDUANUA1oDWwNUA1sDVQNWA1wDXQNWA10DVwNVA1sDXgNVA14DWANYA14DXwNYA18DWQNZA18DXANZA1wDVgNaA2ADYQNaA2EDWwNcA2IDYwNcA2MDXQNbA2EDZANbA2QDXgNeA2QDZQNeA2UDXwNfA2UDYgNfA2IDXANmA2cDaANmA2gDaQNqA2sDbANqA2wDbQNpA2gDbgNpA24DbwNvA24DcANvA3ADcQNxA3ADawNxA2sDagNyA3MDdANyA3QDdQN1A3QDdgN1A3YDdwN4A3kDegN4A3oDewN8A30DfgN8A34DfwN7A3oDcwN7A3MDcgN/A34DgAN/A4ADgQOCA4MDhAOCA4QDhQODA4YDhwODA4cDhAOIA4kDigOIA4oDiwOMA4IDhQOMA4UDjQOOA48DkAOOA5ADkQOGAxIBFAGGAxQBhwOSA5MDFgGSAxYBFQGJA4gDkwOJA5MDkgOQA5QDlQOQA5UDkQOWA5cDHAOWAxwD/gIDAwIDmAMDA5gDQgNIA0IDmANIA5gDmQNOA0gDmQNOA5kDmgNUA04DmgNUA5oDmwNaA1QDmwNaA5sDnANgA1oDnANgA5wDnQOeA58DoAOeA6ADoQOiA6gApwCiA6cAowOfAKIApAOfAKQDpQOmA6cDqAOmA6gDowOmA9IA0QCmA9EA5ACpA6UDpAOpA6QDqgOgA58DqQOgA6kDqgOtAK4AygCtAMoA1QCjAKYAzwCjAM8AzQB1AHYAfwB1AH8AfgCnAKoAzACnAMwA0gCxALQAwQCxAMEAwAB4AHoAgwB4AIMAggC2ALcAxAC2AMQAxwCsAK0A1QCsANUA0wB2AHgAggB2AIIAfwCqAKMAzQCqAM0AzAC0ALkAuwC0ALsAwQC3ALEAwAC3AMAAxACuALAAxgCuAMYAygB+ALsAuQB+ALkAdQCmAKwA0wCmANMAzwCwALYAxwCwAMcAxgB6AHwAhQB6AIUAgwAdAxwDqwMdA6sDrAOXA60DqwOXA6sDHAMlAycDrgMlA64DPQM2A64DJwM2AycDLwP5AvgCrwP5Aq8DsAOxA7IDswOxA7MDtAO1A7YDtAO1A7QDswO3A7MDsgO3A7IDuAO3A7kDtQO3A7UDswO6A7sDvAO6A7wDvQMqA74DMgMqAzIDKwMmAyQDvgMmA74DKgO/A8ADNwO/AzcDMQPBA78DMQPBAzEDKAMoAysDNAMoAzQDwQO9A7wDwgO9A8IDwwPEA8UDtgPEA7YDtQPEA8YDugPEA7oDvQPHA8gD/QLHA/0CQAPJA8oDywPJA8sDzAM8AzsDzQM8A80DzgM7AzoDzwM7A88DzQM6AzkD0AM6A9ADzwPRA9IDDwPRAw8DywPTA9QDAgPTAwIDAQPVA9EDywPVA8sDygPTA9YDHQPTAx0DrAPSA9YDEAPSAxADDwPXA5gDAgPXAwID1APYA9kDfQPYA30DfAPaA9sD2QPaA9kD2APcA40DhQPcA4UD3QN3A3YD3gN3A94D3wOBA4ADeQOBA3kDeAOsA6sD4AOsA+AD4QPiA+MD5APiA+QD5QPmA5kDmAPmA5gD1wPnA+gD6QPnA+kD6gPrA+wD7QPrA+0D7gPvA/AD7APvA+wD6wPxA/IDnQPxA50DnAPzA/EDnAPzA5wDmwP0A/MDmwP0A5sDmgP1A/QDmgP1A5oDmQP2A2ADnQP2A50D9wOQA/gD+QOQA/kDlAP6A/sD/AP6A/wD/QOPA/4D+AOPA/gDkAP/AwAEAQT/AwEEAgQDBAQE/gMDBP4DjwOUA/kDAASUAwAE/wMFBAYEBwQFBAcECAQJBOID5QMJBOUDCgQLBAwE4gMLBOIDCQQNBA4EDwQNBA8EEAQIBAcEDAQIBAwECwQKBOUDEQQKBBEEEgTkA3sDcgPkA3IDEwQUBHwDfwMUBH8DFQTjA3gDewPjA3sD5AMWBIEDeAMWBHgD4wMXBHcD3wMXBN8DGAQVBH8DgQMVBIEDFgQZBBoEGwQZBBsEHAQdBB4EFwEdBBcBFgFBAx8EIARBAyAEIQQiBCMEDwEiBA8BDgEiBA4BQQMiBEEDIQQkBCUEGAEkBBgBFwGUA/8DJgSUAyYElQP/AwIE8AP/A/ADJgQnBCgEKQQnBCkEKgQgBB8EKwQgBCsELATuAu0CKATuAigEJwQtBCIEIQQtBCEELgQtBC8EIwQtBCMEIgTwAwIEMATwAzAE7AMxBDIEiAMxBIgDiwMyBDMEkwMyBJMDiAMuBCEEIAQuBCAENAT6Ah4DIQP6AiED+wLsAzAE+gPsA/oD7QO9A8MDxQO9A8UDxAO1A7kDxgO1A8YDxAP8Av8C0gP8AtID0QOsAzUE1AOsA9QD0wM/A/wC0QM/A9ED1QMBAxAD1gMBA9YD0wP/Ah0D1gP/AtYD0gM2BNcD1AM2BNQDNQQ3BOYD1wM3BNcDNgQ4BPUDmQM4BJkD5gM5BDoEBAQ5BAQEAwQ7BDwEBgQ7BAYEBQQ9BNgDfAM9BHwDFAQyBD4EPwQyBD8EMwQyBDEEQAQyBEAEPgTtA/oD/QPtA/0DQQQzBD8EQgQzBEIEHQRDBEQERQRDBEUERgRHBG8DcQNHBHEDSAQbBEkESgQbBEoEHARLBEwETQRLBE0ETgRPBB4EUARPBFAEUQTwAOoA7QDwAO0A9ABEBFIEUwREBFMERQQwBFQE+wMwBPsD+gMeBB0EQgQeBEIEUARVBGkDbwNVBG8DRwRWBHUDdwNWBHcDFwQzBB0EFgEzBBYBkwNXBFgEGgRXBBoEGQRZBGoDbQNZBG0DWgT2A2YDaQP2A2kDVQRbBFwEDgRbBA4EDQRnA2YD6gNnA+oD6QNIBHEDagNIBGoDWQRPBBkEHARPBBwEJAQ0BF0EUAQ0BFAEQgTaANsA7QDaAO0A6gCKAagBGwKKARsCGgLwAhsCqAHwAqgB9wIZAhwCXgQZAl4EXwQcAu8CYAQcAmAEXgSxA7QD+QKxA/kCsAO0A7YD+gK0A/oC+QIeA/oCtgMeA7YDxQPFA8MDHwPFAx8DHgMiAx8DwwMiA8MDwgMgAyMDPgMgAz4DYQQhAyADYQQhA2EEYgRiBGME+wJiBPsCIQNjBGQE+AJjBPgC+wKvA/gCZASvA2QEZQRmBGcEaARmBGgEaQRqBLgDsgNqBLIDawRrBLIDsQNrBLEDbARsBLEDsANsBLADbQRtBLADrwNtBK8DbgRpATEBMAFpATABbAFvBMkDzANvBMwDcAQPAw4DzAMPA8wDywMOAxIDcAQOA3AEzAO8A7sDMwO8AzMDMgPCA7wDMgPCAzIDvgMkAyIDwgMkA8IDvgNvBHAEPANvBDwDzgMSAxQDPAMSAzwDcAQ6BDkEcQQ6BHEEcgRzBHQEPARzBDwEOwQGBBQEFQQGBBUEBwRSBEQEdQRSBHUEdgR2BHUELAR2BCwEKwRmA/YD9wNmA/cD6gMcBEoEJQQcBCUEJARkA0cESARkA0gEZQMZBE8EUQQZBFEEVwQCBAEEVAQCBFQEMARhA1UERwRhA0cEZAMTBHIDdQMTBHUDVgRiA1kEWgRiA1oEYwNgA/YDVQRgA1UEYQMSBBEEXAQSBFwEWwRlA0gEWQRlA1kEYgMeBE8EJAQeBCQEFwFDBFcEUQRDBFEEdwR3BFEEUAR3BFAEXQR4BHkEegR4BHoEewR8BH0EfgR8BH4EfwSABIEEfQSABH0EfASCBIMEgQSCBIEEgASEBIUEgwSEBIMEggSGBDYAAgCGBAIAewSHBFQAUACHBFAAiASJBIoEiwSJBIsEjASIBFAATACIBEwAjQSOBI8EkASOBJAEkQSNBEwASwCNBEsAjASSBJMElASSBJQElQSJBEQAQACJBEAAlgSXBJgEkwSXBJMEkgSWBEAAPACWBDwAmQSZBDwANgCZBDYAhgSaBJsEnASaBJwEnQSeBJ8EoASeBKAEoQSiBKMEpASiBKQEpQR4BAEAhQR4BIUEhASmBKcEowSmBKMEogR/BH4EpwR/BKcEpgSoBKkEqgSoBKoEqwSsBK0ErgSsBK4ErwSwBLEEsgSwBLIEswS0BHkEtQS0BLUEtgS3BLgEuQS3BLkEugSrBKoEuwSrBLsEvASzBLIEvQSzBL0EvgS2BLUEvwS2BL8EwASKBMEEwgSKBMIEiwTBBIoEuATBBLgEtwTDBMQExQTDBMUExgS+BL0ExwS+BMcEyATABL8EyQTABMkEygTLBMwEiwTLBIsEwgTNBM4EzwTNBM8E0ATKBMkE0QTKBNEE0gTTBNQEzATTBMwEywTVBNYEegTVBHoE1wTSBNEEsQTSBLEEsAR5BLQE1wR5BNcEegTYBNkE1ATYBNQE0wS6BLkE1gS6BNYE1QTaBLoE1QTaBNUE2wTcBKgEqwTcBKsE3QTeBKwErwTeBK8E3wTgBLAEswTgBLME4QTiBLQEtgTiBLYE4wTkBLcEugTkBLoE2gTdBKsEvATdBLwE5QThBLMEvgThBL4E5gTjBLYEwATjBMAE5wTBBOgE6QTBBOkEwgToBMEEtwToBLcE5ATqBMMExgTqBMYE6wTmBL4EyATmBMgE7ATnBMAEygTnBMoE7QTuBMsEwgTuBMIE6QTvBM0E0ATvBNAE8ATtBMoE0gTtBNIE8QTyBNMEywTyBMsE7gTbBNUE1wTbBNcE8wTxBNIEsATxBLAE4AS0BOIE8wS0BPME1wT0BNgE0wT0BNME8gT1BPIE7gT1BO4E9gT3BNsE8wT3BPME+AT5BPEE4AT5BOAE+gTiBPsE+ATiBPgE8wT8BPQE8gT8BPIE9QT9BNoE2wT9BNsE9wT+BNwE3QT+BN0E/wQABd4E3wQABd8EAQX6BOAE4QT6BOEEAgX7BOIE4wT7BOMEAwUEBeQE2gQEBdoE/QT/BN0E5QT/BOUEBQUCBeEE5gQCBeYEBgUDBeME5wQDBecEBwXoBAgFCQXoBAkF6QQIBegE5AQIBeQEBAUKBeoE6wQKBesECwUGBeYE7AQGBewEDAUHBecE7QQHBe0EDQX2BO4E6QT2BOkECQUOBe8E8AQOBfAEDwUNBe0E8QQNBfEE+QQQBfsEAwUQBQMFEQUSBQQF/QQSBf0EEwUUBf8EBQUUBQUFFQUWBQIFBgUWBQYFFwURBQMFBwURBQcFGAUIBRkFGgUIBRoFCQUZBQgFBAUZBQQFEgUbBQoFCwUbBQsFHAUXBQYFDAUXBQwFHQUYBQcFDQUYBQ0FHgUfBfYECQUfBQkFGgUgBQ4FDwUgBQ8FIQUeBQ0F+QQeBfkEIgUjBfUE9gQjBfYEHwUkBfcE+AQkBfgEJQUiBfkE+gQiBfoEJgX7BBAFJQX7BCUF+AQnBfwE9QQnBfUEIwUTBf0E9wQTBfcEJAUoBf4E/wQoBf8EFAUpBQAFAQUpBQEFKgUmBfoEAgUmBQIFFgUQBSsFLAUQBSwFJQUtBScFIwUtBSMFLgUvBRMFJAUvBSQFMAUxBSgFFAUxBRQFMgUzBSkFKgUzBSoFNAU1BSYFFgU1BRYFNgUrBRAFEQUrBREFNwU4BRIFEwU4BRMFLwUyBRQFFQUyBRUFOQU2BRYFFwU2BRcFOgU3BREFGAU3BRgFOwUZBTwFPQUZBT0FGgU8BRkFEgU8BRIFOAU+BRsFHAU+BRwFPwU6BRcFHQU6BR0FQAU7BRgFHgU7BR4FQQVCBR8FGgVCBRoFPQVDBSAFIQVDBSEFRAVBBR4FIgVBBSIFRQUuBSMFHwUuBR8FQgUwBSQFJQUwBSUFLAVFBSIFJgVFBSYFNQVGBUEFRQVGBUUFRwVFBTUFSAVFBUgFRwU1BTYFSQU1BUkFSAU6BUAFSgU6BUoFSwVMBS0FLgVMBS4FTQVDBUQFTgVDBU4FTwUzBTQFUAUzBVAFUQUxBTIFUgUxBVIFUwVUBSsFNwVUBTcFVQUyBTkFVgUyBVYFUgUwBVcFWAUwBVgFLwVJBTYFOgVJBToFSwUuBUIFWQUuBVkFTQU8BVoFWwU8BVsFPQVCBT0FWwVCBVsFWQVcBT4FPwVcBT8FXQU8BTgFXgU8BV4FWgU4BS8FWAU4BVgFXgUwBSwFXwUwBV8FVwVUBV8FLAVUBSwFKwU3BTsFYAU3BWAFVQU7BUEFRgU7BUYFYAVEBTMFUQVEBVEFTgUpBTMFRAUpBUQFIQUABSkFIQUABSEFDwUPBfAE3gQPBd4EAAVGBWEFYgVGBWIFYAVaBWMFZAVaBWQFWwVeBWUFYwVeBWMFWgVcBWYFZwVcBWcFVgVSBWgFaQVSBWkFUwVXBWoFawVXBWsFWAVKBWwFbQVKBW0FSwVVBW4FbwVVBW8FVAVYBWsFZQVYBWUFXgVPBXAFbAVPBWwFSgVHBXEFYQVHBWEFRgVgBWIFbgVgBW4FVQVfBXIFagVfBWoFVwVZBXMFdAVZBXQFTQVQBXUFdgVQBXYFUQVIBXcFcQVIBXEFRwVNBXQFeAVNBXgFTAVbBWQFcwVbBXMFWQVWBWcFaAVWBWgFUgVJBXkFdwVJBXcFSAVUBW8FcgVUBXIFXwVRBXYFegVRBXoFTgVLBW0FeQVLBXkFSQVwBXsFfAVwBXwFbAVxBX0FfgVxBX4FYQVqBX8FgAVqBYAFawV0BYEFggV0BYIFeAVzBYMFgQVzBYEFdAV1BYQFhQV1BYUFdgV3BYYFfQV3BX0FcQVvBYcFiAVvBYgFcgVkBYkFgwVkBYMFcwVnBYoFiwVnBYsFaAV5BYwFhgV5BYYFdwVjBY0FiQVjBYkFZAVlBY4FjQVlBY0FYwV2BYUFjwV2BY8FegVtBZAFjAVtBYwFeQViBZEFkgViBZIFbgVrBYAFjgVrBY4FZQVmBZMFigVmBYoFZwVoBYsFlAVoBZQFaQVsBXwFkAVsBZAFbQVuBZIFhwVuBYcFbwVhBX4FkQVhBZEFYgVyBYgFfwVyBX8FagWDBZUFlgWDBZYFgQWEBZcFmAWEBZgFhQWGBZkFmgWGBZoFfQWHBZsFnAWHBZwFiAWJBZ0FlQWJBZUFgwWKBZ4FnwWKBZ8FiwWMBaAFmQWMBZkFhgWNBaEFnQWNBZ0FiQWOBaIFoQWOBaEFjQWFBZgFowWFBaMFjwWQBaQFoAWQBaAFjAWRBaUFpgWRBaYFkgWABacFogWABaIFjgWTBagFngWTBZ4FigWLBZ8FqQWLBakFlAV8BaoFpAV8BaQFkAWSBaYFmwWSBZsFhwV+BasFpQV+BaUFkQWIBZwFrAWIBawFfwV7Ba0FqgV7BaoFfAV9BZoFqwV9BasFfgV/BawFpwV/BacFgAWBBZYFrgWBBa4FggWvBbAFsQWvBbEFsgWzBbQFtQWzBbUFtgW3BbgFuQW3BbkFugW7BbwFvQW7Bb0FvgW/BcAFwQW/BcEFwgW8BbsFwwW8BcMFxAXABb8FxQXABcUFxgWyBbEFxwWyBccFyAXJBcoFywXJBcsFzAW+Bb0FzQW+Bc0FzgXPBdAF0QXPBdEF0gXTBdQF1QXTBdUF1gW4BbcFygW4BcoFyQXGBcUF1wXGBdcF2AXWBdUF2QXWBdkF2gXbBdwFzgXbBc4FzQXdBd4F1AXdBdQF0wW0BbMFsAW0BbAFrwXQBc8FzAXQBcwFywXcBdsF3wXcBd8F4AXeBd0F2AXeBdgF1wXaBdkF4QXaBeEF4gXjBeQF5QXjBeUF5gW2BbUF4AW2BeAF3wW6BbkF5AW6BeQF4wXIBccFwgXIBcIFwQXiBeEF5gXiBeYF5QXQBZsFpgXQBaYF0QWqBbYF3wWqBd8FpAXFBZ8FngXFBZ4F1wWnBbcFugWnBboFogXRBaYFpQXRBaUFxAWoBd4F1wWoBdcFngXbBaAFpAXbBaQF3wW/BakFnwW/BZ8FxQWiBboF4wWiBeMFoQWhBeMF5gWhBeYFnQWzBa0FowWzBaMFsAWgBdsFzQWgBc0FmQWwBaMFmAWwBZgFsQXhBZUFnQXhBZ0F5gWbBdAFywWbBcsFnAWpBb8FwgWpBcIF5wW9BZoFmQW9BZkFzQWxBZgFlwWxBZcFxwXZBZYFlQXZBZUF4QXoBekFoQPoBaEDoAPqBeADqwPqBasDrQPhA+sFNQThAzUErAPsBegFoAPsBaADqgOqA6QDpwOqA6cD7AWkA6IAqAOkA6gDpwPtBagDogDtBaIAoQBWACUA7gVWAO4F7wXwBe4FJQDwBSUAJADxBfAFJADxBSQAKACaBK0EzwSaBM8EoQStBKwE0AStBNAEzwSsBN4E8ASsBPAE0ATyBdADOQPyBTkD8wX0BRoDGwP0BRsD9QX2BVEDVwP2BVcD9wX4BVoEbQP4BW0D+QX6BUsDUQP6BVED9gX5BW0DbAP5BWwD+wVaBPgF/AVaBPwFYwP9BUUDSwP9BUsD+gX+BQwDDQP+BQ0D/wUABl0DYwMABmMD/AX/BQ0DRQP/BUUD/QX3BVcDXQP3BV0DAAYBBv8F/QUBBv0FAgYDBgAG/AUDBvwFBAYFBv4F/wUFBv8FAQYGBvcFAAYGBgAGAwYHBvYF9wUHBvcFBgYIBvoF9gUIBvYFBwYJBvgF+QUJBvkFCgYCBv0F+gUCBvoFCAb4BQkGBAb4BQQG/AUKBvkF+wUKBvsFCwYMBgoGCwYMBgsGDQYOBgcGBgYOBgYGDwYPBgYGAwYPBgMGEAYQBgMGBAYQBgQGEQYSBgUGAQYSBgEGEwYJBhQGEQYJBhEGBAYTBgEGAgYTBgIGFQYUBgkGCgYUBgoGDAYVBgIGCAYVBggGFgYWBggGBwYWBgcGDgYaA/QF8wUaA/MFOQMXBvQF9QUXBvUFGAb+BQUGGAb+BRgG9QUFBhIGGQYFBhkGGAb+BfUFGwP+BRsDDAMaBhMGFQYaBhUGGwYbBhUGFgYbBhYGHAYcBhYGDgYcBg4GHQYdBg4GDwYdBg8GHgYeBg8GEAYeBhAGHwYgBhIGEwYgBhMGGgYhBhkGEgYhBhIGIAYiBiMG0AMiBtAD8gUjBiQGzwMjBs8D0AMkBiUGzQMkBs0DzwMlBiYGzgMlBs4DzQMmBicGbwQmBm8EzgMnBigGyQMnBskDbwQoBikGygMoBsoDyQMqBikGugMqBroDxgMqBisGPwMqBj8D1QMsBisGuQMsBrkDtwMsBi0GxwMsBscDQAMuBi0GuAMuBrgDagQZARwBYwEZAWMBYgEvBmMBHAEvBhwBLQEwBjEG9QIwBvUCpgEyBjAGpgEyBqYBjQEzBjQGjAEzBowByAE1BjMGyAE1BsgBxwE2BjUGxwE2BscB2QE2BjcGwgE2BsIBvwE4BjcG2gE4BtoBzAE5BjgGzAE5BswBywE6BjkGywE6BssBMwI6BjsGSgI6BkoCLAI8BjsGQgI8BkICVQI9BjwGVQI9BlUCZwI9Bj4GfAI9BnwCXwI+Bj8GlgI+BpYCfAJABj8GjAJABowCogJBBkAGogJBBqICtgJBBkIGzAJBBswCrgJCBkMG1AJCBtQCzAJDBkQG5gJDBuYC1AJFBkQG2gJFBtoC4QJFBkYG0wJFBtMC5QJGBkcGywJGBssC0wJIBkcGxQJIBsUCuAJIBkkGmQJIBpkCrQJKBkkGpAJKBqQCjwJLBkoGjwJLBo8CcAJLBkwGXgJLBl4CewJMBk0GTAJMBkwCXgJOBk0GVwJOBlcCRQJPBk4GRQJPBkUCMAJPBlAGxAFPBsQBKwJRBlAG0wFRBtMB0gFSBlEG0gFSBtIB0QFTBlIG0QFTBtEB0AFTBlQGugFTBroBvgFVBlQGzwFVBs8BzgFVBlYG1wFVBtcBuwFXBlgG9AJXBvQC1AFYBlkG8QJYBvEC9AJnAVoGLwZnAS8GLQFnAWgBWwZnAVsGWgbAA78DJAbAAyQGIwa/A8EDJQa/AyUGJAbBAzQDJgbBAyYGJQY0AzMDJwY0AycGJgYzA7sDKAYzAygGJwa7A7oDKQa7AykGKAbVA8oDKQbVAykGKgbGA7kDKwbGAysGKgZAAz8DKwZAAysGLAa3A7gDLQa3Ay0GLAZcBl0GZgFcBmYBNQFeBlsGaAFeBmgBawFeBmsBagFeBmoBXwbzAvICMQbzAjEGMAbVAfMCMAbVATAGMga8AdYBNAa8ATQGMwa9AbwBMwa9ATMGNQa/Ab0BNQa/ATUGNgbZAdoBNwbZATcGNgbDAcIBNwbDATcGOAbFAcMBOAbFATgGOQYsAsUBOQYsAjkGOgYzAkICOwYzAjsGOgZNAkoCOwZNAjsGPAZfAk0CPAZfAjwGPQZnAoQCPgZnAj4GPQaEAowCPwaEAj8GPgaaApYCPwaaAj8GQAauApoCQAauAkAGQQa2AsICQga2AkIGQQbCAtkCQwbCAkMGQgbZAtoCRAbZAkQGQwblAuYCRAblAkQGRQbhAs4CRgbhAkYGRQbOAsUCRwbOAkcGRgatAssCRwatAkcGSAa4AqQCSQa4AkkGSAaVApkCSQaVAkkGSgZ7ApUCSgZ7AkoGSwZwAmkCTAZwAkwGSwZpAlcCTQZpAk0GTAZJAkwCTQZJAk0GTgYrAkkCTgYrAk4GTwYwAtMBUAYwAlAGTwbAAcQBUAbAAVAGUQbBAcABUQbBAVEGUga+AcEBUga+AVIGUwbQAc8BVAbQAVQGUwa7AboBVAa7AVQGVQbOAakBVgbOAVYGVQaGAYUBWAaGAVgGVwaFAWAGWQaFAVkGWAZhBl8GagFhBmoBbQFiBmMGZAZiBmQGZQZjBmYGZwZjBmcGZAZmBmgGaQZmBmkGZwZqBmsGbAZqBmwGbQZrBm4GbwZrBm8GbAZuBnAGcQZuBnEGbwZwBnIGcwZwBnMGcQZyBnQGdQZyBnUGcwZ0BnYGdwZ0BncGdQYFAAAAAwAFAAMABgCFBAEAAACFBAAACACDBIUECACDBAgADQCBBIMEDQCBBA0AEAB9BIEEEAB9BBAAEwB+BH0EEwB+BBMAFgCnBH4EFgCnBBYAGQCjBKcEGQCjBBkAHACkBKMEHACkBBwAHwCfBKQEHwCfBB8AIgCcBJsEKACcBCgAJwCTBJgEKgCTBCoAKQCUBJMEKQCUBCkALwCPBJQELwCPBC8AMgA4AAYAAwA4AAMANQA6ADgANQA6ADUAOwA+ADoAOwA+ADsAPwBCAD4APwBCAD8AQwBIAEcASgBIAEoASQBOAEgASQBOAEkATwBSAE4ATwBSAE8AUwBHAEIAQwBHAEMASgCgBPEFKACgBCgAmwS4AGcAaAC4AGgAsgCrAGIAYwCrAGMAbACcAFgAWQCcAFkAXACgAFUAVgCgAFYAoQBrAGQAZQBrAGUArwB3AG4AbwB3AG8AeQB5AG8AcAB5AHAAewAPAAwAZAAPAGQAYwCkAGAAYQCkAGEApQA9AEEAcQA9AHEAagCpAF8AYACpAGAApAChAFYA7wWhAO8F7QWiA10AXgCiA14AqAByAG0AbgByAG4AdwCvAGUAZgCvAGYAtQC1AGYAZwC1AGcAuABBAEYAbQBBAG0AcQCzAGkAagCzAGoAdAClAGEAYgClAGIAqwAuAC0AWgAuAFoAWQCyAGgAaQCyAGkAswCeAFcAWACeAFgAnACoAF4AXwCoAF8AqQDwBSAAIQDwBSEA7gV4BmEGbQF4Bm0BbAEwAXkGeAYwAXgGbAF6BnsGfAZ6BnwGfQZ+Bn8GgAZ+BoAGgQaCBoMGhAaCBoQGhQaGBocGfwaGBn8GfgaCBoUGLAGCBiwBKwE3ATYBXwY3AV8GYQaIBokGgwaIBoMGggaIBoIGKwGIBisBKgF9BnwGhwZ9BocGhgY3AYoGbgE3AW4BOAGLBowGjQaLBo0GjgZ1BncGjwZ1Bo8GkAZzBnUGkAZzBpAGkQZxBnMGkQZxBpEGkgaSBpMGbwaSBm8GcQZKAU4B6gFKAeoB6QGUBuoBTgGUBk4BTQGVBpYGbgGVBm4BigZFAUoBcwFFAXMBRwE/AUUBRwE/AUcBQgE0AT8BQgE0AUIBOwE7AToBNQE7ATUBNAE1AToBlwY1AZcGXAYtAScBHgEtAR4BZwGEAZgGYAaEAWAGhQE6AT0BZAE6AWQBlwZlAWQBPQFlAT0BQQHxBSIAIADxBSAA8AWZBjIAMwCZBjMAmgaaBjMANACaBjQAmwacBpsGNACcBjQAVwDvBe4FIQDvBSEAXQCdBp4GngCdBp4AnQDoBewF5ADoBeQA4wDpBegF4wDpBeMABQFpASEBIgFpASIBMQExASIBJQExASUBLgGTBp8GbAaTBmwGbwYvAaAGeQYvAXkGMAEdASEBawEdAWsBaAHqBYwDjQPqBY0D4APtBaIDowPtBaMDqAPSAKYDowPSAKMDpwCnA6YD5ACnA+QA7AWhBnoGfQahBn0GiwbhA+ADjQPhA40D3AObAJoAjgabAI4GjQaVBJQEjwSVBI8EjgSlBKQEnwSlBJ8EngS8BLsExAS8BMQEwwTIBMcEzgTIBM4EzQTlBLwEwwTlBMME6gTsBMgEzQTsBM0E7wQFBeUE6gQFBeoECgUMBewE7wQMBe8EDgUVBQUFCgUVBQoFGwUdBQwFDgUdBQ4FIAU5BRUFGwU5BRsFPgVABR0FIAVABSAFQwVABUMFTwVABU8FSgVWBTkFPgVWBT4FXAVdBaIGZgVdBWYFXAVOBXoFcAVOBXAFTwV6BY8FewV6BXsFcAWiBqMGkwWiBpMFZgWjBqQGqAWjBqgFkwWPBaMFrQWPBa0FewXVBa4FlgXVBZYF2QW3BacFrAW3BawFygW8BasFmgW8BZoFvQWtBbMFtgWtBbYFqgXHBZcF5wXHBecFwgXUBaQGrgXUBa4F1QXeBagFpAbeBaQG1AWfBqUGbQafBm0GbAagBJ8EIgCgBCIA8QWQBI8EMgCQBDIAmQbtBe8FXQDtBV0AogOeBpwGVwCeBlcAngCmBqcGYASmBmAE7wKoBqEGiwaoBosGjgapBjYBOQGpBjkBYQEnASYBHwEnAR8BHgFhAWYBXQZhAV0GqQasAXMBSgGsAUoB6QGqBqsGYgaqBmIGZQaVBooGeAaVBngGeQZzAawBgwFzAYMBdAHvAvACrAbvAqwGpgZ5BqAGrQZ5Bq0GlQauBqwG8AKuBvAC9wL3AvYCrwb3Aq8GrgawBq8G9gKwBvYC9QKXBmQBYwGXBmMBLwZcBpcGLwZcBi8GWgZaBlsGXQZaBl0GXAapBl0GWwapBlsGXgZeBl8GNgFeBjYBqQaxBrIGLwGxBi8BLgGKBjcBYQaKBmEGeAazBrAG9QKzBvUCMQYxBvICtAYxBrQGswa1BrQG8gK1BvIC8QK2BrUG8QK2BvECWQZZBmAGtwZZBrcGtgZgBpgGuAZgBrgGtwagBm8BcgGgBnIBrQa5BroGuwa5BrsGvAagBi8BsgagBrIGbwFoBIEGiwBoBIsAhgBpBm0GpQZpBqUGvQa9Br4GZwa9BmcGaQZnBH4GgQZnBIEGaAS+Br8GZAa+BmQGZwa/BsAGZQa/BmUGZAaMBoYGfgaMBn4GZwTBBsIGwwbBBsMGxAZlBsAGxQZlBsUGqgbGBscGqgbGBqoGxQbHBsYGyAbHBsgGyQbJBsgGygbJBsoGywbBBswGywbBBssGygbNBswGwQbNBsEGxAYuBs4GxwMuBscDLQbPBtAG0QbPBtEG0gaVAI8AgwaVAIMGiQaPAI4AhAaPAIQGgwbTBtQG1QbTBtUG1gbXBoQGjgDXBo4AgAbYBtkG2gbYBtoGzwbUBtsG3AbUBtwG1QbdBt4G3wbdBt8G4AbhBuIG2QbhBtkG2AbgBt8G4gbgBuIG4QbjBtsG5AbjBuQG5QbmBucG6AbmBugG2gbjBuUG3gbjBt4G3QbZBukG5gbZBuYG2gbiBuoG6QbiBukG2QbrBuwGzAbrBswGzQbKBu0GwgbKBsIGwQbsBu4GywbsBssGzAbuBu8GyQbuBskGywbwBtcGgAbwBoAGfwZ/BocG8QZ/BvEG8AbvBvIGxwbvBscGyQbyBqsGqgbyBqoGxwbzBvQG9QbzBvUG9gb0BvcG+Ab0BvgG9QYAAQEBCQEAAQkB+Qb/AAAB+Qb/APkG+gYFAf8A+gYFAfoG+wb7BvwG6QX7BukFBQH8Bv0GoQP8BqED6QX9Bv4GngP9Bp4DoQP/BvMG9gb/BvYGAAcoBAEHAgcoBAIHKQTtAgMHAQftAgEHKAT7AAQHBQf7AAUH/QD4ABABBgf4AAYH+QD5AAYHBAf5AAQH+wD9AAUHAwf9AAMH7QL4BvcGBwf4BgcHCAcIBwcHCQcIBwkHCwELAQkHEQELAREBDAEABwoH7QYAB+0G/wYKBwsHwgYKB8IG7QYLBwwHwwYLB8MGwgaZAKgGjgaZAI4GmgDEBsMGDQfEBg0HDgfaBugG0AbaBtAGzwYPBxAH1AYPB9QG0wYRB9gGzwYRB88G0gYQB+QG2wYQB9sG1AYSB90G4AYSB+AGEwcUB+EG2AYUB9gGEQcTB+AG4QYTB+EGFAcVB9wG2wYVB9sG4wYVB+MG3QYVB90GEgffBhYH6gbfBuoG4gYXB/EGhwYXB4cGfAYYBxcHfAYYB3wGewYZB3ABGAcZBxgHewYZBxoHcQEZB3EBcAHTBtYGGwfTBhsHHAfeBh0HFgfeBhYH3wblBh4HHQflBh0H3gblBuQGHwflBh8HHgduBCAH5wZuBOcG5gbkBhAHIQfkBiEHHwciB84GHwciBx8HIQcNB8MGDAcNBwwHIwdBA/oA/ABBA/wAHwQfBPwA/gAfBP4AKwQTAQoBDQETAQ0BDwH4APcADQH4AA0BDAEIBwsBCgEIBwoBEgErBP4A7gIrBO4CdgT2BvUGgwP2BoMDggP1BvgGhgP1BoYDgwMAB/YGggMAB4IDjAP4BggHEgH4BhIBhgMjBwwHlwMjB5cDlgMMBwsHrQMMB60DlwNSBCcEKgRSBCoEUwR2BO4CJwR2BCcEUgQKB+oFrQMKB60DCwcKBwAHjAMKB4wD6gWWA/4C/QKWA/0CyAMdB2oEawQdB2sEFgebAI0GZgSbAGYEnQCdAGYEaQSdAGkEnQZ9BoYGjAZ9BowGiwaOAIsAgQaOAIEGgAbNBsQGDgfNBg4HJAe7BroGHAe7BhwHGwdwAW8BsgZwAbIGGAe3BhsH1ga3BtYGtgbWBtUGtQbWBrUGtgYXBxgHsgYXB7IGsQaxBiUH8QaxBvEGFwfVBtwGtAbVBrQGtQbcBhUHswbcBrMGtAYlASUHsQYlAbEGLgEVBxIHsAYVB7AGswYlByYH8AYlB/AG8QavBrAGEgevBhIHEwclASQBJgclASYHJQcnByYHJAEnByQBIwGFBicHIwGFBiMBLAEnB9cG8AYnB/AGJgfXBicHhQbXBoUGhAauBq8GEweuBhMHFAesBq4GFAesBhQHEQcRB9IGpgYRB6YGrAbSBtEGpwbSBqcGpga8BrsGuAa8BrgGKAdtBmkGaAZtBmgGagbuAykHKgfuAyoHKwcsBy0HKwcsBysH5wPyAy4HLQfyAy0HLAcvB+8DLgcvBy4HMAcxBy8HMAcxBzAHMgczBzEHMgczBzIHNAc1BzMHNAc1BzQHNgdLBDUHNgdLBDYHNwc4BDgHOQc4BDkHNwcwBy4H8gMwB/ID8QMrByoH6AMrB+gD5wM2BzQH9AM2B/QD9QM3BzYH9QM3B/UDOAT3AywH5wP3A+cD6gMyBzAH8QMyB/ED8wM0BzIH8wM0B/MD9AOdA/IDLAedAywH9wPmAzcEOAfmAzgHOAS4BrsGGwe4BhsHtwY6BzsHPAc6BzwHPQfTBhwHOgfTBjoHDwc7BzoHHAc7BxwHuga5Bj4HOwe5BjsHugY6Bz0HPwc6Bz8HDwc/ByEHEAc/BxAHDwcWB2sEbAQWB2wE6gbqBmwEbQTqBm0E6QbpBm0EbgTpBm4E5gYeBy4GagQeB2oEHQceBx8HzgYeB84GLgavA2UEIAevAyAHbgTIA8cDzgbIA84GIgckBw4HQAckB0AHQQdCB0MHRAdCB0QHRQciByEHPwciBz8HRgdDB3oGRwdDB0cHRAciB0YHDQciBw0HIwcZB0MHQgcZB0IHGgd6BkMHGQd6BhkHewZGB0AHDgdGBw4HDQfIAyIHIwfIAyMHlgM9B0AHRgc9B0YHPweNBowGZwSNBmcEZgRABz0HPAdABzwHQQdFB0QHngNFB54D/gafA54DRAefA0QHRwdHB0gHqQNHB6kDnwNIB0kHpQNIB6UDqQOfAKUDSQefAEkHSgdKB0sHoABKB6AAnwBVAKAASwdVAEsHTAdMB00HJgBMByYAVQAjACYATQcjAE0HTgcnACMATgcnAE4HTwfIBv8G7QbIBu0GygbIBsYG8wbIBvMG/wbGBsUG9AbGBvQG8wb3BvQGxQb3BsUGwAYHB/cGwAYHB8AGvwYJBwcHvwYJB78GvgYRAQkHvgYRAb4GvQbKBawFnAXKBZwFywWXBYQFUAeXBVAH5wWEBXUFUQeEBVEHUAdSB1EHdQVSB3UFUAVTB1IHUAVTB1AFNAU0BSoFVAc0BVQHUwcqBQEFVQcqBVUHVAcBBd8EVgcBBVYHVQffBK8EVwffBFcHVgevBK4EWAevBFgHVwdZB1gHrgRZB64EnQRPB1oHnARPB5wEJwC9BqUGEAG9BhABEQEGBxABpQYGB6UGnwYEBwYHnwYEB58GkwYFBwQHkwYFB5MGkgaSBpEGAweSBgMHBQeRBpAGAQeRBgEHAweQBo8GAgeQBgIHAQerBbwFxAWrBcQFpQXnBVAHlAXnBZQFqQWCBa4FpAaCBaQGowZIB0cHegZIB3oGoQahBqgGSQehBkkHSAdKB0kHqAZKB6gGmQCZAFsASweZAEsHSgdpBGgEhgBpBIYAhQCdBmkEhQCdBoUAfACeBp0GfACeBnwAewDSBdEFxAXSBcQFwwXPBdIFyQXPBckFzAXSBcMFuAXSBbgFyQXDBbsFuQXDBbkFuAW7Bb4F5AW7BeQFuQW+Bc4F5QW+BeUF5AXiBeUFzgXiBc4F3AXcBeAF2gXcBdoF4gXWBdoF4AXWBeAFtQXTBdYFtQXTBbUFtAXdBdMFtAXdBbQFrwWvBbIF2AWvBdgF3QWyBcgFxgWyBcYF2AXABcYFyAXABcgFwQVQB1EHaQVQB2kFlAVTBWkFUQdTBVEHUgdSB1MHMQVSBzEFUwUoBTEFUwcoBVMHVAdUB1UH/gRUB/4EKAVVB1YH3ARVB9wE/gSoBNwEVgeoBFYHVwepBKgEVwepBFcHWAeXBKkEWAeXBFgHWQcqAJgEWgcqAFoHTwdPB04HKwBPBysAKgBOB00HLQBOBy0AKwBaAC0ATQdaAE0HTAdMB0sHWwBMB1sAWgCcBp4GewCcBnsAcABwAFEAmwZwAJsGnAaaBpsGUQCaBlEAUgCZBpoGUgCZBlIAUwBTAFQAkARTAJAEmQaHBNkExQSHBMUEkQTGBMUE2QTGBNkE2ATrBMYE2ATrBNgE9AT0BPwECwX0BAsF6wQcBQsF/AQcBfwEJwUnBS0FPwUnBT8FHAUtBUwFXQUtBV0FPwWiBl0FTAWiBkwFeAV4BYIFowZ4BaMGogYkB1sH6wYkB+sGzQY7Bz4HXAc7B1wHPAdBBzwHXAdBB1wHXQdBB10HWwdBB1sHJAcoB7gGmAYoB5gGXgdfB14HmAZfB5gGhAFgB4cBqgFgB6oBrwHfAZEBkAHfAZAB3AH0AvMC1QH0AtUB1AGrAegB3QGrAd0B3AHeAd0BYQfeAWEHCgLtAWIHXwftAV8HYAcdAhACGgIdAhoCGQKLAYoBGgKLARoCEAIdAhkCXwQdAl8EygI0BjIGjQE0Bo0BjAFWBlcG1AFWBtQB1wHWAdUBMgbWATIGNAapAYYBVwapAVcGVgZfB4QBhwFfB4cBYAe0AbcBYwe0AWMH5gG1AbQB5gG1AeYB5QHlAeIBsQHlAbEBtQGuAbEB4gGuAeIB4QGvAa4B4QGvAeEB7gFgB68B7gFgB+4B7QEoB14HlgYoB5YGlQZfB2IHlgZfB5YGXgeVBq0GvAaVBrwGKAetBnIBuQatBrkGvAZyAXEBPgdyAT4HuQZxARoHXAdxAVwHPgcaB0IHXQcaB10HXAdbB10HQgdbB0IHRQdFB/4G6wZFB+sGWwePAZIBkwGPAZMBkAHcAZABkwHcAZMBqwHdAegB6wHdAesBYQesAekB6AGsAegBqwFjB2QHJgJjByYCBALxAeQB5wHxAecB8gFlB+wBYQdlB2EH6wH2AeMB5AH2AeQB8QEKAu8B4AEKAuAB9QFhB+wB7wFhB+8BCgL1AeAB4wH1AeMB9gFjBwQC5wFjB+cB5gFkB2YHOQJkBzkCJgJmB2cHQAJmB0ACOQJnB2gHUwJnB1MCQAJoB2kHZQJoB2UCUwJpB2oHgwJpB4MCZQJqB2sHigJqB4oCgwJrB2wHoAJrB6ACigJsB20HtAJsB7QCoAJtB24HwAJtB8ACtAJuB+MC2AJuB9gCwALjAuQC6wLjAusC2AJiB+0B7AFiB+wBZQeWBpQGTQGWBk0BbgGWBmIHZQeWBmUHlAbrAeoBlAbrAZQGZQfbAt0C6wLbAusC4ALdAtwC7ALdAuwC6wLsAucC6gLsAuoC6QLcAt8C5wLcAucC7ALfAt4C6ALfAugC5wLGAs8C4wLGAuMCbgduB20HuQJuB7kCxgJtB2wHpQJtB6UCuQJsB2sHkAJsB5ACpQJrB2oHcQJrB3ECkAJqAnECagdqAmoHaQdpB2gHWAJpB1gCagJoB2cHRgJoB0YCWAJnB2YHOgJnBzoCRgJmB2QHuQFmB7kBOgK3AbkBZAe3AWQHYwfsBusG/gbsBv4G/QbuBuwG/QbuBv0G/AbvBu4G/AbvBvwG+wbyBu8G+wbyBvsG+garBvIG+garBvoG+QZiBqsG+QZiBvkGCQEJAQgBYwYJAWMGYgYIAQYBZgYIAWYGYwYGAQcBaAYGAWgGZgZqBmgGBwFqBgcB8QDxAPIAawbxAGsGagbyAO8AbgbyAG4GawbvAPAAcAbvAHAGbgbwAPQAcgbwAHIGcAb0APUAdAb0AHQGcgb1APYAdgb1AHYGdAblA+QDEwTlAxMEEQQMBBYE4wMMBOMD4gMOBBcEGAQOBBgEDwQHBBUEFgQHBBYEDAQ8BD0EFAQ8BBQEBgRcBFYEFwRcBBcEDgQRBBMEVgQRBFYEXATaA9gDPQTaAz0Ebwc9BDwEdAQ9BHQEbwdOBAMEjwNOBI8DjgNNBDkEAwRNBAMETgQvBHAHcQcvBHEHIwRyB0AEMQRyBzEEcweLA3QHcweLA3MHMQR0B3UHdgd0B3YHcwdwB3cHeAdwB3gHcQd5B3IHcwd5B3MHdgd1B3oHewd1B3sHdgd3B3wHfQd3B30HeAd+B3kHdgd+B3YHewc4B38HgAc4B4AHOQdMBIEHggdMBIIHTQQ2BIMHhAc2BIQHNwR/BzgHNwR/BzcEhAc2BDUE6wU2BOsFgwdxBDkETQRxBE0EggeHAxQBeAeHA3gHfQdxB3gHFAFxBxQBEwF6B3UHhQd6B4UHhgeLA4oDhweLA4cHdAeHB4UHdQeHB3UHdAcTAQ8BIwQTASMEcQeEA4cDfQeEA30HiAfdA4UDhAPdA4QDiAeJB9sD2gOJB9oDigeLB3IEcQSLB3EEjAeNB9wD3QONB90DjgePB5AHkQePB5EHkgeTB+sF4QOTB+EDlAeVB38HhAeVB4QHlgeXB5gHmQeXB5kHmgebB5wHnQebB50HngefB34HewefB3sHoAeOB90DiAeOB4gHoQeiB6MHpAeiB6QHpQemB6cHqAemB6gHqQelB6QHqgelB6oHqweMB3EEggeMB4IHrAepB6gHrQepB60HrgevB7AHmAevB5gHlwexB7IHkAexB5AHjweKB9oDbweKB28Hswe0B7UHtge0B7YHtwe4B7kHuge4B7oHuwe8B70Hqge8B6oHvge/B6cHtge/B7YHwAfBB8IHmQfBB5kHwwecB8QHxQecB8UHnQekB8YHvgekB74HqgfHB7UHwgfHB8IHwQeyB8gHyQeyB8kHkAenB78HygenB8oHqAewB8sHzAewB8wHmAfNB84HkQfNB5EHzwfQB9EH0gfQB9IH0wfTB9IHugfTB7oH1AeoB8oH1QeoB9UHrQeQB8kHzweQB88HkQe1B8cHwAe1B8AHtgejB9YHxgejB8YHpAe5B9cH1Ae5B9QHugfYB9kHzgfYB84HzQeYB8wHwweYB8MHmQfEB5wHrQfEB60H1QfWB9oH2wfWB9sHxgfXB9wH3QfXB90H1AfeB9gHzQfeB80H3wfMB+AH4QfMB+EHwwfiB8QH1QfiB9UH4wfkB7wHvgfkB74H5QfmB78HwAfmB8AH5wfoB8EHwwfoB8MH4QfEB+IH6QfEB+kHxQfGB9sH5QfGB+UHvgfqB8cHwQfqB8EH6AfIB+sH7AfIB+wHyQe/B+YH7Qe/B+0HygfLB+4H4AfLB+AHzAffB80HzwffB88H7wfwB9AH0wfwB9MH8QfxB9MH1AfxB9QH3QfKB+0H4wfKB+MH1QfJB+wH7wfJB+8HzwfHB+oH5wfHB+cHwAfyB/MH9AfyB/QH9Qf2B/cH+Af2B/gH+Qf6B/sH/Af6B/wH/Qf+B/8HAAj+BwAIAQgCCAMIBAgCCAQIBQgGCAcICAgGCAgICQj1B/QHCgj1BwoICwgMCA0IDggMCA4IDwgFCAQIEAgFCBAIEQgSCBMI+wcSCPsH+gcUCBUI9wcUCPcH9gcWCBcICggWCAoIGAgZCP8HFwgZCBcIFggaCBsI/AcaCPwHHAgdCB4IHwgdCB8IIAggCB8ICAggCAgIIQgiCCMIGwgiCBsIGggkCA0I+AckCPgHJQgmCCcIEAgmCBAIKAgpCBUIAAgpCAAIKggrCCwILQgrCC0ILggvCDAIMQgvCDEIMggzCDQINQgzCDUINggsCCsINwgsCDcIOAg5CDoIOwg5CDsIPAg9CD4IPwg9CD8IQAhBCEIIQwhBCEMIRAguCC0IRQguCEUIRghACD8INghACDYINQhHCEgISQhHCEkISghLCEwIQghLCEIIQQhNCE4ITwhNCE8IUAg6CDkIRAg6CEQIQwhCCFEIUghCCFIIQwhMCFMIUQhMCFEIQgg0CFQIVQg0CFUINQhWCC8IMghWCDIIVwgvCFYIWAgvCFgIWQhaCCsILghaCC4IWwhcCD0IQAhcCEAIXQhICF4IXwhICF8ISQhgCFAIYQhgCGEIYghjCGQIOwhjCDsIZQhJCF8IZghJCGYIZwgrCFoIaAgrCGgINwhZCFgIYghZCGIIYQhkCGMIaQhkCGkIRghXCDIIZwhXCGcIZghqCGsIVAhqCFQINAhsCDoIQwhsCEMIUghtCE0IUAhtCFAIYAgCCAUI2wcCCNsH2gcFCBEI5QcFCOUH2wfkB+UHEQjkBxEIbgjuB+QHbgjuB24I8gfyB/UH4AfyB+AH7gf1BwsI4Qf1B+EH4AfoB+EHCwjoBwsIbwgtB+sD7gMtB+4DKwcuB+8D6wMuB+sDLQc+BC0ELgQ+BC4EPwQ+BEAELwQ+BC8ELQQ/BC4ENAQ/BDQEQgRXBEMERgRXBEYEWAQ3BzkHTAQ3B0wESwQgBCwEXQQgBF0ENAREBEMEdwREBHcEdQR1BHcEXQR1BF0ELATtA0EEKQftAykH7gMmBPAD7wMmBO8DLweVAyYELweVAy8HMQeRA5UDMQeRAzEHMweOA5EDMweOAzMHNQdOBI4DNQdOBDUHSwRABHIHcAdABHAHLwRyB3kHdwdyB3cHcAd5B34HfAd5B3wHdwc5B4AHgQc5B4EHTARwCL0HsAdwCLAHrweeB50HuQeeB7kHuAe9B7wHywe9B8sHsAedB8UH1wedB9cHuQfFB+kH3AfFB9wH1we8B+QH7ge8B+4HywduCCcI8wduCPMH8gcPCA4IBwgPCAcIBgheCEgINwheCDcIaAhdCEAINQhdCDUIVQhbCC4IRghbCEYIaQg6CGwIZQg6CGUIOwjqB+gHbwjqB28I/gf+BwEI5wf+B+cH6gckCHEIcggkCHIIcwh0CHUIdgh0CHYIKAh3CHgIeQh3CHkIeggpCHsIfAgpCHwIfQh+CH8IgAh+CIAIgQh9CHwIggh9CIIIJQh6CHkIgwh6CIMIHAgZCIQIhQgZCIUIKgiGCIcIdQiGCHUIdAiICIkIigiICIoIIQiBCIAIiwiBCIsIGAgmCIwIfwgmCH8IfghzCHIIiQhzCIkIiAgVCBQIAQgVCAEIAAjmB+cHAQjmBwEIFAgUCPYH7QcUCO0H5gf2B/kH4wf2B+MH7QfiB+MH+QfiB/kHDAgMCA8I6QcMCOkH4gcfCI0ICQgfCAkICAjcB+kHDwjcBw8IBghQCE8IjghQCI4IYQhKCEkIZwhKCGcIjwgNCAwI+QcNCPkH+AeQCGoINAiQCDQIMwj/B/4Hbwj/B28IFwgeCJEIjQgeCI0IHwgGCAkI3QcGCN0H3AcbCJII/QcbCP0H/AfxB90HCQjxBwkIjQgnCG4IEQgnCBEIEAgXCG8ICwgXCAsICgjwB/EHjQjwB40IkQgjCJMIkggjCJIIGwgSCPoH7AcSCOwH6wf6B/0H7wf6B+8H7AffB+8H/QffB/0HkgjeB98HkgjeB5IIkwhkCJQIPAhkCDwIOwgwCC8IWQgwCFkIlQiVCFkIYQiVCGEIjghICEcIOAhICDgINwiVCI4IlgiVCJYIlwgyCDEIjwgyCI8IZwgwCJUIlwgwCJcImAiYCJkIMQiYCDEIMAiZCJoIjwiZCI8IMQhKCI8ImghKCJoImwhHCEoImwhHCJsInAicCJ0IOAicCDgIRwgsCDgInQgsCJ0IngieCJ8ILQieCC0ILAifCKAIRQifCEUILQiUCEUIoAiUCKAIoQiUCGQIRgiUCEYIRQihCKIIPAihCDwIlAg5CDwIogg5CKIIowijCKQIRAijCEQIOQhBCEQIpAhBCKQIpQhLCEEIpQhLCKUIpginCKgIPwinCD8IPgioCKkINgioCDYIPwgzCDYIqQgzCKkIqgiQCDMIqgiQCKoIqwisCK0ITwisCE8ITgitCJYIjgitCI4ITwiuCK8IpAiuCKQIowiwCLEIlgiwCJYIrQhrCG0IhwhrCIcIsgizCK4IowizCKMIogi0CLMIogi0CKIIoQhrCGoITQhrCE0IbQi1CLEItgi1CLYItwi4CLkItgi4CLYIugisCE4IkAisCJAIqwi7CLUItwi7CLcIvAi9CLsIvAi9CLwIvgi/CJ0InAi/CJwIvgi8CLcIwAi8CMAIwQhqCJAITghqCE4ITQi3CLYIuQi3CLkIwAjBCMAIwgjBCMIIwwi6CLYIsQi6CLEIsAiXCJYIsQiXCLEItQiYCJcItQiYCLUIuwiZCJgIuwiZCLsIvQjCCMQIrwjCCK8IrgjFCMQIuQjFCLkIuAi+CLwIwQi+CMEIvwirCKoIugirCLoIsAiqCKkIuAiqCLgIugjACLkIxAjACMQIwgi9CJsImgi9CJoImQimCKUIxgimCMYIpwjFCLgIqQjFCKkIqAjGCK8IxAjGCMQIxQi/CMEIwwi/CMMIxwilCKQIrwilCK8IxgjHCMMIswjHCLMItAjDCMIIrgjDCK4IswjHCJ4InQjHCJ0Ivwi+CJwImwi+CJsIvQihCKAInwihCJ8ItAi0CJ8Ingi0CJ4IxwjICBYIGAjICBgIiwiECBkIFgiECBYIyAjJCBoIHAjJCBwIgwjKCB0IIAjKCCAIywjLCCAIIQjLCCEIigiyCCIIGgiyCBoIyQhxCCQIJQhxCCUIggiMCCYIKAiMCCgIdgh7CCkIKgh7CCoIhQgNCCQIcwgNCHMIDggECHQIKAgECCgIEAgTCHcIeggTCHoI+wcVCCkIfQgVCH0I9wfzB34IgQjzB4EI9Af3B30IJQj3ByUI+Af7B3oIHAj7BxwI/Af/BxkIKgj/ByoIAAgDCIYIdAgDCHQIBAgHCIgIIQgHCCEICAj0B4EIGAj0BxgICggnCCYIfggnCH4I8wcOCHMIiAgOCIgIBwiMCHYIYgiMCGIIWAh/CIwIWAh/CFgIVghWCFcIgAhWCIAIfwhXCGYIiwhXCIsIgAjICIsIZgjICGYIXwiECMgIXwiECF8IXgheCGgIhQheCIUIhAh7CIUIaAh7CGgIWghaCFsIfAhaCHwIewhbCGkIgghbCIIIfAhxCIIIaQhxCGkIYwhjCGUIcghjCHIIcQiJCHIIZQiJCGUIbAhsCFIIighsCIoIiQjLCIoIUgjLCFIIUQjKCMsIUQjKCFEIUwhcCF0IeQhcCHkIeAhdCFUIgwhdCIMIeQjJCIMIVQjJCFUIVAiyCMkIVAiyCFQIawhtCGAIdQhtCHUIhwhgCGIIdghgCHYIdQjZB8wIzQjZB80IzgfRB84IzwjRB88I0ge1B7QH0Ai1B9AIwgfRCI8HkgfRCJIHswenB6YHtwenB7cHtgecB5sHrgecB64HrQfeB5MIAgjeBwII2gfSCJcHmgfSCJoHoQeVB5sHngeVB54H0wi9B3AIqwe9B6sHqgfCB9AImgfCB5oHmQfUCKIHpQfUCKUH1QiTB6YHqQeTB6kH1gjVCKUHqwfVCKsHoAeTCCMIAwiTCAMIAgjSB88IuwfSB7sHugfWCKkHrgfWCK4HlgfXCK8HlwfXCJcH0gjYCLEHjwfYCI8H0QjOB80IkgfOB5IHkQeNB7QHtweNB7cHlAfZCLgHuwfZCLsHrAefB3AIrwefB68H1wjTCJ4HuAfTCLgH2QjMCIkHigfMCIoHzQjOCIsHjAfOCIwHzwi0B40Hjge0B44H0AimB5MHlAemB5QHtwebB5UHlgebB5YHrgdwCJ8HoAdwCKAHqwfQCI4HoQfQCKEHmgfPCIwHrAfPCKwHuwfNCIoHswfNCLMHkgenCD4ISwinCEsIpgh0BNEIswd0BLMHbweGCAMIIwiGCCMIIgh9B9IIoQd9B6EHiAd/B5UH0wh/B9MIgAeGB9QI1QiGB9UIegfrBZMH1gjrBdYIgwd6B9UIoAd6B6AHeweGCCIIsgiGCLIIhwiDB9YIlgeDB5YHhAd8B9cI0gh8B9IIfQdzBNgI0QhzBNEIdATcA40HlAfcA5QH4QOBB9kIrAeBB6wHggd+B58H1wh+B9cIfAeAB9MI2QiAB9kIgQfGCMUIqAjGCKgIpwirCLAIrQirCK0IrAhMCEsIPghMCD4IPQhTCEwIPQhTCD0IXAhcCHgIyghcCMoIUwgdCMoIeAgdCHgIdwh3CBMIHgh3CB4IHQiRCB4IEwiRCBMIEgjwB5EIEgjwBxII6wfQB/AH6wfQB+sHyAfIB7IH0QfIB9EH0AfOCNEHsgfOCLIHsQeLB84IsQeLB7EH2AjYCHMEcgTYCHIEiwdzBDsEOgRzBDoEcgQEBDoEOwQEBDsEBQQFBAgE/gMFBP4DBAQIBAsE+AMIBPgD/gPaB9YH2AfaB9gH3gfZB9gH1gfZB9YHowfMCNkHowfMCKMHogeJB8wIogeJB6IH1AjUCIYH2wPUCNsDiQfZA9sDhgfZA4YHhQd9A9kDhQd9A4UHhwd+A30Dhwd+A4cHigOAA34DigOAA4oDiQN5A4ADiQN5A4kDkgN6A3kDkgN6A5IDFQFzA3oDFQFzAxUBGAF0A3MDGAF0AxgBJQR2A3QDJQR2AyUESgTeA3YDSgTeA0oESQQLBAkE+QMLBPkD+AMJBAoEAAQJBAAE+QMKBBIEAQQKBAEEAARUBAEEEgRUBBIEWwRbBA0E+wNbBPsDVAQNBBAE/AMNBPwD+wMBAHgEewQBAHsEAgDRBHwEfwTRBH8EsQTJBIAEfATJBHwE0QS/BIIEgAS/BIAEyQS1BIQEggS1BIIEvwTWBIYEewTWBHsEegTZBIcEiATZBIgE1AREAIkEjAREAIwESwDUBIgEjQTUBI0EzATEBI4EkQTEBJEExQTMBI0EjATMBIwEiwSqBJIElQSqBJUEuwSKBIkElgSKBJYEuASpBJcEkgSpBJIEqgS4BJYEmQS4BJkEuQS5BJkEhgS5BIYE1gStBJoEnQStBJ0ErgTOBJ4EoQTOBKEEzwS9BKIEpQS9BKUExwR5BHgEhAR5BIQEtQSyBKYEogSyBKIEvQSxBH8EpgSxBKYEsgSbBJoEoQSbBKEEoAS7BJUEjgS7BI4ExATHBKUEngTHBJ4EzgRaB1kHnQRaB50EnASYBJcEWQeYBFkHWgdUAIcEkQRUAJEEkATaCNsI3AjaCNwI3QjeCN8I4AjeCOAI4QjiCOMI4QjiCOEI2gjjCOQI3gjjCN4I4QjlCOYI5AjlCOQI4wjnCOUI4wjnCOMI4gjoCOkI5gjoCOYI5QjqCOgI5QjqCOUI5wjrCOwI6QjrCOkI6AjtCOsI6AjtCOgI6gjuCO8I7AjuCOwI6wjwCO4I6wjwCOsI7QjxCPII7wjxCO8I7gjzCPEI7gjzCO4I8Aj0CPUI8gj0CPII8Qj2CPQI8Qj2CPEI8wj3CPgI9Qj3CPUI9Aj5CPcI9Aj5CPQI9gj6CPsI+Aj6CPgI9wj8CPoI9wj8CPcI+Qj9CP4I/wj9CP8IAAkBCf0IAAkBCQAJAgkDCQQJBQkDCQUJBgkECQcJCAkECQgJBQkJCQoJBAkJCQQJAwkKCQsJBwkKCQcJBAkMCQ0JCgkMCQoJCQkNCQ4JCwkNCQsJCgkPCRAJ3AgPCdwI2wgRCRIJ4AgRCeAI3wgTCRQJEgkTCRIJEQkVCRYJEAkVCRAJDwkXCRgJFAkXCRQJEwkZCRoJFgkZCRYJFQkbCRwJGAkbCRgJFwkdCR4JGgkdCRoJGQkfCSAJIQkfCSEJIgkjCSQJJQkjCSUJJgknCSgJIAknCSAJHwkpCSoJJAkpCSQJIwkrCSwJKAkrCSgJJwktCS4JKgktCSoJKQkvCTAJ/wgvCf8I/ggxCTIJCwkxCQsJDgkyCTMJBwkyCQcJCwkzCTQJNQkzCTUJNgk3CTgJ+Ag3CfgI+wg4CTkJ9Qg4CfUI+Ag5CToJ8gg5CfII9Qg6CTsJ7wg6Ce8I8gg7CTwJ7Ag7CewI7wg8CT0J6Qg8CekI7Ag+CT8J5Ag+CeQI5ghACUEJ3whACd8I3ghBCUIJEQlBCREJ3wg/CUAJ3gg/Cd4I5AhDCUQJFwlDCRcJEwlCCUMJEwlCCRMJEQk9CUUJRgk9CUYJPglHCUgJHwlHCR8JIglICUkJJwlICScJHwlJCUoJKwlJCSsJJwlLCUwJTQlLCU0JRwkiCSEJHAkiCRwJGwkmCSUJHgkmCR4JHQlECU4JTAlECUwJSwlPCVAJTQlPCU0JTAlQCVEJUglQCVIJTQlRCVMJVAlRCVQJUglTCVUJVglTCVYJVAlXCVgJWQlXCVkJWglbCVwJXQlbCV0JXglcCV8JYAlcCWAJXQlYCVsJXglYCV4JWQlhCWIJWAlhCVgJVwliCWMJWwliCVsJWAljCWQJXAljCVwJWwlkCWUJXwlkCV8JXAlmCWcJYglmCWIJYQloCWUJaQloCWkJaglnCWsJYwlnCWMJYglrCWwJZAlrCWQJYwlsCWkJZQlsCWUJZAmTAJQAZwmTAGcJZglqCWkJlgBqCZYAlQCUAJcAawmUAGsJZwmXAJgAbAmXAGwJawmYAJYAaQmYAGkJbAk1CTQJbQk1CW0JbglvCW0JNAlvCTQJcAlxCW8JcAlxCXAJcglzCXQJdQlzCXUJdgl3CXgJeQl3CXkJegl7CXwJfQl7CX0Jfgl4CX8JgAl4CYAJeQl8CXcJegl8CXoJfQl/CYEJRQl/CUUJgAmCCYMJhAmCCYQJRgmFCYYJhwmFCYcJiAmDCYkJigmDCYoJhAmLCYUJiAmLCYgJjAmGCY0JTgmGCU4JhwmJCYsJjAmJCYwJiglPCUwJTglPCU4JjQlFCYEJgglFCYIJRglaCY4JjwlaCY8JVwlXCY8JkAlXCZAJYQlhCZAJkQlhCZEJZglmCZEJvgBmCb4AkwCSCZMJlAmSCZQJlQmWCZIJlQmWCZUJlwmYCZkJmgmYCZoJmwmcCZgJmwmcCZsJnQmZCZYJlwmZCZcJmgmOCZQJkwmOCZMJjwmeCZ8JoAmeCaAJoQmfCaIJowmfCaMJoAmkCZ4JoQmkCaEJpQmiCaYJpwmiCacJowmmCagJqQmmCakJpwmdCakJqAmdCagJnAmqCasJmAmqCZgJnAmcCagJrAmcCawJqgmtCa4JkgmtCZIJlgmuCa8JkwmuCZMJkgmwCbEJnwmwCZ8JngmxCbIJogmxCaIJnwmzCbAJngmzCZ4JpAmyCbQJpgmyCaYJogm1Ca0Jlgm1CZYJmQm2CbMJpAm2CaQJtwm0CawJqAm0CagJpgmrCbUJmQmrCZkJmAmPCZMJrwmPCa8JkAmQCa8JuAmQCbgJkQmRCbgJ5gCRCeYAvgC5CboJqwm5CasJqgm6CbsJtQm6CbUJqwm7CbwJrQm7Ca0JtQm9Cb4Jvwm9Cb8JrgnACcEJvAnACbwJuwmuCb8JuAmuCbgJrwnCCcMJugnCCboJuQm+CfMA7AC+CewAvwnDCcAJuwnDCbsJugnECcUJvgnECb4JvQnFCfYA8wDFCfMAvgnGCccJyAnGCcgJyQnHCcoJywnHCcsJyAnKCcwJzQnKCc0JywnOCc8JsAnOCbAJswnQCdEJsgnQCbIJsQnPCdAJsQnPCbEJsAnSCdMJrAnSCawJtAnUCc4JswnUCbMJtgnRCdIJtAnRCbQJsgnVCdYJ0wnVCdMJ0gnXCdUJ0gnXCdIJ0QnYCdcJ0QnYCdEJ0Am5CaoJrAm5CawJ0wm5CdMJ1gm5CdYJwgnZCdoJ2wnZCdsJ3AnGCdoJ3QnGCd0J3gnfCeAJ2wnfCdsJyQnhCeIJ4wnhCeMJ2QnkCeUJ5gnkCeYJ5wkZAegJ6QkZAekJGgHqCesJ7AnqCewJ7QnuCe8J6wnuCesJ6gnwCewJ6wnwCesJ8QnvCfIJ8QnvCfEJ6wnzCfQJ6QnzCekJ9QkpAfQJ9gkpAfYJKgH2CfQJ8wn2CfMJ9wn1CekJ6An1CegJ+AkaAekJ9AkaAfQJKQH5CfoJ+wn5CfsJ/An3CfMJ7An3CewJ8An9Cf4J/wn9Cf8JAAoBCgIKAwoBCgMKBAoFCgYKBwoFCgcKCAoACv8JCQoACgkKCgpAAQcKBgpAAQYKQQEICgcKCwoICgsKDAoKCgkKDQoKCg0KDgpGAQsKBwpGAQcKQAEMCgsKDwoMCg8KEAoOCg0KEQoOChEKEgpLAQ8KCwpLAQsKRgETChQKFQoTChUKFgoXChgKGQoXChkKEwoaChsK/QkaCv0JHAodCh4KHwodCh8KIAohCiIKHgohCh4KHQoACiMKHAoAChwK/QkKCiQKIwoKCiMKAAoOCiUKJAoOCiQKCgoSCiYKJQoSCiUKDgoUCicKJgoUCiYKEgoTChkKJwoTCicKFAoXCiIKIQoXCiEKGAoDCgIKHgoDCh4KIgoCCigKHwoCCh8KHgpiAWUBKQpiASkKKgobCh8KKAobCigKKwosCi0K6gksCuoJ7QnuCS4KLwruCS8KMAowCi8KMQowCjEKMgozCgMKIgozCiIKFwo0CjUKNgo0CjYKNwoQCg8KOAoQCjgKOQp1ATgKDwp1AQ8KSwEYCiEKOgoYCjoKOwo7CjwKGQo7ChkKGAolCiYKPQolCj0KPgocCiMKPwocCj8KQApBCjoKIQpBCiEKHQojCiQKQgojCkIKPwoaChwKQAoaCkAKQwomCicKRAomCkQKPQpFCkEKHQpFCh0KIAo8CkQKJwo8CicKGQokCiUKPgokCj4KQgqCAUYKOAqCATgKdQFHCkgKSQpHCkkKSgpLCkwKTQpLCk0KTgoUChIKEQoUChEKFQoWCjMKFwoWChcKEwogCh8KGwogChsKGgr9CRsKKwr9CSsK/gkgChoKQwogCkMKRQpPCksKTgpPCk4KUAqOAVEKUgqOAVIKjwGSAVMKRgqSAUYKggE9CkQKVAo9ClQKVQpWClcKOgpWCjoKQQpYClQKRApYCkQKPAo7CjoKVwo7ClcKWQpACj8KWgpACloKWwo/CkIKXAo/ClwKWgpZClgKPApZCjwKOwpdCl4KRQpdCkUKQwpCCj4KXwpCCl8KXApDCkAKWwpDClsKXQo+Cj0KVQo+ClUKXwpeClYKQQpeCkEKRQpgCmEKXgpgCl4KXQphCmIKVgphClYKXgpjCmQKYQpjCmEKYApkCmUKYgpkCmIKYQpgCl0KWwpgClsKWgpWCmIKWQpWClkKVwpZCmIKZQpZCmUKWAplClUKVAplClQKWApkCl8KVQpkClUKZQpjClwKXwpjCl8KZApgCloKXApgClwKYwpQCk4KZgpQCmYKZwpOCk0KaApOCmgKZgpICmkKagpICmoKSQprCmwKRgprCkYKUwppCm0KbgppCm4KbwpvCm4KcApvCnAKcQpyCnMKdApyCnQKdQp1CnQKdgp1CnYKdwp3CnYKeAp3CngKeQp6CnsKfAp6CnwKfQp+Cn8Kewp+CnsKegqACoEKggqACoIKgwqECoUKgQqECoEKgAqGCocKiAqGCogKiQqKCosKjAqKCowKjQqOCmoKaQqOCmkKbwpxCo8KjgpxCo4KbwpyCpAKjwpyCo8KcQp3CpEKkgp3CpIKdQp5CpMKkQp5CpEKdwqUCpUKlgqUCpYKlwqYCoYKiQqYCokKmQqLCpoKmwqLCpsKjApPCogKhwpPCocKSwqcCp0KngqcCp4KnwqgCqEKogqgCqIKowqkCqUKpgqkCqYKpwqoCqkKqgqoCqoKqwqsCq0KrgqsCq4KrwqwCrEKsgqwCrIKswq0CrUKtgq0CrYKtwq4CrkKsQq4CrEKsAq6CrsKtQq6CrUKtAq8Cr0KuQq8CrkKuAq+Cr8Kuwq+CrsKugoAAgECvQoAAr0KvAoCAgMCvwoCAr8KvgrACqUKsgrACrIKwQqxCsIKwQqxCsEKsgq5CsMKwgq5CsIKsQq9CsQKwwq9CsMKuQoBAgkCxAoBAsQKvQqtCqAKowqtCqMKrgq3CsUKngq3Cp4KtAqdCroKtAqdCrQKngq6Cp0KUQq6ClEKvgqOAQICvgqOAb4KUQrGCscKhwrGCocKhgrICskKmgrICpoKiwrKCsYKhgrKCoYKmApLCocKxwpLCscKTArLCkwKxwrLCscKzArGCs0KzArGCswKxwrKCs4KzQrKCs0KxgrOCsoKyQrOCskKzwrICtAKzwrICs8KyQrRCtIKzQrRCs0KzgrSCtMKzArSCswKzQrUCtUK1grUCtYK1wrLCswK0wrLCtMK2ArZCtoKzwrZCs8K0ApxCnAKcwpxCnMKcgqDCoIKfwqDCn8Kfgp1CpIKkAp1CpAKcgqaCpgKmQqaCpkKmwqhCqQKpwqhCqcKogq1CrAKswq1CrMKtgq7CrgKsAq7CrAKtQq/CrwKuAq/CrgKuwoDAgACvAoDArwKvwrJCsoKmArJCpgKmgrQCsgK2wrQCtsK3AraCtEKzgraCs4KzwrcCt0K2QrcCtkK0ArBCsIK3grBCt4K3wrCCsMK4ArCCuAK3grACsEK3wrACt8K4QrcCtsK4grcCuIK4wqKCtsKyAqKCsgKiwrECgkCKgLECioC5ArDCsQK5ArDCuQK4ArlCuYKhQrlCoUKhArdCqYCrALdCqwC2QrnCugKkwrnCpMKeQrfCt4K6QrfCukK6grrCuwKigrrCooKjQrjCuIK7QrjCu0K7grgCuQK7wrgCu8K8ArjCvEK3QrjCt0K3AreCuAK8AreCvAK6QrsCuIK2wrsCtsKigrhCt8K6grhCuoK8gp5CngK8wp5CvMK5wrpCvAK9ArpCvQK9QrwCu8K9grwCvYK9AruCvcK8QruCvEK4wryCuoK+AryCvgK+Qr6CvsK7Ar6CuwK6wr8Cv0K6Ar8CugK5wrnCvMK/grnCv4K/ArqCukK9QrqCvUK+Ar/CgAL7gr/Cu4K7Qr7Cu0K4gr7CuIK7AoBCwIL5goBC+YK5QoDC/8K7QoDC+0K+woECwULAgsECwILAQv2CjwCTwL2Ck8CBgv1CvQKBwv1CgcLCAv0CvYKBgv0CgYLBwsACwkL9woAC/cK7gr5CvgKCgv5CgoLCwsMCwML+woMC/sK+goNCw4L/QoNC/0K/Ar8Cv4KDwv8Cg8LDQv4CvUKCAv4CggLCgsAC/8KEAsACxALEQsSCxMLEQsSCxELEAsUCxAL/woUC/8KAwsVCxYLBQsVCwULBAsGC08CYQIGC2ECFwsICwcLGAsICxgLGQsHCwYLFwsHCxcLGAsRCxoLCQsRCwkLAAsLCwoLGwsLCxsLHAsdCxQLAwsdCwMLDAseCx8LDgseCw4LDQsNCw8LIAsNCyALHgshCyILbQIhC20CbAIKCwgLGQsKCxkLGwsjCyQLHwsjCx8LHgseCyALJQseCyULIwsmCyELbAImC2wCcwIbCxkLJwsbCycLKAsTCxILKQsTCykLKgsrCxILEAsrCxALFAtzAnoCLAtzAiwLJgstCy4LFgstCxYLFQsXC2ECfgIXC34CLwt6AoACMAt6AjALLAsZCxgLMQsZCzELJwsYCxcLLwsYCy8LMQsTCzILGgsTCxoLEQscCxsLKAscCygLMws0CysLFAs0CxQLHQsvC34ChgIvC4YCNQswC4AChwIwC4cCMgsnCzELNgsnCzYLNwsxCy8LNQsxCzULNgsqCzALMgsqCzILEwszCygLOAszCzgLOQs6CzsLKws6CysLNAs8Cz0LJAs8CyQLIwsjCyULPgsjCz4LPAuRAhoLMguRAjILhwIoCycLNwsoCzcLOAs/C0ALKgs/CyoLKQs7CykLEgs7CxILKwsaC5EClAIaC5QCCQtBC0ILLgtBCy4LLQtDCz8LKQtDCykLOwsJC5QCmAIJC5gC9wpEC0ULQgtEC0ILQQs1C4YCnAI1C5wCRgv3CpgCnQL3Cp0C8Qo3CzYLRws3C0cLSAs2CzULRgs2C0YLRwtACywLMAtACzALKgs5CzgLSQs5C0kLSgtLC0MLOwtLCzsLOgtMC00LPQtMCz0LPAs8Cz4LTgs8C04LTAs4CzcLSAs4C0gLSQs/C08LUAs/C1ALQAtRC1ALTwtRC08LUgtTC08LPwtTCz8LQwvSCr0CxwLSCscC0wpUC1ULRQtUC0ULRAtGC5wCsAJGC7ACVgtIC0cLVwtIC1cLWAtHC0YLVgtHC1YLVwtQCyYLLAtQCywLQAtKC0kLWQtKC1kLWgtbC1MLQwtbC0MLSwtcC10LTQtcC00LTAtMC04LXgtMC14LXAu6AtEK2gq6AtoKsQJJC0gLWAtJC1gLWQtWC7ACvAJWC7wCXwtYC1cLYAtYC2ALYQtXC1YLXwtXC18LYAtRCyELJgtRCyYLUAtaC1kLYgtaC2ILYwtkC2ULUwtkC1MLWwtmC2cLXQtmC10LXAtcC14LaAtcC2gLZgtZC1gLYQtZC2ELYgtpC1ELUgtpC1ILagtlC1ILTwtlC08LUwvUCl8EXgTUCl4E1QprC2wLVQtrC1ULVAttC24LZwttC2cLZgtmC2gLbwtmC28LbQtiC2ELcAtiC3ALcQtyC2oLUgtyC1ILZQtzC3QLbAtzC2wLawtfC7wC1gJfC9YCdQthC2ALdgthC3YLcAtgC18LdQtgC3ULdgtpCyILIQtpCyELUQtjC2ILcQtjC3ELdwt4C3ILZQt4C2ULZAt5C3oLcgt5C3ILeAt7C2kLagt7C2oLfAsiC30L3gIiC94CbQJ+C38Lbgt+C24LbQttC28LgAttC4ALfguBC4ILgAuBC4ALbwt6C3wLagt6C2oLcguDC4QLdAuDC3QLcwt1C9YC6AJ1C+gChQtwC3YLhgtwC4YLhwt2C3ULhQt2C4ULhgtpC3sLfQtpC30LIgt3C3ELiAt3C4gLiQuIC3ELcAuIC3ALhwuJC34LgAuJC4ALggt5C38Lfgt5C34LegvMCYoLiwvMCYsLzQmMC40L1gqMC9YK1QqOC48LkAuOC5ALkQtnCmYKkgtnCpILkwuVCn0KfAqVCnwKlgqSC2YKaAqSC2gKlAuVC5YLlwuVC5cLmAuZC5oLmwuZC5sLnAudC54LnwudC58LoAuhC6ILnguhC54LnQujC6QLogujC6ILoQulC6YLpAulC6QLowunC6gLpgunC6YLpQupC6oLqAupC6gLpwurC6wLrQurC60LrguvC7ALrAuvC6wLqwuxC7ILsAuxC7ALrwuzC7QLsguzC7ILsQu1C7YLtAu1C7QLswu3C7gLtgu3C7YLtQuaC7kLuguaC7oLmwu7C7wLvQu7C70Lvgu+C70Lvwu+C78LwAvAC78LwQvAC8ELwgvCC8ELwwvCC8MLxAvFC8YLxwvFC8cLyAvJC8oLyAvJC8gLywvEC8MLzAvEC8wLywvLC8wLzQvLC80LyQvOC8ULyAvOC8gLygvLC8gLxwvLC8cLxAvGC88L0AvGC9AL0QvMCzYDNQPMCzUDzQvSC84LygvSC8oL0wu1C9QL1Qu1C9ULtwuzC9YL1AuzC9QLtQuxC9cL1guxC9YLswu/Cz4DPQO/Cz0DwQvYC5kLnAvYC5wL2QveCdoLxwneCccJxgmgC60LrAugC6wLnQudC6wLsAudC7ALoQuhC7ALsguhC7ILowujC7ILtAujC7QLpQulC7QLtgulC7YLpwunC7YLuAunC7gLqQueC6IL2wueC9sL3AuoC6oL3QuoC90L3gumC6gL3gumC94L3wukC6YL3wukC98L4AuiC6QL4AuiC+AL2wvcC9sL4QvcC+EL4gveC90L4wveC+ML5AvbC+AL5QvbC+UL4QvgC98L5gvgC+YL5QvfC94L5AvfC+QL5gviC+EL5wviC+cL6AvkC+ML6QvkC+kL6gvhC+UL6wvhC+sL5wvlC+YL7AvlC+wL6wvmC+QL6gvmC+oL7AvoC+cL7QvoC+0L7gvqC+kL7wvqC+8L8AvnC+sL8QvnC/EL7QvrC+wL8gvrC/IL8QvsC+oL8AvsC/AL8gvuC+0L8wvuC/ML9AvwC+8L9QvwC/UL9gvtC/EL9wvtC/cL8wvxC/IL+AvxC/gL9wvyC/AL9gvyC/YL+Av0C/ML+Qv0C/kL+gv2C/UL+wv2C/sL/AvzC/cL/QvzC/0L+Qv3C/gL/gv3C/4L/Qv4C/YL/Av4C/wL/gv/CwAMaAP/C2gDZwMBDAIMbAMBDGwDawMADAMMbgMADG4DaAMDDAQMcAMDDHADbgMEDAEMawMEDGsDcAMFDAYMBwwFDAcMCAwGDAkMCgwGDAoMBwwLDAwMDQwLDA0MDgwPDBAMEQwPDBEMEgwMDAUMCAwMDAgMDQwQDBMMFAwQDBQMEQwVDBYMFwwVDBcMGAwYDBcMGQwYDBkMGgwbDBwMHQwbDB0MHgwfDCAMFgwfDBYMFQwhDCIMIwwhDCMMJAwaDBkM4gkaDOIJ4QklDOQJ5wklDOcJJgweDCUMJgweDCYMGwwjDCIMJwwjDCcMKAwpDJsLugspDLoLKgyeC9wLKwyeCysMnwviCywMKwziCysM3AvoCy0MLAzoCywM4gvuCy4MLQzuCy0M6Av0Cy8MLgz0Cy4M7gv6CzAMLwz6Cy8M9AsxDDIMMwwxDDMMNAw1DDYMewk1DHsJfglzCTcMOAxzCTgMdAk5DDYMOgw5DDoMOww5DLcJpAk5DKQJpQk8DD0MOAw8DDgMNwwzDD0MPAwzDDwMNAyBCakJnQmBCZ0Jggl3CaAJowl3CaMJeAlPCVoJWQlPCVkJUAl7CaUJoQl7CaEJfAmFCZUJlAmFCZQJhglRCV4JXQlRCV0JUwmJCZoJlwmJCZcJiwl/CacJqQl/CakJgQlQCVkJXglQCV4JUQl8CaEJoAl8CaAJdwmGCZQJjgmGCY4JjQmLCZcJlQmLCZUJhQmCCZ0JmwmCCZsJgwlaCU8JjQlaCY0Jjgl4CaMJpwl4CacJfwmDCZsJmgmDCZoJiQlTCV0JYAlTCWAJVQm5Cz4MPwy5Cz8MugsqDLoLPwwqDD8MQAzBCz0DrgPBC64Dwws2A8wLwws2A8MLrgOYC0EMQgyYC0IMlQtDDEQMRQxDDEUMRgxHDEUMRAxHDEQMSAxJDEoMRgxJDEYMRQxJDEUMRwxJDEcMSwxMDE0MTgxMDE4MTwzHC8YL0QvHC9ELUAzEC8cLUAzEC1AMwgtRDM4L0gtRDNILUgxTDMULzgtTDM4LUQzFC1MMzwvFC88LxgtNDFQMVQxNDFUMTgxWDEcMSAxWDEgMVwxWDE0MTAxWDEwMWAxZDNkLnAtZDJwLWgxbDFwMXQxbDF0MXgzXC18MYAzXC2AM1gvWC2AMYQzWC2EM1AvUC2EMYgzUC2IM1QtjDF0MrgtjDK4LZAxlDKALnwtlDJ8LZgxnDF4MXQxnDF0MYwxlDD4MuQtlDLkLaAxkDK4LrQtkDK0LaAxpDGYMnwtpDJ8LKwxqDA8MEgxqDBIMawxsDGoMawxsDGsMbQxuDG8MFgxuDBYMIAwJDN8D3gMJDN4DCgwTDAsMDgwTDA4MFAw+DHAMcQw+DHEMPwxyDHMMdAxyDHQMdQx2DGkMKwx2DCsMLAx3DHgM6QN3DOkD6AN5DHoMewx5DHsMfAx9DHkMfAx9DHwMfgx/DC8MMAx/DDAMgAyBDC4MLwyBDC8MfwyCDC0MLgyCDC4MgQyDDCwMLQyDDC0MggyEDIUMMAyEDDAM+gsjDCgMhgwjDIYMhwyIDP0D/AOIDPwDiQwkDCMMhwwkDIcMigyLDIwMjQyLDI0MjgyPDCQMigyPDIoMkAwoDIsMjgwoDI4MhgyRDJIMkwyRDJMMlAyVDJYMcwyVDHMMcgyXDJUMcgyXDHIMmAyZDBAEDwSZDA8EmgySDJcMmAySDJgMkwyWDJsMnAyWDJwMcwx0DJ0MBQx0DAUMDAyeDJ8MEAyeDBAMDwx1DHQMDAx1DAwMCwygDHUMCwygDAsMEwyhDBgE3wOhDN8DCQyfDKAMEwyfDBMMEAyiDKMMGwSiDBsEGgSkDOcJ5gmkDOYJpQzaC6YMpwzaC6cMqAypDN4J3QmpDN0JqgypDKYM2gupDNoL3gmrDOYJ5QmrDOUJrAwoDCcMrQwoDK0MiwyLDK0MfgyLDH4MjAyuDCoEKQSuDCkErwynDLAMsQynDLEMqAyKC64MrwyKC68MiwuyDLMMpgyyDKYMqQyyDKkMqgyyDKoMtAx+DHwMtQx+DLUMjAy2DBwMGwy2DBsMtwy3DBsMJgy3DCYMuAyzDLkMpwyzDKcMpgyXC5YLvAuXC7wLuwt8DHsMiAx8DIgMtQxNDFYMVwxNDFcMVAxHDFYMWAxHDFgMSwyZC2MMZAyZC2QMmgs+DGUMZgw+DGYMugzYC2cMYwzYC2MMmQugC2UMaAygC2gMrQuaC2QMaAyaC2gMuQu7DLoMZgy7DGYMaQy8DLsMaQy8DGkMdgy9DHYMLAy9DCwMgwy+DI8MkAy+DJAMvwzADJEMlAzADJQMwQzCDJ4MDwzCDA8Magy3DLgMwwy3DMMMxAy3DMQMxQy3DMUMtgx7DEEE/QN7DP0DiAy4DKQMxgy4DMYMwwzHDEYERQTHDEUEyAzJDMoMBAzJDAQMAwwbBKMMywwbBMsMSQTMDM0MzgzMDM4MzwzQDNEM0gzQDNIMpQzBCcQJvQnBCb0JvAnIDEUEUwTIDFME0wy1DIgMiQy1DIkM1AylDNIMxgylDMYMpAzVDMkMAwzVDAMMAAzWDKEMCQzWDAkMBgy4DCYM5wm4DOcJpAzXDKIMGgTXDBoEWATYDNkMAgzYDAIMAQyEDNUMAAyEDAAM/wvaDJkMmgzaDJoM2wxnA+kDeAxnA3gM/wvKDNgMAQzKDAEMBAzQDKsMowzQDKMMogy5DMYM0gy5DNIM3AytCbwJvQmtCb0JrglNCtcK1gpNCtYKaAqNC5QLaAqNC2gK1grdDIwLYATdDGAEpwZDDEEMmAtDDJgLRAxEDJgLlwtEDJcLSAy7C1cMSAy7C0gMlwtXDLsLvgtXDL4LVAzAC1UMVAzAC1QMvgu9C2EEPgO9Cz4Dvwu8C2IEYQS8C2EEvQtiBLwLlgtiBJYLYwRjBJYLlQtjBJULZARCDGUEZARCDGQElQveDN8M4AzeDOAM4QziDOMMRgziDEYMSgzjDOQMQwzjDEMMRgzkDOUMQQzkDEEMQwzlDOYMQgzlDEIMQQwwCjIK+wkwCvsJ+gnnDOgMXAznDFwMWwyuC10MXAyuC1wMqwurC1wM6AyrC+gMrwtODNEL0AtODNALTwxVDFAM0QtVDNELTgzCC1AMVQzCC1UMwAvnDF8M1wvnDNcL6AyvC+gM1wuvC9cLsQu/DOkM6gy/DOoMvgzrDMAMwQzrDMEM7AyUDJMMnwyUDJ8MngzTDO0M7gzTDO4MyAztDLEMsAztDLAM7gz/C3gMhQz/C4UMhAyjDKsMrAyjDKwMywz9C/4Lygz9C8oMyQyiDNcM0QyiDNEM0AyMDLUM1AyMDNQMjQz5C/0LyQz5C8kM1QydDNYMBgydDAYMBQz8C/sL2Qz8C9kM2Az6C/kL1Qz6C9UMhAybDNoM2wybDNsMnAz+C/wL2Az+C9gMygylDOYJqwylDKsM0AzHDO8M0QzHDNEM1wzvDNwM0gzvDNIM0QzwDPEM8gzwDPIM8wz0DPUM9gz0DPYM9wz4DPQM9wz4DPcM+Qz6DPgM+Qz6DPkM+wz8DPoM+wz8DPsM/Qz+DPEM3Aj+DNwIEAn/DAANKgn/DCoJLgkBDQINAw0BDQMNBA0ADQUNJAkADSQJKgkGDQcNCA0GDQgNCQ0FDQINJQkFDSUJJAkKDQsNDA0KDQwNDQ0BDQ4NGgkBDRoJHgkPDQoNDQ0PDQ0NEA0ODRENFgkODRYJGgkRDf4MEAkRDRAJFgkSDRMNFA0SDRQNFQ0WDRcNGA0WDRgNGQ0aDRsNHA0aDRwNHQ3wDPwM/QzwDP0M3QgeDRoNHQ0eDR0NHw31DB4NHw31DB8N9gwgDSENIg0gDSINIw0kDSUNJg0kDSYNJw0oDSkNKg0oDSoNKw0sDS0NLg0sDS4N8wwvDTANMQ0vDTENMg0hDTMNNA0hDTQNIg0pDTUNNg0pDTYNKg0tDTcNOA0tDTgNLg0EDQMNOQ0EDTkNOg06DS8NMg06DTINBA07DTwNPQ07DT0NPg01DT8NQA01DUANNg03DUENQg03DUINOA1DDTkNAw1DDQMNRA1FDUYNRw1FDUcNSA1BDUkNSg1BDUoNQg1LDUMNRA1LDUQNTA1NDU4N8gxNDfIMTw1JDSgNKw1JDSsNSg3zDPIMTg3zDE4NLA1QDUsNTA1QDUwNUQ0wDU0NTw0wDU8NMQ1SDVMNTQ1SDU0NMA1UDVUNIQ1UDSENIA1WDVcNJQ1WDSUNJA1YDVkNKQ1YDSkNKA1aDVsNLQ1aDS0NLA1cDVINMA1cDTANLw1VDV0NMw1VDTMNIQ1ZDV4NNQ1ZDTUNKQ1bDV8NNw1bDTcNLQ06DTkNYA06DWANYQ1hDVwNLw1hDS8NOg1iDWMNPA1iDTwNOw1eDWQNPw1eDT8NNQ1fDWUNQQ1fDUENNw1mDWANOQ1mDTkNQw1nDWgNRg1nDUYNRQ1lDWkNSQ1lDUkNQQ1qDWYNQw1qDUMNSw1TDWsNTg1TDU4NTQ1pDVgNKA1pDSgNSQ0sDU4Naw0sDWsNWg1sDWoNSw1sDUsNUA1tDW4NZg1tDWYNag1vDXANaw1vDWsNUw1xDXINWA1xDVgNaQ1aDWsNcA1aDXANcw10DW0Nag10DWoNbA11DW8NUw11DVMNUg12DXcNVQ12DVUNVA14DXkNVw14DVcNVg1yDXoNWQ1yDVkNWA1zDXsNWw1zDVsNWg18DXUNUg18DVINXA13DX0NXQ13DV0NVQ16DX4NXg16DV4NWQ17DX8NXw17DV8NWw1hDWANgA1hDYANgQ2BDXwNXA2BDVwNYQ2CDYMNYw2CDWMNYg1+DYQNZA1+DWQNXg1/DYUNZQ1/DWUNXw1uDYANYA1uDWANZg2GDYcNaA2GDWgNZw2FDXENaQ2FDWkNZQ2IDYkNew2IDXsNcw2KDYsNdQ2KDXUNfA2MDY0NfQ2MDX0Ndw2ODY8Nfg2ODX4Neg2JDZANfw2JDX8New2BDYANkQ2BDZENkg2SDYoNfA2SDXwNgQ2TDZQNgw2TDYMNgg2PDZUNhA2PDYQNfg2QDZYNhQ2QDYUNfw2XDZENgA2XDYANbg2YDZkNhw2YDYcNhg2WDZoNcQ2WDXENhQ2bDZcNbg2bDW4NbQ2cDZ0NcA2cDXANbw2aDZ4Ncg2aDXINcQ1zDXANnQ1zDZ0NiA2fDZsNbQ2fDW0NdA2LDZwNbw2LDW8NdQ2gDYwNdw2gDXcNdg2hDaINeQ2hDXkNeA2eDY4Neg2eDXoNcg2IDZ0Now2IDaMNpA2lDaYNmw2lDZsNnw2nDagNnA2nDZwNiw2pDaoNjA2pDYwNoA2rDawNog2rDaINoQ2tDa4Njg2tDY4Nng2kDa8NiQ2kDYkNiA2wDacNiw2wDYsNig2qDbENjQ2qDY0NjA2uDbINjw2uDY8Njg2vDbMNkA2vDZANiQ2SDZENtA2SDbQNtQ21DbANig21DYoNkg22DbcNlA22DZQNkw2yDbgNlQ2yDZUNjw2zDbkNlg2zDZYNkA26DbQNkQ26DZENlw27DbwNmQ27DZkNmA25Db0Nmg25DZoNlg2mDboNlw2mDZcNmw2oDaMNnQ2oDZ0NnA29Da0Nng29DZ4Nmg2+Db8NvQ2+Db0NuQ29Db8NwA29DcANrQ2tDcANwQ2tDcENrg2yDcINww2yDcMNuA3EDcUNpg3EDaYNpQ27DcYNxw27DccNvA2rDcgNyQ2rDckNrA2pDcoNyw2pDcsNqg3MDc0Nrw3MDa8NpA2qDcsNzg2qDc4NsQ2oDacNzw2oDc8N0A3BDcINsg3BDbINrg2mDcUN0Q2mDdENug21DbQN0g21DdIN0w26DdEN0g26DdINtA3UDdUNtw3UDbcNtg21DdMN1g21DdYNsA2wDdYNzw2wDc8Npw2oDdAN1w2oDdcNow3MDaQNow3MDaMN1w2vDc0N2A2vDdgNsw2zDdgNvg2zDb4NuQ28DccNyA28DcgNqw2hDZkNvA2hDbwNqw14DYcNmQ14DZkNoQ2HDXgNVg2HDVYNaA2+DdgN2Q2+DdkN2g3TDdIN2w3TDdsN3A3WDdMN3A3WDdwN3Q3UDc4N3g3UDd4N3w3LDcoN4A3LDeAN4Q3QDc8N4g3QDeIN4w3DDcIN5A3DDeQN5Q3NDcwN5g3NDeYN5w3PDdYN3Q3PDd0N4g3GDcMN5Q3GDeUN6A2/Db4N2g2/DdoN6Q3YDc0N5w3YDecN2Q3XDdAN4w3XDeMN6g3RDcUN6w3RDesN7A3JDcgN7Q3JDe0N7g3ADb8N6Q3ADekN7w3FDcQN8A3FDfAN6w3SDdEN7A3SDewN2w3ODcsN4Q3ODeEN3g3BDcAN7w3BDe8N8Q3MDdcN6g3MDeoN5g3IDccN8g3IDfIN7Q3CDcEN8Q3CDfEN5A3oDeUN8w3oDfMN9A3pDdoN9Q3pDfUN9g3jDeIN9w3jDfcN+A3rDfAN+Q3rDfkN+g3sDesN+g3sDfoN+w3uDe0N/A3uDfwN/Q3vDekN9g3vDfYN/g3mDeoN/w3mDf8NAA7bDewN+w3bDfsNAQ7eDeENAg7eDQIOAw7xDe8N/g3xDf4NBA7cDdsNAQ7cDQEOBQ7dDdwNBQ7dDQUOBg7tDfINBw7tDQcO/A3kDfENBA7kDQQOCA7ZDecNCQ7ZDQkOCg7iDd0NBg7iDQYO9w3fDd4NAw7fDQMOCw7hDeANDA7hDQwOAg7lDeQNCA7lDQgO8w3nDeYNAA7nDQAOCQ7aDdkNCg7aDQoO9Q3qDeMN+A3qDfgN/w37DfoNDQ77DQ0ODg79DfwNDw79DQ8OEA7+DfYNEQ7+DREOEg4ADv8NEw4ADhMOFA4BDvsNDg4BDg4OFQ4DDgIOFg4DDhYOFw4EDv4NEg4EDhIOGA4FDgEOFQ4FDhUOGQ4GDgUOGQ4GDhkOGg78DQcOGw78DRsODw4IDgQOGA4IDhgOHA4KDgkOHQ4KDh0OHg73DQYOGg73DRoOHw4LDgMOFw4LDhcOIA4CDgwOIQ4CDiEOFg7zDQgOHA7zDRwOIg4JDgAOFA4JDhQOHQ71DQoOHg71DR4OIw7/DfgNJA7/DSQOEw70DfMNIg70DSIOJQ72DfUNIw72DSMOEQ74DfcNHw74DR8OJA76DfkNJg76DSYODQ4nDigOKQ4nDikOKg4rDiwOLQ4rDi0OLg4vDjAOMQ4vDjEOMg4zDjQONQ4zDjUONg43DjgOOQ43DjkOOg42DjsOPA42DjwOMw46Dj0OPg46Dj4ONw4oDj8OQA4oDkAOKQ5BDkIOQw5BDkMORA40DkUORg40DkYONQ5HDkgOSQ5HDkkOSg5LDkwOTQ5LDk0OTg4yDkEORA4yDkQOLw49Dk8OUA49DlAOPg5MDlEOUg5MDlIOTQ5TDkYORQ5TDkUOVA5VDksOTg5VDk4OVg4uDicOKg4uDioOKw5KDkMOQg5KDkIORw5UDlcOWA5UDlgOUw5WDlAOTw5WDk8OVQ5RDlkOWg5RDloOUg5bDlwOXQ5bDl0OXg4sDlgOVw4sDlcOLQ4wDlsOXg4wDl4OMQ4/DjkOOA4/DjgOQA5ZDl0OXA5ZDlwOWg5KDkkOHQ5KDh0OFA4iDhwOWA4iDlgOLA4+DlAOFw4+DhcOFg4fDhoOMA4fDjAOLw5JDjsOHg5JDh4OHQ4gDhcOUA4gDlAOVg5TDlgOHA5TDhwOGA43Dj4OFg43DhYOIQ4aDhkOWw4aDlsOMA4ZDhUOXA4ZDlwOWw4rDioOGw4rDhsOJQ4YDhIORg4YDkYOUw4qDikODw4qDg8OGw5aDlwOFQ5aDhUODg4UDhMOQw4UDkMOSg4hDl8OOA4hDjgONw41DkYOEg41DhIOEQ4pDkAOEA4pDhAODw5SDloODg5SDg4ODQ5gDjMMMgxgDjIMYQ5iDkAMPwxiDj8McQxwDD4MugxwDLoMYw5kDj0MMwxkDjMMYA49DGQOOww9DDsMOAw4DDsMOgw4DDoMdAllDnUJdAllDnQJOgwwCWYOZw4wCWcO/whoDgAJ/whoDv8IZw5pDgIJAAlpDgAJaA4SDRcNRw0SDUcNJw0nDUcNRg0nDUYNJA0kDUYNaA0kDWgNVg1qDmsO1QtqDtULYgxsDm0OuAtsDrgLtwtuDm8O7wtuDu8L6QtwDnEOAgxwDgIM2QxyDm4O6QtyDukL4wtxDvsFbANxDmwDAgzZDPsLcw7ZDHMOcA50DnIO4wt0DuML3Qt1DnYOqgt1DqoLqQt3DnMO+wt3DvsL9Qt2DnQO3Qt2Dt0LqgtvDncO9QtvDvUL7wt4DnkOdA54DnQOdg56DnsOcw56DnMOdw58DngOdg58DnYOdQ59DnoOdw59DncObw5+Dn0Obw5+Dm8Obg5/Dn4Obg5/Dm4Ocg6ADoEOcQ6ADnEOcA55Dn8Ocg55DnIOdA5wDnMOew5wDnsOgA6BDgsG+wWBDvsFcQ6CDoMOfQ6CDn0Ofg6DDoQOeg6DDnoOfQ6EDoUOew6EDnsOeg6GDocOeA6GDngOfA6ADnsOhQ6ADoUOiA6HDokOeQ6HDnkOeA6IDooOgQ6IDoEOgA6JDosOfw6JDn8OeQ6LDoIOfg6LDn4Ofw63C9ULaw63C2sObA6MDo0ObQ6MDm0ObA51Dm0OjQ51Do0OfA58Do0Ojg58Do4Ohg51DqkLuAt1DrgLbQ6PDpAOiQ6PDokOhw6QDpEOiw6QDosOiQ6RDpIOgg6RDoIOiw6SDpMOgw6SDoMOgg6TDpQOhA6TDoQOgw6VDo8Ohw6VDocOhg6WDpUOhg6WDoYOjg6XDmoOYgyXDmIMmA6YDmIMYQyYDmEMmQ6ZDmEMYAyZDmAMmg6aDmAMXwyaDl8Mmw6bDl8M5wybDucMnA6cDucMWwycDlsMnQ6dDlsMXgydDl4Mng6fDlgMTAyfDkwMng6fDmcM2AufDtgLoA6hDkkMSwyhDksMoA6hDtkLWQyhDlkMog6jDuIMSgyjDkoMog4ZAWIBKgoZASoK6AmkDvgJ6AmkDugJKgqlDmcKkwulDpMLpg6nDlAKZwqnDmcKpQ6oDogKTwqoDk8KqQ6qDokKiAqqDogKqA6rDpkKiQqrDokKqg6rDn8KggqrDoIKrA6tDowKmwqtDpsKrA6uDo0KjAquDowKrQ6vDusKjQqvDo0Krg6vDuYKAguvDgILsA6xDgwL+gqxDvoKsA6yDh0LDAuyDgwLsQ6yDhYLLguyDi4Lsw6zDi4LQguzDkILtA61DksLOgu1DjoLtA62DlsLSwu2DksLtQ62DlULbAu2DmwLtw63DmwLdAu3DnQLuA64DnQLhAu4DoQLuQ66Dn8LeQu6DnkLuQ66DoMLcwu6DnMLuw67DnMLawu7DmsLvA69Dl0LZwu9DmcLvA69DlQLRAu9DkQLvg6/Dj0LTQu/Dk0Lvg7ADiQLPQvADj0Lvw7ADi0LFQvADhULwQ7BDhULBAvBDgQLwg7DDv0KDgvDDg4Lwg7EDugK/QrEDv0Kww7EDuUKhArEDoQKxQ7GDpEKkwrGDpMKxQ7HDpIKkQrHDpEKxg7IDpAKkgrIDpIKxw7IDn4KegrIDnoKyQ7KDo4KjwrKDo8KyQ7KDn0KlQrKDpUKyw7MDpQKjwvMDo8LzQ7NDo8LjgvNDo4Lzg4sCvgJpA4sCqQOzw4sCs8O0A4sCtAOLQpSDJgOmQ5SDJkOUQxRDJkOmg5RDJoOUwxTDJoOmw5TDJsOzwvPC5sOnA7PC5wO0AvQC5wOnQ7QC50OTwxPDJ0Ong5PDJ4OTAxnDJ8Ong5nDJ4OXgxYDJ8OoA5YDKAOSwzZC6EOoA7ZC6AO2AtJDKEOog5JDKIOSgzRDv4JKwrRDisK0g7TDi4KLQrTDi0K0A7TDtQOLwrTDi8KLgqQC6UOpg6QC6YOkQuXCqcOpQ6XCqUOkAt8CqgOqQ58CqkOlgp7CqoOqA57CqgOfAp/CqsOqg5/CqoOewqZCqsOrA6ZCqwOmwqBCq0OrA6BCqwOggqFCq4OrQ6FCq0OgQrmCq8Org7mCq4OhQrrCq8OsA7rCrAO+goFC7EOsA4FC7AOAgsWC7IOsQ4WC7EOBQsdC7IOsw4dC7MONAs0C7MOtA40C7QOOgtFC7UOtA5FC7QOQgtVC7YOtQ5VC7UORQtbC7YOtw5bC7cOZAtkC7cOuA5kC7gOeAt4C7gOuQ54C7kOeQuDC7oOuQ6DC7kOhAt/C7oOuw5/C7sObgtuC7sOvA5uC7wOZwtUC70OvA5UC7wOawtdC70Ovg5dC74OTQtBC78Ovg5BC74ORAstC8AOvw4tC78OQQskC8AOwQ4kC8EOHwsfC8EOwg4fC8IODgsBC8MOwg4BC8IOBAvlCsQOww7lCsMOAQvoCsQOxQ7oCsUOkwqACsYOxQ6ACsUOhAqDCscOxg6DCsYOgAp+CsgOxw5+CscOgwqQCsgOyQ6QCskOjwp9CsoOyQ59CskOegqOCsoOyw6OCssOagpJCswOzQ5JCs0OSgpKCs0Ozg5KCs4O1Q7WDjEKLwrWDi8K1A7XDtgO2Q7XDtkO2g7aDtkO2w7aDtsO3A7cDtsO3Q7cDt0O3g7fDuAO4Q7fDuEO4g7iDuEO4w7iDuMO5A7kDuMO5Q7kDuUO5g7mDuUO5w7mDucO6A7oDucO6Q7oDukO6g7hCOAI2wjhCNsI2gj9DOII2gj9DNoI3Qj7DOcI4gj7DOII/Qz5DOoI5wj5DOcI+wz3DO0I6gj3DOoI+Qz2DPAI7Qj2DO0I9wwfDfMI8AgfDfAI9gwdDfYI8wgdDfMIHw0cDfkI9ggcDfYIHQ0ZDfwI+QgZDfkIHA0UDQEJAgkUDQIJFQ0NDQMJBgkNDQYJEA0MDQkJAwkMDQMJDQ0JDQwJCQkJDQkJDA0SCQ8J2wgSCdsI4AgUCRUJDwkUCQ8JEgkYCRkJFQkYCRUJFAkcCR0JGQkcCRkJGAkgCSMJJgkgCSYJIQkoCSkJIwkoCSMJIAksCS0JKQksCSkJKAkhCSYJHQkhCR0JHAkYDRUNAgkYDQIJaQ6MCYgJQgmMCUIJQQmACUUJPQmACT0JPAlwCTQJMwlwCTMJMgl2CXUJMAl2CTAJLwlGCYQJPwlGCT8JPglSCVQJSQlSCUkJSAlUCVYJSglUCUoJSQnpCD0JPgnpCD4J5gh6CXkJOwl6CTsJOgkXCUQJSwkXCUsJGwl9CXoJOgl9CToJOQl1CWUOZg51CWYOMAk1DH4JOAk1DDgJNwlNCVIJSAlNCUgJRwmECYoJQAmECUAJPwmKCYwJQQmKCUEJQAkbCUsJRwkbCUcJIgmHCU4JRAmHCUQJQwl5CYAJPAl5CTwJOwkHCTMJNgkHCTYJCAmICYcJQwmICUMJQglyCXAJMglyCTIJMQl+CX0JOQl+CTkJOAloDmcO+whoDvsI+gjrDjIKMQrrDjEK1g77CTIK6w77CesO7A7tDu4O7w7tDu8O8A7xDvIO8w7xDvMO9A71DvYO9w71DvcO+A75DvEO9A75DvQO+g71DvYJ9wn1DvcJ9g4ECtYO1A4ECtQOAQqIBvUO+A6IBvgOiQaIBioB9gmIBvYJ9Q7uDvkO+g7uDvoO7w4ECgMKMwoECjMK+w78Dv0O/g78Dv4O/w7pDgAPjwbpDo8GdwbnDgEPAA/nDgAP6Q7lDgIPAQ/lDgEP5w4CD+UO4w4CD+MOAw8RCqsKqgoRCqoKFQoEDxYKFQoEDxUKqgoFD/sOMwoFDzMKBg8NChAKOQoNCjkKEQoJCgwKEAoJChAKDQr/CQgKDAr/CQwKCQoICv8J/gkICv4JBQr+CdEOBw/+CQcPBQr4CSwK7Qn4Ce0J9QlHCkoK1Q5HCtUOCA8FCgcPKQoFCikKBgplAUEBBgplAQYKKQppDmgO+ghpDvoI/AgJDwoPDQkJDw0JDAkKDwsPDgkKDw4JDQkMDzEJDgkMDw4JCw9mDjcJ+whmDvsIZw4ND3EJcgkND3IJDg9gDrYJtwlgDrcJZA5hDtQJtglhDrYJYA4wCvoJ7wkwCu8J7gn6CfkJ8gn6CfIJ7wkDD+MO4Q4DD+EODw/8CfsJ7A78CewOEA/qCS0KLgrqCS4K7gliDnEMIAxiDiAMHwxlDjoMNgxlDjYMNQylCXsJNgylCTYMOQw7DGQOtwk7DLcJOQwRD/wO7g4RD+4O7Q5wDG4MIAxwDCAMcQxvCf4O/Q5vCf0ObQkLDQYNCQ0LDQkNDA0bDRYNGQ0bDRkNHA0zDTsNPg0zDT4NNA0/DUUNSA0/DUgNQA1dDWINOw1dDTsNMw1kDWcNRQ1kDUUNPw19DYINYg19DWINXQ2EDYYNZw2EDWcNZA2NDZMNgg2NDYINfQ2VDZgNhg2VDYYNhA2xDbYNkw2xDZMNjQ24DbsNmA24DZgNlQ24DcMNxg24DcYNuw3ODdQNtg3ODbYNsQ3VDdQN3w3VDd8NEg/HDcYN6A3HDegN8g3yDegN9A3yDfQNBw4SD98NCw4SDwsOEw8TDwsOIA4TDyAOFA8HDvQNJQ4HDiUOGw5NDlIODQ5NDg0OJg4vDkQOJA4vDiQOHw42DjUOEQ42DhEOIw4lDiIOLA4lDiwOKw5ADjgOXw5ADl8OEA5ODk0OJg5ODiYOFA9WDk4OFA9WDhQPIA4PD+EO4A4PD+AOFQ8YDWkO/AgYDfwIGQ0IDQkPDAkIDQwJCQ1lDjUMNwllDjcJZg4OD3IJMQkODzEJDA8WDxcP0QYWD9EG0AYYD/0O/A4YD/wOEQ8ZDygKAgoZDwIKAQr1Ce0J7An1CewJ8wkoChkP0g4oCtIOKwpsCqsKEQpsChEKOQoaD9gO1w4aD9cOGw8FD+wO6w4FD+sO+w45CjgKRgo5CkYKbAqMC90MHA+MCxwPjQvsDgUPHQ/sDh0PEA8eD5QLjQseD40LHA+UCx4PHw+UCx8PkgsgD5MLkgsgD5ILHw8HD6QOKgoHDyoKKQrRDs8OpA7RDqQOBw/PDtEO0g7PDtIO0A4ZD9MO0A4ZD9AO0g7TDhkPAQrTDgEK1A4hD/kJ/AkhD/wJIg/7DusO1g77DtYOBAojD6YOkwsjD5MLIA+mDiMPJA+mDiQPkQslD44LkQslD5ELJA8mD84OjgsmD44LJQ/ODiYPJw/ODicP1Q7VDicPKA/VDigPCA8QDx0PNQoQDzUKNAopDyoPKw8pDysPLA8QDzQKIg8QDyIP/AngDF8JZQngDGUJ8g7dDi0PFQ/dDhUP4A4tD90O2w4tD9sOLg/hDOAM8g7hDPIO8Q4uD9sO2Q4uD9kOLw8vD9kO2A4vD9gOMA//DuEM8Q7/DvEO+Q4xDzIPMw8xDzMPNA/YDhoPNQ/YDjUPMA82DzUPGg82DxoPNw83DzgPOQ83DzkPNg84DzoPOw84DzsPOQ8xDzsPOg8xDzoPPA89DzIPMQ89DzEPPA+jDqIOWQyjDlkMPg8/D0AP6AY/D+gG5waVAIkG+A6VAPgOaglqCfgO9w5qCfcOaAlBD0IPQw9BD0MPRA9FD/MOaAlFD2gJ9w5GDxYPQA9GD0APRw9ED0MPSA9ED0gPSQ9KD0sPTA9KD0wPTQ9OD0YPRw9OD0cPTw9LD04PTw9LD08PTA9QD1EPUg9QD1IPSQ9CDOYMIAdCDCAHZQRQD0oPTQ9QD00PUQ9HD0APPw9HDz8PUw9PD0cPUw9PD1MPVA9VDz0PPA9VDzwPVg87DzEPNA87DzQPVw9WDzwPOg9WDzoPWA9YDzoPOA9YDzgPWQ9aD/QO8w5aD/MORQ/0DloPWw/0DlsP+g5ZDzgPNw9ZDzcPXA9cDzcPGg9cDxoPGw9dD14PXw9dD18PYA9gD18PYQ9gD2EPYg/PCWMP2AnPCdgJ0AnOCWQPYw/OCWMPzwnUCWUPZA/UCWQPzgllD9QJYQ5lD2EOZg9mD2EOMgxmDzIMZw9nDzIMMQxnDzEMaA9pD2oPXg9pD14PXQ+vDCkEAgevDAIHaw+LC68Maw+LC2sPbA/LCc0JbQ/LCW0Pbg/JCcgJbw/JCW8P3wnICcsJbg/ICW4Pbw/NCYsLbA/NCWwPbQ9hD3APcQ9hD3EPYg9wD9wJcg9wD3IPcQ/cCdsJ4AncCeAJcg9qD2kPVw9qD1cPcw9zD1cPNA9zDzQPdA90DzQPMw90DzMPdQ9uCW0J/Q5uCf0OGA8yD3YPdw8yD3cPMw94D0EPRA94D0QPeQ96DxcPFg96DxYPRg95D0QPSQ95D0kPUg97D3wPSw97D0sPSg99D3oPRg99D0YPTg98D30PTg98D04PSw9+D1APSQ9+D0kPSA9+D3sPSg9+D0oPUA9MD08PVA9MD1QPfw+AD+8O+g6AD/oOWw+BD/AO7w6BD+8OgA+CD/AOgQ+CD4EPNwqCDzcKNgqCDzYKgw9BD4QPhQ9BD4UPQg9ND0wPfw9ND38Phg9RD00Phg9RD4YPhw9RD4cPiA9RD4gPUg9SD4gPiQ9SD4kPeQ+KD4kPiA+KD4gPPg93D4sPdQ93D3UPMw/aC6gMygnaC8oJxwmoDLEMzAmoDMwJygnjCd0J2gnjCdoJ2QnJCdsJ2gnJCdoJxglwD+EJ2QlwD9kJ3AmxDO0MiguxDIoLzAleDxUMGAxeDxgMXw9fDxgMGgxfDxoMYQ9qDx8MFQxqDxUMXg9hDxoM4QlhD+EJcA+LDykMKgyLDyoMdQ91DyoMQAx1D0AMdA/TDFMEKgTTDCoErgztDNMMrgztDK4MigtzD3QPQAxzD0AMYg5zD2IOHwxzDx8Mag8pDFoMnAspDJwLmwuGD38P4wyGD+MM4gxvCXEJ3gxvCd4M/g5xCQ0P3wxxCd8M3gzuDvwO/w7uDv8O+Q5oCfMO8g5oCfIOZQk9D4wPdg89D3YPMg8rD4UPhA8rD4QPLA83CoEPIg83CiIPNAonDyYPQg8nD0IPhQ9CDyYPJQ9CDyUPQw+ADyEPIg+ADyIPgQ8hD4APWw8hD1sPjQ9DDyUPJA9DDyQPSA9IDyQPIw9IDyMPfg/yCfkJIQ/yCSEPjQ9+DyMPIA9+DyAPew+ND1sPWg+ND1oPjg8fD3wPew8fD3sPIA/yCY0Pjg/yCY4P8QmPD/AJ8QmPD/EJjg/2DvcJ8An2DvAJjw+PD44PWg+PD1oPRQ9FD/cO9g5FD/YOjw8eD30PfA8eD3wPHw8cD3oPfQ8cD30PHg96DxwP3Qx6D90MFw8qD5APKA8qDygPKw/gDt8O3g7gDt4O3Q56DJEPKgd6DCoHKQeSD3cMkQ+SD5EPkw+ADJIPkw+ADJMPlA+VD5YPlA+VD5QPfQyXD5gPlg+XD5YPlQ+ZD5oPmA+ZD5gPlw+bD5wPmg+bD5oPmQ/MDJ0PnA/MDJwPmw+9DJ0Png+9DJ4Pnw+WD38MgAyWD4AMlA+RD3cM6AORD+gDKgecD4MMggycD4IMmg+dD70MgwydD4MMnA+FDHgMdwyFDHcMkg+YD4EMfwyYD38Mlg+aD4IMgQyaD4EMmA8wDIUMkg8wDJIPgAx2DL0Mnw92DJ8PvAwoDycPhQ8oD4UPKw+gD6EPog+gD6IPow9BD3gPoA9BD6APhA+jDywPhA+jD4QPoA8pDywPow8pD6MPpA+gD3gPpQ+gD6UPoQ+lD3gPeQ+lD3kPiQ9/D1QP5Ax/D+QM4wxUD1MP5QxUD+UM5AxTDz8P5gxTD+YM5QyHD4YP4gyHD+IMow6HD6MOPg+HDz4PiA9aDIoPPg9aDD4PWQyMD6YPpw+MD6cPdg+oD6kPqg+oD6oPqw+KD6wPpQ+KD6UPiQ+rD6oPrQ+rD60P7Q6KD4sPdw+KD3cPrA+CD4MPqA+CD6gPqw/tDvAOgg/tDoIPqw+sD3cPdg+sD3YPpw9aDCkMiw9aDIsPig+hD6UPrA+hD6wPpw/+Dt4M4Qz+DuEM/w6nD6YPog+nD6IPoQ+pD2gPMQypDzEMqg80DK0Pqg80DKoPMQytDzQMPAytDzwMrg+uDzwMNwyuDzcMrw9zCbAPrw9zCa8PNwywD3MJdgmwD3YJsQ8vCbIPsQ8vCbEPdgmyDy8J/giyD/4Isw/9CLQPsw/9CLMP/ggBCbUPtA8BCbQP/Qg5DzsPVw85D1cPaQ85D2kPXQ85D10PNg82D10PYA82D2APNQ9iDzAPNQ9iDzUPYA9xDy8PMA9xDzAPYg9yDy4PLw9yDy8PcQ/gCS0PLg/gCS4Pcg9EDkMOEw5EDhMOJA4QDl8Otg8QDrYP/Q39DbYPtw/9DbcP7g24D8kN7g24D+4Ntw+5D6wNyQ25D8kNuA+sDbkPug+sDboPog2iDboPuw+iDbsPeQ15DbsPvA95DbwPVw1XDbwPvQ9XDb0PJQ0lDb0Pvg8lDb4PJg2/DxMNJg2/DyYNvg+1DwEJFA21DxQNwA8tD+AJ3wktD98JFQ9vDw8PFQ9vDxUP3wluDwMPDw9uDw8Pbw9tDwIPAw9tDwMPbg8CD20PbA8CD2wPAQ8BD2wPaw8BD2sPAA/FCeoOdgbFCXYG9gAjDh4OOw4jDjsONg5fDiEODA5fDgwOtg/5DRMPFA/5DRQPJg6uDxEP7Q6uD+0OrQ8RD64Prw8RD68PGA+wD24JGA+wDxgPrw9uCbAPsQ9uCbEPNQnfDGAJXwnfDF8J4AwND1UJYAkND2AJ3wwOD1YJVQkOD1UJDQ9IDjwOOw5IDjsOSQ5HDkIOQQ5HDkEOSA5IDkEOMg5IDjIOPA48DjIOMQ48DjEOMw4zDjEOXg4zDl4ONA40Dl4OXQ40Dl0ORQ5ZDlQORQ5ZDkUOXQ5UDlkOUQ5UDlEOVw5MDi0OVw5MDlcOUQ5LDi4OLQ5LDi0OTA5VDicOLg5VDi4OSw4nDlUOTw4nDk8OKA4oDk8OPQ4oDj0OPw46DjkOPw46Dj8OPQ62DwwO4A22D+ANtw/KDbgPtw/KDbcP4A24D8oNqQ24D6kNuQ+gDboPuQ+gDbkPqQ26D6ANdg26D3YNuw+7D3YNVA27D1QNvA8gDb0PvA8gDbwPVA0jDb4PvQ8jDb0PIA0PDb8Pvg8PDb4PIw0GCbUPwA8GCcAPEA21DwYJBQm1DwUJtA+0DwUJCAm0DwgJsw82CbIPsw82CbMPCAmyDzYJNQmyDzUJsQ8MD0oJVgkMD1YJDg9KCQwPCw9KCQsPKwkKDywJKwkKDysJCw8JDy0JLAkJDywJCg8tCQkPCA0tCQgNLgn/DAcNPQ3/DD0NUQ08DVANUQ08DVENPQ1jDWwNUA1jDVANPA1sDWMNgw1sDYMNdA2UDZ8NdA2UDXQNgw2fDZQNtw2fDbcNpQ2lDbcN1Q2lDdUNxA0SD/ANxA0SD8QN1Q3wDRIPEw/wDRMP+Q2MDz0PVQ+MD1UPwQ+jD6IPwg+jD8IPpA+mD8MPwg+mD8IPog+mD4wPwQ+mD8EPww+QD8QPCA+QDwgPKA/FD0cKCA/FDwgPxA/GD20KaQrGD2kKSAqdCpwKUgqdClIKUQqPC5QKlwqPC5cKkAtrCpwKnwprCp8KqAqeCsUKxw+eCscPnwqvCsYPxQ+vCsUPyA/YCtQK1wrYCtcKywpMCssK1wpMCtcKTQqpDk8KUAqpDlAKpw7LDpUKlArLDpQKzA6WCqkOpw6WCqcOlwpqCssOzA5qCswOSQrFD8YPSArFD0gKRwp0CqYKyQ90CskPdgpzCqcKpgpzCqYKdAqnCnMKcAqnCnAKogpuCqMKogpuCqIKcAptCq4KowptCqMKbgrGD68KrgrGD64KbQqQDwUPBg+QDwYPxA/FD8QPBg/FDwYPyA8FD5APKg8FDyoPHQ8dDyoPKQ8dDykPNQo1CikPpA81CqQPNgo2CqQPwg82CsIPgw+DD8IPww+DD8MPqA/BD6kPqA/BD6gPww+pD8EPVQ+pD1UPaA+PAVIKUwqPAVMKkgGcCmsKUwqcClMKUgqfCscPqQqfCqkKqApsCmsKqApsCqgKqwrJD8AK4QrJD+EKyg+zCrIKpQqzCqUKpArLD6kKxw/LD8cPrAq2CrMKpAq2CqQKoQrFCrcKoArFCqAKrQrHD8UKrQrHD60KrAq3CrYKoQq3CqEKoArJD6YKpQrJD6UKwArKD+EK8grKD/IKzA/MD/IK+QrMD/kKzQ/ND/kKCwvNDwsLzg/ODwsLHAvODxwLzw/PDxwLMwvPDzML0A/QDzMLOQvQDzkL0Q/RDzkLSgvRD0oL0g/SD0oLWgvSD1oL0w/TD1oLYwvTD2ML1A/UD2MLdwvUD3cLgQuBC3cLiQuBC4kLggvID8sPrArID6wKrwoGDzMKFgoGDxYKBA8GDwQPyw8GD8sPyA+pCssPBA+pCgQPqgp6C34LiQt6C4kLfAt8C4kLiAt8C4gLewuIC4cLhguIC4YLhQt7C4gLhQt7C4ULfQt9C4UL6AJ9C+gC3gJoC9QPgQtoC4ELbwvUD2gLXgvUD14L0w/TD14LTgvTD04L0g/SD04LPgvSDz4L0Q/RDz4LJQvRDyUL0A8gC88P0A8gC9APJQvPDyALDwvPDw8Lzg/ODw8L/grOD/4KzQ/ND/4K8wrND/MKzA/MD/MKeArMD3gKyg92CskPyg92CsoPeApWD2cPaA9WD2gPVQ9YD2YPZw9YD2cPVg9ZD2UPZg9ZD2YPWA9cD2QPZQ9cD2UPWQ8bD2MPZA8bD2QPXA/XDtgJYw/XDmMPGw/YCdcO2g7YCdoO1wnXCdoO3A7XCdwO1QnVCdwO3g7VCd4O1gnfDsIJ1gnfDtYJ3g7CCd8O4g7CCeIOwwnDCeIO5A7DCeQOwAnACeQO5g7ACeYOwQnBCeYO6A7BCegOxAnECegO6g7ECeoOxQlzDJwMnQxzDJ0MdAyYDHIMdQyYDHUMoAyaDA8EGASaDBgEoQyTDJgMoAyTDKAMnwzBDJQMngzBDJ4MwgzbDJoMoQzbDKEM1gycDNsM1gycDNYMnQxsDNUPwgxsDMIMagzCDNUP7AzCDOwMwQzNDCEMJAzNDCQMjwzODM0MjwzODI8Mvgy0DKoM1g+0DNYP1w/YD9kPtgzYD7YMxQwcDLYM2Q8cDNkP2g/aD9kP2w/aD9sP3A/XD9YP3Q/XD90P3g/fD9sP2Q/fD9kP2A/cD9sP4A/cD+AP4Q/eD90P4g/eD+IP4w/kD+AP2w/kD9sP3w+fD54P5Q+fD+UP5g/PDM4M5w/PDOcP6A+7DLwM6Q+7DOkP6g/mD+kPvAzmD7wMnw+7DOoPYw67DGMOugzqDOcPzgzqDM4MvgwZDOIP3Q8ZDN0P4gnWD+MJ4gnWD+IJ3Q/hD+sP7A/hD+wP3A8cDNoP7Q8cDO0PHQztD9oP3A/tD9wP7A/jCdYPqgzjCaoM3QkXDO4P4g8XDOIPGQxvDO4PFwxvDBcMFgzvD/APbAzvD2wMbQzxD/IP6gzxD+oM6QzzD/QPbwzzD28Mbgz1D/YP9w/1D/cP+A/5D/oPcAz5D3AMYw77D/wP6Q/7D+kP5g/9D/4P/w/9D/8PABABEAIQAxABEAMQBBAFEAYQ4A8FEOAP5A/0DwcQ7g/0D+4PbwwIEAkQChAIEAoQCxAMEA0QDhAMEA4QDxAJEBAQERAJEBEQChDyDxIQ5w/yD+cP6gwNEBMQFBANEBQQDhAVEP0PABAVEAAQFhAXEPUP+A8XEPgPGBDwDxkQ1Q/wD9UPbAwaEBsQHBAaEBwQHRAeEB8QIBAeECAQIRAiECMQERAiEBEQJBAlECYQHBAlEBwQDxAnECgQ/w8nEP8PKRAEEAMQKhAEECoQKxAKEBEQIxAKECMQLBAtECcQKRAtECkQHRAYEPgPLhAYEC4QLxAPEA4QMBAPEDAQJRAWEAAQMRAWEDEQMhAzEDQQ9w8zEPcPNRA2EDcQOBA2EDgQORA3EDoQIBA3ECAQOBAOEBQQOxAOEDsQMBD4D/cPNBD4DzQQLhAdEBwQJhAdECYQLRALEAoQLBALECwQPBAhECAQOhAhEDoQPRA+EDMQNRA+EDUQPxAAEP8PKBAAECgQMRArEDsQFBArEBQQBBA8ECwQQBA8EEAQQRA9EDoQQhA9EEIQQxBEEEUQMxBEEDMQPhAxECgQRhAxEEYQRxBIEEkQOxBIEDsQKxBKEEsQIxBKECMQIhBMEE0QJhBMECYQJRBOEEYQKBBOECgQJxArECoQTxArEE8QSBAsECMQSxAsEEsQQBBQEE4QJxBQECcQLRAvEC4QURAvEFEQUhAlEDAQUxAlEFMQTBAyEDEQRxAyEEcQVBBFEFUQNBBFEDQQMxBWEFcQNxBWEDcQNhBXEEIQOhBXEDoQNxAwEDsQSRAwEEkQUxAuEDQQVRAuEFUQURAtECYQTRAtEE0QUBBYEFkQWhBYEFoQWxBcEF0QXhBcEF4QXxBgEGEQYhBgEGIQYxBkEGUQZhBkEGYQZxBoEGkQahBoEGoQaxBsEG0QbhBsEG4QbxBZEHAQcRBZEHEQWhByEHMQdBByEHQQdRBpEHYQdxBpEHcQahB4EGAQYxB4EGMQeRB6EFwQXxB6EF8QexB8EH0QcRB8EHEQfhB/EHwQfhB/EH4QZxCAEIEQYhCAEGIQghCDEIQQhRCDEIUQhhCEEIcQbhCEEG4QhRCIEIAQghCIEIIQiRCKEIsQXhCKEF4QdRCMEI0QdxCMEHcQjhCPEJAQZhCPEGYQexCREJIQkxCREJMQlBCVEJYQlxCVEJcQmBCZEJoQmxCZEJsQnBCUEJ0QnhCUEJ4QkRCfEKAQoRCfEKEQohCjEKQQpRCjEKUQphCnEKgQqRCnEKkQqhCSEKsQrBCSEKwQkxCkEJsQmhCkEJoQpRCtEK4QrxCtEK8QsBCxEKcQqhCxEKoQshCzELQQtRCzELUQthCiEKkQqBCiEKgQnxCqEKkQtxCqELcQuBCyEKoQuBCyELgQuRCcEJsQuhCcELoQuxC8EL0QlhC8EJYQlRCVEL4QvxCVEL8QvBDAEMEQkhDAEJIQkRDCEMMQpBDCEKQQoxCwEK8QxBCwEMQQxRDGEMcQyBDGEMgQtBDJEMoQoRDJEKEQyxCvEMwQzRCvEM0QxBCREJ4QzhCREM4QwBC+EMgQxxC+EMcQvxDLEKsQzxDLEM8QyRC9EM0QzBC9EMwQlhDQEJwQuxDQELsQ0RDSELcQqRDSEKkQohDTEMYQtBDTELQQsxBoEEEQQBBoEEAQaRBpEEAQSxBpEEsQdhBKENQQdhBKEHYQSxBUEFgQ1BBUENQQShBYEFQQRxBYEEcQWRBZEEcQRhBZEEYQcBBOENUQcBBOEHAQRhCTD5EPegyTD3oMeQyUD5MPeQyUD3kMfQzEDMMMswzEDLMMsgzEDLIMtAzEDLQMxQzDDMYMuQzDDLkMswzXDFgERgTXDEYExwydD8wMzwydD88Mng+nDLkM3AynDNwMsAzIDO4M7wzIDO8MxwzuDLAM3AzuDNwM7wx7DHoMKQd7DCkHQQStDJUPfQytDH0MfgwnDJcPlQ8nDJUPrQwiDJkPlw8iDJcPJwwhDJsPmQ8hDJkPIgzNDMwMmw/NDJsPIQzFDLQM1w/FDNcP2A/YD9cP3g/YD94P3w/fD94P4w/fD+MP5A+eD88M6A+eD+gP5Q/WEBUQFhDWEBYQJBACEB4QIRACECEQAxAkEBYQMhAkEDIQIhADECEQPRADED0QKhAqED0QQxAqEEMQTxAiEDIQVBAiEFQQShDUEFgQWxDUEFsQjhBzEGwQbxBzEG8QdBDFEM4QnhDFEJ4QsBDDELoQmxDDEJsQpBDBEM8QqxDBEKsQkhCiEKEQyhCiEMoQ0hBQEGQQ1RBQENUQThBkEFAQTRBkEE0QZRCKENcQ2BCKENgQ2RDaEI0Q2xDaENsQ3BDdEN4Q3xDdEN8Q4BCPEOEQ4hCPEOIQ4xDkEOUQ5hDkEOYQ5xDhEIsQ6BDhEOgQ4hDeEIEQ6RDeEOkQ3xB/EJAQ6hB/EOoQ6xDsENoQ3BDsENwQ7RDuEIcQ7xDuEO8Q8BDlEH0Q8RDlEPEQ5hCMEOQQ5xCMEOcQ8hDXEO4Q8BDXEPAQ2BB7EGYQZRB7EGUQehBMEHoQZRBMEGUQTRB6EEwQUxB6EFMQXBBcEFMQSRBcEEkQXRBIEHIQXRBIEF0QSRByEEgQTxByEE8QcxCFEG4QbRCFEG0Q8xBDEGwQcxBDEHMQTxC0EMgQ9BC0EPQQtRCuEPUQzBCuEMwQrxB1EF4QXRB1EF0QchD2EJkQnBD2EJwQ0BBnEH4Q1RBnENUQZBCGEIUQ8xCGEPMQ9xBsEEMQQhBsEEIQbRCCEGIQYRCCEGEQ+BBXEPMQbRBXEG0QQhCOEHcQdhCOEHYQ1BB+EHEQcBB+EHAQ1RBWEPcQ8xBWEPMQVxCJEIIQ+BCJEPgQ+RB4EFIQURB4EFEQYBBgEFEQVRBgEFUQYRBFEPgQYRBFEGEQVRBEEPkQ+BBEEPgQRRDLEKEQoBDLEKAQ+hCYEPsQvhCYEL4QlRD7EPQQyBD7EMgQvhCwEJ4QnRCwEJ0QrRD7EPwQ/RD7EP0Q9BCWEMwQ9RCWEPUQlxCYEP4Q/BCYEPwQ+xD+EJgQlxD+EJcQ/xD/EJcQ9RD/EPUQABGuEAERABGuEAAR9RCtEAIRARGtEAERrhACEa0QnRACEZ0QAxGUEAQRAxGUEAMRnRAEEZQQkxAEEZMQBREFEZMQrBAFEawQBhH6EAcRBhH6EAYRrBD6EKwQqxD6EKsQyxAHEfoQoBAHEaAQCBGfEAkRCBGfEAgRoBAJEZ8QqBAJEagQChGnEAsRChGnEAoRqBCxEAwRCxGxEAsRpxANEaYQpRANEaUQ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SxFNEUMRQhFNEUIRTBFOEUURQxFOEUMRTRFPEVARURFPEVERUhFTEVQRVRFTEVURVhFXEVgRVBFXEVQRUxFZEVoRWxFZEVsRXBFaEUsRShFaEUoRWxFdEV4RXxFdEV8RYBFgEV8RYRFgEWERYhFGEUcRYxFGEWMRSBFHEUURThFHEU4RYxFiEWERZBFiEWQRZRFmEWcRZRFmEWURZBFJEWgRWxFJEVsRShFoEWkRXBFoEVwRWxFqEWsRWBFqEVgRVxFQEU8RaxFQEWsRahFQEWwRbRFQEW0RURFuEW8RZxFuEWcRZhFvEW4RTRFvEU0RTBFcEWkRcBFcEXARcRFxEXARchFxEXIRcxFqEXQRbBFqEWwRUBFXEXURdBFXEXQRahF2EU8RUhF2EVIRdxFaEW8RTBFaEUwRSxFvEVoRWRFvEVkRZxFzEXIReBFzEXgReRF5EXgRdhF5EXYRehFTEXsRdRFTEXURVxFTEVYRfBFTEXwRexF6EXYRdxF6EXcRfRFnEVkRfhFnEX4RZRF/EWIRZRF/EWURfhFPEXYReBFPEXgRaxFrEXgRchFrEXIRWBFWEYARgRFWEYERfBGAEWMRThGAEU4RgRGCEXoRfRGCEX0RgxFdEYIRgxFdEYMRhBFeEV0RhBFeEYQRhRFsEV4RhRFsEYURbRF3EVIRURF3EVERbRF3EW0RhRF3EYURfRGEEYMRfRGEEX0RhRGBEU4RTRGBEU0RbhF8EYERbhF8EW4RZhF8EWYRZBF8EWQRexFhEXURexFhEXsRZBFfEXQRdRFfEXURYRFsEXQRXxFsEV8RXhFYEXIRcBFYEXARVBFUEXARaRFUEWkRVRFVEWkRaBFVEWgRhhGGEWgRSRGGEUkRSBGHEWARYhGHEWIRfxGCEV0RYBGCEWARhxGAEYYRSBGAEUgRYxGHEXkRehGHEXoRghF/EXMReRF/EXkRhxFWEVURhhFWEYYRgBF+EXERcxF+EXMRfxFZEVwRcRFZEXERfhGIEYkRihGIEYoRixGMEY0RiRGMEYkRiBGOEY8RjRGOEY0RjBGMEZARkRGMEZERjhGIEZIRkBGIEZARjBGTEZIRiBGTEYgRixGUEZMRixGUEYsRihGVEZQRihGVEYoRiRGWEZURiRGWEYkRjRGXEZgRmRGXEZkRmhGbEZwRnRGbEZ0RnhGfEZsRnhGfEZ4RoBGhEaIRoxGhEaMRpBGkEaMRkhGkEZIRkxGlEaYRpxGlEacRqBGmEakRqhGmEaoRpxGOEZERqxGOEasRjxGPEasRlhGPEZYRjRGpEawRrRGpEa0RqhGuEa0RrBGuEawRrxGQEZIRoxGQEaMRsBGwEaMRohGwEaIRsRGyEZ8RoBGyEaARsxGaEbIRsxGaEbMRlxGaEZkRtBGaEbQRtRG2Ea4RrxG2Ea8RtxG3EZQRlRG3EZURthGiEbgRuRGiEbkRsRG4EboRuxG4EbsRuRGyEZoRtRGyEbURvBGfEbIRvBGfEbwRvRG+Eb8RmBG+EZgRlxGkEZMRlBGkEZQRtxG3Ea8RoRG3EaERpBG6EcARwRG6EcERuxHAEcIRvhHAEb4RwRGbEZ8RvRGbEb0RwxGbEcMRxBGbEcQRnBHCEcURvxHCEb8RvhGvEawRxhGvEcYRoRHHEcYRrBHHEawRqRGXEbMRwRGXEcERvhGzEaARuxGzEbsRwRGcEcQRyBGcEcgRyRHJEcgRlhHJEZYRqxHKEcsRxRHKEcURwhGlEcwRyxGlEcsRyhGoEc0RzBGoEcwRpRG1EbQRzRG1Ec0RqBG/EbQRmRG/EZkRmBG/EcURzRG/Ec0RtBHMEc0RxRHMEcURyxHIEbYRlRHIEZURlhHEEa4RthHEEbYRyBHEEcMRrRHEEa0RrhGqEa0RwxGqEcMRvRGnEaoRvRGnEb0RvBG1EagRpxG1EacRvBGgEZ4RuRGgEbkRuxGeEZ0RsRGeEbERuRGdEc4RsBGdEbARsRHOEZERkBHOEZARsBHPEccRqRHPEakRphHKEc8RphHKEaYRpRHJEasRkRHJEZERzhHPEcoRwhHPEcIRwBHHEc8RwBHHEcARuhGcEckRzhGcEc4RnRHGEccRuhHGEboRuBGhEcYRuBGhEbgRohE=");var k_={hero:[1,7218210,3745310],friend:[3,2707044,1511444],sage:[0,3424088,9930360],keeper:[5,9720114,5713440],angel:[2,15590344,6373155],rich:[4,5904177,2956310],hope:[2,3235668,2431768],giant:[5,3482913,2235159]},bn=12816716,zn=5188640,hl=5596273,Zo=new Int16Array(Sd.slice().buffer);function V_(n,t,e){let i=[[-.278,.233,.182,-.157,.045],[-.234,.206,.196,-.149,.12],[-.19,.166,.141,-.157,.28],[-.143,.141,.118,-.162,.51],[-.1,.122,.129,-.153,.67],[-.046,.117,.12,-.16,.747],[.018,.114,.116,-.15,.782],[.061,.109,.125,-.14,.663],[.087,.103,.128,-.129,.491],[.098,.101,.134,-.119,.32],[.109,.095,.138,-.11,.14],[.112,.086,.142,-.103,.001],[.151,.064,.084,-.085,0],[.162,0,-.01,-.01,0]],r=64,s=new Ge(1,1,r,i.length-1);s.userData.wrap=!0;let a=[[],[]];for(let[o,[c,l,u,d,p]]of i.entries())for(let h=0;h<=r;h++){let g=h/r,x=p+g*2*(Math.PI-p),m=Math.sin(x),v=(Math.cos(10*x+c*9)*.004+Math.cos(x*6-c*20)*.005+Math.cos(17*x+c*7)*.0017)*Math.min(1,20*l)*(1+Math.max(0,-c*3)),w=(l+v)*m,y=d+(u-d)*(Math.cos(x)+1)/(1+Math.cos(p))+v*.78,T=c+.011*Math.sin(x*3+c*18)*Math.min(1,l*9)-Math.max(0,-c-.148)*Math.cos(x)*.43;s.attributes.position.setXYZ(o*(r+1)+h,w,T,y),(!h||h===r)&&a[h?1:0].push(new R(w,T,y))}s.computeVertexNormals(),kt(Dt(n,s,t,0,0,0),9,.58,1.32);for(let o of a){o.splice(12);let c=new xi(o);Dt(n,new _i(c,54,.006,8,!1),e?4469552:3678230,0,0,0),Dt(n,new _i(c,54,.002,6,!1),e?13544036:10117955,0,0,.0058)}}function H_(n,t,e){let s=new Ge(1,1,88,30);s.userData.wrap=!0;let a=[];for(let o=0;o<=30;o++)for(let c=0;c<=88;c++){let l=o/30,u=c*Math.PI*2/88,d=Math.cos(u),p=Math.sin(u),h=Math.sin(l*21+p*3+d*1.28)+.42*Math.cos(36*l+p*7),g=.103+.239*Math.pow(1-l,.62)+.013*h+.006*Math.sin(13*u+l*5),x=p*g,m=1.265+.317*l-.083*l*Math.max(0,d)+(.056*p-.085*d*d)*(1-l)+.014*h,f=d*g*(.71+.43*l)+.018;s.attributes.position.setXYZ(o*89+c,x,m,f),(o===0||o===2)&&(a[o]??=[]).push(new R(x,m,f))}s.computeVertexNormals(),kt(Dt(n,s,t,0,0,0),9,.62,1.58),a.forEach((o,c)=>Dt(n,new _i(new xi(o),110,c?.0018:.004,6),e?bn:11894858,0,0,0));for(let o=0;o<=32;o++){let c=o/32,l=.216*(c-.5),u=1.369+.044*(c-.5)-.099*Math.sin(c*Math.PI);Dt(n,"ring",bn,l,u,.282-.09*(c-.5)**2,.006,.004,.02).rotation.set(o%2?.87:0,0,-Math.atan(1.45*Math.cos(c*Math.PI)))}for(let o of[-1,1]){let c=.108*o,l=1.369+o*.022;ne(n,bn,c,l,.253,.027,.027,.012),ne(n,2175803,c,l,.264,.019,.019,.009);for(let u=0;u<8;u++)ne(n,16768405,c+.022*Math.cos(u*.785),l+.022*Math.sin(u*.785),.263,.0034)}}function G_(n,t,e,i,r){let s=Zo[0],a=[],o=[],c=[],l=[],u=new Oe,d=m=>Math.max(6,Math.min(505,m));for(let m=0;m<s;m++){let f=Zo[3*m+1]/1e3,v=Zo[3*m+2]/1e3,w=Zo[3*m+3]/1e3,y=[264,262,273,265,266,274][t]+f*249,T=[198,196,199,195,181,185][t]+(8.22-v)*240;o.push((t%3+d(y)/512)/3,1-(Math.floor(t/3)+d(T)/512)/2);let E=[1.06,1,.96,1.01,1.1,1.06][t];a.push(f*.117*E,(v-8.22)*.114,(w-.52)*.114);let A=Math.max(0,Math.min(1,(7.58-v)*13))*Math.max(0,w-.5);c.push(0,-.012*A,-.004*A);let I=.56+.44*Math.min(1,Math.max(0,w-.1));l.push(I,I,I)}u.setIndex(new nn(new Uint16Array(Zo.buffer,2*(1+s*3)),1));for(let[m,f]of Object.entries({position:a,uv:o,color:l}))u.setAttribute(m,new Kt(f,m==="uv"?2:3));u.computeVertexNormals(),u.morphTargetsRelative=!0,u.morphAttributes.position=[new Kt(c,3)];let p=new fe(u,new Zn({map:Bs("faces.webp"),vertexColors:!0,roughness:.74}));p.castShadow=!0,n.add(p);let h=ht(n),g=e==="sage"||e==="hero"||e==="angel",x=e==="sage"||e==="hero";if(x){for(let m of[-1,1])for(let f=0;f<26;f++){let v=new xi([new R(.051*m,.09,.042),new R(m*(.071+f*86e-5),.055,.063-f*.0016),new R(m*(.076+f*52e-5),-.025,.054-f*.0014),new R(m*(.079+.006*Math.cos(f*3)),-.093-.034*Math.cos(f*8),.045-f*.0014)]);Dt(h,new _i(v,13,.0031,4),new Jt(i).multiplyScalar(.22+.046*(f%10)).getHex(),0,0,0)}for(let m=0;m<s;m++){let f=1-.71*Math.min(1,Math.max(0,(Math.abs(a[m*3])-.054)*38))-.18*Math.min(1,Math.max(0,(a[m*3+1]-.042)*28));for(let v=0;v<3;v++)u.attributes.color.array[m*3+v]*=f}}for(let m=x?5:0;m<(x?32:37);m++){let f=1.07+m*.114,v=Math.sin(f),w=Math.cos(f),y=(g?.152:.138)+.016*Math.sin(m*4.1);ne(h,m%4?i:new Jt(i).multiplyScalar(1.35).getHex(),.077*v,.088-y*.5,.101*w+.002,.016,y*.69,.025).rotation.set(-w*.12,f,-.14+v*.12)}return e!=="hero"&&e!=="sage"&&ne(h,i,0,.077,-.009,.088,.063,.119),(e==="sage"||e==="hero")&&V_(h,r,e==="sage"),(e==="keeper"||e==="rich")&&(We(h,e==="keeper"?hl:r,[[.067,.099,1.28],[.09,.109,1.24],[.141,.09,1.24],[.169,.035,1.34,-.02],[.171,.001,1,-.02]],.047),We(h,e==="hero"?zn:bn,[[.069,.104,1.27],[.08,.11,1.26]],.03),e==="rich"&&ne(h,r,.025,.14,-.01,.149,.056,.158)),ue(h),p}function lr(n,t,e,i,r,s=.009){We(n,t,[[e,r,i],[e+s,r,i]],.016)}function W_(n,t,e,i,r,s){let a=i?hl:zn;if(We(n,e,[[-.336,.062,1],[-.306,.074,1],[-.29,.065,1],[-.268,.078,1],[-.21,.082,1],[-.16,.089,1],[-.085,.076,1],[.028,.081,1],[.064,.044,1],[.067,.001]],.066),i)for(let o=0;o<3;o++)We(n,hl,[[.012-o*.05,.108,1],[.097-o*.05,.046,1]],.009);lr(n,bn,i?-.09:-.163,1,.096,.008),kt(n.children[0],9,.51,1.62),ue(n,i?.54:.04),We(t,e,[[-.25,.045,1],[-.195,.061,1],[-.085,.067,1],[-.064,.073,1],[-.036,.061,1],[.009,.066,1],[.04,.045,1],[.049,0]],.049),We(t,a,[[-.25,.048,1],[-.075,.072,1]],.015);for(let o of[-.244,-.211,-.089])lr(t,bn,o,1,.041-o*-.03+(.26+o)*.18);ne(t,zn,0,-.293,0,.036,.072,.046);for(let o=0;o<4;o++){let c=.028-o*.019;Ut(t,zn,[0,-.32,c],[r*.013,-.36,c+.003],.012,.01),Ut(t,zn,[r*.013,-.36,c+.003],[-r*(s?.051:.006),s?-.351:-.388,c],.011,.009)}Ut(t,zn,[-r*.012,-.27,.035],[-r*.051,-.318,.031],.018,.011),kt(t.children[0],9,.51,1.62),i||kt(t.children[1],8,.38,2.8),ue(t,i?.31:.04)}function wd(n,t,e,i,r){let s=ht(),a=ht(s),o=ht(a),c=ht(a,0,1.674,.018),[l,u,d]=k_[n],p=n==="hero",h=n==="sage",g=n==="giant",x=G_(c,l,n,d,u),m=p?.677:h||n==="angel"?.27:.544;if(kt(We(o,p?9860443:h?9466710:n==="angel"?15916996:9991509,[[m,.294],[m+.051,.29],[.807,.212],[.92,.186],[1.027,.171],[1.08,.181],[1.1,.176],[1.25,.212],[1.31,.201],[1.415,.19],[1.484,.125],[1.535,.074]],.061,50),6,.62,1.72),lr(o,u,m+.013,.77,.301,.042),lr(o,bn,m+.056,.77,.3),t)for(let T=0;T<5;T++){let E=.205+.012*T;We(o,hl,[[1.017+.078*T,E],[1.123+.078*T,E-.008]],.011),lr(o,bn,1.017+.078*T,.76,E+.003)}for(let T of[-1,1]){Ut(o,zn,[T*.175,1.332,.082],[T*.102,1.022,.146],.023);for(let E=0;E<5;E++)ne(o,bn,T*(.11+.014*E),1.05+.079*E,.149-.009*E,.008)}lr(o,zn,1.009,.827,.205,.081);for(let T of[-.043,.043])dt(o,bn,T,1.049,.174,.011,.065,.009);for(let T of[1.018,1.081])dt(o,bn,0,T,.174,.095,.01,.01);if(ne(o,zn,-.184,.95,.093,.082,.102,.053),ne(o,bn,-.184,.966,.146,.012),H_(o,u,h),kt(We(o,2433323,[[1.41,.129,1],[1.534,.116,1],[1.59,.1,1]]),9,.6,1.5),e){let T=ht(o,0,1.15,-.326);kt(We(T,14068608,[[-.367,.07],[-.304,.246],[-.17,.314],[.072,.326],[.248,.278],[.313,.188],[.34,.129],[.396,.176],[.429,.06]],.088,48),6,.61,2);for(let E of[-1,1]){let A=E*.131;for(let[I,b]of[[.109,-.244],[-.131,-.238]]){for(let M of[-.03,.03])dt(T,bn,A,I+M,b-.023,.079,.008,.014);for(let M of[-.036,.036])dt(T,bn,A+M,I,b-.023,.009,.067,.014);dt(T,bn,A,I,b-.032,.007,.061,.006)}for(let I=0;I<14;I++){let b=-.294+I*.042,M=-.249+.91*Math.pow(b-.004,2);kt(dt(T,11368528,A,b,M,.057,.056,.027),8,.14,2.76),ne(T,13736016,A,b,M-.014,.004)}for(let I=0;I<3;I++){let b=.044*I-.044;Ut(T,zn,[E*.129,b,-.24],[-E*.129,b+.052,-.24],.009)}Ut(T,zn,[E*.196,.27,-.169],[E*.166,.296,.419],.024)}for(let E=0;E<3;E++)lr(T,10187852,.322+E*.014,.84,.152,.014)}ue(o,t?.25:0);let f=[];for(let T of[-1,1]){let E=ht(a,T*.232,1.401,0),A=ht(E,0,-.307,0),I=ht(E),b=ht(A),M=T===-1&&p;W_(I,b,u,t,T,M);let L=ht(s,T*.102,.881,0),F=ht(L,0,-.415,.02),V=ht(L);We(V,4667957,[[-.452,.057,1],[-.39,.078,1],[-.348,.081,1],[-.29,.077,1],[-.18,.098,1],[.075,.109,1]],.05),ue(V),We(F,zn,[[-.401,.063,1],[-.33,.059,1],[-.31,.072,1],[-.28,.061,1],[-.14,.081,1],[-.062,.079,1],[-.053,.088,1],[.028,.082,1]],.034);for(let Y=0;Y<3;Y++)lr(F,2496272,-.061-.031*Y,1,.085,.022);ne(F,zn,0,-.393,.049,.071,.064,.138),ne(F,2300181,0,-.441,.05,.074,.019,.144),ue(F);let X;M&&(X=r.equip(A,p?i:0),X.position.set(.037,-.332,.012),(!p||!i)&&(X.position.y=-.392)),t&&T===1&&r.shield(A).position.set(-.03,-.26,.128),f.push({arm:E,elbow:A,leg:L,shin:F,sign:T,tool:X})}let v=ht(a,0,1.442,-.097);We(v,u,[[-1.127,.362,.19,-.185],[-.989,.36,.23,-.182],[-.76,.31,.26,-.166],[-.53,.249,.31,-.097],[-.122,.235,.32,-.056],[.023,.16,.3,-.011]],.126,48),kt(v.children[0],9,.69,1.6),ue(v);let w=new fe(new Ge(1.52,1.28),new Je({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 st;void main(){gl_FragColor=vec4(.018,.008,.002,.82*exp(-dot(st,st)*20.));}"}));w.rotation.x=-Math.PI/2,w.position.y=.026,s.add(w);let y=n==="angel"?[-1,1].map(T=>r.wing(a,T,!1)):[];return s.scale.setScalar(g?2.74:h?.979:1),s.userData.pose=(T,E=0,A=0,I=0,b=0,M=!1)=>{let L=T*8.87,F=Math.sin(L)*E,V=Math.sin(A*Math.PI);a.rotation.set((e?.12:.008)+E*.045+V*.087-b*.17,F*.092+V*.51+.026*Math.sin(T),.019*Math.cos(L)*E),a.position.set(0,.006*Math.sin(2.4*T)+Math.abs(F)*.027,-a.rotation.x*.91),c.rotation.set((e?-.079:0)+.025*Math.sin(T*2)+(M?.072*Math.sin(T*4):0),.082*Math.sin(T*1.25)-F*.08,0),x.morphTargetInfluences[0]=M?.46+.36*Math.sin(17*T)+.17*Math.cos(27*T):0;for(let{arm:X,elbow:Y,leg:Z,shin:q,sign:W,tool:ct}of f){let pt=F*W,Pt=Math.max(0,-Math.cos(L)*W)*E;Z.rotation.x=.452*pt-.241*Pt,q.rotation.x=.78*Pt+.053,X.rotation.z=W*(.122+.032*Math.sin(T*1.4)+V*.22),X.rotation.x=.302*pt-(W<0?V*1.3:I*.94),Y.rotation.x=-.26-Pt*.24-(W>0?M?.61+.46*Math.sin(T*3):I*.39:ct?.77:0),ct&&(ct.rotation.x=.25-X.rotation.x-Y.rotation.x+V*1.21)}v.rotation.x=.103+E*.21+.054*Math.cos(3*T)+Si.value*.097*Math.sin(5*T),y.forEach((X,Y)=>X.rotation.y=(Y?1:-1)*(.46+.18*Math.sin(T*2)))},s}var ln=15051857,Td=11979476,Jo=5122334,Yr=3425366,$o=[-1,1];function $h(n,t,e,i,r){ne(n,ln,t,e,i,r,r,r*.34),ne(n,3961216,t,e,i+.015,r*.66,r*.66,r*.31)}function Kh(n,t){let e=ht(n);if(t)if(t===1){be(e,Jo,0,0,0,.027,.43);for(let i=0;i<14;i++)be(e,i%5?Yr:ln,0,-.149+.022*i,0,.03,.009);$h(e,0,-.22,0,.061);for(let i of $o)Ut(e,ln,[0,.15,0],[.205*i,.1,0],.038,.019),Ut(e,ln,[.205*i,.1,0],[.245*i,.15,0],.022,.011);$h(e,0,.158,0,.057),Ut(e,15135743,[0,.196,0],[0,1.12,0],.069,.041,4).scale.z=.023,Ut(e,Td,[0,1.12,0],[0,1.32,0],.041,1e-4,4).scale.z=.023,dt(e,Yr,0,.61,0,.02,.807,.044);for(let i=0;i<5;i++)Dt(e,"gem",ln,0,.298+i*.058,.024,.011,.024,.005)}else{e.rotation.x=-.47,dt(e,Jo,0,0,0,.32,.41,.09),dt(e,7875616,0,0,.037,.3,.388,.026),dt(e,ln,0,0,.052,.021,.242,.01),dt(e,ln,0,.045,.053,.142,.023,.009);for(let i of $o)dt(e,ln,i*.14,0,.052,.007,.372,.006),dt(e,ln,0,i*.18,.052,.285,.008,.007);for(let i=0;i<12;i++)dt(e,i%4?16768921:Jo,0,0,-.045-i*.003,.297,.38,.003)}else{let i=[[0,-.53,0],[.015,.18,0],[-.01,.71,0],[.018,1.04,0],[-.035,1.27,0],[.012,1.4,0]];i.slice(1).forEach((r,s)=>kt(Ut(e,16768954,i[s],r,.031,.033+s*.003),1,.193,2.12));for(let r=0;r<15;r++){let s=r*2.4;Ut(e,r%3?Jo:ln,[.034*Math.sin(s),.76+r*.011,.034*Math.cos(s)],[.034*Math.sin(s+.3),.765+r*.011,.034*Math.cos(s+.3)],.003)}for(let r=0;r<15;r++)be(e,r===0||r===14?ln:6500387,.01,.16+r*.014,0,.036,.012);for(let r of[-.48,1,1.04])be(e,ln,.014,r,0,.042,.024)}return ue(e,.32),e}function jh(n){let t=ht(n);for(let[e,i,r]of[[ln,.39,0],[Yr,.36,.02],[2576486,.305,.034]])Dt(t,new Bi(i,i,.047,48),e,0,0,r).rotation.x=Math.PI/2;for(let e=0;e<18;e++)ne(t,ln,Math.cos(e*.349)*.337,Math.sin(e*.349)*.337,.054,.014);return dt(t,ln,0,0,.062,.042,.56,.023),dt(t,ln,0,.072,.063,.39,.045,.024),$h(t,0,.06,.075,.06),ue(t,.38),t}function Ed(n){let t=ht(n);kt(ne(t,15981515,.048,-.097,.032,.066,.095,.068),8,.16,1.7);for(let e=0;e<4;e++){let i=-.043-e*.032;for(let[r,s,a,o]of[[.056,.079,.003,.092],[.003,.092,-.034,.067],[-.034,.067,-.032,.036]])kt(Ut(t,16242878,[r,i,s],[a,i-.007,o],.021,.018),8,.139,1.77),kt(ne(t,16242878,r,i,s,.021),8,.139,1.77);Ut(t,9397830,[.056,i+.012,.096],[.011,i+.006,.108],.0017)}kt(Ut(t,16770491,[.064,-.078,.021],[-.024,.004,.036],.032,.017),8,.143),kt(Ut(t,16440504,[.061,-.14,.025],[.224,-.419,.222],.058,.096),8,.234);for(let e=0;e<3;e++){let i=e*.013;Ut(t,e===1?Jo:ln,[.084+i,-.184-i*1.4,.057+i],[.09+i,-.193-i*1.4,.062+i],.073)}ue(t,.063)}function X_(n,t){let e=ht(n,t*.15,1.39,-.11);for(let i=0;i<32;i++){let r=i/32,s=Dt(e,new zi(1,12,9),i%2?16772546:15849366,.29+.237*r,.54-1.03*r,-.12-.07*r,.062,.765-r*.32,.034);s.rotation.z=-.457-.758*r}return ue(e),e.scale.x=t,e}function q_(n){let t=ht(),e=ht(t),i=ht(e),r=ht(e,0,1.64,.023),s=n==="shade"?2176322:3614537;kt(We(i,s,[[.072,.106],[.45,.28],[.81,.255],[1.05,.221],[1.366,.421],[1.48,.209],[1.569,.121]],.124,43),6,.527,1.6);for(let o=0;o<7;o++){let c=1.06+o*.053;for(let l of $o)Ut(i,Yr,[0,c,.199],[l*(.231+.024*o),c+.186,0],.028,.012)}ne(r,920342,0,0,0,.182,.221,.196),We(r,s,[[-.247,.275,.81,-.08],[.109,.224,.94,-.03],[.19,.167,1,.011],[.29,.024,1,.038]],.073);for(let o of $o){Ut(r,Yr,[0,.113,.199],[.171*o,.174,.103],.022,.053);for(let c=0;c<4;c++)Ut(r,Yr,[o*.148,.088,-.051+c*.021],[o*(.18+c*.048),.348-c*.067,-.048],.056,.001)}ue(i,.27),ue(r);let a=$o.map(o=>{let c=ht(e,o*.344,1.382,0);Ut(c,s,[0,0,0],[.119*o,-.43,.068],.144,.082),Ut(c,s,[.119*o,-.43,.068],[.187*o,-.696,.339],.086,.17);for(let l=-2;l<=2;l++)Ut(c,Yr,[.18*o,-.63,.289],[.18*o+l*.049,-.743,.436],.034,.021),Ut(c,Td,[.18*o+l*.049,-.743,.436],[.18*o+l*.064,-.89,.514],.02,.003);return ue(c),c});return t.scale.setScalar(n==="wraith"?1.47:1.25),t.userData.pose=(o,c,l=0,u,d=0)=>{e.position.y=.17+.121*Math.sin(o*3.18),e.rotation.x=.097+l*.33-d*.32,r.rotation.y=.106*Math.sin(o),a.forEach((p,h)=>{p.rotation.x=-.43-l*2.1+.224*Math.cos(o*3+h),p.rotation.z=(h?1:-1)*.49})},t}function ul(n,t=!1,e=!1,i=0){return n==="fiend"?bd():n==="wraith"||n==="shade"?q_(n):wd(n,t,e,i,{equip:Kh,shield:jh,wing:X_})}var fl=16777215,Qh=13945789,tu=11244930,Kn=(n,...t)=>kt(dt(n,Qh,...t),10,3.42),Te=(n,...t)=>kt(dt(n,tu,...t),1,1.7),li=[-1,1];function Ad(n,t,e,i,r){dt(n,2169625,t,e,i,.95,1.53,.08),dt(n,r?16759659:3225413,t,e,i+.047,.81,1.37,.024);for(let s of li){Te(n,t+.52*s,e,i,.11,1.64,.176),Te(n,t,e+.782*s,i,1.28,.128,.25);for(let a=0;a<4;a++)dt(n,3483683,t+s*(.06+.105*a),e,i+.076,.018,1.35,.024)}for(let s=-3;s<=3;s++)dt(n,3483683,t,e+s*.175,i+.075,.86,s===0?.067:.017,.035);Te(n,t,e,i+.083,.07,1.49,.091)}function eu(n,t){let e=6.1+t()*.73,i=t()>.63?8.5:5.8;Kn(n,0,.65,0,e,4.44,5),kt(dt(n,fl,0,(i+2.86)/2,0,e+.34,i-2.84,5.55),6,3.26,1.14);for(let r=0;r<19;r++)kt(dt(n,14864310,0,i+.08+r*.16,0,(e+.21)*(19-r)/19,.169,5.45),6,3,1.14);for(let r of li)kt(dt(n,t()>.3?fl:11771798,r*(e*.25+.13),i+1.26,0,e*.792,.19,6.22),2,2.73).rotation.z=-r*.747,Te(n,r*(e*.25+.13),i+1.26,3.071,e*.79,.211,.244).rotation.z=-r*.747,Ad(n,1.94*r,1.52,2.514,!1);for(let r of[2.87,i]){Te(n,0,r,2.78,e+.41,.23,.27);for(let s of li)Te(n,s*(e*.5+.167),r,0,.19,.235,5.68)}for(let r=-4;r<=4;r++){let s=r*(e+.277)/8;Te(n,s,(i+2.84)/2,2.791,.135,i-2.79,.142);let a=(4.3-Math.abs(r))*.72;Te(n,s,i+a*.5,2.75,.116,a,.136),r%2===0&&Te(n,s,1.366,2.537,.214,3.15,.213),Te(n,s,2.57,2.68,.165,.79,.18).rotation.x=.72}for(let r=4.21;r<i;r+=2.72){Te(n,0,r+1.345,2.797,e+.51,.195,.258);for(let s of li)Ad(n,1.72*s,r,2.878,t()>.45),Te(n,2.572*s,r,2.813,.124,2.78,.152).rotation.z=.343*s}Te(n,0,1.125,2.539,1.42,2.39,.15);for(let r of[.293,1.1,1.982])dt(n,2367006,0,r,2.651,1.34,.104,.063);Kn(n,1.407,i+2.09,-1,.775,3.94,.779),Kn(n,1.407,i+4.054,-1,.97,.284,.972);for(let r=0;r<1+t()*1.4;r++){let s=ht(n,-2.64+t()*.639,.002,3.1+r*.777);kt(We(s,fl,[[0,.298],[.521,.37],[1.02,.3],[1.023,0]],.001,16),1,1.42);for(let a of[.12,.38,.73,.94])be(s,3157804,0,a,0,.379-Math.abs(a-.5)*.112,.05)}}function Y_(n,t,e,i){let r=new Ge(1.47,4.55,14,20),s=new Zn({color:8132885,side:$e});s.onBeforeCompile=o=>{o.uniforms.seconds=Xr,o.uniforms.gale=Si,o.vertexShader=`uniform float seconds,gale;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.z+=(.11+.14*gale)*(1.-uv.y)*sin(seconds*4.+position.y*4.)+.054*cos(position.x*11.);
 transformed.x+=(.25+.29*gale)*pow(1.-uv.y,2.)*(1.+sin(seconds*2.+position.y));`),o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec2 a=abs(vUv-vec2(.5,.68));a.y*=3.1;
 if(a.x>.445||vUv.y<.034||abs(a.x+a.y-.305)<.026||a.x+a.y<.145)diffuseColor.rgb=vec3(.82,.46,.092);`)},s.defines={USE_UV:""};let a=new fe(r,s);a.position.set(t,e,i),n.add(a)}function Cd(n,t){let e=ht(t,0,0,-18);for(let i of li){Kn(e,i*14.64,3.71,0,23.35,10.2,3.65),Kn(e,i*15,8.856,0,23.1,.38,4.15);for(let s=0;s<16;s++)Kn(e,i*(4+s*1.45),9.526,1.49,.822,1.22,1.06);let r=i*6.48;for(let[s,a,o]of[[15,5.85,3.391],[3,1,3.714],[.46,2.55,3.79],[.39,3,3.531],[.52,11,3.695],[1.85,12.12,3.79],[.38,13.29,3.94]])kt(be(e,Qh,r,a,0,o,s),10,3.45);for(let s=0;s<16;s++){let a=s*Math.PI/8,o=Math.sin(a),c=Math.cos(a);Kn(e,r+3.48*o,13.96,3.48*c,.93,1.28,.68).rotation.y=a,Kn(e,r+3.42*o,10.59,3.42*c,.43,.86,.41).rotation.y=a,s%2===0&&(dt(e,1644052,r+3.331*o,8.53,3.331*c,.18,1.56,.187).rotation.y=a)}Y_(n,r,7.98,-14.45),Te(e,r,10.31,3.58,2.12,.102,.105);for(let s=0;s<10;s++)Kn(e,i*3.126,.425*s,0,.678,.401,4.06);for(let s of[-2,2])for(let a of[1.254,2.249,3.136])Te(e,i*3.6,a,s,.37,.124,.34)}for(let i=0;i<27;i++){let r=(i+.5)*Math.PI/27,s=Math.cos(r)*3.23,a=3.75+3.23*Math.sin(r);kt(dt(e,i===13?fl:Qh,s,a,0,.387,i===13?1.213:.872,4.073),0,2.83).rotation.z=r+Math.PI/2;let o=4.06+Math.sqrt(Math.max(0,3.18**2-s*s));Kn(e,s,(o+9)/2,0,.41,9-o,3.662)}for(let i=-3;i<=3;i++)Kn(e,i*1.17,9.495,1.438,.68,1.046,.87);Kn(e,0,8.92,0,8,.31,4.19);for(let i=-11;i<=11;i++){let r=3.945+Math.sqrt(9-(i*.24)**2);Te(e,i*.24,r-.151,1.504,.091,1.3,.128),Dt(e,"cone",2696225,i*.24,r-.916,1.504,.097,.39).rotation.z=Math.PI}for(let i=0;i<6;i++)Te(e,0,5.4+.251*i,1.48,5.38,.119,.134)}function Rd(n){let t=ht(n,-5.72,0,-8.4);t.rotation.y=Math.PI/2;let e=3221027;for(let s of li)Te(t,s*1.9,1.07,1.63,.104,2.41,.104),Te(t,s*1.9,2.51,.806,.094,.117,1.97).rotation.x=.326,Ut(t,tu,[s*1.9,2.068,1.63],[s*1.9,2.448,.89],.064);for(let s=0;s<14;s++){let a=(s-6.5)*.312,o=s%2?8726044:15319434,c=new Ge(.315,2.23,6,14),l=c.attributes.position;for(let u=0;u<l.count;u++){let d=c.attributes.uv.getY(u);l.setXYZ(u,l.getX(u),.66*d-.089*Math.sin(Math.PI*d)+.028*Math.cos(20*l.getX(u)),2.1*(1-d))}c.computeVertexNormals(),kt(Dt(t,c,o,a,2.18,0),9,.94,1.73),kt(dt(t,o,a,2.122,2.086,.314,.184+.015*Math.cos(s*7),.043),9,.65,1.53)}Te(t,0,.46,1.01,3.732,.84,1.18);for(let s=0;s<5;s++){let a=-1.426+s*.71;for(let o=0;o<4;o++)Te(t,a,.16+o*.212,1.635,.685,.174,.085);for(let o of li)Te(t,a+.31*o,.5,1.69,.056,.916,.078);for(let o=0;o<15;o++){let c=Dt(t,"rock",[10235929,11962924,6517548,9847590,13473833][s],a+.154*(o%4-1.5),.924+.052*Math.sin(o*4.35),.88+Math.floor(o/4)*.163,.112,.103,.086);c.rotation.y=o}}let i=ht(n,4.87,.024,-5.21);i.rotation.y=.23;for(let s of li){let a=ht(i,s*.693,.575,0);a.rotation.y=Math.PI/2,Dt(a,"ring",e,0,0,0,.568,.568,1.05),Dt(a,"ring",tu,0,0,0,.518,.518,1.2);for(let o=0;o<6;o++)Te(a,0,0,0,1.04,.049,.067).rotation.z=o*Math.PI/6;be(a,e,0,0,0,.102,.293).rotation.x=Math.PI/2,Te(i,s*.43,.48,.98,.077,.103,3.89).rotation.x=.166;for(let o=0;o<3;o++)Te(i,s*.545,.72+.193*o,0,.083,.166,1.86);for(let o of li)Te(i,s*.604,.886,o*.81,.085,.71,.084)}Te(i,0,.6,0,1.12,.097,1.85);for(let s=0;s<5;s++)kt(Dt(i,"sphere",13941400,.22*Math.cos(s*3),.915+s*.043,.62-s*.3,.232,.398,.29),6,.43,1.86);let r=ht(n,5.71,3.37,-8.59);Te(r,-1,0,0,2.14,.111,.124),Ut(r,e,[-1.64,0,0],[0,.82,0],.043);for(let s of[-1.71,-.88])Ut(r,e,[s,.02,0],[s,-.37,0],.019);Te(r,-1.3,-.689,0,1.32,.814,.172);for(let s of[-1.043,-.334])dt(r,12421188,-1.3,s,.098,1.27,.034,.027);for(let s of[-1.59,-1.3,-1.01])be(r,15384183,s,-.638,.108,.112,.178),be(r,15384183,s,-.757,.108,.023,.142),be(r,15384183,s,-.864,.108,.09,.02)}function Id(n,t,e,i){let r=ht(n,t,e,i+.27),s=li.map(o=>{let c=ht(r,o*2.388,0,0);for(let u=0;u<10;u++){let d=.2375*(u+.5),p=4.4+Math.sqrt(2.41**2-(2.39-d)**2);Te(c,-o*d,p/2-.185,0,.232,p+.37,.18);for(let h of[.41,2.87,4.24])be(c,9986602,-o*d,h,.146,.028,.056).rotation.x=Math.PI/2}for(let u of[.41,2.87,4.24]){dt(c,2367529,-o*1.196,u,.113,2.389,.147,.049);for(let d of[-1,1])Ut(c,2367529,[-o*.96,u,.106],[-o*1.78,u+d*.247,.106],.051,.026)}let l=-o*2.036;return dt(c,4534314,l,1.73,.101,.32,.57,.084),be(c,12026169,l,1.87,.175,.084,.122).rotation.x=Math.PI/2,Dt(c,"ring",14198612,l,1.696,.214,.159,.181,.43),ue(c),c}),a=0;return(o,c)=>(a=c?Math.min(1,a+o*.89):0,s.forEach((l,u)=>l.rotation.y=li[u]*-1.55*a*a*(3-2*a)),a)}var Vt=(n,t,e,i,r,s="",a="")=>({x:n,d:t,kind:e,name:i,text:r,effect:s,wrong:a}),jn=(n,t,...e)=>({name:n,weather:t,steps:e}),sn=[jn("\u6BC1\u706D\u57CE\u5916","\u5915\u7167",Vt(0,9,"sage","\u4F20\u9053\u8005","\u4E66\u4E2D\u7684\u5BA1\u5224\u53EB\u4F60\u60E7\u6015\u5417\uFF1F\u770B\u90A3\u8FB9\u7684\u5149\u3002\u671D\u7740\u5B83\u8D70\uFF0C\u53E9\u90A3\u6247\u7A84\u95E8\u3002","book"),Vt(6,27,"friend","\u6613\u8FC1","\u6211\u4E5F\u60F3\u5F97\u90A3\u6C38\u4E0D\u51CB\u6B8B\u7684\u51A0\u5195\uFF01\u5FEB\u4E00\u70B9\uFF0C\u57FA\u7763\u5F92\u3002\u4F60\u80CC\u7684\u662F\u4EC0\u4E48\uFF1F"),Vt(-3,48,"stone","\u5FE7\u90C1\u6CBC","\u6613\u8FC1\u5DF2\u6323\u624E\u7740\u722C\u56DE\u6545\u4E61\u3002\u91CD\u62C5\u628A\u6211\u62D6\u5165\u6CE5\u91CC\uFF0C\u6211\u770B\u4E0D\u6E05\u811A\u4E0B\u7684\u77F3\u9636\u3002","mud"),Vt(3,65,"sage","\u5E2E\u52A9","\u628A\u624B\u7ED9\u6211\uFF01\u4F60\u53EA\u987E\u7740\u5BB3\u6015\uFF0C\u624D\u6CA1\u770B\u89C1\u7ACB\u5728\u6CE5\u4E2D\u7684\u77F3\u9636\u3002","heal"),Vt(-4,86,"rich","\u4E16\u6545\u667A\u8005","\u4ED6\u6307\u5411\u9053\u5FB7\u6751\u3002\u897F\u5948\u5C71\u5374\u538B\u5F97\u6211\u51E0\u4E4E\u4E27\u547D\u3002\u4F20\u9053\u8005\u8FFD\u6765\uFF0C\u6307\u56DE\u90A3\u70B9\u5FAE\u5149\u3002","gate","\u53BB\u5BFB\u5F8B\u6CD5\u5148\u751F")),jn("\u7A84\u95E8\u4E0E\u706B","\u96E8\u5E55",Vt(-2,14,"arch","\u7A84\u95E8","\u53E9\u95E8\u5427\u3002\u522B\u897F\u535C\u7684\u7BAD\u4ECE\u5821\u5792\u5C04\u6765\uFF0C\u95E8\u5185\u6709\u4EBA\u4F38\u624B\u628A\u6211\u62C9\u4E86\u8FDB\u53BB\u3002"),Vt(3,29,"keeper","\u5584\u610F","\u8FD9\u95E8\u5411\u4F60\u655E\u5F00\u3002\u6CBF\u7A84\u8DEF\u524D\u884C\uFF0C\u5230\u89E3\u7ECF\u8005\u5BB6\u91CC\u53BB\u3002\u91CD\u62C5\u4F1A\u5728\u8BE5\u5378\u4E0B\u65F6\u8131\u843D\u3002","bread"),Vt(-6,52,"sage","\u89E3\u7ECF\u8005","\u770B\u90A3\u4E00\u56E2\u706B\u3002\u6709\u4EBA\u4E0D\u65AD\u5F80\u4E0A\u6CFC\u6C34\uFF0C\u706B\u52BF\u4E3A\u4EC0\u4E48\u53CD\u800C\u66F4\u65FA\uFF1F"),Vt(4,74,"fire","\u5899\u540E\u7684\u6CB9","\u5899\u540E\u6709\u4E00\u53EA\u624B\u6084\u6084\u6D47\u6CB9\u3002\u539F\u6765\u7EF4\u7CFB\u6069\u5178\u7684\u90A3\u4E00\u4F4D\uFF0C\u5E38\u5728\u6211\u770B\u4E0D\u89C1\u7684\u5730\u65B9\u3002","oil","\u518D\u6CFC\u4E00\u76C6\u6C34")),jn("\u5341\u5B57\u67B6\u4E0B","\u6674\u5149",Vt(0,25,"cross","\u5341\u5B57\u67B6","\u6211\u4EF0\u671B\u5341\u5B57\u67B6\u3002\u6346\u7D22\u5FFD\u7136\u677E\u5F00\uFF0C\u91CD\u62C5\u6EDA\u4E0B\u5761\u53BB\uFF0C\u843D\u8FDB\u7A7A\u5893\uFF0C\u518D\u4E5F\u770B\u4E0D\u89C1\u4E86\u3002","free"),Vt(-3,42,"angel","\u5149\u660E\u4F7F\u8005","\u4F60\u5DF2\u8499\u8D66\u514D\u3002\u6362\u4E0A\u65B0\u8863\uFF0C\u6536\u597D\u8FD9\u5377\u76D6\u5370\u7684\u4E66\uFF0C\u5230\u4E86\u5929\u57CE\u8981\u4EA4\u7ED9\u5B88\u95E8\u4EBA\u3002","scroll"),Vt(6,66,"friend","\u719F\u7761\u7684\u4E09\u4EBA","\u611A\u8499\u3001\u6020\u60F0\u548C\u81EA\u662F\u6234\u7740\u811A\u9563\u3002\u4ED6\u4EEC\u62D2\u7EDD\u4E86\u6211\u7684\u63D0\u9192\u3002\u6211\u4E0D\u80FD\u66FF\u4ED6\u4EEC\u9192\u6765\u3002"),Vt(-2,87,"spring","\u5C71\u4E0B\u6E05\u6CC9","\u4E24\u6761\u5E73\u8DEF\u7ED5\u5F00\u5C71\u5CAD\uFF0C\u5374\u901A\u5F80\u5371\u9669\u4E0E\u6BC1\u706D\u3002\u6211\u4FEF\u8EAB\u996E\u6C34\uFF0C\u5411\u9661\u5761\u4E3E\u6B65\u3002","heal","\u6CBF\u5BBD\u8DEF\u7ED5\u884C")),jn("\u8270\u96BE\u5C71","\u66AE\u8272",Vt(5,27,"bench","\u5C71\u8170\u51C9\u4EAD","\u6211\u5750\u4E0B\u5C55\u8BFB\u4E66\u5377\uFF0C\u7ADF\u7761\u5230\u65E5\u843D\u3002\u60CA\u9192\u4E4B\u540E\uFF0C\u6211\u6025\u5FD9\u5411\u5C71\u9876\u5954\u53BB\u3002","lost"),Vt(-4,61,"friend","\u80C6\u602F","\u524D\u65B9\u6709\u72EE\u5B50\uFF01\u6211\u60F3\u53D6\u51FA\u4E66\u5377\u58EE\u80C6\uFF0C\u624D\u53D1\u73B0\u5B83\u4E0D\u5728\u6000\u91CC\u3002","return"),Vt(5,27,"roll","\u9057\u843D\u7684\u4E66\u5377","\u5B83\u8FD8\u5728\u539F\u6765\u7684\u5EA7\u4F4D\u4E0B\u3002\u6211\u4EB2\u543B\u90A3\u5931\u800C\u590D\u5F97\u7684\u51ED\u636E\uFF0C\u518D\u6B21\u6500\u4E0A\u5C71\u5761\u3002","scroll"),Vt(0,77,"keeper","\u8B66\u9192","\u4E24\u5934\u72EE\u5B50\u90FD\u62F4\u7740\u94FE\u5B50\u3002\u8D70\u5728\u8DEF\u4E2D\u592E\uFF0C\u522B\u8BA9\u6050\u60E7\u628A\u4F60\u8D76\u5230\u8DEF\u8FB9\u3002"),Vt(0,98,"arch","\u7F8E\u5BAB\u519B\u68B0\u5E93","\u8654\u8BDA\u548C\u4EC1\u7231\u7559\u6211\u8FC7\u591C\u3002\u6E05\u6668\uFF0C\u5979\u4EEC\u4E3A\u6211\u62AB\u4E0A\u7532\u80C4\uFF0C\u4EA4\u7ED9\u6211\u5723\u7075\u7684\u5251\u548C\u4FE1\u5FB7\u7684\u76FE\u3002","armor")),jn("\u5C48\u8FB1\u8C37","\u98CE\u66B4",Vt(2,14,"stone","\u4E0B\u5761\u77F3","\u80CC\u4E0A\u6CA1\u6709\u62A4\u7532\u3002\u4E0E\u5176\u80CC\u5411\u4EC7\u654C\uFF0C\u4E0D\u5982\u6B63\u9762\u7AD9\u7A33\u3002\u76FE\u6321\u98DE\u7BAD\uFF0C\u8D81\u4ED6\u6536\u62DB\u65F6\u6325\u5251\u3002","heal"),Vt(0,38,"fiend","\u4E9A\u73BB\u4F26","\u4F60\u4ECE\u6211\u7684\u57CE\u91CC\u9003\u8D70\uFF0C\u5982\u4ECA\u8FD8\u60F3\u79BB\u5F00\u6211\u7684\u9886\u571F\uFF1F","duel"),Vt(-4,70,"spring","\u751F\u547D\u6811\u53F6","\u6076\u8005\u8D1F\u4F24\u632F\u7FFC\u800C\u53BB\u3002\u4E00\u53EA\u624B\u9012\u6765\u751F\u547D\u6811\u7684\u53F6\u5B50\uFF0C\u6211\u6577\u5728\u4F24\u5904\uFF0C\u5750\u4E0B\u611F\u6069\u3002","leaves")),jn("\u6B7B\u836B\u5E7D\u8C37","\u591C\u96FE",Vt(0,12,"book","\u4E07\u822C\u7977\u544A","\u6DF1\u5751\u4E0E\u6CE5\u6CBC\u4E00\u5DE6\u4E00\u53F3\u3002\u706B\u70DF\u903C\u8FD1\uFF0C\u5251\u950B\u65E0\u7528\uFF0C\u6211\u6536\u5251\uFF0C\u53D6\u51FA\u4E07\u822C\u7977\u544A\u3002","prayer"),Vt(-1,32,"shade","\u706B\u53E3\u4F4E\u8BED","\u9ED1\u6697\u628A\u4EB5\u6E0E\u4F2A\u88C5\u6210\u6211\u7684\u5FC3\u58F0\u3002\u4EE5\u7977\u544A\u9A71\u6563\u5B83\u3002","duel"),Vt(1,57,"wraith","\u6DF1\u6E0A\u7FA4\u5F71","\u5373\u4F7F\u7ECF\u8FC7\u6B7B\u836B\u7684\u5E7D\u8C37\uFF0C\u6211\u4E5F\u4E0D\u6015\u906D\u5BB3\u3002","duel"),Vt(0,84,"friend","\u5FE0\u4FE1","\u6211\u8BA4\u5F97\u4F60\uFF01\u6211\u4EEC\u51FA\u81EA\u540C\u4E00\u5EA7\u57CE\u3002\u6765\uFF0C\u5F7C\u6B64\u8BB2\u8FF0\u8D70\u8FC7\u7684\u9669\u8DEF\u3002","faithful")),jn("\u6D6E\u534E\u5E02\u96C6","\u5915\u7167",Vt(4,14,"sage","\u4F20\u9053\u8005","\u524D\u9762\u6709\u4EBA\u8981\u4E3A\u6240\u4FE1\u7684\u4F5C\u89C1\u8BC1\u3002\u52A1\u8981\u81F3\u6B7B\u5FE0\u5FC3\u3002"),Vt(-5,36,"rich","\u6D6E\u534E\u5546\u4EBA","\u4F60\u4EEC\u8981\u4E70\u4EC0\u4E48\uFF1F\u8363\u534E\u3001\u7235\u4F4D\uFF0C\u8FD8\u662F\u4F17\u4EBA\u7684\u559D\u5F69\uFF1F","truth","\u4E70\u4E0B\u865A\u8363"),Vt(3,56,"keeper","\u6068\u5584\u6CD5\u5B98","\u5FE0\u4FE1\u88AB\u8BEC\u544A\uFF0C\u53D7\u5BA1\u3001\u5B9A\u7F6A\u3002\u6211\u4E5F\u88AB\u62D8\u7981\u3002\u8FD9\u4E2A\u4E16\u754C\u80FD\u5BA1\u5224\u4EBA\uFF0C\u5374\u4E0D\u80FD\u56DA\u7981\u771F\u7406\u3002"),Vt(0,73,"fire","\u5FE0\u4FE1\u7684\u89C1\u8BC1","\u5FE0\u4FE1\u6B89\u9053\u4E86\u3002\u4E00\u8F86\u706B\u8F66\u628A\u4ED6\u63A5\u53BB\uFF0C\u8D70\u4E0A\u6BD4\u6211\u66F4\u77ED\u7684\u8DEF\u3002","martyr"),Vt(-5,92,"hope","\u76FC\u671B","\u6211\u56E0\u4F60\u4EEC\u7684\u8A00\u884C\u800C\u6539\u53D8\u3002\u5FE0\u4FE1\u5DF2\u53BB\uFF0C\u6211\u613F\u4E0E\u4F60\u7ACB\u7EA6\u540C\u884C\u3002","hope")),jn("\u5C94\u8DEF\u8349\u573A","\u96E8\u5E55",Vt(-6,18,"rich","\u5E95\u9A6C","\u6765\u770B\u770B\u8FD9\u5EA7\u94F6\u77FF\uFF0C\u53EA\u6D88\u51E0\u6B65\u5C31\u80FD\u5BCC\u8DB3\u3002\u77FF\u5751\u8FB9\u7684\u5730\u5DF2\u7ECF\u677E\u52A8\u3002","refuse","\u8D70\u8FD1\u77FF\u5751"),Vt(4,40,"spring","\u751F\u547D\u6CB3\u5CB8","\u6211\u4EEC\u5728\u6CB3\u7554\u5403\u679C\u5B50\uFF0C\u7528\u53F6\u5B50\u7597\u4F24\u3002\u79BB\u5F00\u8FD9\u91CC\uFF0C\u811A\u4E0B\u7684\u8DEF\u7A81\u7136\u5D0E\u5C96\u8D77\u6765\u3002","heal"),Vt(-7,61,"bench","\u8D8A\u8FC7\u7BF1\u57A3","\u6211\u529D\u76FC\u671B\u8D70\u4E00\u6BB5\u5E73\u5766\u8349\u5730\u3002\u9886\u8DEF\u4EBA\u8DCC\u5165\u6DF1\u5751\uFF0C\u96F7\u96E8\u622A\u65AD\u5F52\u8DEF\u3002","storm"),Vt(0,86,"giant","\u7EDD\u671B\u5DE8\u4EBA","\u8FD9\u7247\u5730\u5F52\u6211\u6240\u6709\u3002\u4F60\u4EEC\u64C5\u95EF\u6211\u7684\u9886\u5730\uFF0C\u8DDF\u6211\u5230\u7591\u60D1\u5821\u53BB\uFF01")),jn("\u7591\u60D1\u5821","\u591C\u96FE",Vt(-2,8,"hope","\u76FC\u671B","\u8BB0\u5F97\u4F60\u5982\u4F55\u6218\u80DC\u4E9A\u73BB\u4F26\u5417\uFF1F\u4E0D\u8981\u542C\u5DE8\u4EBA\u7684\u8BDD\u3002\u8BA9\u6211\u4EEC\u4E00\u8D77\u7977\u544A\u76F4\u5230\u5929\u660E\u3002"),Vt(3,19,"book","\u5348\u591C\u7977\u544A","\u5C06\u8FD1\u9ECE\u660E\uFF0C\u6211\u60F3\u8D77\u6000\u4E2D\u4E00\u76F4\u6709\u4E00\u628A\u94A5\u5319\uFF0C\u540D\u53EB\u5E94\u8BB8\u3002","key"),Vt(0,31,"lock","\u5730\u7262\u94DC\u9501","\u7B2C\u4E00\u9053\u95E8\u6813\u7F29\u56DE\u4E86\u3002\u7A7F\u8FC7\u9662\u843D\uFF0C\u522B\u60CA\u52A8\u6C89\u7761\u7684\u5DE8\u4EBA\u3002","unlock"),Vt(1,53,"lock","\u5EAD\u9662\u6728\u95E8","\u5E94\u8BB8\u4E5F\u80FD\u5F00\u8FD9\u6247\u95E8\u3002\u8FDC\u5904\u4F20\u6765\u6C89\u91CD\u7684\u811A\u6B65\u58F0\u3002","unlock"),Vt(0,78,"lock","\u5927\u94C1\u95E8","\u9501\u5B54\u53D1\u51FA\u523A\u8033\u7684\u54CD\u58F0\u3002\u5DE8\u4EBA\u8D77\u8EAB\u8FFD\u6765\uFF0C\u5374\u7A81\u7136\u5012\u4E0B\u3002\u6211\u4EEC\u5954\u56DE\u6B63\u8DEF\u3002","unlock"),Vt(3,93,"stone","\u8B66\u6212\u7891","\u6211\u4EEC\u7ACB\u7891\u63D0\u9192\u540E\u6765\u8005\uFF0C\u4E0D\u8981\u4E3A\u4E86\u7247\u523B\u8F7B\u7701\uFF0C\u8D70\u8FDB\u7EDD\u671B\u7684\u9886\u5730\u3002","heal")),jn("\u53EF\u559C\u5C71","\u6674\u5149",Vt(-4,17,"sage","\u7267\u4EBA\u77E5\u8BC6","\u6B22\u8FCE\u5230\u7267\u8005\u7684\u5C71\u5CAD\u3002\u4F60\u4EEC\u8FD8\u6709\u529B\u6C14\uFF0C\u53BB\u770B\u770B\u5C71\u4E0A\u7684\u5947\u666F\u5417\uFF1F","bread"),Vt(5,43,"stone","\u9519\u8BEF\u5C71","\u5728\u9661\u5D16\u4E4B\u4E0B\uFF0C\u6709\u4EBA\u56E0\u5426\u8BA4\u590D\u6D3B\u800C\u5760\u843D\u3002\u8B66\u6212\u5C71\u4E0B\u7684\u76F2\u4EBA\u66FE\u548C\u6211\u4EEC\u4E00\u6837\u8D8A\u8FC7\u7BF1\u57A3\u3002"),Vt(-3,68,"glass","\u6E05\u660E\u5C71\u671B\u8FDC\u955C","\u624B\u867D\u98A4\u6296\uFF0C\u6211\u8FD8\u662F\u4ECE\u955C\u4E2D\u770B\u89C1\u4E86\u5929\u57CE\u7684\u95E8\u3002\u7267\u4EBA\u7ED9\u6211\u4E00\u5F20\u8DEF\u5F15\uFF0C\u8981\u6211\u5F53\u5FC3\u8C04\u5A9A\u8005\u3002","map")),jn("\u8FF7\u9B42\u5730","\u66AE\u8272",Vt(4,15,"angel","\u8C04\u5A9A\u8005","\u767D\u8863\u4EBA\u5E26\u6211\u4EEC\u515C\u4E86\u4E00\u5708\u3002\u4E00\u5F20\u7F51\u731B\u7136\u6536\u7D27\uFF0C\u767D\u888D\u843D\u4E0B\uFF0C\u8C0E\u8A00\u663E\u9732\u3002","net"),Vt(-2,29,"angel","\u5149\u660E\u4F7F\u8005","\u4ED6\u5272\u7834\u7F51\uFF0C\u8D23\u95EE\u6211\u4EEC\u4E3A\u4F55\u4E0D\u8BFB\u8DEF\u5F15\u3002\u8C04\u5A9A\u7684\u4F59\u97F3\u4ECD\u6325\u4E4B\u4E0D\u53BB\u3002","cut"),Vt(3,45,"shade","\u7F51\u4E2D\u6B8B\u5F71","\u8BC6\u7834\u4F2A\u88C5\uFF0C\u65A9\u65AD\u8C04\u5A9A\u7559\u4E0B\u7684\u9634\u5F71\u3002","duel"),Vt(-4,64,"rich","\u65E0\u795E\u8BBA\u8005","\u4ED6\u5632\u7B11\u6211\u4EEC\u5BFB\u627E\u4E00\u5EA7\u4E0D\u5B58\u5728\u7684\u57CE\u3002\u4F46\u6211\u4EEC\u66FE\u5728\u5C71\u4E0A\u4EB2\u773C\u8FDC\u773A\u3002"),Vt(2,78,"hope","\u8FF7\u9B42\u5730","\u56F0\u610F\u6765\u4E86\u3002\u7267\u4EBA\u8B66\u544A\u8FC7\u6211\u4EEC\uFF0C\u5207\u52FF\u5728\u6B64\u7761\u4E0B\u3002\u8BA9\u6211\u4EEC\u4E00\u8DEF\u8C08\u8BBA\u6069\u5178\u3002","awake","\u95ED\u773C\u4F11\u606F"),Vt(0,98,"book","\u76FC\u671B\u7684\u56DE\u5FC6","\u76FC\u671B\u8BF4\uFF0C\u66FE\u7ECF\u6211\u52AA\u529B\u7528\u65E7\u65E5\u7684\u5584\u884C\u906E\u76D6\u4E8F\u6B20\u3002\u540E\u6765\u6211\u624D\u61C2\u5F97\uFF0C\u6551\u6069\u662F\u767D\u767D\u8D50\u4E0B\u7684\u3002","heal")),jn("\u6BD4\u62C9\u5730\u4E0E\u5929\u57CE","\u6668\u8F89",Vt(-3,14,"spring","\u738B\u7684\u8461\u8404\u56ED","\u4E25\u51AC\u5DF2\u8FC7\uFF0C\u767E\u9E1F\u6B4C\u5531\u3002\u6CB3\u7684\u5BF9\u5CB8\uFF0C\u6574\u5EA7\u57CE\u5728\u65E5\u5149\u91CC\u5982\u91D1\u5B50\u4E00\u822C\u3002","heal"),Vt(1,34,"angel","\u65E0\u6865\u4E4B\u6CB3","\u4F60\u4EEC\u5FC5\u987B\u4EB2\u81EA\u6E21\u6CB3\u3002\u6CB3\u6C34\u7684\u6DF1\u6D45\uFF0C\u6B63\u5982\u4F60\u4EEC\u6B64\u523B\u7684\u4FE1\u5FC3\u3002","river"),Vt(-2,52,"hope","\u6CB3\u5FC3\u7684\u624B","\u5F1F\u5144\uFF0C\u632F\u4F5C\uFF01\u6211\u811A\u4E0B\u78B0\u5230\u4E86\u6CB3\u5E95\uFF0C\u5730\u9762\u5F88\u575A\u5B9E\u3002","hand"),Vt(2,73,"angel","\u5F7C\u5CB8","\u91CD\u6C34\u9000\u53BB\u3002\u4E24\u4E2A\u5149\u660E\u4EBA\u6276\u7740\u6211\u4EEC\u4E0A\u5C71\uFF0C\u53F7\u7B52\u58F0\u4ECE\u57CE\u5899\u4E0A\u4F20\u6765\u3002","home"),Vt(0,98,"arch","\u5929\u57CE\u4E4B\u95E8","\u6211\u548C\u76FC\u671B\u4EA4\u51FA\u76D6\u5370\u7684\u4E66\u5377\u3002\u57CE\u95E8\u655E\u5F00\uFF0C\u949F\u58F0\u54CD\u5F7B\u91D1\u8272\u7684\u8857\u9053\u3002","end"))],In={fiend:{hp:230,size:1.53,power:21,pace:2.6},shade:{hp:90,size:1.12,power:14,pace:3.2},wraith:{hp:145,size:1.31,power:17,pace:2.85}},dl=["\u884C\u8DEF\u6756","\u5723\u7075\u4E4B\u5251","\u4E07\u822C\u7977\u544A"],Pd=["\u4E66\u5377","\u6069\u5178\u4E4B\u6CB9","\u65B0\u8863","\u76D6\u5370\u4E66\u5377","\u4FE1\u5FB7\u4E4B\u76FE","\u5E94\u8BB8\u4E4B\u94A5","\u7267\u4EBA\u8DEF\u5F15"];var _e=(n,t,e)=>Math.max(t,Math.min(e,n)),Ke=(n,t)=>Math.hypot(n.x-t.x,n.d-t.d),Ue=n=>sn[n.c].steps[n.i],hi=(n,t)=>Math.atan2(t.x-n.x,t.d-n.d),Ko=n=>Math.atan2(Math.sin(n),Math.cos(n)),Wi=n=>({x:n===0?3:n===5?4:n===7?7:n%2?-7:7,d:n===1?3:14}),Dd=n=>Math.floor(n.seals.length/2)+n.wins,hr=n=>100+Dd(n)*5+8*n.gifts[0],Zr=n=>Math.floor(n.seals.length/2)-n.gifts.reduce((t,e)=>t+e,0);function Ld(n,t){return!Number.isInteger(t)||t<0||t>2||Zr(n)<=0?!1:(n.gifts[t]++,t===0&&Gi(n,8),!0)}var Z_=[4.8,3.7,18],Ud=["\u722A\u51FB","\u706B\u7BAD","\u9707\u5730","\u6251\u51FB"];function Nd(n=!1,t=!1){return{version:1,footing:0,c:0,i:0,hp:100,sp:100,x:0,d:0,yaw:0,pitch:0,turn:n,third:t,bag:[0],bread:2,leaves:0,seals:[],gifts:[0,0,0],weapon:0,freed:!1,party:"",wins:0,elapsed:0,weatherTime:0,dead:!1,finished:!1,battle:null,cd:0,guard:0,dash:0,slow:0}}function Fd(n){let t=JSON.parse(n);if(t?.version===1&&t.gifts===void 0&&(t.gifts=[0,0,0]),t?.version!==1||!Number.isInteger(t.c)||!sn[t.c]||!Number.isInteger(t.i)||!Ue(t)||t.detour!==void 0&&(typeof t.detour!="boolean"||t.detour&&!Gn(t))||t.footing!==void 0&&(!Number.isInteger(t.footing)||t.footing<0||t.footing>(Gn(t)?.points.length||0))||!["x","d","hp","sp","yaw","pitch","elapsed","weatherTime","bread","leaves","wins","cd","guard","dash","slow"].every(e=>Number.isFinite(t[e]))||Math.abs(t.x)>26||t.d<-6||t.d>110||t.battle?.aim&&(!Number.isFinite(t.battle.aim.x)||!Number.isFinite(t.battle.aim.d))||t.gateTime!==void 0&&!Number.isFinite(t.gateTime)||t.dead||t.hp<=0||![0,1,2].includes(t.weapon)||!Array.isArray(t.gifts)||t.gifts.length!==3||t.gifts.some(e=>!Number.isInteger(e)||e<0)||!Array.isArray(t.bag)||!Array.isArray(t.seals)||t.seals.some(e=>!Number.isInteger(e)||e<0||e>t.c)||new Set(t.seals).size!==t.seals.length||Zr(t)<0||t.hp>hr(t)||!["","friend","hope"].includes(t.party)||t.bag.some(e=>!Number.isInteger(e)||e<0||e>6)||t.battle&&(!In[Ue(t).kind]||!["hp","x","d","timer","round","intent"].every(e=>Number.isFinite(t.battle[e]))))throw Error("invalid save");return t}function Qn(n,t=Ue(n)){n.yaw=hi(n,t),n.pitch=0}function Gi(n,t){n.hp=Math.min(n.hp+t,hr(n))}function nu(n,t,e){n.hp=Math.max(0,n.hp-t),e("hurt",t),n.hp||(n.dead=!0,e("death"))}function Od(n,t){return n.seals.includes(n.c)||Ke(n,Wi(n.c))>3||n.battle?!1:(n.seals.push(n.c),n.bread++,Gi(n,20),t("seal"),!0)}function Bd(n,t){if(Ue(n).effect==="end"){n.finished=!0,t("end");return}n.c===1&&n.i===0&&(n.gateTime=n.weatherTime),n.detour=!1,n.footing=0,++n.i===sn[n.c].steps.length&&(n.c++,n.i=0,n.x=n.d=n.weatherTime=n.slow=0,Gi(n,30),n.sp=100,t("chapter")),Qn(n),t("checkpoint")}function iu(n,t,e=!1){let i=Ue(n);if(n.finished||n.dead||n.battle||Ke(n,i)>4||An(n))return;if(e){if(gu(n)){t("checkpoint");return}nu(n,14,t);return}let r=s=>{n.bag.includes(s)||n.bag.push(s)};switch(i.effect){case"duel":{let s=In[i.kind];n.battle={hp:s.hp,x:i.x,d:i.d,round:0,intent:0,timer:2.3,disarmed:!1,fallen:!1},n.cd=n.guard=n.dash=0,n.sp=100,Qn(n),t("fight");return}case"oil":r(1);break;case"free":n.freed=!0,r(2),Gi(n,100),t("free");break;case"scroll":r(3);break;case"lost":n.bag=n.bag.filter(s=>s!==3);break;case"armor":r(4),n.weapon=1,n.bread+=2,t("armor");break;case"prayer":n.weapon=2;break;case"leaves":n.leaves+=3,Gi(n,100);break;case"faithful":n.party="friend";break;case"martyr":n.party="",t("martyr");break;case"hope":n.party="hope";break;case"key":r(5);break;case"unlock":if(!n.bag.includes(5))return;t("unlock");break;case"map":r(6);break;case"heal":case"hand":case"home":Gi(n,160);break;case"bread":n.bread+=2;break;case"storm":n.weatherTime=34;break}Bd(n,t)}function J_(n){let t=n.battle;return[0,1,2,3][t.intent]}function zd(n,t){let e=n.battle,i=Ke(n,e),r=J_(n),s=n.turn||i<[4.6,22,6.6,7.4][r]&&(!e.aim||Ke(e.aim,n)<(r===1?1.35:1.9));delete e.aim;let a=n.guard>0&&r!==2,o=n.dash>0;if(t("enemy",r),e.riposte=e.open=!1,s&&!o&&!a){e.combo=0;let l=In[Ue(n).kind].power+(r===2?8:0);n.party==="hope"&&!e.rescued&&n.hp<=l?(e.rescued=!0,Gi(n,38),t("rescue")):nu(n,l,t),Ue(n).kind==="wraith"&&(n.sp=Math.max(0,n.sp-16))}else s&&a&&!o?(e.riposte=!n.turn&&n.guard>=.61+.06*n.gifts[1],e.riposte&&(n.cd=0),t(e.riposte?"perfect":"block"),n.sp=_e(n.sp+40,0,100),e.open=!0):t("evade");e.round++;let c=n.c===10?[0,3,1,2]:Ue(n).kind==="shade"?[0,1,1,3]:Ue(n).kind==="wraith"?[0,2,1,2,3]:[0,1,2,3];e.intent=c[e.round%c.length],e.timer=e.open?2.85:Ue(n).kind==="fiend"&&e.hp<110?1.65:2.25,n.turn&&(n.guard=n.dash=0,n.sp=Math.min(100,n.sp+28+n.gifts[1]*2))}function ru(n,t,e){if(n.dead||n.finished)return;let i=n.battle,r=i&&n.turn;if(i?.disarmed){(t==="strike"||t==="recover")&&(i.disarmed=!1,delete i.aim,i.timer=2.3,n.weapon=1,n.sp=100,e("armor"));return}if(!(n.cd>0&&!r)){if(t==="bread"||t==="leaves"){if(!n[t]||n.hp>=hr(n))return;n[t]--,Gi(n,t==="bread"?38:75),e("heal"),n.cd=.3}else if(t==="dash"||t==="guard"){let s=t==="dash"?r?18:24:0;if(n.sp<s){e("tired");return}t==="dash"?(n.dash=.42,n.cd=.6,n.sp-=s):(n.guard=.85+.06*n.gifts[1],n.cd=.94,n.sp=Math.min(100,n.sp+16)),e(t)}else if(t==="strike"||t==="heavy"){let s=t==="heavy",a=n.weapon,o=(s?35:0)+[0,0,9][a];if(n.sp<o){e("tired");return}if(n.sp-=o,n.cd=(s?.94:.48)+(a===2?.16:0),e(t,a),!i)return;let c=Math.abs(Ko(n.yaw-hi(n,i)));if(!r&&(Ke(n,i)>Z_[a]||c>(a===2?.52:1.08))){e("miss");return}let l=a===1&&!r&&n.elapsed-(i.lastSlash??-10)<1.08&&i.combo||0,u=l===2&&s;i.combo=a===1&&!s?Math.min(2,l+1):0,i.lastSlash=n.elapsed,u&&e("finishBlow");let d=n.c===5,p=d&&a!==2?.14:a===2&&d?1.36:1,h=Math.round(([14,26,23][a]+Dd(n)*2+n.gifts[2]*2)*(s?1.85:1)*p*(i.riposte?2.18:i.open?1.65:1)*(u?1.55:1));if(i.hp-=h,i.riposte=i.open=!1,e("hit",h),d&&a!==2&&e("prayer"),!i.fallen&&Ue(n).kind==="fiend"&&i.hp<=114){i.hp=Math.max(38,i.hp),i.disarmed=i.fallen=!0,e("fall");return}if(i.hp<=0){n.battle=null,n.wins++,n.sp=100,Gi(n,30),e("won"),Bd(n,e);return}!r&&a===0&&(i.timer+=.25),!r&&d&&(i.x=_e(n.x+(i.x<=n.x?3.6:-3.6),-5,5),i.d=_e(n.d+4.6,0,98))}else return;r&&zd(n,e)}}function Vs(n){let t=sn[n.c].weather,e=Math.floor(n.weatherTime/30)%6;return n.c===3&&n.i===1&&n.weatherTime<30?"\u591C\u96FE":n.detour&&n.footing===2?"\u98CE\u66B4":n.c===11&&n.i>2?"\u6668\u8F89":e?e>2?["\u591C\u96FE","\u6668\u8F89","\u6674\u5149"][e-3]:e===2?"\u66AE\u8272":{\u6674\u5149:"\u66AE\u8272",\u5915\u7167:"\u96E8\u5E55",\u96E8\u5E55:"\u98CE\u66B4",\u98CE\u66B4:"\u96E8\u5E55",\u591C\u96FE:"\u98CE\u66B4",\u66AE\u8272:"\u6674\u5149",\u6668\u8F89:"\u6674\u5149"}[t]:t}function $_(n){let{x:t,d:e,c:i}=n;if(n.detour&&n.footing===2)return Gn(n).hint;if(Al(n))return"";if(i===0&&e>40&&e<64&&Math.abs(t)>2.5)return"\u6CE5\u6CBC";let r=Zs(n);return r&&Math.abs(e-r.d)<1.46&&Math.abs(t+2)<5.96&&r.until<=0&&r.until>-.11?"\u98DE\u7BAD":i===3&&e>80&&e<91&&Math.abs(t)>2.3?"\u72EE\u7FA4":i===5&&Math.abs(t)>5?"\u6DF1\u6E0A":i===8&&n.i===4&&Math.abs(t)>4?"\u5DE8\u4EBA":i===11&&(n.i===2||n.i===3)&&e>38&&e<65?"\u6CB3\u6C34":""}function kd(n,t,e,i,r=()=>!0){if(n.dead||n.finished)return;let s=n.battle;n.elapsed+=t;let a=Zs(n);if(n.weatherTime+=t,a&&a.until>.74&&a.until-t<=.74&&i("arrows"),s&&(n.turn||s.disarmed))return;for(let m of["cd","dash","guard","slow"])n[m]=Math.max(0,n[m]-t);let o=$_(n);if(o&&!n.slow&&!n.dash&&(n.slow=1.35,i("danger",o),nu(n,o==="\u6CB3\u6C34"?6:9,i),n.dead))return;let c=e.run&&n.sp>1&&e.f,l=(c?9:n.freed?5.7:4.65)*(o?.55:1),u=e.f,d=e.r;n.dash>.14&&(l=16,!u&&!d&&(u=s?-1:1));let p=l*t/Math.max(1,Math.hypot(u,d)),h=n.yaw,g=_e(n.x+p*(u*Math.sin(h)+d*Math.cos(h)),-23,23),x=_e(n.d+p*(u*Math.cos(h)-d*Math.sin(h)),-4,Math.min(106,Math.max(...sn[n.c].steps.slice(0,n.i+1).map(m=>m.d))+9));if(r(g,n.d)&&(n.x=g),r(n.x,x)){let m=Ue(n);(m.kind!=="lock"&&m.kind!=="arch"||x<m.d-.85)&&(n.d=x)}if(pu(n,t,i,r),n.sp=_e(n.sp+t*(c?-13:n.cd>0?3:19+n.gifts[1]*3),0,100),s){let m=In[Ue(n).kind],f=Ke(s,n);if(f<1.8){let v=f>.005?hi(s,n):n.yaw+Math.PI;s.x=n.x-Math.sin(v)*1.8,s.d=n.d-Math.cos(v)*1.8}else if(f>2.62){let v=Math.min(f-2.62,(f>9?10:m.pace)*t);s.x+=(n.x-s.x)*v/f,s.d+=(n.d-s.d)*v/f}if(!s.aim&&(s.intent===1||s.intent===3)&&s.timer<.79&&(s.aim={x:n.x,d:n.d},i("charge")),s.intent===3&&s.aim&&s.timer<.31){let v=_e(t*6,0,1);f>2&&(s.x+=(s.aim.x-s.x)*v,s.d+=(s.aim.d-s.d)*v)}(s.timer-=t)<=0&&zd(n,i)}}var{sin:qe,cos:on,abs:Ee}=Math,ui=n=>new Jt(n);function Gd(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}function K_(){let n=document.createElement("canvas");n.width=n.height=512;let t=n.getContext("2d"),e=Gd(812);for(let r=0;r<7;r++){let s=2**(r+3),a=document.createElement("canvas");a.width=a.height=s;let o=a.getContext("2d"),c=o.createImageData(s,s);for(let l=0;l<s*s;l++){let u=e()*255;c.data.set([u,u,u,255],4*l)}o.putImageData(c,0,0),t.globalAlpha=1/(r+1)**.72,t.drawImage(a,0,0,512,512)}let i=new Pr(n);return i.wrapS=i.wrapT=mi,i.userData.keep=!0,i}var j_=K_(),Q_={\u5915\u7167:[2642296,16766361,16039560,16765332,2.45],\u6674\u5149:[1200266,16775391,11061204,16772539,2.16],\u66AE\u8272:[2367313,16752241,10056072,16758128,1.89],\u591C\u96FE:[527649,5468822,2505046,12247039,1.1],\u96E8\u5E55:[1648963,11452105,7373716,13496831,1.2],\u98CE\u66B4:[1183524,11495774,5848914,16749177,1.43],\u6668\u8F89:[1537959,16775114,16768942,16772019,2.84]};function Wd(n){let t={time:Xr,wet:ar,evening:{value:0},night:{value:0},landscape:{value:Bs("sky.webp")},grain:{value:j_},topColor:{value:ui(0)},bottom:{value:ui(0)},sun:{value:ui(0)}},e=new fe(new zi(395,48,24),new Je({side:cn,depthWrite:!1,uniforms:t,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform sampler2D grain;uniform vec3 topColor,bottom,sun;uniform float time,wet,evening,night;uniform sampler2D landscape;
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
  }`}));e.renderOrder=-2,n.add(e);let i=new Uo(16777215,2.2);i.castShadow=!0,Object.assign(i.shadow.camera,{left:-24,right:24,bottom:-24,top:24,near:2,far:103}),i.shadow.mapSize.set(1536,1536),i.shadow.normalBias=.038,i.shadow.bias=-25e-5;let r=new Lo(14544639,11436115,1.4);return n.add(i,i.target,r),n.fog=new go(16766617,.009),(s,a,o,c)=>{let[l,u,d,p,h]=Q_[o],g=a===0?1:.024;t.time.value=a;let x=o==="\u98CE\u66B4",m=x||o==="\u96E8\u5E55";ar.value+=((m?1:0)-ar.value)*g,Si.value+=((x?2:m?1:.35)-Si.value)*g;for(let[f,v]of[["night",o==="\u591C\u96FE"],["evening",o==="\u66AE\u8272"]])t[f].value+=((v?1:0)-t[f].value)*g;t.topColor.value.lerp(ui(l),g),t.bottom.value.lerp(ui(u),g),t.sun.value.lerp(ui(p),g),e.position.copy(s.position),n.fog.color.lerp(ui(d),g),n.fog.density+=((h<1.6?.016:.0081)-n.fog.density)*g,i.color.lerp(ui(p),g),i.intensity+=(h-i.intensity)*g,r.intensity=i.intensity*.53+.24+c,i.position.copy(s.position).add(new R(-31,26,-38)),i.target.position.copy(s.position)}}function su(n,t){return n===0&&t<24||n===5||n===8||n===11||n===3&&t>69?0:3.5*qe(.094*t)+1.7*qe(.192*t)}function ae(n,t,e){if(n===0&&e<22&&Ee(t)<13)return .06*qe(e*.43)+.03*on(t*.81);let i=Ee(t),r=qe(t*.23+e*.28)*.255+on(e*.13)*.34+qe(t*.71+e*.8)*.048,s=_e((i-10)/22,0,1)*(5+qe(e*.19)*4+on(t*.73)*1.72+qe(e*.44+t*.22));if(n===8||n===6)return r*.12+s;if(n===11)return s+.22*r+.27*Math.max(e-67,0)-1.29*_e((18-Ee(e-52))/6,0,1);if(n===2&&e>87&&t>6)return r-_e((t-6)*.44,0,1)*18;if(n===7&&e>16&&e<28&&t<-8.6)return r-_e((-t-8.6)*.437,0,1)*12;if(n===9&&i>8)return r+.119*e-_e((i-8)/8,0,1)*(14+4*on(e*.21));if(n===7&&t>7)return r*.34-.98*_e((t-7)/2,0,1)+s;if(n===0&&Ee(e-55)<9){for(let[a,o]of ia["0.3"].points)if(Math.hypot(t-a,e-o)<1.31)return-.058}return n===0&&Ee(e-52)<17?r*.32+s-.62*_e((17-Ee(e-52))/6,0,1):n===5?r+s-_e((i-5)/4,0,1)*2:r+s+(n===3?.23*e:n===9?.119*e:n===2?5*Math.exp(-(((e-27)/12)**2)):0)}function t1(n,t,e,i){let r=[4,5,8].includes(t),s=ui(r?6309442:t===10?5595502:t===0?8814902:6918461),a=new Ge(138,202,i?102:188,i?140:240);a.rotateX(-Math.PI/2),a.translate(0,0,-52);let o=a.attributes.position,c=[],l=[];for(let p=0;p<o.count;p++){let h=o.getX(p),g=-o.getZ(p),x=ae(t,h,g),m=t===0&&g<21||t===6||t===8,f=Ee(h-su(t,g)),v=Ee(h)>15&&x>3;o.setY(p,x);let w=m?1:_e(3.1+qe(g*.53)*.59+e()*.7-f,0,1),y=ui(v?12367786:m?16247005:r?9598572:t===0?16772287:15925229),T=m?_e((7-Ee(h))*.26,.35,1)*_e(.42+Ee(g-18)*.28,.5,1):1;y.multiplyScalar(T*(.95+.17*qe(h*.78+g*.21)+.12*on(g*.69-h*.4)+e()*.16)),c.push(v?-1:r?1:w,m?1:0),l.push(y.r,y.g,y.b),a.attributes.uv.setXY(p,h*.51,g*.51)}a.computeVertexNormals(),a.setAttribute("color",new Kt(l,3)),a.setAttribute("pattern",new Kt(c,2));let u=new Zn({vertexColors:!0,roughness:.9});al(u,!0);let d=new fe(a,u);d.receiveShadow=!0,n.add(d)}function ur(n,t,e,i,r,s,a=!1){let o=a?16771764:8745829,c=a?13932598:2635335;be(n,o,t,e+r*.5-4,i,s,r+8);for(let l=0;l<6;l++){let u=l*Math.PI/3,d=t+Math.sin(u)*s,p=i+Math.cos(u)*s;if(dt(n,a?15254145:6509126,d,e+.5*r,p,.24,r+.5,.24),Dt(n,"cone",a?16764262:4274487,d,e+r+1,p,.26,2.56),a){dt(n,8680033,t+s*qe(u+.25),e+r*.64,i+s*on(u+.25),.52,r*.38,.38);for(let h=0;h<4;h++)dt(n,16772524,t+s*qe(u+.25),e+r*(.5+h*.08),i+s*on(u+.25),.54,.87,.418)}}for(let l of[.18,.72,.93,1])be(n,a?14924911:5261118,t,e+l*r,i,s*1.094,.32);Dt(n,"cone",c,t,e+r+s*1.15,i,s*1.24,s*2.53),be(n,16760916,t,e+r+s*2.55,i,.064,s*.83);for(let l=0;l<8;l++){let u=Math.PI*l/4;dt(n,o,t+on(u)*s,e+r,i+s*qe(u),.55,.97,.56);for(let d of[.83,.53])dt(n,16761182,t+on(u)*s,e+r*d,i+s*qe(u),.38,1.19,.27).rotation.y=-u}}function Vd(n,t,e){for(let i of[-1,1]){kt(dt(n,t,3.05*i,2.05,0,1.2,5.3,1.56),10,2.6,4);for(let r=0;r<6;r++)dt(n,e,3.05*i,.83*r,0,1.31,.09,1.72);dt(n,t,3.05*i,5.26,0,1.36,1.04,1.61),Dt(n,"cone",e,3.05*i,6.5,0,.81,1.68)}for(let i=0;i<=16;i++){let r=Math.PI*i/16;kt(dt(n,i===8?e:t,3*on(r),4.4+3*qe(r),0,.69,1.16,1.52),10,2.6,4).rotation.z=r+Math.PI*.5}}function e1(n,t,e){if(eu(n,t),e){let i=[9905443,1467761,7819394][Math.floor(t()*3)];for(let r=0;r<9;r++)dt(n,r%2?i:16765577,(r-4)*.61,2.94,3.75,.625,.144,2.78).rotation.x=.38;dt(n,8211498,0,.594,4.5,5.25,1.21,1.11);for(let r of[-1,1])be(n,5449745,r*2.59,1.35,5,.065,2.7);for(let r=0;r<24;r++)Dt(n,"rock",r<13?15038760:8296747,r*.2-2.35,1.291+t()*.15,4.6+t()*.2,.154)}}function Hd(n,t){n.customProgramCacheKey=()=>t?"forest":"grass",n.onBeforeCompile=e=>{e.uniforms.seconds=Xr,e.uniforms.strength=Si,e.vertexShader=`uniform float seconds,strength;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float bend=${t?"uv.y*uv.y":"color.r*1.6"};
 transformed.x+=bend*strength*(.14+.13*sin(seconds*2.5+position.z*.68)+.034*sin(position.x*4.+seconds*6.));`)}}function n1(n,t,e,i,r){let s=[],a=[],o=ht(n),c=[4,5,8].includes(t);for(let x=0;x<(r?159:238);x++){let m=e()>.5?1:-1,f=m*(9+e()*38),v=-17+e()*155,w=ae(t,f,v);if(Math.hypot(Ee(f)-11,v-(t===8?41:24+t%4*8))<3||t===0&&v<22||Ee(f)<12&&(t===0&&v>75||t===2&&v>81||t===7&&v<31)||Ee(f)<19&&([6,8].includes(t)||sn[t].steps.some(M=>Math.hypot(M.x-f,M.d-v)<4))||t===11&&Ee(v-52)<20||(x%4===0||c)&&(Dt(o,"rock",x%2?6315092:4407104,f,w-.45,-v,1+e()*2,1+e()*(c?9:4),1.7).rotation.z=e()*.52,c||x%8===0))continue;Ee(f)<23&&i.push([f,v,.63]);let y=4+e()*10,T=x%4===1,E=T?.42:.04,A=T?.998:.416,I=y*(T?.58:.39),b=w-.48;for(let M=0;M<2;M++){let L=x*53.43+M*1.571;for(let[F,V]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]])s.push(f+F*I*on(L),b+y*V,-v+F*I*qe(L)),a.push(F<0?E:A,V)}}for(let x of o.children)kt(x,7,2.2,4.42),x.material.color.setHex(9602941);if(s.length){let x=new Oe;x.setAttribute("position",new Kt(s,3)),x.setAttribute("uv",new Kt(a,2)),x.computeVertexNormals();let m=new Cs({map:Bs("grove.webp"),alphaTest:.42,side:$e});Hd(m,!0);let f=new fe(x,m);f.castShadow=!0,n.add(f)}ue(o);let l=ht(n);for(let x=0;x<(r?426:1120);x++){let m=e()*40-20,f=e()*118-6;if(Ee(m-su(t,f))>4&&x%2)continue;let v=e()**3*.22+.017;Dt(l,"rock",x%2?9796958:7888964,m,ae(t,m,f),-f,v,v*.43,v*.72)}if(ue(l).castShadow=!1,c)return;let u=[],d=[];for(let x=0;x<(r?2900:7200);x++){let m=e()*118-6,f=(e()-.5)*36;if(t===0&&m<21||Ee(f-su(t,m))<2.61+e()*.8||t===6&&Ee(f)<9)continue;let v=ae(t,f,m)-.064,w=e()*.38+.1,y=ui(x%13===0?16502366:x%17===0?16772567:t===0?12166226:7836739);for(let T=0;T<5;T++){let E=f+e()*.35,A=-m+e()*.35;u.push(E,v,A,E+.074,v,A+.04,E+e()*.32-.1,v+w*(.8+e()*.8),A-.06);for(let I of[.32,.49,1.42])d.push(y.r*I,y.g*I,y.b*I)}}let p=new Oe;p.setAttribute("position",new Kt(u,3)),p.setAttribute("color",new Kt(d,3)),p.computeVertexNormals();let h=new Cs({vertexColors:!0,side:$e});Hd(h,!1);let g=new fe(p,h);g.receiveShadow=!0,n.add(g)}function Xd(n,t,e){let i=Gd(872+t*3),r=ht(n),s=[];if(t===4||t===5)for(let h of[-1,1])for(let g=0;g<53;g++){let x=h*(10.2+i()*10),m=g*2.43-12,f=Dt(r,"rock",12756123,x,-2,-m,2+i()*4,7+i()*(t===5?29:16),3+i()*2);f.rotation.z=-h*(.08+i()*.18),kt(f,7,4,1.6),g%4===0&&ai(n,h*(6.84+i()*2),t===5?-1.33:ae(t,h*7,m),-m,3+i()*5)}t1(n,t,i,e),n1(n,t,i,s,e);let a=14067019,o=16773067;if(t===0){Cd(n,r),Rd(r);for(let h=0;h<19;h++){let g=-17-i()*4,x=83+i()*19,m=Dt(r,"rock",14734012,g,4,-x,4+i()*2,10+i()*13,4.6);m.rotation.z=-.34,kt(m,7,4)}for(let h=0;h<7;h++)ai(n,-11.82,1+i()*3,-84-h*2.13,4);for(let h of[-1,1])Ut(r,3875869,[h*3.72,1.67,-15.88],[h*3.237,2.54,-15.42],.082,.13),ai(n,h*3.24,2.51,-15.42,1.49);for(let h of[-1,1])for(let g=0;g<4;g++){let x=h*8.37,m=10-g*7.37,f=ht(r,x,0,-m);f.rotation.y=-h*1.5708,eu(f,i)}}if([1,6].includes(t))for(let h of[-1,1])for(let g=0;g<(t===6?14:6);g++){let x=t===6?g*8:g*9-24,m=h*(t===6?14:17+i()*8),f=ht(r,m,ae(t,m,x),-x);f.rotation.y=-h*1.57,e1(f,i,t===6),s.push([m,x,4.4])}if(t===6)for(let h=0;h<8;h++){let g=h*12;Ut(r,4205089,[-12,6,-g],[12,6,-g],.033);for(let x=0;x<22;x++)Dt(r,"cone",[12199218,a,1402488][x%3],x-10.5,5.4,-g,.39,1.17).rotation.z=Math.PI}let c=[2,3,9,11].includes(t),l=t===0?-34:127;for(let h=0;h<(e?18:32);h++){let g=(i()-.5)*74,x=ae(t,0,l)-4,m=c?Math.max(1,36-Ee(g)):2,f=l+h%5*(t===0?-7:7);c&&Ee(g)<6||ur(r,g,x,-f,m+6+i()*17,1.5+i()*2.86,c)}if(c){let h=ae(t,0,l);ur(r,0,h,-l-23,62,4,!0);let g=ht(r,0,h-4,-l-7);dt(g,o,0,15,0,18,30,22);for(let m of[-1,1]){dt(g,a,4.5*m,35,0,14.51,.45,23).rotation.z=-m*.85,dt(g,o,11*m,10,0,6,20,22);for(let f=-10;f<12;f+=4)Ut(g,o,[17*m,4,f],[6*m,29,f],.91,.66),ur(g,15*m,0,f,15,1.12,!0);ur(g,9*m,0,10,42,2.63,!0),ur(g,5*m,0,10,33,1.09,!0)}dt(g,10384708,0,6,11.1,7.75,12,.31);for(let m=0;m<13;m++)dt(g,o,0,30+m*.73,10.85,17.95-m*1.36,.76,.3);let x=ht(g,0,23,11.12);be(x,3962508,0,0,0,4.5,.18).rotation.x=1.57;for(let m of[4.77,4.31,1.52])Dt(x,"ring",a,0,0,.11,m);for(let m=0;m<12;m++)dt(x,a,0,0,.15,.124,9,.18).rotation.z=m*.2618;for(let m=0;m<12;m++){let f=m*.524;Dt(x,"gem",16771756,3.24*qe(f),3.24*on(f),.212,.352,1.04,.24).rotation.z=-f}for(let m=0;m<12;m++){let f=ht(r,8*m-44,ae(t,0,112)-.6,-112);Vd(f,o,a),dt(f,o,0,9,0,8,2,1.58);for(let v of[-1,1])Ut(f,a,[v*3,6.81,0],[v*3,16,0],.53,.018)}}for(let h of sn[t].steps){let g=ht(r,h.x,ae(t,h.x,h.d),-h.d);if(h.kind==="arch"||h.kind==="lock"){Vd(g,c?o:7825488,c?a:4471091);for(let x of[-1,1]){ur(g,x*7,-2,0,12,2.5,c),dt(g,c?o:6313814,x*15,2,0,18,7,2);for(let m=0;m<9;m++)dt(g,c?o:6643025,x*(8+2*m),6,0,1.05,1.51,2.11);s.push([h.x+x*3,h.d,1.02])}}else if(h.kind==="cross"){dt(g,5585191,0,3.8,0,.45,8.3,.45),dt(g,5585191,0,5.7,0,4.15,.46,.45);for(let x=0;x<14;x++)Dt(g,"rock",6971217,i()*3-1.5,.09,i()*2-1,.62,.52,.61)}else if(h.kind==="bench"){dt(g,7685413,0,.6,0,3,.19,1.06);for(let x of[-1,1])for(let m of[-1,1])be(g,6043944,1.42*x,1.5,.96*m,.104,3.5);Dt(g,"cone",3626315,0,3.59,0,2.95,1.31)}else if(h.kind==="spring"){for(let x=0;x<12;x++)dt(g,11902848,1.13*qe(x*.524),.26,1.13*on(x*.524),.619,.79,.35).rotation.y=x*.524;be(g,4699079,0,.58,0,1.06,.09),be(g,9824506,0,.92,0,.056,.84)}else if(h.kind==="stone")kt(Dt(g,new Eo(1,2),14207154,0,.454,0,.735,1.196,.644),7,.962),kt(dt(g,12036241,0,.09,0,1.52,.427,1.34),0,1.8),dt(g,a,0,.98,.513,.084,.56,.058),dt(g,a,0,1.043,.513,.412,.075,.059);else if(h.kind==="fire"){ai(n,h.x,ae(t,h.x,h.d),-h.d,t===6?4.9:2.79);for(let x=0;x<6;x++){let m=x*1.047;Ut(g,3613984,[.62*qe(m),.024,.62*on(m)],[.175*qe(m),.88,.175*on(m)],.086)}t===1&&(kt(dt(g,16772058,0,1.73,-1,5.7,3.76,.4),0),yd(g),ai(n,h.x,ae(t,h.x,h.d),-h.d-1.37,1.36))}else if(h.kind==="glass"){for(let x of[-1,1])Ut(g,7424043,[x*.48,0,0],[0,1.51,0],.039);Ut(g,a,[0,1.41,.736],[0,1.8,-.721],.085,.224)}else["roll","book"].includes(h.kind)&&(be(g,7693133,0,.36,0,.32,.86),dt(g,8991781,0,.94,0,.51,.084,.4),be(g,16771257,0,1.047,0,.076,.48).rotation.z=1.57)}if(t===8)for(let h of[-1,1])for(let g=0;g<10;g++)ur(r,13*h,-1,-g*10,11+i()*6,5);if(t===7){for(let h of[-10.31,-6.4])kt(dt(r,14337699,h,1.26,-25,.346,4,.462),1);kt(dt(r,15057044,-8.31,3.14,-25,4.94,.41,.526),1);for(let h=0;h<35;h++)Dt(r,"gem",12437451,-9+i()*2,.19+i()*.71,-24+i()*1.7,.173,.41,.155).rotation.z=i()*2}if(t===7)for(let h=0;h<20;h++)dt(r,6833199,-3-h,1,-61,.18,2.5,.23),dt(r,8475697,-3-h,1.2,-61,1.17,.19,.19);let u=t===1?Id(n,-2,ae(t,-2,14),-14):null,d=t===3?vd(n,ae):null;if(t===11){for(let h=0;h<16;h++){let g=2*Math.PI*h/16;on(g)<-.5||ur(r,54*qe(g),-5,-156+31*on(g),36+14*on(3*g),3.1,!0)}for(let h=0;h<14;h++){let g=(h-6.5)*4.4;dt(r,14333042,g,6.18,-109,4.3,.37,12)}}if(t===0)for(let[h,g]of ia["0.3"].points)kt(Dt(r,"rock",14538687,h,-.349,-g,1.27,.376,1.24),7,1.78,2.2);r.traverse(h=>{if(!h.isMesh||h.userData.finish)return;let{x:g,y:x,z:m}=h.scale;if(Math.max(g,x,m)<1.5)return;let f=h.material.color.r>.71,v=f?6:h.material.color.r>h.material.color.b*1.7?1:0;kt(h,v,v===6?6.3:2.84,f?1.78:4.5)}),ue(r);let p;return[0,5,7,11].includes(t)&&(p=new fe(new Ge(80,t===5||t===7?153:t===0?26:29,88,116),new Io({color:t===0?6377530:t===5?13912098:2791083,transparent:!0,opacity:.76,specular:16768936,shininess:33})),p.geometry.rotateX(-Math.PI/2),p.position.set(t===7?47:0,t===5?-1.03:-.196,-52),n.add(p)),{openGate:u,canWalk(h,g){return!(t===1&&Ee(h-4)<3.18&&Ee(g-75)<.6)&&!(t===0&&(g<14&&Ee(h)>4.21||Ee(g-18)<2.44&&Ee(h)>2.48||g>14&&g<22&&Ee(h)>3.22))&&!(t===0&&(h>3.67&&g>2&&g<6.5||h<-3.55&&g>6&&g<10.8))&&!(t===0&&h<-10.7&&Ee(g-91)<15)&&!(t===7&&h<-8.55&&g>16&&g<28)&&!(t===2&&g>87&&h>6.41)&&!(t===9&&Ee(h)>8.2)&&!s.some(([x,m,f])=>Math.hypot(h-x,g-m)<f)&&!sn[t].steps.some(x=>(x.kind==="lock"||x.kind==="arch")&&Ee(x.d-g)<1.26&&Ee(x.x-h)>2.37)},update(h,g){if(d?.(h,g),!p)return;let x=p.geometry.attributes.position;for(let m=0;m<x.count;m++)x.setY(m,qe(x.getX(m)*2+h*2+x.getZ(m))*.052+qe(x.getZ(m)*3.9+h)*.043);x.needsUpdate=!0,p.geometry.computeVertexNormals()}}}var{sin:de,cos:ti}=Math;function i1(){let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"#fff"),e.addColorStop(.128,"#fffe"),e.addColorStop(.3,"#fff7"),e.addColorStop(1,"#fff0"),t.fillStyle=e,t.fillRect(0,0,128,128),new Pr(n)}var qd=i1();function kn(n,t,e,i,r,s){let a=new _o(new ws({map:qd,color:s,blending:Or,transparent:!0,depthWrite:!1}));return a.material.userData.keep=!0,a.position.set(t,e,i),a.scale.set(r,r,r),n.add(a),a}var Sn=(n,t,e,i,r=0)=>n.position.set(e,ae(t,e,i)+r,-i);function Yd(n){let t=new sl({canvas:n,antialias:!0,powerPreference:"high-performance"});t.shadowMap.type=No;let e=t.getContext(),i=e.getExtension("WEBGL_debug_renderer_info"),r=i&&/SwiftShader|llvmpipe|software/i.test(e.getParameter(i.UNMASKED_RENDERER_WEBGL));t.shadowMap.enabled=!r;let s=new Ir,a=new an(68,1,.052,490),o=fd(t,r),c=[-1,1].map(N=>{let ft=new Nr(16746283,0,7);return ft.position.set(3.04*N,2.99,-15),s.add(ft),ft}),l=Wd(s),u=ht(s),d=ht(s),p=ht(s),h=ht(a);s.add(a);let g=new Nr(16760686,6,7);s.add(g);let x=new Nr(16741934,5,7);s.add(x);let m=kn(s,0,0,0,1,16765814),f=ht(s);Dt(f,"gem",16761670,0,0,0,.142,.277,.142),kn(f,0,0,0,1.33,16755266);let v=ht(s);Dt(v,"ring",16766825,0,0,0,.32);for(let N=0;N<8;N++)Dt(v,"gem",16761411,0,0,0,.056,.417,.04).rotation.z=N*.785;kn(v,0,0,0,1.95,16757542);let w=Array.from({length:48},()=>kn(s,0,0,0,.23,16761974)),y=new Oe,T=new Float32Array(600*6);y.setAttribute("position",new nn(T,3));let E=new yo(y,new Es({color:13362428,transparent:!0,opacity:.46,depthWrite:!1}));E.frustumCulled=!1,s.add(E);let A=new fe(new Lr(.73,.762,58,1,.14,2.36),new gi({side:$e,color:16772533,transparent:!0,blending:Or,depthWrite:!1}));a.add(A);let I=kn(s,0,0,0,2,16758073),b=Array.from({length:24},()=>kn(s,0,0,0,.19,16764997)),M=ai(s,0,0,0,1),L=ai(s,0,0,0,1),F=-1,V=Array.from({length:3},()=>kn(s,0,0,0,.48,16733974)),X=[];for(let N=0;N<13;N++){let ft=ht(s);for(let we of[-1,1])dt(ft,1712164,we*.38,0,0,.8,.055,.26);X.push(ft)}let Y,Z,q,W,ct,pt,Pt="",ie="",yt=0,Se=0,re=0,K=0,Q=0,vt=0,Ot=0,Ct=0,jt=0,Ye=0,D=Array.from({length:3},()=>{let N=new fe(new Ge(2.4,1.65),new gi({map:qd,transparent:!0,color:525579,opacity:.93,depthWrite:!1}));return N.rotation.x=-Math.PI/2,s.add(N),N}),Ce=0,Zt=ht(s);for(let N=-6;N<=6;N++)be(Zt,2630186,.37*N,2.39,0,.063,5.64);for(let N=0;N<4;N++)dt(Zt,5720375,0,1.372*N,0,5,.18,.152);dt(Zt,11565865,0,1.44,.155,.54,.73,.123),ue(Zt,.41);let Wt=ht(s);for(let N=0;N<13;N++){let ft=kn(Wt,N*6-36,25+Math.sin(N)*10,-142,9,16773013);ft.scale.set(12,77,1),ft.material.opacity=.36}let St=new fe(new Lr(.86,1,64),new gi({color:16747041,blending:Or,transparent:!0,side:$e,depthWrite:!1}));s.add(St),St.rotation.x=-Math.PI/2;let me=new fe(new Lr(1.02,1.075,48),new gi({color:16767618,side:$e,transparent:!0,depthWrite:!1}));me.rotation.x=-Math.PI/2,s.add(me);let Rt=ht(s),te=ht(s),Be=new fe(new Ge(11.92,2.92,32,6),new Je({transparent:!0,depthWrite:!1,uniforms:{progress:{value:0}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;uniform float progress;
    void main(){float r=abs(st.y-.5)*2.;float rim=smoothstep(.91,.96,r);
    float ahead=smoothstep(.0,.04,progress-r);
    gl_FragColor=vec4(1.,.153,.016,.084+rim*.63+ahead*.35);
    #include <colorspace_fragment>
    }`}));Be.geometry.rotateX(-Math.PI/2),s.add(Be);let Ve=0;for(let N=0;N<7;N++){let ft=ht(te);be(ft,8212006,0,0,0,.019,1.3),Dt(ft,"cone",12171181,0,.71,0,.06,.21),kn(ft,0,-.59,0,.36,16739095),ft.rotation.z=-2.5}let C=Array.from({length:26},(N,ft)=>{let we=kn(Rt,Math.sin(ft*73)*17,Math.cos(ft*3.5)*22+24,-109,1.45,16768134);return we.material.opacity=.94,we}),_=ht(s);ne(_,9724726,0,0,0,.43,.38,.37);for(let N of[-.19,.19])Dt(_,"ring",4531225,N,0,0,.366).rotation.y=1.57;let k=new R,$=new R,nt=new R,J=new R;function Lt(){let N=innerWidth,ft=innerHeight;a.aspect=N/ft,a.fov=N<ft?81:66,a.updateProjectionMatrix(),t.setPixelRatio(Math.min(devicePixelRatio,1.45,Math.sqrt((r?508e3:216e4)/(N*ft)))),t.setSize(N,ft,!1)}Lt(),addEventListener("resize",Lt);let ot=_d(s),Et=xd(s),Nt=kn(ot,0,1,0,6.18,16768104);Nt.material.opacity=.67;let st,mt,Gt=-1,It=[],ut=[],zt,U,tt,at=0,bt=ht(s);function rt(N){qr(bt),tt=null,U=N;let ft=(we,Qt,lt)=>{let $t=ul(we);return Sn($t,N.c,Qt,lt),bt.add($t),$t};if(It=sn[N.c].steps.map(we=>!["sage","friend","rich","keeper","angel","hope","giant"].includes(we.kind)||N.c>6&&we.kind==="hope"?null:ft(we.kind,we.x,we.d)),zt=N.party?ft(N.party,N.x+1.48,N.d-.8):null,ut=[],N.c===6||N.c===0){let we=N.c===6;for(let Qt=0;Qt<(we?10:4);Qt++){let lt=(Qt%2?1:-1)*(we?7:Qt===1||Qt===2?2.93:3.57),$t=we?9+Qt*9:1.45+Qt*3.61,qt=ft(["rich","keeper","friend","hope"][Qt%4],lt,$t);qt.userData.station=$t,ut.push(qt)}}if(N.c===2)for(let we of[4.57,7.53])ut.push(ft("friend",we,66));N.c===8&&ut.push(ft("giant",6,66))}function j(N){if(Pt!==N.c&&(qr(u),Y=Xd(u,N.c,r),Pt=N.c,ie="",Sn(v,N.c,Wi(N.c).x,Wi(N.c).d,1.3),l(a,0,Vs(N),0)),U!==N||Gt!==N.c){if(jt=re=vt=Ot=K=Ct=Q=0,!Y.canWalk(N.x,N.d))t:for(let lt=.42;lt<26;lt+=.42)for(let $t=0;$t<24;$t++){let qt=N.x+lt*ti($t*Math.PI/12),ze=N.d+lt*de($t*Math.PI/12);if(Math.abs(qt)<=23&&ze>=-4&&ze<=106&&Y.canWalk(qt,ze)){N.x=qt,N.d=ze;break t}}rt(N),Gt=N.c,ie="",st=mt=null}let ft=Ue(N),we=[N.c,N.i,N.weapon,N.battle?.disarmed,N.finished].join("-");if(we===ie)return;ie=we;let Qt=[N.weapon,N.freed,N.bag.includes(4)].join("-");if(Qt!==st){st=Qt,qr(p),qr(h);let lt=N.bag.includes(4);Z=ul("hero",lt,!N.freed,N.weapon),p.add(Z);let $t=ht(h),qt=Kh($t,N.weapon);qt.rotation.y=Math.PI,N.weapon===2&&(qt.rotation.x=.23),Ed($t),ct=$t,pt=lt?jh(h):null}if(mt!==ft){if(mt=ft,q&&q.parent===d&&q.userData.flying&&(tt=q,at=0,bt.add(q)),qr(d),!zt&&N.party&&(zt=It[N.i-1]),zt&&!N.party&&(tt=zt,zt=null,at=0),q=In[ft.kind]?ul(ft.kind):ft.kind==="hope"&&zt?zt:It[N.i],In[ft.kind]){d.add(q);for(let lt of[-1,1]){let $t=kn(q.children[0].children[1],lt*(ft.kind==="fiend"?.125:.081),ft.kind==="fiend"?.087:.056,ft.kind==="fiend"?.334:.19,.193,ft.kind==="fiend"?16737543:8574719);$t.material.depthTest=!1}}if(In[ft.kind]&&ft.kind!=="fiend"){let lt=N.c===10?10368132:ft.kind==="wraith"?6445741:2655384;q.traverse(qt=>{qt.isMesh&&(qt.material.emissive.set(lt),qt.material.emissiveIntensity=.33)});let $t=ht(q.children[0]);if(ft.kind==="wraith")for(let qt=0;qt<7;qt++){let ze=qt*.56-1.68,Dn=Dt($t,"gem",12302847,Math.sin(ze)*.647,1.7+ti(ze)*.65,-.24,.078,.32,.066);Dn.rotation.z=-ze}N.c===10&&Dt($t,"ring",16437996,0,1.66,-.32,.54);for(let qt=0;qt<11;qt++){let ze=qt*2.4,Dn=de(ze)*.29;Dt($t,"cone",lt,Dn,.37,-.18+ti(ze)*.19,.19,1.64+de(qt)*.36).rotation.z=Math.PI+Dn}ue($t,.14),kn(q,0,.99,0,2.46,lt)}Zt.visible=ft.kind==="lock",Sn(Zt,N.c,ft.x,ft.d),Wt.visible=N.c===11,N.finished||(Ce=0),W=zt===q?null:zt}}let Tt=1,Xt=0;function De(N,ft){N==="perfect"&&(Xt=1,N="block"),N==="strike"&&(Tt*=-1),N==="heavy"&&(Tt=1),N==="finishBlow"&&(Xt=1),N==="won"&&q&&(q.userData.flying=!0),(N==="heavy"||N==="strike")&&(re=1),N==="hurt"&&(K=1),N==="enemy"&&(vt=1,F=ft,ft===1&&(Ct=1,nt.copy(q.position),nt.y+=1.59,J.copy(p.position),J.y+=1.41)),(N==="hit"||N==="block"||N==="heal"||N==="seal"||N==="armor"||N==="free")&&(Ot=1,N==="hit"?(Q=1,$.copy(q.position),$.y+=1.55):($.copy(a.position),$.addScaledVector(a.getWorldDirection(new R),1.43)),k.copy($)),N==="free"&&(jt=1,_.position.copy(p.position),_.position.y+=1.2),N==="chapter"&&(F=-1,Ye=.68,jt=0,vt=0,Ct=0)}function ve(N,ft,we,Qt){j(N);let lt=N.c,$t=N.battle,qt=Ue(N),ze=$t||qt,Dn=Ke(ze,N),Tn=(B,et)=>Math.max(0,B-ft*et);yt+=ft,Se+=ft*(we?1:0),re=Tn(re,2.29),K=Tn(K,2.8),Q=Tn(Q,3),vt=Tn(vt,1.8),Ot=Tn(Ot,1.59),Ct=Tn(Ct,3.1),jt=Tn(jt,.44),Ye=Tn(Ye,.71),Xt=Tn(Xt,2.66);let Ys=N.finished?"\u6668\u8F89":Vs(N),na=Ys==="\u98CE\u66B4",wl=na&&N.weatherTime%9.7<.19;l(a,yt,Ys,wl?2.1:0),Y.update(yt,N.d);let xr=Y.openGate?.(ft,Qt||N.i>0);Et.visible=lt===10&&N.i===1,Et.visible&&(Sn(Et,lt,N.x,N.d),Et.rotation.y=de(yt)*.055),ot.visible=!!tt&&lt===6,Sn(p,lt,N.x,N.d),p.rotation.y=Math.PI-N.yaw,p.visible=N.third;let ni=N.yaw,Tl=we?1:0,ts=N.guard>0?1:0,_r=N.battle?.disarmed;Z.userData.pose(yt,Tl,re,ts,K),Z.rotation.x=_r?.87:0;let S=p.position.y,O=In[qt.kind],G=Qt&&q,H=G&&!O&&qt.kind!=="giant"&&!(lt===2&&qt.kind==="friend"),z=G?Math.max(0,(O?4.33:qt.kind==="giant"?6:2.1)-Dn):N.third&&!Qt?4.3:0,it=z;for(let B=.4;B<z;B+=.36)if(!Y.canWalk(N.x-de(ni)*B,N.d-ti(ni)*B)){it=B-.34;break}(Qt||it<1.15)&&(p.visible=!1);let gt=N.x-de(ni)*it,At=N.d-ti(ni)*it,wt=S+1.62+de(Se*11)*.036+it*.26;if(a.position.set(gt,Math.max(ae(lt,gt,At)+.55,wt-(_r?.67:0)-N.dash*.36),-At),a.rotation.order="YXZ",a.rotation.set((Qt&&q&&!In[qt.kind]&&qt.kind!=="giant"?-.177:N.pitch)-it*.064-(_r?.16:0)+K*.073,-ni,K*.06+de(Se*5.5)*.006+re*.039),G){let B=O?1.86:qt.kind==="giant"?3:1.22;a.rotation.x=Math.atan2(ae(lt,ze.x,ze.d)+B-a.position.y,Dn+it)}else $t&&!N.third&&!_r&&(a.rotation.x+=_e((3.7-Dn)*.15,0,.31)+(qt.kind==="fiend"?.126:.01));if(Qt&&qt.kind==="arch"&&(lt===1?(a.position.set(-1.32,ae(lt,-2,14)+1.54,-9.56-xr*1.91),a.lookAt(-2,ae(lt,-2,14)+2.14-xr*.94,-15)):a.rotation.x=.71),jt&&lt===2&&!Qt&&!we){let B=ae(lt,0,25);a.position.set(-4.5,B+1.29,-21),a.lookAt(0,B+.73,-24),p.visible=!0}if(ot.visible&&!we&&!Qt&&at<2.47){let B=tt.position;a.position.set(B.x-4.62,ae(lt,0,73)+1.349,-67.8),a.lookAt(B.x,B.y+.852,B.z),p.visible=!1}if(Qt&&qt.kind==="fire"&&lt===1&&(a.position.set(4.96,ae(lt,4,74)+1.56,-77.23),a.lookAt(4.06,ae(lt,4,74)+.87,-75.41)),Qt&&qt.kind==="glass"&&(a.position.set(0,ae(lt,0,72)+4.31,-72),a.lookAt(0,ae(lt,0,127)+24,-131)),H){Et.visible=!1,q===zt&&Sn(q,lt,qt.x,qt.d);let B=q.position,et=ni+.156+.038*de(yt*.6);a.position.set(B.x-de(et)*1.296,B.y+1.615,B.z+ti(et)*1.296),a.lookAt(B.x,B.y+(a.aspect<1?1.415:1.487),B.z)}if(Rt.visible=N.finished,N.finished){C.forEach((Mt,oe)=>Mt.position.set(Math.sin(yt*.37+oe*53)*27,9+(oe*3.8+yt*4)%36,-73+Math.sin(oe*62)*17)),Ce+=ft;let B=Math.min(1,Ce/6),et=B*B*(3-2*B);a.position.set(-23*et+Math.sin(Ce*.16)*3,9+et*33,-81+et*55),a.lookAt(0,26+et*2,-124),s.fog.density=.0056}a.fov=N.finished?53:(Qt&&q?H?a.aspect<1?46:35:a.aspect<1?64:55:a.aspect<1?81:66)+N.dash*16+Ye*14,a.fov-=Xt*5.7,Qt&&qt.kind==="glass"&&(a.fov=28),a.updateProjectionMatrix(),h.visible=!Qt&&!N.third&&!_r&&!N.finished,!we&&(jt&&lt===2||ot.visible&&at<2.47)&&(h.visible=!1);let Ht=Math.min(a.aspect,1),Yt=N.weapon===2,Ft=de(re*Math.PI);if(ct.position.set(.39*Ht+de(Se*6)*.014-Ft*(Tt===1?.42:.21),-.31+ti(Se*11)*.016+Ft*.19,-.613),ct.rotation.set((Yt?-.14:N.weapon?-.87:-.92)-Ft*1.33,-.18,.03-Ft*.96*Tt+.11*de(re*6)),ct.scale.setScalar(Yt?.96:.71),pt&&(pt.position.set((-.49+.35*ts)*Ht,-.445+.27*ts,-.69),pt.rotation.y=.58-.43*ts,pt.scale.setScalar(.796)),A.visible=re>0,A.position.set(0,-.14,-1.28),A.rotation.z=(re*2.5-1.7)*Tt,A.rotation.x=.83,A.material.opacity=Ft*.89,g.position.copy(a.position),g.position.y+=.93,H&&(g.position.copy(a.position),g.position.y+=.46,g.position.x+=.49),g.intensity=H?4.7:3.25,q){let B=lt===1&&N.i===1&&!Qt?_e((N.weatherTime-(N.gateTime??-30))/3.9,0,1):1;q!==zt&&Sn(q,lt,ze.x-(1-B)*5.17,ze.d-(1-B)*14.04),q.rotation.y=B<1?2.79:hi(N,ze)*-1,q.userData.pose(yt,B<1||$t&&!N.turn&&Dn>2.7?1:0,$t&&$t.timer<.63?.61:vt,0,Q,Qt)}let se=$t?.aim,Me=$t?.intent===1?_e(1-$t.timer,0,1):0;if(M.visible=!!q&&qt.kind==="fiend",M.visible){let B=q.userData.muzzle.getWorldPosition(new R);M.position.copy(B);let et=.238+Me*.52+de(yt*13)*.036;M.scale.set(et*1.4,et,1),M.position.y+=.084,x.color.setHex(16726789)}else x.color.setHex(16741934);if(L.visible=!!se&&$t.intent===1&&$t.timer<.54&&!$t.disarmed,L.visible){let B=_e(1-$t.timer/.54,0,1);M.visible?L.position.copy(M.position):L.position.copy(q.position).y+=1.5,L.position.lerp(new R(se.x,ae(lt,se.x,se.d)+1.34,-se.d),B),L.scale.set(.85,1.29,1)}if(St.visible=!!$t&&vt>0&&F===2,St.visible&&(St.scale.setScalar(6*(1-vt)),St.material.opacity=vt*.78,Sn(St,lt,$t.x,$t.d,.19)),tt&&(at+=ft,tt.position.y+=ft*(2+at*3),tt.position.z-=ft*6,lt===6?(ot.position.copy(tt.position),ot.position.y-=.195):tt.rotation.y+=ft*.86,tt.userData.pose(yt,0,.36),at>5&&(qr(tt),bt.remove(tt),tt=null)),W){let B=W.position,et=N.x+1.52*ti(ni)-B.x,Mt=-N.d+1.52*de(ni)-B.z,pe=Math.hypot(et,Mt)<1.24?0:Math.min(1,ft*5),Ze=B.x+et*pe,Ln=B.z+Mt*pe;Y.canWalk(Ze,-Ln)?(B.x=Ze,B.z=Ln):(B.x+=(N.x-B.x)*pe,B.z+=(-N.d-B.z)*pe),B.y=ae(lt,B.x,-B.z),W.rotation.y=pe?Math.atan2(et,Mt):Math.PI-ni,W.userData.pose(yt+.61,pe?1:0)}for(let[B,et]of It.entries()){if(!et||et===zt||et===tt)continue;let Mt=sn[lt].steps[B];if(lt===2&&Mt.kind==="friend"){et.rotation.x=-1.48,et.position.y=ae(lt,Mt.x,Mt.d)+.222;continue}if(lt===1&&B===1&&N.i===0){Sn(et,lt,-2.17,16.63-xr*1.67),et.rotation.y=.14,et.userData.pose(yt,Qt&&xr<1?.69:0,0,xr,0,Qt);continue}if(et===q)continue;if(B<N.i&&Mt.x===0&&Mt.kind!=="giant"){let pe=Math.max(-1.66,et.position.x-ft*1.85);Sn(et,lt,pe,Mt.d),et.rotation.y=pe>-1.66?-1.57:Math.atan2(N.x-pe,Mt.d-N.d),et.userData.pose(yt+B,pe>-1.66?1:0);continue}let oe=0;if(lt===0&&B===1&&N.i>=2){let pe=N.i>2||N.d>39||et.userData.retreat;et.userData.retreat=pe;let Ze=(pe?2:N.x+1.34)-et.position.x,Ln=(pe?-22:-N.d-1.2)-et.position.z;if(Math.hypot(Ze,Ln)>.69){et.rotation.y=Math.atan2(Ze,Ln);let Fe=Math.min(1,ft*(pe?5.83:5.16)/Math.hypot(Ze,Ln));et.position.x+=Fe*Ze,et.position.z+=Fe*Ln,et.position.y=ae(lt,et.position.x,-et.position.z),oe=1}}oe||(et.rotation.y=Ke(N,Mt)<7?-hi(N,Mt):.64*de(yt*.461+B)),et.userData.pose(yt+B,oe)}if(q===zt&&q){let B=new R(qt.x,ae(lt,qt.x,qt.d),-qt.d),et=q.position.distanceTo(B),Mt=Qt||et<.02?1:Math.min(1,ft*6.43/et);Mt<1&&(q.rotation.y=Math.atan2(B.x-q.position.x,B.z-q.position.z),q.userData.pose(yt,1)),q.position.lerp(B,Mt),q.position.y=ae(lt,q.position.x,-q.position.z)}for(let B of ut){let et=B.userData.station;if(lt===8)B.position.x=6+2*de(yt*.7),B.position.z=-64-3.5*de(yt*.7),B.rotation.y=de(yt*.7)*1.38;else if(lt===2)B.rotation.x=-1.46,B.position.y=ae(lt,B.position.x,66)+.24;else{let Mt=et+yt*.53,oe=et+1.19*de(Mt);B.position.z=-oe,B.position.y=ae(lt,B.position.x,oe),B.rotation.y=Math.atan2(-Math.sign(B.position.x)*.38,-ti(Mt))}B.userData.pose(yt+B.position.x,lt===8?.74:lt===2?0:.33)}let He=qt.kind==="giant"?5:q?In[qt.kind]?3.69:2.47:1.83,ge=An(N)||ze;me.visible=ge!==ze&&!Qt,me.visible&&(Sn(me,lt,ge.x,ge.d,.22),lt===11&&(me.position.y=-.073),me.material.opacity=.7+.26*de(yt*3)),Sn(f,lt,ge.x,ge.d,(me.visible?lt===11?1.79:.88:He)+.113*de(yt*3)),f.rotation.y=yt*2,f.scale.setScalar(_e(Dn*.044,.24,1)),f.visible=!Qt&&!$t&&!N.finished&&!(ot.visible&&at<2.47),v.visible=!Qt&&!N.seals.includes(lt),v.rotation.y=yt*1.6,v.rotation.z=yt*.24,Sn(m,lt,ge.x,ge.d,me.visible&&lt===11?1.27:$t?1.83:.3),m.visible=!Qt&&!$t,m.scale.setScalar(qt.kind==="fire"?4+de(yt*13):$t?1.23:1.13),m.material.color.set($t?16724749:16760912),x.position.copy(m.position),x.position.y+=.7,x.intensity=H?0:qt.kind==="fire"?15+de(yt*13)*4:$t?8:3,M.visible&&(x.position.copy(M.position),x.position.z+=.44,x.intensity=1.67+de(yt*14)*.41+Me*8.9),jt&&(_.position.z+=ft*(2+5*(1-jt)),_.position.y=ae(lt,_.position.x,-_.position.z)+.35,_.rotation.x=yt*4,_.scale.setScalar(Math.min(1,jt*3))),_.visible=!!jt;for(let B=0;B<X.length;B++){let et=X[B];et.position.set(24*de(B*2.4+yt*.13)+8,14+de(B*3)*5+lt%4*3,-64+12*ti(yt*.13+B*2.4)),et.rotation.y=yt*.13+B*2.4,et.children.forEach((Mt,oe)=>Mt.rotation.z=(oe?1:-1)*de(4*yt+B)*.51)}let ce=Zs(N);if(Be.visible=!!ce&&ce.until>=0&&!Qt,te.visible=!!ce&&ce.until<.74&&!Qt,ce){if(Ve!==ce.d){Ve=ce.d;let B=Be.geometry.attributes.position;for(let et=0;et<B.count;et++)B.setY(et,ae(1,B.getX(et)-2,ce.d-B.getZ(et))+.043);B.needsUpdate=!0,Be.position.set(-2,0,-ce.d)}Be.material.uniforms.progress.value=_e(1-ce.until/1.61,0,1),te.children.forEach((B,et)=>{let Mt=-7.1+1.7*et,oe=ce.d+de(et*17)*.71,pe=_e(ce.until/.74,0,1);B.position.set(Mt-pe*7,ae(lt,Mt,oe)+.413+pe*9,-oe)})}if(E.visible=ar.value>.045,E.material.opacity=ar.value*.47,E.visible){for(let B=0;B<600;B++){let et=6*B,Mt=N.x+de(B*33.7)*10,oe=a.position.y+8-(yt*16+B*5.23)%14,pe=-N.d+ti(B*13.72)*10;T.set([Mt,oe,pe,Mt+.08*Si.value,oe-.41,pe],et)}y.attributes.position.needsUpdate=!0}w.forEach((B,et)=>{let Mt=de(et*57.1)*22+de(et+yt),oe=(et*16.3+yt*.48-N.d+1200)%30+N.d-10;Sn(B,lt,Mt,oe,1.61+1.38*de(yt*.62+et*235)),B.material.opacity=.74+.26*de(yt*2+et)}),I.visible=Ot>0,I.position.copy(k),I.material.opacity=Ot,I.material.color.set(N.weapon===2?9101311:16758073),N.weapon===2&&re>0?(A.material.color.set(8448767),A.rotation.x=0,A.rotation.z=yt*13):A.material.color.set(16772533),b.forEach((B,et)=>{B.visible=Ot>0,B.position.copy(k),B.position.x+=de(et*62)*(1-Ot)*2.58,B.position.z+=ti(et*83)*(1-Ot)*1.51,B.position.y+=(1-Ot)*(de(et*51)*1.94+Ot*3-1),B.material.opacity=Ot}),V.forEach((B,et)=>{B.visible=!!Ct&&N.turn,B.position.lerpVectors(J,nt,Ct),B.position.x+=(et-1)*.42}),[p,q,W].forEach((B,et)=>{let Mt=D[et];if(Mt.visible=!!B&&B.visible,Mt.visible){let{x:oe,z:pe}=B.position;Sn(Mt,lt,oe,-pe,.043),Mt.scale.setScalar(B.scale.x),Mt.rotation.set(-Math.PI/2+Math.atan(ae(lt,oe,-pe+.5)-ae(lt,oe,-pe-.5)),0,Math.atan(ae(lt,oe+.5,-pe)-ae(lt,oe-.5,-pe)),"ZXY")}}),c.forEach((B,et)=>B.intensity=lt===0?18+2*Math.sin(yt*14+et)+Math.sin(yt*25):0),o(s,a,H,Math.max(Xt,K,Q))}return{resize:Lt,stage:j,draw:ve,trigger:De,canWalk:(N,ft)=>Y.canWalk(N,ft)}}function Zd(n,t,e){function i(a,o){let c=Math.ceil(Ke(a,o)*3);for(let l=1;l<=c;l++)if(!e(a.x+(o.x-a.x)*l/c,a.d+(o.d-a.d)*l/c))return!1;return!0}if(i(n,t))return[t];let r=[{x:n.x,d:n.d}],s=new Set;for(let a=0;a<r.length;a++){let o=r[a];if(Ke(o,t)<2){let c=o,l=[t];for(;c.parent;)i(c.parent,l[0])||l.unshift(c),c=c.parent;return l}for(let[c,l]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let u={x:o.x+c,d:o.d+l,parent:o},d=Math.round(u.x)+","+Math.round(u.d);s.has(d)||Math.abs(u.x)>22||u.d<-3||u.d>Math.max(n.d,t.d)+3||!i(o,u)||(s.add(d),r.push(u))}}return[t]}var r1={cross:"M10 2h4v6h6v4h-6v10h-4V12H4V8h6z",back:"M21 12H3m8-8-8 8 8 8",arrow:"M2 12h19m-7-7 7 7-7 7",close:"M5 5l14 14M5 19 19 5",menu:"M3 5h18M3 12h18M3 19h18",sound:"M3 9h4l6-5v16l-6-5H3zM16 8q4 4 0 8M19 5q7 7 0 14",mute:"M3 9h4l6-5v16l-6-5H3zM16 9l6 6m0-6-6 6",book:"M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15M6 9l3 1M6 13l3 1",bag:"M8 5V3h8v2M4 12V9q0-4 5-4h6q5 0 5 4v10q0 3-3 3H7q-3 0-3-3zM4 9l8 4 8-4M10 13v3h4v-3M8 18v3M16 18v3",save:"M4 4l14-1q4-1 4 5h-4v11H7V8Q7 4 4 4T1 8h6m11 11q0 3-3 3H5q-3 0-3-6h12q0 6 3 6M10 8h5m-5 4h5",sword:"M3 21l6-6m-4-3 7 7m-5-5L17 3l5-1-1 5-11 10",shield:"M3 5q6 0 9-3 3 3 9 3 0 13-9 17Q3 18 3 5zM12 6v12M8 10h8",eye:"M1 12Q12-4 23 12 12 28 1 12ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",compass:"M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M16 6l-2 8-6 4 2-8z",bread:"M2 14Q0 6 12 6t10 8l-1 4H3zM7 7l2 5m3-6 2 5m2-5 2 4",leaf:"M3 21 15 9M6 18Q-1 7 21 3 20 23 6 18Z",dash:"M3 7h6M2 12h6m-5 5h6m2-13 10 8-10 8 4-8z",heavy:"M12 1 14 9 22 12 14 14 12 23 9 14 1 12 9 9zM5 4l1 2m12 12 2 2M20 4l-2 2M5 20l1-2",staff:"M6 22l9-16-1-3 5-1 2 3-5 5m-6 1 4 2",turn:"M3 6h17l-4-4m5 16H4l4 4M3 6v5m18 7v-5"},Ti=n=>'<i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="'+r1[n]+'"/></svg></i>';var Ae,fr,lu,gl,xl,jo,Jd="",$d=0,Hs=!1;function jd(){if(!window.AudioContext)return;if(Ae){Ae.resume().catch(()=>{});return}Ae=new AudioContext,fr=Ae.createGain(),fr.gain.value=.54;let n=Ae.createDynamicsCompressor();fr.connect(n).connect(Ae.destination);let t=(r,s)=>{let a=Ae.createBuffer(2,Ae.sampleRate*r,Ae.sampleRate);for(let o=0;o<2;o++){let c=a.getChannelData(o);for(let l=0;l<c.length;l++)c[l]=(Math.random()*2-1)*(1-l/c.length)**s}return a};lu=t(2,0),gl=Ae.createConvolver(),gl.buffer=t(2.7,3.6);let e=Ae.createGain();e.gain.value=.236,gl.connect(e).connect(fr);let i=Ae.createBufferSource();i.buffer=lu,i.loop=!0,jo=Ae.createBiquadFilter(),jo.type="lowpass",jo.frequency.value=400,xl=Ae.createGain(),xl.gain.value=.05,i.connect(jo).connect(xl).connect(fr),i.start()}function Qd(){return Hs=!Hs,Ae&&fr.gain.setTargetAtTime(Hs?0:.54,Ae.currentTime,.03),Hs}function ye(n,t,e,i="sine",r=0,s=.012,a=n,o=0){let c=Ae.currentTime+r,l=Ae.createGain(),u=i==="air"?Ae.createBufferSource():Ae.createOscillator(),d=u;if(i==="air"){u.buffer=lu;let h=Ae.createBiquadFilter();h.type="bandpass",h.Q.value=.7,d=u.connect(h)}else u.type=i;d.frequency.setValueAtTime(n,c),d.frequency.exponentialRampToValueAtTime(a,c+t),l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(e,c+s),l.gain.exponentialRampToValueAtTime(1e-4,c+t);let p=Ae.createStereoPanner();p.pan.value=o,d.connect(l).connect(p),p.connect(gl),p.connect(fr),u.start(c),u.stop(c+t+.02)}function Jr(n,t,e=0){for(let[i,r]of[[1,1],[2,.49],[2.99,.2],[4.15,.081],[6.82,.034]])ye(n*i,2.37/Math.sqrt(i),t*r,"sine",e,.006)}function hn(n){if(!(!Ae||Hs))switch(n){case"knock":for(let t of[0,.169,.33])ye(194,.38,.53,"triangle",t,.004,99),ye(694,.19,.39,"air",t,.008,116);ye(410,.89,.18,"air",.37,.11,176),ye(127,.72,.049,"sawtooth",.48,.091,79);break;case"arrows":for(let t=0;t<7;t++)ye(3750-t*154,.73,.151,"air",t*.009,.203,487,-.92+t*.27),ye(317,.27,.186,"air",.72+t*.01,.006,53,-.92+t*.27);break;case"perfect":Jr(1280,.14),ye(4117,.78,.36,"air",.008,.005,537),ye(180,.65,.42,"sine",0,.04,42);break;case"finishBlow":ye(78,.89,.58,"sine",0,.02,24),ye(974,.61,.48,"air",0,.037,62);break;case"strike":case"heavy":case"dash":ye(540,.42,.34,"air",0,.11,3400),ye(280,.36,.16,"triangle",.02,.062,46),n==="heavy"&&Jr(659,.08,.14);break;case"hurt":case"hit":case"enemy":case"fall":case"fight":if(ye(131,.41,.47,"sine",0,.009,28),ye(1854,.28,.46,"air",0,.009,140),n==="fight"||n==="enemy")for(let t of[74,76,112])ye(t,1.31,.091,"sawtooth",.02,.13,32);break;case"block":case"armor":case"unlock":Jr(865,.23),Jr(1256,.11,.06),ye(2596,.25,.32,"air");break;case"charge":case"roar":for(let t of[49,51,69,97])ye(t,1.15,.094,"sawtooth",0,.144,27);ye(317,1.27,.64,"air",0,.24,107);break;case"step":Jr(392,.065),ye(530,.41,.14,"air",0,.032,146);break;case"toll":for(let t of[0,1.74,3.72])Jr(98,.162,t);break;case"thunder":ye(138,1.91,.57,"air",0,.07,42),ye(84,2,.25,"sine",.15,.19,27);break;case"end":case"free":case"won":case"seal":case"heal":case"chapter":[293.66,440,587,740,880].forEach((t,e)=>Jr(t,.096,e*.133));break;case"death":ye(174,3,.23,"triangle",0,.03,54);break;default:ye(480,.083,.084,"air"),ye(392,.23,.053,"sine",.02)}}function hu(n,t,e,i=!1){if(!Ae||Hs)return;let r=Ae.currentTime,s=!!n?.battle,a=s||[5,8].includes(n?.c);if(e&&r>$d){let u=n.c===11&&Math.abs(n.d-52)<15||n.c===0&&Math.abs(n.d-52)<13,d=n.c===6||n.c===8||n.c===0&&n.d<20,p=cu(r*11)*.31;if(ye(126+Math.random()*41,.186,.225,"air",0,.021,62,p),u)for(let h=0;h<6;h++)ye(468+Math.random()*1410,.186,.084,"air",.017*h,.026,2960,p),ye(216+Math.random()*280,.074,.029,"sine",.029*h,.023,1700,p);else d?(ye(912,.084,.122,"air",.01,.007,145,p),ye(272,.097,.047,"triangle",0,.006,96,p)):ye(2170,.273,.104,"air",.029,.061,550,p);n.bag.includes(4)&&ye(5489,.22,.038,"air",.076,.022,2233,p),$d=r+(n.dash?.18:.302)}let o=t==="\u98CE\u66B4",c=t==="\u96E8\u5E55"||o;(t!==Jd||r>Kd)&&(Kd=r+.47,Jd=t,xl.gain.setTargetAtTime((!n?.c&&n?.d<18?.031:c?.147:.068)*(1+.23*cu(r*2)),r,.38),jo.frequency.setTargetAtTime(c?2300:390+122*cu(r),r,.51));let l=s?"battle":n?.finished||n?.c===11?"light":a||n?.c===4||n?.c===10?"night":[2,6,7,9].includes(n?.c)?"brook":"road";o1(l,i)}var Kd=0,ou="",pl,au=!1,ml=0,{sin:cu}=Math,$r=new Map;function s1(n){if(!$r.has(n)){let t=fetch("score/"+n+".mp3").then(e=>{if(!e.ok)throw Error(e.statusText);return e.arrayBuffer()}).then(e=>Ae.decodeAudioData(e));$r.set(n,t),$r.size>3&&$r.delete($r.keys().next().value)}return $r.get(n)}function o1(n,t){if(au!==t&&(au=t,pl?.volume.gain.setTargetAtTime(t?.31:.69,Ae.currentTime,.3)),ou===n)return;ou=n;let e=++ml;s1(n).then(i=>{if(e!==ml)return;let r=Ae.currentTime,s=n==="battle"?.64:2.3;if(pl){let{volume:c,source:l}=pl;c.gain.cancelScheduledValues(r),c.gain.setTargetAtTime(0,r,s*.24),l.stop(r+s*1.6)}let a=Ae.createBufferSource(),o=Ae.createGain();o.gain.value=0,o.gain.setTargetAtTime(au?.31:.69,r,s*.29),a.buffer=i,a.loop=!0,a.connect(o).connect(fr),a.onended=()=>{o.disconnect(),a.disconnect()},a.start(),pl={source:a,volume:o}}).catch(()=>{$r.delete(n),e===ml&&setTimeout(()=>{e===ml&&(ou="")},8e3)})}var Bt=n=>document.getElementById(n),pr=(n,t)=>{Bt(n).dataset.text!==String(t)&&(Bt(n).textContent=t,Bt(n).dataset.text=t)},Kr=(n,t)=>{Bt(n).dataset.html!==t&&(Bt(n).innerHTML=t,Bt(n).dataset.html=t)},Pe=(n,t,e="outline",i="")=>'<button class="'+e+'" data-a="'+n+'">'+(i?Ti(i):"")+t+"</button>",fi=(n,t,e,i="",r="")=>'<button data-a="'+n+'" title="'+e+'" aria-label="'+e+'">'+Ti(t)+(r!==""?"<strong>"+r+"</strong>":"")+(i?"<kbd>"+i+"</kbd>":"")+"<span hidden>"+e+"</span></button>",op="I II III IV V VI VII VIII IX X XI XII".split(" "),Ml=n=>op[n.c]+" \xB7 "+sn[n.c].name,P,Qr,Xe="",Qo=0,ta=0,jr=0,Xs=0,uu=!1,Pn=!1,yl="",ap,tp="",cp="dreamgame.narrow-way.v1.",lp=[[1,2],[2,0,1],[3,1,0,2]],Gs=[],Ws=[],bl=new Set,Ei={f:0,r:0},dr=n=>{try{return Fd(localStorage.getItem(cp+n))}catch{return null}};function Xi(n){if(!P.dead){n===0&&(ap=structuredClone(P));try{return localStorage.setItem(cp+n,JSON.stringify(P)),n&&wn("\u5B58\u6863\u5DF2\u4FDD\u5B58"),!0}catch{return wn("\u65E0\u6CD5\u5199\u5165\u672C\u5730\u5B58\u6863"),!1}}}function wn(n){Qo=2.4,pr("notice",n)}function ea(){let n=fi("music",uu?"mute":"sound",uu?"\u5F00\u542F\u58F0\u97F3":"\u9759\u97F3");Kr("nav",(P?fi("view","eye","\u5207\u6362\u89C6\u89D2")+fi("bag","bag","\u884C\u56CA")+fi("mode","turn",P.turn?"\u56DE\u5408\u5236":"\u5B9E\u65F6\u5236"):"")+n+fi("pause","menu","\u83DC\u5355"))}function hp(){P=null,Pn=!1,Xe="",Bt("screen").hidden=Bt("hud").hidden=!0,Bt("home").hidden=!1,Bt("chapter").className="",Bt("blood").style.opacity=0;let n=dr(0);Kr("playMenu",Pe(n&&!n.finished?"continue":"new",n&&!n.finished?"\u7EE7\u7EED\u65C5\u7A0B":"\u5F00\u59CB\u65C5\u7A0B","primary","sword")),ea()}function fu(){document.pointerLockElement&&document.exitPointerLock(),bl.clear(),Ei.f=Ei.r=0,Bt("stick").firstChild.style.transform="",Pn=!1,xn=null}function ei(){Xe="",Bt("hud").hidden=!P,Bt("screen").hidden=!0,fu(),yl=""}function _n(n,t,e,i=!1){Bt("chapter").className="",fu(),Xe=n,Bt("screen").className=n,Bt("screen").hidden=!1,Bt("panel").innerHTML=(i?"":Pe("close","","close","close"))+"<h2>"+t+"</h2>"+e,Bt("panel").scrollTop=0}function a1(n){let t=dr(n);if(!t){wn("\u6CA1\u6709\u5B58\u6863");return}P&&!P.finished?_n("confirm","\u8BFB\u53D6\u5B58\u6863","<p>\u5F53\u524D\u672A\u4FDD\u5B58\u7684\u8FDB\u5EA6\u5C06\u4E22\u5931\u3002</p>"+Pe("load"+n,"\u8BFB\u53D6\u5B58\u6863","primary wide")):_l(t)}function _l(n){try{Qr??=Yd(Bt("land")),Qr.stage(n)}catch(t){console.error(t),_n("error","\u65E0\u6CD5\u5F00\u542F\u4E09\u7EF4\u573A\u666F","<p>\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\uFF0C\u5E76\u542F\u7528\u786C\u4EF6\u52A0\u901F\u3002</p>");return}P=n,ei(),Bt("home").hidden=!0,Bt("hud").hidden=!1,jr=ta=Xs=Qo=0,ea(),Xi(0),up(),!P.elapsed&&P.c===0&&(hn("toll"),Qo=6.7,pr("notice","\u6211\u80CC\u7740\u91CD\u62C5\uFF0C\u624B\u91CC\u62FF\u7740\u4E00\u672C\u4E66\u3002\u6211\u5F53\u600E\u6837\u884C\u624D\u53EF\u4EE5\u5F97\u6551\uFF1F")),P.finished&&fp()}function up(){pr("chapter",Ml(P)),Bt("chapter").className="",Bt("chapter").offsetWidth,Bt("chapter").className="show"}function fp(){Xi(0),_n("finish","\u5929\u57CE\u4E4B\u95E8",'<p>\u95E8\u5185\u7684\u8857\u9053\u94FA\u7740\u9EC4\u91D1\uFF0C\u4F17\u4EBA\u624B\u6301\u7434\u548C\u51A0\u5195\u3002\u6211\u770B\u89C1\u90A3\u9053\u5149\uFF0C\u6068\u4E0D\u5F97\u81EA\u5DF1\u4E5F\u5728\u90A3\u91CC\u3002</p><p>\u57FA\u7763\u5F92\u4E0E\u76FC\u671B\u5DF2\u62B5\u5929\u57CE\u3002\u68A6\u9192\u65F6\uFF0C\u7A84\u8DEF\u4ECD\u5728\u773C\u524D\u3002</p><div class="tags"><span>\u7AE0\u8282 12 / 12</span><span>\u6218\u80DC\u4EC7\u654C '+P.wins+"</span><span>\u661F\u5370 "+P.seals.length+" / 12</span><span>"+Math.floor(P.elapsed/60)+" min</span></div>"+Pe("home","\u8FD4\u56DE\u6807\u9898","primary wide"),!0)}function Sl(){_n("menu",P?"\u65C5\u9014\u6682\u505C":"\u5929\u8DEF\u5386\u7A0B",(P?"<small>"+Ml(P)+" \xB7 "+Ue(P).name+"</small>":"")+'<div class="grid">'+(P?Pe("close","\u7EE7\u7EED\u65C5\u7A0B","primary","arrow")+Pe("bag","\u884C\u56CA","outline","bag")+Pe("journal","\u65C5\u9014\u624B\u8BB0","outline","book"):"")+Pe("new","\u65B0\u7684\u65C5\u7A0B","outline","compass")+Pe("slots","\u672C\u5730\u5B58\u6863","outline","save")+Pe("help","\u64CD\u4F5C\u6307\u5357","outline","book")+(P?Pe("mode",P.turn?"\u56DE\u5408\u5236":"\u5B9E\u65F6\u5236","outline","turn")+Pe("home","\u8FD4\u56DE\u6807\u9898"):"")+"</div>")}function ep(){let n="";for(let t=0;t<4;t++){let e=dr(t);n+='<div class="slot">'+Ti("save")+"<div><b>"+(t?"\u624B\u52A8\u5B58\u6863 "+t:"\u81EA\u52A8\u5B58\u6863")+"</b><small>"+(e?Ml(e)+" \xB7 "+(e.finished?"\u62B5\u8FBE\u5929\u57CE":Ue(e).name):"\u7A7A\u4F4D")+"</small></div>"+(P&&t?Pe("write"+t,"\u4FDD\u5B58"):"")+(e?Pe("select"+t,"\u8BFB\u53D6"):"")+"</div>"}_n("slots","\u672C\u5730\u5B58\u6863",n+"<small>\u8FDB\u5EA6\u4EC5\u4FDD\u5B58\u5728\u672C\u673A\u6D4F\u89C8\u5668\u3002\u5B8C\u6210\u76EE\u6807\u540E\u81EA\u52A8\u8BB0\u5F55\u3002</small>")}function np(){_n("virtues","\u65C5\u9014\u6210\u957F","<small>\u53EF\u7528\u70B9\u6570 "+Zr(P)+"</small>"+["\u575A\u5FCD","\u8B66\u9192","\u52C7\u6BC5"].map((n,t)=>'<div class="row">'+Ti(["cross","shield","sword"][t])+"<div><b>"+n+"\u3000"+P.gifts[t]+"</b><small>"+["\u751F\u547D\u4E0A\u9650 +8","\u5EF6\u957F\u683C\u6321\uFF0C\u6062\u590D\u4F53\u529B","\u653B\u51FB +2"][t]+"</small></div>"+(Zr(P)>0?Pe("boost"+t,"\u63D0\u5347"):"")+"</div>").join("")+Pe("bag","\u884C\u56CA","outline wide","back"))}function c1(){let n=[0,...P.bag.includes(4)?[1]:[],...P.c>=5?[2]:[]];_n("bag","\u884C\u56CA",'<div class="tags">'+P.bag.map(t=>"<span>"+Pd[t]+"</span>").join("")+"</div><h3>\u6B66\u5668</h3>"+n.map(t=>'<div class="row">'+Ti(["staff","sword","book"][t])+"<div><b>"+dl[t]+"</b><small>"+["\u957F\u8DDD\u6253\u51FB\uFF0C\u5EF6\u7F13\u654C\u4EBA","\u8FD1\u6218\u9AD8\u4F24\uFF0C\u683C\u6321\u540E\u53CD\u51FB","\u8FDC\u8DDD\u5723\u5149\uFF0C\u9A71\u6563\u5E7D\u5F71"][t]+"</small></div>"+Pe("weapon"+t,P.weapon===t?"\u5DF2\u88C5\u5907":"\u88C5\u5907",P.weapon===t?"outline sel":"outline")+"</div>").join("")+"<h3>\u8865\u7ED9</h3>"+["bread","leaves"].map((t,e)=>'<div class="row">'+Ti(e?"leaf":"bread")+"<div>"+["\u9762\u5305","\u751F\u547D\u6811\u53F6"][e]+" \xD7 "+P[t]+"<small>\u751F\u547D +"+[38,75][e]+"</small></div>"+(P[t]&&P.hp<hr(P)?Pe(t,"\u4F7F\u7528"):"")+"</div>").join("")+"<small>\u661F\u5370 "+P.seals.length+" / 12 \xB7 \u6BCF\u4E24\u679A\u63D0\u5347\u751F\u547D\u4E0E\u653B\u51FB\u3002</small>"+Pe("virtues","\u65C5\u9014\u6210\u957F \xB7 "+Zr(P),"outline wide","heavy"))}function l1(){let n=sn.map((t,e)=>'<div class="row"><div><b>'+op[e]+" \xB7 "+t.name+"</b><small>"+t.steps.map((i,r)=>e<P.c||e===P.c&&r<P.i?"\u2713 "+i.name:e===P.c&&r===P.i?"\u25C6 "+i.name:i.name).join(" \xB7 ")+"</small></div>"+(P.seals.includes(e)?Ti("heavy"):"")+"</div>").join("");_n("journal","\u65C5\u9014\u624B\u8BB0","<p>"+Ue(P).name+" \xB7 "+(P.battle?"\u6218\u6597\u4E2D":"\u6CBF\u91D1\u8272\u8DEF\u6807\u524D\u884C")+"</p>"+(!P.battle&&!P.seals.includes(P.c)?Pe("find","\u5BFB\u627E\u672C\u7AE0\u661F\u5370","primary wide","heavy"):"")+n)}function h1(){_n("help","\u64CD\u4F5C\u6307\u5357","<p>\u4F60\u662F\u57FA\u7763\u5F92\u3002\u4ECE\u6BC1\u706D\u57CE\u8D70\u5230\u5929\u57CE\uFF0C\u5FAA\u91D1\u8272\u8DEF\u6807\u63A5\u8FD1\u76EE\u6807\uFF0C\u6309 E \u4E92\u52A8\u3002\u6CBF\u9014\u7D2B\u91D1\u661F\u5370\u4F1A\u5F3A\u5316\u4F60\u3002</p><p>WASD \u79FB\u52A8\uFF0C\u62D6\u52A8\u89C6\u91CE\u6216\u7528\u65B9\u5411\u952E\u8F6C\u8EAB\u3002Shift \u5954\u8DD1\uFF0CF \u81EA\u52A8\u5F15\u8DEF\uFF0CV \u5207\u6362\u89C6\u89D2\u3002\u89E6\u5C4F\u4F7F\u7528\u5DE6\u6447\u6746\uFF0C\u53F3\u4FA7\u5212\u52A8\u89C6\u91CE\u3002</p><p>\u9F20\u6807\u8F7B\u70B9\u6216 J \u666E\u653B\uFF0CK \u91CD\u51FB\uFF0CQ \u4E3E\u76FE\uFF0C\u7A7A\u683C\u95EA\u907F\uFF0CH \u6CBB\u7597\u3002\u6321\u4E0B\u653B\u51FB\u540E\u8D81\u9699\u53CD\u51FB\uFF0C\u9707\u5730\u5FC5\u987B\u95EA\u907F\u3002</p><p>T \u5207\u6362\u6218\u6597\u6A21\u5F0F\u3002\u56DE\u5408\u5236\u4E0B\u654C\u4EBA\u7B49\u4F60\u51FA\u62DB\uFF0C\u683C\u6321\u53EF\u6062\u590D\u4F53\u529B\u3002I \u884C\u56CA\uFF0CM \u624B\u8BB0\uFF0CEsc \u83DC\u5355\u3002</p><p>\u6309 L \u5207\u6362\u9F20\u6807\u89C6\u89D2\uFF0CEsc \u91CA\u653E\u3002\u6301\u5251\u65F6\u4E24\u6B21\u666E\u653B\u63A5\u91CD\u51FB\u53EF\u7834\u9632\u3002</p>"+Pe("close","\u660E\u767D\u4E86","primary wide"))}function u1(){P.turn=!P.turn,P.battle&&(delete P.battle.aim,Qn(P,P.battle),P.battle.timer=Math.max(P.battle.timer,1.4),P.dash=P.guard=0),wn(P.turn?"\u56DE\u5408\u5236":"\u5B9E\u65F6\u5236"),ea(),yl="",Xe==="menu"&&Sl()}function ip(n=!1){n||(Ws=[]);let t=["heavy","cross","leaf","book"],e=lp[P.i-2];if(Ws.length===e.length){ei(),iu(P,qs);return}_n("lock",Ue(P).name,'<p>\u4F9D\u6B21\u70B9\u4EAE\u9501\u4E0A\u7684\u5370\u8BB0</p><div class="sequence">'+e.map((i,r)=>'<b class="'+(r<Ws.length?"gold":"")+'">'+Ti(t[i])+"</b>").join("")+'</div><div class="keypad">'+t.map((i,r)=>Pe("glyph"+r,"","outline",i)).join("")+"</div>")}function dp(){if(!(Pn||P.battle))return sn[P.c].steps.slice(0,P.i).map(n=>n.x===0?{...n,x:-1.66}:n).find(n=>["friend","sage","rich","keeper","angel"].includes(n.kind)&&!(P.c===0&&n.name==="\u6613\u8FC1")&&Ke(P,n)<3.21&&Math.abs(Ko(hi(P,n)-P.yaw))<.71)}function vl(){let n=An(P);Qn(P,n||Ue(P)),n&&(P.pitch=-.21)}function f1(){if(P.battle){ru(P,"recover",qs);return}if(Od(P,qs)){Xi(0);return}let n=Ue(P);if(An(P)||Ke(P,n)>3.21){let t=dp();if(t){Qn(P,t),_n("recall",t.name,"<p>"+t.text+"</p><footer>"+Pe("recall","\u7EE7\u7EED","primary")+"</footer>"),Bt("screen").className="talk";return}if(vl(),An(P))return wn(Gn(P).hint);wn("\u6CBF\u91D1\u8272\u8DEF\u6807\u524D\u884C");return}Qn(P),P.c===1&&P.i===0&&hn("knock"),P.pitch=n.kind==="giant"?.32:n.kind==="cross"?.39:0,_n("talk",n.name,"<p>"+n.text+"</p><footer>"+(n.wrong&&!P.detour?Pe("wrong",n.wrong):"")+Pe("accept",{duel:"\u8FCE\u6218",end:"\u5448\u4E0A\u4E66\u5377",truth:"\u53EA\u4E70\u771F\u7406",awake:"\u5F7C\u6B64\u4EA4\u8C08",refuse:"\u8FDC\u79BB\u77FF\u5751",gate:"\u56DE\u5230\u7A84\u8DEF",oil:"\u5BDF\u770B\u5899\u540E",heal:"\u7EE7\u7EED\u524D\u884C",key:"\u53D6\u51FA\u94A5\u5319",unlock:"\u4F7F\u7528\u5E94\u8BB8\u4E4B\u94A5"}[n.effect]||"\u7EE7\u7EED","primary")+"</footer>",n.effect==="duel")}function qs(n,t){switch(Qr.trigger(n,t),["strike","dash","heavy","armor","enemy","hurt","hit","won","death","seal","end","chapter","heal","fight","free","block","unlock","fall"].includes(n)&&hn(n),n){case"arrows":hn(n);break;case"perfect":case"finishBlow":hn(n),jr=.16,wn(n==="perfect"?"\u7CBE\u51C6\u683C\u6321\uFF0C\u7ACB\u5373\u53CD\u51FB":"\u8FDE\u51FB\u7834\u9632");break;case"rumble":hn("thunder"),Xs=.47;break;case"charge":hn("charge");break;case"step":hn("step");break;case"martyr":hn("free");break;case"checkpoint":Xi(0);break;case"chapter":Qr.stage(P),up();break;case"end":fp();break;case"death":_n("dead","\u8DCC\u5012\u4E4B\u540E","<p>\u6211\u867D\u8DCC\u5012\uFF0C\u5374\u8981\u8D77\u6765\u3002</p>"+Pe("retry","\u4ECE\u68C0\u67E5\u70B9\u518D\u8D77","primary wide")+Pe("home","\u8FD4\u56DE\u6807\u9898","outline wide"),!0);break;case"fight":P.c===4&&hn("roar"),Xi(0),wn(P.c===5?"\u4F7F\u7528\u4E07\u822C\u7977\u544A":"\u683C\u6321\u540E\u53CD\u51FB\uFF0C\u9707\u5730\u65F6\u95EA\u907F");break;case"danger":wn(t);break;case"hurt":Xs=.46;break;case"hit":jr=Math.max(jr,.052),ta=.61,pr("speech","\u2212 "+t);break;default:{let e={rescue:"\u76FC\u671B\u6276\u4F4F\u4E86\u4F60",miss:"\u9760\u8FD1\u5E76\u9762\u5BF9\u654C\u4EBA",prayer:"\u4F7F\u7528\u4E07\u822C\u7977\u544A",block:"\u683C\u6321\u6210\u529F\uFF0C\u8D81\u9699\u53CD\u51FB",evade:"\u95EA\u907F\u6210\u529F",won:"\u4EC7\u654C\u9000\u53BB",seal:"\u83B7\u5F97\u661F\u5370\u4E0E\u9762\u5305",heal:"\u6062\u590D\u751F\u547D",tired:"\u4F53\u529B\u4E0D\u8DB3",fall:"\u6211\u867D\u8DCC\u5012\uFF0C\u5374\u8981\u8D77\u6765\u3002",free:"\u91CD\u62C5\u5378\u4E0B"};e[n]&&wn(n==="seal"&&Zr(P)>0?"\u6253\u5F00\u884C\u56CA\u5206\u914D\u6210\u957F\u70B9":e[n])}}}function mr(n){if(n){if(jd(),n==="music"){uu=Qd(),ea();return}if(["strike","heavy","dash","guard"].includes(n)||hn("ui"),n==="close")return ei();if(n==="pause")return Sl();if(n==="help")return h1();if(n==="slots")return ep();if(n==="new"){dr(0)&&!dr(0).finished?_n("confirm","\u65B0\u7684\u65C5\u7A0B","<p>\u65B0\u7684\u65C5\u7A0B\u4F1A\u66FF\u6362\u81EA\u52A8\u5B58\u6863\uFF0C\u624B\u52A8\u5B58\u6863\u5C06\u4FDD\u7559\u3002</p>"+Pe("begin","\u5F00\u59CB\u65C5\u7A0B","primary wide")):mr("begin");return}if(n==="begin"||n==="continue"){let t=n==="begin"?Nd():dr(0);if(!t)return ep();_l(t);return}if(n.startsWith("select"))return a1(+n.at(-1));if(n.startsWith("load"))return _l(dr(+n.at(-1)));if(P){if(n==="retry")return _l(structuredClone(ap));if(n==="home")return P.dead||Xi(0),hp();if(n.startsWith("write")){let t=+n.at(-1);dr(t)?_n("confirm","\u8986\u76D6\u5B58\u6863",Pe("save"+t,"\u786E\u8BA4\u8986\u76D6","primary wide")):mr("save"+t);return}if(n.startsWith("save")){Xi(+n.at(-1))?ei():_n("error","\u65E0\u6CD5\u5199\u5165\u672C\u5730\u5B58\u6863","<p>\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u5B58\u50A8\u6743\u9650\u3002</p>");return}if(n==="virtues")return np();if(n.startsWith("boost"))return Ld(P,+n.at(-1))&&(hn("seal"),Xi(0)),np();if(n==="bag")return c1();if(n==="journal")return l1();if(n==="mode")return u1();if(n==="view"){P.third=!P.third;return}if(n==="recall"){ei(),vl();return}if(n==="use")return f1();if(n.startsWith("glyph")){let t=lp[P.i-2];return+n.at(-1)===t[Ws.length]?(Ws.push(+n.at(-1)),hn("unlock")):(Ws=[],hn("hurt")),ip(!0)}if(n==="accept"&&Ue(P).kind==="lock")return ip();if(n==="accept"||n==="wrong"){ei(),iu(P,qs,n==="wrong"),An(P)&&(vl(),wn("\u624B\u52A8\u8D70\u5165\u5149\u5708\uFF0C\u5F15\u8DEF\u53EF\u8C03\u6574\u671D\u5411")),n==="wrong"&&!P.dead&&wn(P.detour?Gn(P).hint:"\u504F\u79BB\u6B63\u8DEF\uFF0C\u91CD\u8BD5");return}if(n==="guide"||n==="find"){if(P.battle){Qn(P,P.battle);return}if(n==="guide"&&An(P)){ei(),vl(),wn(Gn(P).hint);return}let t=Pn;if(ei(),Pn=t===n?!1:n,Pn){let e=n==="guide"?Ue(P):Wi(P.c);Gs=Zd(P,e,Qr.canWalk),Qn(P,Gs[0])}return}if(n.startsWith("weapon")){P.weapon=+n.at(-1),ei();return}if(n==="switch"){P.weapon=(P.weapon+1)%(P.c>=5?3:P.bag.includes(4)?2:1),wn(dl[P.weapon]);return}if(n==="heal"&&(n=P.bread?"bread":"leaves"),n==="bread"||n==="leaves"){if(!P[n]||P.hp>=hr(P)){wn(P[n]?"\u751F\u547D\u5DF2\u6EE1":"\u8865\u7ED9\u7528\u5C3D");return}ei()}P.battle&&n!=="dash"&&n!=="guard"&&Qn(P,P.battle),ru(P,n,qs)}}}document.addEventListener("click",n=>{let t=n.target.closest("button");t?mr(t.dataset.a):n.target===Bt("screen")&&Bt("panel").querySelector(".close")&&ei()});var rp={KeyE:"use",KeyI:"bag",KeyM:"journal",KeyV:"view",KeyT:"mode",KeyH:"heal",KeyJ:"strike",KeyK:"heavy",KeyQ:"guard",Space:"dash",KeyF:"guide",KeyR:"switch"};addEventListener("keydown",n=>{if(n.ctrlKey||n.altKey||n.metaKey||n.composedPath()[0]?.tagName==="SELECT")return;let t=n.code;if((t==="Space"||t.startsWith("Arrow"))&&n.preventDefault(),!n.repeat){if(t==="Escape"){Xe?Bt("panel").querySelector(".close")&&ei():Sl();return}if(Xe){if(Xe==="recall"&&["KeyE","Enter","Space"].includes(t))return mr("recall");Xe==="talk"&&["KeyE","Enter","Space"].includes(t)&&(n.preventDefault(),mr("accept"));return}if(P){if(t==="KeyL"&&Bt("land").requestPointerLock){document.pointerLockElement?document.exitPointerLock():Bt("land").requestPointerLock()?.catch(()=>{});return}if(rp[t]){n.preventDefault(),mr(rp[t]);return}(t.startsWith("Arrow")||["KeyW","KeyS","KeyA","KeyD"].includes(t))&&(Pn=!1),bl.add(t)}}});addEventListener("keyup",n=>bl.delete(n.code));addEventListener("blur",()=>{fu(),P&&!Xe&&Sl()});addEventListener("pagehide",()=>{P&&!P.dead&&Xi(0)});var xn=null;Bt("land").oncontextmenu=n=>n.preventDefault();Bt("land").onpointerdown=n=>{if(!(!P||Xe)){if(document.pointerLockElement){mr(n.button===2?"guard":"strike");return}Bt("land").setPointerCapture(n.pointerId),xn={x:n.clientX,y:n.clientY,dist:0,id:n.pointerId}}};Bt("land").onpointermove=n=>{if(document.pointerLockElement&&!Xe&&P&&!(P.turn&&P.battle)){P.yaw+=n.movementX*.0027,P.pitch=_e(P.pitch-n.movementY*.0027,-1.08,1.1),Pn=!1;return}if(!xn||xn.id!==n.pointerId||Xe)return;let t=n.clientX-xn.x,e=n.clientY-xn.y;xn.dist+=Math.hypot(t,e),xn.x=n.clientX,xn.y=n.clientY,(!P.turn||!P.battle)&&(P.yaw+=t*.005,P.pitch=_e(P.pitch-e*.004,-1.08,1.1)),xn.dist>5&&(Pn=!1)};Bt("land").onpointerup=n=>{!xn||xn.id!==n.pointerId||(xn.dist<7&&!Xe&&mr(n.button===2?"guard":!P.battle&&Ke(P,Ue(P))<3.21?"use":"strike"),xn=null)};Bt("land").onpointercancel=()=>xn=null;var gr=Bt("stick");function pp(n){let t=gr.getBoundingClientRect(),e=n.clientX-t.x-t.width/2,i=n.clientY-t.y-t.height/2,r=Math.max(t.width*.34,Math.hypot(e,i));Ei.f=-i/r,Ei.r=e/r,gr.firstChild.style.transform="translate("+Ei.r*31+"px,"+-Ei.f*31+"px)"}gr.onpointerdown=n=>{Pn=!1,gr.setPointerCapture(n.pointerId),pp(n)};gr.onpointermove=n=>{gr.hasPointerCapture(n.pointerId)&&pp(n)};gr.onlostpointercapture=()=>{Ei.f=Ei.r=0,gr.firstChild.style.transform=""};function d1(n){let t=i=>+bl.has(i);P.yaw+=n*2.4*(t("ArrowRight")-t("ArrowLeft")),P.pitch=_e(P.pitch+n*1.36*(t("ArrowUp")-t("ArrowDown")),-1.07,1.07);let e={f:Ei.f+t("KeyW")-t("KeyS"),r:Ei.r+t("KeyD")-t("KeyA"),run:t("ShiftLeft")||t("ShiftRight")};if(Pn&&!P.battle){let i=Pn==="find"?Wi(P.c):Ue(P);if(Ke(P,i)<2.47)Pn=!1,Qn(P,i);else{Gs.length>1&&Ke(P,Gs[0])<.6&&Gs.shift();let r=Gs[0]||i;P.yaw=hi(P,r),P.pitch*=.83,e.f=1}}return P.battle&&P.turn?Qn(P,P.battle):P.battle&&!xn&&!document.pointerLockElement&&!t("ArrowRight")&&!t("ArrowLeft")&&(P.yaw+=Ko(hi(P,P.battle)-P.yaw)*(1-Math.exp(-n*9))),e}function p1(){let n=P.battle,t=Ue(P),e=!An(P)&&Ke(P,t)<3.21,i=!P.seals.includes(P.c)&&Ke(P,Wi(P.c))<3,r=[P.c,P.i,P.footing,P.detour,P.weapon,P.bread,P.leaves,!!n,P.turn,P.third,n?.disarmed].join(":");if(yl!==r&&(ea(),yl=r,Bt("hud").className=n&&P.turn?"turn":"",Bt("quest").hidden=!!n,Bt("guide").hidden=!!n,Bt("compass").hidden=Bt("distance").hidden=!!n,Bt("weather").hidden=!!n,Kr("quest","<b>"+Ml(P)+"</b><div>\u25C6 "+t.name+"\u3000"+(P.i+1)+" / "+sn[P.c].steps.length+"</div>"+(An(P)?"<small>"+Gn(P).hint+" \xB7 "+(P.footing||0)+" / "+Gn(P).points.length+"</small>":P.c===0&&P.i===0?"<small>\u9760\u8FD1\u4F20\u9053\u8005\uFF0C\u8BE2\u95EE\u5F97\u6551\u7684\u8DEF</small>":P.c===1&&P.i===0?"<small>\u51B2\u51FA\u7BAD\u96E8\uFF0C\u79BB\u5F00\u7EA2\u8272\u843D\u70B9</small>":"")),Kr("quick",fi("heal","bread","\u6CBB\u7597","H",P.bread+P.leaves)+fi("switch",["staff","sword","book"][P.weapon],dl[P.weapon],"R")),Kr("actions",fi("dash","dash","\u95EA\u907F","\u2423")+(P.bag.includes(4)?fi("guard","shield","\u683C\u6321","Q"):"")+fi("heavy","heavy","\u91CD\u51FB","K")+fi("strike",["staff","sword","book"][P.weapon],"\u666E\u653B","J")),Bt("boss").hidden=!n,n&&Kr("boss","<b>"+t.name+'</b><div class="bar"><s id="enemyHp"></s></div><span id="attack"></span>')),Bt("notice").style.top=n?"67%":"",n){Bt("enemyHp").style.width=100*n.hp/In[t.kind].hp+"%";let c=!P.turn&&P.weapon===1&&n.combo===2&&P.elapsed-n.lastSlash<1.08;Bt("boss").classList.toggle("counter",!!n.riposte||c),Bt("boss").classList.toggle("imminent",!P.turn&&n.timer<=.4),pr("attack",(P.turn?"\u56DE\u5408\u5236":"\u5B9E\u65F6\u5236")+" \xB7 "+Ud[n.intent]+(P.turn?"":" "+n.timer.toFixed(1)+"s")+" \xB7 "+(c?"\u91CD\u51FB\u6536\u62DB":n.riposte?"\u7CBE\u51C6\u683C\u6321\uFF0C\u7ACB\u5373\u53CD\u51FB":n.intent===2?"\u95EA\u907F":"\u683C\u6321"))}let s=Pn==="find"?Wi(P.c):An(P)||t,a=Ko(hi(P,s)-P.yaw);Bt("needle").style.left=_e(50+a*49,1,99)+"%",pr("distance",(Math.abs(a)>1?a>0?"\u2192 ":"\u2190 ":"")+Math.round(Ke(P,s))+" m"),pr("weather",Vs(P)+" \xB7 "+(P.turn?"\u56DE\u5408\u5236":"\u5B9E\u65F6\u5236")),pr("hpnum",P.hp+" / "+hr(P)),Bt("hp").style.width=P.hp/hr(P)*100+"%",Bt("sp").style.width=P.sp+"%";let o=n?n.disarmed?"\u62FE\u56DE\u5723\u5251":"":i?"\u6536\u96C6\u661F\u5370":e?t.name:dp()?.name||"";Kr("prompt",o?"<kbd>E</kbd>"+o:""),Bt("notice").style.opacity=Qo>0?1:0,Bt("blood").style.opacity=Math.min(1,Xs*2),Bt("speech").style.opacity=ta>0?1:0,Bt("actions").querySelector("[data-a=guard]")?.classList.toggle("lit",P.guard>0)}var sp=performance.now();function mp(n){let t=_e((n-sp)/1e3,0,.092),e=!P?.turn&&jr>0?t*.23:t;if(jr=Math.max(0,jr-t),sp=n,requestAnimationFrame(mp),!P){hu(null,"",!1);return}if(Xe&&Xe!=="talk"&&Xe!=="recall"&&Xe!=="finish")return;let i=Xe?{f:0,r:0}:d1(e),r=!!(i.f||i.r)&&!(P.turn&&P.battle);Xe||(kd(P,e,i,qs,Qr.canWalk),Qo-=e,ta=Math.max(0,ta-e),Xs=Math.max(0,Xs-e));let s=Vs(P);!Xe&&s==="\u98CE\u66B4"&&P.weatherTime%9.7<e&&hn("thunder"),s!==tp&&(s==="\u98CE\u66B4"&&hn("thunder"),tp=s),hu(P,s,r,Xe==="talk"||Xe==="recall"),Bt("hud").hidden=!!Xe,Qr.draw(P,e,r,Xe==="talk"),p1()}document.querySelectorAll("[data-icon]").forEach(n=>n.outerHTML=Ti(n.dataset.icon));for(let n=0;n<56;n++){let t=document.createElement("b"),e=1+Math.random()*3;t.style.cssText="left:"+Math.random()*98+"%;top:"+Math.random()*104+"%;width:"+e+"px;height:"+e+"px;animation-delay:-"+Math.random()*10+"s",Bt("embers").append(t)}hp();requestAnimationFrame(mp);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
