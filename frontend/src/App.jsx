import { useDispatch } from "react-redux"
import AppRouter from "./router/AppRouter"
import { addUser } from "./features/Reducers/userSlice";
import { useEffect } from "react";
import { axiosInstance } from "./config/axiosinstance";
 import workonlog from './images/careerlink logo.png'


const App = () => {

  const dispatch = useDispatch();

  useEffect(() => {
    (async () => {
      try {
        const res = await axiosInstance.get("/api/user/me");
        if (res) {
          dispatch(addUser(res?.data?.user))
        }
      } catch (error) {
        console.log("/me api error", error)
      }
    })()
  }, [dispatch]);

  return (
  <section className="w-full relative">

    {/* Logo */}
    <div className="fixed top-3 left-7 z-50 bg-white rounded-xl shadow-md p-2">
      <img
        src={workonlog}
        alt="logo"
        className="h-20 w-auto object-contain"
      />
    </div>

    {/* App Content */}
    <AppRouter />

  </section>
);
};

export default App
