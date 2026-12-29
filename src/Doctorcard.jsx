import React from 'react'

export default function Doctorcard(props) {
  return (
    <div className="col">
      <div className='card h-100 p-2'>
        <p>Name:{props.doctor.name}</p>
        <p>Age:{props.doctor.age}</p>
        <p>Gender:{props.doctor.gender}</p>
        <p>Salary:{props.doctor.salary}</p>
        <p>Specialization:{props.doctor.specialization}</p>
        <button 
          className='btn btn-danger' 
          onClick={()=>props.deleteDoctor(props.doctor.id)}>
          Delete</button>
      </div>
    </div>
  )
}


// Login.jsx 
// Need to pass data to be 
// api:- https://doc-back1.onrender.com/login -- POST 
// email, password 
// navigation also needed for login 









