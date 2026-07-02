import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../lib/api";
import useAuth from "../../hooks/useAuth";

function Login() {

const navigate = useNavigate();
const { login } = useAuth();

const [form, setForm] = useState({
    username: "",
    password: "",
});


const handleChange = (e) => {
    setForm({
    ...form,
    [e.target.name]: e.target.value,
    });
};


const handleLogin = async (e) => {
    e.preventDefault();

    try {

    const response = await api.post(
        "/auth/login",
        form
    );


   const data = response.data.data;

login(
  data.user,
  data.token
);


   const role = response.data.data.user.role_id;
   console.log("Login sebagai role:", role);
if (role === 1) {
  navigate("/superadmin");
} else if (role === 2) {
  navigate("/akademik");
} else if (role === 3) {
  navigate("/keuangan");
} else if (role === 4) {
  navigate("/guru");
} else if (role === 5) {
  navigate("/siswa");
} else {
  navigate("/login");
}


    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Login gagal"
      );

    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded shadow w-96"
      >

        <h1 className="text-3xl font-bold text-center mb-6">
          Login SIA SMK
        </h1>


        <input
          type="text"
          name="username"
          placeholder="Username"
          className="w-full border p-2 mb-3"
          onChange={handleChange}
        />


        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full border p-2 mb-5"
          onChange={handleChange}
        />


        <button
          className="w-full bg-blue-600 text-white p-2 rounded"
        >
          Login
        </button>

      </form>

    </div>
  );
}

export default Login;