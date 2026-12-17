"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const EARTH_TEXTURE = "/earth_atmos_2048.jpg";
const EARTH_NORMAL = "/earth_normal_2048.jpg";
const EARTH_SPECULAR = "/earth_specular_2048.jpg";
const EARTH_RADIUS = 2.12;

type EarthExperienceProps = {
  progressRef: { current: number };
  motionEnabled: boolean;
};

function makeGlobeGrid() {
  const grid = new THREE.Group();
  const material = new THREE.LineBasicMaterial({
    color: "#b9d5ed",
    transparent: true,
    opacity: 0.12,
    depthWrite: false,
  });

  for (let longitude = -180; longitude < 180; longitude += 30) {
    const points: THREE.Vector3[] = [];
    for (let step = 0; step <= 64; step += 1) {
      const latitude = -Math.PI / 2 + (Math.PI * step) / 64;
      const angle = THREE.MathUtils.degToRad(longitude);
      points.push(
        new THREE.Vector3(
          EARTH_RADIUS * Math.cos(latitude) * Math.sin(angle),
          EARTH_RADIUS * Math.sin(latitude),
          EARTH_RADIUS * Math.cos(latitude) * Math.cos(angle),
        ),
      );
    }
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(points),
      material,
    );
    grid.add(line);
  }

  for (let latitude = -60; latitude <= 60; latitude += 30) {
    const points: THREE.Vector3[] = [];
    const lat = THREE.MathUtils.degToRad(latitude);
    for (let step = 0; step <= 96; step += 1) {
      const longitude = (Math.PI * 2 * step) / 96;
      points.push(
        new THREE.Vector3(
          EARTH_RADIUS * Math.cos(lat) * Math.sin(longitude),
          EARTH_RADIUS * Math.sin(lat),
          EARTH_RADIUS * Math.cos(lat) * Math.cos(longitude),
        ),
      );
    }
    grid.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(points),
        material,
      ),
    );
  }
  return grid;
}

function Atmosphere({ motionEnabled }: { motionEnabled: boolean }) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const elapsed = useRef(0);

  useFrame((_, delta) => {
    if (material.current && motionEnabled) {
      elapsed.current += delta;
      material.current.uniforms.uTime.value = elapsed.current;
    }
  });

  return (
    <mesh scale={1.025}>
      <sphereGeometry args={[EARTH_RADIUS, 64, 64]} />
      <shaderMaterial
        ref={material}
        vertexShader={`
          varying vec3 vNormal;
          varying vec3 vView;
          void main() {
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            vNormal = normalize(normalMatrix * normal);
            vView = normalize(-mvPosition.xyz);
            gl_Position = projectionMatrix * mvPosition;
          }
        `}
        fragmentShader={`
          uniform float uTime;
          varying vec3 vNormal;
          varying vec3 vView;
          void main() {
            float rim = pow(1.0 - max(dot(vNormal, vView), 0.0), 4.0);
            float wave = 0.88 + 0.12 * sin(uTime * 0.32);
            gl_FragColor = vec4(vec3(0.16, 0.48, 0.95), rim * 0.26 * wave);
          }
        `}
        uniforms={{ uTime: { value: 0 } }}
        blending={THREE.AdditiveBlending}
        side={THREE.BackSide}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

function OrbitalMarker({ motionEnabled }: { motionEnabled: boolean }) {
  const marker = useRef<THREE.Group>(null);
  const pulse = useRef<THREE.Mesh>(null);
  const elapsed = useRef(0);
  const lat = THREE.MathUtils.degToRad(8.48);
  const lon = Math.PI - THREE.MathUtils.degToRad(4.67);
  const location = new THREE.Vector3(
    -EARTH_RADIUS * Math.cos(lat) * Math.sin(lon),
    EARTH_RADIUS * Math.sin(lat),
    EARTH_RADIUS * Math.cos(lat) * Math.cos(lon),
  );

  useFrame((_, delta) => {
    if (!motionEnabled) return;
    elapsed.current += delta;
    if (pulse.current && motionEnabled) {
      const scale = 1 + (Math.sin(elapsed.current * 2.2) + 1) * 0.2;
      pulse.current.scale.setScalar(scale);
    }
    if (marker.current && motionEnabled) {
      marker.current.rotation.y = Math.sin(elapsed.current * 0.25) * 0.025;
    }
  });

  return (
    <group ref={marker} position={location}>
      <mesh>
        <sphereGeometry args={[0.035, 16, 16]} />
        <meshBasicMaterial color="#b9ddff" />
      </mesh>
      <mesh ref={pulse}>
        <ringGeometry args={[0.055, 0.065, 32]} />
        <meshBasicMaterial
          color="#398bff"
          side={THREE.DoubleSide}
          transparent
          opacity={0.75}
        />
      </mesh>
    </group>
  );
}

function Earth({ motionEnabled }: { motionEnabled: boolean }) {
  const spin = useRef<THREE.Group>(null);
  const [textures, setTextures] = useState<THREE.Texture[] | null>(null);
  const grid = useMemo(() => makeGlobeGrid(), []);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    let active = true;
    Promise.all(
      [EARTH_TEXTURE, EARTH_NORMAL, EARTH_SPECULAR].map(
        (url) =>
          new Promise<THREE.Texture>((resolve, reject) =>
            loader.load(url, resolve, undefined, reject),
          ),
      ),
    )
      .then(([map, normalMap, specularMap]) => {
        if (!active) return;
        map.colorSpace = THREE.SRGBColorSpace;
        setTextures([map, normalMap, specularMap]);
      })
      .catch(() => {
        if (active) setTextures(null);
      });

    return () => {
      active = false;
    };
  }, []);

  useFrame((_, delta) => {
    if (spin.current && motionEnabled) spin.current.rotation.y += delta * 0.008;
  });

  return (
    <group ref={spin} position={[1.15, 0.02, 0]} rotation={[0.02, Math.PI - 0.1, 0]}>
      <mesh>
        <sphereGeometry args={[EARTH_RADIUS, 96, 96]} />
        {textures ? (
          <meshPhongMaterial
            map={textures[0]}
            normalMap={textures[1]}
            normalScale={new THREE.Vector2(0.42, 0.42)}
            specularMap={textures[2]}
            specular={new THREE.Color("#496f98")}
            shininess={14}
          />
        ) : (
          <meshStandardMaterial color="#31536c" roughness={0.76} metalness={0.06} />
        )}
      </mesh>
      <primitive object={grid} />
      <Atmosphere motionEnabled={motionEnabled} />
      <OrbitalMarker motionEnabled={motionEnabled} />
    </group>
  );
}

function Orbit({ motionEnabled }: { motionEnabled: boolean }) {
  const satellite = useRef<THREE.Mesh>(null);
  const elapsed = useRef(0);
  const orbit = useMemo(() => {
    const points: THREE.Vector3[] = [];
    for (let step = 0; step <= 160; step += 1) {
      const angle = (Math.PI * 2 * step) / 160;
      points.push(
        new THREE.Vector3(
          1.15 + Math.cos(angle) * 2.85,
          Math.sin(angle) * 0.9,
          Math.sin(angle) * 1.8,
        ),
      );
    }
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    return new THREE.Line(
      geometry,
      new THREE.LineBasicMaterial({
        color: "#78a8dc",
        transparent: true,
        opacity: 0.23,
      }),
    );
  }, []);

  useFrame((_, delta) => {
    if (!satellite.current || !motionEnabled) return;
    elapsed.current += delta;
    const angle = elapsed.current * 0.12;
    satellite.current.position.set(
      1.15 + Math.cos(angle) * 2.85,
      Math.sin(angle) * 0.9,
      Math.sin(angle) * 1.8,
    );
  });

  return (
    <>
      <primitive object={orbit} />
      <mesh ref={satellite}>
        <octahedronGeometry args={[0.045, 0]} />
        <meshBasicMaterial color="#d9e8f7" />
      </mesh>
    </>
  );
}

function StarField({ motionEnabled }: { motionEnabled: boolean }) {
  const points = useRef<THREE.Points>(null);
  const geometry = useMemo(() => {
    const positions = new Float32Array(420 * 3);
    for (let index = 0; index < 420; index += 1) {
      const t = index + 1;
      positions[index * 3] = Math.sin(t * 12.9898) * 32;
      positions[index * 3 + 1] = Math.sin(t * 78.233) * 22;
      positions[index * 3 + 2] = -12 - (t % 19) * 1.6;
    }
    const buffer = new THREE.BufferGeometry();
    buffer.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return buffer;
  }, []);

  useFrame((_, delta) => {
    if (points.current && motionEnabled) points.current.rotation.y += delta * 0.002;
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial color="#b9d1e5" size={0.025} transparent opacity={0.62} sizeAttenuation />
    </points>
  );
}

function CameraRig({ progressRef, motionEnabled }: EarthExperienceProps) {
  const { camera, pointer, size } = useThree();

  useFrame((_, delta) => {
    const progress = THREE.MathUtils.clamp(progressRef.current, 0, 1);
    const eased = progress * progress * (3 - 2 * progress);
    const responsiveOffset = size.width < 760 ? 0.7 : 0;
    const target = new THREE.Vector3(
      THREE.MathUtils.lerp(0.45 + responsiveOffset, 1.13, eased) + (motionEnabled ? pointer.x * 0.12 : 0),
      THREE.MathUtils.lerp(0.08, 0.31, eased) + (motionEnabled ? pointer.y * 0.08 : 0),
      THREE.MathUtils.lerp(7.7, 4.15, eased),
    );
    camera.position.lerp(target, 1 - Math.exp(-delta * 2.8));
    camera.lookAt(
      THREE.MathUtils.lerp(0.85, 1.13, eased),
      THREE.MathUtils.lerp(0, 0.31, eased),
      THREE.MathUtils.lerp(0, 0.99, eased),
    );
  });

  return null;
}

export default function EarthExperience({ progressRef }: { progressRef: { current: number } }) {
  const [motionEnabled] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  return (
    <div className="earth-canvas" aria-label="Interactive digital Earth">
      <Canvas
        fallback={<div className="earth-fallback" aria-hidden="true" />}
        dpr={[1, 1.4]}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        camera={{ fov: 38, near: 0.1, far: 100 }}
        frameloop={motionEnabled ? "always" : "demand"}
      >
        <CameraRig progressRef={progressRef} motionEnabled={motionEnabled} />
        <ambientLight intensity={0.14} />
        <directionalLight position={[5, 3, 5]} intensity={3.1} color="#d8eaff" />
        <directionalLight position={[-4, -2, -3]} intensity={0.8} color="#398bff" />
        <Suspense fallback={null}>
          <Earth motionEnabled={motionEnabled} />
          <Orbit motionEnabled={motionEnabled} />
          <StarField motionEnabled={motionEnabled} />
        </Suspense>
      </Canvas>
    </div>
  );
}
