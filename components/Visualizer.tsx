'use client';
import { useRef, useEffect } from 'react';

interface VisualizerProps {
  analyzer: AnalyserNode | null;
  isPlaying: boolean;
}

export const Visualizer = ({ analyzer, isPlaying }: VisualizerProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (!analyzer || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const bufferLength = analyzer.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      if (!ctx) {
        animationIdRef.current = requestAnimationFrame(draw);
        return;
      }

      // Полная очистка - белый фон
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

      if (isPlaying) {
        analyzer.getByteFrequencyData(dataArray);
      }

      const centerY = canvas.offsetHeight / 2;
      const barCount = 64;
      const barWidth = canvas.offsetWidth / barCount;
      const maxBarHeight = canvas.offsetHeight * 0.4;

      // Рисуем симметричные бары (вверх и вниз от центра)
      for (let i = 0; i < barCount; i++) {
        const dataIndex = Math.floor((i / barCount) * bufferLength);
        const value = isPlaying ? dataArray[dataIndex] / 255 : 0;
        const barHeight = value * maxBarHeight;

        const x = i * barWidth;
        const topY = centerY - barHeight;
        const bottomY = centerY + barHeight;

        // Черные бары
        ctx.fillStyle = '#000000';
        ctx.fillRect(x, topY, barWidth - 1, barHeight);
        ctx.fillRect(x, centerY, barWidth - 1, barHeight);
      }

      // Центральная линия
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, centerY);
      ctx.lineTo(canvas.offsetWidth, centerY);
      ctx.stroke();

      animationIdRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
    };
  }, [analyzer, isPlaying]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-48"
      style={{ background: '#ffffff' }}
    />
  );
};
