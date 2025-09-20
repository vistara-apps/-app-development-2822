import React, { useRef, useEffect } from 'react';

export default function AudioVisualizer({ data, isPlaying }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.fillStyle = 'hsl(230 20% 15%)';
    ctx.fillRect(0, 0, width, height);

    if (!isPlaying || !data || data.length === 0) {
      // Draw placeholder waveform when not playing
      ctx.strokeStyle = 'hsl(230 20% 30%)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      for (let i = 0; i < width; i++) {
        const y = height / 2 + Math.sin(i * 0.02) * 20;
        ctx.lineTo(i, y);
      }
      ctx.stroke();
      return;
    }

    // Draw frequency bars
    const barWidth = width / data.length;
    const maxBarHeight = height * 0.8;

    for (let i = 0; i < data.length; i++) {
      const barHeight = (data[i] / 255) * maxBarHeight;
      const x = i * barWidth;
      const y = height - barHeight;

      // Create gradient for bars
      const gradient = ctx.createLinearGradient(0, height, 0, y);
      gradient.addColorStop(0, 'hsl(200 90% 55%)');
      gradient.addColorStop(0.5, 'hsl(220 80% 50%)');
      gradient.addColorStop(1, 'hsl(240 70% 45%)');

      ctx.fillStyle = gradient;
      ctx.fillRect(x, y, barWidth - 1, barHeight);
    }

    // Draw waveform overlay
    ctx.strokeStyle = 'hsl(200 90% 70%)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    
    for (let i = 0; i < data.length; i++) {
      const x = (i / data.length) * width;
      const y = height - (data[i] / 255) * maxBarHeight;
      
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.stroke();

  }, [data, isPlaying]);

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        width={800}
        height={200}
        className="w-full h-48 bg-background rounded-lg"
        style={{ maxWidth: '100%', height: '200px' }}
      />
      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-text-secondary text-sm">Start playing to see audio visualization</p>
        </div>
      )}
    </div>
  );
}