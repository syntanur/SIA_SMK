import Sidebar from "./Sidebar";
import Navbar from "./Navbar";


function DashboardLayout({ children }) {

  return (

    <div className="flex bg-gray-100 min-h-screen">

      {/* Sidebar */}
      <Sidebar />


      {/* Area kanan */}
      <div className="flex-1 ml-64">

        {/* Navbar */}
        <Navbar />


        {/* Content */}
        <main className="p-6">

          {children}

        </main>

      </div>

    </div>

  );

}

export default DashboardLayout;