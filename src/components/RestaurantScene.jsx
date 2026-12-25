import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Environment, Lightformer, Sparkles, useAnimations, useGLTF } from '@react-three/drei';
import { Bloom, EffectComposer, ToneMapping } from '@react-three/postprocessing';
import { ToneMappingMode } from 'postprocessing';
import { DRACO_PATH, MODEL_PATH, STORY_SECTIONS } from '../config/siteConfig';

const UP = new THREE.Vector3(0, 1, 0);
const BELT_DURATION = 10.0;

const _posA = new THREE.Vector3();
const _tgtA = new THREE.Vector3();
const _posB = new THREE.Vector3();
const _tgtB = new THREE.Vector3();
const _goalPos = new THREE.Vector3();
const _goalTgt = new THREE.Vector3();
const _curLook = new THREE.Vector3(...STORY_SECTIONS[0].camera.target);
const _dishWorld = new THREE.Vector3();
const _fwd = new THREE.Vector3();
const _right = new THREE.Vector3();

function smoothstep(t) {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function shortestLoopDelta(current, target, period) {
  let d = ((target - current) % period + period) % period;
  if (d > period * 0.5) d -= period;
  return d;
}

function applyLeftFraming(camPos, subjectPos, leftOffset, outTarget) {
  _fwd.subVectors(subjectPos, camPos).normalize();
  _right.crossVectors(_fwd, UP).normalize();
  const dist = camPos.distanceTo(subjectPos);
  outTarget.copy(subjectPos).addScaledVector(_right, dist * leftOffset);
}

function evaluateSectionPose(sec, scene, outPos, outTarget) {
  if (sec.trackDishName) {
    const dishObj = scene.getObjectByName(sec.trackDishName);
    if (dishObj) {
      dishObj.getWorldPosition(_dishWorld);
      _dishWorld.y += 0.03;
    } else {
      _dishWorld.set(...sec.fallbackSubject);
    }

    // Use predefined unobstructed customer-aisle vantage for each food chapter
    outPos.set(...sec.camera.position);
    applyLeftFraming(outPos, _dishWorld, sec.camera.leftOffset || 0.24, outTarget);
    return sec.camera.fov || 32;
  }

  outPos.set(...sec.camera.position);
  if (sec.camera.subject) {
    _dishWorld.set(...sec.camera.subject);
    applyLeftFraming(outPos, _dishWorld, sec.camera.leftOffset || 0, outTarget);
  } else {
    outTarget.set(...sec.camera.target);
  }
  return sec.camera.fov || 38;
}

function RestaurantModel({ animateConveyor, scrollProgressRef, onReady }) {
  const { scene, animations } = useGLTF(MODEL_PATH, DRACO_PATH);
  const { actions } = useAnimations(animations, scene);
  const readyNotified = useRef(false);
  const plateActionsRef = useRef([]);
  const manekiActionRef = useRef(null);
  const beltTimeRef = useRef(0);

  useEffect(() => {
    scene.traverse((obj) => {
      if (obj.isMesh) {
        const isBackdrop =
          obj.name.includes('Night_Reflective_Floor') || obj.name.includes('Night_Rock_Platform');
        const mat = obj.material;
        const isTransparent = Boolean(mat && (mat.transparent || mat.opacity < 0.99));
        obj.castShadow = !isBackdrop && !isTransparent;
        obj.receiveShadow = true;

        if (mat) {
          if (obj.name.includes('Noren')) {
            mat.side = THREE.DoubleSide;
          }
          if (obj.name.includes('Night_Reflective_Floor')) {
            mat.envMapIntensity = 1.45;
          }
          if (typeof mat.emissiveIntensity === 'number' && mat.emissiveIntensity > 1) {
            if (mat.userData.origEmissiveIntensity === undefined) {
              mat.userData.origEmissiveIntensity = mat.emissiveIntensity;
            }
            mat.emissiveIntensity = Math.min(4.0, mat.userData.origEmissiveIntensity * 0.45);
            mat.toneMapped = false;
          }
        }
      } else if (obj.isLight) {
        if (obj.userData.origIntensity === undefined) {
          obj.userData.origIntensity = obj.intensity;
        }
        obj.intensity = Math.min(10, obj.userData.origIntensity * 0.00085);
        obj.distance = 12;
        obj.castShadow = false;
      }
    });
  }, [scene]);

  useEffect(() => {
    if (!readyNotified.current) {
      readyNotified.current = true;
      onReady?.();
    }
  }, [onReady]);

  // Play waving Maneki-neko paw & manage conveyor plate phase for smooth showcase alignment
  useEffect(() => {
    if (!actions) return undefined;
    const pActions = [];
    let mAction = null;

    Object.entries(actions).forEach(([name, action]) => {
      if (!action) return;
      if (name.startsWith('Action')) {
        action.reset();
        action.setLoop(THREE.LoopRepeat, Infinity);
        action.play();
        action.paused = true; // Manually scrubbed each frame for seamless belt showcase & free spin
        pActions.push(action);
      } else if (name.includes('Plane')) {
        action.reset();
        action.setLoop(THREE.LoopRepeat, Infinity);
        action.play();
        mAction = action;
      }
    });

    plateActionsRef.current = pActions;
    manekiActionRef.current = mAction;

    return () => {
      pActions.forEach((a) => a.stop());
      mAction?.stop();
    };
  }, [actions]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const pActions = plateActionsRef.current;
    if (!pActions.length) return;

    if (manekiActionRef.current) {
      manekiActionRef.current.paused = !animateConveyor;
    }

    const p = scrollProgressRef.current;
    const nearestIdx = Math.max(0, Math.min(STORY_SECTIONS.length - 1, Math.round(p)));
    const sec = STORY_SECTIONS[nearestIdx];

    if (sec.trackDishTime !== undefined) {
      // Smoothly glide the conveyor belt so the active dish settles right in the left-half showcase corner
      const targetPhase = sec.trackDishTime + Math.sin(state.clock.elapsedTime * 0.8) * 0.06;
      const diff = shortestLoopDelta(beltTimeRef.current, targetPhase, BELT_DURATION);
      beltTimeRef.current = (beltTimeRef.current + diff * (1 - Math.exp(-4.8 * dt)) + BELT_DURATION) % BELT_DURATION;
    } else if (animateConveyor) {
      beltTimeRef.current = (beltTimeRef.current + dt * 0.75) % BELT_DURATION;
    }

    pActions.forEach((action) => {
      const dur = action.getClip().duration || BELT_DURATION;
      action.time = (beltTimeRef.current / BELT_DURATION) * dur;
    });
  });

  return <primitive object={scene} />;
}

function ScrollCameraRig({ scrollProgressRef }) {
  const initialized = useRef(false);

  useFrame((state, delta) => {
    const { camera, scene, pointer } = state;
    const maxIdx = STORY_SECTIONS.length - 1;
    const p = Math.max(0, Math.min(maxIdx, scrollProgressRef.current));
    const idx0 = Math.floor(p);
    const idx1 = Math.min(maxIdx, idx0 + 1);
    const t = smoothstep(p - idx0);

    const fovA = evaluateSectionPose(STORY_SECTIONS[idx0], scene, _posA, _tgtA);
    const fovB = evaluateSectionPose(STORY_SECTIONS[idx1], scene, _posB, _tgtB);

    _goalPos.copy(_posA).lerp(_posB, t);
    _goalTgt.copy(_tgtA).lerp(_tgtB, t);
    const goalFov = THREE.MathUtils.lerp(fovA, fovB, t);

    // Subtle responsive pointer sway without shifting framing off-subject
    _fwd.subVectors(_goalTgt, _goalPos).normalize();
    _right.crossVectors(_fwd, UP).normalize();
    const swayScale = idx0 === 0 || idx0 === maxIdx ? 0.25 : 0.05;
    _goalPos.addScaledVector(_right, pointer.x * swayScale);
    _goalPos.y += pointer.y * swayScale * 0.5;

    if (!initialized.current) {
      camera.position.copy(_goalPos);
      _curLook.copy(_goalTgt);
      camera.fov = goalFov;
      camera.updateProjectionMatrix();
      camera.lookAt(_curLook);
      initialized.current = true;
      return;
    }

    const damp = 1 - Math.exp(-7.5 * Math.min(delta, 0.05));
    camera.position.lerp(_goalPos, damp);
    _curLook.lerp(_goalTgt, damp);
    if (Math.abs(camera.fov - goalFov) > 0.01) {
      camera.fov = THREE.MathUtils.lerp(camera.fov, goalFov, damp);
      camera.updateProjectionMatrix();
    }
    camera.lookAt(_curLook);
  });

  return null;
}

export default function RestaurantScene({
  scrollProgressRef,
  animateConveyor,
  onSceneReady,
}) {
  return (
    <>
      <color attach="background" args={['#07050c']} />
      <fogExp2 attach="fog" args={['#090612', 0.02]} />

      <hemisphereLight args={['#7352cf', '#140c1f', 0.42]} />
      <directionalLight
        position={[-7.5, 11.5, 8.5]}
        intensity={1.15}
        color="#8a6dff"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={40}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[7.5, 8.5, -9.5]} intensity={0.95} color="#a45cff" />
      <pointLight position={[1.8, 2.0, -1.6]} intensity={1.35} distance={6.5} decay={2} color="#ffb36b" />

      <Environment resolution={256}>
        <Lightformer form="rect" intensity={1.6} color="#4d2c91" position={[0, 10, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[20, 20, 1]} />
        <Lightformer form="rect" intensity={2.2} color="#ff8f3f" position={[2, 2.5, 3]} scale={[4, 3, 1]} />
        <Lightformer form="circle" intensity={1.4} color="#8b5cf6" position={[-8, 5, -6]} scale={6} />
      </Environment>

      <Sparkles
        count={60}
        scale={[15, 7, 15]}
        position={[1.8, 2.6, -1.2]}
        size={1.35}
        speed={0.22}
        opacity={0.35}
        color="#d4b8ff"
      />

      <RestaurantModel
        animateConveyor={animateConveyor}
        scrollProgressRef={scrollProgressRef}
        onReady={onSceneReady}
      />
      <ScrollCameraRig scrollProgressRef={scrollProgressRef} />

      <EffectComposer multisampling={4}>
        <Bloom luminanceThreshold={1.35} mipmapBlur intensity={0.32} radius={0.55} />
        <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
      </EffectComposer>
    </>
  );
}

useGLTF.preload(MODEL_PATH, DRACO_PATH);
