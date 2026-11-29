import React, { useEffect, useRef } from 'react';

interface SeismogramChartProps {
  hypocenterDepth: number; // 10..300 km
  magnitudeMw: number; // 4.0..8.5
  quakeTriggerCount: number;
}

export const SeismogramChart: React.FC<SeismogramChartProps> = ({
  hypocenterDepth,
  magnitudeMw,
  quakeTriggerCount,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pulseRef = useRef(0);
  const lastTriggerRef = useRef(quakeTriggerCount);

  if (quakeTriggerCount !== lastTriggerRef.current) {
    lastTriggerRef.current = quakeTriggerCount;
    pulseRef.current = 1.0;
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const historyLen = 220;
    const samples = new Float32Array(historyLen);
    let t = 0;
    let rafId = 0;

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 320;
      const h = canvas.clientHeight || 84;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // Background & calibration grid
      ctx.fillStyle = '#070e18';
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.1)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 28) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.stroke();

      // Advance waveform sample
      t += 0.14;
      pulseRef.current = Math.max(0, pulseRef.current - 0.0085);

      const depthNorm = (hypocenterDepth - 10) / 290;
      const magNorm = (magnitudeMw - 4.0) / 4.5;
      const maxAmp = (0.22 + magNorm * 0.78) * (1.1 - depthNorm * 0.55);

      // Ambient microseism + triggered P/S/Surface wave packet
      const p = pulseRef.current;
      let val = Math.sin(t * 2.1) * 0.03 + (Math.random() - 0.5) * 0.03;

      if (p > 0.01) {
        // S-P arrival separation grows with hypocenter depth
        const sDelayThreshold = 0.85 - depthNorm * 0.28;
        if (p > sDelayThreshold) {
          // High-frequency P-wave
          val += Math.sin(t * 14) * maxAmp * 0.42 * p;
        } else {
          // Larger S-wave & Surface-wave oscillation
          val +=
            (Math.sin(t * 6.5) * 0.65 + Math.sin(t * 10.5) * 0.35) *
            maxAmp *
            Math.min(1, p * 1.45);
        }
      }

      samples.copyWithin(0, 1);
      samples[historyLen - 1] = Math.max(-0.95, Math.min(0.95, val));

      // Plot trace
      ctx.strokeStyle = p > 0.05 ? '#fb7185' : '#38bdf8';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let i = 0; i < historyLen; i++) {
        const px = (i / (historyLen - 1)) * w;
        const py = h / 2 - samples[i] * (h * 0.44);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [hypocenterDepth, magnitudeMw]);

  const spInterval = (1.2 + ((hypocenterDepth - 10) / 290) * 28.5).toFixed(1);
  const surfacePga = (
    Math.pow(10, (magnitudeMw - 4.5) * 0.42) *
    (1.2 - ((hypocenterDepth - 10) / 290) * 0.72) *
    0.14
  ).toFixed(2);

  return (
    <div className="rounded-lg border border-slate-700/80 bg-[#070e18] p-2.5">
      <div className="mb-1.5 flex items-center justify-between text-[11px] text-slate-300">
        <span className="font-medium text-sky-300">Seismogram Real-Time (Gelombang P &amp; S)</span>
        <span className="font-mono tabular-nums text-slate-400">
          Selisih S–P: {spInterval} dtk · PGA: {surfacePga} g
        </span>
      </div>
      <canvas ref={canvasRef} className="h-[76px] w-full rounded border border-slate-800" />
    </div>
  );
};
