import { useEffect, useRef } from "react";
import { Live2DManager } from "../../../live2d/Live2DManager";
import { emotionToMotion } from "../utils/emotionMapper";

export default function Live2DAvatar({ emotion = "Neutral" }) {
  const containerRef = useRef(null);
  const managerRef = useRef(null);

  // INIT ONCE
  useEffect(() => {
    if (!containerRef.current) return;

    const manager = new Live2DManager({
      canvasParent: containerRef.current,
      modelPath:
        "/live2d/Soothe_Avatar/Soothe_Avatar.model3.json",
    });

    managerRef.current = manager;
    manager.init();

    return () => {
      manager.destroy();
      managerRef.current = null;
    };
  }, []);

  // EMOTION DRIVER
  useEffect(() => {
    const manager = managerRef.current;
    if (!manager) return;

    const motion =
      emotionToMotion[emotion] ?? emotionToMotion.Neutral;

    manager.setEmotion(motion);
  }, [emotion]);

  return <div ref={containerRef} className="w-full h-full" />;
}