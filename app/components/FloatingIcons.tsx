export function FloatingIcons() {
  const icons = [
    { emoji: "✏️", top: "10%", left: "10%", delay: "0s" },
    { emoji: "🎨", top: "15%", right: "15%", delay: "0.5s" },
    { emoji: "💡", top: "70%", left: "8%", delay: "1s" },
    { emoji: "📝", top: "25%", left: "20%", delay: "1.5s" },
    { emoji: "🖊️", top: "60%", right: "12%", delay: "2s" },
    { emoji: "✨", top: "40%", right: "8%", delay: "2.5s" },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none">
      {icons.map((icon, index) => (
        <div
          key={index}
          className="absolute text-2xl md:text-3xl opacity-40 animate-float"
          style={{
            top: icon.top,
            left: icon.left,
            right: icon.right,
            animationDelay: icon.delay,
            animationDuration: "6s",
          }}
        >
          {icon.emoji}
        </div>
      ))}
    </div>
  );
}
