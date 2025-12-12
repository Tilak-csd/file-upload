import React, { useState } from 'react'

export default function App() {
  const [image, setImage] = useState(null)

  const handleupload = async ()=>{
    if(!image){
      alert("Please select image fist!!")
    }
    const formData = new FormData()
    formData.append("image", image)

    try {
      
    } catch (error) {
      
    }
  }
  
  return (
    <div>
      <h1>Image Upload</h1>
      <input type="file" accept='image/*' onChange={(e)=> setImage(e.target.files[0])}/> <br /><br />
      {image && 
      <div style={{width:"5rem", height:"5rem"}}>
        <img src={URL.createObjectURL(image)} style={{width:"100%", height:"100%"}} alt="" />
        </div>
      }
      <button onClick={handleupload}>Upload</button>
    </div>
  )
}
