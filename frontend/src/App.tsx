import { Route } from "react-router";
import "./App.css";
import Home from "./routes/Home";
import { Routes } from "react-router";
import Login from "./routes/Login";
import Mainlayout from "./routes/Mainlayout";
import Register from "./routes/Register";
import { useAppDispatch, useAppSelector } from "./store/hooks";
import { useEffect } from "react";
import { fetchMe } from "./store/slices/authSlice";
import ProtectedRoutes from "./routes/ProtectedRoutes";
import Profile from "./routes/Profile";
import PublicRoutes from "./routes/PublicRoutes";
import CartPage from "./routes/CartPage";

function App() {
  const dispatch = useAppDispatch();
  const { token, user } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (token && !user) {
      dispatch(fetchMe());
    }
  }, [dispatch, token, user]);
  return (
    <>
      <Routes>
        <Route path="/" element={<Mainlayout />}>
          <Route index element={<Home />} />
        </Route>

        <Route element={<PublicRoutes/>}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        <Route element={<ProtectedRoutes/>}>
          <Route path="/Profile" element={<Profile/>}/>
          <Route path="/cartPage" element={<CartPage/>}/>
        </Route>

      </Routes>
    </>
  );
}

export default App;
