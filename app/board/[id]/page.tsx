"use client";
import { ExcalidrawImperativeAPI } from "@excalidraw/excalidraw/types";
import { Excalidraw, restore } from "@excalidraw/excalidraw";
import axios from "axios";
import { use, useEffect, useState } from "react";
//@ts-ignore
import "@excalidraw/excalidraw/index.css";




function page({ params }: { params: Promise<{ id: string }> }) {
  const [excalidrawAPI, setExcalidrawAPI] =
    useState<null | ExcalidrawImperativeAPI>(null);
  const [currenSceneJson, setCurrentSceneJson] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const id = use(params).id;
  const restoreScene = () => {
    if (!excalidrawAPI) return;
    const restored = restore(
      JSON.parse(currenSceneJson),
      null, // current appState (usually null)
      null, // current elements (usually null)
    );

    excalidrawAPI.updateScene({
      elements: restored.elements,
      appState: { ...restored.appState, theme: "dark" },
    });
    setLoading(false);
  };
  useEffect(() => {
    const fetchScene = async () => {
      const { data } = await axios.get("/api/boards/" + id);
      if (data.status !== 200) {
        console.error("board not found");
        return;
      }
      console.log("fetched scene json", data.sceneJson);
      setCurrentSceneJson(data.sceneJson);
    };

    fetchScene();
    console.log("sceneJson updated with", currenSceneJson);
  }, []);
  useEffect(() => {
    if (currenSceneJson) {
      console.log("sceneJson updated with", currenSceneJson);
      if (excalidrawAPI) {
        const restored = restore(
          JSON.parse(currenSceneJson),
          null, // current appState (usually null)
          null, // current elements (usually null)
        );
        excalidrawAPI.updateScene({
          elements: restored.elements,
          appState: { ...restored.appState, theme: "dark" },
        });
        setLoading(false);
      }
    }
  }, [currenSceneJson, excalidrawAPI]);

  return (
    <div className="flex h-screen bg-black items-center justify-center flex-col gap-4">
      <div className="w-[90vw] h-[90vh] custom-styles">
        {/* <h1 className="text-red-500">hello how are you</h1> */}

        <Excalidraw
          excalidrawAPI={(api) => {
            setExcalidrawAPI(api);
          }}
          // theme="dark"
        />
      </div>
      <button className=" bg-blue-500 text-white px-4 py-2 rounded">
        Save Scene
      </button>
      <button
        // onClick={restoreScene}
        className=" bg-red-500 text-white px-4 py-2 rounded"
      >
        restore Scene
      </button>
    </div>
  );
}

export default page;
