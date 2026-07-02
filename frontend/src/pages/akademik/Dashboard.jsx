import { useEffect, useState } from "react";

import DashboardLayout from "../../components/layout/DashboardLayout";
import DashboardCard from "../../components/dashboard/DashboardCard";

import api from "../../lib/api";

import {
  GraduationCap,
  Users,
  School,
  CalendarDays
} from "lucide-react";

function DashboardAkademik() {

  const [stats, setStats] = useState({
    jumlah_siswa: 0,
    jumlah_guru: 0,
    jumlah_kelas: 0,
    jumlah_jadwal: 0
  });

  const [loading, setLoading] = useState(true);

  const fetchData = async () => {

    try {

      const response =
        await api.get("/dashboard/akademik");

      setStats(response.data.data);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {

    fetchData();

  }, []);

  if (loading) {

    return (
      <DashboardLayout>
        <h1>Loading...</h1>
      </DashboardLayout>
    );

  }

  return (

    <DashboardLayout>

      <div className="mb-6">

        <h1 className="text-3xl font-bold">
          Dashboard Akademik
        </h1>

        <p className="text-gray-500">
          Monitoring data akademik sekolah
        </p>

      </div>

      <div className="
        grid
        grid-cols-1
        md:grid-cols-2
        lg:grid-cols-4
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
          title="Jumlah Jadwal"
          value={stats.jumlah_jadwal}
          icon={<CalendarDays size={28} />}
          color="bg-orange-500"
        />

      </div>

      <div className="
        mt-8
        bg-white
        rounded-xl
        shadow
        p-6
      ">

        <h2 className="text-xl font-semibold mb-3">
          Ringkasan Akademik
        </h2>

        <p className="text-gray-600">
          Dashboard akademik digunakan untuk
          memonitor jumlah siswa, guru, kelas,
          dan jadwal pembelajaran yang aktif
          pada sistem informasi akademik.
        </p>

      </div>

    </DashboardLayout>

  );

}

export default DashboardAkademik;