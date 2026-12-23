// Programas de «Qué hacemos»: partículas de cada lote (se forman desde la corriente y se transforman en otro lote), lo que se mueve, la corriente, el cuerpo que tapa y el símbolo
export const NT = 12, CAMPOS = [["VP", "mat4"], ["VPb", "mat4"], ["px", "vec4"], ["tie", "vec4"], ["tinta", "vec4"], ["pag", "vec4"], ["hoja", "vec4"], ["aj", "vec4"], ["gen", "vec4"], ["sol", "vec4"], ["ojo", "vec4"], ["vien", "vec4"], ["hil", "vec4", 2], ["lug", "vec4"], ["txt", "vec4", NT], ["mov", "vec4", 120], ["vis", "vec4", 10], ["vel", "vec4", 10]];
// px: ancho y alto reales, dpr, radio (px reales) · tie: segundos, avance de la formación, avance de la transformación, 1 si se lo lleva la corriente
// aj: polvo de las orillas, onda, lugar de la onda, blanco del cuerpo · gen: rampas (1 = sí), lo que se mueve (0 a 1), escala de lo que se mueve, avance de la corriente
// hil[0]: primer hilo, cuántos, inicio de la pasada, — · hil[1]: x izquierda y derecha de la pasada, y arriba y abajo de la banda · lug: el cuadro del dibujo en px
const COMUN = `
uint rev(uint v){ uint s=v*747796405u+2891336453u; uint w=((s>>((s>>28u)+4u))^s)*277803737u; return (w>>22u)^w; }
vec4 azar4(uint i){ uint a=rev(i),b=rev(a); return vec4(a&65535u,a>>16,b&65535u,b>>16)/65535.; }
vec3 flu(vec3 p,float t){ return vec3(sin(p.y*.21+t)+sin(p.z*.33-t*.7+1.7),sin(p.z*.19+t*.8+.4)+sin(p.x*.27+t*.6),sin(p.x*.23-t*.9+2.1)+sin(p.y*.29+t*.5))*.5; }
vec2 rizo(vec2 p,float t){ return vec2(sin(p.y*.021+t*.9)+sin(p.y*.047-p.x*.013+t*.6+1.3),sin(p.x*.019-t*.8+.7)+sin(p.x*.041+p.y*.017+t*.5))*.5; }
float libre(vec2 q){ float f=1.; for(int i=0;i<${NT};i++){ vec4 b=txt[i]; if(b.z<=0.) break; vec2 d=max(abs(q-b.xy)-b.zw,0.); f*=smoothstep(0.,1.,length(d*vec2(.6,1.))/72.); } return f; }
vec2 pant(vec4 c){ return vec2(c.x/c.w*.5+.5,.5-c.y/c.w*.5)*px.xy/px.z; }
void punto(vec2 q,float z,float r,float a,out float vR,out float vA){ if(r<=.02||a<=.01){ gl_Position=vec4(2.,2.,2.,1.); gl_PointSize=1.; vR=0.; vA=0.; return; } if(r<.5){ a*=r/.5; r=.5; } vec2 n=q*px.z/px.xy; gl_Position=vec4(n.x*2.-1.,1.-n.y*2.,z,1.); gl_PointSize=ceil(r*2.+1.5); vR=r; vA=a; }
`;
export { COMUN }; export const FP = `flat in float vR; flat in float vA; out vec4 sale; void main(){ float s=ceil(vR*2.+1.5), d=length(gl_PointCoord-.5)*s; float a=clamp(vR-d+.5,0.,1.)*vA; if(a<.01) discard; sale=vec4(tinta.rgb*a,a); }`;
export const VIA = `uniform sampler2D vias; vec2 via(int l,float u){ float n=float(textureSize(vias,0).x-1),s=clamp(u,0.,1.)*n,i=floor(s); return mix(texelFetch(vias,ivec2(int(i),l),0).xy,texelFetch(vias,ivec2(min(int(i)+1,int(n)),l),0).xy,s-i); }`;
export const VN = COMUN + VIA + `
layout(location=0) in vec3 aP; layout(location=1) in vec4 aK; layout(location=2) in vec3 bP; layout(location=3) in vec4 bK; flat out float vR; flat out float vA;
float tam(vec4 k,vec4 z){ return px.w*(.88+.24*z.w)*k.z/128.*(k.w>.5&&k.w<1.5?.92:1.); }
// líneas que viven: el lindero se enciende dando la vuelta al lote y el trazo de la nave por hacer se dibuja solo
float viva(vec3 h,vec4 k,float t){ if(k.w<2.5) return 1.; if(k.w<3.5){ float s=h.x*.5+h.y*.31,f=fract(s*.021-t*.24); return .8+1.15*smoothstep(.72,.97,f)*smoothstep(1.,.985,f); } float c=fract(t/9.),lv=smoothstep(.02,.42,c)*34.-2.; return smoothstep(0.,1.5,lv-h.z*2.1-(h.y+25.)*.35-(h.x-43.)*.22)*smoothstep(1.,.93,c)*1.05; }
void main(){
  float t=tie.x,te=tie.y,mo=tie.z,gr=aK.y; vec4 z=azar4(uint(gl_VertexID)); int e=int(aK.x+.5); vec3 n=vec3(0.); n[e>>1]=(e&1)==1?-1.:1.; vec3 h=aP,p=h; bool linea=aK.w>.5&&aK.w<1.5,copa=aK.w>1.5&&aK.w<2.5,nave=gr<2.5||gr>5.5,fuera=false; float r=tam(aK,z)*viva(h,aK,t),a=.96;
  if(copa) p+=vec3(sin(t*.9+h.x*.35)*.06,sin(t*.7+h.y*.3)*.05,0.);
  // una onda recorre el lote: el tono sube, un poco de polvo se levanta y se vuelve a asentar
  float fr=smoothstep(7.,0.,abs(h.x*.62-h.y*.5+h.z*.5-aj.z))*aj.y; if(fr>0.){ float s=gr>7.5&&gr<8.5?.06:nave?1.:.10,l=z.x*z.x*z.x*z.x; p+=(n*(.05+1.3*l)+vec3(0.,0.,2.*l*z.y)+vien.xyz*8.*l*z.w+flu(h*.4,t*1.1)*1.4*l)*fr*s; r*=1.+(linea?.08:.15)*fr*s; fuera=l>.25; }
  // de las orillas se desprende polvo en hebras y vuelve a nacer en su sitio
  float ha=aj.x*(gr<1.5?.04:gr<2.5?.05:gr>5.5&&gr<6.5?.03:.008)*(linea&&nave?1.5:1.)*(h.z>5.?1.4:.7); if(z.x<ha){ float T=5.+4.*z.y,f=fract(t/T+z.z),q=f*f; p+=n*f*(.4+1.2*z.w)+vien.xyz*q*vien.w*(.35+.65*z.w)+flu(h*.33+vec3(floor(z.y*4.)),t*.5)*f*1.8+vec3(0.,0.,f*(.6+1.2*z.y)); r*=smoothstep(0.,.08,f)*(1.-f*.6); a*=1.-q; fuera=true; }
  vec4 c=VP*vec4(p,1.); vec2 q=pant(c); float zz=c.z/c.w-.00042,av=1.;
  // el lote se transforma en otro: cada partícula deja su lugar, sube con el aire en un remolino suave y baja a su lugar nuevo
  if(mo>0.){ vec2 qb=pant(VPb*vec4(bP,1.)),m=lug.xy+lug.zw*.5; float o=clamp(((q.x+qb.x)*.5-lug.x)/lug.z*.74+(q.y+qb.y-lug.y*2.)/lug.w*.08+z.x*.18,0.,1.),k=clamp(mo*2.5-o*1.5,0.,1.),s=k*k*k*(k*(k*6.-15.)+10.),g=sin(3.14159*k),es=lug.z/900.; vec2 d=qb-q; q=mix(q,qb,s)+vec2(-d.y,d.x)*.16*g*(z.y-.35)+rizo(q*.9+floor(z.z*3.)*70.,t*1.3)*g*(34.+66.*z.w*z.w)*es+vec2(26.,-58.)*g*es*(.25+z.y*z.y); r=mix(r,tam(bK,z)*viva(bP,bK,t),smoothstep(.15,.85,k))*(1.-.18*g); a*=1.-.25*g; if(k>0.&&k<1.) fuera=true; }
  // la corriente lo arma: la partícula viene por un hilo que baja desde la portada, pasa por el lote y ahí se queda
  if(te<3.4){
    bool va=tie.w>.5; float di=clamp((q.x-lug.x)/lug.z,0.,1.),eta=gr<1.5?.30+.03*h.z:gr<2.5?.86:gr<3.5?0.:gr<4.5?(copa?.45:.06):gr<5.5?.03:gr<6.5?.44+.03*h.z:.34+.02*h.z,o=mix(va?1.-di:di,eta,.55),k=clamp((te-.12-1.5*clamp(o,0.,1.)-.3*z.x)/1.3,0.,1.),ek=1.-k,sg=va?1.:-1.;
    float li=clamp(floor(clamp((q.y-hil[1].z)/(hil[1].w-hil[1].z),0.,1.)*(hil[0].y-1.)+(z.y-.5)*9.+.5),0.,hil[0].y-1.),up=hil[0].z+(1.-hil[0].z)*(q.x-hil[1].x)/(hil[1].y-hil[1].x)+sg*(ek*.20+ek*ek*(va?.25:.42));
    vec2 s=via(int(hil[0].x+li+.5),up)+rizo(q*.6+z.xy*40.,t)*(3.+9.*z.z*z.z); float w=smoothstep(.34,1.,k); q=mix(s,q,w*w*(3.-2.*w)); av=smoothstep(0.,.16,k)*(.5+.5*w)*step(0.,up)*step(up,1.); r*=.84+.16*w; if(k<1.) fuera=true;
  }
  if(fuera){ zz=-.98; a*=libre(q); } punto(q,zz,r,a*av,vR,vA);
}`;
export const VM = COMUN + `
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec3 aT; uniform float sombra; flat out float vR; flat out float vA;
float rampa(vec2 p){ if(gen.x<.5||p.y<-17.||p.y>0.||p.x<11.||p.x>53.) return 0.; float q=mod(p.x-8.,12.); if(q<3.1||q>8.9) return 0.; float t=clamp((p.y+17.)/11.8,0.,1.); return -1.2*t*t*(3.-2.*t); }
void nada(){ punto(vec2(0.),0.,0.,0.,vR,vA); }
void main(){
  int i=int(aT.z); float turno=fract(aT.z)/.98; vec4 a=mov[i*3],b=mov[i*3+1],c=mov[i*3+2]; vec3 p=vec3(dot(a,vec4(aP,1.)),dot(b,vec4(aP,1.)),dot(c,vec4(aP,1.))),n=normalize(vec3(dot(a.xyz,aN),dot(b.xyz,aN),dot(c.xyz,aN))+1e-6); vec4 z=azar4(uint(gl_VertexID)+7919u); float vi=vis[i>>2][i&3],ve=vel[i>>2][i&3],r=px.w*(.88+.24*z.w),al=.96,es=gen.z;
  float g=clamp(gen.y*1.6-.6*z.x,0.,1.); if(vi<=0.||z.y>vi||g<=0.){ nada(); return; } float eg=1.-g; bool polvo=false;
  if(sombra>.5){ float cs=dot(n,sol.xyz)/sol.z; if(aT.x>1.5||cs<=0.||turno*aT.y>.29*min(cs,1.1)){ nada(); return; } vec2 q=p.xy-sol.xy*(p.z-.05)/sol.z; float s=rampa(q); q=p.xy-sol.xy*(p.z-s-.05)/sol.z; s=rampa(q); if(p.z<s+.12*es||q.x<-4.||q.y<-38.||q.x>62.||q.y>26.){ nada(); return; } p=vec3(q,s+.05); al*=g; }
  else {
    if(abs(ve)>.6&&aP.z<.55&&z.w>.76){ float f=fract(tie.x*(.7+.5*z.x)+z.z); vec3 d=normalize(vec3(a.y,b.y,c.y)); p+=(-d*sign(ve)*f*min(abs(ve),6.)*(.4+.6*z.x)+vec3(0.,0.,f*(.15+.8*z.y))+flu(p*.8,tie.x*.8)*f*.4)*es; al*=(1.-f)*.8; r*=.85; polvo=true; }
    else { if(dot(n,ojo.xyz-p)<=0.){ nada(); return; } float t=aT.x; if(t<1.5){ float E=min(1.,.94*max(dot(n,sol.xyz),0.)/.616*.72+.42*(.62+.38*n.z)),w=.52*pow((1.-E)*.62,1.2),to=min(.955,1.-(1.-t)*(1.-w)),de=-log(1.-to); if(turno*aT.y>de){ nada(); return; } } else r*=.92; }
    p+=(vien.xyz*(1.5+6.*z.y*z.y)+vec3(0.,0.,1.6*z.z*z.z)+flu(p*.3,tie.x)*.6)*eg*eg; al*=smoothstep(.05,.8,g);
  }
  vec4 q=VP*vec4(p,1.); punto(pant(q),q.z/q.w-(sombra>.5?.0002:polvo?.0006:.0005),r,al,vR,vA);
}`;
// la corriente: hilos finos que bajan de la portada, dan la vuelta y pasan por los lotes; parte va por detrás de los dibujos y parte por delante
export const VC = COMUN + VIA + `
layout(location=0) in vec4 aA; layout(location=1) in vec4 aB; uniform float frente; flat out float vR; flat out float vA;
void main(){
  if((aB.y>.5)!=(frente>.5)){ punto(vec2(0.),0.,0.,0.,vR,vA); return; } float t=tie.x; int l=int(aA.x+.5); vec4 z=azar4(uint(gl_VertexID)+104729u); float u=fract(aA.y+t*aA.z); vec2 a=via(l,u),b=via(l,min(1.,u+.006)),d=normalize(b-a+1e-4),q=a+vec2(-d.y,d.x)*aB.x*(.4+1.1*(.5+.5*sin(u*19.+aA.x*1.7+t*.5)))+rizo(a*.5,t*.6)*7.;
  float al=aB.z*smoothstep(1.,.93,u)*smoothstep(0.,.05,u)*smoothstep(gen.w,gen.w-.10,u)*(1.+2.4*smoothstep(gen.w-.4,gen.w-.05,u)*step(gen.w,1.2)*smoothstep(1.2,.7,gen.w)); punto(q,0.,px.w*aB.w*(.8+.4*z.w),min(1.,al)*libre(q),vR,vA);
}`;
const MOV = `float vi=1.; if(aD.z>=0.){ int i=int(aD.z+.5); vec4 a=mov[i*3],b=mov[i*3+1],c=mov[i*3+2]; O=vec3(dot(a,vec4(O,1.)),dot(b,vec4(O,1.)),dot(c,vec4(O,1.))); U=vec3(dot(a.xyz,U),dot(b.xyz,U),dot(c.xyz,U)); V=vec3(dot(a.xyz,V),dot(b.xyz,V),dot(c.xyz,V)); vi=vis[i>>2][i&3]*step(.75,gen.y); }`;
export const VB = `
layout(location=0) in vec3 aO; layout(location=1) in vec3 aU; layout(location=2) in vec3 aV; layout(location=3) in vec4 aD; flat out vec4 vD; flat out vec3 vN;
void main(){ vec3 O=aO,U=aU,V=aV; ${MOV} int k=gl_VertexID; vec2 q=vec2(k&1,k>>1); if(aD.x>3.5&&aD.x<4.5&&k==3) q=vec2(1.,0.); vD=aD; vN=normalize(cross(U,V)); gl_Position=vi<=.5?vec4(2.,2.,2.,1.):VP*vec4(O+U*q.x+V*q.y,1.); }`;
export const FB = `flat in vec4 vD; flat in vec3 vN; out vec4 sale; void main(){ bool piso=vD.y>2.5&&vD.y<5.5; float l=piso?0.:clamp(dot(vN,sol.xyz)*.9+.35,0.,1.)*(vD.w>.5?.45:1.),k=aj.w; sale=vec4(mix(mix(pag.rgb,hoja.rgb,l*.75*k),tinta.rgb,vD.x>.5&&vD.x<1.5&&vD.w>.98?k*k:0.),1.); }`;
export const VL = `
layout(location=0) in vec3 aO; layout(location=1) in vec3 aU; layout(location=2) in vec3 aV; layout(location=3) in vec4 aD; out vec2 vQ; flat out float vT; flat out float vF;
void main(){ vec3 O=aO,U=aU,V=aV; ${MOV} int k=gl_VertexID; vec2 q=vec2(k&1,k>>1); vQ=vec2(q.x,1.-q.y); vT=aD.x; vF=vi*smoothstep(.35,1.,aj.w); vec3 p=O+U*q.x+V*q.y; bool es=dot(cross(U,V),ojo.xyz-p)<=0.; gl_Position=vF<=.01||es?vec4(2.,2.,2.,1.):VP*vec4(p,1.); gl_Position.z-=.0006*gl_Position.w; }`;
export const FL = `in vec2 vQ; flat in float vT; flat in float vF; uniform sampler2D marca; out vec4 sale; float az(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); } void main(){ float a=texture(marca,vQ,-.6).a; if(vF<.99) a*=step(az(floor(gl_FragCoord.xy/2.)),vF); if(a<.01) discard; sale=vec4((vT>.5?tinta.rgb:hoja.rgb)*a,a); }`;
