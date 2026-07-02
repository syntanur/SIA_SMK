import { useEffect,  useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import api from "../../lib/api";

function SPP() {
  const [spp, setSPP] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const [form, setForm] = useState({
    tahun_ajaran: "",
    nominal: "",
    status: "Aktif",
  });

  const getSPP = async () => {
    try {
      const response = await api.get("/spp");

      setSPP(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getSPP();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setForm({
      tahun_ajaran: "",
      nominal: "",
      status: "Aktif",
    });

    setSelectedId(null);
    setIsEdit(false);
  };

  const handleSubmit = async () => {
    try {
      if (isEdit) {
        await api.put(
          `/spp/${selectedId}`,
          form
        );

        alert("SPP berhasil diupdate");
      } else {
        await api.post(
          "/spp",
          form
        );

        alert("SPP berhasil ditambahkan");
      }

      setShowModal(false);

      resetForm();

      getSPP();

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
      tahun_ajaran: item.tahun_ajaran,
      nominal: item.nominal,
      status: item.status,
    });

    setShowModal(true);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Yakin ingin menghapus data SPP?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/spp/${id}`);

      alert("SPP berhasil dihapus");

      getSPP();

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
          Data SPP
        </h1>

        <p className="text-gray-500 mt-2">
          Kelola data SPP sekolah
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
          + Tambah SPP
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
                Tahun Ajaran
              </th>

              <th className="p-4 text-left">
                Nominal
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
            {spp.length > 0 ? (
              spp.map((item) => (
                <tr
                  key={item.id}
                  className="border-t"
                >
                  <td className="p-4">
                    {item.tahun_ajaran}
                  </td>

                  <td className="p-4">
                    Rp{" "}
                    {Number(
                      item.nominal
                    ).toLocaleString("id-ID")}
                  </td>

                  <td className="p-4">
                    <span
                      className={`
                        px-3 py-1 rounded-full text-white text-sm
                        ${
                          item.status === "Aktif"
                            ? "bg-green-600"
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
                  Tidak ada data SPP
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
                ? "Edit SPP"
                : "Tambah SPP"}
            </h2>

            <input
              type="text"
              name="tahun_ajaran"
              placeholder="2026/2027"
              value={form.tahun_ajaran}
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
              type="number"
              name="nominal"
              placeholder="Nominal SPP"
              value={form.nominal}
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
              name="status"
              value={form.status}
              onChange={handleChange}
              className="
                border
                w-full
                p-2
                rounded
                mb-4
              "
            >
              <option value="Aktif">
                Aktif
              </option>

              <option value="Nonaktif">
                Nonaktif
              </option>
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

export default SPP;

