// Programas de «De polvo a nave». Lo común viene de «Qué hacemos»; aquí cada partícula sabe de qué pieza es y en qué etapa va la obra en su lugar
import { COMUN, VIA, CAMPOS as C0, NT, FP, VM as V0, VC, FL } from "../servicios/glsl.js"; export { NT, FP, VC, FL };
export const CAMPOS = [...C0, ["pz", "vec4", 16], ["pc", "vec4", 16], ["lj", "vec4", 16], ["av", "vec4"], ["ter", "vec4"]];
// pz: desde dónde llega cada pieza · pc: etapa en que empieza y termina de llegar, cada cuántos metros se parte, corrimiento · lj: separación con la nave abierta · av: F, G, largo, lugar del símbolo del frente · ter: nube de polvo, segundos desde que apareció
export const VM = V0.replace("p.x<11.||p.x>53.", "p.x<11.||p.x>av.z-19.").replace("||q.x<-4.||q.y<-38.||q.x>62.||q.y>26.", "");
const LUGAR = `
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
    float A=av.x+av.y*clamp(h.x,-70.,av.z+60.)/av.z; vec2 fl=max(vec2(-16.,-47.)-h.xy,h.xy-vec2(av.z+90.,46.)); float fu=smoothstep(0.,14.,max(fl.x,fl.y)),m=max(1.-smoothstep(.85,1.65,A),fu),fr=(1.-abs(m*2.-1.))*(1.-fu); p.z=relieve(h.xy)*m-.03; a*=mix(z.y<.3?.8:0.,1.,smoothstep(.1,.7,m)); r*=mix(.8,1.,m);
    vec2 dd=(h.xy-vec2(av.z*.5,2.))/vec2(av.z*.5+74.,104.); a*=smoothstep(1.,.5,length(dd))*.92;
    float vu=max(fr*.42,ter.x*.3); if(z.x<vu){ float T=2.4+2.8*z.y,f=fract(t/T+z.z); p+=vec3(1.,.08,0.)*f*(6.+20.*z.w)+vec3(0.,0.,f*(.6+5.*z.y*z.y))+flu(h*.22,t)*f*1.8; a*=smoothstep(0.,.1,f)*(1.-f); suelta=true; }
  } else {
    float uu=etapa(h,k),u=clamp(uu,0.,1.); if(copa) p+=vec3(sin(t*.9+h.x*.35)*.06,sin(t*.7+h.y*.3)*.05,0.);
    bool nave=gr<2.5||gr>5.5;
    // una onda de luz recorre la nave lista
    float fr=smoothstep(8.,0.,abs(h.x*.9+h.z*.7-h.y*.25-aj.z))*aj.y; if(fr>0.){ float s=gr>7.5&&gr<8.5?.06:nave?1.:.1,l=z.x*z.x*z.x*z.x; p+=(n*(.05+1.5*l)+vec3(0.,0.,2.4*l*z.y)+vec3(8.,.6,0.)*l*z.w+flu(h*.4,t*1.1)*1.6*l)*fr*s; r*=1.+.14*fr*s; suelta=l>.25; }
    // de las orillas se desprende polvo; al asentarse una pieza, levanta un poco más
    float as=smoothstep(.97,1.02,uu)*smoothstep(1.55,1.05,uu),ha=(gr<1.5?.02:gr<2.5?.02:gr>5.5&&gr<6.5?.02:.005)*(linea&&nave?1.6:1.)*(1.+5.*as); if(u>=1.&&z.x<ha){ float T=4.5+4.*z.y,f=fract(t/T+z.z); p+=n*f*(.4+1.6*z.w)+vec3(1.,.08,0.)*f*f*15.*(.3+.7*z.w)+flu(h*.33+vec3(floor(z.y*4.)),t*.5)*f*1.8+vec3(0.,0.,f*(.5+1.2*z.y)); r*=smoothstep(0.,.08,f)*(1.-f*.6); a*=1.-f*f; suelta=true; }
    p=pone(p,h,k,u); if(uu<1.) suelta=true;
    vec2 bo=smoothstep(vec2(-24.,av.z+72.),vec2(-8.,av.z+30.),vec2(h.x)); if(k==12||k==0) a*=bo.x*(1.-bo.y);
    // antes de ser nave, es polvo
    if(uu<.34){ float w=clamp((uu-.02-.12*z.y)/.2,0.,1.); w=w*w*(3.-2.*w); float al; vec3 d=polvo(h,z,t,al); al*=step(z.x,ter.x)*.85; float g=sin(3.14159*w); vec3 o=mix(d,p,w); o+=flu(h*.16+z.xyz*2.,t*1.2)*g*3.2+vec3(-9.,-2.,3.+7.*z.w)*g*.55; p=o; a*=mix(al,1.,w); r*=mix(.86,1.,w); suelta=w<.98; }
  }
  if(cae>0.){ p.z+=cae*(26.+58.*z.x); p.x+=cae*(-22.+30.*z.w)+flu(h*.12,t)[0]*cae*6.; a*=smoothstep(0.,.12,kf); suelta=true; }
  if(p.z<-1.4){ punto(vec2(0.),0.,0.,0.,vR,vA); return; }
  vec4 c=VP*vec4(p,1.); if(c.w<1.||a<.012){ punto(vec2(0.),0.,0.,0.,vR,vA); return; } vec2 q=pant(c); if(suelta||k==13) a*=libre(q); a*=smoothstep(0.,60.,q.y); if(k==13||k==12||k==0||suelta) a*=1.-smoothstep(-10.,54.,q.y-lug.y-lug.w); punto(q,c.z/c.w-.00042,r,a,vR,vA);
}`;
const MOV = `float vi=1.; int k=int(aD.y/16.+.01); if(aD.z>=0.){ int i=int(aD.z+.5); vec4 a=mov[i*3],b=mov[i*3+1],c=mov[i*3+2]; O=vec3(dot(a,vec4(O,1.)),dot(b,vec4(O,1.)),dot(c,vec4(O,1.))); U=vec3(dot(a.xyz,U),dot(b.xyz,U),dot(c.xyz,U)); V=vec3(dot(a.xyz,V),dot(b.xyz,V),dot(c.xyz,V)); vi=vis[i>>2][i&3]; } else { float u=clamp(etapa(O+(U+V)*.5,k),0.,1.); vi=smoothstep(.16,.32,u); O=pone(O,O+(U+V)*.5,k,u); }`;
export const VB = LUGAR + `
layout(location=0) in vec3 aO; layout(location=1) in vec3 aU; layout(location=2) in vec3 aV; layout(location=3) in vec4 aD; flat out vec4 vD; flat out vec3 vN; flat out float vK;
void main(){ vec3 O=aO,U=aU,V=aV; ${MOV} int m=gl_VertexID; vec2 q=vec2(m&1,m>>1); if(aD.x>3.5&&aD.x<4.5&&m==3) q=vec2(1.,0.); vD=vec4(aD.x,aD.y-16.*float(k),aD.zw); vK=aD.z>=0.?1.:vi; vN=normalize(cross(U,V)); gl_Position=vi<=(aD.z>=0.?.5:.3)?vec4(2.,2.,2.,1.):VP*vec4(O+U*q.x+V*q.y,1.); }`;
export const FB = `flat in vec4 vD; flat in vec3 vN; flat in float vK; out vec4 sale; void main(){ bool piso=vD.y>2.5&&vD.y<5.5; float l=piso?0.:clamp(dot(vN,sol.xyz)*.9+.35,0.,1.)*(vD.w>.5?.45:1.); sale=vec4(mix(mix(pag.rgb,hoja.rgb,l*.75*vK),tinta.rgb,vD.x>.5&&vD.x<1.5&&vD.w>.98?vK*vK:0.),1.); }`;
export const VL = LUGAR + `
layout(location=0) in vec3 aO; layout(location=1) in vec3 aU; layout(location=2) in vec3 aV; layout(location=3) in vec4 aD; out vec2 vQ; flat out float vT; flat out float vF;
void main(){ vec3 O=aO,U=aU,V=aV; ${MOV} int m=gl_VertexID; vec2 q=vec2(m&1,m>>1); vQ=vec2(q.x,1.-q.y); vT=aD.x; vF=vi*smoothstep(.5,1.,vi); vec3 p=O+U*q.x+V*q.y; bool es=dot(cross(U,V),ojo.xyz-p)<=0.; gl_Position=vF<=.01||es?vec4(2.,2.,2.,1.):VP*vec4(p,1.); gl_Position.z-=.0006*gl_Position.w; }`;
// el título también sale del polvo: cada punto viene en el viento y se acomoda en su letra; luego la letra de verdad toma su lugar
export const VT = COMUN + `
layout(location=0) in vec4 aA; uniform float ti; uniform float gru; flat out float vR; flat out float vA;
void main(){ vec4 z=azar4(uint(gl_VertexID)+50021u); float k=clamp((ti-.25-.9*aA.z-.5*z.x)/1.35,0.,1.),e=1.-k,w=1.-e*e*e; vec2 q=aA.xy+vec2(-(260.+520.*z.y),-(40.+330.*z.w*z.w))*(1.-w)+rizo(aA.xy*1.4+z.xy*60.,tie.x*1.6)*(6.+60.*z.z)*(1.-w); punto(q,-.99,gru*(.85+.3*z.w)*(.8+.2*w),smoothstep(0.,.25,k)*(.55+.45*w)*smoothstep(3.7,3.1,ti),vR,vA); }`;
