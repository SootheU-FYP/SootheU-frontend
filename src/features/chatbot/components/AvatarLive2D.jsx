import { useEffect, useRef } from "react";
import { Live2DEngine } from "../../../live2d/engine/Live2DEngine";
import { emotionToMotion } from "../utils/emotionMapper";

export default function AvatarLive2D({ emotion = "Neutral" }) {
  const containerRef = useRef(null);
  const engineRef = useRef(null);

  useEffect(() => {
    const engine = new Live2DEngine();
    engineRef.current = engine;

    engine.init(containerRef.current);

    return () => engine.destroy();
  }, []);

  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;

    const motion =
      emotionToMotion[emotion] ?? emotionToMotion.Neutral;

    engine.setEmotionMotion(motion);
  }, [emotion]);

  return <div ref={containerRef} className="w-full h-full" />;
}