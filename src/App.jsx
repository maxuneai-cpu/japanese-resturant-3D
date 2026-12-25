import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Canvas } from '@react-three/fiber';
import LoadingScreen from './components/LoadingScreen';
import OverlayUI from './components/OverlayUI';
import RestaurantScene from './components/RestaurantScene';
import ScrollStoryOverlay from './components/ScrollStoryOverlay';
import { STORY_SECTIONS } from './config/siteConfig';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [sceneReady, setSceneReady] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [animateConveyor, setAnimateConveyor] = useState(true);

  const scrollTrackRef = useRef(null);
  const scrollProgressRef = useRef(0);
  const lastActiveRef = useRef(0);

  // Prevent accidental browser zooming (Ctrl/Cmd + wheel, Safari pinch gestures)
  useEffect(() => {
    const preventZoomWheel = (e) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
      }
    };
    const preventGesture = (e) => e.preventDefault();
    const preventZoomKeys = (e) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === '+' || e.key === '-' || e.key === '=' || e.key === '0')) {
        e.preventDefault();
      }
    };

    window.addEventListener('wheel', preventZoomWheel, { passive: false });
    window.addEventListener('gesturestart', preventGesture, { passive: false });
    window.addEventListener('gesturechange', preventGesture, { passive: false });
    window.addEventListener('keydown', preventZoomKeys);

    return () => {
      window.removeEventListener('wheel', preventZoomWheel);
      window.removeEventListener('gesturestart', preventGesture);
      window.removeEventListener('gesturechange', preventGesture);
      window.removeEventListener('keydown', preventZoomKeys);
    };
  }, []);

  // GSAP ScrollTrigger drives continuous progress (0 .. STORY_SECTIONS.length - 1) forward and backward
  useEffect(() => {
    const track = scrollTrackRef.current;
    if (!track) return undefined;

    const maxProgress = STORY_SECTIONS.length - 1;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: track,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.45,
        onUpdate: (self) => {
          const p = self.progress * maxProgress;
          scrollProgressRef.current = p;
          const nextIdx = Math.max(0, Math.min(maxProgress, Math.round(p)));
          if (nextIdx !== lastActiveRef.current) {
            lastActiveRef.current = nextIdx;
            setActiveIndex(nextIdx);
          }
        },
      });
    }, track);

    return () => ctx.revert();
  }, []);

  const handleJumpToSection = useCallback((idx) => {
    const track = scrollTrackRef.current;
    if (!track) return;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = idx / Math.max(1, STORY_SECTIONS.length - 1);
    window.scrollTo({
      top: ratio * maxScroll,
      behavior: 'smooth',
    });
  }, []);

  const handleSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  return (
    <div className="scroll-experience">
      {/* Fixed 3D WebGL stage */}
      <div className="canvas-layer">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{
            position: STORY_SECTIONS[0].camera.position,
            fov: STORY_SECTIONS[0].camera.fov,
            near: 0.08,
            far: 120,
          }}
          gl={{
            antialias: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.0,
          }}
        >
          <Suspense fallback={null}>
            <RestaurantScene
              scrollProgressRef={scrollProgressRef}
              animateConveyor={animateConveyor}
              onSceneReady={handleSceneReady}
            />
          </Suspense>
        </Canvas>
      </div>

      {/* Fixed seamless right-half gradient & animated chapter typography */}
      <ScrollStoryOverlay
        activeIndex={activeIndex}
        onJumpToSection={handleJumpToSection}
      />

      {/* Fixed Top-Left, Top-Right, and Bottom-Left UI */}
      <OverlayUI
        activeIndex={activeIndex}
        onJumpToSection={handleJumpToSection}
        animateConveyor={animateConveyor}
        onToggleConveyor={() => setAnimateConveyor((v) => !v)}
      />

      {/* Scroll-height trigger track for GSAP ScrollTrigger */}
      <main id="scroll-story-track" ref={scrollTrackRef} className="scroll-track">
        {STORY_SECTIONS.map((sec) => (
          <section
            key={sec.id}
            id={`section-${sec.id}`}
            className="scroll-step"
            aria-label={sec.navLabel}
          />
        ))}
      </main>

      <LoadingScreen sceneReady={sceneReady} />
    </div>
  );
}
