import React from "react";
import { useState,useEffect } from "react"

const UserInput = () => {
    const[Name,SetName]=useState("");
    useEffect(()=> {
        console.log("changing",Name);
    },[Name])
    return(
        <div>
            <h3>UserInput</h3>
            <input 
            type="type"
            value={Name}
            onChange={(t)=>{SetName(t.target.value)}}
            placeholder="please enter the value"

            />
            <p>welcome {Name}</p>
        </div>
    )
}
export default UserInput
