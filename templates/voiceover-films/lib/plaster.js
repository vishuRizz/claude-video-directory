// GoOrderly campaign · procedural white sculpted-plaster relief (WebGL2 fragment shader). makePlaster(W,H).draw(t,{scale,light,cam}) -> canvas
(function(){
function makePlaster(W,H){
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;
 const gl=cv.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true,premultipliedAlpha:false});
 const vs=`#version 300 es
 in vec2 p;out vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0,1);}`;
 const fs=`#version 300 es
 precision highp float;in vec2 uv;uniform float t;uniform vec2 res;uniform float sc;uniform vec2 off;uniform float rot;out vec4 o;
 float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float vn(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),u.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),u.x),u.y);}
 float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}
 // flowing carved ridges: many parallel grooves bent by a slow domain warp, with big swells
 float H(vec2 p){
  vec2 q=vec2(fbm(p*.5+vec2(0,t*.012)),fbm(p*.5+vec2(5.2,1.3-t*.01)));
  float sw=fbm(p*.38+q*1.6);                     // big sculpted swells
  float g=sin(sw*420.0+p.x*3.0);                   // grooves follow the swell contours
  float grooves=pow(.5+.5*g,1.3);
  return sw*1.1+grooves*.0035;}
 void main(){
  vec2 p=(uv-.5)*vec2(res.x/res.y,1.)*sc;float c=cos(rot),s=sin(rot);p=mat2(c,-s,s,c)*p+off;
  float e=.0025*sc;float h=H(p);float hx=H(p+vec2(e,0))-h,hy=H(p+vec2(0,e))-h;
  vec3 n=normalize(vec3(-hx/e*.16,-hy/e*.16,1.));
  vec3 L=normalize(vec3(-.55,.62,.72));
  float wrap=clamp((dot(n,L)+.35)/1.35,0.,1.);
  vec3 Hh=normalize(L+vec3(0,0,1));float sp=pow(max(dot(n,Hh),0.),30.)*.12;
  float cav=clamp(.97+.2*(h-.55),.88,1.);
  vec3 alb=vec3(.972,.966,.958);
  vec3 col=alb*(.42+.70*wrap)*cav+sp;
  o=vec4(pow(clamp(col,0.,1.),vec3(1./1.0)),1.);}`;
 const sh=(ty,s)=>{const x=gl.createShader(ty);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x};
 const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);gl.useProgram(pr);
 const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
 const lp=gl.getAttribLocation(pr,'p');gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);gl.enableVertexAttribArray(lp);
 const U=n=>gl.getUniformLocation(pr,n);
 return {canvas:cv,draw(t,o={}){gl.viewport(0,0,W,H);gl.uniform1f(U('t'),t);gl.uniform2f(U('res'),W,H);gl.uniform1f(U('sc'),o.scale||3.2);
  gl.uniform2f(U('off'),...(o.off||[0,0]));gl.uniform1f(U('rot'),o.rot||0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);return cv}};
}
window.makePlaster=makePlaster;
})();
