import {
  ArrowUpRight,
  BriefcaseBusiness,
  FileText,
  Home,
  LayoutDashboard,
  Send,
  Settings,
  User,
} from "lucide-react";

import { NavLink as RouterNavLink, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { userLogoutApi } from "../features/Actions/userActions";

const navLink = [
  { label: "Home", icon: Home, to: "/home" },
  { label: "Dashboard", icon: LayoutDashboard, to: "/home/dashboard" },
  { label: "Profile", icon: User, to: "/home/profile" },
  { label: "Jobs", icon: BriefcaseBusiness, to: "/home/job" },
  { label: "Create Jobs", icon: BriefcaseBusiness, to: "/home/create-job" },
  { label: "Job Posts", icon: BriefcaseBusiness, to: "/home/job-post" },
  { label: "Applicants", icon: FileText, to: "/home/applicants" },
  { label: "Messages", icon: Send, to: "/home/messages" },
  { label: "Services", icon: ArrowUpRight, to: "/home/Services" },
  { label: "Settings", icon: Settings, to: "/home/settings" },
];

const NavLink = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.user);
  const role = user?.role;

  const logoutUser = async () => {
    try {
      dispatch(userLogoutApi());
      navigate("/");
    } catch (error) {
      console.log("error in logout", error);
    }
  };

  return (
    <div className="h-screen w-64 bg-white border-r shadow-sm flex flex-col px-3 py-5">

      {/* NAV LINKS */}
      <div className="flex flex-col gap-2 mt-20">
        {navLink.map(({ label, icon: Icon, to }) => {

          if (
            role === "Job Seeker" &&
            (label === "Create Jobs" ||
              label === "Applicants" ||
              label === "Job Posts")
          ) {
            return null;
          }

          return (
            <RouterNavLink
              key={label}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-[15px] font-semibold transition-all duration-200
                ${
                  isActive
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              <Icon size={18} />
              <span>{label}</span>
            </RouterNavLink>
          );
        })}
      </div>

      {/* LOGOUT */}
      <div className="mt-auto pt-6 border-t">
        <button
          onClick={logoutUser}
          className="flex items-center gap-3 px-3 py-2 w-full rounded-lg text-red-600 font-semibold hover:bg-red-50 transition"
        >
          <i className="ri-logout-circle-line text-xl"></i>
          Logout
        </button>
      </div>
    </div>
  );
};

export default NavLink;