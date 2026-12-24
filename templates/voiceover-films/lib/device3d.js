// GoOrderly campaign · real 3D device renderer (raw WebGL2, no deps).
// device3D(spec) -> {draw(uiCanvas, pose) -> canvas}. Units = px at z=0. Studio lighting, metal frame, glass.
(function(){
function makeDevice(spec){
 const {W,H,w,h,r,d,b=14,screen}=spec;           // body w×h px, corner r, depth d, edge round b; screen={inset, r}
 const gl_c=document.createElement('canvas');gl_c.width=W;gl_c.height=H;
 const gl=gl_c.getContext('webgl2',{antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:true,alpha:true});
 if(!gl) throw new Error('webgl2 unavailable');
 // ---- geometry ----
 const M=14,outline=[];                               // rounded rect outline + outward normals
 const cs=[[w/2-r,h/2-r,0],[-(w/2-r),h/2-r,Math.PI/2],[-(w/2-r),-(h/2-r),Math.PI],[w/2-r,-(h/2-r),1.5*Math.PI]];
 for(const [cx,cy,a0] of cs)for(let i=0;i<=M;i++){const a=a0+i/M*Math.PI/2;outline.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r,Math.cos(a),Math.sin(a)])}
 const prof=[];const S=8;                             // edge profile (off,z,ns,nz)
 for(let i=0;i<=S;i++){const th=i/S*Math.PI/2;prof.push([-b+b*Math.sin(th),d/2-b+b*Math.cos(th),Math.sin(th),Math.cos(th)])}
 for(let i=0;i<=S;i++){const th=Math.PI/2+i/S*Math.PI/2;prof.push([-b+b*Math.sin(th),-(d/2-b)+b*Math.cos(th),Math.sin(th),Math.cos(th)])}
 const V=[];const push=(x,y,z,nx,ny,nz,m)=>V.push(x,y,z,nx,ny,nz,m);
 const N=outline.length;
 for(let j=0;j<N;j++){const p=outline[j],q=outline[(j+1)%N];
  for(let k=0;k<prof.length-1;k++){const A=prof[k],B=prof[k+1];
   const v=(o,P)=>[o[0]+o[2]*P[0],o[1]+o[3]*P[0],P[1],o[2]*P[2],o[3]*P[2],P[3]];
   const a=v(p,A),bq=v(q,A),c2=v(q,B),dd=v(p,B);
   for(const t of [a,bq,c2,a,c2,dd])push(...t,1)}
  // front + back fans
  const fi=(o,z)=>[o[0]-o[2]*b,o[1]-o[3]*b,z];
  const f0=fi(p,d/2),f1=fi(q,d/2);push(0,0,d/2,0,0,1,0);push(...f0,0,0,1,0);push(...f1,0,0,1,0);
  const k0=fi(p,-d/2),k1=fi(q,-d/2);push(0,0,-d/2,0,0,-1,2);push(...k1,0,0,-1,2);push(...k0,0,0,-1,2)}
 const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(V),gl.STATIC_DRAW);const NV=V.length/7;
 // ---- shaders ----
 const vs=`#version 300 es
 in vec3 aP;in vec3 aN;in float aM;uniform mat3 uR;uniform float uS;uniform vec3 uO;uniform vec2 uWH;uniform float uD;
 out vec3 vW;out vec3 vN;out vec2 vL;out float vM;
 void main(){vec3 p=uR*(aP*uS)+uO;vW=p;vN=uR*aN;vL=aP.xy;vM=aM;float w=(uD-p.z)/uD;gl_Position=vec4(p.x/(uWH.x*.5),p.y/(uWH.y*.5),(-p.z/4000.)*w,w);}`;
 const fs=`#version 300 es
 precision highp float;in vec3 vW;in vec3 vN;in vec2 vL;in float vM;uniform sampler2D uT;uniform vec4 uScr;uniform float uSR;uniform float uD;uniform float uGlow;uniform vec3 uBody;out vec4 o;
 float sdr(vec2 p,vec2 hs,float r){vec2 q=abs(p)-hs+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
 vec3 env(vec3 R){ // studio: big top softbox, right strip, left fill, dark floor
  float top=smoothstep(.35,.75,R.y)*smoothstep(-.9,-.2,R.z*.0-abs(R.x)+.2);
  float strip=smoothstep(.78,.92,R.x)*smoothstep(-.6,.4,R.y)*1.1;
  float fill=smoothstep(.75,.95,-R.x)*smoothstep(-.3,.6,R.y)*.35;
  float hor=.06+.05*smoothstep(-.4,.4,R.y);
  return vec3(hor+top*1.25+strip+fill);}
 void main(){vec3 N=normalize(vN);vec3 V=normalize(vec3(0,0,uD)-vW);vec3 R=reflect(-V,N);float fr=pow(1.-max(dot(N,V),0.),5.);
  vec3 col;float a=1.;
  if(vM<.5){ // front glass
   vec2 sp=vL-uScr.xy;float dS=sdr(sp,uScr.zw,uSR);
   vec3 g=vec3(.012);
   if(dS<0.){vec2 uv=vec2(sp.x/(2.*uScr.z)+.5,.5-sp.y/(2.*uScr.w));vec3 tx=texture(uT,uv).rgb;tx=pow(tx,vec3(2.2));g=tx*uGlow;}
   float aa=smoothstep(0.,1.5,-dS);g=mix(vec3(.012),g,aa);
   vec3 refl=env(R)*(.035+.6*fr);col=g+refl*.9;
  }else if(vM<1.5){ // metal frame
   vec3 e=env(R);col=uBody*.35+e*mix(vec3(.55),vec3(.95),fr)*.85;
  }else{ col=uBody*.6+env(R)*.08;}
  col=col/(1.+col*.15);o=vec4(pow(col,vec3(1./2.2))*a,a);}`;
 const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x};
 const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);
 if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
 const L=n=>gl.getAttribLocation(pr,n),U=n=>gl.getUniformLocation(pr,n);
 gl.vertexAttribPointer(L('aP'),3,gl.FLOAT,false,28,0);gl.enableVertexAttribArray(L('aP'));
 gl.vertexAttribPointer(L('aN'),3,gl.FLOAT,false,28,12);gl.enableVertexAttribArray(L('aN'));
 gl.vertexAttribPointer(L('aM'),1,gl.FLOAT,false,28,24);gl.enableVertexAttribArray(L('aM'));
 const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 const ext=gl.getExtension('EXT_texture_filter_anisotropic');if(ext)gl.texParameterf(gl.TEXTURE_2D,ext.TEXTURE_MAX_ANISOTROPY_EXT,8);
 gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);gl.frontFace(gl.CCW);gl.disable(gl.CULL_FACE);
 const sw=w/2-screen.inset,shh=h/2-screen.inset;
 function rot(rx,ry,rz){const cx=Math.cos(rx),sx=Math.sin(rx),cy=Math.cos(ry),sy=Math.sin(ry),cz=Math.cos(rz),sz=Math.sin(rz);
  // R = Ry*Rx*Rz (column-major for GL)
  const Rz=[cz,sz,0,-sz,cz,0,0,0,1],Rx=[1,0,0,0,cx,sx,0,-sx,cx],Ry=[cy,0,-sy,0,1,0,sy,0,cy];
  const mul=(A,B)=>{const C=new Array(9);for(let i=0;i<3;i++)for(let j=0;j<3;j++){let s=0;for(let k=0;k<3;k++)s+=A[k*3+j]*B[i*3+k];C[i*3+j]=s}return C};
  return mul(Ry,mul(Rx,Rz))}
 return {canvas:gl_c,draw(ui,pose){ // pose: {x,y (screen px centre), s, rx,ry,rz, z, glow}
  gl.viewport(0,0,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,ui);gl.generateMipmap(gl.TEXTURE_2D);
  gl.uniformMatrix3fv(U('uR'),false,new Float32Array(rot(pose.rx||0,pose.ry||0,pose.rz||0)));gl.uniform1f(U('uS'),pose.s||1);
  gl.uniform3f(U('uO'),pose.x-W/2,H/2-pose.y,pose.z||0);gl.uniform2f(U('uWH'),W,H);gl.uniform1f(U('uD'),spec.D||3200);
  gl.uniform4f(U('uScr'),0,0,sw,shh);gl.uniform1f(U('uSR'),screen.r);gl.uniform1f(U('uGlow'),pose.glow??1);gl.uniform3fv(U('uBody'),spec.body||[.03,.03,.032]);
  gl.uniform1i(U('uT'),0);gl.drawArrays(gl.TRIANGLES,0,NV);return gl_c}};
}
window.makeDevice=makeDevice;
})();
