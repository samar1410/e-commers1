import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { url } from '../../store'
import { Link } from 'react-router-dom'

export default function ShopPage() {
  const [Proudcts, setProudcts] = useState([])
  useEffect(() => {
    axios.get(url).then((res) => setProudcts(res.data)).catch((err) => console.log(err))
  }, [])
  return (
    <div className='w-full h-full flex flex-col gap-3 items-center'>
      <h1>All Proudcts</h1>
      <div className='container grid grid-cols-3 progress-error'>
        {Proudcts.map((el, index) => (<div key={el.id} className="card bg-base-100 w-96 shadow-sm">
          <figure>
            <img className='w-[180px] h-[180px] object-fill'
              src={el.image}
              alt="Shoes" />
          </figure>
          <div className="card-body">
            <h2 className="card-title">{el.title}</h2>
            <p>{el.description}</p>
            <p>${el.price}</p>
            <div className="card-actions justify-end">
              <button className="btn btn-primary">Buy Now</button>
              <Link className="btn btn-info" to={`/productDeatails/${el.id}`}>see More</Link>

            </div>
          </div>
        </div>))
        }
      </div>
    </div>
  )
}
