import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useEasterEggStore } from "../../stores/useEasterEggStore";
import { useThemeStore } from "../../stores/useThemeStore";

export function MatrixRain() {
  const isMatrixActive = useEasterEggStore((state) => state.isMatrixActive);
  const theme = useThemeStore((state) => state.theme);
  const shouldReduceMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!isMatrixActive) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const alphabet = "ｦｱｳｴｵｶｷｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ1234567890";
    const fontSize = 14;

    let columns = Math.floor(width / fontSize);
    let drops: number[] = Array(columns).fill(1);
    const isLight = theme === "light";

    const draw = () => {
      ctx.fillStyle = isLight
        ? "rgba(244, 242, 235, 0.14)"
        : "rgba(20, 22, 20, 0.08)";
      ctx.fillRect(0, 0, width, height);

      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = alphabet.charAt(
          Math.floor(Math.random() * alphabet.length),
        );

        const isFirstChar = Math.random() > 0.98;
        ctx.fillStyle = isLight
          ? isFirstChar
            ? "#1e221b"
            : "#425b20"
          : isFirstChar
            ? "#efeee8"
            : "#a9cf6a";

        ctx.shadowBlur = isFirstChar ? 6 : 0;
        ctx.shadowColor = isLight ? "#425b20" : "#a9cf6a";

        const x = i * fontSize;
        const y = drops[i] * fontSize;

        ctx.fillText(text, x, y);

        if (y > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    if (shouldReduceMotion) {
      draw();
      return;
    }

    let animationFrameId: number;
    const tick = () => {
      draw();
      animationFrameId = requestAnimationFrame(tick);
    };
    tick();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      columns = Math.floor(width / fontSize);
      drops = Array(columns).fill(1);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [isMatrixActive, theme, shouldReduceMotion]);

  useEffect(() => {
    if (!isMatrixActive) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        useEasterEggStore.getState().setMatrixActive(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMatrixActive]);

  if (!isMatrixActive) return null;

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 z-0 pointer-events-none transition-opacity duration-500 ${
        theme === "light" ? "bg-[#f4f2eb]/95" : "bg-[#141614]/95"
      }`}
    />
  );
}
