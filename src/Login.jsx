import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate=useNavigate()
  function handleLogin(e) {
    e.preventDefault()
    console.log(e)
    console.log(email, password);
    axios.post("https://doc-back1.onrender.com/login",{email,password})
        .then(res=>{
            console.log(res)
            if(res.status===200){
                alert(res.data.message)
                localStorage.setItem("token",res.data.patient.email)
                navigate("/")
            }
        })
        .catch(err=>{
            console.log(err?.response?.data?.message)
            alert(err.response?.data?.message)
        })
  }
  return (
    <div>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          name="email"
          placeholder="Enter email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <input
          type="text"
          name="password"
          placeholder="Enter password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <button>submit</button>
      </form>
    </div>
  );
}
