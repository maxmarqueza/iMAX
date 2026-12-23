// Programas: el cuerpo invisible que tapa lo de atrás, las partículas de la nave, las que van con cada vehículo, las corrientes y el logo
export const CAMPOS = [["VP", "mat4"], ["px", "vec4"], ["tie", "vec4"], ["tinta", "vec4"], ["pag", "vec4"], ["hoja", "vec4"], ["vent", "vec4"], ["brillo", "vec4"], ["sol", "vec4"], ["ojo", "vec4"], ["txt", "vec4"], ["aj", "vec4"], ["vien", "vec4"], ["cen", "vec4"], ["rut", "vec4"], ["hil", "vec4", 2], ["mov", "vec4", 120], ["vis", "vec4", 10], ["vel", "vec4", 10]];
// px: ancho y alto reales, dpr, radio de la partícula (px reales) · tie: segundos, avance del cuerpo, 1 si la corriente se la lleva, avance de la formación · vent: módulo abierto del techo · brillo: lugar de la onda, parte que viaja en la corriente · aj: polvo de las orillas, onda, cuerpo
// cen: centro de la nave (x, y), inicio y largo de la corriente · hil: primer hilo, cuántos, lado izquierdo y derecho de cada manto · rut: metros recorridos en cada ruta (negativo: apagada)
export const COMUN = `
uint rev(uint v){ uint s=v*747796405u+2891336453u; uint w=((s>>((s>>28u)+4u))^s)*277803737u; return (w>>22u)^w; }
vec4 azar4(uint i){ uint a=rev(i),b=rev(a); return vec4(a&65535u,a>>16,b&65535u,b>>16)/65535.; }
vec3 flu(vec3 p,float t){ return vec3(sin(p.y*.21+t)+sin(p.z*.33-t*.7+1.7),sin(p.z*.19+t*.8+.4)+sin(p.x*.27+t*.6),sin(p.x*.23-t*.9+2.1)+sin(p.y*.29+t*.5))*.5; }
float rampa(vec2 p){ float q=p.x-floor(p.x/12.)*12.; if(p.x<12.||p.x>72.||q<.25||q>6.03||p.y<-3.2||p.y>13.8) return 0.; float t=clamp((p.y+3.2)/11.8,0.,1.); return -1.2*t*t*(3.-2.*t); }
float libre(vec4 c){ vec2 q=vec2(c.x/c.w*.5+.5,.5-c.y/c.w*.5)*px.xy/px.z; vec2 d=max(abs(q-txt.xy)-txt.zw,0.); float me=abs(txt.x*px.z*2./px.x-1.)<.1?smoothstep(txt.y+txt.w*.6,txt.y+txt.w+14.,q.y):1.; return me*smoothstep(0.,1.,length(d*vec2(.55,1.))/(58.*min(1.,px.x/px.z/900.)+22.)); }
void punto(vec4 c,float r,float a,out float vR,out float vA){ if(r<=.02||a<=.01||c.w<1.){ gl_Position=vec4(2.,2.,2.,1.); gl_PointSize=1.; vR=0.; vA=0.; return; } if(r<.5){ a*=r/.5; r=.5; } gl_Position=c; gl_PointSize=ceil(r*2.+1.5); vR=r; vA=a; }
`;
export const FP = `flat in float vR; flat in float vA; out vec4 sale; void main(){ float s=ceil(vR*2.+1.5), d=length(gl_PointCoord-.5)*s; float a=clamp(vR-d+.5,0.,1.)*vA; if(a<.01) discard; sale=vec4(tinta.rgb*a,a); }`;
const VIA = `uniform sampler2D vias; vec4 via(int l,float u){ float n=float(textureSize(vias,0).x-1),s=clamp(u,0.,1.)*n,i=floor(s); return mix(texelFetch(vias,ivec2(int(i),l),0),texelFetch(vias,ivec2(min(int(i)+1,int(n)),l),0),s-i); }`;
// partículas de la nave y el lote
export const VN = COMUN + VIA + `
layout(location=0) in vec3 aP; layout(location=1) in vec4 aK; flat out float vR; flat out float vA;
void main(){
  float t=tie.x,te=tie.w,gr=aK.y; vec4 z=azar4(uint(gl_VertexID)); int e=int(aK.x+.5); vec3 n=vec3(0.); n[e>>1]=(e&1)==1?-1.:1.; vec3 h=aP,p=h; bool linea=aK.w>.5&&aK.w<1.5,copa=aK.w>1.5,nave=gr<2.5||gr>5.5,fuera=false; float r=px.w*(.88+.24*z.w)*aK.z/128.*(linea?.92:1.),a=.96;
  if(copa) p+=vec3(sin(t*.9+h.x*.35)*.06,sin(t*.7+h.y*.3)*.05,0.);
  // techo abierto: el módulo se vuelve polvo y se va con el aire; al cerrar regresa a su lugar
  if(gr>1.5&&gr<2.5){ float d=min(h.x-vent.x,vent.y-h.x),k=smoothstep(-.4,4.6,d-z.x*2.6); if(k>0.){ p+=(vec3(0.,0.,.8+3.4*z.y*z.y)+flu(h*.4,t*.7)*1.3+vien.xyz*(2.+11.*z.z*z.z))*k*k; r*=1.-smoothstep(.3,1.,k); fuera=k>.05; } }
  // una onda recorre la nave: el tono sube, un poco de polvo se levanta y se vuelve a asentar
  float fr=smoothstep(7.,0.,abs(h.x*.62-h.y*.5+h.z*.5-brillo.x))*aj.y; if(fr>0.){ float s=nave?1.:.10,l=z.x*z.x*z.x*z.x; p+=(n*(.05+1.5*l)+vec3(0.,0.,2.2*l*z.y)+vien.xyz*10.*l*z.w+flu(h*.4,t*1.1)*1.6*l)*fr*s; r*=1.+(linea?.08:.15)*fr*s; fuera=fuera||l>.25; }
  // orillas: del filo del techo se desprende polvo en hebras, viaja con el aire y vuelve a nacer en su sitio
  float ha=aj.x*(gr<1.5?.045:gr<2.5?.05:gr>5.5&&gr<6.5?.03:.008)*(linea&&nave?1.6:1.)*(h.z>6.?1.5:.7); if(z.x<ha){ float T=5.+4.*z.y,f=fract(t/T+z.z),q=f*f; p+=n*f*(.4+1.2*z.w)+vien.xyz*q*vien.w*(.35+.65*z.w)+flu(h*.33+vec3(floor(z.y*4.)),t*.5)*f*2.+vec3(0.,0.,f*(.6+1.2*z.y)); r*=smoothstep(0.,.08,f)*(1.-f*.6); a*=1.-q; fuera=true; }
  // la corriente la arma en el orden en que se construye: piso, racks, muros, oficinas y al final el techo
  float av=1.;
  if(te<3.4){
    bool va=tie.z>.5; float lat=dot(h.xy-cen.xy,vec2(-vien.y,vien.x)),dw=dot(h.xy-cen.xy,vien.xy),di=clamp(dw/92.+.5,0.,1.),eta=gr<1.5?.36+.026*h.z:gr<2.5?.92:gr<3.5?.0:gr<4.5?(copa?.30:.10):gr<5.5?.04:gr<6.5?.46+.022*h.z:gr<7.5?.20+.012*h.z:.24,o=mix(va?1.-di:di,eta,.52),k=clamp((te-.18-1.5*clamp(o,0.,1.)-.28*z.x)/1.2,0.,1.),ek=1.-k,sg=va?1.:-1.;
    if(fract(z.x*7.31+z.w*3.7)<brillo.y){                                          // viaja formada en los hilos de la corriente y al final baja a su lugar
      int m=(h.z>4.||z.w>.72)?0:1; vec4 H=hil[m]; float li=clamp(floor(clamp((lat-H.z)/(H.w-H.z),0.,1.)*(H.y-1.)+(z.y-.5)*5.+.5),0.,H.y-1.),he=(floor(z.z*4.)-1.5)*.2; vec3 s=via(int(H.x+li+.5),(dw-cen.z)/cen.w+sg*(ek*.13+ek*ek*.16)).xyz+vec3(-vien.y,vien.x,.6)*he+flu(h*.2+z.xyz,t)*.25;
      float q=smoothstep(.30,1.,k); p=mix(s,p,q*q*(3.-2.*q)); av=smoothstep(0.,.22,k)*(.55+.45*q); r*=.86+.14*q; if(k<1.) fuera=true;
    } else { p+=(vien.xyz*sg*(1.+4.*z.y)+vec3(0.,0.,.8*z.w)+flu(h*.3,t)*.6)*ek*ek; av=smoothstep(.40+.22*z.z,.78+.2*z.z,k); if(k<1.) fuera=true; }
  }
  vec4 c=VP*vec4(p,1.); if(fuera&&te<3.4) c.z=mix(c.z,-c.w*.98,.999); else c.z-=.00042*c.w; if(fuera) a*=libre(c); punto(c,r,a*av,vR,vA);
}`;
// partículas que viajan con cada vehículo o persona, y su sombra en el piso
export const VM = COMUN + `
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec3 aT; uniform float sombra; flat out float vR; flat out float vA;
void main(){
  int i=int(aT.z); float turno=fract(aT.z)/.98; vec4 a=mov[i*3],b=mov[i*3+1],c=mov[i*3+2]; vec3 p=vec3(dot(a,vec4(aP,1.)),dot(b,vec4(aP,1.)),dot(c,vec4(aP,1.))),n=normalize(vec3(dot(a.xyz,aN),dot(b.xyz,aN),dot(c.xyz,aN))+1e-6); vec4 z=azar4(uint(gl_VertexID)+7919u); float vi=vis[i>>2][i&3],ve=vel[i>>2][i&3],te=tie.w,r=px.w*(.88+.24*z.w),al=.96,sg=tie.z>.5?1.:-1.;
  float g=te>3.4?1.:clamp((te-2.05-.55*z.x)/.6,0.,1.); if(vi<=0.||z.y>vi||g<=0.){ punto(vec4(2.),0.,0.,vR,vA); return; } float eg=1.-g; bool polvo=false;
  if(sombra>.5){ float cs=dot(n,sol.xyz)/sol.z; if(vi>1.5||aT.x>1.5||cs<=0.||turno*aT.y>.29*min(cs,1.1)){ punto(vec4(2.),0.,0.,vR,vA); return; } vec2 q=p.xy-sol.xy*(p.z-.05)/sol.z; float s=rampa(q); q=p.xy-sol.xy*(p.z-s-.05)/sol.z; s=rampa(q); if(p.z<s+.12){ punto(vec4(2.),0.,0.,vR,vA); return; } p=vec3(q,s+.05); al*=g; }
  else {
    // al avanzar levanta un poco de polvo de las llantas
    if(abs(ve)>.6&&aP.z<.55&&z.w>.72){ float f=fract(t0x*(.7+.5*z.x)+z.z); vec3 d=normalize(vec3(a.y,b.y,c.y)); p+=-d*sign(ve)*f*min(abs(ve),7.)*(.5+.7*z.x)+vec3(0.,0.,f*(.15+.9*z.y))+flu(p*.8,t0x*.8)*f*.45; al*=(1.-f)*.8; r*=.85; polvo=true; }
    else { if(dot(n,ojo.xyz-p)<=0.){ punto(vec4(2.),0.,0.,vR,vA); return; } float t=aT.x; if(t<1.5){ float E=min(1.,.94*max(dot(n,sol.xyz),0.)/.616*.72+.42*(.62+.38*n.z)),w=.52*pow((1.-E)*.62,1.2),to=min(.955,1.-(1.-t)*(1.-w)),de=-log(1.-to); if(turno*aT.y>de){ punto(vec4(2.),0.,0.,vR,vA); return; } } else r*=.92; }
    p+=(vien.xyz*sg*(1.5+6.*z.y*z.y)+vec3(0.,0.,1.6*z.z*z.z)+flu(p*.3,tie.x)*.6)*eg*eg; al*=smoothstep(.05,.8,g);
  }
  vec4 q=VP*vec4(p,1.); q.z-=(sombra>.5?.0002:polvo?.0006:.0005)*q.w; punto(q,r,al,vR,vA);
}`.replaceAll("t0x", "tie.x");
// corrientes: cada partícula recorre su hilo; los pulsos van juntos y dejan estela. Las rutas de los tráileres son una línea de guiones que se enciende por delante
export const VC = COMUN + VIA + `
layout(location=0) in vec4 aA; layout(location=1) in vec4 aB; flat out float vR; flat out float vA;
void main(){
  float t=tie.x; int l=int(aA.x+.5); vec4 z=azar4(uint(gl_VertexID)+104729u);
  if(l<3){ float s=rut[l],m=aA.y*aA.z-s,al=s<0.||tie.w<3.4?0.:aB.z*smoothstep(5.8,8.,m)*smoothstep(32.,14.,m)*step(fract(aA.y*aA.z/1.5),.56); if(l==1) al=s<0.?0.:aB.z*smoothstep(2.6,4.,m)*smoothstep(32.,14.,m)*step(fract(aA.y*aA.z/1.5),.56); if(al<=.01){ punto(vec4(2.),0.,0.,vR,vA); return; } vec4 c=VP*vec4(via(l,aA.y).xyz,1.); c.z-=.0004*c.w; punto(c,px.w*aB.w,al,vR,vA); return; }
  float u=fract(aA.y+t*aA.z); vec4 a=via(l,u),b=via(l,min(1.,u+.008)); vec3 p=a.xyz,d=normalize(b.xyz-a.xyz+1e-5),la=normalize(cross(d,vec3(0.,0.,1.))+1e-5); float on=.5+.5*sin(u*17.+aA.x*1.7+t*.45); p+=la*aB.x*(.35+1.1*on)+vec3(0.,0.,aB.y*(.5+on))+flu(p*.18,t*.4)*.3;
  float al=aB.z*smoothstep(0.,.16,u)*smoothstep(1.,.84,u)*smoothstep(0.,1.2,t); vec4 c=VP*vec4(p,1.); c.z-=.0004*c.w; punto(c,px.w*aB.w*(.8+.4*z.w),al*libre(c)*mix(1.,.42,smoothstep(cen.x,cen.x+90.,dot(p.xy,normalize(cen.xy-ojo.xy))-dot(cen.xy,normalize(cen.xy-ojo.xy))+cen.x)),vR,vA);
}`;
// cuerpo: solo tapa y aclara; no se ve como superficie
export const VB = `
layout(location=0) in vec3 aO; layout(location=1) in vec3 aU; layout(location=2) in vec3 aV; layout(location=3) in vec4 aD; out vec3 vP; flat out vec4 vD; flat out vec3 vN;
void main(){ vec3 O=aO,U=aU,V=aV; float vi=1.; if(aD.z>=0.){ int i=int(aD.z+.5); vec4 a=mov[i*3],b=mov[i*3+1],c=mov[i*3+2]; O=vec3(dot(a,vec4(O,1.)),dot(b,vec4(O,1.)),dot(c,vec4(O,1.))); U=vec3(dot(a.xyz,U),dot(b.xyz,U),dot(c.xyz,U)); V=vec3(dot(a.xyz,V),dot(b.xyz,V),dot(c.xyz,V)); vi=vis[i>>2][i&3]; if(tie.w<2.75) vi=0.; } int k=gl_VertexID; vec2 q=vec2(k&1,k>>1); if(aD.x>3.5&&aD.x<4.5&&k==3) q=vec2(1.,0.); vP=O+U*q.x+V*q.y; vD=aD; vN=normalize(cross(U,V)); gl_Position=vi<=.5?vec4(2.,2.,2.,1.):VP*vec4(vP,1.); }`;
export const FB = `in vec3 vP; flat in vec4 vD; flat in vec3 vN; out vec4 sale; void main(){ if(vD.y>1.5&&vD.y<2.5&&vP.x>vent.x&&vP.x<vent.y) discard; bool piso=(vD.y>2.5&&vD.y<5.5); float l=piso?0.:clamp(dot(vN,sol.xyz)*.9+.35,0.,1.)*(vD.w>.5?.45:1.); sale=vec4(mix(mix(pag.rgb,hoja.rgb,l*aj.z*tie.y),tinta.rgb,vD.x>.5&&vD.x<1.5&&vD.w>.98?tie.y*tie.y:0.),1.); }`;
export const VL = `
layout(location=0) in vec3 aO; layout(location=1) in vec3 aU; layout(location=2) in vec3 aV; layout(location=3) in vec4 aD; out vec2 vQ; flat out float vT; flat out float vF;
void main(){ vec3 O=aO,U=aU,V=aV; float vi=smoothstep(.35,1.,tie.y); if(aD.z>=0.){ int i=int(aD.z+.5); vec4 a=mov[i*3],b=mov[i*3+1],c=mov[i*3+2]; O=vec3(dot(a,vec4(O,1.)),dot(b,vec4(O,1.)),dot(c,vec4(O,1.))); U=vec3(dot(a.xyz,U),dot(b.xyz,U),dot(c.xyz,U)); V=vec3(dot(a.xyz,V),dot(b.xyz,V),dot(c.xyz,V)); vi=min(1.,vis[i>>2][i&3])*smoothstep(2.6,3.1,tie.w); } int k=gl_VertexID; vec2 q=vec2(k&1,k>>1); vQ=vec2(q.x,1.-q.y); vT=aD.x; vF=vi; vec3 p=O+U*q.x+V*q.y; bool es=dot(cross(U,V),ojo.xyz-p)<=0.; gl_Position=vi<=.01||es?vec4(2.,2.,2.,1.):VP*vec4(p,1.); gl_Position.z-=.0012*gl_Position.w; }`;
export const FL = `in vec2 vQ; flat in float vT; flat in float vF; uniform sampler2D marca; out vec4 sale; float az(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); } void main(){ float a=texture(marca,vQ,-.6).a; if(vF<.99) a*=step(az(floor(gl_FragCoord.xy/2.)),vF); if(a<.01) discard; sale=vec4((vT>.5?tinta.rgb:hoja.rgb)*a,a); }`;
