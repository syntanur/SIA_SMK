import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import api from "../../lib/api";

function Pembayaran() {
  const [pembayaran, setPembayaran] = useState([]);

  const getPembayaran = async () => {
    try {
      const response = await api.get("/pembayaran");

      setPembayaran(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getPembayaran();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Yakin ingin menghapus pembayaran?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/pembayaran/${id}`);

      alert("Pembayaran berhasil dihapus");

      getPembayaran();
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Gagal menghapus pembayaran"
      );
    }
  };

  return (
    <DashboardLayout>

      <div className="mb-6">
        <h1 className="text-3xl font-bold">
          Data Pembayaran SPP
        </h1>

        <p className="text-gray-500 mt-2">
          Kelola pembayaran siswa
        </p>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">NIS</th>
              <th className="p-4 text-left">Nama Siswa</th>
              <th className="p-4 text-left">Tahun Ajaran</th>
              <th className="p-4 text-left">Bulan</th>
              <th className="p-4 text-left">Tanggal</th>
              <th className="p-4 text-left">Jumlah</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Metode</th>
              <th className="p-4 text-left">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {pembayaran.length > 0 ? (
              pembayaran.map((item) => (
                <tr
                  key={item.id}
                  className="border-t"
                >
                  <td className="p-4">
                    {item.nis}
                  </td>

                  <td className="p-4">
                    {item.nama_siswa}
                  </td>

                  <td className="p-4">
                    {item.tahun_ajaran}
                  </td>

                  <td className="p-4">
                    {item.bulan}
                  </td>

                  <td className="p-4">
                    {new Date(
                      item.tanggal_bayar
                    ).toLocaleDateString("id-ID")}
                  </td>

                  <td className="p-4">
                    Rp{" "}
                    {Number(
                      item.jumlah_bayar
                    ).toLocaleString("id-ID")}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-white text-sm ${
                        item.status === "Lunas"
                          ? "bg-green-600"
                          : "bg-red-600"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td className="p-4">
                    {item.metode_pembayaran}
                  </td>

                  <td className="p-4">
                    <button
                      className="
                        bg-red-500
                        hover:bg-red-600
                        text-white
                        px-3
                        py-1
                        rounded
                      "
                      onClick={() =>
                        handleDelete(item.id)
                      }
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="9"
                  className="
                    text-center
                    p-6
                    text-gray-500
                  "
                >
                  Tidak ada data pembayaran
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </DashboardLayout>
  );
}

export default Pembayaran;