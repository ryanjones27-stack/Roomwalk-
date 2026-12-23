// One shader draws the photo onto anything, by looking along the line from the camera spot
// (the origin) to each surface point. Because the lookup depends on the surface position and not
// on where you stand, walls stay put as you walk, and from the origin the view is the photo itself.

export const PANO_VERT = /* glsl */ `
varying vec3 vPos;
void main() {
  vPos = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const PANO_FRAG = /* glsl */ `
uniform sampler2D uPano;
uniform mat3 uTilt;
uniform mat3 uWarp; // from the room as measured back to the room as photographed (identity unless lengths were entered)
varying vec3 vPos;
const float PI = 3.14159265358979;

void main() {
  vec3 d = uTilt * normalize(uWarp * vPos);
  float lon = atan(d.x, -d.z);
  float lat = asin(clamp(d.y, -1.0, 1.0));
  vec2 uv = vec2(lon / (2.0 * PI) + 0.5, 0.5 - lat / PI);

  // Use gradients from whichever form of u is continuous here, so the wrap seam has no line.
  vec2 uvb = vec2(fract(uv.x + 0.5) - 0.5, uv.y);
  vec2 dx1 = dFdx(uv), dy1 = dFdy(uv), dx2 = dFdx(uvb), dy2 = dFdy(uvb);
  bool alt = (abs(dx1.x) + abs(dy1.x)) > (abs(dx2.x) + abs(dy2.x));
  vec2 gx = alt ? dx2 : dx1;
  vec2 gy = alt ? dy2 : dy1;

  gl_FragColor = vec4(textureGrad(uPano, uv, gx, gy).rgb, 1.0);
}
`;
