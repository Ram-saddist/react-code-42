import React, { useEffect,useState } from "react";
import axios from "axios";
import Doctorcard from "./Doctorcard";
export default function Home() {
    const [doctors,setDoctors]=useState([])
    useEffect(() => { getDoctors() }, []);
    async function getDoctors(){
        await axios.get("https://doc-back1.onrender.com/doctors")
            .then(res=>setDoctors(res.data))
            .catch(err=>console.log(err))
    }

    function deleteDoctor(id){
        console.log(id)
        axios.delete(`https://doc-back1.onrender.com/doctors/${id}`)
            .then(res=>{
                console.log(res)
                if(res.status===200){
                    alert("Doctor deleted succesfully")
                    getDoctors()
                }
            })
            .catch(err=>{
               if(err.status===404){
                alert("Internal server error at the time of delete")
               }
            })
    }
    return (
        <div className="container mt-3"> 
        <div className="mb-3">
            <h1>Doctor details</h1>
        </div>
            <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-2">
                {
                    doctors.map((i)=>(
                        <Doctorcard 
                            key={i.id} 
                            doctor={i} 
                            deleteDoctor={deleteDoctor}/>
                    ))
                }
            </div>
        </div>
    );
}


