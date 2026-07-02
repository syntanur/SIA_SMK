import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import api from "../../lib/api";

function Nilai() {

const [nilai, setNilai] = useState([]);
const [siswa, setSiswa] = useState([]);
const [mapel, setMapel] = useState([]);
const [guru, setGuru] = useState([]);

const [showModal, setShowModal] = useState(false);
const [isEdit, setIsEdit] = useState(false);
const [selectedId, setSelectedId] = useState(null);

const [form, setForm] = useState({
siswa_id: "",
mapel_id: "",
guru_id: "",
nilai_tugas: "",
nilai_uts: "",
nilai_uas: "",
semester: "",
tahun_ajaran: "",
});

useEffect(() => {
getNilai();
getSiswa();
getMapel();
getGuru();
}, []);

const getNilai = async () => {
const res = await api.get("/nilai");
setNilai(res.data.data);
};

const getSiswa = async () => {
const res = await api.get("/siswa");
setSiswa(res.data.data);
};

const getMapel = async () => {
const res = await api.get("/mapel");
setMapel(res.data.data);
};

const getGuru = async () => {
const res = await api.get("/guru");
setGuru(res.data.data);
};

const handleChange = (e) => {
setForm({
...form,
[e.target.name]: e.target.value,
});
};

const resetForm = () => {
setForm({
siswa_id: "",
mapel_id: "",
guru_id: "",
nilai_tugas: "",
nilai_uts: "",
nilai_uas: "",
semester: "",
tahun_ajaran: "",
});


setSelectedId(null);
setIsEdit(false);


};

const handleSubmit = async () => {
try {


  if (isEdit) {
    await api.put(
      `/nilai/${selectedId}`,
      form
    );
  } else {
    await api.post(
      "/nilai",
      form
    );
  }

  alert("Data berhasil disimpan");

  setShowModal(false);

  getNilai();

  resetForm();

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
  siswa_id: item.siswa_id,
  mapel_id: item.mapel_id,
  guru_id: item.guru_id,
  nilai_tugas: item.nilai_tugas,
  nilai_uts: item.nilai_uts,
  nilai_uas: item.nilai_uas,
  semester: item.semester,
  tahun_ajaran: item.tahun_ajaran,
});

setShowModal(true);


};

const handleDelete = async (id) => {


if (!window.confirm("Yakin hapus data?"))
  return;

await api.delete(`/nilai/${id}`);

getNilai();


};

return ( <DashboardLayout>


  <div className="flex justify-between mb-5">

    <h1 className="text-3xl font-bold">
      Data Nilai
    </h1>

    <button
      onClick={() => {
        resetForm();
        setShowModal(true);
      }}
      className="bg-blue-600 text-white px-4 py-2 rounded"
    >
      + Tambah Nilai
    </button>

  </div>

  <div className="bg-white rounded-xl shadow overflow-hidden">

    <table className="w-full">

      <thead className="bg-gray-100">

        <tr>
          <th className="p-3">Siswa</th>
          <th className="p-3">Mapel</th>
          <th className="p-3">Guru</th>
          <th className="p-3">Tugas</th>
          <th className="p-3">UTS</th>
          <th className="p-3">UAS</th>
          <th className="p-3">Akhir</th>
          <th className="p-3">Aksi</th>
        </tr>

      </thead>

      <tbody>

        {nilai.map((item) => (

          <tr
            key={item.id}
            className="border-t"
          >

            <td className="p-3">
              {item.nama_siswa}
            </td>

            <td className="p-3">
              {item.nama_mapel}
            </td>

            <td className="p-3">
              {item.nama_guru}
            </td>

            <td className="p-3">
              {item.nilai_tugas}
            </td>

            <td className="p-3">
              {item.nilai_uts}
            </td>

            <td className="p-3">
              {item.nilai_uas}
            </td>

            <td className="p-3 font-bold">
              {item.nilai_akhir}
            </td>

            <td className="p-3">

              <button
                onClick={() => handleEdit(item)}
                className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(item.id)}
                className="bg-red-600 text-white px-3 py-1 rounded"
              >
                Hapus
              </button>

            </td>

          </tr>

        ))}

      </tbody>

    </table>

  </div>

  {showModal && (

    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

      <div className="bg-white w-[600px] p-6 rounded-xl">

        <h2 className="text-2xl font-bold mb-4">

          {isEdit
            ? "Edit Nilai"
            : "Tambah Nilai"}

        </h2>

        <select
          name="siswa_id"
          value={form.siswa_id}
          onChange={handleChange}
          className="border w-full p-2 rounded mb-3"
        >
          <option value="">Pilih Siswa</option>

          {siswa.map((item) => (
            <option
              key={item.id}
              value={item.id}
            >
              {item.nama_lengkap}
            </option>
          ))}
        </select>

        <select
          name="mapel_id"
          value={form.mapel_id}
          onChange={handleChange}
          className="border w-full p-2 rounded mb-3"
        >
          <option value="">Pilih Mapel</option>

          {mapel.map((item) => (
            <option
              key={item.id}
              value={item.id}
            >
              {item.nama_mapel}
            </option>
          ))}
        </select>

        <select
          name="guru_id"
          value={form.guru_id}
          onChange={handleChange}
          className="border w-full p-2 rounded mb-3"
        >
          <option value="">Pilih Guru</option>

          {guru.map((item) => (
            <option
              key={item.id}
              value={item.id}
            >
              {item.nama_lengkap}
            </option>
          ))}
        </select>

        <input
          type="number"
          name="nilai_tugas"
          placeholder="Nilai Tugas"
          value={form.nilai_tugas}
          onChange={handleChange}
          className="border w-full p-2 rounded mb-3"
        />

        <input
          type="number"
          name="nilai_uts"
          placeholder="Nilai UTS"
          value={form.nilai_uts}
          onChange={handleChange}
          className="border w-full p-2 rounded mb-3"
        />

        <input
          type="number"
          name="nilai_uas"
          placeholder="Nilai UAS"
          value={form.nilai_uas}
          onChange={handleChange}
          className="border w-full p-2 rounded mb-3"
        />

        <input
          type="text"
          name="semester"
          placeholder="Semester"
          value={form.semester}
          onChange={handleChange}
          className="border w-full p-2 rounded mb-3"
        />

        <input
          type="text"
          name="tahun_ajaran"
          placeholder="2026/2027"
          value={form.tahun_ajaran}
          onChange={handleChange}
          className="border w-full p-2 rounded mb-4"
        />

        <div className="flex justify-end gap-2">

          <button
            onClick={() => setShowModal(false)}
            className="bg-gray-500 text-white px-4 py-2 rounded"
          >
            Batal
          </button>

          <button
            onClick={handleSubmit}
            className="bg-blue-600 text-white px-4 py-2 rounded"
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

export default Nilai;
