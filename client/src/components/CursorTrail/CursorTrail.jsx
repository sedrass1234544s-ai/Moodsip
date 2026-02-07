import { useEffect, useRef } from "react";

export default function CursorTrail({ icon = "☕" }) {
  const ref = useRef(null);

  useEffect(() => {
    const move = (e) => {
      if (!ref.current) return;
      ref.current.style.transform =
        `translate(${e.clientX + 6}px, ${e.clientY + 6}px)`;
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  const isUrl = typeof icon === 'string' && (icon.startsWith('http') || icon.includes('/'));

  return (
    <div ref={ref} className="cursor-trail" style={{ pointerEvents: 'none', position: 'fixed', top: 0, left: 0, zIndex: 9999 }}>
      {isUrl ? (
        <img src={icon} alt="" style={{ width: '24px', height: '24px', objectFit: 'contain' }} />
      ) : (
        icon
      )}
    </div>
  );
}
