import DashboardLayout from "../../components/layout/DashboardLayout";

function DashboardGuru() {
  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">
          Dashboard Guru
        </h1>

        <p className="text-gray-500 mt-2">
          Selamat datang di Sistem Informasi Akademik SMK
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold mb-2">
            Jadwal Mengajar
          </h2>

          <p className="text-4xl font-bold text-blue-600">
            0
          </p>

          <p className="text-gray-500 mt-2">
            Total jadwal mengajar
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold mb-2">
            Kelas Diampu
          </h2>

          <p className="text-4xl font-bold text-green-600">
            0
          </p>

          <p className="text-gray-500 mt-2">
            Total kelas yang diampu
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold mb-2">
            Mata Pelajaran
          </h2>

          <p className="text-4xl font-bold text-purple-600">
            0
          </p>

          <p className="text-gray-500 mt-2">
            Total mapel yang diajar
          </p>
        </div>

      </div>

      <div className="bg-white rounded-xl shadow p-6 mt-6">
        <h2 className="text-xl font-semibold mb-4">
          Informasi Guru
        </h2>

        <p className="text-gray-600">
          Halaman ini digunakan untuk melihat jadwal
          mengajar, mengelola nilai siswa, absensi,
          dan aktivitas pembelajaran lainnya.
        </p>
      </div>
    </DashboardLayout>
  );
}

export default DashboardGuru;