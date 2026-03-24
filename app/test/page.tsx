// "use client";

// //@ts-ignore
// import "@excalidraw/excalidraw/index.css";
// //@ts-ignore
// import "@/app/excalidrawOverrides.css";
// import dynamic from "next/dynamic";
// import axios from "axios";
// import { useEffect, useState } from "react";
// import Link from "next/link";

// const Excalidraw = dynamic(
//   async () => (await import("@excalidraw/excalidraw")).Excalidraw,
//   { ssr: false },
// );

// function page() {
//   const [initialData, setInitialData] = useState(null);
//   const [title, setTitle] = useState(null);

//   useEffect(() => {
//     const fetchData = async () => {
//       const { data } = await axios.get(
//         "http://localhost:3000/api/share/71cbe8ac-9c93-437b-8ac9-2cbce86b0e6e",
//       );
//       const init = JSON.parse(data.data.sceneJson);
//       setInitialData(init);
//       setTitle(data.data.title);
//     };
//     fetchData();
//   });
//   if (!initialData) {
//     return <div>Loading...</div>;
//   }
//   return (
//     <div className="relative flex h-screen flex-col items-center justify-center bg-black">
//       <div className="w-screen h-screen custom-styles relative">
//         <Excalidraw
//           initialData={initialData}
//           theme="dark"
//           //   renderTopRightUI={() => {
//           //     return (
//           //       <div className=" bg-[#232329] cursor-pointer  text-white rounded-lg px-4 py-2.5 text-sm">
//           //         <h1 className="text-lg tracking-tight">
//           //          {title}
//           //         </h1>
//           //         <p className="text-2xs italic">View only mode</p>
//           //       </div>
//           //     );
//           //   }}
//         />
//       </div>
//       <div className="absolute flex items-center justify-center gap-3 top-5 left-5 select-none z-100 ">
//         <Link href="/dashboard">
//           <button className=" bg-[#ffffff00] backdrop-blur-sm border border-[#49494da6] cursor-pointer  text-gray-100 rounded-lg px-4 py-2.5 text-sm hover:bg-[#36363f] transition-colors duration-100">
//             Dashboard
//           </button>
//         </Link>
//       </div>
//     </div>
//   );
// }

import React from 'react'

function page() {
  return (
    <div>testing page</div>
  )
}

export default page;
