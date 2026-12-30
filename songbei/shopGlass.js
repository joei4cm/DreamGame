// A continuous street along each wall. Use the world-space view ray for
// parallax; condensation and drops stay attached to the actual glass.
import * as T from 'three'
export function shopGlass(art) {
  const climate = new T.Vector4(),
    light = new T.Vector4()
  art.materials.paneWeather = [
    'pane',
    new T.ShaderMaterial({
      uniforms: { climate: { value: climate }, light: { value: light } },
      vertexShader: `
 varying vec2 vUv;
 varying vec3 world;
 void main(){
   vUv=uv;
   vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
   world=p.xyz;
   gl_Position=projectionMatrix*viewMatrix*p;
 }`,
      fragmentShader: `
 varying vec2 vUv;
 varying vec3 world;
 uniform vec4 climate,light;
 float hash(vec2 p){
   vec3 a=fract(vec3(p.xyx)*.1031);
   a+=dot(a,a.yzx+33.33);
   return fract((a.x+a.y)*a.z);
 }
 float snow(vec2 p, float t) {
   p-=vec2(t*climate.w,-t);
   vec2 cell=floor(p);
   return (1.-smoothstep(.012,.087,length(fract(p)-.22-.56*vec2(hash(cell),hash(cell+1.)))))*hash(cell-1.);
 }
 void main(){
   vec3 ray=normalize(world-cameraPosition);
   float day=light.x,time=climate.x;
   bool side=abs(world.x)>4.5;
   vec2 p=side?world.zy:world.xy;
   vec2 q=side?ray.zy:ray.xy;
   float x=p.x*.24+q.x*1.1+sign(world.x)*float(side)*9.;
   float y=(p.y-1.33)*.63+.29*q.y;
   vec3 sky=mix(vec3(.026,.066,.143),vec3(.64,.8,1.),day);
   vec3 c=sky*(1.13-y*.55);
   for(int i=0;i<2;i++){
     float u=x*(1.5+float(i))+.71*float(i);
     float h=.61-.24*float(i)+.27*hash(vec2(floor(u),2.));
     float top=h+.099*step(.83,fract(u))*step(fract(u),.89);
     if(y<top){
       c=mix(vec3(.012,.025,.061),vec3(.25,.32,.37),day)*(.74+.34*fract(u));
       vec2 windowCell=vec2(fract(u)*5.,(h-y)*9.);
       vec2 d=abs(fract(windowCell)-.5);
       if(y<h&&max(d.x*1.14,d.y)<.24){
         float on=step(.63+.32*day,hash(floor(windowCell)+floor(u)*5.));
         c=mix(c*.53,vec3(1.6,.73,.25),on);
       }
       if(i==0)c=mix(c,sky,.49);
     }
   }
   if(y<.12){
     c=sky*.54;
     float car=fract((x-.44*time)*.25)-.5;
     c+=vec3(1.,.55,.21)*exp(-length(vec2(48.*car,32.*(y-.07))));
   }
   c=mix(c,sky,.12+light.y*.45+climate.y*.18)+light.z*.57;
   if(climate.z>0.) c+=climate.z*(.54*snow(vec2(x,y)*14.,time*1.38)+snow(vec2(x,y)*7.,time*1.15));
   vec2 edge=min(vUv,1.-vUv)*vec2(1.5,1.);
   float grain=hash(floor(p*320.));
   float mist=1.-smoothstep(.01,.12,min(edge.x,edge.y)+.051*grain);
   c=mix(c,vec3(.61,.76,.9),mist*(.09+light.w*.49+climate.y*.2));
   if(climate.y>0.){
     vec2 r=p*vec2(33.,4.2);
     float k=hash(vec2(floor(r.x),5.));
     r.y+=time*(.13+1.68*k*k)+k*4.;
     vec2 d=fract(r)-.5;
     d.x+=.12*sin(p.y*15.+k);
     c+=climate.y*(.15*exp(-abs(d.x)*15.)*step(0.,d.y)+.61*exp(-length(d*vec2(9.,66.))));
   }
   c+=vec3(.6,.25,.05)*exp(-4.*length(vec2((fract(x)-.5)*2.,y-.83)));
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`,
    }),
  ]
  return (t, air, sun) => {
    climate.set(t, air.wet, air.snow, air.wind)
    light.set(sun * (1 - air.cloud * 0.38), air.fog, air.flash, +air.winter)
  }
}
