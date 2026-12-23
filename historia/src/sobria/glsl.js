// Programas de la portada sobria: el cuerpo que tapa lo de atrás, los puntos finos del dibujo, los que van con cada vehículo y el logo. Aquí no hay corriente ni polvo: todo punto está pegado a su superficie
export const CAMPOS = [["VP", "mat4"], ["px", "vec4"], ["tie", "vec4"], ["tinta", "vec4"], ["pag", "vec4"], ["hoja", "vec4"], ["vent", "vec4"], ["sol", "vec4"], ["ojo", "vec4"], ["pla", "vec4"], ["cen", "vec4"], ["des", "vec4"], ["ran", "vec4"], ["bar", "vec4"], ["aj", "vec4"], ["lin", "vec4"], ["mov", "vec4", 144], ["vis", "vec4", 12], ["vel", "vec4", 12]];
// px: ancho y alto reales, dpr, radio del punto · tie: segundos, cuerpo (0 a 1), móviles (0 a 1), logo (0 a 1) · vent: parte abierta del techo (de x a x) · pla: plano que levanta la nave (dirección y avance) · cen: centro y radio con que aparece el piso
// des: óvalo donde el piso se desvanece (centro y radios) · ran: rampas (1 si es espejo, corrimiento, último metro) · bar: luz que recorre la nave (dirección y lugar) · aj: cuerpo, fuerza de la luz, grueso de línea, fuerza de la sombra · lin: cuánto crece o se achica el punto donde pasa la luz (relleno, líneas)
export const COMUN = `
uint rev(uint v){ uint s=v*747796405u+2891336453u; uint w=((s>>((s>>28u)+4u))^s)*277803737u; return (w>>22u)^w; }
vec4 azar4(uint i){ uint a=rev(i),b=rev(a); return vec4(a&65535u,a>>16,b&65535u,b>>16)/65535.; }
float rampa(vec2 p){ float x=(ran.x>.5?abs(p.x):p.x)-ran.y,q=x-floor(x/12.)*12.; if(x<12.||x>ran.z||q<.25||q>6.03||p.y<-3.2||p.y>13.8) return 0.; float t=clamp((p.y+3.2)/11.8,0.,1.); return -1.2*t*t*(3.-2.*t); }
float lejos(vec2 p){ vec2 d=(p-des.xy)/des.zw; return smoothstep(1.,.74,length(d)); }
float luz(vec3 p){ float d=(dot(p,bar.xyz)-bar.w); return aj.y*(d<0.?exp(d*.16):exp(-d*d*.10)); }
void punto(vec4 c,float r,float a,out float vR,out float vA){ if(r<=.02||a<=.01||c.w<1.){ gl_Position=vec4(2.,2.,2.,1.); gl_PointSize=1.; vR=0.; vA=0.; return; } if(r<.5){ a*=r/.5; r=.5; } gl_Position=c; gl_PointSize=ceil(r*2.+1.5); vR=r; vA=a; }
`;
export const FP = `flat in float vR; flat in float vA; out vec4 sale; void main(){ float s=ceil(vR*2.+1.5), d=length(gl_PointCoord-.5)*s; float a=clamp(vR-d+.5,0.,1.)*vA; if(a<.01) discard; sale=vec4(tinta.rgb*a,a); }`;
export const VN = COMUN + `
layout(location=0) in vec3 aP; layout(location=1) in vec4 aK; flat out float vR; flat out float vA;
void main(){
  float gr=aK.y; vec4 z=azar4(uint(gl_VertexID)); vec3 p=aP; bool linea=aK.w>.5&&aK.w<1.5,piso=gr>2.5&&gr<5.5; float r=px.w*(.9+.2*z.w)*aK.z/128.*(linea?aj.z:1.),a=linea?1.:.97;
  if(gr>1.5&&gr<2.5){ float d=min(p.x-vent.x,vent.y-p.x); if(d>-.02&&vent.y>vent.x+.05){ punto(vec4(2.),0.,0.,vR,vA); return; } }   // el techo se abre con corte limpio
  // se levanta del piso: primero la planta, luego los muros y al final el techo
  float k=piso?smoothstep(0.,1.,(cen.z-length((p.xy-cen.xy)*vec2(1.,1.15))+z.x*9.)/9.):smoothstep(.0,1.,(pla.w-dot(p,pla.xyz)-z.x*.5)/.55); if(k<=0.){ punto(vec4(2.),0.,0.,vR,vA); return; }
  if(!piso) r*=1.+.5*(1.-smoothstep(0.,1.4,pla.w-dot(p,pla.xyz)));
  float e=lejos(p.xy);
  if(aj.y>0.&&!piso){ float l=luz(p); r*=1.+(linea?lin.y:lin.x)*l; }
  vec4 c=VP*vec4(p,1.); c.z-=.00042*c.w; punto(c,r*(.35+.65*e),a*k*smoothstep(0.,.35,e),vR,vA);
}`;
export const VM = COMUN + `
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec3 aT; uniform float sombra; flat out float vR; flat out float vA;
void main(){
  int i=int(aT.z); float turno=fract(aT.z)/.98; vec4 a=mov[i*3],b=mov[i*3+1],c=mov[i*3+2]; vec3 p=vec3(dot(a,vec4(aP,1.)),dot(b,vec4(aP,1.)),dot(c,vec4(aP,1.))),n=normalize(vec3(dot(a.xyz,aN),dot(b.xyz,aN),dot(c.xyz,aN))+1e-6); vec4 z=azar4(uint(gl_VertexID)+7919u); float vo=vis[i>>2][i&3],vi=min(vo,1.)*tie.z,r=px.w*(.9+.2*z.w),al=.97;
  if(vi<=0.||z.y>vi){ punto(vec4(2.),0.,0.,vR,vA); return; }
  if(sombra>.5){ float cs=dot(n,sol.xyz)/sol.z; if(vo>1.5||aT.x>1.5||cs<=0.||turno*aT.y>.29*min(cs,1.1)){ punto(vec4(2.),0.,0.,vR,vA); return; } vec2 q=p.xy-sol.xy*(p.z-.05)/sol.z; float s=rampa(q); q=p.xy-sol.xy*(p.z-s-.05)/sol.z; s=rampa(q); if(p.z<s+.12){ punto(vec4(2.),0.,0.,vR,vA); return; } p=vec3(q,s+.05); }
  else { if(dot(n,ojo.xyz-p)<=0.){ punto(vec4(2.),0.,0.,vR,vA); return; } float t=aT.x; if(t<1.5){ float E=min(1.,.94*max(dot(n,sol.xyz),0.)/.616*.72+.42*(.62+.38*n.z)),w=.52*aj.w*pow((1.-E)*.62,1.2),to=min(.955,1.-(1.-t)*(1.-w)),de=-log(1.-to); if(turno*aT.y>de){ punto(vec4(2.),0.,0.,vR,vA); return; } } else r*=aj.z; }
  float e=lejos(p.xy); vec4 q=VP*vec4(p,1.); q.z-=(sombra>.5?.0002:.0005)*q.w; punto(q,r*(.35+.65*e),al*smoothstep(0.,.35,e),vR,vA);
}`;
export const VB = COMUN + `
layout(location=0) in vec3 aO; layout(location=1) in vec3 aU; layout(location=2) in vec3 aV; layout(location=3) in vec4 aD; out vec3 vP; flat out vec4 vD; flat out vec3 vN;
void main(){ vec3 O=aO,U=aU,V=aV; float vi=1.; if(aD.z>=0.){ int i=int(aD.z+.5); vec4 a=mov[i*3],b=mov[i*3+1],c=mov[i*3+2]; O=vec3(dot(a,vec4(O,1.)),dot(b,vec4(O,1.)),dot(c,vec4(O,1.))); U=vec3(dot(a.xyz,U),dot(b.xyz,U),dot(c.xyz,U)); V=vec3(dot(a.xyz,V),dot(b.xyz,V),dot(c.xyz,V)); vi=min(vis[i>>2][i&3],1.)*tie.z*step(.12,lejos(O.xy)); } int k=gl_VertexID; vec2 q=vec2(k&1,k>>1); if(aD.x>3.5&&aD.x<4.5&&k==3) q=vec2(1.,0.); vP=O+U*q.x+V*q.y; vD=aD; vN=normalize(cross(U,V)); gl_Position=vi<=.5?vec4(2.,2.,2.,1.):VP*vec4(vP,1.); }`;
export const FB = COMUN.replace(/void punto[^\n]*\n/, "") + `in vec3 vP; flat in vec4 vD; flat in vec3 vN; out vec4 sale; void main(){ if(vD.y>1.5&&vD.y<2.5&&vP.x>vent.x&&vP.x<vent.y) discard; bool piso=(vD.y>2.5&&vD.y<5.5); if(!piso&&vD.z<0.&&dot(vP,pla.xyz)>pla.w) discard; float l=piso?0.:clamp(dot(vN,sol.xyz)*.9+.35,0.,1.)*(vD.w>.5?.45:1.); vec3 c=mix(pag.rgb,hoja.rgb,l*aj.x); if(vD.x>.5&&vD.x<1.5&&vD.w>.97) c=mix(tinta.rgb,hoja.rgb,.16*luz(vP)); sale=vec4(c,1.); }`;
export const VL = COMUN + `
layout(location=0) in vec3 aO; layout(location=1) in vec3 aU; layout(location=2) in vec3 aV; layout(location=3) in vec4 aD; out vec2 vQ; out vec3 vP; flat out float vT; flat out float vF; flat out float vM;
void main(){ vec3 O=aO,U=aU,V=aV; float vi=1.; vM=aD.z; if(aD.z>=0.){ int i=int(aD.z+.5); vec4 a=mov[i*3],b=mov[i*3+1],c=mov[i*3+2]; O=vec3(dot(a,vec4(O,1.)),dot(b,vec4(O,1.)),dot(c,vec4(O,1.))); U=vec3(dot(a.xyz,U),dot(b.xyz,U),dot(c.xyz,U)); V=vec3(dot(a.xyz,V),dot(b.xyz,V),dot(c.xyz,V)); vi=min(1.,vis[i>>2][i&3])*tie.z*smoothstep(.1,.4,lejos(O.xy)); } int k=gl_VertexID; vec2 q=vec2(k&1,k>>1); vQ=vec2(q.x,1.-q.y); vT=aD.x; vF=vi; vec3 p=O+U*q.x+V*q.y; vP=p; bool es=dot(cross(U,V),ojo.xyz-p)<=0.; gl_Position=vi<=.01||es?vec4(2.,2.,2.,1.):VP*vec4(p,1.); gl_Position.z-=.0012*gl_Position.w; }`;
export const FL = `in vec2 vQ; in vec3 vP; flat in float vT; flat in float vF; flat in float vM; uniform sampler2D marca; out vec4 sale; void main(){ if(vM<0.&&dot(vP,pla.xyz)>pla.w) discard; float a=texture(marca,vQ,-.6).a*vF; if(a<.01) discard; sale=vec4((vT>.5?tinta.rgb:hoja.rgb)*a,a); }`;
