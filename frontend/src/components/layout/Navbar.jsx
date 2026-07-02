import {
  User,
  LogOut
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";


function Navbar() {

  const { user, logout } = useAuth();

  const navigate = useNavigate();


  const handleLogout = () => {

    const confirmLogout = window.confirm(
      "Apakah Anda yakin ingin logout?"
    );

    if (confirmLogout) {

      logout();

      navigate("/login");

    }

  };


  // Mengubah role_id menjadi nama role
  const getRoleName = (role) => {

    switch (role) {

      case 1:
        return "Superadmin";

      case 2:
        return "Akademik";

      case 3:
        return "Keuangan";

      case 4:
        return "Guru";

      case 5:
        return "Siswa";

      default:
        return "User";

    }

  };


  return (

    <header
      className="
        h-16
        bg-white
        border-b
        flex
        items-center
        justify-between
        px-6
        shadow-sm
      "
    >

      {/* Judul */}
      <div>

        <h1 className="text-xl font-bold text-slate-800">
          Dashboard SIA SMK
        </h1>

      </div>


      {/* User Info */}
      <div className="flex items-center gap-4">

        {/* Avatar */}
        <div
          className="
            w-10
            h-10
            bg-blue-600
            rounded-full
            flex
            items-center
            justify-center
            text-white
          "
        >

          <User size={20} />

        </div>


        {/* Nama dan Role */}
        <div className="text-right">

          <h3 className="font-semibold">

            {user?.username}

          </h3>

          <p className="text-sm text-gray-500">

            {getRoleName(user?.role_id)}

          </p>

        </div>


        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="
            flex
            items-center
            gap-2
            bg-red-500
            hover:bg-red-600
            text-white
            px-4
            py-2
            rounded-lg
            transition
          "
        >

          <LogOut size={18} />

          Logout

        </button>


      </div>

    </header>

  );

}


export default Navbar;