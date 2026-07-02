import { useEffect, useState } from "react";

import DashboardLayout from "../../components/layout/DashboardLayout";
import DashboardCard from "../../components/dashboard/DashboardCard";

import api from "../../lib/api";

import {
  Wallet,
  Receipt,
  CheckCircle,
  AlertCircle
} from "lucide-react";

function DashboardKeuangan() {

  const [stats, setStats] = useState({
    total_pembayaran: 0,
    jumlah_transaksi: 0,
    lunas: 0,
    belum_lunas: 0
  });

  const [loading, setLoading] = useState(true);

  const fetchData = async () => {

    try {

      const response =
        await api.get("/dashboard/keuangan");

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
          Dashboard Keuangan
        </h1>

        <p className="text-gray-500">
          Monitoring pembayaran SPP siswa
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
          title="Total Pembayaran"
          value={
            "Rp " +
            Number(
              stats.total_pembayaran
            ).toLocaleString("id-ID")
          }
          icon={<Wallet size={28} />}
          color="bg-green-600"
        />

        <DashboardCard
          title="Total Transaksi"
          value={stats.jumlah_transaksi}
          icon={<Receipt size={28} />}
          color="bg-blue-600"
        />

        <DashboardCard
          title="Lunas"
          value={stats.lunas}
          icon={<CheckCircle size={28} />}
          color="bg-emerald-600"
        />

        <DashboardCard
          title="Belum Lunas"
          value={stats.belum_lunas}
          icon={<AlertCircle size={28} />}
          color="bg-red-600"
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
          Ringkasan Keuangan
        </h2>

        <p className="text-gray-600">
          Dashboard ini menampilkan total pembayaran
          SPP, jumlah transaksi, siswa yang sudah
          lunas dan yang belum lunas.
        </p>

      </div>

    </DashboardLayout>

  );

}

export default DashboardKeuangan;