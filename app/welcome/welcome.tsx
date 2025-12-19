import { Canvas } from "@react-three/fiber";
import logoDark from "./logo-dark.svg";
import logoLight from "./logo-light.svg";
import {
  Environment,
  GizmoHelper,
  GizmoViewcube,
  GizmoViewport,
  Grid,
  OrbitControls,
  PerspectiveCamera,
  useHelper,
  useGLTF,
  Html,
  useProgress,
  Stage,
} from "@react-three/drei";
import { Euler, PointLight, PointLightHelper } from "three";
import { EffectComposer, Bloom, SSAO } from "@react-three/postprocessing";
import { Suspense, useRef } from "react";

function Loader() {
  const { active, progress, errors, item, loaded, total } = useProgress();
  return <Html center>{progress} % loaded</Html>;
}

export function Welcome() {
  return (
    <main className="flex flex-col h-svh w-svw items-center justify-start ">
      <Canvas shadows="soft" className=" border border-red-300">
        <PerspectiveCamera makeDefault position={[0, 0.445, 1]} />
        <OrbitControls enablePan={true} />
        <GizmoHelper>
          {/* <GizmoViewcube /> */}
          <GizmoViewport />
        </GizmoHelper>
        <Suspense fallback={<Loader />}>
          <Stage
            preset={"soft"}
            shadows={{
              type: "accumulative",
              color: "#FFB300",

              opacity: 1,
            }}
            environment={"dawn"}
          >
            <SceneObjects />
          </Stage>
        </Suspense>
        {/* <Lights /> */}
        <Environment
          background={false}
          environmentIntensity={0.75}
          preset="dawn"
        />
        <EffectComposer>
          <Bloom
            intensity={1.0} // The bloom intensity.
            luminanceThreshold={0.85} // luminance threshold. Raise this value to mask out darker elements in the scene.
            luminanceSmoothing={0.85} // smoothness of the luminance threshold. Range is [0, 1]
            mipmapBlur={false} // Enables or disables mipmap blur.
          />
        </EffectComposer>
      </Canvas>
    </main>
  );
}

function Lights() {
  const pointLightHelper = useRef<PointLight>();
  useHelper(
    pointLightHelper.current && pointLightHelper,
    PointLightHelper,
    1,
    "cyan"
  );
  return (
    <>
      <pointLight position={[0, -2, 0]} intensity={5} color={"#FFFFFF"} />
      <pointLight
        ref={pointLightHelper}
        position={[0, 2, 0]}
        intensity={10}
        color={"#FFB300"}
      />
    </>
  );
}

function SceneObjects() {
  const capital = useGLTF("/cicle_infancia_de_crist.glb");

  return (
    <mesh castShadow receiveShadow scale={1}>
      {capital.scenes.map((scene, index) => (
        <primitive object={scene.clone()} key={index} />
      ))}
    </mesh>
  );
}
