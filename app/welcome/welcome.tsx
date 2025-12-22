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
import * as Accordion from "@radix-ui/react-accordion";

function Loader() {
  const { active, progress, errors, item, loaded, total } = useProgress();
  return (
    <Html className="text-rose-100 flex flex-col gap-2 " center>
      <div className="flex flex-row gap-1 text-nowrap">
        {progress.toFixed().toString()}% loaded
      </div>
    </Html>
  );
}

export function Welcome() {
  return (
    <main className="flex flex-col relative  h-svh w-svw bg-rose-950 text-rose-100 items-center justify-start ">
      <div className="w-full h-full flex md:flex-row flex-col-reverse">
        <div className="w-full md:w-1/2 h-full">
          <Canvas shadows="soft" className=" border-r-2  border-emerald-800">
            <PerspectiveCamera makeDefault position={[0, 0.0, 0.75]} />
            <OrbitControls
              autoRotate
              enablePan={false}
              minPolarAngle={Math.PI / 2}
              maxPolarAngle={Math.PI / 2}
            />

            <Suspense fallback={<Loader />}>
              <SceneObjects />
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
        </div>
        <div className="w-full md:max-w-1/2 flex flex-col gap-2 items-center justify-center ">
          <p className="font-playfair-display text-6xl">Merry Christmas!</p>
          <p className="font-playfair-display text-4xl">
            to you and your family!
          </p>
          <p className="font-playfair-display text-sm ">
            Best wishes from Aniruddh
          </p>

          <Accordion.Root
            type="single"
            collapsible
            className="w-full px-4 md:px-8"
          >
            <Accordion.Item value="item-1" className="border-b border-rose-700">
              <Accordion.Header>
                <Accordion.Trigger className="flex justify-between items-center w-full py-4 text-left hover:text-rose-300 transition-colors">
                  <span>What am I looking at?</span>
                  <span className="text-xs">▼</span>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="pb-4 text-sm flex flex-col items-center gap-2 text-rose-200">
                <p>
                  A fragment of a column's capital from{" "}
                  <a
                    className="underline underline-offset-4"
                    href="https://maps.app.goo.gl/XBQVfTiL4gyV9o4Q8"
                  >
                    {" "}
                    Monastery of Saint Cugat
                  </a>
                  , built in a Gothic{" "}
                  <a
                    className="underline underline-offset-4"
                    href="https://en.wikipedia.org/wiki/Romanesque_architecture"
                  >
                    Romanesque
                  </a>{" "}
                  style. The monastery is famed for its expansive cloister
                  consisting of 144 unique capitals (like this one)
                </p>
                <img
                  src="/Monestir_Sant_Cugat_c1.jpg"
                  className="w-2/3 h-auto border-2 rounded-md border-emerald-500"
                />
              </Accordion.Content>
            </Accordion.Item>

            <Accordion.Item value="item-2" className="border-b border-rose-700">
              <Accordion.Header>
                <Accordion.Trigger className="flex justify-between items-center w-full py-4 text-left hover:text-rose-300 transition-colors">
                  <span>Look closer</span>
                  <span className="text-xs">▼</span>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="pb-4 text-sm text-rose-200">
                Here's a game for you! Can you identify the 3 scenes of
                Christmas : The Annunciation to the Virgin Mary by the archangel
                Gabriel, the Nativity and the Epiphany of the Magi. 2 of the
                faces of this captial contain the scene of the Epiphany of the
                Magi and the other scene showing Melchior (one of the Magi)
                gifting the baby Jesus Christ.
              </Accordion.Content>
            </Accordion.Item>
          </Accordion.Root>
        </div>
      </div>

      <p className="absolute right-2 bottom-2 text-[8pt] opacity-15 hover:opacity-100 bg-rose-800 text-rose-100">
        "Cicle infància de Crist" (https://skfb.ly/oIIWt) by Giravolt is
        licensed under Creative Commons Attribution
        (http://creativecommons.org/licenses/by/4.0/).
      </p>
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
    <mesh position={[0, -0.25, 0]} castShadow receiveShadow scale={1}>
      {capital.scenes.map((scene, index) => (
        <primitive object={scene.clone()} key={index} />
      ))}
    </mesh>
  );
}
