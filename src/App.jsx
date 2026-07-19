import { useAuth } from './context/AuthContext';
import { Route, Routes, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Chat from './components/Chat';
import Home from './components/Home';
import Profile from './components/Profile';
import Profilenotfound from './components/Profilenotfound';
function App() {
  const { currentUser, loading } = useAuth();

if (loading) {
  return (
    <div className="h-screen flex items-center justify-center">
      <p>Loading...</p>
    </div>
  );
}
  return (
    <>
      {/* <h1>Whatsapp clone</h1> */}
      <Routes>
        <Route path='/' element={
          currentUser ? <Home></Home> : <Navigate to="/login" />
        }></Route>
        <Route path='Login' element={
          currentUser ? <Navigate to="/"/> : <Login></Login>
        }></Route>
        <Route path='/chat/:uid' element={<Chat></Chat>}></Route>
        <Route path='/profile' element={<Profile></Profile>}></Route>
        <Route path='*' element={<Profilenotfound></Profilenotfound>}></Route>
      </Routes>
    </>
  )
}

export default App
