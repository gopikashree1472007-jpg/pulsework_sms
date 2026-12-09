import React from 'react'
import StudentCard from '../components/StudentCard'
import StudentForm from '../components/Studentform'
import StudentDetails from '../components/StudentDetails'
import {useEffect,useState} from 'react'
import socket from '../services/socket'


function DashBoard(){
  // const [students,setStudents]=useState([]);

  // useEffect(()=>{
  //   document.title="Student count"+students.length

  // },[students])
  // const addStudent=(student)=>{
  //   setStudents([...students,student])
  // }
  
  useEffect(() => {
    // Connect to backend
    socket.on("connect", ()=> {
      console.log("Connected to server:", socket.id)
    });

    // Check connection error
    socket.on("connect_error", (error) => {
      console.log("Connection error:", error.message);
    });

    // Cleanup when component closes
    return () => {
      socket.off("connect");
      socket.off("connect_error");
    };
  },[]);

  return (
    // <div className="flex-1 bg-gray-100 p-6">
    //     <h2 className="mb-5 text-2xl font-bold">
    //         Dashboard
    //     </h2>
    //      <div className ="grid grid-cols-3 shadow">
    //       <StudentCard 
    //       Name="Dharsh"
    //       Rollno="09"
    //       />
    //       <StudentCard 
    //       Name="sara"
    //       Rollno="02"
    //       />

    //       <StudentCard 
    //       Name="Sandy"
    //       Rollno="01"
    //       />
    //      <Button>Add student</Button>
    //      </div>
         
    // </div>
    // <>
    // <h1>DashBoard</h1>
    // <p>Students count:{students.length}</p>
    // <StudentForm addOn={addStudent}/>
    // <>
    // {students.map((s,index)=>(
    //   <StudentDetails key={index} {...s}/>
    // )
    // )}
    // </>
    // </>
    <div>
      <h1>Student Dashboard</h1>
      <p>Welcome to Student Management System!!</p>
      <p>Check the browser console for Socket.IO connection</p>
    </div>
  );
}

export default DashBoard