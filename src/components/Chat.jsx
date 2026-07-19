import { useAuth } from "../context/AuthContext"
import { useState, useEffect, useRef, useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import {
  collection,
  addDoc,
  serverTimestamp,
  onSnapshot,
  query,
  orderBy,
  doc,
  setDoc,
  updateDoc,
  arrayUnion
} from "firebase/firestore";

import { db } from "../../firebase.config";
function Chat({ user, onBack, compact }) {

  const { currentUser } = useAuth();
  const { darkMode } = useContext(ThemeContext);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [activeMessageId, setActiveMessageId] = useState(null);
  const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });
  const bottomRef = useRef(null);
  const chatId =
    currentUser.uid > user.uid
      ? currentUser.uid + user.uid
      : user.uid + currentUser.uid;
  if (!user) {
    return (
      <div>
        Loading...
      </div>
    );
  }

  const handleSend = async () => {

    if (!message.trim()) return;

    try {

      await addDoc(
        collection(
          db,
          "chats",
          chatId,
          "message"
        ),
        {
          text: message,
          senderId: currentUser.uid,
          createdAt: serverTimestamp(),
        }
      );

      await setDoc(
        doc(db, "chats", chatId),
        {
          lastMessage: message,
          lastMessageTime: serverTimestamp(),
        },
        { merge: true }
      );

      setMessage("");

    } catch (error) {
      console.log(error);
    }

  };

  const handleRightClick = (e, messageId) => {
    e.preventDefault();
    setActiveMessageId(messageId);

    const menuWidth = 180;
    const menuHeight = 120;

    let x = e.clientX;
    let y = e.clientY;

    if (x + menuWidth > window.innerWidth) {
      x = window.innerWidth - menuWidth - 10;
    }

    if (y + menuHeight > window.innerHeight) {
      y = window.innerHeight - menuHeight - 10;
    }

    setMenuPosition({ x, y });
  };

  const handleDeleteForMe = async (messageId) => {
    try {
      await updateDoc(
        doc(db, "chats", chatId, "message", messageId),
        { deletedFor: arrayUnion(currentUser.uid) }
      );
    } catch (error) {
      console.log(error);
    }
    setActiveMessageId(null);
  };

  const handleDeleteForEveryone = async (messageId) => {
    try {
      await updateDoc(
        doc(db, "chats", chatId, "message", messageId),
        { deleted: true, text: "This message was deleted" }
      );
    } catch (error) {
      console.log(error);
    }
    setActiveMessageId(null);
  };

  useEffect(() => {
    const closeMenu = () => setActiveMessageId(null);
    window.addEventListener("click", closeMenu);
    return () => window.removeEventListener("click", closeMenu);
  }, []);
  useEffect(() => {

    const q = query(
      collection(
        db,
        "chats",
        chatId,
        "message"
      ),
      orderBy("createdAt")
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {

        const msgs = snapshot.docs.map(
          (doc) => ({
            id: doc.id,
            ...doc.data(),
          })
        );

        setMessages(msgs);
      }
    );

    return () => unsubscribe();

  }, [chatId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);


  return (
    <div className={`flex flex-col ${compact ? "h-full" : "h-full"}`}>

      {/* Header */}

      <div className={`sticky top-0 z-10 ${compact ? "p-2" : "p-4"} flex items-center gap-3 ${darkMode ? "bg-[#202c33] text-white" : "bg-orange-500 text-white"}`}>

        <button onClick={onBack} className="md:hidden text-xl">←</button>

        <img
          src={user.photoURL}
          alt=""
          className="w-10 h-10 rounded-full"
        />

        <h2>
          {user.name}
        </h2>

      </div>

      {/* message */}

      <div className="flex-1 p-4 overflow-y-auto">

        {messages.length === 0 ? (

          <div className="h-full flex items-center justify-center text-gray-500">
            No messages yet. Start the conversation 👋
          </div>

        ) : (

          messages.filter((msg) => !msg.deletedFor?.includes(currentUser.uid))
            .map((msg) => (

              <div
                key={msg.id}
                className={`flex mb-3 ${msg.senderId === currentUser.uid
                  ? "justify-end"
                  : "justify-start"
                  }`}
              >
                <div
                  onContextMenu={(e) => handleRightClick(e, msg.id)}
                  className={`max-w-[60%] px-4 py-2 rounded-xl ${msg.senderId === currentUser.uid
                    ? (darkMode
                      ? "bg-orange-600 text-white"
                      : "bg-orange-400 text-white")
                    : (darkMode
                      ? "bg-[#2a3942] text-white"
                      : "bg-white text-black border")
                    }`}
                >
                  <p>{msg.text}</p>

                  <p className="text-[10px] mt-1 text-right text-black/90">
                    {msg.createdAt?.toDate().toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>

            ))

        )}
        {activeMessageId && (
          <div
            style={{ top: menuPosition.y, left: menuPosition.x }}
            className="fixed bg-white border rounded shadow-md z-50"
          >
            <button onClick={() => handleDeleteForMe(activeMessageId)} className="block w-full text-left px-4 py-2 hover:bg-gray-100">
              Delete for me
            </button>
            <button onClick={() => handleDeleteForEveryone(activeMessageId)} className="block w-full text-left px-4 py-2 hover:bg-gray-100">
              Delete for everyone
            </button>
            <button onClick={() => setActiveMessageId(null)} className="block w-full text-left px-4 py-2 hover:bg-gray-100">
              Cancel
            </button>
          </div>
        )}

        <div ref={bottomRef}></div>

      </div>

      {/* Input */}

      <div
        className={`sticky bottom-0 p-3 border-t flex gap-2 ${darkMode
          ? "border-white"
          : "border-gray-300"
          }`}
      >

        <input
          type="text"
          placeholder="Type a message..."
          value={message}
          onChange={(e) =>
            setMessage(e.target.value)
          }
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSend();
            }
          }}
          className={`flex-1 border rounded px-3 py-2 ${darkMode
            ? "bg-[#2a3942] text-white border-white"
            : "bg-white text-black border-gray-300"
            }`}
        />

        <button
          onClick={handleSend}
          className="bg-orange-600 hover:bg-orange-700 text-white px-4 rounded"
        >
          Send
        </button>

      </div>

    </div>
  );
}

export default Chat;