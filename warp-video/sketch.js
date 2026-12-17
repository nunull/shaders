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
  float warp = sin(t*vTexCoord.x + t*0.5*vTexCoord.y)*.2;

  if (length(abs(vTexCoord - .5 + warp)) > .3) {
    gl_FragColor = vec4(vec3(1.), 1.);
  } else {
    gl_FragColor = texture2D(tex0, vTexCoord + warp);
  }
}
`;

function setup() {
  createCanvas(window.innerWidth, window.innerHeight, WEBGL);
  video = createVideo(
    'https://upload.wikimedia.org/wikipedia/commons/d/d2/DiagonalCrosswalkYongeDundas.webm'
  );
  video.volume(0);
  video.hide();
  video.loop();
  
  warp = createFilterShader(warpSrc);
}

function draw() {
  warp.setUniform('time', window.scrollY/(window.innerHeight*10));
  background(255);
  push();
  imageMode(CENTER);
  image(video, 0, 0, width, height, 0, 0, video.width, video.height, COVER);
  pop();
  filter(warp);
}