import type { Mesh, Vec } from "./geometry";
import type { Pose } from "./input";

export interface View {
  angle?: Vec;
  offset?: Vec;
  height: number; // world units in the vertical field at z=0
  distance?: number;
  intensity?: number;
}
export interface Sculpture {
  parts: Mesh[];
  compose: (pose: Pose, canvas: HTMLCanvasElement, draw: (index: number, view: View) => void) => void;
}
export type Factory = () => Promise<{ create: () => Sculpture }>;

const vertex = `#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec4 finish;
uniform vec3 angle, offset;
uniform vec4 lens;
out vec3 N, P;
out vec4 M;
mat2 rotation(float a) {
  float c=cos(a), s=sin(a);
  return mat2(c,s,-s,c);
}
vec3 orbit(vec3 v) {
  v.xz=rotation(-angle.y)*v.xz;
  v.yz=rotation(angle.x)*v.yz;
  v.xy=rotation(angle.z)*v.xy;
  return v;
}
void main(){
  P=orbit(position)+offset;
  N=orbit(normal);
  M=finish;
  gl_Position=vec4(P.xy*lens.xy, -P.z*lens.z, 1.-P.z*lens.w);
}`;

const fragment = `#version 300 es
precision highp float;
in vec3 N,P;
in vec4 M;
uniform vec4 light;
out vec4 color;
void main() {
  vec3 n=normalize(N);
  if(n.z<0.) n=-n;
  vec3 l=normalize(vec3(-.52+light.x*.65,.87-light.y*.42,.52));
  vec3 v=normalize(vec3(-P.xy*.12,1.));
  vec3 r=reflect(-v,n);
  float key=max(dot(l,n),0.);
  float spec=pow(max(dot(r,l),0.),22.);
  float edge=pow(1.-abs(dot(v,n)),3.);
  float strip=smoothstep(.82,.99,cos(r.x*6.+r.y*2.5-light.x*.9+light.y*.5));
  float gloss=.38*strip+.56*spec+.29*edge;
  vec3 base=M.rgb*(.40+.64*key+.17*light.z+.16*r.y);
  vec3 shaded=base+(M.rgb+.09)*gloss;
  vec3 result=mix(shaded, M.rgb*1.18,M.a)*light.w;
  color=vec4(result,1.);
}`;

export function renderer(gl: WebGL2RenderingContext, art: Sculpture) {
  const program = gl.createProgram()!;
  const buffers: WebGLBuffer[] = [];
  function dispose() {
    for (const buffer of buffers) gl.deleteBuffer(buffer);
    gl.useProgram(null);
    gl.deleteProgram(program);
  }
  function shader(type: number, source: string) {
    const object = gl.createShader(type)!;
    gl.shaderSource(object, source);
    gl.compileShader(object);
    gl.attachShader(program,object);
    gl.deleteShader(object);
  }
  try {
    shader(gl.VERTEX_SHADER,vertex);
    shader(gl.FRAGMENT_SHADER,fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) || "Scene unavailable");
    gl.useProgram(program);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    for (let i=0; i<3; i++) gl.enableVertexAttribArray(i);
    const counts = art.parts.map(part => {
      const buffer = gl.createBuffer()!;
      buffers.push(buffer);
      gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
      gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(part.vertices),gl.STATIC_DRAW);
      const count = part.vertices.length/10;
      part.vertices.length=0;
      return count;
    });
    const [angle,offset,lens,light] = ["angle","offset","lens","light"].map(name => gl.getUniformLocation(program,name));
    function render(pose: Pose, canvas: HTMLCanvasElement) {
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      art.compose(pose,canvas,(i,view) => {
        gl.bindBuffer(gl.ARRAY_BUFFER,buffers[i]);
        gl.vertexAttribPointer(0,3,gl.FLOAT,false,40,0);
        gl.vertexAttribPointer(1,3,gl.FLOAT,false,40,12);
        gl.vertexAttribPointer(2,4,gl.FLOAT,false,40,24);
        gl.uniform3fv(angle,view.angle || [0,0,0]);
        gl.uniform3fv(offset,view.offset || [0,0,0]);
        gl.uniform4f(lens,2*canvas.height/canvas.width/view.height,2/view.height,.65/view.height,1/(view.distance || view.height*3));
        gl.uniform4f(light,pose.x,pose.y,Number(pose.light),view.intensity ?? 1);
        gl.drawArrays(gl.TRIANGLES,0,counts[i]);
      });
    }
    return { render, dispose };
  } catch (error) {
    dispose();
    throw error;
  }
}
