import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth, db } from '../../firebase.config'
import { useNavigate } from "react-router-dom";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { MessageCircle } from 'lucide-react';


function Login() {
  const navigate = useNavigate();
  const googleLogin = new GoogleAuthProvider();
  const handleLogin = async () => {
    try {

      const result = await signInWithPopup(auth, googleLogin);

      const user = result.user;

      const userRef = doc(db, "users", user.uid);

      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {

        await setDoc(
          doc(db, "users", user.uid),
          {
            uid: user.uid,
            name: user.displayName,
            photoURL: user.photoURL,
            email: user.email,
          }
        );

      }

      navigate("/");

    } catch (error) {
      console.log(error);
    }
  }
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">

      <nav className="bg-orange-500 h-[28vh] relative">
        <div className="flex items-center gap-3 pl-12 pt-8 text-white">
          <MessageCircle className="w-9 h-9" fill="white" />
          <h2 className="text-3xl font-bold">Talkley</h2>
        </div>
      </nav>

      <main className="absolute top-[18vh] left-1/2 -translate-x-1/2 w-[90vw] max-w-md bg-white rounded-xl flex flex-col items-center justify-center gap-6 py-16 px-8 shadow-2xl">

        <div className="bg-orange-100 p-5 rounded-full">
          <MessageCircle className="w-12 h-12 text-orange-500" />
        </div>

        <h2 className="font-semibold text-3xl text-gray-800">Welcome to Talkley</h2>
        <p className="text-center text-gray-500">Sign in with your Google account to start chatting</p>

        <button
          onClick={handleLogin}
          className="bg-orange-500 hover:bg-orange-600 w-full py-3 rounded-lg flex gap-2 items-center justify-center transition-colors"
        >
          <span className="font-semibold text-white">Sign in with Google</span>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 6C9.04665 4.90658 9.18531 4.20985 9.59747 3.67376C9.7574 3.46574 9.94396 3.27954 10.1524 3.11992C10.9619 2.5 12.137 2.5 14.4872 2.5H14.9882C17.8222 2.5 19.2391 2.5 20.1196 3.37867C21 4.25734 21 5.67157 21 8.49997L21 15.5C21 18.3284 21 19.7426 20.1196 20.6213C19.2392 21.5 17.8222 21.5 14.9882 21.5H14.4872C12.137 21.5 10.9619 21.5 10.1524 20.8801C9.94398 20.7205 9.75744 20.5343 9.59752 20.3263C9.1853 19.7901 9.04664 19.0933 9 17.9996"></path>
            <path d="M15 12H3M12.5 15.5001C12.5 15.5001 16 12.9224 16 12.0001C16 11.0778 12.5 8.50011 12.5 8.50011"></path>
          </svg>
        </button>

      </main>

    </div>
  );
}

export default Login