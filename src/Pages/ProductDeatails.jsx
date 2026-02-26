import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { url } from '../../store'
import { useParams } from 'react-router-dom'

export default function productDeatails() {
  const [proudct,setProudct]=useState({})
  const { id } = useParams()
  useEffect(() => {
    axios.get(url + `/${id}`).then((res) => setProudct(res.data)).catch((err) => console.log(err) )
  }, [id]
  )
  return (
    <div className='w-full h-full flex items-center justify-center'>
      <div className='container flex items-center justify-center'>
        <div><img src={proudct.image} alt="" /></div>
        <div >
          <h1>{proudct.title}</h1>
          <p>{proudct.description}</p>
          <p>{proudct.price}</p>
          <button className='btn btn-success'>buy now</button>
        </div>
      </div>
    </div>
  )
}
