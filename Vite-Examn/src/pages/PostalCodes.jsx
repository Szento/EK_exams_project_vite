import React, { useState, useEffect } from "react";
function PostalCodes() {
<h1>Postal-Codes</h1>
//need the exact URL,
    fetch("http://localhost:5173/items")
    .then(response => {
        if(!response.ok){
            if(response.status === 404){
                throw new Error("Resourse not found(404");
            } else if(response.statues === 500){
                throw new Error("Server error(500");
            } else{
                throw new Error(`HTTP error! status: ${response.status}`);    
            }
        }
        return response.json();
    })
    .then(data => {
        console.log('Data', data);
    })
    .catch(error => {
        console.error('Error:', error.message);
    });

}

export default PostalCodes;