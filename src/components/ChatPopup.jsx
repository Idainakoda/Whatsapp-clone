import { useState, useEffect, useRef } from "react";
import Chat from "./Chat";

function ChatPopup({ user, position, onMove, onClose }) {
    const dragging = useRef(false);
    const offset = useRef({ x: 0, y: 0 });

    const handleMouseDown = (e) => {
        dragging.current = true;
        offset.current = {
            x: e.clientX - position.x,
            y: e.clientY - position.y,
        };
    };

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!dragging.current) return;
            onMove({
                x: e.clientX - offset.current.x,
                y: e.clientY - offset.current.y,
            });
        };

        const handleMouseUp = () => {
            dragging.current = false;
        };

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseup", handleMouseUp);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseup", handleMouseUp);
        };
    }, [onMove]);

    return (
        <div
            style={{ top: position.y, left: position.x }}
            className="fixed w-80 h-96 rounded-lg shadow-2xl overflow-hidden z-40 flex flex-col bg-white"
        >
            <div
                onMouseDown={handleMouseDown}
                className="bg-orange-500 text-white px-3 py-2 flex items-center justify-between cursor-move"
            >
                <span className="text-sm font-medium truncate">{user.name}</span>
                <button onClick={onClose} className="text-white px-2">✕</button>
            </div>

            <div className="flex-1 overflow-hidden">
                <Chat user={user} onBack={onClose} compact />
            </div>
        </div>
    );
}

export default ChatPopup;