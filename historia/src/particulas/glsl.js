// Programas: el cuerpo invisible que tapa lo de atrás, las partículas de la nave, las que van con cada vehículo, las corrientes y el logo
export const CAMPOS = [["VP", "mat4"], ["px", "vec4"], ["tie", "vec4"], ["tinta", "vec4"], ["pag", "vec4"], ["hoja", "vec4"], ["vent", "vec4"], ["brillo", "vec4"], ["sol", "vec4"], ["ojo", "vec4"], ["txt", "vec4"], ["aj", "vec4"], ["bola", "vec4"], ["vien", "vec4"], ["mov", "vec4", 108], ["vis", "vec4", 9]];
// px: ancho y alto reales, dpr, radio de la partícula (px reales) · tie: segundos, avance del cuerpo, modo (0 esfera, 1 llega la corriente, 2 se va con la corriente), avance de la formación · aj: orilla que se desprende, onda, cuerpo, corriente · bola: centro y radio de la esfera de entrada
export const COMUN = `
uint rev(uint v){ uint s=v*747796405u+2891336453u; uint w=((s>>((s>>28u)+4u))^s)*277803737u; return (w>>22u)^w; }
vec4 azar4(uint i){ uint a=rev(i),b=rev(a); return vec4(a&65535u,a>>16,b&65535u,b>>16)/65535.; }
vec3 flu(vec3 p,float t){ return vec3(sin(p.y*.21+t)+sin(p.z*.33-t*.7+1.7),sin(p.z*.19+t*.8+.4)+sin(p.x*.27+t*.6),sin(p.x*.23-t*.9+2.1)+sin(p.y*.29+t*.5))*.5; }
float libre(vec4 c){ vec2 q=vec2(c.x/c.w*.5+.5,.5-c.y/c.w*.5)*px.xy/px.z; vec2 d=max(abs(q-txt.xy)-txt.zw,0.); float me=abs(txt.x*px.z*2./px.x-1.)<.1?smoothstep(txt.y+txt.w*.6,txt.y+txt.w+14.,q.y):1.; return me*smoothstep(0.,1.,length(d*vec2(.55,1.))/(58.*min(1.,px.x/px.z/900.)+22.)); }
void punto(vec4 c,float r,float a,out float vR,out float vA){ if(r<=.02||a<=.01||c.w<1.){ gl_Position=vec4(2.,2.,2.,1.); gl_PointSize=1.; vR=0.; vA=0.; return; } if(r<.5){ a*=r/.5; r=.5; } gl_Position=c; gl_PointSize=ceil(r*2.+1.5); vR=r; vA=a; }
`;
export const FP = `flat in float vR; flat in float vA; out vec4 sale; void main(){ float s=ceil(vR*2.+1.5), d=length(gl_PointCoord-.5)*s; float a=clamp(vR-d+.5,0.,1.)*vA; if(a<.01) discard; sale=vec4(tinta.rgb*a,a); }`;
// partículas de la nave y el lote
export const VN = COMUN + `
layout(location=0) in vec3 aP; layout(location=1) in vec4 aK; flat out float vR; flat out float vA;
void main(){
  float t=tie.x, te=tie.w, gr=aK.y; vec4 z=azar4(uint(gl_VertexID)); int e=int(aK.x+.5); vec3 n=vec3(0.); n[e>>1]=(e&1)==1?-1.:1.; vec3 h=aP,p=h; float r=px.w*(.80+.42*z.w), a=.94; bool nave=gr<2.5||gr>5.5, fuera=false;
  if(aK.w>.5&&aK.w<1.5) r*=.86;                                                    // líneas: más finas
  if(aK.w>1.5){ p+=vec3(sin(t*.9+h.x*.35)*.06,sin(t*.7+h.y*.3)*.05,0.); }
  if(aK.w<.5&&z.y<.45) p+=flu(h*1.7+z.xzw*6.,t*1.5)*(nave?.13:.07);
  // techo abierto: el módulo se vuelve polvo y se va con el aire; al cerrar regresa a su lugar
  if(gr>1.5&&gr<2.5){ float d=min(h.x-vent.x,vent.y-h.x), k=smoothstep(-.4,4.2,d-z.x*2.2); if(k>0.){ p+=(vec3(0.,0.,1.)*(1.+6.*z.y*z.y)+flu(h*.7,t*.8)*2.4+vien.xyz*3.5*z.z)*k*k; r*=1.-smoothstep(.35,1.,k); fuera=k>.05; } }
  // una onda recorre la nave: levanta el polvo y lo vuelve a asentar
  float fr=smoothstep(11.,0.,abs(h.x*.62-h.y*.5+h.z*.5-brillo.x))*aj.y; if(fr>0.){ float s=nave?1.:.45; float l=z.x*z.x*z.x; p+=(n*(.25+5.*l)+vec3(0.,0.,9.*l*z.y)+vien.xyz*10.*l*z.w+flu(h*.55,t*1.3)*(.7+3.6*l))*fr*s; r*=1.+.22*fr; fuera=fuera||l>.3; }
  // orillas vivas: parte del polvo se desprende, viaja con el aire y vuelve a nacer en su sitio
  bool filo=aK.w>.5&&aK.w<1.5; float ha=aj.x*(gr<1.5?.20:gr<2.5?.17:gr>5.5&&gr<6.5?.13:gr>6.5&&gr<7.5?.03:.05)*(filo&&nave?2.4:1.); if(z.x<ha){ float T=5.+5.*z.y,f=fract(t/T+z.z),q=f*f; p+=n*f*(1.+4.*z.w)+vien.xyz*q*vien.w*(.3+1.1*z.w*z.w)+flu(h*.8+z.xyz*4.,t*.55)*f*3.2+vec3(0.,0.,f*1.6*z.y); r*=smoothstep(0.,.10,f)*(1.-f*.75); a*=1.-q; fuera=true; }
  // entrada
  float av=1.;
  if(te<3.4){
    float o=dot(h-bola.xyz,vec3(.62,-.5,.35))/110.+.5; vec3 s; float k; bool vuela=fract(z.x*7.31+z.w*3.7)<brillo.y; if(!vuela) s=h+flu(h*.4+z.yzw*3.,t)*5.-vien.xyz*(3.+9.*z.y);
    if(tie.z<.5){                                                                  // de la esfera a la nave
      k=clamp((te-.55-.55*clamp(o,0.,1.)-.55*z.x)/1.15,0.,1.); if(vuela){ float c=z.y*2.-1.,g=z.z*6.2832+t*.75,w=sqrt(1.-c*c),ex=z.w<.82?0.:-.17*log(1.001-(z.w-.82)/.18); vec3 e=vec3(cos(g)*w,sin(g)*w,c),F=normalize(bola.xyz-ojo.xyz),D=normalize(cross(F,vec3(0.,0.,1.))),U=cross(D,F); s=bola.xyz+e*bola.w*(1.+ex)+(flu(e*7.,t*1.3)*.55+flu(e*9.+z.xyz,t*.8)*(.15+ex*3.))*bola.w/20.;
        float luz=dot(e,normalize(-D*.62+U*.66-F*.55)),os=pow(clamp(.62-.66*luz,0.,1.),1.5),fr=-dot(e,F); float vis0=ex>.02?1.:step(z.x,os*mix(1.,max(fr,0.)*1.7,.86)+.02)*smoothstep(-.02,.06,fr); av=mix(vis0*smoothstep(0.,.35,te),1.,smoothstep(0.,.22,k)*step(z.x,.42)); }
    } else {                                                                       // la corriente la va formando
      bool va=tie.z>1.5; float oo=clamp(o,0.,1.); k=clamp((te-.25-1.25*(va?1.-oo:oo)-.45*z.x)/1.2,0.,1.); if(vuela){ float ca=floor(z.z*9.)/9.; s=vec3(h.xy*.45+bola.xy*.55,0.)+vien.xyz*(va?70.+80.*z.y:-60.-80.*z.y)+vec3(0.,0.,4.+20.*ca+z.w)+vec3(vien.y,-vien.x,0.)*(ca*88.-44.); av=smoothstep(0.,.25,k); }
    }
    float q=k*k*(3.-2.*k); if(!vuela) av=smoothstep(.45+.25*z.z,.8+.2*z.z,k); if(k<1.){ p=mix(s,p,q)+flu(mix(s,h,q)*.6+z.xyz*(vuela?1.2:2.),t*.9)*sin(q*3.1416)*(vuela?6.:1.5); fuera=true; }
  }
  vec4 c=VP*vec4(p,1.); if(fuera&&te<3.4) c.z=mix(c.z,-c.w*.98,.999); else c.z-=.00042*c.w; if(fuera) a*=libre(c); punto(c,r,a*av,vR,vA);
}`;
// partículas que viajan con cada vehículo o persona, y su sombra en el piso
export const VM = COMUN + `
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec3 aT; uniform float sombra; flat out float vR; flat out float vA;
void main(){
  int i=int(aT.z+.5); vec4 a=mov[i*3],b=mov[i*3+1],c=mov[i*3+2]; vec3 p=vec3(dot(a,vec4(aP,1.)),dot(b,vec4(aP,1.)),dot(c,vec4(aP,1.))),n=normalize(vec3(dot(a.xyz,aN),dot(b.xyz,aN),dot(c.xyz,aN))+1e-6); vec4 z=azar4(uint(gl_VertexID)+7919u); float vi=vis[i>>2][i&3], r=px.w*(.80+.42*z.w), al=.94;
  if(vi<=0.||z.y>vi||tie.w<2.3){ punto(vec4(2.),0.,0.,vR,vA); return; }
  if(sombra>.5){ if(z.z>.34||p.z<.2){ punto(vec4(2.),0.,0.,vR,vA); return; } p-=sol.xyz*(p.z-.06)/sol.z; al=.62; }
  else { if(dot(n,ojo.xyz-p)<=0.){ punto(vec4(2.),0.,0.,vR,vA); return; } float t=aT.x; if(t<1.5){ float E=min(1.,.94*max(dot(n,sol.xyz),0.)/.616*.72+.42*(.62+.38*n.z)),w=.62*pow((1.-E)*.62,1.2),to=min(.95,1.-(1.-t)*(1.-w)),de=-log(1.-to); if(z.x*aT.y>de){ punto(vec4(2.),0.,0.,vR,vA); return; } } else r*=.86; }
  vec4 q=VP*vec4(p,1.); q.z-=(sombra>.5?.0002:.0005)*q.w; punto(q,r,al*smoothstep(2.3,2.9,tie.w),vR,vA);
}`;
// corrientes: cada partícula recorre su camino; los pulsos van juntos y dejan estela
export const VC = COMUN + `
layout(location=0) in vec4 aA; layout(location=1) in vec4 aB; uniform sampler2D vias; flat out float vR; flat out float vA;
void main(){
  float t=tie.x,u=fract(aA.y+t*aA.z),N=float(textureSize(vias,0).x-1),s=u*N,i=floor(s); int l=int(aA.x+.5); vec4 a=texelFetch(vias,ivec2(int(i),l),0),b=texelFetch(vias,ivec2(min(int(i)+1,int(N)),l),0); vec3 p=mix(a.xyz,b.xyz,s-i),d=normalize(b.xyz-a.xyz+1e-5),la=normalize(cross(d,vec3(0.,0.,1.))+1e-5); vec4 z=azar4(uint(gl_VertexID)+104729u);
  bool carga=a.w<.5; float on=.5+.5*sin(u*17.+aA.x*1.7+t*.45); p+=la*aB.x*(carga?1.:.35+1.1*on)+vec3(0.,0.,aB.y*(carga?1.:.5+on))+flu(p*.35,t*.6)*(carga?.10:.45);
  float al=aB.z*smoothstep(0.,carga?.05:.16,u)*smoothstep(1.,carga?.97:.84,u)*(carga?smoothstep(2.2,3.1,tie.w):smoothstep(0.,1.4,t))*aj.w; vec4 c=VP*vec4(p,1.); c.z-=.0004*c.w; punto(c,px.w*aB.w*(.75+.5*z.w),al*libre(c),vR,vA);
}`;
// cuerpo: solo tapa y aclara; no se ve como superficie
export const VB = `
layout(location=0) in vec3 aO; layout(location=1) in vec3 aU; layout(location=2) in vec3 aV; layout(location=3) in vec4 aD; out vec3 vP; flat out vec4 vD; flat out vec3 vN;
void main(){ vec3 O=aO,U=aU,V=aV; float vi=1.; if(aD.z>=0.){ int i=int(aD.z+.5); vec4 a=mov[i*3],b=mov[i*3+1],c=mov[i*3+2]; O=vec3(dot(a,vec4(O,1.)),dot(b,vec4(O,1.)),dot(c,vec4(O,1.))); U=vec3(dot(a.xyz,U),dot(b.xyz,U),dot(c.xyz,U)); V=vec3(dot(a.xyz,V),dot(b.xyz,V),dot(c.xyz,V)); vi=vis[i>>2][i&3]; if(tie.w<2.3) vi=0.; } int k=gl_VertexID; vec2 q=vec2(k&1,k>>1); if(aD.x>3.5&&aD.x<4.5&&k==3) q=vec2(1.,0.); vP=O+U*q.x+V*q.y; vD=aD; vN=normalize(cross(U,V)); gl_Position=vi<=.5?vec4(2.,2.,2.,1.):VP*vec4(vP,1.); }`;
export const FB = `in vec3 vP; flat in vec4 vD; flat in vec3 vN; out vec4 sale; void main(){ if(vD.y>1.5&&vD.y<2.5&&vP.x>vent.x&&vP.x<vent.y) discard; bool piso=(vD.y>2.5&&vD.y<5.5); float l=piso?0.:clamp(dot(vN,sol.xyz)*.9+.35,0.,1.)*(vD.w>.5?.45:1.); sale=vec4(mix(pag.rgb,hoja.rgb,l*aj.z*tie.y),1.); }`;
export const VL = `
layout(location=0) in vec3 aO; layout(location=1) in vec3 aU; layout(location=2) in vec3 aV; layout(location=3) in vec4 aD; out vec2 vQ; flat out float vT; flat out float vF;
void main(){ vec3 O=aO,U=aU,V=aV; float vi=tie.y; if(aD.z>=0.){ int i=int(aD.z+.5); vec4 a=mov[i*3],b=mov[i*3+1],c=mov[i*3+2]; O=vec3(dot(a,vec4(O,1.)),dot(b,vec4(O,1.)),dot(c,vec4(O,1.))); U=vec3(dot(a.xyz,U),dot(b.xyz,U),dot(c.xyz,U)); V=vec3(dot(a.xyz,V),dot(b.xyz,V),dot(c.xyz,V)); vi=vis[i>>2][i&3]*smoothstep(2.4,2.9,tie.w); } int k=gl_VertexID; vec2 q=vec2(k&1,k>>1); vQ=vec2(q.x,1.-q.y); vT=aD.x; vF=vi; vec3 p=O+U*q.x+V*q.y; bool es=dot(cross(U,V),ojo.xyz-p)<=0.; gl_Position=vi<=.01||es?vec4(2.,2.,2.,1.):VP*vec4(p,1.); gl_Position.z-=.0012*gl_Position.w; }`;
export const FL = `in vec2 vQ; flat in float vT; flat in float vF; uniform sampler2D marca; out vec4 sale; void main(){ float a=texture(marca,vQ).a*vF; if(a<.01) discard; sale=vec4((vT>.5?tinta.rgb:hoja.rgb)*a,a); }`;
