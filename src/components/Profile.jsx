import { useState, useContext, useEffect } from "react";
import { auth, db, storage } from "../../firebase.config";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { doc, updateDoc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { ThemeContext } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { Camera } from "lucide-react";

function Profile() {
  const navigate = useNavigate();

  const { darkMode } = useContext(ThemeContext);
  const { currentUser } = useAuth();

  const user = currentUser;

  const [image, setImage] = useState(null);
  const [userData, setUserData] = useState(null);
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!currentUser) return;

    const fetchUser = async () => {
      const snap = await getDoc(doc(db, "users", currentUser.uid));
      if (snap.exists()) {
        setUserData(snap.data());
        setName(snap.data().name || "");
        setStatus(snap.data().status || "");
      }
    };

    fetchUser();
  }, [currentUser]);

  const handleLogOut = async () => {
    await signOut(auth);
    navigate("/login");
  };

  const handleUpload = async () => {
    if (!image) return;

    try {
      const storageRef = ref(
        storage,
        `profilePictures/${user.uid}`
      );

      if (image.size > 5 * 1024 * 1024) {
        alert("GIF must be under 5MB");
        return;
      }

      await uploadBytes(storageRef, image);

      const downloadURL =
        await getDownloadURL(storageRef);

      await updateDoc(
        doc(db, "users", user.uid),
        {
          photoURL: downloadURL,
        }
      );

      alert("Profile picture updated!");

      window.location.reload();

    } catch (error) {
      console.log(error);
    }
  };

  const handleSaveProfile = async () => {
    try {
      await updateDoc(doc(db, "users", currentUser.uid), {
        name,
        status,
      });
      alert("Profile updated!");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      className={`min-h-screen flex justify-center items-center p-4
    ${darkMode ? "bg-[#111b21]" : "bg-gray-100"}`}
    >
      <div
        className={`w-full max-w-md rounded-2xl shadow-lg overflow-hidden
      ${darkMode ? "bg-[#202c33] text-white" : "bg-white"}`}
      >
        {/* Top section: photo + identity */}
        <div className="flex flex-col items-center pt-10 pb-6 px-6">

          <div className="relative">
            <img
              src={userData?.photoURL}
              alt=""
              className="w-28 h-28 rounded-full object-cover border-4 border-orange-500"
            />

            <label
              htmlFor="photoUpload"
              className="absolute bottom-0 right-0 bg-orange-500 text-white p-2 rounded-full cursor-pointer hover:bg-orange-600"
            >
              <Camera className="w-4 h-4" />
            </label>
            <input
              id="photoUpload"
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              className="hidden"
            />
          </div>

          {image && (
            <button
              onClick={handleUpload}
              className="mt-3 text-sm bg-orange-500 text-white px-4 py-1.5 rounded-full hover:bg-orange-600"
            >
              Upload new photo
            </button>
          )}

        </div>

        <div className={`border-t ${darkMode ? "border-[#374045]" : "border-gray-200"}`} />

        {/* Editable fields */}
        <div className="px-6 py-6 flex flex-col gap-4">

          <div>
            <label className="text-xs uppercase tracking-wide text-gray-400">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className={`mt-1 w-full border rounded-lg px-3 py-2 outline-none
            ${darkMode ? "bg-[#2a3942] border-[#374045] text-white" : "bg-gray-50 border-gray-200"}`}
            />
          </div>

          <div>
            <label className="text-xs uppercase tracking-wide text-gray-400">Status</label>
            <input
              type="text"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              placeholder="Hey there!"
              className={`mt-1 w-full border rounded-lg px-3 py-2 outline-none
            ${darkMode ? "bg-[#2a3942] border-[#374045] text-white" : "bg-gray-50 border-gray-200"}`}
            />
          </div>

          <button
            onClick={handleSaveProfile}
            className="bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg font-medium mt-2"
          > 
            Save Changes
          </button>

        </div>

        <div className={`border-t ${darkMode ? "border-[#374045]" : "border-gray-200"}`} />

        {/* Account actions */}
        <div className="px-6 py-5 flex justify-between">

          <button
            onClick={() => navigate("/")}
            className={`px-4 py-2 rounded-lg text-sm font-medium
          ${darkMode ? "bg-[#2a3942] hover:bg-[#374045] text-white" : "bg-gray-100 hover:bg-gray-200 text-gray-700"}`}
          >
            ← Back
          </button>

          <button
            onClick={handleLogOut}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-red-500 hover:bg-red-600 text-white"
          >
            Log Out
          </button>

        </div>

      </div>
    </div>
  );
}

export default Profile;