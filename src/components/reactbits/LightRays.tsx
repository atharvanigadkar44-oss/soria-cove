'use client';

import { CSSProperties, useEffect, useRef } from 'react';
import './LightRays.css';

const VERTEX = `#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform float iTime;
uniform vec2 iResolution;
uniform vec2 rayPos;
uniform vec2 rayDir;
uniform vec3 raysColor;
uniform float raysSpeed;
uniform float lightSpread;
uniform float rayLength;
uniform float pulsating;
uniform float fadeDistance;
uniform float saturation;
uniform vec2 mousePos;
uniform float mouseInfluence;
uniform float noiseAmount;
uniform float distortion;
uniform float uOpacity;
out vec4 fragColor;

float noise(vec2 st) {
  return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

float rayStrength(vec2 raySource, vec2 rayRefDirection, vec2 coord, float seedA, float seedB, float speed) {
  vec2 sourceToCoord = coord - raySource;
  vec2 dirNorm = normalize(sourceToCoord);
  float cosAngle = dot(dirNorm, rayRefDirection);
  float distortedAngle = cosAngle + distortion * sin(iTime * 2.0 + length(sourceToCoord) * 0.01) * 0.2;
  float spreadFactor = pow(max(distortedAngle, 0.0), 1.0 / max(lightSpread, 0.001));
  float distance = length(sourceToCoord);
  float maxDistance = iResolution.x * rayLength;
  float lengthFalloff = clamp((maxDistance - distance) / max(maxDistance, 1.0), 0.0, 1.0);
  float fadeFalloff = clamp((iResolution.x * fadeDistance - distance) / max(iResolution.x * fadeDistance, 1.0), 0.5, 1.0);
  float pulse = pulsating > 0.5 ? (0.85 + 0.15 * sin(iTime * speed * 3.0)) : 1.0;
  float baseStrength = clamp(
    (0.45 + 0.15 * sin(distortedAngle * seedA + iTime * speed)) +
    (0.3 + 0.2 * cos(-distortedAngle * seedB + iTime * speed)),
    0.0, 1.0
  );
  return baseStrength * lengthFalloff * fadeFalloff * spreadFactor * pulse;
}

void main() {
  vec2 coord = vec2(gl_FragCoord.x, iResolution.y - gl_FragCoord.y);
  vec2 finalRayDir = rayDir;
  if (mouseInfluence > 0.0) {
    vec2 mouseScreenPos = mousePos * iResolution.xy;
    vec2 mouseDirection = normalize(mouseScreenPos - rayPos);
    finalRayDir = normalize(mix(rayDir, mouseDirection, mouseInfluence));
  }
  vec4 rays1 = vec4(1.0) * rayStrength(rayPos, finalRayDir, coord, 36.2214, 21.11349, 1.5 * raysSpeed);
  vec4 rays2 = vec4(1.0) * rayStrength(rayPos, finalRayDir, coord, 22.3991, 18.0234, 1.1 * raysSpeed);
  vec3 col = (rays1.rgb * 0.5 + rays2.rgb * 0.4) * raysColor;
  if (noiseAmount > 0.0) {
    float n = noise(coord * 0.01 + iTime * 0.1);
    col *= (1.0 - noiseAmount + noiseAmount * n);
  }
  float brightness = 1.0 - (coord.y / max(iResolution.y, 1.0));
  col *= vec3(0.4 + brightness * 0.6, 0.55 + brightness * 0.45, 0.6 + brightness * 0.4);
  if (saturation != 1.0) {
    float gray = dot(col, vec3(0.299, 0.587, 0.114));
    col = mix(vec3(gray), col, saturation);
  }
  float alpha = clamp(max(col.r, max(col.g, col.b)) * uOpacity, 0.0, 1.0);
  fragColor = vec4(col * uOpacity, alpha);
}`;

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
  return [
    (parseInt(full.slice(0, 2), 16) || 222) / 255,
    (parseInt(full.slice(2, 4), 16) || 194) / 255,
    (parseInt(full.slice(4, 6), 16) || 155) / 255
  ];
}

export interface LightRaysProps {
  raysOrigin?: 'top-center' | 'top-left' | 'top-right';
  raysColor?: string;
  raysSpeed?: number;
  lightSpread?: number;
  rayLength?: number;
  pulsating?: boolean;
  fadeDistance?: number;
  saturation?: number;
  followMouse?: boolean;
  mouseInfluence?: number;
  noiseAmount?: number;
  distortion?: number;
  opacity?: number;
  className?: string;
  style?: CSSProperties;
}

const LightRays = ({
  raysOrigin = 'top-right',
  raysColor = '#E7CFA5',
  raysSpeed = 0.9,
  lightSpread = 0.85,
  rayLength = 1.35,
  pulsating = false,
  fadeDistance = 1.0,
  saturation = 1.0,
  followMouse = true,
  mouseInfluence = 0.12,
  noiseAmount = 0.05,
  distortion = 0.04,
  opacity = 0.55,
  className = '',
  style
}: LightRaysProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const settingsRef = useRef({
    raysOrigin,
    raysColor,
    raysSpeed,
    lightSpread,
    rayLength,
    pulsating,
    fadeDistance,
    saturation,
    followMouse,
    mouseInfluence,
    noiseAmount,
    distortion,
    opacity
  });
  settingsRef.current = {
    raysOrigin,
    raysColor,
    raysSpeed,
    lightSpread,
    rayLength,
    pulsating,
    fadeDistance,
    saturation,
    followMouse,
    mouseInfluence,
    noiseAmount,
    distortion,
    opacity
  };

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const gl = canvas?.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!container || !canvas || !gl) return undefined;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };
    const vs = compile(gl.VERTEX_SHADER, VERTEX);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) return undefined;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return undefined;

    const buf = gl.createBuffer();
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const loc = {
      iTime: gl.getUniformLocation(prog, 'iTime'),
      iResolution: gl.getUniformLocation(prog, 'iResolution'),
      rayPos: gl.getUniformLocation(prog, 'rayPos'),
      rayDir: gl.getUniformLocation(prog, 'rayDir'),
      raysColor: gl.getUniformLocation(prog, 'raysColor'),
      raysSpeed: gl.getUniformLocation(prog, 'raysSpeed'),
      lightSpread: gl.getUniformLocation(prog, 'lightSpread'),
      rayLength: gl.getUniformLocation(prog, 'rayLength'),
      pulsating: gl.getUniformLocation(prog, 'pulsating'),
      fadeDistance: gl.getUniformLocation(prog, 'fadeDistance'),
      saturation: gl.getUniformLocation(prog, 'saturation'),
      mousePos: gl.getUniformLocation(prog, 'mousePos'),
      mouseInfluence: gl.getUniformLocation(prog, 'mouseInfluence'),
      noiseAmount: gl.getUniformLocation(prog, 'noiseAmount'),
      distortion: gl.getUniformLocation(prog, 'distortion'),
      uOpacity: gl.getUniformLocation(prog, 'uOpacity')
    };

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    let visible = true;
    let raf = 0;
    let clock = 0;
    let last = 0;

    const render = () => {
      const s = settingsRef.current;
      const w = canvas.width;
      const h = canvas.height;
      let rx = w * 0.5;
      const ry = -h * 0.2;
      let dx = 0;
      let dy = 1;
      if (s.raysOrigin === 'top-left') {
        rx = 0;
        dx = 0.25;
      } else if (s.raysOrigin === 'top-right') {
        rx = w * 0.85;
        dx = -0.25;
      }
      const norm = Math.hypot(dx, dy) || 1;
      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(prog);
      gl.bindVertexArray(vao);
      gl.uniform1f(loc.iTime, clock);
      gl.uniform2f(loc.iResolution, w, h);
      gl.uniform2f(loc.rayPos, rx, ry);
      gl.uniform2f(loc.rayDir, dx / norm, dy / norm);
      gl.uniform3fv(loc.raysColor, hexToRgb(s.raysColor));
      gl.uniform1f(loc.raysSpeed, s.raysSpeed);
      gl.uniform1f(loc.lightSpread, s.lightSpread);
      gl.uniform1f(loc.rayLength, s.rayLength);
      gl.uniform1f(loc.pulsating, s.pulsating ? 1 : 0);
      gl.uniform1f(loc.fadeDistance, s.fadeDistance);
      gl.uniform1f(loc.saturation, s.saturation);
      gl.uniform2f(loc.mousePos, mouse.x, mouse.y);
      gl.uniform1f(loc.mouseInfluence, s.followMouse ? s.mouseInfluence : 0);
      gl.uniform1f(loc.noiseAmount, s.noiseAmount);
      gl.uniform1f(loc.distortion, s.distortion);
      gl.uniform1f(loc.uOpacity, s.opacity);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      if (!reduce) clock += dt;
      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.y += (mouse.ty - mouse.y) * 0.08;
      render();
      if (!reduce) raf = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.tx = Math.min(1, Math.max(0, (e.clientX - rect.left) / (rect.width || 1)));
      mouse.ty = Math.min(1, Math.max(0, (e.clientY - rect.top) / (rect.height || 1)));
    };

    const resize = () => {
      canvas.width = Math.max(1, Math.round(container.clientWidth));
      canvas.height = Math.max(1, Math.round(container.clientHeight));
      render();
      wake();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(container);
    const io = new IntersectionObserver(entries => {
      visible = entries.some(e => e.isIntersecting);
      if (visible) {
        last = 0;
        wake();
      }
    });
    io.observe(container);
    window.addEventListener('pointermove', onMove, { passive: true });
    resize();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      gl.deleteBuffer(buf);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(prog);
      if (!canvas.isConnected) gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      data-testid="reactbits-light-rays"
      className={`light-rays-container ${className}`}
      style={{ mixBlendMode: 'screen', ...style }}
    >
      <canvas ref={canvasRef} className="light-rays-canvas" aria-hidden="true" />
    </div>
  );
};

export default LightRays;
