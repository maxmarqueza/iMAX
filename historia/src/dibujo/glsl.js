// Programas del dibujo a color: el color de cada superficie, los puntos que lo forman, los que van con cada vehículo, el vidrio y el logo. Todo aparece porque llegan partículas; ya armado, nada flota
export const CAMPOS = [["VP", "mat4"], ["px", "vec4"], ["tie", "vec4"], ["tinta", "vec4"], ["pag", "vec4"], ["hoja", "vec4"], ["sol", "vec4"], ["ojo", "vec4"], ["des", "vec4"], ["ran", "vec4"], ["bar", "vec4"], ["aj", "vec4"], ["gra", "vec4"], ["pal", "vec4", 22], ["mov", "vec4", 144], ["vis", "vec4", 12]];
// gra: lugar y fuerza del brillo que recorre las líneas, estilo de la línea
// px: ancho y alto reales, dpr, radio del punto · tie: segundos, reloj de la construcción, dónde acaba el texto (px reales), sombra neutra (1) o azulada (0) · des: óvalo donde el piso se desvanece · ran: rampas (corrimiento, último metro)
// bar: luz que recorre la nave (dirección y lugar) · aj: fuerza de esa luz, grueso de línea, separación del grabado (px reales; 0 sin grabado), logo claro (1) u oscuro (0) · pal: color de cada pieza
export const COMUN = `
uint rev(uint v){ uint s=v*747796405u+2891336453u; uint w=((s>>((s>>28u)+4u))^s)*277803737u; return (w>>22u)^w; }
vec4 azar4(uint i){ uint a=rev(i),b=rev(a); return vec4(a&65535u,a>>16,b&65535u,b>>16)/65535.; }
float rampa(vec2 p){ float x=p.x-ran.y,q=x-floor(x/12.)*12.; if(x<12.||x>ran.z||q<.25||q>6.03||p.y<-3.2||p.y>13.8) return 0.; float t=clamp((p.y+3.2)/11.8,0.,1.); return -1.2*t*t*(3.-2.*t); }
float lejos(vec2 p){ vec2 d=(p-des.xy)/des.zw; return smoothstep(1.,.74,length(d)); }
float luz(vec3 p){ float d=(dot(p,bar.xyz)-bar.w); return aj.x*(d<0.?exp(d*.16):exp(-d*d*.10)); }
// a qué segundo llega cada punto del dibujo: la planta, luego la nave de un lado al otro y de abajo hacia arriba, y al final el patio
float turno(vec3 p,bool piso){ return piso?1.5+1.2*clamp(length((p.xy-vec2(36.,20.))*vec2(1.,1.15))/90.,0.,1.):2.2+2.7*clamp((p.x+3.)/78.,0.,1.)+1.5*clamp(p.z/13.4,0.,1.); }
const float PATIO=6.1;
// cuánto dura el viaje de cada punto: unos salen mucho antes que otros, así desde el primer instante se ve la nube completa
float viaja(float a){ return mix(1.7,5.2,a*a); }
// por dónde corre la línea del grabado en cada cara: techo (0), costado (1), frente (2)
float surco(vec3 p,int ax){ if(gra.z<.5) return ax==0?p.y:p.z; if(gra.z<1.5) return ax==0?p.y+.42*sin(p.x*.15+.6):p.z+.34*sin((ax==1?p.y:p.x)*.19+.8); return ax==0?p.y*.86+p.x*.5:p.z*.80+(ax==1?p.y:-p.x)*.60; }
// lleva un punto a la línea del grabado que le toca (la misma cuenta que buril, hecha con la proyección)
vec2 enPx(vec3 p){ vec4 c=VP*vec4(p,1.); return c.xy/c.w*.5*px.xy; }
vec3 alineado(vec3 p,int ax,float a){ vec3 n=ax==0?vec3(.5,.86,0.):ax==1?vec3(0.,.60,.80):vec3(-.60,0.,.80),l=ax==0?vec3(.86,-.5,0.):ax==1?vec3(0.,.80,-.60):vec3(.80,0.,.60); vec2 o=enPx(p),sn=(enPx(p+n*.1)-o)*10.,sl=(enPx(p+l*.1)-o)*10.; float g=length(sl)/max(abs(sn.x*sl.y-sn.y*sl.x),1e-4),P=.5*exp2(floor(log2(max(aj.z*g/.5,1e-5)))),u=surco(p,ax); return p+n*((floor(u/P)+.5+(a-.5)*.34)*P-u); }
vec3 tinte(vec3 c){ return mix(c*c*.62,tinta.rgb,.42); }
`;
const PUNTO = `
void punto(vec4 c,float r,float a,vec3 k){ vC=k; if(r<=.02||a<=.01||c.w<1.){ gl_Position=vec4(2.,2.,2.,1.); gl_PointSize=1.; vR=0.; vA=0.; return; } if(r<.5){ a*=r/.5; r=.5; } gl_Position=c; gl_PointSize=ceil(r*2.+1.5); vR=r; vA=a; }
void nada(){ punto(vec4(2.),0.,0.,vec3(0.)); }
// el viaje: corren a lo largo del terreno en renglones finos y parejos, y se curvan hacia su lugar. e: 1 al salir, 0 al llegar
vec3 viaje(vec3 p,vec4 z,vec4 y,float s){ float e=1.-s,dir=(z.y<.80?sign(p.x-35.9):-sign(p.x-35.9)),largo=mix(40.,112.,z.z),x=largo*pow(e,1.75),baja=1.-smoothstep(.34,.96,s); vec2 h=vec2((floor(p.y/6.+z.w)+.5)*6.,(floor(p.z/2.2+z.w*.9)+1.)*2.2); h.y+=.38*sin((p.x+dir*x)*.055+h.x*.9); p.x+=dir*x; p.yz=mix(p.yz,h+(y.x-.5)*vec2(.5,.14),baja); return p; }
float asoma(vec4 c,float s){ float y=(1.-c.y/c.w)*.5*px.y; return s>=1.?1.:smoothstep(0.,.16,s)*mix(.62,1.,s)*smoothstep(0.,.7,tie.y)*smoothstep(tie.z-14.*px.z,tie.z+30.*px.z,y); }
`;
export const FP = `flat in float vR; flat in float vA; flat in vec3 vC; out vec4 sale; void main(){ float s=ceil(vR*2.+1.5), d=length(gl_PointCoord-.5)*s; float a=clamp(vR-d+.5,0.,1.)*vA; if(a<.01) discard; sale=vec4(vC*a,a); }`;
export const VN = COMUN + `
layout(location=0) in vec3 aP; layout(location=1) in vec4 aK; flat out float vR; flat out float vA; flat out vec3 vC;` + PUNTO + `
void main(){
  float gr=aK.y; vec4 z=azar4(uint(gl_VertexID)),y=azar4(uint(gl_VertexID)+40503u); vec3 p=aP; bool linea=aK.w>.5&&aK.w<1.5,piso=gr>2.5&&gr<5.5,movil=gr>7.5&&gr<8.5;
  float t=(movil?PATIO:turno(p,piso))+z.x*.55, du=viaja(y.z), s=clamp((tie.y-t+du)/du,0.,1.); if(s<=0.||tie.y<=0.){ nada(); return; }
  int cod=int(aK.x+.5),ax=cod>>5; vec3 b=pal[cod&31].rgb; vec3 k=linea?mix(tinta.rgb,b*.55,.22):tinte(b); float r=px.w*(.9+.2*z.w)*(linea?aj.y:1.),a=linea?.96:.90;
  if(aj.z>0.&&!linea){ a*=1.-smoothstep(t+.15,t+.75,tie.y); if(!piso&&!movil&&ax<3) p=alineado(p,ax,z.y); }
  float e=lejos(p.xy); if(aj.x>0.&&!piso) r*=1.+(linea?.45:-.25)*luz(p); if(s<1.){ p=viaje(p,z,y,s); r*=mix(1.55,1.12,s); k=mix(tinta.rgb,k,smoothstep(.45,1.,s)); }
  vec4 c=VP*vec4(p,1.); if(c.w<1.){ nada(); return; } c.z-=.00042*c.w; punto(c,r*(.35+.65*e),a*asoma(c,s)*smoothstep(0.,.35,e),k);
}`;
export const VM = COMUN + `
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec3 aT; uniform float sombra; flat out float vR; flat out float vA; flat out vec3 vC;` + PUNTO + `
void main(){
  int i=int(aT.z); float tu=fract(aT.z)/.98; vec4 a=mov[i*3],b=mov[i*3+1],c=mov[i*3+2]; vec3 p=vec3(dot(a,vec4(aP,1.)),dot(b,vec4(aP,1.)),dot(c,vec4(aP,1.))),n=normalize(vec3(dot(a.xyz,aN),dot(b.xyz,aN),dot(c.xyz,aN))+1e-6); vec4 z=azar4(uint(gl_VertexID)+7919u),y=azar4(uint(gl_VertexID)+90001u);
  float vo=vis[i>>2][i&3],t=PATIO+z.x*.8,du=viaja(y.z),s=clamp((tie.y-t+du)/du,0.,1.),r=px.w*(.9+.2*z.w),al=.90; if(s<1.&&z.z>mix(.34,1.,s*s)){ nada(); return; } if(vo<=0.||z.y>min(vo,1.)||s<=0.||tie.y<=0.){ nada(); return; } vec3 co=pal[int(length(aN)-.5)].rgb,k=tinte(co); bool li=aT.x>1.5;
  if(sombra>.5){ float cs=dot(n,sol.xyz)/sol.z; if(vo>1.5||li||cs<=0.||tu*aT.y>.26*min(cs,1.1)){ nada(); return; } vec2 q=p.xy-sol.xy*(p.z-.05)/sol.z; float h=rampa(q); q=p.xy-sol.xy*(p.z-h-.05)/sol.z; if(aj.z>0.) q.y=(floor(q.y/.62)+.5)*.62; h=rampa(q); if(p.z<h+.12){ nada(); return; } p=vec3(q,h+.05); k=mix(tinta.rgb,vec3(.42,.52,.66),.45); }
  else { if(dot(n,ojo.xyz-p)<=0.){ nada(); return; } if(!li){ float E=min(1.,.94*max(dot(n,sol.xyz),0.)/.616*.72+.42*(.62+.38*n.z)),w=.22*pow((1.-E)*.62,1.2),to=min(.6,1.-(1.-aT.x*.5)*(1.-w)),de=-log(1.-to); if(s>=1.&&tu*aT.y>de){ nada(); return; } if(aj.z>0.) al*=1.-smoothstep(t+.15,t+.75,tie.y); } else { r*=aj.y; k=mix(tinta.rgb,co*.55,.22); al=.96; } }
  float e=lejos(p.xy); if(s<1.){ p=viaje(p,z,y,s); r*=mix(1.55,1.12,s); k=mix(tinta.rgb,k,smoothstep(.45,1.,s)); } vec4 q=VP*vec4(p,1.); if(q.w<1.){ nada(); return; } q.z-=(sombra>.5?.0002:.0005)*q.w; punto(q,r*(.35+.65*e),al*asoma(q,s)*smoothstep(0.,.35,e),k);
}`;
// cuerpos: la cara con su color, su sombra calculada y, en la opción grabada, las líneas
export const VB = COMUN + `
layout(location=0) in vec3 aO; layout(location=1) in vec3 aU; layout(location=2) in vec3 aV; layout(location=3) in vec4 aD; layout(location=4) in vec4 aR; out vec3 vP,vL; out vec2 vQ; flat out vec4 vD; flat out vec4 vH; flat out vec3 vN,vE;
void main(){ vec3 O=aO,U=aU,V=aV; float vi=1.; if(aD.z>=0.){ int i=int(aD.z+.5); vec4 a=mov[i*3],b=mov[i*3+1],c=mov[i*3+2]; O=vec3(dot(a,vec4(O,1.)),dot(b,vec4(O,1.)),dot(c,vec4(O,1.))); U=vec3(dot(a.xyz,U),dot(b.xyz,U),dot(c.xyz,U)); V=vec3(dot(a.xyz,V),dot(b.xyz,V),dot(c.xyz,V)); vi=min(vis[i>>2][i&3],1.)*step(.12,lejos(O.xy))*step(PATIO,tie.y); }
  int k=gl_VertexID; vec2 q=vec2(k&1,k>>1); if(aD.x>3.5&&aD.x<4.5&&k==3) q=vec2(1.,0.); vQ=q; vP=O+U*q.x+V*q.y; vL=aO+aU*q.x+aV*q.y; vD=aD; vH=aR; vN=normalize(cross(U,V)); vE=normalize(cross(aU,aV)); gl_Position=vi<=.5?vec4(2.,2.,2.,1.):VP*vec4(vP,1.); }`;
export const FB = COMUN + `
in vec3 vP,vL; in vec2 vQ; flat in vec4 vD; flat in vec4 vH; flat in vec3 vN,vE; uniform sampler2D hojaLuz; uniform float cristal; out vec4 sale;
float grano(vec2 p){ return fract(52.9829189*fract(dot(floor(p),vec2(.06711056,.00583715)))); }
// línea del grabado: separación pareja en pantalla y grueso según la sombra. c: coordenada · b: separación base · w: cuánta tinta (0 a 1)
float pantalla(float c,float w){ float P=aj.z,d=abs(fract(c/P)-.5),k=min(w,.92)*.5; return clamp((k-d)*P+.5,0.,1.)*smoothstep(0.,.5/P,k); }
float buril(float c,float b,float w){ float g=max(length(vec2(dFdx(c),dFdy(c))),1e-5),l=log2(max(aj.z*g/b,1e-5)),n=floor(l),f=l-n,P=b*exp2(n),u=c/P,i=floor(u),im=mod(i,2.)<.5?1.+f:1.-f,d=abs(fract(u)-.5),k=min(w*im,.94)*.5,a=g/P; return clamp((k-d)/a+.5,0.,1.)*smoothstep(0.,.5*a,k); }
void main(){
  bool piso=vD.y>2.5&&vD.y<5.5,mo=vD.z>=0.||(vD.y>7.5&&vD.y<8.5); float hecho=1.,t=(mo?PATIO:turno(vP,piso))+.16; hecho=smoothstep(0.,1.,(tie.y-t-.42*grano(gl_FragCoord.xy/max(1.,px.z*.75)))/.36); if(hecho<=.02) discard;
  float s=1.,q=.62+.38*vN.z; if(vH.z>0.){ vec2 l=textureLod(hojaLuz,(vH.xy+.5+vQ*(vH.zw-1.))/vec2(textureSize(hojaLuz,0)),0.).rg; s=l.r; q=l.g; } float nl=max(dot(vN,sol.xyz),0.),E=min(1.,.94*s*nl/.616*.72+.42*q),e=lejos(vP.xy); vec3 b=vD.w<0.?pag.rgb:pal[int(vD.w+.5)].rgb;
  float som=1.-smoothstep(.10,1.,E); if(piso) som*=e*.92; vec3 sc=mix(vec3(1.),mix(vec3(.63,.715,.81),vec3(.665,.70,.755),piso?0.:tie.w),som*(piso?.60:.78)),c=b*sc; if(!piso) c=min(c*(1.+.07*luz(vP)),1.);
  if(cristal>.5){ float re=.5+.5*sin(vP.x*.55+vP.y*.42+vP.z*.75); float a=mix(.34,.60,vQ.y)*hecho+.10*re*hecho; c=mix(b*mix(.62,1.05,vQ.y),hoja.rgb,.16*re); sale=vec4(c*a,a); if(aj.z>0.){ float i=buril(vL.z+(vL.x+vL.y)*.55,.5,.20+.24*(1.-vQ.y)); sale=vec4(mix(sale.rgb,tinta.rgb*.9,i*.62*hecho),max(sale.a,i*.62*hecho)); } return; }
  if(aj.z>0.){ // grabado: el tono lo hacen las líneas, que engruesan y adelgazan con la luz; en la sombra se cruzan con otras
    if(vL.x<-3.3&&vL.z>.14&&vL.y>2.){ mo=true; piso=false; } vec3 m=abs(vE); int ax=m.z>.6?0:m.x>m.y?1:2; bool nave=!mo&&vD.y<2.5; float lu=dot(b,vec3(.2126,.7152,.0722)),W=ax==1?vL.y:vL.x,u=mo?(ax==0?vL.x:vL.z):surco(vL,ax),v=ax==0?vL.x:vL.z*.80+W*(ax==1?-.60:.60),D;
    if(piso) D=clamp(som*.86,0.,1.); else { D=(1.-lu)*.55+som*.62; if(ax==1&&nave) D+=.16-.34*clamp(vL.y/60.,0.,1.); if(ax==2&&nave) D+=.05+.26*clamp(vL.x/72.,0.,1.); if(ax==0&&nave) D+=.06+.16*clamp((vL.y-14.)/46.,0.,1.); if(ax>0&&nave) D+=.20*smoothstep(10.4,12.4,vL.z)*step(vL.z,12.5)+.12*smoothstep(4.,0.,vL.z); if(mo&&ax>0) D+=.10*(1.-vQ.y); if(mo&&vD.z<0.) D*=.50; int id=int(vD.w+.5); if(id==14) D*=.42; if(id==4) D*=.62; if(id==9||id==19||id==15||(id==12&&vD.y>5.5&&vD.y<6.5)) D*=.34; }
    float q0=dot(vP,bar.xyz)-gra.x,ba=exp(-q0*q0*.010),bb=exp(-(q0+15.)*(q0+15.)*.012); D=clamp(D*(1.-.80*gra.y*ba)+.20*gra.y*bb*(piso?0.:1.),0.,1.);
    if(gra.z>2.5){ u=dot(gl_FragCoord.xy,vec2(.42,.907)); v=dot(gl_FragCoord.xy,vec2(.907,-.42)); }
    float g=gra.z>2.5?pantalla(u,D):buril(u,.5,lu>.42?D*.92:.10+.42*(1.-D)),x=gra.z>2.5?0.:buril(v,.5,max(D-.40,.0)*1.05)*smoothstep(.62,.80,D)*(piso||mo?0.:1.);
    if(lu>.42){ vec3 papel=mix(b,c,.22),ink=mix(tinta.rgb,b*.35,.10); g*=smoothstep(.015,.07,D); c=mix(papel,ink,max(g,x)*(piso?.80:.96)); } else c=mix(c*.92,vec3(.80,.88,.97),g*.80);
  }
  c=mix(pag.rgb,c,hecho); if(piso) c=mix(pag.rgb,c,e); sale=vec4(c,1.);
}`;
export const VL = COMUN + `
layout(location=0) in vec3 aO; layout(location=1) in vec3 aU; layout(location=2) in vec3 aV; layout(location=3) in vec4 aD; out vec2 vQ; out vec3 vP; flat out float vT; flat out float vF; flat out float vM;
void main(){ vec3 O=aO,U=aU,V=aV; float vi=1.; vM=aD.z; if(aD.z>=0.){ int i=int(aD.z+.5); vec4 a=mov[i*3],b=mov[i*3+1],c=mov[i*3+2]; O=vec3(dot(a,vec4(O,1.)),dot(b,vec4(O,1.)),dot(c,vec4(O,1.))); U=vec3(dot(a.xyz,U),dot(b.xyz,U),dot(c.xyz,U)); V=vec3(dot(a.xyz,V),dot(b.xyz,V),dot(c.xyz,V)); vi=min(1.,vis[i>>2][i&3])*smoothstep(.1,.4,lejos(O.xy)); } int k=gl_VertexID; vec2 q=vec2(k&1,k>>1); vQ=vec2(q.x,1.-q.y); vT=aD.z<0.?1.-aj.w:aD.x; vF=vi; vec3 p=O+U*q.x+V*q.y; vP=p; bool es=dot(cross(U,V),ojo.xyz-p)<=0.; gl_Position=vi<=.01||es?vec4(2.,2.,2.,1.):VP*vec4(p,1.); gl_Position.z-=.0012*gl_Position.w; }`;
export const FL = COMUN + `in vec2 vQ; in vec3 vP; flat in float vT; flat in float vF; flat in float vM; uniform sampler2D marca; out vec4 sale; void main(){ float t=(vM>=0.?PATIO:turno(vP,false))+.45,a=texture(marca,vQ,-.6).a*vF*smoothstep(0.,.5,tie.y-t); if(a<.01) discard; sale=vec4((vT>.5?tinta.rgb:hoja.rgb)*a,a); }`;
