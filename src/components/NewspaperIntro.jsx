import { useEffect, useRef, useState } from 'react';
import { HERO_DATA, MASTHEAD } from '../data/portfolioData';

const COLS = 34;
const ROWS = 24;
const TOTAL_DURATION_MS = 3400;

const VERTEX_SHADER = `
  attribute vec3 aPosition;
  attribute vec3 aNormal;
  attribute vec2 aTexCoord;

  uniform mat4 uProjection;
  uniform mat4 uModelView;

  varying vec2 vTexCoord;
  varying vec3 vNormal;

  void main() {
    vTexCoord = aTexCoord;
    vNormal = normalize(aNormal);
    gl_Position = uProjection * uModelView * vec4(aPosition, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;

  uniform sampler2D uTexture;
  uniform float uCrumple;

  varying vec2 vTexCoord;
  varying vec3 vNormal;

  void main() {
    vec4 texColor = texture2D(uTexture, vTexCoord);
    vec3 lightDir = normalize(vec3(-0.35, 0.55, 0.85));
    float diff = max(dot(normalize(vNormal), lightDir), 0.0);

    // Subtle paper shading: strong crease depth when crumpled, flat & crisp when open
    float ambient = mix(0.98, 0.42, uCrumple);
    float diffuseWeight = mix(0.02, 0.65, uCrumple);
    float lighting = clamp(ambient + diff * diffuseWeight, 0.28, 1.05);

    gl_FragColor = vec4(texColor.rgb * lighting, texColor.a);
  }
`;

function createPerspectiveMatrix(fovRad, aspect, near, far) {
  const f = 1.0 / Math.tan(fovRad / 2);
  const nf = 1 / (near - far);
  return new Float32Array([
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) * nf, -1,
    0, 0, 2 * far * near * nf, 0,
  ]);
}

function createTranslationMatrix(tx, ty, tz) {
  return new Float32Array([
    1, 0, 0, 0,
    0, 1, 0, 0,
    0, 0, 1, 0,
    tx, ty, tz, 1,
  ]);
}

function compileShader(gl, type, src) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function buildNewspaperTextureCanvas(profileImg) {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 820;
  const ctx = canvas.getContext('2d');

  // Off-white newspaper base
  ctx.fillStyle = '#efece4';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle paper grain
  for (let i = 0; i < 6500; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(0,0,0,0.03)' : 'rgba(255,255,255,0.05)';
    ctx.fillRect(x, y, 2, 2);
  }

  // Outer border
  ctx.strokeStyle = '#222222';
  ctx.lineWidth = 3;
  ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

  // Top nav bar mock
  ctx.fillStyle = '#1c1c1c';
  ctx.font = '700 22px Georgia, serif';
  ctx.fillText(MASTHEAD.title, 48, 66);

  ctx.font = '600 13px Georgia, serif';
  ctx.fillStyle = '#555555';
  ctx.fillText(
    'HOME   ·   ABOUT ME   ·   TECHNICAL SKILLS   ·   FEATURED PROJECTS   ·   EXPERIENCE   ·   CONTACT',
    310,
    64
  );

  ctx.strokeStyle = '#222222';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(48, 84);
  ctx.lineTo(canvas.width - 48, 84);
  ctx.stroke();

  // Left hero headline
  ctx.fillStyle = '#1c1c1c';
  ctx.font = '600 72px Georgia, serif';
  ctx.fillText(HERO_DATA.headlineLine1, 48, 210);
  ctx.fillText(HERO_DATA.headlineLine2, 48, 292);

  // Divider with star
  ctx.beginPath();
  ctx.moveTo(48, 336);
  ctx.lineTo(380, 336);
  ctx.moveTo(420, 336);
  ctx.lineTo(750, 336);
  ctx.stroke();

  ctx.font = '20px Georgia, serif';
  ctx.fillText('✦', 392, 343);

  // Newspaper information strip
  ctx.beginPath();
  ctx.moveTo(48, 385);
  ctx.lineTo(750, 385);
  ctx.moveTo(48, 422);
  ctx.lineTo(750, 422);
  ctx.stroke();

  ctx.font = '500 13px monospace';
  ctx.fillStyle = '#222222';
  ctx.fillText(MASTHEAD.location.toUpperCase(), 48, 408);
  ctx.fillText(MASTHEAD.kicker, 250, 408);
  ctx.fillText(MASTHEAD.edition.toUpperCase(), 595, 408);

  // Lower columns (About Me & Technical Skills)
  ctx.font = '600 26px Georgia, serif';
  ctx.fillText('✦  ABOUT ME', 48, 476);
  ctx.fillText('✦  TECHNICAL SKILLS', 415, 476);

  ctx.beginPath();
  ctx.moveTo(395, 452);
  ctx.lineTo(395, 760);
  ctx.stroke();

  ctx.font = '16px Georgia, serif';
  ctx.fillStyle = '#333333';
  const aboutLines = [
    'I am Swathi M., a B.Tech Artificial Intelligence',
    'and Machine Learning student at Hindusthan',
    'College of Engineering and Technology.',
    'My work centers on practical AI applications,',
    'Python programming, and web development.',
  ];
  aboutLines.forEach((line, i) => {
    ctx.fillText(line, 48, 520 + i * 28);
  });

  const skillsLeft = ['Python', 'Java', 'Artificial Intelligence', 'Machine Learning', 'Generative AI', 'Deep Learning', 'HTML'];
  const skillsRight = ['CSS', 'JavaScript', 'React', 'SQL / SQLite', 'Git and GitHub', 'VS Code', 'Antigravity'];
  skillsLeft.forEach((s, i) => ctx.fillText(`•  ${s}`, 415, 520 + i * 32));
  skillsRight.forEach((s, i) => ctx.fillText(`•  ${s}`, 595, 520 + i * 32));

  // Right portrait frame
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(790, 120, 355, 635);
  ctx.strokeStyle = '#222222';
  ctx.lineWidth = 2;
  ctx.strokeRect(790, 120, 355, 635);

  if (profileImg && profileImg.complete && profileImg.naturalWidth > 0) {
    ctx.save();
    ctx.filter = 'grayscale(100%) contrast(88%) brightness(106%)';
    const boxW = 335;
    const boxH = 615;
    const scale = Math.min(boxW / profileImg.naturalWidth, boxH / profileImg.naturalHeight);
    const drawW = profileImg.naturalWidth * scale;
    const drawH = profileImg.naturalHeight * scale;
    const drawX = 800 + (boxW - drawW) / 2;
    const drawY = 130;
    ctx.drawImage(profileImg, drawX, drawY, drawW, drawH);
    ctx.restore();
  }

  return canvas;
}

// Deterministic pseudo-random helper for irregular hand-crushed creases
function hash2(x, y) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

export default function NewspaperIntro({ onComplete }) {
  const canvasRef = useRef(null);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setFadingOut(true);
      const t = setTimeout(onComplete, 350);
      return () => clearTimeout(t);
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      onComplete();
      return;
    }

    const gl = canvas.getContext('webgl', { alpha: true, antialias: true });
    if (!gl) {
      onComplete();
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      onComplete();
      return;
    }

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);

    const numVerts = (COLS + 1) * (ROWS + 1);
    const positions = new Float32Array(numVerts * 3);
    const normals = new Float32Array(numVerts * 3);
    const texCoords = new Float32Array(numVerts * 2);
    const crumpleOffsets = new Float32Array(numVerts * 3);
    const indices = [];

    for (let r = 0; r <= ROWS; r++) {
      for (let c = 0; c <= COLS; c++) {
        const idx = r * (COLS + 1) + c;
        const u = c / COLS;
        const v = r / ROWS;
        texCoords[idx * 2] = u;
        texCoords[idx * 2 + 1] = v;

        // Multi-frequency hand-crushed displacement per vertex
        const n1 = hash2(c * 0.7, r * 0.7) - 0.5;
        const n2 = Math.sin(u * 13.0 + v * 9.0) * 0.45 + Math.cos(u * 21.0 - v * 17.0) * 0.35;
        const edgeDist = Math.hypot(u - 0.5, v - 0.5);

        crumpleOffsets[idx * 3] = n1 * 0.38 + Math.sin(v * 11.0) * 0.14;
        crumpleOffsets[idx * 3 + 1] = (hash2(r * 1.3, c * 0.9) - 0.5) * 0.34 + Math.cos(u * 10.0) * 0.12;
        crumpleOffsets[idx * 3 + 2] = (n1 * 0.75 + n2 * 0.55) * (0.65 + edgeDist * 0.8);
      }
    }

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const i0 = r * (COLS + 1) + c;
        const i1 = i0 + 1;
        const i2 = i0 + (COLS + 1);
        const i3 = i2 + 1;
        indices.push(i0, i2, i1, i1, i2, i3);
      }
    }

    const posBuffer = gl.createBuffer();
    const normBuffer = gl.createBuffer();
    const texBuffer = gl.createBuffer();
    const idxBuffer = gl.createBuffer();

    gl.bindBuffer(gl.ARRAY_BUFFER, texBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, texCoords, gl.STATIC_DRAW);
    const aTexCoord = gl.getAttribLocation(program, 'aTexCoord');
    gl.enableVertexAttribArray(aTexCoord);
    gl.vertexAttribPointer(aTexCoord, 2, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);

    const aPosition = gl.getAttribLocation(program, 'aPosition');
    const aNormal = gl.getAttribLocation(program, 'aNormal');
    const uProjection = gl.getUniformLocation(program, 'uProjection');
    const uModelView = gl.getUniformLocation(program, 'uModelView');
    const uCrumple = gl.getUniformLocation(program, 'uCrumple');

    // Create texture (re-upload once profile.jpg loads)
    const texture = gl.createTexture();
    const uploadTexture = (img) => {
      const texCanvas = buildNewspaperTextureCanvas(img);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, texCanvas);
    };

    const profileImg = new Image();
    profileImg.src = '/images/profile.jpg';
    profileImg.onload = () => uploadTexture(profileImg);
    uploadTexture(profileImg);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize);

    let rafId = null;
    let finished = false;
    const startTime = performance.now();

    const render = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / TOTAL_DURATION_MS);

      // Scene 1 (0..0.16): tightly crumpled ball
      // Scene 2 (0.16..0.50): loosening & corners stretching
      // Scene 3 (0.50..0.88): spreading into flat sheet
      // Scene 4 (0.88..1.00): completely flat rectangular newspaper
      let crumple = 1;
      if (t > 0.16) {
        const p = Math.min(1, (t - 0.16) / 0.72);
        const eased = 1 - Math.pow(1 - p, 2.6);
        crumple = 1 - eased;
      }

      const aspect = canvas.width / Math.max(1, canvas.height);
      const planeW = aspect < 1 ? 2.1 : 3.2;
      const planeH = planeW * (820 / 1200);

      // Update mesh vertex positions
      for (let r = 0; r <= ROWS; r++) {
        for (let c = 0; c <= COLS; c++) {
          const idx = r * (COLS + 1) + c;
          const u = c / COLS - 0.5;
          const v = 0.5 - r / ROWS;

          const edgeWeight = Math.min(1, Math.hypot(u, v) * 1.6);
          // Squeeze inward into a ball when crumple -> 1
          const squeeze = 1 - crumple * (0.62 + 0.16 * edgeWeight);

          const baseX = u * planeW * squeeze;
          const baseY = v * planeH * squeeze;

          // Curl outer corners inward during Scene 1 & 2
          const curlZ = -Math.pow(edgeWeight, 2) * crumple * 0.55;

          positions[idx * 3] = baseX + crumpleOffsets[idx * 3] * crumple * 1.25;
          positions[idx * 3 + 1] = baseY + crumpleOffsets[idx * 3 + 1] * crumple * 1.1;
          positions[idx * 3 + 2] = crumpleOffsets[idx * 3 + 2] * crumple * 0.95 + curlZ;
        }
      }

      // Recompute smooth vertex normals for realistic crease lighting
      for (let r = 0; r <= ROWS; r++) {
        for (let c = 0; c <= COLS; c++) {
          const idx = r * (COLS + 1) + c;
          const l = r * (COLS + 1) + Math.max(0, c - 1);
          const ri = r * (COLS + 1) + Math.min(COLS, c + 1);
          const d = Math.min(ROWS, r + 1) * (COLS + 1) + c;
          const up = Math.max(0, r - 1) * (COLS + 1) + c;

          const dxX = positions[ri * 3] - positions[l * 3];
          const dxY = positions[ri * 3 + 1] - positions[l * 3 + 1];
          const dxZ = positions[ri * 3 + 2] - positions[l * 3 + 2];

          const dyX = positions[up * 3] - positions[d * 3];
          const dyY = positions[up * 3 + 1] - positions[d * 3 + 1];
          const dyZ = positions[up * 3 + 2] - positions[d * 3 + 2];

          let nx = dxY * dyZ - dxZ * dyY;
          let ny = dxZ * dyX - dxX * dyZ;
          let nz = dxX * dyY - dxY * dyX;
          const len = Math.hypot(nx, ny, nz) || 1;
          normals[idx * 3] = nx / len;
          normals[idx * 3 + 1] = ny / len;
          normals[idx * 3 + 2] = nz / len;
        }
      }

      gl.clearColor(0.949, 0.949, 0.941, 1.0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);

      const proj = createPerspectiveMatrix(Math.PI / 4, aspect, 0.1, 20.0);
      const camZ = aspect < 1 ? -4.2 : -3.5;
      const mv = createTranslationMatrix(0, 0, camZ);

      gl.uniformMatrix4fv(uProjection, false, proj);
      gl.uniformMatrix4fv(uModelView, false, mv);
      gl.uniform1f(uCrumple, crumple);

      gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, positions, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(aPosition);
      gl.vertexAttribPointer(aPosition, 3, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, normBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, normals, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(aNormal);
      gl.vertexAttribPointer(aNormal, 3, gl.FLOAT, false, 0, 0);

      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);

      if (t < 1) {
        rafId = requestAnimationFrame(render);
      } else if (!finished) {
        finished = true;
        setFadingOut(true);
        setTimeout(onComplete, 550);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setFadingOut(true);
    setTimeout(onComplete, 250);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Crumpled newspaper portfolio opening"
      className={`fixed inset-0 z-50 overflow-hidden bg-[var(--paper)] transition-opacity duration-550 ease-out ${
        fadingOut ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      <button
        type="button"
        onClick={handleSkip}
        className="fixed top-4 right-4 z-50 border border-[var(--rule-strong)] bg-[var(--paper-alt)] px-3 py-1.5 font-mono-meta text-[11px] uppercase tracking-wider text-[var(--ink)] transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper-alt)] sm:top-6 sm:right-8"
      >
        Skip Intro &rarr;
      </button>
    </div>
  );
}
