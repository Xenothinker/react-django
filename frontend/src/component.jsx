import React,{useState,useEffect, useRef} from "react";
import "./index.css"
function MyComponent(){
    const [message, setMessage] =useState('');
    const urlRef =useRef('http://127.0.0.1:8000/api/hello/');


    async function getMessage(url) {
        try {
            const response = await fetch(url);
            const data = await response.json(); 
            setMessage(data.message)
        } catch (error) {
            console.log(error);
            
        } 
    };
    useEffect(()=>{
        getMessage(urlRef.current)
    },[]);



    return(
        <>
        <div>
            {
                message
            }
        </div>
        </>
    );
}
export default MyComponent;