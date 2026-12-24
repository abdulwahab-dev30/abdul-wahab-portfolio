export const vertexShader = /* glsl */ `
attribute vec3 side;
attribute float shade;
varying vec3 vNormal, vSide, vPos;
varying vec2 vUv;
varying float vShade;
void main() {
  vec4 p = modelViewMatrix * vec4(position, 1.);
  vPos = p.xyz;
  vUv = uv;
  vShade = shade;
  vNormal = normalMatrix * normal;
  vSide = normalMatrix * side;
  gl_Position = projectionMatrix * p;
}
`

export const fragmentShader = /* glsl */ `
varying vec3 vNormal, vSide, vPos;
varying vec2 vUv;
varying float vShade;
float strip(float d, float w) { return exp(-d*d/(w*w)); }
float studio(vec3 r) {
  float a = r.y + 0.31*r.x;
  float b = r.x - r.z*.38;
  float c = r.y - r.x*.68;
  return .025 + .09*max(0., r.y)
    + .87*strip(a-.79,.26) + .63*strip(a-.72,.052)
    + .52*strip(c+.84,.11) + .72*strip(c+.87,.027)
    + (.88*strip(b+.82,.118) + .74*strip(b+.73,.028)) * smoothstep(-.5,.6,r.z)
    + .56*strip(b-.62,.14) * (1.0-smoothstep(-.5,.4,r.z))
    + .2*strip(a+.18,.22);
}
void main() {
  vec3 n = normalize(vNormal);
  vec3 side = normalize(vSide);
  vec3 eye = normalize(vec3(-vPos.xy * .042, 1.));
  float x = vUv.y*72.0;
  float q = fract(x)-.5;
  float aa = clamp(1.-fwidth(x)*.95,0.,1.);
  float groove = smoothstep(.23,.51,abs(q));
  float bevel = .32*q + .53*groove*sign(q);
  vec3 micro = normalize(n + side*bevel);
  vec3 r = reflect(-eye,n);
  vec3 mr = reflect(-eye,micro);
  float rim = pow(max(0.,1.-abs(dot(n,eye))),3.);
  float grain = fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
  float value = mix(studio(r), studio(mr), aa*.72);
  value = (.87*value + .21*rim + .016) * (1.-aa*groove*.89) * vShade;
  value = pow(value, 1.15);
  value *= .93 + .14*grain;
  vec3 dark = vec3(.029,.032,.032);
  vec3 glint = vec3(1.,.94,.83);
  vec3 tint = mix(vec3(.96,.736,.50),glint,smoothstep(.25,1.15,value));
  vec3 col = dark + value * tint;
  gl_FragColor = vec4(col,1.);
}
`
