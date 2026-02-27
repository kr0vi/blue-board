"use client";
import { ExcalidrawImperativeAPI } from "@excalidraw/excalidraw/types";
import { Excalidraw, restore, serializeAsJSON } from "@excalidraw/excalidraw";
import axios from "axios";
import { use, useEffect, useState } from "react";
//@ts-ignore
import "@excalidraw/excalidraw/index.css";
//@ts-ignore
import "@/app/excalidrawOverrides.css";
import { useRouter } from "next/navigation";
import Link from "next/link";

function page({ params }: { params: Promise<{ id: string }> }) {
  const [excalidrawAPI, setExcalidrawAPI] =
    useState<null | ExcalidrawImperativeAPI>(null);
  const [currenSceneJson, setCurrentSceneJson] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [savingModal, setSavingModal] = useState(false);
  const [confirmDeleteModal, setConfirmDeleteModal] = useState(false);
  const [boardName, setBoardName] = useState("");
  const router = useRouter();
  const id = use(params).id;
  useEffect(() => {
    console.log("fetching board data");
    const fetchScene = async () => {
      const { data } = await axios.get("/api/boards/" + id);
      if (data.status !== 200) {
        console.error("board not found");
        return;
      }
      // console.log("fetched scene json", data.sceneJson);
      setCurrentSceneJson(data.sceneJson);
      setBoardName(data.title);
      console.log("fetching board data success");
    };

    fetchScene();
    // console.log("sceneJson updated with", currenSceneJson);
  }, []);
  useEffect(() => {
    console.log("updating board with new data");
    if (currenSceneJson) {
      // console.log("sceneJson updated with", currenSceneJson);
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
        console.log("updating board success");
      }
    }
  }, [currenSceneJson, excalidrawAPI]);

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

  const handleSaveScene = async () => {
    if (!excalidrawAPI) return;
    if (boardName.trim().length === 0) {
      alert("Please enter a valid board name");
      return;
    }
    const title = boardName;
    const elements = excalidrawAPI.getSceneElements();
    const appState = excalidrawAPI.getAppState();
    const files = excalidrawAPI.getFiles();

    const json = serializeAsJSON(
      elements,
      appState,
      files,
      "database", // or "database"
    );
    // console.log("saving scene json", json);
    await axios.put("/api/boards/" + id, {
      title,
      newSceneJson: json,
    });
    router.push("/dashboard");
  };

  const handleDeleteScene = async () => {
    await axios.delete("/api/boards/" + id);
    router.push("/dashboard");
  }


  if (false) {
    return (
      <div className="flex h-screen bg-black items-center justify-center flex-col gap-4">
        <div className="w-16 h-16 border-4 border-gray-300 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-300 mt-4">Loading board...</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-black items-center justify-center flex-col gap-4 relative">
      <div className="w-screen h-screen custom-styles relative">
        <Excalidraw
          UIOptions={UIOptions}
          excalidrawAPI={(api) => {
            setExcalidrawAPI(api);
          }}
          renderTopRightUI={() => (
            <div className="flex gap-2 items-center">
              <button
                onClick={() => setConfirmDeleteModal(true)}
                className=" bg-[#232329] text-white rounded-lg px-4 py-2 text-sm hover:bg-[#36363f] transition-colors duration-100"
              >
                Delete Board
              </button>

              <button
                onClick={() => setSavingModal(true)}
                className=" bg-[#232329] text-white rounded-lg px-4 py-2 text-sm hover:bg-[#36363f] transition-colors duration-100"
              >
                Save Board
              </button>
            </div>
          )}

          // theme="dark"
        />
        <div className="absolute top-4 left-4 z-100">
          <Link href="/dashboard">
            <button className=" bg-[#232329] cursor-pointer text-white rounded-lg px-4 py-2 text-sm hover:bg-[#36363f] transition-colors duration-100">
              Dashboard
            </button>
          </Link>
        </div>
        {savingModal && (
          <>
            {/* Modal Backdrop */}
            <div
              className="fixed inset-0 bg-black opacity-50 z-40"
              onClick={() => setSavingModal(false)}
            />
            {/* Save Modal */}
            <div className="bg-[#232329] rounded-lg w-[400px] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 p-6 shadow-2xl border border-[#36363f]">
              <h2 className="text-white text-lg font-medium mb-4">
                Save Board
              </h2>

              <div className="mb-6">
                <label className="text-[#ced4da] text-sm block mb-2">
                  Title
                </label>
                <input
                  type="text"
                  placeholder="Enter board name"
                  className="w-full bg-[#1e1e24] text-white px-3 py-2 rounded border border-[#36363f] focus:outline-none focus:border-[#6965db] transition-colors"
                  // autoFocus
                  value={boardName}
                  onChange={(e) => setBoardName(e.target.value)}
                />
              </div>

              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => setSavingModal(false)}
                  className="bg-[#36363f] text-white rounded px-4 py-2 text-sm hover:bg-[#45454f] transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveScene}
                  className="bg-[#6965db] text-white rounded px-4 py-2 text-sm hover:bg-[#7c78eb] transition-colors font-medium"
                >
                  Save
                </button>
              </div>
            </div>
          </>
        )}
        {savingModal && (
          <>
            {/* Modal Backdrop */}
            <div
              className="fixed inset-0 bg-black opacity-50 z-40"
              onClick={() => setSavingModal(false)}
            />
            {/* Save Modal */}
            <div className="bg-[#232329] rounded-lg w-[400px] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 p-6 shadow-2xl border border-[#36363f]">
              <h2 className="text-white text-lg font-medium mb-4">
                Save Board
              </h2>

              <div className="mb-6">
                <label className="text-[#ced4da] text-sm block mb-2">
                  Title
                </label>
                <input
                  type="text"
                  placeholder="Enter board name"
                  className="w-full bg-[#1e1e24] text-white px-3 py-2 rounded border border-[#36363f] focus:outline-none focus:border-[#6965db] transition-colors"
                  // autoFocus
                  value={boardName}
                  onChange={(e) => setBoardName(e.target.value)}
                />
              </div>

              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => setSavingModal(false)}
                  className="bg-[#36363f] text-white rounded px-4 py-2 text-sm hover:bg-[#45454f] transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveScene}
                  className="bg-[#6965db] text-white rounded px-4 py-2 text-sm hover:bg-[#7c78eb] transition-colors font-medium"
                >
                  Save
                </button>
              </div>
            </div>
          </>
        )}
        {confirmDeleteModal && (
          <>
            {/* Modal Backdrop */}
            <div
              className="fixed inset-0 bg-black opacity-50 z-40"
              onClick={() => setConfirmDeleteModal(false)}
            />
            {/* Delete Confirmation Modal */}
            <div className="bg-[#232329] rounded-lg w-[400px] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 p-6 shadow-2xl border border-[#36363f]">
              <h2 className="text-white text-lg font-medium mb-4">
                Confirm Delete Board
              </h2>
              <p className="text-[#ced4da] mb-6">
                Are you sure you want to delete this board? This action cannot
                be undone.
              </p>
              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => setConfirmDeleteModal(false)}
                  className="bg-[#36363f] text-white rounded px-4 py-2 text-sm hover:bg-[#45454f] transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteScene}
                  className="bg-[#452020] text-white rounded px-4 py-2 text-sm hover:bg-[#572525] cursor-pointer transition-colors font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default page;
