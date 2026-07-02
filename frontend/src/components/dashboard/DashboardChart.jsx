import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";


function DashboardChart({ data }) {

  return (

    <div className="bg-white p-6 rounded-xl shadow mt-8">

      <h2 className="text-xl font-bold mb-4">
        Statistik Akademik
      </h2>


      <div className="w-full h-80">

        <ResponsiveContainer width="100%" height="100%">

          <BarChart data={data}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip />

            <Bar dataKey="value" fill="#3b82f6" />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>

  );

}

export default DashboardChart;