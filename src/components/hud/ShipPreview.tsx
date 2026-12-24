import React, { useEffect, useRef } from 'react';
import type { Ship } from '../../types/game';
import { drawShipObjectPreview } from '../../game/unitPreviewRenderer';

/** A particular ship of the era's fleets, drawn with its own map artwork. */
export const ShipPreview: React.FC<{ ship: Ship; cacheKey: string; width: number; height: number }> = React.memo(({ ship, cacheKey, width, height }) => {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(width * dpr);
    cv.height = Math.round(height * dpr);
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    drawShipObjectPreview(ctx, width, height, ship, cacheKey);
  }, [ship, cacheKey, width, height]);
  return <canvas ref={ref} style={{ width, height }} className="block shrink-0 rounded border border-[#1E3A5F]/90" aria-hidden="true" />;
});
ShipPreview.displayName = 'ShipPreview';
