// Programas de la portada azul: el fondo (cielo, sierra y suelo) con las nubes grabadas en líneas, y encima la nave a color, sin grabado, que forman las partículas
export const CAMPOS = [["VP", "mat4"], ["iVP", "mat4"], ["px", "vec4"], ["tie", "vec4"], ["tinta", "vec4"], ["hoja", "vec4"], ["sol", "vec4"], ["ojo", "vec4"], ["des", "vec4"], ["ran", "vec4"], ["bar", "vec4"], ["aj", "vec4"], ["cie", "vec4", 3], ["sue", "vec4", 2], ["pat", "vec4"], ["nub", "vec4", 2], ["mon", "vec4", 3], ["dia", "vec4"], ["som", "vec4"], ["vue", "vec4", 2], ["ray", "vec4"], ["hor", "vec4"], ["lib", "vec4"], ["gra", "vec4"], ["nav", "vec4"], ["nav2", "vec4"], ["pal", "vec4", 22], ["mov", "vec4", 144], ["vis", "vec4", 12]];
// px: ancho y alto reales, dpr, radio del punto · tie: segundos, reloj de la construcción, dónde acaba el texto (px reales), vuelta (0 a 1) · des: óvalo donde el patio se funde con el terreno · ran: rampas
// bar: luz que recorre la nave · aj: fuerza de esa luz, grueso de línea, interior encendido (0 a 1), logo claro (1) u oscuro (0) · pal: color de cada pieza
// cie: cielo arriba, en medio y en el horizonte · sue: suelo cerca y lejos · pat: concreto del patio · nub: línea de las nubes a la luz y a la sombra · mon: sierra cerca, lejos y su luz · dia, som: color del sol y de la sombra sobre la nave · vue: partículas en el cielo y sobre el suelo · ray: rayas y juntas del piso
// hor: altura del horizonte (px reales desde abajo), alto del cielo dibujado, alto de la sierra, separación de las líneas · lib: óvalo del título, que queda despejado · gra: qué tanto va el grabado (0 a 1), dónde va el buril, fuerza del rayado del cielo, forma de la hoja de nubes (ancho/alto)
// nav: opacidad de las líneas de la nave y color de la sombra de los vehículos en puntos · nav2: cuánto avanzan las nubes, qué tanto se ven detrás del título, bruma sobre el suelo, qué tanto de la sierra cabe a lo ancho
export const COMUN = `
uint rev(uint v){ uint s=v*747796405u+2891336453u; uint w=((s>>((s>>28u)+4u))^s)*277803737u; return (w>>22u)^w; }
vec4 azar4(uint i){ uint a=rev(i),b=rev(a); return vec4(a&65535u,a>>16,b&65535u,b>>16)/65535.; }
float rampa(vec2 p){ float x=p.x-ran.y,q=x-floor(x/12.)*12.; if(x<12.||x>ran.z||q<.25||q>6.03||p.y<-3.2||p.y>13.8) return 0.; float t=clamp((p.y+3.2)/11.8,0.,1.); return -1.2*t*t*(3.-2.*t); }
float lejos(vec2 p){ vec2 d=(p-des.xy)/des.zw; return smoothstep(1.,.74,length(d)); }
// el cielo a cierta altura (0 en el horizonte, 1 arriba)
vec3 cielo(float h){ h=clamp(h,0.,1.); return h<.42?mix(cie[2].rgb,cie[1].rgb,smoothstep(0.,.42,h)):mix(cie[1].rgb,cie[0].rgb,smoothstep(.42,1.,h)); }
vec3 suelo(float d){ return mix(sue[0].rgb,sue[1].rgb,1.-exp(-d*.0030)); }
vec3 patio(float d){ return mix(pat.rgb,sue[1].rgb,pat.a*(1.-exp(-d*.0030))); }
float luz(vec3 p){ float d=(dot(p,bar.xyz)-bar.w); return aj.x*(d<0.?exp(d*.16):exp(-d*d*.10)); }
// a qué segundo llega cada punto del dibujo: la planta, luego la nave de un lado al otro y de abajo hacia arriba, y al final el patio
float turno(vec3 p,bool piso){ return piso?1.5+1.2*clamp(length((p.xy-vec2(36.,20.))*vec2(1.,1.15))/90.,0.,1.):2.2+2.7*clamp((p.x+3.)/78.,0.,1.)+1.5*clamp(p.z/13.4,0.,1.); }
const float PATIO=6.1;
// cuánto dura el viaje de cada punto: unos salen mucho antes que otros, así desde el primer instante se ve la nube completa
float viaja(float a){ return mix(1.7,5.2,a*a); }
// la luz de la nave: sol de un lado, sombra con el color del cielo
vec3 alumbra(vec3 b,float s,float nl,float q){ float l=clamp(s*nl/.44,0.,1.); return min(b*mix(som.rgb*mix(.72,1.06,q),dia.rgb*mix(.95,1.02,clamp(nl/.62,0.,1.)),l),1.); }
`;
const PUNTO = `
void punto(vec4 c,float r,float a,vec3 k){ vC=k; if(r<=.02||a<=.01||c.w<1.){ gl_Position=vec4(2.,2.,2.,1.); gl_PointSize=1.; vR=0.; vA=0.; return; } if(r<.5){ a*=r/.5; r=.5; } gl_Position=c; gl_PointSize=ceil(r*2.+1.5); vR=r; vA=a; }
void nada(){ punto(vec4(2.),0.,0.,vec3(0.)); }
// el viaje: corren a lo largo del terreno en renglones finos y parejos, y se curvan hacia su lugar. e: 1 al salir, 0 al llegar
vec3 viaje(vec3 p,vec4 z,vec4 y,float s){ float e=1.-s,dir=(z.y<.80?sign(p.x-35.9):-sign(p.x-35.9)),largo=mix(40.,112.,z.z),x=largo*pow(e,1.75),baja=1.-smoothstep(.34,.96,s); vec2 h=vec2((floor(p.y/6.+z.w)+.5)*6.,(floor(p.z/2.2+z.w*.9)+1.)*2.2); h.y+=.38*sin((p.x+dir*x)*.055+h.x*.9); p.x+=dir*x; p.yz=mix(p.yz,h+(y.x-.5)*vec2(.5,.14),baja); return p; }
vec3 aire(vec4 c){ float y=(c.y/c.w*.5+.5)*px.y; return mix(vue[1].rgb,vue[0].rgb,smoothstep(hor.x-30.*px.z,hor.x+10.*px.z,y)); }
float asoma(vec4 c,float s){ float y=(1.-c.y/c.w)*.5*px.y; return s>=1.?1.:smoothstep(0.,.16,s)*mix(.62,1.,s)*smoothstep(0.,.7,tie.y)*smoothstep(tie.z-14.*px.z,tie.z+30.*px.z,y); }
`;
export const FP = `flat in float vR; flat in float vA; flat in vec3 vC; out vec4 sale; void main(){ float s=ceil(vR*2.+1.5), d=length(gl_PointCoord-.5)*s; float a=clamp(vR-d+.5,0.,1.)*vA; if(a<.01) discard; sale=vec4(vC*a,a); }`;
export const VN = COMUN + `
layout(location=0) in vec3 aP; layout(location=1) in vec4 aK; flat out float vR; flat out float vA; flat out vec3 vC;` + PUNTO + `
void main(){
  float gr=aK.y; vec4 z=azar4(uint(gl_VertexID)),y=azar4(uint(gl_VertexID)+40503u); vec3 p=aP; bool linea=aK.w>.5&&aK.w<1.5,piso=gr>2.5&&gr<5.5,movil=gr>7.5&&gr<8.5;
  float t=(movil?PATIO:turno(p,piso))+z.x*.55, du=viaja(y.z), s=clamp((tie.y-t+du)/du,0.,1.); if(s<=0.||tie.y<=0.){ nada(); return; }
  int cod=int(aK.x+.5),ax=cod>>5; vec3 b=pal[cod&31].rgb,n=ax==0?vec3(0.,0.,1.):ax==1?vec3(-1.,0.,0.):vec3(0.,-1.,0.); vec3 k=linea?(piso?ray.rgb:mix(tinta.rgb,b*.55,.22)):alumbra(b,1.,max(dot(n,sol.xyz),0.),.7); float r=px.w*(.9+.2*z.w)*(linea?aj.y:1.),a=linea?(piso?ray.a:nav.x)*mix(.06,1.,aK.z/255.):.95;
  if(!linea) a*=1.-smoothstep(t+.15,t+.75,tie.y);
  float e=lejos(p.xy); if(aj.x>0.&&!piso) r*=1.+(linea?.45:-.25)*luz(p); if(s<1.){ p=viaje(p,z,y,s); r*=mix(1.55,1.12,s); }
  vec4 c=VP*vec4(p,1.); if(c.w<1.){ nada(); return; } if(s<1.) k=mix(aire(c),k,smoothstep(.55,1.,s)); c.z-=.00042*c.w; punto(c,r*(.35+.65*e),a*asoma(c,s)*smoothstep(0.,.35,e),k);
}`;
export const VM = COMUN + `
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec3 aT; uniform float sombra; flat out float vR; flat out float vA; flat out vec3 vC;` + PUNTO + `
void main(){
  int i=int(aT.z); float tu=fract(aT.z)/.98; vec4 a=mov[i*3],b=mov[i*3+1],c=mov[i*3+2]; vec3 p=vec3(dot(a,vec4(aP,1.)),dot(b,vec4(aP,1.)),dot(c,vec4(aP,1.))),n=normalize(vec3(dot(a.xyz,aN),dot(b.xyz,aN),dot(c.xyz,aN))+1e-6); vec4 z=azar4(uint(gl_VertexID)+7919u),y=azar4(uint(gl_VertexID)+90001u);
  float vo=vis[i>>2][i&3],t=PATIO+z.x*.8,du=viaja(y.z),s=clamp((tie.y-t+du)/du,0.,1.),r=px.w*(.9+.2*z.w),al=.90; if(s<1.&&z.z>mix(.34,1.,s*s)){ nada(); return; } if(vo<=0.||z.y>min(vo,1.)||s<=0.||tie.y<=0.){ nada(); return; } vec3 co=pal[int(length(aN)-.5)].rgb,k=alumbra(co,1.,max(dot(n,sol.xyz),0.),.62+.38*n.z); bool li=aT.x>1.5;
  if(sombra>.5){ float cs=dot(n,sol.xyz)/sol.z; if(vo>1.5||li||cs<=0.||tu*aT.y>.26*min(cs,1.1)){ nada(); return; } vec2 q=p.xy-sol.xy*(p.z-.05)/sol.z; float h=rampa(q); q=p.xy-sol.xy*(p.z-h-.05)/sol.z; h=rampa(q); if(p.z<h+.12){ nada(); return; } p=vec3(q,h+.05); k=nav.yzw; }
  else { if(dot(n,ojo.xyz-p)<=0.){ nada(); return; } if(!li){ float E=min(1.,.94*max(dot(n,sol.xyz),0.)/.616*.72+.42*(.62+.38*n.z)),w=.22*pow((1.-E)*.62,1.2),to=min(.6,1.-(1.-aT.x*.5)*(1.-w)),de=-log(1.-to); if(s>=1.&&tu*aT.y>de){ nada(); return; } al*=1.-smoothstep(t+.15,t+.75,tie.y); } else { r*=aj.y; k=mix(tinta.rgb,co*.55,.22); al=nav.x; } }
  float e=lejos(p.xy); if(s<1.){ p=viaje(p,z,y,s); r*=mix(1.55,1.12,s); } vec4 q=VP*vec4(p,1.); if(q.w<1.){ nada(); return; } if(s<1.) k=mix(aire(q),k,smoothstep(.55,1.,s)); q.z-=(sombra>.5?.0002:.0005)*q.w; punto(q,r*(.35+.65*e),al*asoma(q,s)*smoothstep(0.,.35,e),k);
}`;
// cuerpos: la cara con su color y su sombra calculada
export const VB = COMUN + `
layout(location=0) in vec3 aO; layout(location=1) in vec3 aU; layout(location=2) in vec3 aV; layout(location=3) in vec4 aD; layout(location=4) in vec4 aR; out vec3 vP,vL; out vec2 vQ; flat out vec4 vD; flat out vec4 vH; flat out vec3 vN,vE;
void main(){ vec3 O=aO,U=aU,V=aV; float vi=1.; if(aD.z>=0.){ int i=int(aD.z+.5); vec4 a=mov[i*3],b=mov[i*3+1],c=mov[i*3+2]; O=vec3(dot(a,vec4(O,1.)),dot(b,vec4(O,1.)),dot(c,vec4(O,1.))); U=vec3(dot(a.xyz,U),dot(b.xyz,U),dot(c.xyz,U)); V=vec3(dot(a.xyz,V),dot(b.xyz,V),dot(c.xyz,V)); vi=min(vis[i>>2][i&3],1.)*step(.12,lejos(O.xy))*step(PATIO,tie.y); }
  int k=gl_VertexID; vec2 q=vec2(k&1,k>>1); if(aD.x>3.5&&aD.x<4.5&&k==3) q=vec2(1.,0.); vQ=q; vP=O+U*q.x+V*q.y; vL=aO+aU*q.x+aV*q.y; vD=aD; vH=aR; vN=normalize(cross(U,V)); vE=normalize(cross(aU,aV)); gl_Position=vi<=.5?vec4(2.,2.,2.,1.):VP*vec4(vP,1.); }`;
export const FB = COMUN + `
in vec3 vP,vL; in vec2 vQ; flat in vec4 vD; flat in vec4 vH; flat in vec3 vN,vE; uniform sampler2D hojaLuz; uniform float cristal; out vec4 sale;
float grano(vec2 p){ return fract(52.9829189*fract(dot(floor(p),vec2(.06711056,.00583715)))); }
void main(){
  bool piso=vD.y>2.5&&vD.y<5.5,mo=vD.z>=0.||(vD.y>7.5&&vD.y<8.5); float t=(mo?PATIO:turno(vP,piso))+.16,hecho=smoothstep(0.,1.,(tie.y-t-.42*grano(gl_FragCoord.xy/max(1.,px.z*.75)))/.36); if(hecho<=.02) discard;
  float s=1.,q=.62+.38*vN.z; if(vH.z>0.){ vec2 l=textureLod(hojaLuz,(vH.xy+.5+vQ*(vH.zw-1.))/vec2(textureSize(hojaLuz,0)),0.).rg; s=l.r; q=l.g; } float nl=max(dot(vN,sol.xyz),0.),e=lejos(vP.xy); int id=int(vD.w+.5); vec3 b=vD.w<0.?sue[0].rgb:pal[id].rgb,c;
  if(cristal>.5){ // vidrio: refleja el cielo y deja ver el interior
    float re=.5+.5*sin(vP.x*.55+vP.y*.42+vP.z*.75),a=mix(.20,.44,vQ.y)*mix(1.,.60,aj.z)*hecho+.10*re*hecho; c=mix(mix(b*.72,cie[1].rgb*1.15,.45),hoja.rgb,.10*re+.10*vQ.y); sale=vec4(c*a,a); return; }
  if(piso){ float so=1.-clamp(s*nl/.616,0.,1.); so=clamp(so*.86+(1.-q)*.34,0.,1.); c=patio(length(vP.xy-ojo.xy)); c=mix(c,c*som.a*mix(vec3(1.),som.rgb/max(som.r,max(som.g,som.b)),.55),so); if(id==17) c=mix(c,ray.rgb,.75); float a=e*hecho; sale=vec4(c*a,a); return; }
  if(id==1||id==14||(mo&&id==12)){ // lámina: nervaduras finas que toman la luz
    vec3 m=abs(vE); float u=m.x>m.y?vL.y:vL.x,pa=mo?.62:.30,gu=fwidth(u)/pa; if(m.z<.5){ float o=cos(u/pa*6.2832)*smoothstep(.45,.16,gu); nl*=1.+.13*o; q*=1.+.07*o; } }
  c=alumbra(b,s,nl,q); if(!mo&&vD.y<1.5&&abs(vN.z)<.5) c*=mix(.93,1.03,clamp(vP.z/13.,0.,1.))*(1.-.20*exp(-max(vP.z,0.)/1.1)); bool dentro=id==9||id==19||id==15||(id==12&&vD.y>5.5&&vD.y<6.5&&vN.z<.5); if(dentro) c=mix(c,b*mix(vec3(1.),vec3(1.10,.94,.70),.6)*mix(.72,1.12,q),aj.z*.92);
  c=min(c*(1.+.10*luz(vP)),1.); sale=vec4(c*hecho,hecho);
}`;
// el fondo: cielo con las nubes grabadas, sierra lejana y terreno
export const VC = `void main(){ vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.; gl_Position=vec4(q,0.,1.); }`;
export const FC = COMUN + `
uniform sampler2D nubes; uniform sampler2D sierra; out vec4 sale;
float grano(vec2 p){ return fract(52.9829189*fract(dot(floor(p),vec2(.06711056,.00583715)))); }
float ruido2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); float a=grano(i),b=grano(i+vec2(1.,0.)),c=grano(i+vec2(0.,1.)),d=grano(i+vec2(1.,1.)); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
// hoja de nubes: x luz, y cuánto tapa. La hoja mide el ancho de la pantalla y se apoya en el horizonte
vec2 lee(vec2 u,float l){ float ar=smoothstep(1.,.90,u.y); u.x=clamp(u.x,.001,.999); float y=1.-clamp(u.y,.002,.998); return vec2(textureLod(nubes,vec2(u.x,y*.5),l).r,textureLod(nubes,vec2(u.x,.5+y*.5),l).r*ar); }
// las nubes avanzan despacio y sin cortes: dos copias desfasadas que se turnan
vec3 nube(vec2 u,float l){ float a=fract(tie.w),b=fract(tie.w+.5),w=1.-abs(2.*a-1.); w=w*w*(3.-2.*w); float v=nav2.x; vec2 A=lee(u-vec2((a-.5)*v,0.),l),B=lee(u-vec2((b-.5)*v,0.),l); return vec3(mix(B.x*B.y,A.x*A.y,w),mix(B.y,A.y,w),0.); }
float trazo(float c,float g,float w){ float d=abs(fract(c)-.5),k=min(w,.96)*.5; return clamp((k-d)/g+.5,0.,1.)*smoothstep(0.,.9*g,k); }
void main(){
  vec2 f=gl_FragCoord.xy; vec4 P=iVP*vec4(f/px.xy*2.-1.,1.,1.); vec3 d=normalize(P.xyz/P.w-ojo.xyz); float y=f.y-hor.x,h=y/hor.y; vec3 c;
  if(y>=-1.){
    c=cielo(h); vec2 u=vec2(f.x/px.x,h); vec3 n=nube(u,0.),m=nube(u,3.5); vec2 q=(f/px.xy-lib.xy)/lib.zw; float li=nav2.y<.1?smoothstep(.98,1.32,pow(dot(q*q,q*q),.25)):smoothstep(.55,1.25,length(q)); li=mix(nav2.y,1.,li);
    float ta=n.y*li,lu=n.y>.004?n.x/n.y:0.; // luz propia de la nube
    // el buril entra por la izquierda y las líneas engruesan detrás de él
    float va=smoothstep(0.,.34,gra.y*1.5-f.x/px.x*.9-.16*(1.-h)+.05*sin(f.y/px.z*.05))*gra.x;
    // líneas: corren parejas y se levantan con el volumen de la nube, así se lee el relieve
    float sp=hor.w,ond=1.6*sin(f.x/px.x*9.+h*3.)+.9*sin(f.x/px.x*23.-h*7.+1.),cu=(f.y+px.z*ond*1.7)/sp+m.x*2.2+n.x*.6+1.5*m.y*(ruido2(f/px.z*vec2(.030,.022))-.5); float g=max(length(vec2(dFdx(cu),dFdy(cu))),1e-4); g=min(g,.9);
    float cor=ruido2(vec2(f.x/px.z*.055+floor(cu)*7.3,floor(cu)*1.7)),to=clamp((.09+.86*pow(lu,1.6))*smoothstep(0.,.85,ta),0.,1.),gr=trazo(cu,g,min(to,.78)*va)*smoothstep(-.10,.16,to-.42*cor*(1.-smoothstep(.35,.9,ta)));
    // las sombras de la nube llevan una segunda línea, oscura, entre las claras
    float os=ta*smoothstep(.72,.20,lu)*smoothstep(.35,.9,n.y),g2=trazo(cu+.5,g,os*.55*va);
    // cielo: rayado muy fino que se cierra hacia arriba
    float cf=f.y/sp,gf=1./sp,ra=trazo(cf,gf,(.12+.26*h)*va*(1.-smoothstep(.0,.25,n.y)))*gra.z*li*smoothstep(0.,.12,h);
    vec3 velo=mix(c,nub[0].rgb,(.05+.30*smoothstep(.55,1.,lu))*ta*va*smoothstep(.05,.30,n.y)); c=mix(velo,cie[0].rgb*.86,ra); c=mix(c,nub[1].rgb,g2*.85); c=mix(c,nub[0].rgb,gr*nub[0].a);
    // sierra
    vec2 v=vec2(.5+(f.x/px.x-.5)*nav2.w,1.-clamp(y/hor.z,0.,1.)); if(y<hor.z){ float a=textureLod(sierra,vec2(v.x,(1.+v.y)/3.),0.).r; if(a>.02){ float l=textureLod(sierra,vec2(v.x,v.y/3.),.6).r,z=textureLod(sierra,vec2(v.x,(2.+v.y)/3.),0.).r/max(a,.3); vec3 k=mix(mon[0].rgb,mon[1].rgb,smoothstep(.05,1.,z)); k+=mon[2].rgb*(l-.42)*mix(.95,.42,z); k=mix(k,cie[2].rgb,.62*exp(-y/hor.z*7.)); c=mix(c,k,a); } }
  } else {
    float di=-ojo.z/min(d.z,-1e-4); vec2 s=ojo.xy+d.xy*di; float le=length(d.xy)*di; c=suelo(le); // campo abierto: parcelas y pasto, cada vez más parejo a lo lejos
    vec2 w=vec2(s.x*.42-s.y*.91,s.x*.91+s.y*.42); float lo=floor(w.y/150.+.37*floor(w.x/210.)),pr=grano(vec2(floor(w.x/210.)+9.,lo+5.)),su=cos(w.x*(pr>.5?1.35:1.05)),fs=fwidth(w.x)*1.35/6.2832; c*=.93+.13*mix(.5,pr,smoothstep(110.,230.,le))+.075*su*smoothstep(.42,.10,fs)*smoothstep(90.,210.,le)+.05*(ruido2(s*.35)-.5)*exp(-le*.008); c=mix(c,cie[2].rgb,nav2.z*exp(y/(26.*px.z)));
    float cl=textureLod(nubes,vec2(fract(s.x*.0016+tie.w*nav2.x*1.4+.2),.5+.5*fract(s.y*.0031+.37)),5.5).r; c*=1.-.10*cl*smoothstep(900.,120.,di);
  }
  c+=(grano(f)-.5)/255.; sale=vec4(c,1.);
}`;
// sombra de los vehículos: su silueta aplastada sobre el piso, en dirección del sol. Se mezcla quedándose con lo más oscuro, así las piezas encimadas no la doblan
export const VS = COMUN + `
layout(location=0) in vec3 aO; layout(location=1) in vec3 aU; layout(location=2) in vec3 aV; layout(location=3) in vec4 aD; out vec3 vP;
void main(){ if(aD.z<0.){ gl_Position=vec4(2.,2.,2.,1.); vP=vec3(0.); return; } int i=int(aD.z+.5); vec4 a=mov[i*3],b=mov[i*3+1],c=mov[i*3+2]; int k=gl_VertexID; vec2 q=vec2(k&1,k>>1); if(aD.x>3.5&&aD.x<4.5&&k==3) q=vec2(1.,0.); vec4 L=vec4(aO+aU*q.x+aV*q.y,1.); vec3 p=vec3(dot(a,L),dot(b,L),dot(c,L)); float vi=min(vis[i>>2][i&3],1.)*step(.12,lejos(p.xy))*step(PATIO+.3,tie.y); vec2 s=p.xy-sol.xy*max(p.z-.05,0.)/sol.z; float h=rampa(s); s=p.xy-sol.xy*max(p.z-h-.05,0.)/sol.z; h=rampa(s); vP=vec3(s,h+.06); gl_Position=vi<=.5?vec4(2.,2.,2.,1.):VP*vec4(vP,1.); gl_Position.z-=.00025*gl_Position.w; }`;
export const FS = COMUN + `in vec3 vP; out vec4 sale; void main(){ float d=length(vP.xy-ojo.xy),e=lejos(vP.xy); vec3 c=patio(d); sale=vec4(mix(c,c*som.a*mix(vec3(1.),som.rgb/max(som.r,max(som.g,som.b)),.55),.90*e),1.); }`;
export const VL = COMUN + `
layout(location=0) in vec3 aO; layout(location=1) in vec3 aU; layout(location=2) in vec3 aV; layout(location=3) in vec4 aD; out vec2 vQ; out vec3 vP; flat out float vT; flat out float vF; flat out float vM;
void main(){ vec3 O=aO,U=aU,V=aV; float vi=1.; vM=aD.z; if(aD.z>=0.){ int i=int(aD.z+.5); vec4 a=mov[i*3],b=mov[i*3+1],c=mov[i*3+2]; O=vec3(dot(a,vec4(O,1.)),dot(b,vec4(O,1.)),dot(c,vec4(O,1.))); U=vec3(dot(a.xyz,U),dot(b.xyz,U),dot(c.xyz,U)); V=vec3(dot(a.xyz,V),dot(b.xyz,V),dot(c.xyz,V)); vi=min(1.,vis[i>>2][i&3])*smoothstep(.1,.4,lejos(O.xy)); } int k=gl_VertexID; vec2 q=vec2(k&1,k>>1); vQ=vec2(q.x,1.-q.y); vT=aD.z<0.?1.-aj.w:aD.x; vF=vi; vec3 p=O+U*q.x+V*q.y; vP=p; bool es=dot(cross(U,V),ojo.xyz-p)<=0.; gl_Position=vi<=.01||es?vec4(2.,2.,2.,1.):VP*vec4(p,1.); gl_Position.z-=.0012*gl_Position.w; }`;
export const FL = COMUN + `in vec2 vQ; in vec3 vP; flat in float vT; flat in float vF; flat in float vM; uniform sampler2D marca; out vec4 sale; void main(){ float t=(vM>=0.?PATIO:turno(vP,false))+.45,a=texture(marca,vQ,-.6).a*vF*smoothstep(0.,.5,tie.y-t); if(a<.01) discard; sale=vec4((vT>.5?tinta.rgb:hoja.rgb)*a,a); }`;
