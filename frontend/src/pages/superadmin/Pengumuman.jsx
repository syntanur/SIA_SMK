import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import api from "../../lib/api";

function Pengumuman() {

const [pengumuman, setPengumuman] = useState([]);

const [showModal, setShowModal] = useState(false);

const [isEdit, setIsEdit] = useState(false);

const [selectedId, setSelectedId] = useState(null);

const [form, setForm] = useState({
judul: "",
isi: "",
tanggal_publish: "",
});

useEffect(() => {
getPengumuman();
}, []);

const getPengumuman = async () => {
try {


  const response = await api.get(
    "/pengumuman"
  );

  setPengumuman(
    response.data.data
  );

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
judul: "",
isi: "",
tanggal_publish: "",
});


setSelectedId(null);

setIsEdit(false);


};

const handleSubmit = async () => {
try {


  if (isEdit) {

    await api.put(
      `/pengumuman/${selectedId}`,
      form
    );

    alert(
      "Pengumuman berhasil diperbarui"
    );

  } else {

    await api.post(
      "/pengumuman",
      form
    );

    alert(
      "Pengumuman berhasil ditambahkan"
    );

  }

  setShowModal(false);

  resetForm();

  getPengumuman();

} catch (error) {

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
  judul: item.judul,
  isi: item.isi,
  tanggal_publish:
    item.tanggal_publish?.split("T")[0],
});

setShowModal(true);


};

const handleDelete = async (id) => {


const confirmDelete =
  window.confirm(
    "Yakin ingin menghapus pengumuman?"
  );

if (!confirmDelete) return;

try {

  await api.delete(
    `/pengumuman/${id}`
  );

  alert(
    "Pengumuman berhasil dihapus"
  );

  getPengumuman();

} catch (error) {

  alert(
    error.response?.data?.message ||
    "Gagal menghapus data"
  );

}


};

return ( <DashboardLayout>


  <div className="mb-6">

    <h1 className="text-3xl font-bold">
      Pengumuman
    </h1>

    <p className="text-gray-500 mt-2">
      Kelola pengumuman sekolah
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
      + Tambah Pengumuman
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
            Judul
          </th>

          <th className="p-4 text-left">
            Isi
          </th>

          <th className="p-4 text-left">
            Tanggal Publish
          </th>

          <th className="p-4 text-left">
            Aksi
          </th>

        </tr>

      </thead>

      <tbody>

        {pengumuman.length > 0 ? (

          pengumuman.map((item) => (

            <tr
              key={item.id}
              className="border-t"
            >

              <td className="p-4">
                {item.judul}
              </td>

              <td className="p-4">
                {item.isi}
              </td>

              <td className="p-4">
                {
                  item.tanggal_publish?.split("T")[0]
                }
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
              colSpan="4"
              className="
                text-center
                p-6
                text-gray-500
              "
            >
              Tidak ada data pengumuman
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
            ? "Edit Pengumuman"
            : "Tambah Pengumuman"}

        </h2>

        <input
          type="text"
          name="judul"
          placeholder="Judul Pengumuman"
          value={form.judul}
          onChange={handleChange}
          className="
            border
            w-full
            p-2
            rounded
            mb-3
          "
        />

        <textarea
          name="isi"
          placeholder="Isi Pengumuman"
          value={form.isi}
          onChange={handleChange}
          rows="5"
          className="
            border
            w-full
            p-2
            rounded
            mb-3
          "
        />

        <input
          type="date"
          name="tanggal_publish"
          value={form.tanggal_publish}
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

export default Pengumuman;
