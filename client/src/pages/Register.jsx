import {useState} from "react";
import {registerStudent} from "../services/studentApi";

function Register(){
    const [form,setForm]=useState({
        name:"",
        email:"",
        department:"",
        age:""
    });

    const handleChange=(e)=>{
        setForm({
            ...form,
            [e.target.name]:e.target.value
        });
    };

    const handleSubmit=async(e)=>{
        e.preventDefault();

        try {
            await registerStudent(form);
            alert("Student registered successfully");
        }catch(error){
            alert(error.response?.data?.message || "Registration failed");
        }
};
    return(
        <div>
            <h2> Student Registeration</h2>
            <form onSubmit={handleSubmit}>
                <input
                    name="name"
                    placeholder="Name"
                    onChange={handleChange} required
                />
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    onChange={handleChange} required
                />
                <input
                    name="department"
                    placeholder="Department"
                    onChange={handleChange} required
                />
                <input
                    type="number"
                    name="age"
                    placeholder="Age"
                    
                    onChange={handleChange} required
                />
                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange} required
                />

                <button type="submit">Register</button>
            </form>

        </div>
    );
}

export default Register;