const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

require("./config/db");

const authRoutes = require("./modules/auth/auth.routes");
const testRoutes = require("./routes/test.routes");
const jurusanRoutes = require("./modules/jurusan/jurusan.routes");
const kelasRoutes = require("./modules/kelas/kelas.routes");
const siswaRoutes = require("./modules/siswa/siswa.routes");
const guruRoutes = require("./modules/guru/guru.routes");
const mapelRoutes = require("./modules/mapel/mapel.routes");
const jadwalRoutes = require("./modules/jadwal/jadwal.routes");
const absensiRoutes = require("./modules/absensi/absensi.routes")
const sppRoutes = require("./modules/spp/spp.routes");
const pembayaranRoutes = require("./modules/pembayaran/pembayaran.routes");
const pengumumanRoutes = require("./modules/pengumuman/pengumuman.routes");
const ekstrakurikulerRoutes = require("./modules/ekstrakurikuler/ekstrakurikuler.routes");
const nilaiRoutes = require("./modules/nilai/nilai.routes");
const usersRoutes = require("./modules/users/users.routes");
const dashboardRoutes = require("./modules/dashboard/dashboard.routes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/api/auth", authRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/test", testRoutes);
app.use("/api/jurusan", jurusanRoutes);
app.use("/api/kelas", kelasRoutes);
app.use("/api/siswa", siswaRoutes);
app.use("/api/guru", guruRoutes);
app.use("/api/mapel", mapelRoutes);
app.use("/api/jadwal", jadwalRoutes);
app.use("/api/absensi", absensiRoutes);
app.use("/api/spp", sppRoutes);
app.use("/api/pembayaran", pembayaranRoutes);
app.use("/api/pengumuman", pengumumanRoutes);
app.use("/api/ekstrakurikuler", ekstrakurikulerRoutes);
app.use("/api/nilai", nilaiRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "SIA SMK API Running",
  });
});

module.exports = app;