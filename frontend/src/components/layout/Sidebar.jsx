import { Link, useLocation } from "react-router-dom";

import {
  LayoutDashboard,
  GraduationCap,
  Users,
  School,
  BookOpen,
  CalendarDays,
  Wallet,
  Receipt,
  Megaphone,
  Trophy,
  ClipboardCheck,
  BarChart3,
  Settings,
} from "lucide-react";


function Sidebar() {

  const location = useLocation();


  const menus = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      path: "/superadmin",
    },
    {
      title: "Data Siswa",
      icon: GraduationCap,
      path: "/superadmin/siswa",
    },
    {
      title: "Data Guru",
      icon: Users,
      path: "/superadmin/guru",
    },
    {
      title: "Data Kelas",
      icon: School,
      path: "/superadmin/kelas",
    },
    {
      title: "Mata Pelajaran",
      icon: BookOpen,
      path: "/superadmin/mapel",
    },
    {
      title: "Jadwal",
      icon: CalendarDays,
      path: "/superadmin/jadwal",
    },
{
  title: "SPP",
  icon: Wallet,
  path: "/superadmin/spp",
},

{
  title: "Pembayaran",
  icon: Receipt,
  path: "/superadmin/pembayaran",
},
    {
      title: "Absensi",
      icon: ClipboardCheck,
      path: "/superadmin/absensi",
    },
    {
      title: "Nilai",
      icon: BarChart3,
      path: "/superadmin/nilai",
    },
    {
      title: "Ekstrakurikuler",
      icon: Trophy,
      path: "/superadmin/ekstrakurikuler",
    },
    {
      title: "Pengumuman",
      icon: Megaphone,
      path: "/superadmin/pengumuman",
    },
    {
      title: "Pengaturan",
      icon: Settings,
      path: "/superadmin/settings",
    },
 
  ];


  return (

<aside className="w-64 h-screen bg-slate-900 text-white fixed left-0 top-0 flex flex-col">
  
  {/* Header */}
  <div className="p-5 border-b border-slate-700">
    <h1 className="text-2xl font-bold">
      SIA SMK
    </h1>
    <p className="text-sm text-slate-400">
      Sistem Informasi Akademik
    </p>
  </div>

  {/* Menu */}
  <nav className="flex-1 p-3 overflow-y-auto">
    {menus.map((menu, index) => {
      const Icon = menu.icon;
      const active = location.pathname === menu.path;

      return (
        <Link
          key={index}
          to={menu.path}
          className={`
            flex items-center
            gap-3
            px-4 py-3
            rounded-lg
            mb-2
            transition
            ${
              active
                ? "bg-blue-600 text-white"
                : "hover:bg-slate-800 text-slate-300"
            }
          `}
        >
          <Icon size={20} />
          <span>{menu.title}</span>
        </Link>
      );
    })}
  </nav>

  {/* Footer */}
  <div className="p-4 border-t border-slate-700">
    <p className="text-xs text-slate-400">
      © 2026 SIA SMK
    </p>
  </div>

</aside>

  );
}


export default Sidebar;