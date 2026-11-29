"use client";
import { useEffect, useRef } from "react";
import "./silk.css";

const VS = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
const FS = `precision highp float;uniform vec2 r;uniform float t;
const vec3 c1=vec3(.98,.97,.95);const vec3 c2=vec3(.94,.91,.85);const vec3 c3=vec3(.92,.83,.62);const vec3 c4=vec3(1.,1.,1.);
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.02+vec2(3.1,1.7);a*=.5;}return v;}
void main(){vec2 uv=gl_FragCoord.xy/r;vec2 p=(uv-.5)*vec2(r.x/r.y,1.)*1.7;float T=t*.05;
vec2 q=vec2(fbm(p+vec2(0.,T)),fbm(p+vec2(5.2,1.3)-T));
vec2 w=vec2(fbm(p+3.*q+vec2(1.7,9.2)+T*.5),fbm(p+3.*q+vec2(8.3,2.8)-T*.4));
float f=fbm(p+3.*w);
float s=sin((p.x*1.1+p.y*1.7+f*5.2)*1.8+T*3.);
float band=smoothstep(-.25,1.,s);
vec3 col=mix(c1,c2,smoothstep(.15,.85,f));
col=mix(col,c3,band*.6);
col+=c4*pow(max(0.,s),7.)*.45;
col*=.9+.2*smoothstep(.2,.8,q.x);
gl_FragColor=vec4(min(col,vec3(1.)),1.);}`;

/** Fixed full-page silk shader. Low resolution, paused when hidden, a single still frame for reduced motion. */
export default function SilkBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    const gl = cv?.getContext("webgl", { antialias: false, powerPreference: "low-power" });
    if (!cv || !gl) return;
    const mk = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram()!;
    gl.attachShader(pr, mk(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    const ur = gl.getUniformLocation(pr, "r"), ut = gl.getUniformLocation(pr, "t");
    const small = matchMedia("(max-width: 700px)").matches;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scale = small ? 0.32 : 0.45;
    const draw = (t: number) => { gl.uniform2f(ur, cv.width, cv.height); gl.uniform1f(ut, t); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    const size = () => {
      cv.width = Math.max(2, Math.floor(innerWidth * scale)); cv.height = Math.max(2, Math.floor(innerHeight * scale));
      gl.viewport(0, 0, cv.width, cv.height); if (calm) draw(8);
    };
    size();
    let raf = 0, last = 0, rt = 0;
    const t0 = performance.now();
    const loop = (now: number) => {
      if (now - last >= (small ? 33 : 16)) { draw((now - t0) / 1000 + 8); last = now; }
      raf = requestAnimationFrame(loop);
    };
    const onResize = () => { clearTimeout(rt); rt = window.setTimeout(size, 150); };
    const onVis = () => { if (calm) return; cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(loop); };
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVis);
    if (!calm) raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); clearTimeout(rt); window.removeEventListener("resize", onResize); document.removeEventListener("visibilitychange", onVis); };
  }, []);
  return <canvas ref={ref} className="silk" aria-hidden="true" />;
}
