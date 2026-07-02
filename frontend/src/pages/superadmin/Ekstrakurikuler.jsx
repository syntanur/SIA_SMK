import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import api from "../../lib/api";

function Ekstrakurikuler() {
  const [ekskul, setEkskul] = useState([]);
  const [guru, setGuru] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const [form, setForm] = useState({
    nama_ekskul: "",
    guru_id: "",
    deskripsi: "",
    hari: "",
    jam_mulai: "",
    jam_selesai: "",
    tempat: "",
  });

  useEffect(() => {
    getEkskul();
    getGuru();
  }, []);

  const getEkskul = async () => {
    try {
      const res = await api.get("/ekstrakurikuler");
      setEkskul(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  const getGuru = async () => {
    try {
      const res = await api.get("/guru");
      setGuru(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setForm({
      nama_ekskul: "",
      guru_id: "",
      deskripsi: "",
      hari: "",
      jam_mulai: "",
      jam_selesai: "",
      tempat: "",
    });

    setIsEdit(false);
    setSelectedId(null);
  };

  const handleSubmit = async () => {
    try {
      if (isEdit) {
        await api.put(
          `/ekstrakurikuler/${selectedId}`,
          form
        );
      } else {
        await api.post(
          "/ekstrakurikuler",
          form
        );
      }

      alert("Data berhasil disimpan");

      setShowModal(false);

      resetForm();

      getEkskul();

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
      nama_ekskul: item.nama_ekskul,
      guru_id: item.guru_id,
      deskripsi: item.deskripsi,
      hari: item.hari,
      jam_mulai: item.jam_mulai,
      jam_selesai: item.jam_selesai,
      tempat: item.tempat,
    });

    setShowModal(true);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Yakin ingin menghapus data?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(
        `/ekstrakurikuler/${id}`
      );

      alert("Data berhasil dihapus");

      getEkskul();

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

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          Data Ekstrakurikuler
        </h1>

        <button
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
          className="
            bg-blue-600
            hover:bg-blue-700
            text-white
            px-4 py-2
            rounded-lg
          "
        >
          + Tambah Ekskul
        </button>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">
                Nama Ekskul
              </th>

              <th className="p-4 text-left">
                Hari
              </th>

              <th className="p-4 text-left">
                Jam
              </th>

              <th className="p-4 text-left">
                Tempat
              </th>

              <th className="p-4 text-left">
                Aksi
              </th>
            </tr>
          </thead>

          <tbody>
            {ekskul.length > 0 ? (
              ekskul.map((item) => (
                <tr
                  key={item.id}
                  className="border-t"
                >
                  <td className="p-4">
                    {item.nama_ekskul}
                  </td>

                  <td className="p-4">
                    {item.hari}
                  </td>

                  <td className="p-4">
                    {item.jam_mulai} -
                    {item.jam_selesai}
                  </td>

                  <td className="p-4">
                    {item.tempat}
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() =>
                        handleEdit(item)
                      }
                      className="
                        bg-yellow-500
                        text-white
                        px-3 py-1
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
                  colSpan="5"
                  className="
                    p-5
                    text-center
                    text-gray-500
                  "
                >
                  Belum ada data ekstrakurikuler
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div
          className="
            fixed inset-0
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
              w-[550px]
            "
          >
            <h2 className="text-2xl font-bold mb-4">
              {isEdit
                ? "Edit Ekstrakurikuler"
                : "Tambah Ekstrakurikuler"}
            </h2>

            <input
              type="text"
              name="nama_ekskul"
              placeholder="Nama Ekskul"
              value={form.nama_ekskul}
              onChange={handleChange}
              className="border w-full p-2 rounded mb-3"
            />

            <select
              name="guru_id"
              value={form.guru_id}
              onChange={handleChange}
              className="border w-full p-2 rounded mb-3"
            >
              <option value="">
                Pilih Pembina
              </option>

              {guru.map((item) => (
                <option
                  key={item.id}
                  value={item.id}
                >
                  {item.nama_lengkap}
                </option>
              ))}
            </select>

            <textarea
              name="deskripsi"
              placeholder="Deskripsi"
              value={form.deskripsi}
              onChange={handleChange}
              className="border w-full p-2 rounded mb-3"
            />

            <input
              type="text"
              name="hari"
              placeholder="Hari"
              value={form.hari}
              onChange={handleChange}
              className="border w-full p-2 rounded mb-3"
            />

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
              className="border w-full p-2 rounded mb-3"
            />

            <input
              type="text"
              name="tempat"
              placeholder="Tempat"
              value={form.tempat}
              onChange={handleChange}
              className="border w-full p-2 rounded mb-4"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() =>
                  setShowModal(false)
                }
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

export default Ekstrakurikuler;