import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import api from "../../lib/api";

function Mapel() {
  const [mapel, setMapel] = useState([]);

  const [showModal, setShowModal] = useState(false);

  const [isEdit, setIsEdit] = useState(false);

  const [selectedId, setSelectedId] = useState(null);

  const [form, setForm] = useState({
    kode_mapel: "",
    nama_mapel: "",
  });

  const getData = async () => {
    try {
      const response = await api.get("/mapel");

      setMapel(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setForm({
      kode_mapel: "",
      nama_mapel: "",
    });

    setSelectedId(null);

    setIsEdit(false);
  };

  const handleSubmit = async () => {
    try {
      if (isEdit) {
        await api.put(
          `/mapel/${selectedId}`,
          form
        );

        alert("Data mapel berhasil diupdate");
      } else {
        await api.post(
          "/mapel",
          form
        );

        alert("Data mapel berhasil ditambahkan");
      }

      setShowModal(false);

      resetForm();

      getData();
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
        `/mapel/${item.id}`
      );

      const data = response.data.data;

      setForm({
        kode_mapel: data.kode_mapel,
        nama_mapel: data.nama_mapel,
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
      "Yakin ingin menghapus mata pelajaran?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(
        `/mapel/${id}`
      );

      alert(
        "Data mapel berhasil dihapus"
      );

      getData();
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
          Mata Pelajaran
        </h1>

        <p className="text-gray-500 mt-2">
          Kelola data mata pelajaran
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
          + Tambah Mapel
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
                Kode Mapel
              </th>

              <th className="p-4 text-left">
                Nama Mapel
              </th>

              <th className="p-4 text-left">
                Aksi
              </th>
            </tr>
          </thead>

          <tbody>
            {mapel.length > 0 ? (
              mapel.map((item) => (
                <tr
                  key={item.id}
                  className="border-t"
                >
                  <td className="p-4">
                    {item.kode_mapel}
                  </td>

                  <td className="p-4">
                    {item.nama_mapel}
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
                  colSpan="3"
                  className="
                    text-center
                    p-6
                    text-gray-500
                  "
                >
                  Tidak ada data mapel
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
                ? "Edit Mapel"
                : "Tambah Mapel"}
            </h2>

            <input
              type="text"
              name="kode_mapel"
              placeholder="Kode Mapel"
              value={form.kode_mapel}
              onChange={handleChange}
              className="
                border
                w-full
                p-2
                rounded
                mb-3
              "
            />

            <input
              type="text"
              name="nama_mapel"
              placeholder="Nama Mapel"
              value={form.nama_mapel}
              onChange={handleChange}
              className="
                border
                w-full
                p-2
                rounded
                mb-4
              "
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

export default Mapel;

