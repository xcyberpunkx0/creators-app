"use client";
import Cropper, { type Area } from "react-easy-crop";
import { useEffect, useState, useRef } from "react";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import styles from "./profile.module.css";

export function Crop({
  source,
  onCancel,
  onSave,
}: {
  source: string;
  onCancel: () => void;
  onSave: (photo: string) => void;
}) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [area, setArea] = useState<Area>();
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(280);
  const image = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setSize(Math.round((entry.contentRect.width * 280) / 376)),
    );
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);
  function save() {
    if (!area || !image.current) return;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 256;
    canvas
      .getContext("2d")!
      .drawImage(
        image.current,
        area.x,
        area.y,
        area.width,
        area.height,
        0,
        0,
        256,
        256,
      );
    onSave(canvas.toDataURL("image/jpeg", 0.9));
  }
  return (
    <div className={styles.crop}>
      <h1>Crop your photo</h1>
      <p>For best results, use a PNG or JPG image at least 300 × 300px.</p>
      <div className={styles.box} ref={box}>
        <Cropper
          image={source}
          crop={crop}
          zoom={zoom}
          aspect={1}
          minZoom={0.745}
          maxZoom={1.745}
          cropSize={{ width: size, height: size }}
          objectFit="cover"
          cropShape="round"
          showGrid={false}
          onCropChange={setCrop}
          onZoomChange={setZoom}
          onCropComplete={(_, pixels) => setArea(pixels)}
          setImageRef={(ref) => {
            image.current = ref.current;
          }}
          style={{
            cropAreaStyle: {
              border: "2px solid var(--color-surface)",
              boxShadow: "none",
            },
          }}
        />
      </div>
      <label>
        <Icon name="crop-image-small" width={14} />
        <input
          aria-label="Zoom"
          type="range"
          min={0.745}
          max={1.745}
          step={0.001}
          value={zoom}
          onChange={(event) => setZoom(event.target.valueAsNumber)}
        />
        <Icon name="crop-image-large" width={18} />
      </label>
      <footer>
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
        <Button type="button" disabled={!area} onClick={save}>
          Save Photo
        </Button>
      </footer>
    </div>
  );
}
