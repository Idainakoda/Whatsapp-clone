import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";
import { ref, onDisconnect, onValue, set, serverTimestamp as rtdbTimestamp } from "firebase/database";
import { rtdb } from "../../firebase.config";
import { auth, db } from "../../firebase.config";

import {
  onAuthStateChanged
} from "firebase/auth";

import {
  doc,
  updateDoc
} from "firebase/firestore";

const AuthContext = createContext();

export function AuthProvider({ children }) {

  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!currentUser) return;

    const userStatusRTDB = ref(rtdb, `/status/${currentUser.uid}`);
    const connectedRef = ref(rtdb, ".info/connected");

    const unsubscribe = onValue(connectedRef, (snapshot) => {
      if (snapshot.val() === false) return;

      onDisconnect(userStatusRTDB)
        .set({
          online: false,
          lastseen: rtdbTimestamp(),
        })
        .then(() => {
          set(userStatusRTDB, {
            online: true,
            lastseen: rtdbTimestamp(),
          });
        });
    });

    return () => unsubscribe();
  }, [currentUser]);

  useEffect(() => {
    if (!currentUser) return;

    const userStatusRTDB = ref(rtdb, `/status/${currentUser.uid}`);

    const unsubscribe = onValue(userStatusRTDB, (snapshot) => {
      const status = snapshot.val();
      if (!status) return;

      updateDoc(doc(db, "users", currentUser.uid), {
        online: status.online,
        lastseen: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      });
    });

    return () => unsubscribe();
  }, [currentUser]);
  return (
    <AuthContext.Provider value={{ currentUser, setCurrentUser, loading }}>
      {children}
    </AuthContext.Provider>
  );


}

export function useAuth() {
  return useContext(AuthContext);
}