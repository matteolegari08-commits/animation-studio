import * as T from 'three';
import { V, mix, ease } from 'core/kit';
function track(points) {
  const curve = new T.CatmullRomCurve3(points.map((p) => V(...p)));
  return (u) => (points.length === 1 ? curve.points[0] : curve.getPointAt(u));
}
export function director(cam, shots, duration) {
  const tracks = shots.map((s, i) => ({
    ...s,
    end: shots[i + 1]?.at ?? duration,
    eye: track(s.eye),
    aim: track(s.aim),
  }));
  return (t) => {
    const s = tracks.findLast((a) => a.at <= t) || tracks[0];
    let u = T.MathUtils.clamp((t - s.at) / (s.end - s.at), 0, 1);
    u = mix(u, ease(0, 1, u), s.ease ?? 0.45);
    const val = (v, def) => (Array.isArray(v) ? mix(...v, u) : (v ?? def));
    cam.position.copy(s.eye(u));
    const aim = s.aim(u);
    cam.lookAt(aim);
    cam.rotateZ(T.MathUtils.degToRad(val(s.roll, 0)));
    cam.fov = val(s.fov, 40);
    cam.updateProjectionMatrix();
    return { focus: cam.position.distanceTo(aim) + val(s.focalOffset, 0), blur: val(s.blur, 5) };
  };
}
// Two downsampled glow buffers, then a depth-aware lens and film curve.
export function lens(renderer, W, H, quality) {
  const hdr = !!renderer.extensions.get('EXT_color_buffer_float');
  const target = (r) =>
    new T.WebGLRenderTarget(Math.floor(W / r), Math.floor(H / r), {
      type: hdr ? T.HalfFloatType : T.UnsignedByteType,
      depthBuffer: r === 1,
    });
  const raw = target(1),
    bright = target(4),
    soft = target(16);
  raw.depthTexture = new T.DepthTexture(W, H, T.UnsignedIntType);
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1),
    quad = new T.Mesh(new T.PlaneGeometry(2, 2));
  const uniforms = {};
  for (const [k, v] of Object.entries({
    src: raw.texture,
    dep: raw.depthTexture,
    glow: soft.texture,
    nearGlow: bright.texture,
    stepUV: new T.Vector2(),
    size: new T.Vector2(W, H),
    focus: 2,
    blur: 6,
    heat: 0,
    sat: 1.12,
    exposure: 1,
    bloom: 0.32,
    vig: 0.28,
    threshold: 0.8,
  })) {
    uniforms[k] = { value: v };
  }
  const shader = (body) =>
    new T.ShaderMaterial({
      uniforms,
      depthTest: false,
      depthWrite: false,
      vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader:
        'varying vec2 v;uniform sampler2D src,dep,glow,nearGlow;uniform vec2 size,stepUV;uniform float focus,blur,heat,sat,exposure,bloom,vig,threshold;\n' +
        body,
    });
  const reduce = shader(`void main(){vec3 c=vec3(0.);
 for(int i=0;i<4;i++){vec2 off=vec2(i%2,i/2)*2.-1.;vec3 a=texture2D(src,v+stepUV*off).rgb;
 c+=max(a-vec3(threshold),vec3(0.))*.25;}gl_FragColor=vec4(c,1.);}`);
  const finish = shader(`
 vec3 bloomTap(sampler2D img,vec2 d){
 return .36*texture2D(img,v).rgb+.16*(texture2D(img,v+vec2(d.x,d.y)).rgb+texture2D(img,v-d).rgb+
 texture2D(img,v+vec2(-d.x,d.y)).rgb+texture2D(img,v+vec2(d.x,-d.y)).rgb);}
 void main(){
 float z=texture2D(dep,v).x;
 float depth=3.0/(60.0-z*59.95);
 float coc=smoothstep(.04,.8,abs(depth-focus)/max(.4,depth))*blur;
 vec3 c=texture2D(src,v).rgb;
 if(coc>.35){
 vec2 p=vec2(.0,1.);vec3 b=c;
 for(int i=0;i<12;i++){
 p=mat2(-.73737,.67549,-.67549,-.73737)*p;
 b+=texture2D(src,v+p*sqrt((float(i)+1.)/12.)*coc/vec2(1080.,1920.)).rgb;}
 c=b/13.;}else{vec2 dx=vec2(.55,0.)/size,dy=vec2(0.,.55)/size;
 c=.5*c+.125*(texture2D(src,v+dx).rgb+texture2D(src,v-dx).rgb+texture2D(src,v+dy).rgb+texture2D(src,v-dy).rgb);}
 // Narrow screen-space contact shadows with depth rejection.
 float occ=0.;
 vec2 a=vec2(1.,0.);
 for(int j=0;j<8;j++){
 a=mat2(.7071,.7071,-.7071,.7071)*a;
 float n=3./(60.-59.95*texture2D(dep,v+a*vec2(.041,.023)/depth).x);
 float dz=depth-n;
 occ+=smoothstep(.006,.036,dz)*(1.-smoothstep(.04,.17,dz));}
 c*=1.-.061*occ;
 c+=bloom*(.5*bloomTap(nearGlow,2.8/size)+bloomTap(glow,12./size));
 c*=exposure*mix(vec3(.87,.98,1.14),vec3(1.13,1.,.84),heat);
 c*=1.-vig*dot(v-.5,v-.5)*1.95;
 c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
 c=pow(c,vec3(.45455));
 c+=vec3(.032,.014,.055)*pow(1.-c,vec3(3.));
 c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,sat);
 gl_FragColor=vec4(c,1.);}`);
  return (scene, cam, options) => {
    for (let [k, v] of Object.entries(options)) if (uniforms[k]) uniforms[k].value = v;
    renderer.setRenderTarget(raw);
    renderer.render(scene, cam);
    const pass = (m, out) => {
      quad.material = m;
      renderer.setRenderTarget(out);
      renderer.render(quad, camera);
    };
    uniforms.src.value = raw.texture;
    uniforms.threshold.value = hdr ? 0.73 : 0.64;
    uniforms.stepUV.value.set(1 / W, 1 / H);
    pass(reduce, bright);
    uniforms.src.value = bright.texture;
    uniforms.threshold.value = 0;
    uniforms.stepUV.value.set(4 / W, 4 / H);
    pass(reduce, soft);
    uniforms.src.value = raw.texture;
    pass(finish, null);
  };
}
