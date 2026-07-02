import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import api from "../../lib/api";

function Jadwal() {
  const [jadwal, setJadwal] = useState([]);
  const [kelas, setKelas] = useState([]);
  const [mapel, setMapel] = useState([]);
  const [guru, setGuru] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const [form, setForm] = useState({
    kelas_id: "",
    mapel_id: "",
    guru_id: "",
    hari: "Senin",
    jam_mulai: "",
    jam_selesai: "",
  });

  const getJadwal = async () => {
    try {
      const response = await api.get("/jadwal");
      setJadwal(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  const getKelas = async () => {
    try {
      const response = await api.get("/kelas");
      setKelas(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  const getMapel = async () => {
    try {
      const response = await api.get("/mapel");
      setMapel(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  const getGuru = async () => {
    try {
      const response = await api.get("/guru");
      setGuru(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getJadwal();
    getKelas();
    getMapel();
    getGuru();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setForm({
      kelas_id: "",
      mapel_id: "",
      guru_id: "",
      hari: "Senin",
      jam_mulai: "",
      jam_selesai: "",
    });

    setSelectedId(null);
    setIsEdit(false);
  };

  const handleSubmit = async () => {
    try {
      if (isEdit) {
        await api.put(
          `/jadwal/${selectedId}`,
          form
        );

        alert("Jadwal berhasil diupdate");
      } else {
        await api.post(
          "/jadwal",
          form
        );

        alert("Jadwal berhasil ditambahkan");
      }

      setShowModal(false);

      resetForm();

      getJadwal();
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Terjadi kesalahan"
      );
    }
  };

  const handleEdit = (item) => {
    setIsEdit(true);

    setSelectedId(item.id);

    setForm({
      kelas_id: item.kelas_id || "",
      mapel_id: item.mapel_id || "",
      guru_id: item.guru_id || "",
      hari: item.hari,
      jam_mulai: item.jam_mulai,
      jam_selesai: item.jam_selesai,
    });

    setShowModal(true);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Yakin ingin menghapus jadwal?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/jadwal/${id}`);

      alert("Jadwal berhasil dihapus");

      getJadwal();
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Gagal menghapus data"
      );
    }
  };

  return (
    <DashboardLayout>

      <div className="mb-6">
        <h1 className="text-3xl font-bold">
          Data Jadwal
        </h1>

        <p className="text-gray-500 mt-2">
          Kelola seluruh jadwal pelajaran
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
          + Tambah Jadwal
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
                Kelas
              </th>

              <th className="p-4 text-left">
                Mata Pelajaran
              </th>

              <th className="p-4 text-left">
                Guru
              </th>

              <th className="p-4 text-left">
                Hari
              </th>

              <th className="p-4 text-left">
                Jam
              </th>

              <th className="p-4 text-left">
                Aksi
              </th>
            </tr>
          </thead>

          <tbody>
            {jadwal.length > 0 ? (
              jadwal.map((item) => (
                <tr
                  key={item.id}
                  className="border-t"
                >
                  <td className="p-4">
                    {item.nama_kelas}
                  </td>

                  <td className="p-4">
                    {item.nama_mapel}
                  </td>

                  <td className="p-4">
                    {item.nama_guru}
                  </td>

                  <td className="p-4">
                    {item.hari}
                  </td>

                  <td className="p-4">
                    {item.jam_mulai} -
                    {item.jam_selesai}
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
                        px-3
                        py-1
                        rounded
                        mr-2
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
                        px-3
                        py-1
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
                  colSpan="6"
                  className="
                    text-center
                    p-6
                    text-gray-500
                  "
                >
                  Tidak ada data jadwal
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
              w-[500px]
            "
          >
            <h2 className="text-2xl font-bold mb-4">
              {isEdit
                ? "Edit Jadwal"
                : "Tambah Jadwal"}
            </h2>

            <select
              name="kelas_id"
              value={form.kelas_id}
              onChange={handleChange}
              className="border w-full p-2 rounded mb-3"
            >
              <option value="">
                Pilih Kelas
              </option>

              {kelas.map((k) => (
                <option
                  key={k.id}
                  value={k.id}
                >
                  {k.nama_kelas}
                </option>
              ))}
            </select>

            <select
              name="mapel_id"
              value={form.mapel_id}
              onChange={handleChange}
              className="border w-full p-2 rounded mb-3"
            >
              <option value="">
                Pilih Mapel
              </option>

              {mapel.map((m) => (
                <option
                  key={m.id}
                  value={m.id}
                >
                  {m.nama_mapel}
                </option>
              ))}
            </select>

            <select
              name="guru_id"
              value={form.guru_id}
              onChange={handleChange}
              className="border w-full p-2 rounded mb-3"
            >
              <option value="">
                Pilih Guru
              </option>

              {guru.map((g) => (
                <option
                  key={g.id}
                  value={g.id}
                >
                  {g.nama_lengkap}
                </option>
              ))}
            </select>

            <select
              name="hari"
              value={form.hari}
              onChange={handleChange}
              className="border w-full p-2 rounded mb-3"
            >
              <option>Senin</option>
              <option>Selasa</option>
              <option>Rabu</option>
              <option>Kamis</option>
              <option>Jumat</option>
              <option>Sabtu</option>
            </select>

            <input
              type="time"
              name="jam_mulai"
              value={form.jam_mulai}
              onChange={handleChange}
              className="border w-full p-2 rounded mb-3"
            />

            <input
              type="time"
              name="jam_selesai"
              value={form.jam_selesai}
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
                  px-4
                  py-2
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
                  px-4
                  py-2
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

export default Jadwal;

