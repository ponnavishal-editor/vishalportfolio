"use client";
import { Suspense, useEffect, useMemo, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { gsap } from "@/lib/gsap";
import * as THREE from "three";

const vert = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;

// A band of ribbed glass travels across the frame. Each rib swaps to the next photo as it passes.
// Away from the band there is no effect at all, so the photo at rest is exactly the edit.
const frag = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D uFrom, uTo; uniform float uP, uAspect, uImg; uniform vec2 uLook;
const float BAND = .55;
vec2 cover(vec2 uv){
  vec2 s = uAspect > uImg ? vec2(1., uImg/uAspect) : vec2(uAspect/uImg, 1.);
  return (uv - .5)*s*.955 + .5 + uLook*.018;   // slight zoom leaves room to look around
}
void main(){
  float ribs = floor(uAspect*15.) + 3.;
  float cell = (floor(vUv.x*ribs) + .5)/ribs;
  float f = fract(vUv.x*ribs) - .5;
  float front = mix(-BAND, 1. + BAND, uP);
  float d = (cell - front)/BAND;
  float glass = 1. - smoothstep(0., 1., abs(d));
  glass *= glass*(3. - 2.*glass);
  float next = 1. - smoothstep(-.16, .16, d);

  float bend = sin(f*3.14159)*glass;
  vec2 uv = vUv + vec2(bend*.085, 0.);
  float ca = glass*.004;
  vec2 a = cover(uv + vec2(glass*next*.05, 0.)), b = cover(uv - vec2(glass*(1.-next)*.05, 0.));
  vec3 A = vec3(texture2D(uFrom, a+vec2(ca,0.)).r, texture2D(uFrom, a).g, texture2D(uFrom, a-vec2(ca,0.)).b);
  vec3 B = vec3(texture2D(uTo, b+vec2(ca,0.)).r, texture2D(uTo, b).g, texture2D(uTo, b-vec2(ca,0.)).b);
  vec3 col = mix(A, B, next);
  // Light catches one side of each rib and falls off the other.
  col *= 1. + glass*(-f*.5);
  col += glass*smoothstep(.36, .5, -f)*.07;
  gl_FragColor = vec4(col, 1.);
  #include <colorspace_fragment>
}`;

type Props = { slugs: string[]; index: number; onReady: () => void };

function Plane({ slugs, index, onReady, tall }: Props & { tall: boolean }) {
  const { size, invalidate } = useThree();
  const maps = useTexture(slugs.map((s) => `/work/slides/${s}-${tall ? "tall" : "wide"}.webp`), (ts) => {
    for (const t of [ts].flat()) t.colorSpace = THREE.SRGBColorSpace;
  });
  // One material instance, so the uniforms we animate are the ones being drawn.
  const [material] = useState(() => new THREE.ShaderMaterial({
    vertexShader: vert,
    fragmentShader: frag,
    uniforms: { uFrom: { value: maps[index] }, uTo: { value: maps[index] }, uP: { value: 1 }, uAspect: { value: 1 }, uLook: { value: new THREE.Vector2() }, uImg: { value: tall ? 2 / 3 : 16 / 9 } },
  }));
  const uniforms = material.uniforms;

  useEffect(() => { onReady(); }, [onReady]);

  useEffect(() => {
    uniforms.uAspect.value = size.width / size.height;
    invalidate();
  }, [size, uniforms, invalidate]);

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    uniforms.uFrom.value = uniforms.uTo.value;
    uniforms.uTo.value = maps[index];
    const t = gsap.fromTo(uniforms.uP, { value: 0 }, { value: 1, duration: still ? 0 : 1.9, ease: "power2.inOut", onUpdate: () => invalidate(), onComplete: () => invalidate() });
    return () => { t.kill(); uniforms.uP.value = 1; };
  }, [index, maps, uniforms, invalidate]);

  // The photo leans towards the cursor.
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const look = uniforms.uLook.value as THREE.Vector2;
    const move = (e: PointerEvent) => {
      if (scrollY > innerHeight) return;
      gsap.to(look, { x: (e.clientX / innerWidth) * 2 - 1, y: 1 - (e.clientY / innerHeight) * 2, duration: 1.2, ease: "power3.out", overwrite: true, onUpdate: () => invalidate() });
    };
    addEventListener("pointermove", move);
    return () => { removeEventListener("pointermove", move); gsap.killTweensOf(look); };
  }, [uniforms, invalidate]);

  return (
    <mesh frustumCulled={false} material={material}>
      <planeGeometry args={[2, 2]} />
    </mesh>
  );
}

function Pick(props: Props) {
  const tall = useThree((s) => s.size.width < s.size.height);
  return <Plane key={String(tall)} {...props} tall={tall} />;
}

export default function GlassSlides({ onReady, ...props }: Props) {
  const [ready, setReady] = useState(false);
  const done = useMemo(() => () => { setReady(true); onReady(); }, [onReady]);
  return (
    <div aria-hidden className="absolute inset-0" style={{ opacity: ready ? 1 : 0 }}>
      <Canvas flat frameloop="demand" dpr={[1, 2]} gl={{ antialias: false }}>
        <Suspense fallback={null}><Pick {...props} onReady={done} /></Suspense>
      </Canvas>
    </div>
  );
}
