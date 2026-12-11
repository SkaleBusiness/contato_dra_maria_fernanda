import React from 'react';

export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden rose-atmosphere-bg"
    >
      {/* Top-left diffused rose-blush halo */}
      <div
        className="animate-ambient-a absolute -top-24 -left-24 h-[380px] w-[380px] rounded-full blur-[90px]"
        style={{
          background:
            'radial-gradient(circle, rgba(217, 181, 186, 0.55) 0%, rgba(235, 212, 215, 0.25) 50%, transparent 75%)',
        }}
      />

      {/* Mid-right warm pearlescent rose glow */}
      <div
        className="animate-ambient-b absolute top-[28%] -right-24 h-[360px] w-[360px] rounded-full blur-[95px]"
        style={{
          background:
            'radial-gradient(circle, rgba(241, 231, 226, 0.92) 0%, rgba(217, 181, 186, 0.35) 55%, transparent 78%)',
        }}
      />

      {/* Lower-center luminous pearl illumination */}
      <div
        className="animate-pearl-pulse absolute bottom-[-10%] left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full blur-[100px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 255, 255, 0.85) 0%, rgba(245, 232, 234, 0.55) 48%, transparent 78%)',
        }}
      />

      {/* Subtle delicate rosewood depth accent behind primary CTA zone */}
      <div
        className="animate-ambient-a absolute top-[54%] left-[10%] h-[240px] w-[280px] rounded-full blur-[85px]"
        style={{
          background:
            'radial-gradient(circle, rgba(181, 129, 137, 0.22) 0%, rgba(235, 212, 215, 0.14) 55%, transparent 80%)',
        }}
      />
    </div>
  );
}
