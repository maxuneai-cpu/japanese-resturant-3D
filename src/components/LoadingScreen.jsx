import { useEffect, useState } from 'react';
import { useProgress } from '@react-three/drei';
import { BRAND_CONFIG } from '../config/siteConfig';

export default function LoadingScreen({ sceneReady }) {
  const { progress, active } = useProgress();
  const [hidden, setHidden] = useState(false);

  const displayProgress = sceneReady && !active ? 100 : Math.min(99, Math.round(progress));

  useEffect(() => {
    if (sceneReady && !active) {
      const timer = window.setTimeout(() => setHidden(true), 320);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [sceneReady, active]);

  return (
    <div
      className={`loading-screen ${hidden ? 'is-hidden' : ''}`}
      role="status"
      aria-live="polite"
      aria-hidden={hidden}
    >
      <div className="loading-emblem" aria-hidden="true" />
      <h2 className="loading-title">{BRAND_CONFIG.title}</h2>
      <p className="loading-caption">読み込み中 · Preparing 3D Scene</p>
      <div className="loading-bar-track">
        <div className="loading-bar-fill" style={{ width: `${displayProgress}%` }} />
      </div>
      <span className="loading-percent">{displayProgress}%</span>
    </div>
  );
}
