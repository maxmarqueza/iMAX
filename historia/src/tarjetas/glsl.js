// La maqueta a color con luz de estudio. Cada cuadro se dibuja muchas veces: el sol cambia un poco de lugar (sombra suave), el cielo alumbra desde todos lados (sombra de contacto) y la obra se mueve un instante (barrido). Las piezas, sus movimientos y las partículas vienen de «obra»
import { LUGAR, RUIDO, VB, VH, VE, VN as N0, VL } from "../obra/glsl.js"; export { VB, VH, VE, VL };
const LUZ = `uniform highp sampler2DShadow som; uniform highp sampler2DShadow cie; uniform mat4 vpc; uniform vec4 dc; uniform vec4 sp;
float cae(highp sampler2DShadow m,vec4 s,float b){ vec3 q=s.xyz*.5+.5; if(q.x<0.||q.y<0.||q.x>1.||q.y>1.||q.z>=1.) return 1.; return texture(m,vec3(q.xy,q.z-b)); }
float vsol(vec3 w,vec3 n){ return cae(som,VPb*vec4(w+n*.09+sol.xyz*.05,1.),.0002); } float vcie(vec3 w,vec3 n){ return cae(cie,vpc*vec4(w+n*.11+dc.xyz*.06,1.),.0003); }
const vec3 SOL=vec3(1.,.935,.83)*2.7; const vec3 CIE=vec3(.72,.83,1.)*.58; const vec3 REB=vec3(.62,.56,.48)*.20;
vec3 lin(vec3 c){ return pow(c,vec3(2.2)); } vec3 abre(float p){ return vec3(floor(p/65536.),floor(mod(p,65536.)/256.),mod(p,256.))/255.; }
vec3 bana(vec3 al,vec3 n,vec3 w){ return al*(SOL*max(dot(n,sol.xyz),0.)*vsol(w,n)+CIE*(1.7*max(dot(n,dc.xyz),0.)*vcie(w,n)+.10)+REB*(.6-.4*n.z)); }`;
export const FB = RUIDO + LUZ + `
flat in vec4 vD; flat in vec4 vJ; flat in vec4 vF; flat in vec4 vR; flat in vec4 vN; in vec2 vQ; in vec3 vW; in vec3 vG; flat in float vK; out vec4 sale;
float raya(float d,float g){ return clamp(g*.5+.5-d,0.,1.)*min(g,1.); }
void main(){
  int k=int(vD.z+.5); float cl=vD.x,t=vD.w,g=vK<1.?grano(vG):0.; if(g>vK*1.02) discard;
  vec3 n=vN.xyz,oj=normalize(ojo.xyz-vW),al=lin(abre(vF.w)); if(dot(n,oj)<0.) n=-n; vec2 fw=max(fwidth(vQ),vec2(1e-5));
  if((k==5||k==9)&&cl<.5){ float x=abs(n.x)>.5?vG.y:vG.x,f=fwidth(x)*2.; al*=1.-(.5+.5*sin(x*12.566))*.13*smoothstep(.40,.10,f); }
  if(k==8&&cl<.5&&t<.03){ float x=vG.x,f=fwidth(x)*2.; al*=1.-pow(.5+.5*sin(x*12.566),6.)*.20*smoothstep(.32,.08,f); }
  if(k==6&&t>.045&&t<.055){ vec2 u=vec2(vG.x/.8+.5*mod(floor(vG.z/.4),2.),vG.z/.4),d=abs(fract(u)-.5),f=fwidth(vec2(vG.x/.8,vG.z/.4)); al*=mix(1.,.78,max(smoothstep(.5-f.x*1.2,.5,d.x)*smoothstep(.5,.15,f.x),smoothstep(.5-f.y*1.2,.5,d.y)*smoothstep(.5,.15,f.y))); al*=.90+.2*grano(vec3(floor(u.x),floor(u.y),2.)*.4); }
  if(k<2) al*=.97+.05*sin(vW.x*.21+sin(vW.y*.17)*2.)*sin(vW.y*.13);
  float li=0.; if(vJ.z>0.){ vec2 c=vQ*vJ.xy,d=abs(fract(c+.5)-.5)/(fw*vJ.xy),en=step(.5,c)*step(c,vJ.xy-.5),ap=smoothstep(3.,10.,1./(fw*vJ.xy)); li=max(raya(d.x,vJ.z*px.z*.8)*en.x*ap.x,raya(d.y,vJ.z*px.z*.8)*en.y*ap.y); }
  int f=int(vF.x+.5); float fi=0.,gr=vF.y*px.z*.5; vec2 a=vQ/fw,b=(1.-vQ)/fw; if((f&1)!=0) fi=max(fi,raya(a.y,gr)); if((f&2)!=0) fi=max(fi,raya(b.x,gr)); if((f&4)!=0) fi=max(fi,raya(b.y,gr)); if((f&8)!=0) fi=max(fi,raya(a.x,gr)); fi*=vF.z*smoothstep(2.,8.,min(1./fw.x,1./fw.y));
  vec3 c; if(cl>2.5&&cl<3.5){ float fr=.05+.95*pow(1.-max(dot(n,oj),0.),4.); vec3 r=reflect(-oj,n),ci=mix(vec3(.80,.88,.97),vec3(.20,.38,.66),clamp(r.z*1.7,0.,1.)); ci=mix(vec3(.34,.33,.30),ci,smoothstep(-.05,.05,r.z)); float ban=smoothstep(.1,.8,sin(vW.x*.20+vW.z*.42+vW.y*.27)); c=mix(lin(vec3(.10,.17,.28)),ci,clamp(.10+fr*.8+ban*.13,0.,1.)); c=mix(c,vec3(.62,.65,.68),li*.8); }
  else { al=mix(al,al*(lin(abre(vF.w)).g>.12?.60:1.5),li*(k<2?.35:.75)); al=mix(al,al*(lin(abre(vF.w)).g>.12?.66:1.6),fi*.35); c=bana(al,n,vW); float es=pow(max(dot(n,normalize(oj+sol.xyz)),0.),38.); if(k==8||k==10||k==15) c+=es*.35*vsol(vW,n); if(k==8&&t>.6) c=mix(c,vec3(.62,.76,.90),.35); }
  sale=vec4(min(c,vec3(5.)),1.);
}`;
export const FS = RUIDO + `in vec3 vG; flat in float vK; void main(){ if(grano(vG)>vK*1.02) discard; }`;
export const FH = RUIDO + LUZ + `flat in float vT; flat in float vK; in vec3 vG; uniform float claro; out vec4 sale; void main(){ if(grano(vG)>vK*1.02) discard; vec3 c=vT>1.5?vec3(.40,.34,.29):mix(vec3(.62,.66,.71),vec3(.20,.31,.47),vT); if(vT<1.5) c=mix(c,vec3(.70,.79,.90),claro); sale=vec4(lin(c)*1.55,1.); }`;
export const FE = RUIDO + LUZ + `in vec3 vN; in vec3 vW; flat in float vK; in vec3 vG; out vec4 sale; void main(){ if(grano(vG)>vK*1.02) discard; float a=grano(vG*.75),b=grano(vG*.75+9.); vec3 n=normalize(vN+(vec3(a,b,grano(vG*.75+21.))-.5)*1.3); vec3 al=lin(mix(vec3(.27,.36,.24),vec3(.42,.50,.31),a)); sale=vec4(bana(al,n,vW),1.); }`;
// el terreno es un bloque de maqueta: arriba, lomas que las terracerías dejan a nivel; en el corte se ven sus capas
const TIE = `float rel(vec2 q){ return 2.3+1.5*sin(.071*q.x+.6)*cos(.083*q.y-.4)+.8*sin(.13*q.x+.11*q.y+1.)+.4*sin(.27*q.y-.11*q.x); }
float ava(vec2 h){ return av.x+av.y*clamp(h.x,-70.,av.z+60.)/av.z; } float eme(vec2 h){ return 1.-smoothstep(.85,1.65,ava(h)); } float alt(vec2 h){ return rel(h)*eme(h)-.08; }
bool hueco(vec3 w){ return ava(w.xy)>1.9&&w.z>-1.&&w.x>-5.7&&w.x<av.z+17.7&&w.y>-29.7&&(w.y<0.||(w.x>.2&&w.x<av.z&&w.y<35.7)||(w.x>=av.z&&w.y<39.7)); }`;
export const VT = TIE + `layout(location=0) in vec3 aP; out vec3 vW; out vec3 vN; flat out vec3 vL;
void main(){ vW=vec3(aP.xy,aP.z<-1.?aP.z:alt(aP.xy)); vN=vec3(alt(aP.xy-vec2(.5,0.))-alt(aP.xy+vec2(.5,0.)),alt(aP.xy-vec2(0.,.5))-alt(aP.xy+vec2(0.,.5)),1.);
#ifdef SOMBRA
gl_Position=VPb*vec4(vW,1.);
#else
gl_Position=VP*vec4(vW,1.);
#endif
}`;
export const FTS = TIE + `in vec3 vW; void main(){ if(hueco(vW)) discard; }`;
export const FT = RUIDO + LUZ + TIE + `in vec3 vW; in vec3 vN; uniform float pared; uniform float base; out vec4 sale;
float r2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); float a=grano(vec3(i,1.)/9.+.01),b=grano(vec3(i+vec2(1.,0.),1.)/9.+.01),c=grano(vec3(i+vec2(0.,1.),1.)/9.+.01),d=grano(vec3(i+1.,1.)/9.+.01); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
void main(){ if(pared<.5&&hueco(vW)) discard; vec3 n=normalize(vN),al; float M=eme(vW.xy);
 if(pared>.5){ n=normalize(cross(dFdx(vW),dFdy(vW))); if(dot(n,ojo.xyz-vW)<0.) n=-n; float s=vW.x+vW.y,h=alt(vW.xy)-vW.z+.35*(r2(vec2(s*.22,1.))-.5),g=grano(vec3(s*.55,vW.z*1.1,3.)); al=h<.38?mix(vec3(.46,.40,.33),vec3(.50,.48,.46),1.-M):h<1.9?vec3(.72,.67,.59):h<3.4?vec3(.62,.57,.51):vec3(.52,.49,.46); al*=.95+.10*g; al=mix(al,al*.80,smoothstep(.10,.0,abs(h-1.9))+smoothstep(.08,.0,abs(h-3.4))); }
 else { float g1=r2(vW.xy*.13),g2=r2(vW.xy*.47+7.),g4=r2(vW.xy*1.9+3.),g3=grano(vec3(vW.xy*.9,0.)); float ve=smoothstep(.30,.72,g1*.55+g2*.30+g4*.15)*M; vec3 ti=mix(vec3(.70,.62,.51),vec3(.76,.69,.58),g2),pa=mix(vec3(.58,.56,.42),vec3(.47,.49,.36),g2*.5+g4*.5),fi=mix(vec3(.72,.66,.56),vec3(.76,.70,.60),g2); al=mix(mix(ti,fi,1.-M),pa,ve*.9); { float ja=smoothstep(4.5,5.4,ava(vW.xy)+g3*.25)*(1.-M); al=mix(al,mix(vec3(.37,.42,.29),vec3(.46,.51,.36),g4*.6+g2*.4),ja); } al*=.94+.12*g3; al*=.95+.10*g4; float cu=abs(fract((vW.z+.08)/.5)-.5),fz=fwidth((vW.z+.08)/.5); al*=1.-.16*(1.-smoothstep(fz*.3,fz*1.3,cu))*M*smoothstep(.35,.10,fz); if(M<.6){ float h=abs(fract(vW.y/1.9)-.5); al*=1.-.05*smoothstep(.36,.5,h); } }
 sale=vec4(bana(lin(al),n,vW),1.); }`;
// la mesa de la maqueta: del color del tarjetón, solo recibe sombra
export const VP_ = `layout(location=0) in vec2 aP; uniform float base; out vec3 vW; void main(){ vW=vec3(aP,base); gl_Position=VP*vec4(vW,1.); }`;
export const FONDO = `uniform vec3 f0; uniform vec3 f1; vec3 fondo(float y){ return mix(f0,f1,smoothstep(0.,1.,y)); }`;
export const FP_ = LUZ + FONDO + `in vec3 vW; uniform float tenue; out vec4 sale; void main(){ vec3 n=vec3(0.,0.,1.),a=SOL*sol.z,c=CIE*.85+CIE*.1; float v=vsol(vW,n),w=vcie(vW,n)*1.7*max(dc.z,0.); vec3 q=(a*v+CIE*(w+.1))/(a+c); sale=vec4(fondo(gl_FragCoord.y/px.y)*mix(vec3(1.),q,tenue),1.); }`;
export const VC = `out vec2 vQ; void main(){ vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.; vQ=q; gl_Position=vec4(q*2.-1.,1.,1.); }`;
export const FC = FONDO + `out vec4 sale; void main(){ sale=vec4(fondo(gl_FragCoord.y/px.y),1.); }`;
// el polvo: arena cuando vuela, azul marino cuando ya va a ser pieza
export const VN = N0.replace("flat out float vA;", "flat out float vA; flat out float vP;").replace("void main(){\n  float t=tie.x", "void main(){ vP=1.;\n  float t=tie.x").replace("suelta=true; }\n  } else {", "suelta=true; vP=0.; } else a=0.;\n  } else {").replace("bool pufo=u>=1.&&z.x<ha;", "bool pufo=false;").replace("a*=mix(al,1.,w);", "a*=mix(al,1.,w); vP=w;");
export const FP = LUZ + `flat in float vR; flat in float vA; flat in float vP; uniform vec3 pz1; out vec4 sale; void main(){ float s=ceil(vR*2.+1.5),d=length(gl_PointCoord-.5)*s,a=clamp(vR-d+.5,0.,1.)*vA; if(a<.01) discard; sale=vec4(mix(lin(vec3(.80,.70,.56))*1.5,pz1,smoothstep(.15,.9,vP))*a,a); }`;
export const FL = LUZ + `in vec2 vQ; flat in float vT; flat in float vF; uniform sampler2D marca; out vec4 sale; void main(){ float a=texture(marca,vQ,-.8).a*step(.6,vF); if(a<.01) discard; sale=vec4((vT>.5?lin(vec3(.05,.135,.285))*1.6:vec3(1.55))*a,a); }`;
// junta las pasadas y revela
export const FJ = `in vec2 vQ; uniform sampler2D img; uniform float k; out vec4 sale; void main(){ sale=vec4(min(texelFetch(img,ivec2(gl_FragCoord.xy),0).rgb,vec3(5.))*k,1.); }`;
export const FR = `in vec2 vQ; uniform sampler2D img; uniform float y0; out vec4 sale; float z(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); } void main(){ vec3 c=texelFetch(img,ivec2(gl_FragCoord.xy-vec2(0.,y0)),0).rgb*.62; c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14); c=pow(clamp(c,0.,1.),vec3(1./2.2)); sale=vec4(c+(z(gl_FragCoord.xy)-.5)/255.,1.); }`;
