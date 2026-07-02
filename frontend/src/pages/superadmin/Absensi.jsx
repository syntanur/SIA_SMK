import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import api from "../../lib/api";

function Absensi() {

  const [absensi, setAbsensi] = useState([]);
  const [siswa, setSiswa] = useState([]);
  const [jadwal, setJadwal] = useState([]);

  const [showModal, setShowModal] = useState(false);

  const [isEdit, setIsEdit] = useState(false);

  const [selectedId, setSelectedId] = useState(null);

  const [form, setForm] = useState({
    siswa_id: "",
    jadwal_id: "",
    tanggal: "",
    status: "Hadir",
    keterangan: "",
  });

  const getAbsensi = async () => {
    try {
      const response = await api.get("/absensi");

      setAbsensi(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  const getSiswa = async () => {
    try {
      const response = await api.get("/siswa");

      setSiswa(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  const getJadwal = async () => {
    try {
      const response = await api.get("/jadwal");

      setJadwal(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getAbsensi();
    getSiswa();
    getJadwal();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setForm({
      siswa_id: "",
      jadwal_id: "",
      tanggal: "",
      status: "Hadir",
      keterangan: "",
    });

    setSelectedId(null);
    setIsEdit(false);
  };

  const handleSubmit = async () => {
    try {

      if (isEdit) {

        await api.put(
          `/absensi/${selectedId}`,
          {
            tanggal: form.tanggal,
            status: form.status,
            keterangan: form.keterangan,
          }
        );

        alert("Absensi berhasil diupdate");

      } else {

        await api.post(
          "/absensi",
          form
        );

        alert("Absensi berhasil ditambahkan");
      }

      setShowModal(false);

      resetForm();

      getAbsensi();

    } catch (error) {

      console.error(error);

      alert(
        error.response?.data?.message ||
        JSON.stringify(error.response?.data)
      );
    }
  };

  const handleEdit = async (item) => {

    try {

      const response = await api.get(
        `/absensi/${item.id}`
      );

      const data = response.data.data;

      setForm({
        siswa_id: data.siswa_id || "",
        jadwal_id: data.jadwal_id || "",
        tanggal:
          data.tanggal?.split("T")[0] || "",
        status: data.status || "Hadir",
        keterangan: data.keterangan || "",
      });

      setSelectedId(item.id);

      setIsEdit(true);

      setShowModal(true);

    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Yakin ingin menghapus absensi?"
    );

    if (!confirmDelete) return;

    try {

      await api.delete(`/absensi/${id}`);

      alert("Absensi berhasil dihapus");

      getAbsensi();

    } catch (error) {

      console.error(error);

      alert("Gagal menghapus data");
    }
  };

  return (
    <DashboardLayout>

      <div className="mb-6">
        <h1 className="text-3xl font-bold">
          Data Absensi
        </h1>

        <p className="text-gray-500 mt-2">
          Kelola data absensi siswa
        </p>
      </div>

      <div className="flex justify-end mb-4">
        <button
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
          className="
            bg-blue-600
            hover:bg-blue-700
            text-white
            px-4
            py-2
            rounded-lg
          "
        >
          + Tambah Absensi
        </button>
      </div>

      <div
        className="
          bg-white
          rounded-xl
          shadow
          overflow-hidden
        "
      >
        <table className="w-full">

          <thead className="bg-gray-100">
            <tr>

              <th className="p-4 text-left">
                NIS
              </th>

              <th className="p-4 text-left">
                Nama Siswa
              </th>

              <th className="p-4 text-left">
                Kelas
              </th>

              <th className="p-4 text-left">
                Mapel
              </th>

              <th className="p-4 text-left">
                Tanggal
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-left">
                Aksi
              </th>

            </tr>
          </thead>

          <tbody>

            {absensi.length > 0 ? (

              absensi.map((item) => (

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
                    {item.nama_kelas}
                  </td>

                  <td className="p-4">
                    {item.nama_mapel}
                  </td>

                  <td className="p-4">
                    {item.tanggal?.split("T")[0]}
                  </td>

                  <td className="p-4">

                    <span
                      className={`
                        px-3 py-1 rounded-full text-white text-sm
                        ${
                          item.status === "Hadir"
                            ? "bg-green-600"
                            : item.status === "Izin"
                            ? "bg-blue-600"
                            : item.status === "Sakit"
                            ? "bg-yellow-500"
                            : "bg-red-600"
                        }
                      `}
                    >
                      {item.status}
                    </span>

                  </td>

                  <td className="p-4">

                    <button
                      onClick={() =>
                        handleEdit(item)
                      }
                      className="
                        bg-yellow-500
                        hover:bg-yellow-600
                        text-white
                        px-3 py-1
                        rounded mr-2
                      "
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        handleDelete(item.id)
                      }
                      className="
                        bg-red-500
                        hover:bg-red-600
                        text-white
                        px-3 py-1
                        rounded
                      "
                    >
                      Hapus
                    </button>

                  </td>

                </tr>

              ))

            ) : (

              <tr>
                <td
                  colSpan="7"
                  className="
                    text-center
                    p-6
                    text-gray-500
                  "
                >
                  Tidak ada data absensi
                </td>
              </tr>

            )}

          </tbody>

        </table>
      </div>

      {showModal && (

        <div
          className="
            fixed
            inset-0
            bg-black/50
            flex
            justify-center
            items-center
            z-50
          "
        >

          <div
            className="
              bg-white
              rounded-xl
              p-6
              w-[600px]
            "
          >

            <h2 className="text-2xl font-bold mb-4">
              {isEdit
                ? "Edit Absensi"
                : "Tambah Absensi"}
            </h2>

            {!isEdit && (
              <>
                <select
                  name="siswa_id"
                  value={form.siswa_id}
                  onChange={handleChange}
                  className="border w-full p-2 rounded mb-3"
                >
                  <option value="">
                    Pilih Siswa
                  </option>

                  {siswa.map((item) => (
                    <option
                      key={item.id}
                      value={item.id}
                    >
                      {item.nis} - {item.nama_lengkap}
                    </option>
                  ))}
                </select>

                <select
                  name="jadwal_id"
                  value={form.jadwal_id}
                  onChange={handleChange}
                  className="border w-full p-2 rounded mb-3"
                >
                  <option value="">
                    Pilih Jadwal
                  </option>

                  {jadwal.map((item) => (
                    <option
                      key={item.id}
                      value={item.id}
                    >
                      {item.nama_kelas} - {item.nama_mapel}
                    </option>
                  ))}
                </select>
              </>
            )}

            <input
              type="date"
              name="tanggal"
              value={form.tanggal}
              onChange={handleChange}
              className="border w-full p-2 rounded mb-3"
            />

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="border w-full p-2 rounded mb-3"
            >
              <option value="Hadir">
                Hadir
              </option>

              <option value="Izin">
                Izin
              </option>

              <option value="Sakit">
                Sakit
              </option>

              <option value="Alfa">
                Alfa
              </option>
            </select>

            <textarea
              name="keterangan"
              placeholder="Keterangan"
              value={form.keterangan}
              onChange={handleChange}
              className="border w-full p-2 rounded mb-4"
            />

            <div className="flex justify-end gap-2">

              <button
                onClick={() => {
                  setShowModal(false);
                  resetForm();
                }}
                className="
                  bg-gray-500
                  text-white
                  px-4 py-2
                  rounded
                "
              >
                Batal
              </button>

              <button
                onClick={handleSubmit}
                className="
                  bg-blue-600
                  text-white
                  px-4 py-2
                  rounded
                "
              >
                Simpan
              </button>

            </div>

          </div>

        </div>

      )}

    </DashboardLayout>
  );
}

export default Absensi;