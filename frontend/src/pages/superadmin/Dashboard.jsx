import { useEffect, useState } from "react";

import DashboardLayout from "../../components/layout/DashboardLayout";
import DashboardCard from "../../components/dashboard/DashboardCard";
import DashboardChart from "../../components/dashboard/DashboardChart";

import api from "../../lib/api";

import {
  Users,
  GraduationCap,
  School,
  BookOpen,
  Wallet
} from "lucide-react";


function DashboardSuperadmin() {

  const [stats, setStats] = useState({
    jumlah_siswa: 0,
    jumlah_guru: 0,
    jumlah_kelas: 0,
    jumlah_mapel: 0,
    total_pembayaran: 0
  });

  const [loading, setLoading] = useState(true);


  const fetchStatistics = async () => {

    try {

      const response = await api.get(
        "/dashboard/statistics"
      );

      setStats(response.data.data);

    } catch (error) {

      console.log(
        "Gagal mengambil data:",
        error
      );

    } finally {

      setLoading(false);

    }

  };


  useEffect(() => {

    fetchStatistics();

  }, []);

  const chartData = [
  {
    name: "Siswa",
    value: Number(stats.jumlah_siswa)
  },
  {
    name: "Guru",
    value: Number(stats.jumlah_guru)
  },
  {
    name: "Kelas",
    value: Number(stats.jumlah_kelas)
  },
  {
    name: "Mapel",
    value: Number(stats.jumlah_mapel)
  }
];

  // Loading
  if (loading) {

    return (
      <DashboardLayout>
        <h1 className="text-2xl font-bold">
          Loading data...
        </h1>
      </DashboardLayout>
    );

  }


  return (

    <DashboardLayout>

      {/* Header */}
      <div className="mb-6">

        <h1 className="text-3xl font-bold">
          Dashboard Superadmin
        </h1>

        <p className="text-gray-500">
          Statistik Sistem Informasi Akademik SMK
        </p>

      </div>


      {/* Statistik */}
      <div className="
        grid 
        grid-cols-1 
        md:grid-cols-2 
        lg:grid-cols-3 
        gap-6
      ">

        <DashboardCard
          title="Jumlah Siswa"
          value={stats.jumlah_siswa}
          icon={<GraduationCap size={28} />}
          color="bg-blue-600"
        />


        <DashboardCard
          title="Jumlah Guru"
          value={stats.jumlah_guru}
          icon={<Users size={28} />}
          color="bg-green-600"
        />


        <DashboardCard
          title="Jumlah Kelas"
          value={stats.jumlah_kelas}
          icon={<School size={28} />}
          color="bg-purple-600"
        />


        <DashboardCard
          title="Jumlah Mapel"
          value={stats.jumlah_mapel}
          icon={<BookOpen size={28} />}
          color="bg-orange-500"
        />


        <DashboardCard
          title="Total Pembayaran"
          value={
            "Rp " +
            Number(stats.total_pembayaran)
              .toLocaleString("id-ID")
          }
          icon={<Wallet size={28} />}
          color="bg-red-500"
        />

      </div>


      {/* Informasi tambahan */}
      <div className="
        mt-8
        bg-white
        rounded-xl
        shadow
        p-6
      ">

        <h2 className="text-xl font-semibold mb-2">
          Informasi Sistem
        </h2>

        <p className="text-gray-600">
          Selamat datang di Dashboard Superadmin SIA SMK.
          Anda dapat mengelola data siswa, guru, kelas,
          mata pelajaran, jadwal, absensi, nilai,
          pembayaran SPP, ekstrakurikuler,
          dan pengumuman.
        </p>

      </div>

      <DashboardChart data={chartData} />
    </DashboardLayout>

  );

}


export default DashboardSuperadmin;