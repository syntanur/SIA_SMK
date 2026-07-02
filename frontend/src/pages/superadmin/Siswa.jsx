import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import api from "../../lib/api";

function Siswa() {
  const [siswa, setSiswa] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const [form, setForm] = useState({
    username: "",
    password: "",
    nis: "",
    nisn: "",
    nama_lengkap: "",
    kelas_id: "",
    jenis_kelamin: "L",
    tanggal_lahir: "",
  });

  const getData = async () => {
    try {
      const response = await api.get("/siswa");
      setSiswa(response.data.data);
    } catch (error) {
      console.error("Gagal mengambil data siswa:", error);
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

  const handleSubmit = async () => {
    try {
      if (isEdit) {
        await api.put(
          `/siswa/${selectedId}`,
          form
        );

        alert("Data berhasil diupdate");
      } else {
        await api.post(
          "/siswa",
          form
        );

        alert("Data berhasil ditambahkan");
      }

      setShowModal(false);

      setForm({
        username: "",
        password: "",
        nis: "",
        nisn: "",
        nama_lengkap: "",
        kelas_id: "",
        jenis_kelamin: "L",
        tanggal_lahir: "",
      });

      getData();

    } catch (error) {

      console.log(error);

      console.log(
        "RESPONSE:",
        error.response?.data
      );

      alert(
        JSON.stringify(
          error.response?.data,
          null,
          2
        )
      );
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Yakin ingin menghapus siswa?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/siswa/${id}`);

      alert("Data berhasil dihapus");

      getData();

    } catch (error) {
      console.error(error);

      alert("Gagal menghapus data");
    }
  };

  const handleEdit = (item) => {

    setIsEdit(true);

    setSelectedId(item.id);

    setForm({
      username: item.username || "",
      password: "",
      nis: item.nis || "",
      nisn: item.nisn || "",
      nama_lengkap: item.nama_lengkap || "",
      kelas_id: item.kelas_id || "",
      jenis_kelamin: item.jenis_kelamin || "L",
      tanggal_lahir: item.tanggal_lahir || "",
    });

    setShowModal(true);
  };

  return (
    <DashboardLayout>

      <div className="mb-6">
        <h1 className="text-3xl font-bold">
          Data Siswa
        </h1>

        <p className="text-gray-500 mt-2">
          Kelola seluruh data siswa
        </p>
      </div>

      <div className="flex justify-between items-center mb-4">

        <input
          type="text"
          placeholder="Cari siswa..."
          className="border rounded-lg px-4 py-2 w-72"
        />

        <button
          onClick={() => {

            setIsEdit(false);

            setSelectedId(null);

            setForm({
              username: "",
              password: "",
              nis: "",
              nisn: "",
              nama_lengkap: "",
              kelas_id: "",
              jenis_kelamin: "L",
              tanggal_lahir: "",
            });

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
          + Tambah Siswa
        </button>

      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100 text-left">

            <tr>
              <th className="p-4">NISN</th>
              <th className="p-4">Nama Siswa</th>
              <th className="p-4">Kelas</th>
              <th className="p-4">Jurusan</th>
              <th className="p-4">Aksi</th>
            </tr>

          </thead>

          <tbody>

            {siswa.length > 0 ? (

              siswa.map((item) => (

                <tr
                  key={item.id}
                  className="border-t"
                >
                  <td className="p-4">
                    {item.nisn}
                  </td>

                  <td className="p-4">
                    {item.nama_lengkap}
                  </td>

                  <td className="p-4">
                    {item.nama_kelas}
                  </td>

                  <td className="p-4">
                    {item.nama_jurusan}
                  </td>

                  <td className="p-4">

                    <button
                      onClick={() => handleEdit(item)}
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
                  Tidak ada data siswa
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
              p-6
              rounded-xl
              w-[500px]
            "
          >

            <h2 className="text-2xl font-bold mb-4">
              {isEdit
                ? "Edit Siswa"
                : "Tambah Siswa"}
            </h2>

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

            <input
              type="text"
              name="nis"
              placeholder="NIS"
              value={form.nis}
              onChange={handleChange}
              className="border w-full p-2 rounded mb-3"
            />

            <input
              type="text"
              name="nisn"
              placeholder="NISN"
              value={form.nisn}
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

            <input
              type="number"
              name="kelas_id"
              placeholder="ID Kelas"
              value={form.kelas_id}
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
              type="date"
              name="tanggal_lahir"
              value={form.tanggal_lahir}
              onChange={handleChange}
              className="border w-full p-2 rounded mb-4"
            />

            <div className="flex justify-end gap-2">

              <button
                onClick={() => {
                  setShowModal(false);
                }}
                className="
                  px-4
                  py-2
                  bg-gray-500
                  text-white
                  rounded
                "
              >
                Batal
              </button>

              <button
                onClick={handleSubmit}
                className="
                  px-4
                  py-2
                  bg-blue-600
                  text-white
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

export default Siswa;