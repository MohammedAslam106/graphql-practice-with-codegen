import { Routes, Route } from "react-router"
import Signup from "./pages/Signup"
import Login from "./pages/Login"
import Home from "./pages/Home"
import ProtectedRoute from "./components/ProtectedRoute"
import UnProtectedRoute from "./components/UnProtectedRoute"

function App() {
  return (
    <Routes>
      <Route element={<ProtectedRoute/>} >
        <Route index element={<Home/>} />
      </Route>
      <Route element={<UnProtectedRoute/>}>
        <Route path="/signup" element={<Signup/>} />
        <Route path="/login" element={<Login/>} />
      </Route>
    </Routes>
  )
}

export default App


