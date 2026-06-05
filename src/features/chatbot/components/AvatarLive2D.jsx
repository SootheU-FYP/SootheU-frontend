import { useEffect, useRef } from 'react';
import { Live2DEngine } from '../../../live2d/engine/Live2DEngine';
import { emotionToMotion } from '../utils/emotionMapper';

const INTRO_MOTION = 'HandWaving';
const INTRO_MOTION_MS = 3500;

export default function AvatarLive2D({ emotion = 'Neutral' }) {
  const containerRef = useRef(null);
  const engineRef = useRef(null);
  const introLockedRef = useRef(true);
  const latestEmotionRef = useRef(emotion);
  const skippedInitialEmotionRef = useRef(false);

  useEffect(() => {
    const engine = new Live2DEngine();
    engineRef.current = engine;

    engine.init(containerRef.current);
    engine.setEmotionMotion(INTRO_MOTION);

    const introTimer = window.setTimeout(() => {
      introLockedRef.current = false;

      const motion = emotionToMotion[latestEmotionRef.current] ?? emotionToMotion.Neutral;

      if (motion !== emotionToMotion.Neutral) {
        engine.setEmotionMotion(motion);
      }
    }, INTRO_MOTION_MS);

    return () => {
      window.clearTimeout(introTimer);
      engine.destroy();
    };
  }, []);

  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;
    latestEmotionRef.current = emotion;

    if (!skippedInitialEmotionRef.current) {
      skippedInitialEmotionRef.current = true;
      return;
    }

    if (introLockedRef.current) {
      return;
    }

    const motion = emotionToMotion[emotion] ?? emotionToMotion.Neutral;

    engine.setEmotionMotion(motion);
  }, [emotion]);

  return <div ref={containerRef} className="w-full h-full" />;
}
