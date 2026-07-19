import { collection, onSnapshot, query, where, getDoc, getDocs, setDoc, doc, serverTimestamp, deleteDoc } from "firebase/firestore";
import { db } from "../../firebase.config";
import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";
import Chat from "./Chat";
import { Sun, ScanSearch, MessageCircle } from "lucide-react";
import ChatPopup from "./ChatPopup";
function Home() {
  const navigate = useNavigate();
  const [selectedUser, setSelectedUser] = useState(null);
  const [popups, setPopups] = useState([]);
  const { currentUser } = useAuth();

  const { darkMode, toggleTheme } =
    useContext(ThemeContext);

  const [users, setUsers] = useState([]);
  const [myData, setMyData] = useState(null);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddContact, setShowAddContact] = useState(false);
  const [contactEmail, setContactEmail] = useState("");

  useEffect(() => {
    if (!currentUser) return;

    const unsubscribe = onSnapshot(
      collection(db, "users", currentUser.uid, "contacts"),
      async (snapshot) => {
        const contactIds = snapshot.docs.map((doc) => doc.id);

        const userPromises = contactIds.map((uid) =>
          getDoc(doc(db, "users", uid))
        );
        const userDocs = await Promise.all(userPromises);

        const usersList = userDocs
          .filter((d) => d.exists())
          .map((d) => ({ uid: d.id, ...d.data() }));

        setUsers(usersList);
        setLoadingUsers(false);
      }
    );

    return () => unsubscribe();
  }, [currentUser]);

  useEffect(() => {
    if (!currentUser) return;

    const unsubscribe = onSnapshot(doc(db, "users", currentUser.uid), (snap) => {
      if (snap.exists()) setMyData(snap.data());
    });

    return () => unsubscribe();
  }, [currentUser]);

  const filteredUsers = users.filter((user) =>
    user.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddContact = async (searchEmail) => {
    try {
      const q = query(
        collection(db, "users"),
        where("email", "==", searchEmail)
      );
      const snapshot = await getDocs(q);

      if (snapshot.empty) {
        alert("No user found with that email.");
        return;
      }

      const foundUser = snapshot.docs[0].data();
      const foundUid = snapshot.docs[0].id;

      if (foundUid === currentUser.uid) {
        alert("You can't add yourself.");
        return;
      }

      await setDoc(
        doc(db, "users", currentUser.uid, "contacts", foundUid),
        { addedAt: serverTimestamp() }
      );

      alert(`${foundUser.name} added to contacts!`);

    } catch (error) {
      console.log(error);
    }
  };

  const handleRemoveContact = async (contactUid) => {
    try {
      await deleteDoc(doc(db, "users", currentUser.uid, "contacts", contactUid));

      if (selectedUser?.uid === contactUid) {
        setSelectedUser(null);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleOpenChat = (user) => {
    setSelectedUser(user);
  };

  const handleMovePopup = (uid, newPosition) => {
    setPopups((prev) =>
      prev.map((p) => (p.user.uid === uid ? { ...p, position: newPosition } : p))
    );
  };

  const handleDropChat = (e) => {
    e.preventDefault();
    const user = JSON.parse(e.dataTransfer.getData("application/json"));

    if (selectedUser?.uid === user.uid) return;
    if (popups.some((p) => p.user.uid === user.uid)) return;

    if (popups.length >= 2) {
      alert("You can only have 2 popup chats open. Close one first.");
      return;
    }

    setPopups((prev) => [
      ...prev,
      { user, position: { x: e.clientX - 150, y: e.clientY - 20 } },
    ]);
  };

  const handleClosePopup = (uid) => {
    setPopups((prev) => prev.filter((p) => p.user.uid !== uid));
  };

  return (
    <div
      className={`h-full flex ${darkMode
        ? "bg-[#111b21]"
        : "bg-gray-100"
        }`}
    >
      {/* LEFT SIDE */}
      <div
        className={`relative w-full md:w-[27%] border-r ${selectedUser ? "hidden md:block" : "block"} ${darkMode
          ? "bg-[#202c33] text-white border-[#374045]"
          : "bg-[#f0f2f5]"
          }`}
      >
        {/* HEADER */}
        <div className="h-16 px-4 flex items-center justify-between">

          <div
            onClick={() =>
              navigate("/profile")
            }
          >
            <img
              src={myData?.photoURL || currentUser?.photoURL}
              alt=""
              className="w-10 h-10 rounded-full cursor-pointer"
            />
          </div>

          <div className="flex items-center gap-5">

            <Sun
              onClick={toggleTheme}
              className="cursor-pointer"
            />

            <ScanSearch className="cursor-pointer" />

            <MessageCircle
              onClick={() => setShowAddContact(!showAddContact)}
              className="cursor-pointer"
            />

          </div>

        </div>

        {/* SEARCH BAR */}
        <div className="px-4">
          <input
            type="text"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`py-3 px-4 w-full rounded-lg border outline-none ${darkMode
              ? "bg-[#2a3942] text-white border-[#374045]"
              : "bg-white border-gray-200"
              }`}

          />
        </div>

        {showAddContact && (
          <div className="px-4 pb-3 flex gap-2">
            <input
              type="email"
              placeholder="Enter email to add"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              className={`flex-1 py-2 px-3 rounded-lg border outline-none ${darkMode
                ? "bg-[#2a3942] text-white border-[#374045]"
                : "bg-white border-gray-200"
                }`}
            />
            <button
              onClick={() => {
                handleAddContact(contactEmail);
                setContactEmail("");
              }}
              className="bg-orange-500 hover:bg-orange-600 text-white px-4 rounded-lg"
            >
              Add
            </button>
          </div>
        )}

        {/* USERS LIST */}
        <div className="mt-2">

          {
            loadingUsers ? (

              <div className="text-center p-5 text-gray-500" >
                Loading users...
              </div>

            )
              : filteredUsers.length === 0 ? (

                <div className="text-center p-5 text-gray-500">
                  No users found 🔍
                </div>

              ) : (

                filteredUsers.map((user) => {

                  return (
                    <div
                      key={user.uid}
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData("application/json", JSON.stringify(user));
                      }}
                      onClick={() => {
                        handleOpenChat(user);
                      }}
                      className={`flex items-center justify-between gap-4 p-4 border-b cursor-pointer ${darkMode
                        ? "bg-[#202c33] hover:bg-[#2a3942] border-[#374045]"
                        : "bg-white hover:bg-gray-100"
                        }`}>
                      <div className="flex items-center gap-4">
                        <img
                          src={user.photoURL}
                          alt=""
                          className="w-12 h-12 rounded-full"
                        />

                        <div>
                          <h2 className="font-semibold">
                            {user.name}
                          </h2>

                          <p
                            className={`text-sm ${darkMode
                              ? "text-gray-300"
                              : "text-gray-500"
                              }`}
                          >
                            {user.online
                              ? "🟢 Online"
                              : user.lastseen}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveContact(user.uid);
                        }}
                        className="text-red-500 hover:text-red-700 text-sm"
                      >
                        ✕
                      </button>
                    </div>
                  );

                })

              )}

        </div>
        {/* Popup tip */}
        <div className="absolute bottom-4 left-4 right-4">
          <div
            className={`text-xs text-center p-3 rounded-lg ${darkMode
              ? "bg-[#2a3942] text-gray-300"
              : "bg-gray-100 text-gray-500"
              }`}
          >
            💬 Tip: Open a chat, then drag another contact to pop it out as a floating window (up to 2 at once)
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDropChat}
        className={`w-full md:w-[73%] h-full ${selectedUser ? "block" : "hidden md:block"}`}
      >

        {selectedUser ? (
          <Chat user={selectedUser} onBack={() => setSelectedUser(null)} />
        ) : (
          <div className="h-full flex items-center justify-center">
            Select a chat
          </div>
        )}

        {popups.map((popup) => (
          <ChatPopup
            key={popup.user.uid}
            user={popup.user}
            position={popup.position}
            onMove={(newPos) => handleMovePopup(popup.user.uid, newPos)}
            onClose={() => handleClosePopup(popup.user.uid)}
          />
        ))}

      </div>
    </div >
  );
}

export default Home;