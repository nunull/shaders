let video;
let warp;

let warpSrc = `
precision highp float;

uniform sampler2D tex0;
varying vec2 vTexCoord;
uniform float time;

void main() {
  // float t = sin(time*0.01)*100.*0.08;
  float t = sin(time*3.1417*2.)*100.*0.08;
  float warp = sin(t*vTexCoord.x + t*0.1*vTexCoord.y)*.12;

  // if (length(abs(vTexCoord - .5 + warp)) > .4) {
  //   gl_FragColor = vec4(vec3(0.8), 1.);
  // } else {
  //   gl_FragColor = texture2D(tex0, vTexCoord + warp);
  // }

  gl_FragColor = texture2D(tex0, vTexCoord + warp);
}
`;

function setup() {
  createCanvas(window.innerWidth, window.innerHeight, WEBGL);
  pixelDensity(devicePixelRatio)
  
  warp = createFilterShader(warpSrc);
}

function draw() {
  warp.setUniform('time', window.scrollY/(window.innerHeight*10));
  background(255);
  push();
  imageMode(CENTER);
  if (captureImg) image(captureImg, 0, 0, width, window.innerHeight, 0, window.scrollY*devicePixelRatio, width*devicePixelRatio, window.innerHeight*devicePixelRatio)
  pop();
  filter(warp);
}