import { createContext, useContext, useEffect, useState } from "react";
import { auth, db } from "../services/firebase";
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState(null); // 'student', 'alumni', or 'staff'
  const [loading, setLoading] = useState(true);

  // 1. SIGNUP FUNCTION (Updated to handle extra data)
  function signup(email, password, role, specificData) {
    return createUserWithEmailAndPassword(auth, email, password).then(async (userCredential) => {
      // Save user role + specific details (Company, Department, etc.) to Firestore
      await setDoc(doc(db, "users", userCredential.user.uid), {
        email,
        role,
        createdAt: new Date().toISOString(),
        ...specificData // This spreads the extra fields into the database
      });
      setUserRole(role);
    });
  }

  // 2. LOGIN FUNCTION
  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  // 3. LOGOUT FUNCTION
  function logout() {
    setUserRole(null);
    return signOut(auth);
  }

  // 4. CHECK USER ON LOAD
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        // Fetch user role from database
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setUserRole(docSnap.data().role);
        }
      } else {
        setUserRole(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    userRole,
    signup,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}