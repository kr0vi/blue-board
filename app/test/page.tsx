// "use client";
// import {  useState } from "react";
// //@ts-ignore
// import "@excalidraw/excalidraw/index.css";
// //@ts-ignore
// import "@/app/excalidrawOverrides.css";
// import DashboardButton from "@/app/components/DashboardButton";
// import dynamic from "next/dynamic";

// const Excalidraw = dynamic(
//   async () => (await import("@excalidraw/excalidraw")).Excalidraw,
//   { ssr: false },
// );



// function page() {
//   const [savingModal, setSavingModal] = useState(false);
//   const [confirmDeleteModal, setConfirmDeleteModal] = useState(false);
//   const [boardName, setBoardName] = useState("");

//   return (
//     <div className="flex h-screen bg-black items-center justify-center flex-col gap-4 relative">
//       <div className="w-screen h-screen custom-styles relative">
//         <Excalidraw
//           theme="dark"
//           renderTopRightUI={() => (
//             <div className="flex gap-2 items-center">
//               <button
//                 onClick={() => setSavingModal(true)}
//                 className=" bg-[#232329]  text-white rounded-lg px-4 cursor-pointer py-2.5 text-sm hover:bg-[#36363f] transition-colors duration-100"
//               >
//                 Save Board
//               </button>
//             </div>
//           )}

//           // theme="dark"
//         />
//         <DashboardButton />
       
      
//       </div>
//     </div>
//   );
// }

// export default page;
