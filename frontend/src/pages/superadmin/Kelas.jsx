import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import api from "../../lib/api";

function Kelas() {
const [kelas, setKelas] = useState([]);
const [jurusan, setJurusan] = useState([]);

const [showModal, setShowModal] = useState(false);
const [isEdit, setIsEdit] = useState(false);
const [selectedId, setSelectedId] = useState(null);

const [form, setForm] = useState({
nama_kelas: "",
tingkat: "X",
jurusan_id: "",
});

const getKelas = async () => {
try {
const response = await api.get("/kelas");


  setKelas(response.data.data);
} catch (error) {
  console.error(error);
}


};

const getJurusan = async () => {
try {
const response = await api.get("/jurusan");


  setJurusan(response.data.data);
} catch (error) {
  console.error(error);
}


};

useEffect(() => {
getKelas();
getJurusan();
}, []);

const handleChange = (e) => {
setForm({
...form,
[e.target.name]: e.target.value,
});
};

const resetForm = () => {
setForm({
nama_kelas: "",
tingkat: "X",
jurusan_id: "",
});


setSelectedId(null);
setIsEdit(false);


};

const handleSubmit = async () => {
try {
if (isEdit) {
await api.put(`/kelas/${selectedId}`, form);


    alert("Data kelas berhasil diupdate");
  } else {
    await api.post("/kelas", form);

    alert("Data kelas berhasil ditambahkan");
  }

  setShowModal(false);

  resetForm();

  getKelas();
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
  nama_kelas: item.nama_kelas,
  tingkat: item.tingkat,
  jurusan_id: item.jurusan_id || "",
});

setShowModal(true);


};

const handleDelete = async (id) => {
const confirmDelete = window.confirm(
"Yakin ingin menghapus kelas?"
);


if (!confirmDelete) return;

try {
  await api.delete(`/kelas/${id}`);

  alert("Data kelas berhasil dihapus");

  getKelas();
} catch (error) {
  console.error(error);

  alert(
    error.response?.data?.message ||
      "Gagal menghapus data"
  );
}


};

return ( <DashboardLayout> <div className="mb-6"> <h1 className="text-3xl font-bold">
Data Kelas </h1>


    <p className="text-gray-500 mt-2">
      Kelola seluruh data kelas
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
      + Tambah Kelas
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
            Nama Kelas
          </th>

          <th className="p-4 text-left">
            Tingkat
          </th>

          <th className="p-4 text-left">
            Jurusan
          </th>

          <th className="p-4 text-left">
            Aksi
          </th>
        </tr>
      </thead>

      <tbody>
        {kelas.length > 0 ? (
          kelas.map((item) => (
            <tr
              key={item.id}
              className="border-t"
            >
              <td className="p-4">
                {item.nama_kelas}
              </td>

              <td className="p-4">
                {item.tingkat}
              </td>

              <td className="p-4">
                {item.nama_jurusan}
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
              colSpan="4"
              className="
                text-center
                p-6
                text-gray-500
              "
            >
              Tidak ada data kelas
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
            ? "Edit Kelas"
            : "Tambah Kelas"}
        </h2>

        <input
          type="text"
          name="nama_kelas"
          placeholder="Nama Kelas"
          value={form.nama_kelas}
          onChange={handleChange}
          className="
            border
            w-full
            p-2
            rounded
            mb-3
          "
        />

        <select
          name="tingkat"
          value={form.tingkat}
          onChange={handleChange}
          className="
            border
            w-full
            p-2
            rounded
            mb-3
          "
        >
          <option value="X">X</option>
          <option value="XI">XI</option>
          <option value="XII">XII</option>
        </select>

        <select
          name="jurusan_id"
          value={form.jurusan_id}
          onChange={handleChange}
          className="
            border
            w-full
            p-2
            rounded
            mb-4
          "
        >
          <option value="">
            Pilih Jurusan
          </option>

          {jurusan.map((j) => (
            <option
              key={j.id}
              value={j.id}
            >
              {j.nama_jurusan}
            </option>
          ))}
        </select>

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

export default Kelas;
