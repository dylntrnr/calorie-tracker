"use client";

import { useEffect, useRef } from "react";
import { Html5Qrcode } from "html5-qrcode";

export default function BarcodeScanner({
  onScan,
  onError,
}: {
  onScan: (value: string) => void;
  onError?: (message: string) => void;
}) {
  const regionId = useRef(`scanner-${Math.random().toString(36).slice(2, 8)}`);

  useEffect(() => {
    let active = true;
    const scanner = new Html5Qrcode(regionId.current);

    const start = async () => {
      try {
        await scanner.start(
          { facingMode: "environment" },
          {
            fps: 10,
            qrbox: { width: 260, height: 260 },
          },
          (decodedText) => {
            if (active) {
              onScan(decodedText);
            }
          },
          () => {}
        );
      } catch (err) {
        const message = err instanceof Error ? err.message : "Unable to access camera.";
        onError?.(message);
      }
    };

    start();

    return () => {
      active = false;
      scanner
        .stop()
        .then(() => scanner.clear())
        .catch(() => undefined);
    };
  }, [onError, onScan]);

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-black/60">
      <div id={regionId.current} className="h-[360px] w-full" />
    </div>
  );
}
