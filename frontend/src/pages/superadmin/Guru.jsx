import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import api from "../../lib/api";

function Guru() {
  const [guru, setGuru] = useState([]);

  const [showModal, setShowModal] = useState(false);

  const [isEdit, setIsEdit] = useState(false);

  const [selectedId, setSelectedId] = useState(null);

  const [form, setForm] = useState({
    username: "",
    password: "",
    nip: "",
    nama_lengkap: "",
    jenis_kelamin: "L",
    tempat_lahir: "",
    tanggal_lahir: "",
    alamat: "",
    nomor_hp: "",
    foto: "",
  });

  const getData = async () => {
    try {
      const response = await api.get("/guru");

      setGuru(response.data.data);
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
      username: "",
      password: "",
      nip: "",
      nama_lengkap: "",
      jenis_kelamin: "L",
      tempat_lahir: "",
      tanggal_lahir: "",
      alamat: "",
      nomor_hp: "",
      foto: "",
    });

    setSelectedId(null);
    setIsEdit(false);
  };

  const handleSubmit = async () => {
    try {
      if (isEdit) {
        await api.put(
          `/guru/${selectedId}`,
          {
            nip: form.nip,
            nama_lengkap: form.nama_lengkap,
            jenis_kelamin: form.jenis_kelamin,
            tempat_lahir: form.tempat_lahir,
            tanggal_lahir: form.tanggal_lahir,
            alamat: form.alamat,
            nomor_hp: form.nomor_hp,
            foto: form.foto,
          }
        );

        alert("Data guru berhasil diupdate");
      } else {
        await api.post("/guru", form);

        alert("Data guru berhasil ditambahkan");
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
        `/guru/${item.id}`
      );

      const data = response.data.data;

      setForm({
        username: data.username || "",
        password: "",
        nip: data.nip || "",
        nama_lengkap: data.nama_lengkap || "",
        jenis_kelamin: data.jenis_kelamin || "L",
        tempat_lahir: data.tempat_lahir || "",
        tanggal_lahir:
          data.tanggal_lahir?.split("T")[0] || "",
        alamat: data.alamat || "",
        nomor_hp: data.nomor_hp || "",
        foto: data.foto || "",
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
      "Yakin ingin menghapus guru?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/guru/${id}`);

      alert("Data guru berhasil dihapus");

      getData();
    } catch (error) {
      console.error(error);

      alert("Gagal menghapus data");
    }
  };

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">
          Data Guru
        </h1>

        <p className="text-gray-500 mt-2">
          Kelola seluruh data guru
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
          + Tambah Guru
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
                NIP
              </th>

              <th className="p-4 text-left">
                Nama Guru
              </th>

              <th className="p-4 text-left">
                Username
              </th>

              <th className="p-4 text-left">
                Nomor HP
              </th>

              <th className="p-4 text-left">
                Aksi
              </th>
            </tr>
          </thead>

          <tbody>
            {guru.length > 0 ? (
              guru.map((item) => (
                <tr
                  key={item.id}
                  className="border-t"
                >
                  <td className="p-4">
                    {item.nip}
                  </td>

                  <td className="p-4">
                    {item.nama_lengkap}
                  </td>

                  <td className="p-4">
                    {item.username}
                  </td>

                  <td className="p-4">
                    {item.nomor_hp}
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
                  colSpan="5"
                  className="
                    text-center
                    p-6
                    text-gray-500
                  "
                >
                  Tidak ada data guru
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
              max-h-[90vh]
              overflow-y-auto
            "
          >
            <h2 className="text-2xl font-bold mb-4">
              {isEdit
                ? "Edit Guru"
                : "Tambah Guru"}
            </h2>

            {!isEdit && (
              <>
                <input
                  type="text"
                  name="username"
                  placeholder="Username"
                  value={form.username}
                  onChange={handleChange}
                  className="border w-full p-2 rounded mb-3"
                />

                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={form.password}
                  onChange={handleChange}
                  className="border w-full p-2 rounded mb-3"
                />
              </>
            )}

            <input
              type="text"
              name="nip"
              placeholder="NIP"
              value={form.nip}
              onChange={handleChange}
              className="border w-full p-2 rounded mb-3"
            />

            <input
              type="text"
              name="nama_lengkap"
              placeholder="Nama Lengkap"
              value={form.nama_lengkap}
              onChange={handleChange}
              className="border w-full p-2 rounded mb-3"
            />

            <select
              name="jenis_kelamin"
              value={form.jenis_kelamin}
              onChange={handleChange}
              className="border w-full p-2 rounded mb-3"
            >
              <option value="L">
                Laki-laki
              </option>

              <option value="P">
                Perempuan
              </option>
            </select>

            <input
              type="text"
              name="tempat_lahir"
              placeholder="Tempat Lahir"
              value={form.tempat_lahir}
              onChange={handleChange}
              className="border w-full p-2 rounded mb-3"
            />

            <input
              type="date"
              name="tanggal_lahir"
              value={form.tanggal_lahir}
              onChange={handleChange}
              className="border w-full p-2 rounded mb-3"
            />

            <textarea
              name="alamat"
              placeholder="Alamat"
              value={form.alamat}
              onChange={handleChange}
              className="border w-full p-2 rounded mb-3"
            />

            <input
              type="text"
              name="nomor_hp"
              placeholder="Nomor HP"
              value={form.nomor_hp}
              onChange={handleChange}
              className="border w-full p-2 rounded mb-3"
            />

            <input
              type="text"
              name="foto"
              placeholder="URL Foto"
              value={form.foto}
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

export default Guru;
