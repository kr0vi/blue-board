"use client";
// import { Excalidraw } from "@excalidraw/excalidraw";
//@ts-ignore
import "@excalidraw/excalidraw/index.css";
import { newBoard } from "../lib/newBoard";
import React from "react";
import { ExcalidrawImperativeAPI } from "@excalidraw/excalidraw/types";



function page() {

  const [api,setApi] = React.useState<ExcalidrawImperativeAPI |null>(null);
  const sceneJson = {...newBoard};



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
    <div className="flex h-screen bg-black items-center justify-center flex-col gap-4 relative">
      <div className="w-[100%] h-[900%] custom-styles">
        {/* <Excalidraw
          UIOptions={UIOptions}
          excalidrawAPI={(ap)=>setApi(ap)}
          
          // @ts-ignore
          initialData={sceneJson}
          // theme="dark"
        /> */}
        route for testing purposes of new features
      </div>
    </div>
  );
}

export default page;
