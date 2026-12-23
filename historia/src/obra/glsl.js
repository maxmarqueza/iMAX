// Programas de «De polvo a nave». Lo común viene de «Qué hacemos»; aquí cada partícula sabe de qué pieza es y en qué etapa va la obra en su lugar
import { COMUN, VIA, CAMPOS as C0, NT, FP, VM as V0, VC, FL } from "../servicios/glsl.js"; export { NT, FP, VC, FL };
export const CAMPOS = [...C0, ["pz", "vec4", 16], ["pc", "vec4", 16], ["lj", "vec4", 16], ["av", "vec4"], ["ter", "vec4"]];
// pz: desde dónde llega cada pieza · pc: etapa en que empieza y termina de llegar, cada cuántos metros se parte, corrimiento · lj: separación con la nave abierta · av: F, G, largo, lugar del símbolo del frente · ter: nube de polvo, segundos desde que apareció
export const VM = V0.replace("p.x<11.||p.x>53.", "p.x<11.||p.x>av.z-19.").replace("||q.x<-4.||q.y<-38.||q.x>62.||q.y>26.", "");
export const LUGAR = `
float corte(vec3 p,int k){ vec4 c=pc[k]; if(c.z<=0.) return p.x; float x=clamp(p.x,.01,av.z-.01); if(k==5&&x>=av.w&&x<av.w+9.) return av.w+4.5; return (floor((x+c.w)/c.z)+.5)*c.z-c.w; }
float etapa(vec3 p,int k){ float a=av.x+av.y*corte(p,k)/av.z; if(k==9){ float f=floor(p.y/3.); a-=.5*((f>4.5&&f<7.5)?6.:clamp(f,0.,11.))/12.; } return (a-pc[k].x)/(pc[k].y-pc[k].x); }
vec3 lado(vec3 d,vec3 c,int k){ if(k!=5||c.y<.02) return d; return c.y>35.935?vec3(d.x,-d.y,d.z):vec3(d.y,0.,d.z); }
vec3 pone(vec3 p,vec3 c,int k,float u){ float v=clamp((u-.3)/.7,0.,1.); v=v*v*(3.-2.*v); return p+lado(pz[k].xyz*(1.-v)+lj[k].xyz,c,k); }`;
export const VN = COMUN + LUGAR + `
layout(location=0) in vec3 aP; layout(location=1) in vec4 aK; flat out float vR; flat out float vA;
float relieve(vec2 q){ return 2.3+1.5*sin(.071*q.x+.6)*cos(.083*q.y-.4)+.8*sin(.13*q.x+.11*q.y+1.)+.4*sin(.27*q.y-.11*q.x); }
vec3 polvo(vec3 h,vec4 z,float t,out float al){ float T=6.+6.*z.y,f=fract(t/T+z.z),c=fract(z.y*7.31+z.x*3.7),e=fract(z.w*5.17+z.y*2.3); vec3 d=vec3(h.x+(f-.42)*(30.+34.*e),mix(-44.,52.,c),.3+(1.+13.*e*e*e)*(.4+.6*f)); d+=flu(d*vec3(.45,.45,.7),t*.55)*vec3(3.2,3.2,1.2)+flu(d*1.3+7.,t*.8)*.7; d.z=max(d.z,.1); al=smoothstep(0.,.14,f)*smoothstep(1.,.7,f); return d; }
void main(){
  float t=tie.x,te=ter.y,gr=aK.y; int k=int(aK.w/8.+.01); float ex=aK.w-8.*float(k); vec4 z=azar4(uint(gl_VertexID)); int e=int(aK.x+.5); vec3 n=vec3(0.); n[e>>1]=(e&1)==1?-1.:1.; vec3 h=aP,p=h; bool linea=ex>.5&&ex<1.5,copa=ex>1.5&&ex<2.5,suelta=false; float r=px.w*(.88+.24*z.w)*aK.z/128.*(linea?.92:1.),a=.96;
  // al llegar, todo cae como arena desde la sección de arriba
  float kf=clamp((te-.1-1.5*z.y-.5*fract(z.x*9.1))/1.9,0.,1.),cae=(1.-kf)*(1.-kf); 
  if(k==13){
    float A=av.x+av.y*clamp(h.x,-70.,av.z+60.)/av.z; vec2 fl=max(vec2(-16.,-47.)-h.xy,h.xy-vec2(av.z+90.,46.)); float fu=smoothstep(0.,14.,max(fl.x,fl.y)),m=max(1.-smoothstep(.85,1.65,A),fu),fr=(1.-abs(m*2.-1.))*(1.-fu); p.z=relieve(h.xy)*m-.03; a*=mix(z.y<.22?.42:0.,1.,smoothstep(.1,.7,m)); r*=mix(.8,1.,m);
    vec2 dd=(h.xy-vec2(av.z*.5,2.))/vec2(av.z*.5+74.,104.); a*=smoothstep(1.,.5,length(dd))*.92;
    float vu=max(fr*.42,ter.x*.3); if(z.x<vu){ float T=2.4+2.8*z.y,f=fract(t/T+z.z); p+=vec3(1.,.08,0.)*f*(6.+20.*z.w)+vec3(0.,0.,f*(.6+5.*z.y*z.y))+flu(h*.22,t)*f*1.8; a*=smoothstep(0.,.1,f)*(1.-f); suelta=true; }
  } else {
    float uu=etapa(h,k),u=clamp(uu,0.,1.); if(copa) p+=vec3(sin(t*.9+h.x*.35)*.06,sin(t*.7+h.y*.3)*.05,0.);
    bool nave=gr<2.5||gr>5.5;
    // una onda de luz recorre la nave lista
    float fr=smoothstep(8.,0.,abs(h.x*.9+h.z*.7-h.y*.25-aj.z))*aj.y; if(fr>0.){ float s=gr>7.5&&gr<8.5?.06:nave?1.:.1,l=z.x*z.x*z.x*z.x; p+=(n*(.05+1.5*l)+vec3(0.,0.,2.4*l*z.y)+vec3(8.,.6,0.)*l*z.w+flu(h*.4,t*1.1)*1.6*l)*fr*s; r*=1.+.14*fr*s; suelta=l>.25; }
    // de las orillas se desprende polvo; al asentarse una pieza, levanta un poco más
    float as=smoothstep(.97,1.02,uu)*smoothstep(1.55,1.05,uu),ha=(nave?.10:.03)*as; bool pufo=u>=1.&&z.x<ha; if(pufo){ float T=4.5+4.*z.y,f=fract(t/T+z.z); p+=n*f*(.4+1.6*z.w)+vec3(1.,.08,0.)*f*f*15.*(.3+.7*z.w)+flu(h*.33+vec3(floor(z.y*4.)),t*.5)*f*1.8+vec3(0.,0.,f*(.5+1.2*z.y)); r*=smoothstep(0.,.08,f)*(1.-f*.6); a*=1.-f*f; suelta=true; }
    p=pone(p,h,k,u); if(uu<1.) suelta=true; if(!copa&&!pufo) a*=1.-smoothstep(.24,.46,uu); if(copa) a*=.28;
    vec2 bo=smoothstep(vec2(-24.,av.z+72.),vec2(-8.,av.z+30.),vec2(h.x)); if(k==12||k==0) a*=bo.x*(1.-bo.y);
    // antes de ser nave, es polvo
    if(uu<.34){ float w=clamp((uu-.02-.12*z.y)/.2,0.,1.); w=w*w*(3.-2.*w); float al; vec3 d=polvo(h,z,t,al); al*=step(z.x,ter.x)*.85; float g=sin(3.14159*w); vec3 o=mix(d,p,w); o+=flu(h*.16+z.xyz*2.,t*1.2)*g*3.2+vec3(-9.,-2.,3.+7.*z.w)*g*.55; p=o; a*=mix(al,1.,w); r*=mix(.86,1.,w); suelta=w<.98; }
  }
  if(cae>0.){ p.z+=cae*(26.+58.*z.x); p.x+=cae*(-22.+30.*z.w)+flu(h*.12,t)[0]*cae*6.; a*=smoothstep(0.,.12,kf); suelta=true; }
  if(p.z<-1.4){ punto(vec2(0.),0.,0.,0.,vR,vA); return; }
  vec4 c=VP*vec4(p,1.); if(c.w<1.||a<.012){ punto(vec2(0.),0.,0.,0.,vR,vA); return; } vec2 q=pant(c); if(suelta||k==13) a*=libre(q); a*=smoothstep(0.,60.,q.y); if(k==13||k==12||k==0||suelta) a*=1.-smoothstep(-10.,54.,q.y-lug.y-lug.w); punto(q,c.z/c.w-.00042,r,a,vR,vA);
}`;
const MOV = `float vi=1.; int k=int(aD.y/16.+.01); if(aD.z>=0.){ int i=int(aD.z+.5); vec4 a=mov[i*3],b=mov[i*3+1],c=mov[i*3+2]; O=vec3(dot(a,vec4(O,1.)),dot(b,vec4(O,1.)),dot(c,vec4(O,1.))); U=vec3(dot(a.xyz,U),dot(b.xyz,U),dot(c.xyz,U)); V=vec3(dot(a.xyz,V),dot(b.xyz,V),dot(c.xyz,V)); vi=vis[i>>2][i&3]; } else { float u=clamp(etapa(O+(U+V)*.5,k),0.,1.); vi=smoothstep(.16,.32,u); O=pone(O,O+(U+V)*.5,k,u); }`;
// la nave sólida: cada cara con su tono, sus juntas, sus filos y la luz del sol y del cielo. Aparece grano por grano desde el polvo
export const RUIDO = `float grano(vec3 p){ uvec3 q=uvec3(ivec3(floor(p*9.))+4096); uint h=q.x*73856093u^q.y*19349663u^q.z*83492791u; h=(h^(h>>13u))*1274126177u; return float((h^(h>>16u))&65535u)/65535.; }`;
export const LUZ_ = `uniform highp sampler2DShadow som; uniform vec4 sp;
float sombra(vec3 w,vec3 n){ if(sp.x<=0.) return -1.; vec4 s=VPb*vec4(w+n*.10+sol.xyz*.05,1.); vec3 q=s.xyz*.5+.5; if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) return 1.; float o=0.; for(int i=-1;i<2;i++) for(int j=-1;j<2;j++) o+=texture(som,vec3(q.xy+vec2(i,j)*sp.x*1.2,q.z-.0006)); return o/9.; }
vec3 tono(float t,float l){ vec3 os=mix(tinta.rgb*.82,vec3(.22,.33,.52),l*.62),cl=mix(vec3(.45,.53,.66),vec3(1.),l); return mix(cl,os,t); }`;
export const VB = LUGAR + `
layout(location=0) in vec3 aO; layout(location=1) in vec3 aU; layout(location=2) in vec3 aV; layout(location=3) in vec4 aD; layout(location=4) in vec4 aJ; layout(location=5) in vec4 aF; layout(location=6) in vec4 aR;
flat out vec4 vD; flat out vec4 vJ; flat out vec4 vF; flat out vec4 vR; flat out vec4 vN; out vec2 vQ; out vec3 vW; out vec3 vG; flat out float vK;
void main(){ vec3 O=aO,U=aU,V=aV; ${MOV} int m=gl_VertexID; vec2 q=vec2(m&1,m>>1); if(aD.x>3.5&&aD.x<4.5&&m==3) q=vec2(1.,0.); float gr=aD.y-16.*float(k); vD=vec4(aD.x,gr,aD.z>=0.?15.:float(k),aD.w); vJ=aJ; vF=aF; vR=aR; vQ=q; vW=O+U*q.x+V*q.y; vG=aO+aU*q.x+aV*q.y; vK=vi; vN=vec4(normalize(cross(U,V)),length(lj[k].xyz)); bool piso=aD.z<0.&&(k==0&&gr<3.5||k==12);
#ifdef SOMBRA
gl_Position=piso||vi<.02||aD.x>6.5?vec4(2.,2.,2.,1.):VPb*vec4(vW,1.);
#else
gl_Position=vi<.01?vec4(2.,2.,2.,1.):VP*vec4(vW,1.);
#endif
}`;
export const FS = RUIDO + `in vec3 vG; flat in float vK; void main(){ if(grano(vG)>vK*1.02) discard; }`;
export const FB = RUIDO + LUZ_ + `
flat in vec4 vD; flat in vec4 vJ; flat in vec4 vF; flat in vec4 vR; flat in vec4 vN; in vec2 vQ; in vec3 vW; in vec3 vG; flat in float vK; uniform sampler2D luz; out vec4 sale;
float raya(float d,float g){ return clamp(g*.5+.5-d,0.,1.)*min(g,1.); }
void main(){
  int k=int(vD.z+.5); float cl=vD.x,t=vD.w,g=vK<1.?grano(vG):0.; bool piso=(k==0&&vD.y<3.5)||k==12; if(g>vK*1.02) discard;
  vec3 n=vN.xyz,oj=normalize(ojo.xyz-vW); if(dot(n,oj)<0.) n=-n;
  vec2 fw=max(fwidth(vQ),vec2(1e-5)),ao=vec2(1.,.92); if(vR.z>0.){ vec2 q=(vR.xy+.5+clamp(vQ,0.,1.)*(vR.zw-1.))/vec2(textureSize(luz,0)); ao=texture(luz,q).rg; }
  float sh=sombra(vW,n); if(sh<0.) sh=ao.x; float ab=clamp(vN.w/6.,0.,1.); ao.y=mix(ao.y,max(ao.y,.72),max(ab,1.-vK));
  if(cl>3.5&&cl<4.5&&vJ.w<-.5) t=0.; if(cl>1.5&&cl<2.5) t=0.; if(cl>.5&&cl<1.5) t=1.;
  float rib=0.; if((k==5||k==9)&&cl<.5){ bool fu=t>.5; t=fu?.02:.12; float x=abs(n.x)>.5?vG.y:vG.x,f=fwidth(x)*2.; rib=(.5+.5*sin(x*12.566))*.055*smoothstep(.36,.12,f); }
  if(k==6&&cl<.5&&t>.045&&t<.055) t=.42; if(k==1&&vD.y<3.5) t=.03;
  float nd=max(dot(n,sol.xyz),0.),L=.54*(.25+.75*ao.y)*(.86+.14*n.z)+.80*nd*sh; L=clamp(L-rib,0.,1.);
  // juntas entre paneles y filos de la pieza
  float li=0.; if(vJ.z>0.){ vec2 c=vQ*vJ.xy,d=abs(fract(c+.5)-.5)/(fw*vJ.xy),en=step(.5,c)*step(c,vJ.xy-.5),ap=smoothstep(3.,10.,1./(fw*vJ.xy)); li=max(raya(d.x,vJ.z*px.z*.8)*en.x*ap.x,raya(d.y,vJ.z*px.z*.8)*en.y*ap.y)*abs(vJ.w-t)*.8; }
  int f=int(vF.x+.5); float fi=0.,gr=vF.y*px.z*.75; vec2 a=vQ/fw,b=(1.-vQ)/fw; if((f&1)!=0) fi=max(fi,raya(a.y,gr)); if((f&2)!=0) fi=max(fi,raya(b.x,gr)); if((f&4)!=0) fi=max(fi,raya(b.y,gr)); if((f&8)!=0) fi=max(fi,raya(a.x,gr)); fi*=vF.z*.55*smoothstep(2.,8.,min(1./fw.x,1./fw.y));
  if(piso){ float os=1.-(.42*min(1.,ao.y*1.15)+.58*mix(1.,sh,step(0.,sh))),y=gl_FragCoord.y/px.z,A=k==12?0.:os*.52+t*.30+li*.28; if(cl>1.5&&cl<2.5) A=0.; A*=smoothstep(-26.,-8.,vW.x)*(1.-smoothstep(av.z+22.,av.z+52.,vW.x))*vK; float Y=px.y/px.z-y; A*=1.-smoothstep(-30.,40.,Y-lug.y-lug.w); sale=vec4(tinta.rgb*A,A); if(A<.004) discard; return; }
  if(cl>2.5&&cl<3.5){ float fr=pow(1.-max(dot(n,oj),0.),3.),r=smoothstep(-.35,.6,sin(vW.x*.16+vW.z*.42+vW.y*.2)); vec3 v=mix(tinta.rgb,vec3(.50,.62,.78),.16+.30*r+.4*fr); v=mix(v,vec3(.93),li*1.1); sale=vec4(v*(.78+.22*sh),1.); return; }
  vec3 c=tono(clamp(t,0.,1.),L); c=mix(c,t>.6?vec3(.8,.86,.93):tinta.rgb,li*.55); c=mix(c,t>.6?vec3(.55,.64,.77):tinta.rgb,fi*(t>.6?.55:.8));
  c=mix(c,tinta.rgb,smoothstep(vK-.18,vK,g)*step(vK,.999)*.75); sale=vec4(c,1.);
}`;
// armaduras, tirantes y perfiles delgados
export const VH = LUGAR + `
layout(location=0) in vec3 aO; layout(location=1) in vec3 aU; layout(location=2) in vec4 aD; layout(location=3) in float aM; flat out float vT; flat out float vK; out vec3 vG;
void main(){ vec3 O=aO,U=aU,V=vec3(0.); vec4 D=aD; float vi=1.; int k=int(aD.w+.5); if(aM>=0.){ int i=int(aM+.5); vec4 a=mov[i*3],b=mov[i*3+1],c=mov[i*3+2]; O=vec3(dot(a,vec4(O,1.)),dot(b,vec4(O,1.)),dot(c,vec4(O,1.))); U=vec3(dot(a.xyz,U),dot(b.xyz,U),dot(c.xyz,U)); vi=vis[i>>2][i&3]; } else { float u=clamp(etapa(O+U*.5,k),0.,1.); vi=smoothstep(.16,.32,u); O=pone(O,O+U*.5,k,u); }
 int m=gl_VertexID; vG=aO+aU*float(m&1); vT=aD.y; vK=vi; vec4 A=VP*vec4(O,1.),B=VP*vec4(O+U,1.); if(vi<.02||A.w<1.||B.w<1.){ gl_Position=vec4(2.,2.,2.,1.); return; } vec2 a=A.xy/A.w*px.xy*.5,b=B.xy/B.w*px.xy*.5,d=normalize(b-a+vec2(1e-4)),n=vec2(-d.y,d.x); vec4 P=(m&1)==0?A:B; float w=max(aD.x*.75*px.z,.085*aj.w/P.w*(aD.x>1.05?1.3:1.)); P.xy+=n*(float(m>>1)-.5)*w/px.xy*2.*P.w; P.z-=.0002*P.w; gl_Position=P; }`;
export const FH = RUIDO + `flat in float vT; flat in float vK; in vec3 vG; out vec4 sale; void main(){ if(grano(vG)>vK*1.02) discard; sale=vec4(mix(vec3(.62,.69,.8),mix(tinta.rgb,vec3(.22,.33,.52),.25),vT),1.); }`;
// copas de los árboles
export const VE = LUGAR + `
layout(location=0) in vec3 aP; layout(location=1) in vec4 aC; out vec3 vN; out vec3 vW; flat out float vK; out vec3 vG;
void main(){ float u=clamp(etapa(aC.xyz,11),0.,1.); vK=smoothstep(.2,.6,u); vN=aP; vG=aC.xyz+aP*aC.w; vW=vG; vW.xy+=vec2(sin(tie.x*.9+aC.x*.35)*.06,sin(tie.x*.7+aC.y*.3)*.05);
#ifdef SOMBRA
gl_Position=vK<.02?vec4(2.,2.,2.,1.):VPb*vec4(vW,1.);
#else
gl_Position=vK<.02?vec4(2.,2.,2.,1.):VP*vec4(vW,1.);
#endif
}`;
export const FE = RUIDO + LUZ_ + `in vec3 vN; in vec3 vW; flat in float vK; in vec3 vG; out vec4 sale; void main(){ if(grano(vG)>vK*1.02) discard; vec3 n=normalize(vN+(vec3(grano(vG*.8),grano(vG*.8+9.),grano(vG*.8+21.))-.5)*.9); float s=sombra(vW,n); if(s<0.) s=1.; sale=vec4(tono(.20,clamp(.26+.22*n.z+.75*max(dot(n,sol.xyz),0.)*s,0.,1.)),1.); }`;
export const VL = LUGAR + `
layout(location=0) in vec3 aO; layout(location=1) in vec3 aU; layout(location=2) in vec3 aV; layout(location=3) in vec4 aD; out vec2 vQ; flat out float vT; flat out float vF;
void main(){ vec3 O=aO,U=aU,V=aV; ${MOV} int m=gl_VertexID; vec2 q=vec2(m&1,m>>1); vQ=vec2(q.x,1.-q.y); vT=aD.x; vF=vi*smoothstep(.5,1.,vi); vec3 p=O+U*q.x+V*q.y; bool es=dot(cross(U,V),ojo.xyz-p)<=0.; gl_Position=vF<=.01||es?vec4(2.,2.,2.,1.):VP*vec4(p,1.); gl_Position.z-=.0006*gl_Position.w; }`;
// el título también sale del polvo: cada punto viene en el viento y se acomoda en su letra; luego la letra de verdad toma su lugar
export const VT = COMUN + `
layout(location=0) in vec4 aA; uniform float ti; uniform float gru; flat out float vR; flat out float vA;
void main(){ vec4 z=azar4(uint(gl_VertexID)+50021u); float k=clamp((ti-.25-.9*aA.z-.5*z.x)/1.35,0.,1.),e=1.-k,w=1.-e*e*e; vec2 q=aA.xy+vec2(-(260.+520.*z.y),-(40.+330.*z.w*z.w))*(1.-w)+rizo(aA.xy*1.4+z.xy*60.,tie.x*1.6)*(6.+60.*z.z)*(1.-w); punto(q,-.99,gru*(.85+.3*z.w)*(.8+.2*w),smoothstep(0.,.25,k)*(.55+.45*w)*smoothstep(3.7,3.1,ti),vR,vA); }`;
