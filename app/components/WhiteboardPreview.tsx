
export function WhiteboardPreview() {
  return (
    <section className="px-6 py-16 bg-linear-to-b from-white to-gray-50 ">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-2xl shadow-2xl overflow-hidden border border-gray-200 bg-white">
          {/* Mock whiteboard interface */}
          <div className="flex">
            {/* Left toolbar */}
            <div className="w-16 bg-gray-50 border-r border-gray-200  p-3 space-y-3">
              <ToolButton icon="↖" />
              <ToolButton icon="□" />
              <ToolButton icon="○" />
              <ToolButton icon="◇" />
              <ToolButton icon="→" />
              <ToolButton icon="✏" />
              <ToolButton icon="T" />
              <ToolButton icon="🖼" />
              <div className="pt-2 border-t border-gray-300 ">
                <ColorPalette />
              </div>
            </div>

            {/* Main canvas area */}
            <div className="flex-1 min-h-125 bg-white  p-8 relative">
              {/* Sample shapes */}
              <div className="absolute top-20 left-20 w-48 h-32 border-2 border-orange-400 rounded-lg bg-orange-50 p-4 -rotate-2 shadow-md">
                <div className="text-sm font-medium text-gray-700 ">
                  Brainstorm Ideas
                </div>
              </div>

              <div className="absolute top-32 right-32 w-24 h-24 border-2 border-blue-400 rounded-full bg-blue-50 none:bg-blue-900/20 flex items-center justify-center text-2xl shadow-md">
                💡
              </div>

              <div className="absolute bottom-24 left-32 w-40 h-28 border-2 border-green-400 bg-green-50 none:bg-green-900/20 p-3 rotate-3 shadow-md">
                <div className="text-xs text-gray-600 none:text-gray-400">
                  Share with team
                </div>
              </div>

              {/* Center text */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                <p className="text-gray-400 none:text-gray-600 text-lg font-medium">
                  Your Canvas Awaits
                </p>
              </div>
            </div>

            {/* Right panel */}
            <div className="w-64 bg-gray-50 none:bg-gray-800 border-l border-gray-200 none:border-gray-700 p-4">
              <div className="space-y-4">
                <PropertySection title="Stroke" />
                <PropertySection title="Background" />
                <PropertySection title="Layers" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ToolButton({ icon }: { icon: string }) {
  return (
    <button className="w-10 h-10 flex items-center justify-center rounded-md hover:bg-gray-200 none:hover:bg-gray-700 transition-colors text-gray-700 none:text-gray-300 font-medium">
      {icon}
    </button>
  );
}

function ColorPalette() {
  const colors = [
    "bg-red-500",
    "bg-orange-500",
    "bg-yellow-500",
    "bg-green-500",
    "bg-blue-500",
    "bg-purple-500",
  ];

  return (
    <div className="grid grid-cols-3 gap-1">
      {colors.map((color, i) => (
        <div
          key={i}
          className={`w-6 h-6 rounded ${color} cursor-pointer hover:scale-110 transition-transform`}
        />
      ))}
    </div>
  );
}

function PropertySection({ title }: { title: string }) {
  return (
    <div>
      <h3 className="text-xs font-semibold text-gray-600 none:text-gray-400 uppercase mb-2">
        {title}
      </h3>
      <div className="h-16 bg-white none:bg-gray-900 rounded border border-gray-200 none:border-gray-700"></div>
    </div>
  );
}
