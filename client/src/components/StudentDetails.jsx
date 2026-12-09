import React from 'react'

const StudentDetails = ({name,email,age,course})=> {
    return (
        <div className='border-2 border-gray-400 p-4 m-4'>
        <h3>{name}</h3>
        <p>{email}</p>
        <p>"age":{age}</p>
        <p>"course":{course}</p>
        </div>
    )
}

export default StudentDetails
