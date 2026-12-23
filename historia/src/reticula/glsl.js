// Programas de dibujo. Todo sale de caras con puntos reticulados: cada cara calcula en pantalla cuántos puntos enteros le caben
export const CAMPOS = [["VP", "mat4"], ["px", "vec4"], ["cfg", "vec4"], ["tinta", "vec4"], ["hoja", "vec4"], ["pag", "vec4"], ["vent", "vec4"], ["ent", "vec4"], ["brillo", "vec4"], ["sol", "vec4"], ["mesa", "vec4", 4], ["txt", "vec4"], ["ex", "vec4"], ["mov", "vec4", 108], ["vis", "vec4", 9], ["bul", "vec4", 24]];
// px: ancho y alto en px reales, dpr, paso · cfg: tiempo, puntos por metro en móviles, opción, grueso de línea · ent: avance de la entrada, avance de la obra (los muros suben)
export const COMUN = `
float azar(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 pant(vec3 p){ vec4 c=VP*vec4(p,1.); return (c.xy/max(c.w,.5)*.5+.5)*px.xy; }
float llega(vec3 p,float a){ float k=clamp((p.x+40.)/130.,0.,1.)*.42+clamp((p.y+55.)/122.,0.,1.)*.2+clamp(p.z/14.,0.,1.)*.26+a*.12; return clamp((ent.x*1.25-k)*4.5,0.,1.); }
float arma(vec3 p,float g){ if(ent.y>=1.||p.z<=0.||(g>2.5&&g<5.5)||(g>7.5&&g<9.5)) return p.z; float d=clamp(p.x/72.,0.,1.)*.32+clamp((p.y-13.)/47.,0.,1.)*.12+((g>5.5&&g<6.5)||g>9.5?.28:g>6.5?.1:0.), k=1.-clamp(ent.y*1.72-d,0.,1.); return p.z*(1.-k*k*k); }
`;
export const VC = `
layout(location=0) in vec3 aO; layout(location=1) in vec3 aU; layout(location=2) in vec3 aV; layout(location=3) in vec4 aA; layout(location=4) in vec4 aB; layout(location=5) in vec4 aC; layout(location=6) in vec4 aL; layout(location=7) in float aM;
flat out vec3 fO,fU,fV; flat out vec4 fA,fB,fC,fL; flat out vec4 fM; flat out vec3 fN; out vec2 vUV; out vec3 vP;
void main(){
  vec3 O=aO,U=aU,V=aV; float vi=1.; if(aM>=0.){ int i=int(aM+.5); vec4 a=mov[i*3],b=mov[i*3+1],c=mov[i*3+2]; O=vec3(dot(a,vec4(O,1.)),dot(b,vec4(O,1.)),dot(c,vec4(O,1.))); U=vec3(dot(a.xyz,U),dot(b.xyz,U),dot(c.xyz,U)); V=vec3(dot(a.xyz,V),dot(b.xyz,V),dot(c.xyz,V)); vi=vis[i>>2][i&3]; }
  int k=gl_VertexID; vec2 q=vec2(k&1,k>>1); if(aA.y>3.5&&aA.y<4.5&&k==3) q=vec2(1.,0.);
  fO=O; fU=U; fV=V; fA=aA; fB=aB; fC=aC; fL=aL; fM=vec4(aM,vi,length(aU),length(aV)); fN=normalize(cross(U,V)); vUV=q; vP=O+U*q.x+V*q.y; gl_Position=vi<=0.?vec4(2.,2.,2.,1.):VP*vec4(vP.xy,aM<0.?arma(vP,aB.z):vP.z,1.);
}`;
export const ONDA = `float onda(){ float y=(px.y-gl_FragCoord.y)/px.z-ex.w; return .34+.07*sin(y*.55-cfg.x*1.1+sin(gl_FragCoord.x/px.z*.012+cfg.x*.5)*1.6); }
`;
export const FC = ONDA + `
flat in vec3 fO,fU,fV; flat in vec4 fA,fB,fC,fL; flat in vec4 fM; flat in vec3 fN; in vec2 vUV; in vec3 vP;
uniform sampler2D luz; uniform sampler2D marca; out vec4 sale;
float radio(float a){ return a<.7?sqrt(a*.31831):mix(.472,.76,pow((a-.7)/.3,1.2)); }
float bulto(vec3 p){ float s=1.; for(int i=0;i<8;i++){ vec4 a=bul[i*3]; if(a.w<=0.) continue; vec4 b=bul[i*3+1],c=bul[i*3+2]; vec3 d=p-a.xyz; vec2 q=vec2(d.x*b.x+d.y*b.y,-d.x*b.y+d.y*b.x), r=vec2(sol.x*b.x+sol.y*b.y,-sol.x*b.y+sol.y*b.x); vec3 o=vec3(q,d.z), e=vec3(r,sol.z), lo=(vec3(-b.z,c.x,c.z)-o)/e, hi=(vec3(b.z,c.y,b.w)-o)/e, n=min(lo,hi), f=max(lo,hi); float t0=max(max(n.x,n.y),n.z), t1=min(min(f.x,f.y),f.z); s*=1.-a.w*smoothstep(0.,.35,t1-max(t0,0.)); } return s; }
void main(){
  float cl=fA.y; vec2 uv=vUV, dx=dFdx(uv), dy=dFdy(uv); float gr=fB.z; vec2 gu=vec2(length(vec2(dx.x,dy.x)),length(vec2(dx.y,dy.y)))+1e-7;
  vec2 dv=max(fB.xy,1.), pn=clamp(floor(uv*dv),vec2(0.),dv-1.), pu=uv*dv-pn; if(ex.z>.5&&(vP.z<.03||(gr>2.5&&gr<5.5)||(gr>8.5&&gr<9.5))) discard; bool mueve=fM.x>=0., tri=cl>3.5&&cl<4.5;
  vec2 n; if(mueve) n=max(vec2(1.),floor(fM.zw/dv*cfg.y+.5)); else { vec2 m=(pn+.5)/dv; vec3 a=fU*.5/dv.x,b=fV*.5/dv.y,p=fO+fU*m.x+fV*m.y; n=max(vec2(1.),floor(vec2(distance(pant(p-a),pant(p+a)),distance(pant(p-b),pant(p+b)))/(px.w*fC.z)+.5)); }
  vec2 c=pu*n, id=clamp(floor(c),vec2(0.),n-1.), uc=(pn+(id+.5)/n)/dv, dl=(c-id-.5)/(n*dv); float de=dx.x*dy.y-dx.y*dy.x; vec2 dp=vec2(dy.y*dl.x-dy.x*dl.y,-dx.y*dl.x+dx.x*dl.y)/(abs(de)<1e-12?1e-12:de); float area=1./max(abs(de)*n.x*n.y*dv.x*dv.y,1e-9);
  vec3 P=fO+fU*uc.x+fV*uc.y; float az=azar(id+pn*37.+floor(fO.xy*3.)), en=llega(P,az); if(mueve) en*=step(az*.98+.01,fM.y); if(en<=0.) discard;
  // luz fija (sol y cielo) leída en el centro de cada punto; los que se mueven la calculan al vuelo
  float nl=max(dot(fN,sol.xyz),0.), s=1., k=.62+.38*fN.z; if(fL.z>0.){ vec2 t=fL.xy+.5+clamp(uc,0.,1.)*(fL.zw-1.); vec3 l=texture(luz,t/vec2(textureSize(luz,0))).rgb; s=l.r; k=l.g; if(!mueve&&fN.z>.6&&gr>2.5&&gr<5.5&&P.z<.3) s*=bulto(P); }
  float E=min(1.,.94*s*nl/.616*.72+.42*k), sb=(1.-E)*(gr>2.5&&gr<5.5?smoothstep(0.,.9,ent.y):1.)*(fC.w>.4&&fC.w<.6?.42:gr>6.5&&gr<7.5?.72:gr>5.5&&gr<6.5?.6:gr>7.5&&gr<8.5?.5:gr>9.5?.7:1.), w=((gr>2.5&&gr<5.5)?.47:.60)*pow(sb,1.2), t=fA.x, tono=1.-(1.-t)*(1.-w);
  // una franja de luz recorre la fachada
  float fr=smoothstep(brillo.y,0.,abs(P.x*.62-P.y*.5+P.z*.5-brillo.x)); if(t>.5&&cl<.5) tono-=fr*brillo.z; else if(!mueve&&cl<.5&&gr>1.5&&gr<5.5) tono+=fr*brillo.w;
  float r=radio(clamp(tono,0.,1.))*sqrt(area)*en, g=cfg.w*px.z, tin=clamp(r-length(dp)+.5,0.,1.)*smoothstep(.0,.03,tono); bool suelo=(gr>2.5&&gr<5.5)||(gr>8.5&&gr<9.5); vec3 pa=suelo?pag.rgb:hoja.rgb, hj=mix(pa,vec3(.852,.887,.932),clamp(sb*1.05-.12,0.,1.)*.75); float al=1.; float cer=cl;
  if((cl<.5&&min(n.x,n.y)<3.&&!(gr>1.5&&gr<2.5&&t>.4))||tri) tin=tono*en;                                      // lo muy chico va en tinta pareja: se lee más fino
  if(tono>.93) tin=1.;
  if(cl>.5&&cl<1.5) tin=max(t,w*.5); else if(cl>1.5&&cl<2.5){ tin=0.; hj=mix(hoja.rgb,vec3(.88,.91,.95),fC.w>.9?0.:sb*.8); } else if(tri&&fC.w>.5) tin=0.;
  if(cl>4.5&&cl<5.5){ vec2 m=vec2(uv.x,1.-uv.y); float a=texture(marca,m).a; if(t>.5) { al=a; tin=1.; } else { al=a; tin=0.; hj=hoja.rgb; } al*=en; if(al<.004) discard; sale=vec4(mix(hj,tinta.rgb,tin)*al,al); return; }
  if(cfg.z>.5&&ex.z<.5&&vP.z<-.02) discard;                                         // a la altura de la calle el patio tapa lo que baja por la rampa
  if(cl>2.5&&cl<3.5){ float a=(mix(t+.22,t-.06,uv.y)-fr*.22)*en*smoothstep(.2,.8,ent.x); vec4 b=vec4(uv.y/gu.y,(1.-uv.x)/gu.x,(1.-uv.y)/gu.y,uv.x/gu.x), q=clamp(fA.w*g*.62-b+.5,0.,1.); a=mix(a,.9,max(max(q.x,q.y),max(q.z,q.w))); sale=vec4(tinta.rgb*a,a); return; }
  // juntas entre paneles y filos
  if(fC.x>0.){ vec2 b=min(pu,1.-pu)/dv/gu, z=vec2(dv.x>1.?1.:0.,dv.y>1.?1.:0.); vec2 q=clamp(fC.x*g*.5-b+.5,0.,1.)*z; q*=vec2(pn.x+step(.5,pu.x)>.5&&pn.x+step(.5,pu.x)<dv.x-.5?1.:0.,pn.y+step(.5,pu.y)>.5&&pn.y+step(.5,pu.y)<dv.y-.5?1.:0.); float j=max(q.x,q.y); tin=mix(tin,fC.y,j*min(1.,en*1.5)); }
  if(fA.z>.5){ vec4 b=vec4(uv.y/gu.y,(1.-uv.x)/gu.x,(1.-uv.y)/gu.y,uv.x/gu.x); vec4 q=clamp(fA.w*g*.62-b+.5,0.,1.); int f=int(fA.z+.5); float e=max(max((f&1)>0?q.x:0.,(f&2)>0?q.y:0.),max((f&4)>0?q.z:0.,(f&8)>0?q.w:0.)); tin=mix(tin,fB.w,e*min(1.,en*1.5)); }
  if(cl>6.5&&cl<7.5) al=tin;                                                       // malla: solo existe donde hay punto
  // techo abierto por módulos: corte limpio con su línea
  if(gr>1.5&&gr<2.5&&vent.y>vent.x){ float gx=length(vec2(dFdx(vP.x),dFdy(vP.x)))+1e-6, d=max(vent.x-vP.x,vP.x-vent.y)/gx; al*=clamp(d+.5,0.,1.); tin=mix(tin,1.,clamp(1.5*px.z-d+.5,0.,1.)); }
  if(cfg.z>.5&&suelo&&ex.z<.5){ if((cl>1.5&&cl<2.5)||gr>8.5||gr>4.5) discard; float de2=1./gl_FragCoord.w, raya=0.; if(fC.x>0.){ vec2 b=min(pu,1.-pu)/dv/gu; raya=max(dv.x>1.?clamp(1.-b.x/px.z,0.,1.):0.,dv.y>1.?clamp(1.-b.y/px.z,0.,1.):0.)*.30; } if(cl>.5&&cl<1.5) raya=.34; float a=max(raya*exp(-de2*.012),clamp((1.-E)-.22,0.,1.)*.15)*en; if(a<.004) discard; sale=vec4(tinta.rgb*a,a); return; }
  if(al<.02) discard; vec3 co=mix(hj,tinta.rgb,tin); if(ex.z>.5) co=mix(pag.rgb,co,onda()*exp(-vP.z*.10)); sale=vec4(co,al);
}`;
export const VH = `
layout(location=0) in vec3 aa; layout(location=1) in vec3 ab; layout(location=2) in vec4 ac; out float vD; out float vS; flat out float vG; flat out vec4 vX; out vec3 vP;
void main(){ vec4 a=VP*vec4(aa.xy,arma(aa,ac.z),1.),b=VP*vec4(ab.xy,arma(ab,ac.z),1.); float m=1.; vS=ac.w>0.?mod(ac.w,1000.)+((gl_VertexID>>1)==1?distance(aa,ab):0.):0.; if(a.w<m) a=mix(b,a,(b.w-m)/(b.w-a.w)); if(b.w<m) b=mix(a,b,(a.w-m)/(a.w-b.w)); vec2 p=a.xy/a.w*px.xy*.5,q=b.xy/b.w*px.xy*.5,d=q-p; float l=length(d); d=l>1e-4?d/l:vec2(1.,0.); int k=gl_VertexID; float s=float(k&1)*2.-1.,g=max(ac.x*cfg.w*px.z,.75),h=g*.5+1.; vec4 c=(k>>1)==1?b:a; vec2 o=vec2(-d.y,d.x)*s*h; gl_Position=vec4(c.xy+o/px.xy*2.*c.w,c.z-.00035*c.w,c.w); vD=s*h; vG=g; vX=ac; vP=(k>>1)==1?ab:aa; if(a.w<m&&b.w<m) gl_Position=vec4(2.,2.,2.,1.); }`;
export const FH = ONDA + `
in float vD; in float vS; flat in float vG; flat in vec4 vX; in vec3 vP; out vec4 sale;
void main(){ if(vX.z>6.5&&vX.z<7.5&&(vP.x<vent.x-.4||vP.x>vent.y+.4)) discard; if(cfg.z>.5&&vP.z<-.02) discard; float a=clamp(vG*.5-abs(vD)+.5,0.,1.)*smoothstep(.55,1.,llega(vP,.5)); if(vX.w>0.){ float u=cfg.x*15.-vS, i=floor(u/42.), d=u-i*42., r=floor(vX.w/1000.); float pu=(r<.5||abs(mod(i,5.)-r+1.)<.5?exp(-d*.13)*smoothstep(0.,.5,d):0.); a=clamp(vG*mix(.17,.5,pu)-abs(vD)+.5,0.,1.)*(.2+.8*pu)*smoothstep(0.,9.,vS)*smoothstep(.6,1.,ent.y); }   // recorrido de la carga: un pulso va de la calle a cada andén
  if(a<.01) discard; if(ex.z>.5){ if(vP.z<.03) discard; a*=onda()*exp(-vP.z*.10); } sale=vec4(mix(hoja.rgb,tinta.rgb,vX.y)*a,a); }`;
export const VG = `
layout(location=0) in vec3 aP; layout(location=1) in vec2 aR; out vec2 vQ; flat out vec2 vR;
void main(){ vec3 p=aP; float me=sin(cfg.x*.9+p.x*.35+p.y*.21)*.05*smoothstep(1.5,5.,p.z); p.xy+=vec2(me,me*.6); vec4 c=VP*vec4(p,1.); float r=aR.x*ex.x/max(c.w,.5)*px.z; if(aR.y>.5) r=max(r,.55*px.z); r*=smoothstep(.1,.9,llega(p,.4)); vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.; vQ=q*(r+1.); vR=vec2(r,aR.y); gl_Position=vec4(c.xy+vQ/px.xy*2.*c.w,c.z-(aR.y>.5?.0009:0.)*c.w,c.w); }`;
export const FG = `in vec2 vQ; flat in vec2 vR; out vec4 sale; void main(){ float a=clamp(vR.x-length(vQ)+.5,0.,1.); if(a<.02) discard; sale=vec4(vR.y>.5?tinta.rgb:hoja.rgb,a); }`;
export const VF = `void main(){ vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.; gl_Position=vec4(q,.99999,1.); }`;
// fondo gris fino con la sombra suave de la base; con pag.w = 1 lleva puntos reticulados en olas lentas, con 0 va liso
export const FF = `out vec4 sale;
float poli(vec2 p){ float d=-1e9; for(int i=0;i<4;i++){ vec2 a=mesa[i].xy*px.z,b=mesa[(i+1)&3].xy*px.z,e=normalize(b-a); d=max(d,dot(p-a,vec2(e.y,-e.x))); } return d/px.z; }
float ruido(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(azar(i),azar(i+vec2(1.,0.)),f.x),mix(azar(i+vec2(0.,1.)),azar(i+1.),f.x),f.y); }
void main(){ vec2 p=vec2(gl_FragCoord.x,px.y-gl_FragCoord.y); float z=ex.y*px.z; vec2 id=floor(p/z),c=(id+.5)*z; vec2 q=c/px.z; float sh=smoothstep(150.,0.,poli(c-vec2(-26.,34.)*px.z)), sp=smoothstep(130.,-10.,poli(p-vec2(-26.,34.)*px.z));
  float o=pow(.5+.5*sin(q.x*.0052+q.y*.0083-cfg.x*.42+1.6*ruido(q*.0021+cfg.x*.02)),5.), u=.84+.5*o+1.25*sh*sh, a=(.27+.3*o+.3*sh)*mix(.5,1.,smoothstep(70.,130.,q.y)); if(cfg.z>.5){ float al=clamp((ex.w-q.y)/ex.w,0.,1.), n=ruido(vec2(q.x*.0034-cfg.x*.035,q.y*.0078))*.62+ruido(vec2(q.x*.0085-cfg.x*.05,q.y*.02)+7.)*.38, nu=smoothstep(.40,.86,n)*smoothstep(0.,.18,al); u=.78+1.35*nu+.25*o; a=(.24+.44*nu+.12*o)*mix(.5,1.,smoothstep(70.,150.,q.y))*(q.y<ex.w?1.:.8); sp=0.; }
  vec2 tq=max(abs(q-txt.xy)-txt.zw,0.); a*=mix(.55,1.,smoothstep(0.,120.,length(tq)));
  float e=clamp(ent.x*2.6-distance(q,vec2(px.x/px.z,px.y/px.z)*vec2(.68,.55))/max(px.x,px.y)*px.z*1.5,0.,1.); float k=clamp(u*.5*px.z*(1.+0.*z)*e+.5-length(p-c)+.35*px.z,0.,1.)*a*step(.01,e); k*=pag.w; vec3 f=mix(pag.rgb,pag.rgb*vec3(.925,.945,.968),sp*sp*.8*ent.x)+(azar(gl_FragCoord.xy)-.5)/255.; if(cfg.z>.5){ float x=p.x/px.x, h=clamp(1.-abs(p.y/px.z-ex.w-.5)*px.z/(.75*px.z)+.25,0.,1.)*.34*smoothstep(0.,.10,x)*smoothstep(1.,.90,x)*ent.x; k=max(k,h); } sale=vec4(mix(f,tinta.rgb,k),1.); }`;
