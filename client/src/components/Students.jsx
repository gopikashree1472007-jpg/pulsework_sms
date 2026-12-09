import React, { useEffect } from 'react'
import { useState } from 'react'
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent
} from '../services/StudentApi'

// const allowedDomain="https://jsonplaceholder.typicode.com"

// const api=axios.create({
//   baseURL:allowedDomain
// })
//domain whitelisting
// api.interceptors.request.use((config)=>{
//   const url=new URL(config.url,config.baseURL);

// if(url.origin!==allowedDomain){
//   throw new Error("Request to unallowed domain")
// }
// return config;
// });

function Student() {
  const [students,setStudents]=useState([]);
  const[formData,setformData]=useState({
    name:"",
    email:"",
    department:"",
    age:""
  });

  const[editId,setEmail]=useState(null)

  const fetchStudents=async()=>{
    try{
      const response=await getStudents();
      setStudents(data);
    }catch(error){
      consol.log("Error fetching students:",error);
    }
  };

  useEffect(() =>{
    fetchStudents();
  },[]);

  // HANDLE INPUT CHANGES
  const handleChange=(e) =>{
    setformData({
      ...formData,
      [e.target.name]:e.target.value
    });
  };

  const handleSubmit = async(e)=>{
    e.preventdefault();

    try{
      const studentData=
      {
        ...formData,
        age: Number(formData.age)
      };
      if(editId){
        await updateStudent(editId,studentData);
        alert("Student updated successfully");
      }else{
        await addStudent(studentData);
        alert("Student Added Successfully");
      }

      setformData({
        name:"",
        email:"",
        department:"",
        age:""
      });

      setEditId(null);
      fetchStudents();

    }
    catch(Error){
      console.log(error);
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  const handleCancel=()=>{
    setEditId(null);

    setformData({
       name:"",
        email:"",
        department:"",
        age:""
    });
  };

  const handleEdit = (student)=>{
    setformData({
      name:student.name,
        email:student.email,
        department:student.department,
        age:student.age
    });
    setEditId(student._id);
  };

  const handleDelete = async(id) =>{
    try{
      await deleteStudent(id);
      alert("Student deleted successfully");
      fetchStudents();
    }
    catch(error){
      console.log(error);
      alert("Error deleting student");
  
    }
  };


 return(
  <div style={{padding:"30px"}} >
    <h1>Student Management System</h1>
    <h2>
      {editId ? "Update Student" : "Add Student"}
    </h2>

    <form onSubmit={handleSubmit}>
      <input 
        type="text"
        name="name"
        placeholder='enter name'
        value={formData.name}
        onChange={handleChange}
        required
        />
        <br></br>
        <input 
        type="text"
        name="email"
        placeholder='enter email'
        value={formData.email}
        onChange={handleChange}
        required
        />
        <br></br>
        <input 
        type="text"
        name="department"
        placeholder='enter department'
        value={formData.department}
        onChange={handleChange}
        required
        />
        <br></br>
        <input 
        type="text"
        name="age"
        placeholder='enter age'
        value={formData.age}
        onChange={handleChange}
        min="18"
        max="50"
        required
        />
        <br></br>

        <button type="submit">
          {editId ? "update Student": "Add Student"}
        </button>

        {editId && (
          <button
            type="button"
            onClick={handleCancel}>
              Cancel
            </button>
        )}
    </form>
    <hr/>

    <h2>
      Student List
    </h2>
    <table border="1" cellPadding="10">
      <thead>
        <tr>
          <th>Name</th>
          <th>email</th>
          <th>department</th>
          <th>age</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {students.map((student)=>(
          <tr key ={student._id}>
            <td>{student.name}</td>
            <td>{student.email}</td>
            <td>{student.department}</td>
            <td>{student.age}</td>
            <td>
              <button onClick={()=> handleEdit(student)} >
                Edit
              </button>
              <button onClick={()=> handleDelete(student._id)} >
                Delete
              </button>
            </td>

          </tr>
        ))}
      </tbody>
    </table>

  </div>
);
}

export default Student;