import { Canvas, type ThreeEvent, useFrame, useLoader } from "@react-three/fiber";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

export type WeatherProbe = {
  active: boolean;
  latitude: string;
  longitude: string;
  rainfall: string;
  reflectivity: string;
};

type WeatherGlobeProps = {
  reducedMotion: boolean;
  onProbeChange: (probe: WeatherProbe) => void;
};

type GlobeModelProps = WeatherGlobeProps & {
  atmospherePath: string;
  normalPath: string;
  lightsPath: string;
};

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uReveal;
  uniform vec2 uPoint;
  varying vec2 vUv;
  varying vec3 vNormal;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.55;
    for (int i = 0; i < 5; i++) {
      value += amplitude * noise(p);
      p = p * 2.03 + vec2(7.7, 3.2);
      amplitude *= 0.5;
    }
    return value;
  }

  vec3 radarPalette(float value) {
    vec3 cyan = vec3(0.06, 0.86, 0.78);
    vec3 green = vec3(0.24, 0.92, 0.37);
    vec3 yellow = vec3(1.0, 0.89, 0.18);
    vec3 orange = vec3(1.0, 0.39, 0.09);
    vec3 magenta = vec3(0.93, 0.11, 0.62);
    vec3 color = mix(cyan, green, smoothstep(0.22, 0.42, value));
    color = mix(color, yellow, smoothstep(0.42, 0.62, value));
    color = mix(color, orange, smoothstep(0.61, 0.78, value));
    return mix(color, magenta, smoothstep(0.77, 0.94, value));
  }

  void main() {
    float wrappedX = abs(vUv.x - uPoint.x);
    wrappedX = min(wrappedX, 1.0 - wrappedX);
    vec2 delta = vec2(wrappedX * 1.75, (vUv.y - uPoint.y));
    float distanceToProbe = length(delta);
    float spotlight = 1.0 - smoothstep(0.045, 0.165, distanceToProbe);

    vec2 flow = vec2(uTime * 0.012, sin(uTime * 0.08) * 0.08);
    float broad = fbm(vUv * vec2(7.5, 4.3) + flow);
    float detail = fbm(vUv * vec2(22.0, 12.0) - flow * 1.8);
    float bands = sin((vUv.x * 31.0 + vUv.y * 12.0) + broad * 7.0) * 0.08;
    float dataValue = clamp(broad * 0.74 + detail * 0.34 + bands, 0.0, 1.0);
    float echo = smoothstep(0.34, 0.55, dataValue);
    float contour = smoothstep(0.025, 0.0, abs(fract(dataValue * 7.0) - 0.5) - 0.46);
    float fresnel = pow(1.0 - max(dot(normalize(vNormal), vec3(0.0, 0.0, 1.0)), 0.0), 2.0);
    vec3 color = radarPalette(dataValue) + contour * 0.16 + fresnel * vec3(0.05, 0.45, 0.55);
    float alpha = spotlight * (0.2 + echo * 0.86) * uReveal;

    gl_FragColor = vec4(color, alpha);
  }
`;

function formatCoordinate(value: number, positive: string, negative: string) {
  return `${Math.abs(value).toFixed(2)}°${value >= 0 ? positive : negative}`;
}

function GlobeModel({
  atmospherePath,
  normalPath,
  lightsPath,
  reducedMotion,
  onProbeChange,
}: GlobeModelProps) {
  const [atmosphere, normal, lights] = useLoader(THREE.TextureLoader, [
    atmospherePath,
    normalPath,
    lightsPath,
  ]);
  const groupRef = useRef<THREE.Group>(null);
  const weatherMaterialRef = useRef<THREE.ShaderMaterial>(null);
  const targetRotation = useRef(new THREE.Vector2(-0.1, -0.15));
  const targetReveal = useRef(0);

  atmosphere.colorSpace = THREE.SRGBColorSpace;
  lights.colorSpace = THREE.SRGBColorSpace;
  atmosphere.anisotropy = 8;
  normal.anisotropy = 8;

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uReveal: { value: 0 },
      uPoint: { value: new THREE.Vector2(0.66, 0.48) },
    }),
    [],
  );

  useFrame((state, delta) => {
    const group = groupRef.current;
    const weatherMaterial = weatherMaterialRef.current;

    if (group) {
      if (!reducedMotion) {
        group.rotation.y += delta * 0.055;
      }
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetRotation.current.x, 0.055);
      group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, targetRotation.current.y, 0.055);
    }

    if (weatherMaterial) {
      weatherMaterial.uniforms.uTime.value = state.clock.elapsedTime;
      weatherMaterial.uniforms.uReveal.value = THREE.MathUtils.lerp(
        weatherMaterial.uniforms.uReveal.value,
        targetReveal.current,
        0.1,
      );
    }
  });

  const updateProbe = (event: ThreeEvent<PointerEvent>) => {
    if (!event.uv) return;

    const uv = event.uv;
    const latitude = 90 - uv.y * 180;
    const longitude = uv.x * 360 - 180;
    const intensity = Math.min(
      58,
      Math.max(2, 8 + Math.abs(Math.sin(uv.x * 11.3) * Math.cos(uv.y * 8.7)) * 46),
    );

    weatherMaterialRef.current?.uniforms.uPoint.value.copy(uv);
    targetRotation.current.set((uv.y - 0.5) * 0.36, (uv.x - 0.5) * 0.28);
    targetReveal.current = 1;
    onProbeChange({
      active: true,
      latitude: formatCoordinate(latitude, "N", "S"),
      longitude: formatCoordinate(longitude, "E", "W"),
      rainfall: `${intensity.toFixed(1)} mm/h`,
      reflectivity: `${Math.round(18 + intensity * 0.64)} dBZ`,
    });
  };

  const leaveProbe = () => {
    targetReveal.current = 0;
    targetRotation.current.set(-0.1, -0.15);
    onProbeChange(({
      active: false,
      latitude: "31.21°N",
      longitude: "121.46°E",
      rainfall: "MOVE TO SCAN",
      reflectivity: "-- dBZ",
    }));
  };

  return (
    <group ref={groupRef} rotation={[-0.1, -0.48, -0.12]}>
      <mesh onPointerEnter={updateProbe} onPointerMove={updateProbe} onPointerLeave={leaveProbe}>
        <sphereGeometry args={[2.08, 144, 144]} />
        <meshStandardMaterial
          map={atmosphere}
          normalMap={normal}
          normalScale={new THREE.Vector2(1.25, 1.25)}
          color="#918b82"
          roughness={0.98}
          metalness={0.04}
        />
      </mesh>

      <mesh scale={1.004}>
        <sphereGeometry args={[2.08, 144, 144]} />
        <meshBasicMaterial
          map={lights}
          color="#ff6a2d"
          transparent
          opacity={0.42}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh scale={1.012} onPointerEnter={updateProbe} onPointerMove={updateProbe} onPointerLeave={leaveProbe}>
        <sphereGeometry args={[2.08, 144, 144]} />
        <shaderMaterial
          ref={weatherMaterialRef}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
        />
      </mesh>

      <mesh scale={1.018}>
        <sphereGeometry args={[2.08, 34, 22]} />
        <meshBasicMaterial
          color="#d9e3e8"
          transparent
          opacity={0.045}
          wireframe
          depthWrite={false}
        />
      </mesh>

      <mesh scale={1.1}>
        <sphereGeometry args={[2.08, 64, 64]} />
        <meshBasicMaterial
          color="#52e0d0"
          transparent
          opacity={0.052}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function GlobeScene(props: WeatherGlobeProps) {
  const baseUrl = (import.meta as ImportMeta & { env: { BASE_URL: string } }).env.BASE_URL;

  return (
    <Canvas
      camera={{ position: [0, 0, 6.35], fov: 38 }}
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.outputColorSpace = THREE.SRGBColorSpace;
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.45;
      }}
    >
      <ambientLight intensity={1.1} />
      <directionalLight position={[4, 3, 5]} intensity={2.7} color="#f5f0e8" />
      <directionalLight position={[-4, -1, 2]} intensity={1.45} color="#ff5c2f" />
      <Suspense fallback={null}>
        <GlobeModel
          {...props}
          atmospherePath={`${baseUrl}textures/earth-atmos.jpg`}
          normalPath={`${baseUrl}textures/earth-normal.jpg`}
          lightsPath={`${baseUrl}textures/earth-lights.png`}
        />
      </Suspense>
    </Canvas>
  );
}

export default function WeatherGlobe(props: WeatherGlobeProps) {
  return (
    <div className="weather-globe" role="img" aria-label="可交互的气象数据地球">
      <GlobeScene {...props} />
    </div>
  );
}
