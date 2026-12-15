#include <bits/stdc++.h>
using namespace std;
using P=void*;
using U=unsigned;
extern "C"{
P eglGetDisplay(P);int eglInitialize(P,int*,int*);int eglBindAPI(int);int eglChooseConfig(P,int*,P*,int,int*);P eglCreatePbufferSurface(P,P,int*);P eglCreateContext(P,P,P,int*);int eglMakeCurrent(P,P,P,P); const char*glGetString(int);
void glEnable(int),glDisable(int),glClearColor(float,float,float,float),glClear(int),glVertexPointer(int,int,int,P),glNormalPointer(int,int,P),glTexCoordPointer(int,int,int,P),glEnableClientState(int),glDrawElements(int,int,int,P),glReadPixels(int,int,int,int,int,int,P),glDepthMask(unsigned char),glViewport(int,int,int,int),glBlendFunc(int,int),glMatrixMode(int),glLoadMatrixf(float*),glLoadIdentity(),glActiveTexture(int),glGenTextures(int,U*),glBindTexture(int,U),glTexParameteri(int,int,int),glTexImage2D(int,int,int,int,int,int,int,int,P),glTexSubImage2D(int,int,int,int,int,int,int,int,P),glGenerateMipmap(int),glGenFramebuffers(int,U*),glBindFramebuffer(int,U),glFramebufferTexture2D(int,int,int,U,int),glBegin(int),glEnd(),glVertex2f(float,float),glUniform1f(int,float),glUniform1i(int,int),glUniform3fv(int,int,float*),glUniform2f(int,float,float),glUniformMatrix4fv(int,int,unsigned char,float*),glLinkProgram(U),glUseProgram(U),glCompileShader(U),glAttachShader(U,U),glShaderSource(U,int,const char**,int*),glGetShaderInfoLog(U,int,int*,char*),glGetProgramInfoLog(U,int,int*,char*);
U glCreateShader(int),glCreateProgram(),glGetError();int glGetUniformLocation(U,const char*);
}
void init(int W,int H){
 setenv("EGL_PLATFORM","surfaceless",1);P d=eglGetDisplay(0),cf;int n;assert(eglInitialize(d,0,0));eglBindAPI(0x30a2);
 int a[]={0x3033,1,0x3040,8,0x3024,8,0x3023,8,0x3022,8,0x3025,24,0x3038};assert(eglChooseConfig(d,a,&cf,1,&n)&&n);
 int b[]={0x3057,W,0x3056,H,0x3038};P s=eglCreatePbufferSurface(d,cf,b);P c=eglCreateContext(d,cf,0,nullptr);assert(eglMakeCurrent(d,s,s,c));cerr<<glGetString(0x1f02)<<" "<<glGetString(0x1f01)<<endl;
}
#ifdef TRY
int main(){init(360,640);}
#endif
#ifndef TRY
U prog;
U program(const char* vs,const char* fs){
 U p=glCreateProgram();char log[4096]={};
 for(auto s:{vs,fs}){
  U sh=glCreateShader(s==vs?35633:35632);glShaderSource(sh,1,&s,nullptr);glCompileShader(sh);glGetShaderInfoLog(sh,4095,nullptr,log);if(*log)cerr<<log;glAttachShader(p,sh);
 }
 glLinkProgram(p);glGetProgramInfoLog(p,4095,nullptr,log);if(*log)cerr<<log;
 return p;
}
int loc(const char*k){return glGetUniformLocation(prog,k);}
void scalar(const char*k,float f){glUniform1f(loc(k),f);}
void vec(const char*k,float*f){glUniform3fv(loc(k),1,f);}
void bind(U a,int slot=0){glActiveTexture(33984+slot);glBindTexture(3553,a);}
U texture(int w,int h,int type=0){
 U id;glGenTextures(1,&id);bind(id);
 glTexParameteri(3553,10241,9729);glTexParameteri(3553,10240,9729);
 if(type){glTexParameteri(3553,10242,33071);glTexParameteri(3553,10243,33071);}
 glTexImage2D(3553,0,type==1?34842:type==2?33190:32856,w,h,0,type==2?6402:6408,type==2?5125:5121,nullptr);
 return id;
}
struct RT{
 U id,img,dep=0;int w,h;
 RT(int W,int H,bool depth=false):w(W),h(H){
 glGenFramebuffers(1,&id);use();img=texture(w,h,1);glFramebufferTexture2D(36160,36064,3553,img,0);
 if(depth){dep=texture(w,h,2);glFramebufferTexture2D(36160,36096,3553,dep,0);}
 }
 void use(){glBindFramebuffer(36160,id);glViewport(0,0,w,h);}
};
struct Geo{vector<float> p,n,uv;vector<U> ix;};
template<class T> void readin(T*p,int n){if(fread(p,sizeof(T),n,stdin)!=n)exit(0);}
int num(){int i;readin(&i,1);return i;}
template<class T>void arr(vector<T>&v,int n){v.resize(n);readin(v.data(),n);}
void quad(){glBegin(7);glVertex2f(-1,-1);glVertex2f(1,-1);glVertex2f(1,1);glVertex2f(-1,1);glEnd();}
int main(int argc,char**argv){
 int W=atoi(argv[1]),H=round(W*16./9);init(W,H);RT raw(W,H,true),bright(W/4,H/4),soft(W/16,H/16);
 U p=program(R"(#version 130
 uniform mat4 model;out vec3 N,P;out vec2 uv;
 void main(){P=(model*gl_Vertex).xyz;N=normalize(gl_NormalMatrix*gl_Normal);uv=gl_MultiTexCoord0.xy;gl_Position=gl_ProjectionMatrix*gl_ModelViewMatrix*gl_Vertex;})",R"(#version 130
 in vec3 N,P;in vec2 uv;
 uniform sampler2D img;uniform float mapped,basic,opacity,rough,fog,off;
 uniform vec2 rep;
 uniform vec3 tint,sky,ground,key,rim,fill,pos,eye,haze;
 vec3 brdf(vec3 n,vec3 e,vec3 l,vec3 light,vec3 c){
 float nl=max(dot(n,l),0.);
 float spec=pow(max(0.,dot(n,normalize(l+e))),mix(88.,9.,rough));
 return light*(c*nl*.318+vec3(spec*(.15-.125*rough)*nl));
 }
 void main(){
 vec2 u=uv*rep+vec2(0,off);
 vec4 a=mapped>0.?texture(img,vec2(u.x,1.-u.y)):vec4(1.);
 vec3 c=tint*pow(a.rgb,vec3(2.2));
 vec3 n=normalize(N),e=normalize(eye-P),d=pos-P;
 vec3 rgb=c;
 if(basic<.5){
 rgb=c*mix(ground,sky,n.y*.5+.5)*.318
 +brdf(n,e,normalize(vec3(-2.6,3.75,3.6)),key,c)
 +brdf(n,e,normalize(vec3(2.6,2.,-3.)),rim,c)
 +brdf(n,e,normalize(d),fill/max(.29,dot(d,d)),c);
 float edge=pow(1.-max(0.,dot(n,e)),3.);
 rgb+=edge*.045*rim*max(.0,dot(n,normalize(vec3(2.,2.,-1.))));
 }
 float z=gl_FragCoord.z/gl_FragCoord.w;
 gl_FragColor=vec4(mix(haze,rgb,exp(-fog*fog*z*z)),a.a*opacity);
 })");
 auto vs=R"(#version 130
 out vec2 v;void main(){v=gl_Vertex.xy*.5+.5;gl_Position=gl_Vertex;})";
 U down=program(vs,R"(#version 130
 in vec2 v;uniform sampler2D src;uniform vec2 stepUV;uniform float threshold;
 void main(){vec3 c=vec3(0);for(int i=0;i<4;i++){vec2 off=vec2(i%2,i/2)*2.-1.;c+=max(texture(src,v+stepUV*off).rgb-vec3(threshold),vec3(0))*.25;}gl_FragColor=vec4(c,1);})");
 ifstream in("lens.frag");string src((istreambuf_iterator<char>(in)),{});U finish=program(vs,src.c_str());
 map<int,Geo> geos;map<int,U> maps;vector<unsigned char> data,pix(W*H*4);
 glEnableClientState(32884);glEnableClientState(32885);glEnableClientState(32888);
 for(;;){
 int frame=num(),count=num();float a[67];readin(a,67);
 raw.use();glDepthMask(1);glEnable(2929);glEnable(2884);glDisable(3042);glClearColor(a[35],a[36],a[37],1);glClear(16640);
 glUseProgram(prog=p);glMatrixMode(5889);glLoadMatrixf(a);glMatrixMode(5888);
 vec("eye",a+32);vec("haze",a+38);scalar("fog",a[41]);vec("sky",a+42);vec("ground",a+45);vec("key",a+48);vec("rim",a+51);vec("fill",a+54);vec("pos",a+57);
 for(int j=0;j<count;j++){
  int id=num();Geo&g=geos[abs(id)];
  if(id<0){int n=num(),k=num();arr(g.p,n*3);arr(g.n,n*3);arr(g.uv,n*2);arr(g.ix,k);}
  int im=num();if(im<0){
   int w=num(),h=num();arr(data,w*h*4);auto &tex=maps[-im];if(!tex)tex=texture(w,h);
   bind(tex);glTexSubImage2D(3553,0,0,0,w,h,6408,5121,data.data());
   if(w!=1024||h!=512){glGenerateMipmap(3553);glTexParameteri(3553,10241,9987);}
  }
  int basic=num(),blend=num(),write=num();float b[24];readin(b,24);
  if(blend){glEnable(3042);glBlendFunc(770,blend==2?1:771);}
  glDepthMask(write);glLoadMatrixf(a+16);
  extern void apply(float*);apply(b);
  glUniformMatrix4fv(loc("model"),1,0,b);vec("tint",b+16);scalar("opacity",b[19]);scalar("rough",b[20]);glUniform2f(loc("rep"),b[21],b[22]);scalar("off",b[23]);scalar("basic",basic);scalar("mapped",im?1:0);
  bind(maps[abs(im)]);
  glVertexPointer(3,5126,0,g.p.data());glNormalPointer(5126,0,g.n.data());glTexCoordPointer(2,5126,0,g.uv.data());glDrawElements(4,g.ix.size(),5125,g.ix.data());
 }
 glDisable(3042);glDisable(2929);glDisable(2884);
 glUseProgram(prog=down);bright.use();bind(raw.img);glUniform2f(loc("stepUV"),1.f/W,1.f/H);scalar("threshold",.73);quad();
 soft.use();bind(bright.img);glUniform2f(loc("stepUV"),4.f/W,4.f/H);scalar("threshold",0);quad();
 glBindFramebuffer(36160,0);glViewport(0,0,W,H);glUseProgram(prog=finish);bind(raw.img);bind(raw.dep,1);bind(soft.img,2);bind(bright.img,3);
 glUniform1i(loc("dep"),1);glUniform1i(loc("glow"),2);glUniform1i(loc("nearGlow"),3);glUniform2f(loc("size"),W,H);
 int ix=60;for(auto k:{"heat","bloom","sat","exposure","vig","focus","blur"})scalar(k,a[ix++]);
 quad();glReadPixels(0,0,W,H,6408,5121,pix.data());
 int y=num(),h=num();arr(data,W*h*4);
 for(int j=0;j<h;j++)for(int x=0;x<W;x++){
  auto d=&data[(j*W+x)*4],s=&pix[((H-1-y-j)*W+x)*4];
  for(int i=0;i<3;i++)s[i]=(s[i]*(255-d[3])+d[i]*d[3]+127)/255;
 }
 if(int err=glGetError()){cerr<<"GL "<<err<<endl;return 1;}
 fwrite(&frame,4,1,stdout);fwrite(pix.data(),1,pix.size(),stdout);
 }
}
extern "C" void glMultMatrixf(float*);
void apply(float*b){glMultMatrixf(b);}
#endif
