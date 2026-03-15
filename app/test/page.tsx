"use client";
import { Excalidraw, exportToCanvas } from "@excalidraw/excalidraw";
//@ts-ignore
import "@excalidraw/excalidraw/index.css";
import { newBoard } from "../lib/newBoard";
import React, { useState } from "react";
import { ExcalidrawImperativeAPI } from "@excalidraw/excalidraw/types";

function page() {
  const [canvasUrl, setCanvasUrl] = useState(null);
  const [excalidrawAPI, setExcalidrawAPI] =
    useState<null | ExcalidrawImperativeAPI>(null);

  const UIOptions = {
    canvasActions: {
      changeViewBackgroundColor: false,
      // clearCanvas: false,
      // export: false,
      saveToActionFile: false,
      loadScene: false,
      toggleTheme: false,
      saveAsImage: false,
    },
  };
  return (
    <>
      <button
        className="custom-button"
        onClick={async () => {
          if (!excalidrawAPI) {
            return;
          }
          const elements = excalidrawAPI.getSceneElements();
          if (!elements || !elements.length) {
            return;
          }
          const canvas = await exportToCanvas({
            elements,
            appState: {
              ...excalidrawAPI.getAppState(),
            },
            getDimensions: () => {
              return { width: 350, height: 350,scale:0.6 };
            },
          });
          setCanvasUrl(canvas.toDataURL());
        }}
      >
        Export to Canvas
    </button>
      <div>
        <img src={canvasUrl} alt="" />
      </div>
      <div style={{ height: "400px" }}>
        <Excalidraw excalidrawAPI={(api) => setExcalidrawAPI(api)} />
      </div>
    </>
  );
}

export default page;
