const R=`
    attribute vec2 a_pos;
    void main() {
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `,F=`
    precision highp float;
    uniform vec2 u_res;
    uniform float u_time;
    uniform float u_mode;
    uniform float u_caff;
    uniform float u_debt;
    uniform float u_nightBlend;
    uniform vec3 u_palW;

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    float vnoise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
        mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      for (int i = 0; i < 4; i++) {
        v += a * vnoise(p);
        p = p * 2.04 + vec2(17.1, 31.7);
        a *= 0.5;
      }
      return v;
    }

    float linen(vec2 px) {
      vec2 t = px * 0.45;
      float slubX = fbm(vec2(t.x * 0.025, t.y * 0.22));
      float slubY = fbm(vec2(t.x * 0.22, t.y * 0.025));
      float warp = sin(t.x * 2.7 + slubX * 2.1) * 0.5 + 0.5;
      float weft = sin(t.y * 2.7 + slubY * 2.1) * 0.5 + 0.5;
      float weave = mix(warp, weft, 0.5) * 0.55 + (warp * weft) * 0.45;
      float tooth = (fbm(px * 0.14) - 0.5) * 0.028;
      float grain = (hash21(floor(px * 0.8)) - 0.5) * 0.020;
      return (weave - 0.5) * 0.022 + tooth + grain;
    }

    float dryBrush(vec2 uv, float ph) {
      float broad = fbm(vec2(uv.x * 2.0 + ph * 0.025, uv.y * 10.0));
      float bristles = fbm(vec2(uv.x * 4.2 - ph * 0.015, uv.y * 42.0));
      float vDrag = fbm(vec2(uv.x * 14.0, uv.y * 3.0 + 7.2));
      return (broad - 0.5) * 0.58 + (bristles - 0.5) * 0.30 + (vDrag - 0.5) * 0.12;
    }

    float scumble(float edge, float x, float soft, float b) {
      return smoothstep(edge - soft, edge + soft, x + b);
    }

    void main() {
      vec2 px = vec2(gl_FragCoord.x, u_res.y - gl_FragCoord.y);
      vec2 uv = px / max(u_res, vec2(1.0));
      float breath = sin(u_time * 0.25) * 0.008;
      float brush = dryBrush(uv, u_time * 0.15);
      float fine = fbm(vec2(uv.x * 6.5, uv.y * 30.0)) - 0.5;
      float tex = linen(px);

      // 3 Museum Oil-on-Linen Palettes blended continuously via u_palW
      vec3 w = u_palW;
      vec3 topLight = vec3(0.933, 0.902, 0.847) * w.x + vec3(0.935, 0.925, 0.895) * w.y + vec3(0.928, 0.894, 0.858) * w.z;
      vec3 midWarm  = vec3(0.745, 0.420, 0.243) * w.x + vec3(0.680, 0.510, 0.355) * w.y + vec3(0.610, 0.250, 0.235) * w.z;
      vec3 midDeep  = vec3(0.560, 0.255, 0.145) * w.x + vec3(0.495, 0.350, 0.235) * w.y + vec3(0.420, 0.140, 0.155) * w.z;
      vec3 botBlue  = vec3(0.086, 0.153, 0.231) * w.x + vec3(0.115, 0.205, 0.220) * w.y + vec3(0.095, 0.115, 0.195) * w.z;
      vec3 botMid   = vec3(0.165, 0.270, 0.380) * w.x + vec3(0.245, 0.380, 0.385) * w.y + vec3(0.190, 0.210, 0.315) * w.z;

      vec3 rgb = topLight;
      int m = int(floor(u_mode + 0.5));

      if (m == 0) {
        // Hero / Interactive Today Painting
        float caff = clamp(u_caff, 0.0, 1.0);
        float debtLift = clamp(u_debt, 0.0, 1.0) * 0.10;
        float warmEdge = 0.50 - caff * 0.04 - debtLift * 0.35 + breath;
        float blueEdge = 0.72 - debtLift + (1.0 - caff) * 0.04 - breath;

        vec3 upper = mix(topLight, topLight * vec3(0.96, 0.93, 0.87), fbm(uv * 3.5) * 0.6);
        vec3 warmTone = mix(midWarm, midDeep, clamp(fine * 0.7 + caff * 0.35, 0.0, 1.0));
        vec3 calmMid = mix(upper, botMid, 0.42);
        vec3 midColor = mix(calmMid, warmTone, smoothstep(0.03, 0.42, caff));
        vec3 lower = mix(botMid, botBlue, smoothstep(blueEdge, 0.96, uv.y) + fine * 0.16);

        float tMid = scumble(warmEdge, uv.y, 0.095, brush * 0.11);
        float tBlue = scumble(blueEdge, uv.y, 0.105, brush * 0.12 - fine * 0.04);
        rgb = mix(mix(upper, midColor, tMid), lower, tBlue);

        if (u_nightBlend > 0.01) {
          vec3 obs = vec3(0.047, 0.063, 0.090);
          vec3 plum = vec3(0.114, 0.149, 0.224);
          vec3 ember = vec3(0.300, 0.165, 0.120);
          float eBand = exp(-pow((uv.y - 0.66 + brush * 0.06) / 0.15, 2.0));
          vec3 nightMid = mix(plum, ember, eBand * (0.20 + caff * 0.52));
          vec3 nightRgb = mix(obs, nightMid, scumble(0.34, uv.y, 0.14, brush * 0.13));
          nightRgb = mix(nightRgb, obs * 0.92, scumble(0.84, uv.y, 0.12, brush * 0.10));
          rgb = mix(rgb, nightRgb, clamp(u_nightBlend, 0.0, 1.0));
        }
      } else if (m == 1) {
        // Caffeine Lab: Seamless dry-brush dissolve from Hero's botBlue -> Bone upper -> Burnt Sienna/Indigo -> botBlue
        vec3 bone = topLight * 1.008;
        float caff = clamp(u_caff, 0.0, 1.0);
        float splitX = 0.14 + caff * 0.66;
        float hSplit = scumble(splitX, uv.x, 0.22, brush * 0.22);
        vec3 sienna = mix(midWarm, midDeep, clamp(0.42 + fine * 0.65, 0.0, 1.0));
        vec3 indigo = mix(botMid, botBlue, clamp(0.35 + fine * 0.45, 0.0, 1.0));
        vec3 band = mix(sienna, indigo, hSplit);
        vec3 base = mix(botBlue * 1.04, botBlue * 0.88, smoothstep(0.72, 1.0, uv.y));
        rgb = mix(bone, band, scumble(0.32, uv.y, 0.075, brush * 0.08));
        rgb = mix(rgb, base, scumble(0.80, uv.y, 0.11, brush * 0.10));
        // Top painterly wet-edge dissolve from previous section's Prussian blue
        float topSeam = scumble(0.065, uv.y, 0.062, brush * 0.055);
        rgb = mix(botBlue, rgb, topSeam);
      } else if (m == 2) {
        // Sleep Debt: Seamless dissolve from Caffeine's botBlue -> Cool mist -> Slate -> Deep base -> Dissolve into Science parchment
        vec3 mist = vec3(0.925, 0.922, 0.902) * w.x + vec3(0.925, 0.930, 0.912) * w.y + vec3(0.922, 0.908, 0.902) * w.z;
        vec3 peri = vec3(0.365, 0.470, 0.580) * w.x + vec3(0.320, 0.465, 0.460) * w.y + vec3(0.340, 0.355, 0.485) * w.z;
        vec3 deep = botBlue * 0.92;
        float dl = clamp(u_debt, 0.0, 1.0) * 0.16;
        vec3 midT = mix(peri * 1.08, peri * 0.78, clamp(0.45 + dl * 1.4 + fine * 0.65, 0.0, 1.0));
        rgb = mix(mist, midT, scumble(0.32 - dl * 0.30, uv.y, 0.08, brush * 0.09));
        rgb = mix(rgb, deep, scumble(0.72 - dl * 0.90, uv.y, 0.12, brush * 0.10));
        // Top wet-edge dissolve from Caffeine's Prussian base
        float topSeam = scumble(0.065, uv.y, 0.062, brush * 0.055);
        rgb = mix(botBlue * 0.88, rgb, topSeam);
        // Bottom wet-edge dissolve into Science band's archival parchment (#eee6d8)
        vec3 parchmentTarget = vec3(0.933, 0.902, 0.847);
        float botSeam = scumble(0.935, uv.y, 0.062, brush * 0.055);
        rgb = mix(rgb, parchmentTarget, botSeam);
      } else {
        // Rothko Chapel Nocturne
        vec3 obs = vec3(0.047, 0.063, 0.090) * w.x + vec3(0.048, 0.072, 0.075) * w.y + vec3(0.056, 0.048, 0.078) * w.z;
        vec3 plum = vec3(0.114, 0.149, 0.224) * w.x + vec3(0.105, 0.185, 0.190) * w.y + vec3(0.155, 0.112, 0.185) * w.z;
        vec3 ember = midDeep * 0.52;
        float eBand = exp(-pow((uv.y - 0.64 + brush * 0.06) / 0.16, 2.0));
        vec3 midN = mix(plum, ember, eBand * (0.24 + clamp(u_caff, 0.0, 1.0) * 0.45));
        rgb = mix(obs, midN, scumble(0.32, uv.y, 0.14, brush * 0.14));
        rgb = mix(rgb, obs * 0.9, scumble(0.84, uv.y, 0.12, brush * 0.10));
      }

      float linenMult = (m == 3 || u_nightBlend > 0.6) ? 0.55 : 1.0;
      rgb = clamp(rgb + tex * linenMult, 0.0, 1.0);
      gl_FragColor = vec4(rgb, 1.0);
    }
  `;function L(i){const e=i.getContext("webgl",{alpha:!1,antialias:!1,preserveDrawingBuffer:!0});if(!e)return;function m(o,n){const r=e.createShader(o);return e.shaderSource(r,n),e.compileShader(r),r}const c=e.createProgram();e.attachShader(c,m(e.VERTEX_SHADER,R)),e.attachShader(c,m(e.FRAGMENT_SHADER,F)),e.linkProgram(c),e.useProgram(c);const g=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,g),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);const d=e.getAttribLocation(c,"a_pos");e.enableVertexAttribArray(d),e.vertexAttribPointer(d,2,e.FLOAT,!1,0,0);const w=e.getUniformLocation(c,"u_res"),x=e.getUniformLocation(c,"u_time"),_=e.getUniformLocation(c,"u_mode"),y=e.getUniformLocation(c,"u_caff"),B=e.getUniformLocation(c,"u_debt"),S=e.getUniformLocation(c,"u_nightBlend"),A=e.getUniformLocation(c,"u_palW"),p={mode:parseFloat(i.dataset.mode||"0"),caff:parseFloat(i.dataset.caffeine||"0.55"),debt:parseFloat(i.dataset.debt||"0.25"),night:parseFloat(i.dataset.night||"0"),w0:1,w1:0,w2:0},t={...p},a={...p},M=()=>{const o=Math.min(window.devicePixelRatio||1,1.5),n=i.getBoundingClientRect(),r=Math.max(2,Math.floor(n.width*o)),v=Math.max(2,Math.floor(n.height*o));(i.width!==r||i.height!==v)&&(i.width=r,i.height=v),e.viewport(0,0,r,v)},b=o=>{M(),e.useProgram(c),e.uniform2f(w,i.width,i.height),e.uniform1f(x,o*.001),e.uniform1f(_,t.mode),e.uniform1f(y,t.caff),e.uniform1f(B,t.debt),e.uniform1f(S,t.night),e.uniform3f(A,t.w0,t.w1,t.w2),e.drawArrays(e.TRIANGLE_STRIP,0,4)};let l=0,f=performance.now(),u=!0;const s=o=>{const n=Math.min(.05,Math.max(.001,(o-f)*.001));f=o;const r=1-Math.exp(-n*5.2);t.caff+=(a.caff-t.caff)*r,t.debt+=(a.debt-t.debt)*r,t.night+=(a.night-t.night)*r,t.w0+=(a.w0-t.w0)*r,t.w1+=(a.w1-t.w1)*r,t.w2+=(a.w2-t.w2)*r,t.mode=a.mode,b(o),u?l=requestAnimationFrame(s):l=0};i.__updateOilUniforms=o=>{Object.assign(a,o),l||(f=performance.now(),l=requestAnimationFrame(s))},i.__setPalette=(o,n=!1)=>{a.w0=o===0?1:0,a.w1=o===1?1:0,a.w2=o===2?1:0,n?(t.w0=a.w0,t.w1=a.w1,t.w2=a.w2,b(performance.now())):l||(f=performance.now(),l=requestAnimationFrame(s))},new IntersectionObserver(o=>{u=o[0].isIntersecting,u&&!l?(f=performance.now(),l=requestAnimationFrame(s)):!u&&l&&(cancelAnimationFrame(l),l=0)}).observe(i),b(0)}const h=Array.from(document.querySelectorAll("canvas[data-oil-canvas]"));h.forEach(L);window.__setNoontidePalette=(i,e=!1)=>{h.forEach(m=>m.__setPalette?.(i,e))};
