"use client";

import { useState, type CSSProperties } from "react";

type FolderFloatProps = {
  items: string[];
  label: string;
  sublabel?: string;
  trigger?: "hover" | "click";
  closeOnSelect?: boolean;
  physics?: boolean;
  drift?: number;
  onSelect?: (value: string, index: number) => void;
  folderColor?: string;
  frontColor?: string;
  paperColor?: string;
  itemColor?: string;
  itemTextColor?: string;
  labelColor?: string;
  width?: number;
  height?: number;
  radius?: number;
  spread?: number;
  lift?: number;
  tilt?: number;
  flapAngle?: number;
  restAngle?: number;
  openDuration?: number;
  stagger?: number;
  bounce?: number;
};

export default function FolderFloat({
  items,
  label,
  sublabel = "",
  trigger = "hover",
  closeOnSelect = false,
  physics = false,
  drift = 0,
  onSelect,
  folderColor = "#303034",
  frontColor = "#414145",
  paperColor = "#f5f5f5",
  itemColor = "#f5f5f5",
  itemTextColor = "#18181b",
  labelColor = "#f5f5f5",
  width = 200,
  height = 148,
  radius = 14,
  spread = 180,
  lift = 26,
  tilt = 8,
  flapAngle = 34,
  restAngle = 16,
  openDuration = 520,
  stagger = 45,
  bounce = 0.3,
}: FolderFloatProps) {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const isOpen = hovered || pinned;
  const style = {
    "--folder-color": folderColor,
    "--folder-front-color": frontColor,
    "--folder-paper-color": paperColor,
    "--folder-item-color": itemColor,
    "--folder-item-text-color": itemTextColor,
    "--folder-label-color": labelColor,
    "--folder-width": `${width}px`,
    "--folder-height": `${height}px`,
    "--folder-radius": `${radius}px`,
    "--folder-cloud-width": `${width + spread * 2}px`,
    "--folder-lift": `${lift}px`,
    "--folder-tilt": `${tilt}deg`,
    "--folder-tab-angle": `${restAngle * -0.2}deg`,
    "--folder-front-inset": `${Math.round(height * 0.32)}px`,
    "--folder-flap-angle": `${flapAngle}deg`,
    "--folder-flap-open-angle": `${flapAngle * -1}deg`,
    "--folder-rest-angle": `${restAngle}deg`,
    "--folder-open-duration": `${openDuration}ms`,
    "--folder-bounce-offset": `${bounce * -12}px`,
    "--folder-drift": `${drift * -5}px`,
  } as CSSProperties;

  const selectItem = (value: string, index: number) => {
    onSelect?.(value, index);
    if (closeOnSelect) {
      setPinned(false);
      setHovered(false);
    }
  };

  return (
    <div
      className={`folder-float${isOpen ? " is-open" : ""}${physics ? " has-physics" : ""}`}
      style={style}
      onPointerEnter={(event) => {
        if (trigger === "hover" && event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setHovered(false);
      }}
    >
      <div className="folder-float-cloud" aria-hidden={!isOpen}>
        {items.map((item, index) => (
          <button
            className="folder-float-note"
            key={item}
            type="button"
            disabled={!isOpen}
            tabIndex={isOpen ? 0 : -1}
            style={{ "--folder-delay": `${index * stagger}ms` } as CSSProperties}
            onClick={() => selectItem(item, index)}
          >
            {item}
          </button>
        ))}
      </div>
      <button
        className="folder-float-trigger"
        type="button"
        aria-expanded={isOpen}
        aria-label={`${label} folder${sublabel ? `, ${sublabel}` : ""}. ${isOpen ? "Close folder" : "Open folder"}`}
        onClick={() => {
          setPinned((current) => !current);
          setHovered(false);
        }}
        onFocus={() => setHovered(true)}
        onBlur={(event) => { const next = event.relatedTarget; if (!(next instanceof Node) || !event.currentTarget.parentElement?.contains(next)) setHovered(false); }}
      >
        <span className="folder-float-tab" />
        <span className="folder-float-paper" aria-hidden="true" />
        <span className="folder-float-body">
          <span className="folder-float-label">{label}</span>
          {sublabel && <span className="folder-float-count">{sublabel}</span>}
        </span>
      </button>
    </div>
  );
}
