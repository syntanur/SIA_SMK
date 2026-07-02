import { Routes, Route } from "react-router-dom";

import Login from "./pages/auth/Login";
import Siswa from "./pages/superadmin/Siswa";
import Kelas from "./pages/superadmin/Kelas";
import Guru from "./pages/superadmin/Guru";
import Mapel from "./pages/superadmin/Mapel";
import Jadwal from "./pages/superadmin/Jadwal";
import SPP from "./pages/superadmin/SPP"; 
import Pembayaran from "./pages/superadmin/Pembayaran";
import Absensi from "./pages/superadmin/Absensi";
import Nilai from "./pages/superadmin/Nilai";
import Ekstrakurikuler from "./pages/superadmin/Ekstrakurikuler";
import Pengumuman from "./pages/superadmin/Pengumuman";

import DashboardSuperadmin from "./pages/superadmin/Dashboard";
import DashboardAkademik from "./pages/akademik/Dashboard";
import DashboardGuru from "./pages/guru/Dashboard";
import DashboardSiswa from "./pages/siswa/Dashboard";
import DashboardKeuangan from "./pages/keuangan/Dashboard";

import ProtectedRoute from "./components/ProtectedRoute";


function App() {
  return (
    <Routes>

      {/* Halaman Login */}
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />


      {/* Dashboard Superadmin */}
      <Route
        path="/superadmin"
        element={
          <ProtectedRoute allowedRoles={[1]}>
            <DashboardSuperadmin />
          </ProtectedRoute>
        }
      />


      {/* Dashboard Akademik */}
      <Route
        path="/akademik"
        element={
          <ProtectedRoute allowedRoles={[2]}>
            <DashboardAkademik />
          </ProtectedRoute>
        }
      />


      {/* Dashboard Guru */}
      <Route
        path="/guru"
        element={
          <ProtectedRoute allowedRoles={[4]}>
            <DashboardGuru />
          </ProtectedRoute>
        }
      />


      {/* Dashboard Siswa */}
      <Route
        path="/siswa"
        element={
          <ProtectedRoute allowedRoles={[5]}>
            <DashboardSiswa />
          </ProtectedRoute>
        }
      />


      {/* Dashboard Keuangan */}
      <Route
        path="/keuangan"
        element={
          <ProtectedRoute allowedRoles={[3]}>
            <DashboardKeuangan />
          </ProtectedRoute>
        }
      />
      <Route
        path="/superadmin/siswa"
        element={
          <ProtectedRoute allowedRoles={[1]}>
            <Siswa />
          </ProtectedRoute>
        }
      />
      <Route
  path="/superadmin/kelas"
  element={
    <ProtectedRoute allowedRoles={[1]}>
      <Kelas />
    </ProtectedRoute>
  }
/>
<Route
  path="/superadmin/guru"
  element={
    <ProtectedRoute allowedRoles={[1]}>
      <Guru />
    </ProtectedRoute>
  }
/>

<Route
  path="/superadmin/mapel"
  element={
    <ProtectedRoute allowedRoles={[1]}>
      <Mapel />
    </ProtectedRoute>
  }
/>
<Route
  path="/superadmin/jadwal"
  element={
    <ProtectedRoute allowedRoles={[1]}>
      <Jadwal />
    </ProtectedRoute>
  }
/>

<Route
  path="/superadmin/spp"
  element={
    <ProtectedRoute allowedRoles={[1]}>
      <SPP />
    </ProtectedRoute>
  }
/>
<Route
  path="/superadmin/pembayaran"
  element={
    <ProtectedRoute allowedRoles={[1]}>
      <Pembayaran />
    </ProtectedRoute>
  }
/>
<Route
  path="/superadmin/absensi"
  element={
    <ProtectedRoute allowedRoles={[1]}>
      <Absensi />
    </ProtectedRoute>
  }
/>
<Route
  path="/superadmin/nilai"
  element={
    <ProtectedRoute allowedRoles={[1]}>
      <Nilai />
    </ProtectedRoute>
  }
/>
<Route
  path="/superadmin/ekstrakurikuler"
  element={
    <ProtectedRoute allowedRoles={[1]}>
      <Ekstrakurikuler />
    </ProtectedRoute>
  }
/>
<Route
  path="/superadmin/pengumuman"
  element={
    <ProtectedRoute allowedRoles={[1]}>
      <Pengumuman />
    </ProtectedRoute>
  }
/>
    </Routes>
  );
}

export default App;