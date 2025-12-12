import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function App() {
  const [avatar, setAvatar] = useState(null)
  const [allavatar, setAllAvatar] = useState([])
  const [refresh, setRefresh] = useState(0)

  useEffect(() => {
    const fetchImage = async () => {
      const res = await axios.get("http://localhost:5000/images")
      setAllAvatar(res.data)
    }
    fetchImage()
  }, [refresh])


  const handleupload = async () => {
    if (!avatar) {
      alert("Please select image fist!!")
    }
    const formData = new FormData()
    formData.append("avatar", avatar)

    try {
      const res = await axios.post("http://localhost:5000/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      })
      console.log(res.data);
      alert("Image upload")
      setRefresh(prev => prev + 1)
      setAvatar(null)

    }
    catch (error) {
      alert("error in uploading the file")
      console.error("error", error)
    }
  }





  return (
    <div>
      <h1>Image Upload</h1>
      <input type="file" accept='image/*' onChange={(e) => setAvatar(e.target.files[0])} /> <br /><br />
      {avatar &&
        <div style={{ width: "5rem", height: "5rem" }}>
          <img src={URL.createObjectURL(avatar)} style={{ width: "100%", height: "100%" }} alt="" />
        </div>
      }
      <button onClick={handleupload}>Upload</button>

      <div>
        {allavatar.map((image, idx) => {
          return <img src={`http://localhost:5000/uploads/${image.path}`} key={idx} style={{ width: "5rem", height: "5rem" }} />
        })}
      </div>
    </div>
  )
}
