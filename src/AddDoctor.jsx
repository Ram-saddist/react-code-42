import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
export default function AddDoctor() {
    const [name, setName] = useState("")
    const [salary, setSalary] = useState("")
    const [gender, setGender] = useState("")
    const [age, setAge] = useState("")
    const [specialization, setSpecialization] = useState("")
    const navigate=useNavigate()
    function handleSubmit() {
        let newDoctor={name,age,gender,salary,specialization}
        console.log(newDoctor)
        axios.post("https://doc-back1.onrender.com/doctors",newDoctor)
            .then((res)=>{
                console.log(res)
                if(res.status===201){
                    alert("Doctor added successfully")
                    setAge("")
                    setName("")
                    setGender("")
                    setSalary("");setSpecialization("")
                    navigate("/")
                }
            })
    }

    return (
    <div className='container d-flex justify-content-center '>
        <div className='col-12 col-md-6'>
            <div className="mb-2">
                <label for="exampleInputEmail1" class="form-label">Name</label> <br />
                <input type="text" className='form-control' placeholder='enter doctor name' name="name" onChange={(e) => setName(e.target.value)} value={name} />
            </div>
            <div className="mb-2">
                <label for="exampleInputEmail1" class="form-label">Salary</label><br />
                <input type="text" className='form-control' placeholder='enter doctor salary' name="salary" onChange={(e) => setSalary(e.target.value)} value={salary} />
            </div>
            <div className="mb-2">
                <label for="exampleInputEmail1" class="form-label">Gender</label><br />
                <input type="text" className='form-control' placeholder='enter doctor gender' name="gender" onChange={(e) => setGender(e.target.value)} value={gender}/>
            </div>
            <div className="mb-2">
                <label for="exampleInputEmail1" class="form-label">Age</label><br />
                <input type="text" className='form-control' placeholder='enter doctor age' name="age" onChange={(e) => setAge(e.target.value)} value={age}/>
            </div>
            <div className="mb-3">
                <label for="exampleInputEmail1" class="form-label">Specialization</label><br />
                <input type="text" className='form-control' placeholder='enter doctor specialization' name="specialization" onChange={(e) => setSpecialization(e.target.value)} value={specialization}/>
            </div>
            <div className='d-grid'>
            <button className='btn btn-success'onClick={handleSubmit}>submit</button>
            </div>
        </div>
</div>

    )
}
