import React from 'react'
import { useNavigate } from 'react-router-dom'

const Product = () => {
  const navigate=useNavigate();

  const handleNavigate=(name)=>{
         navigate(`/product/detail/${name}`)
  }
  return (
    <div>
      <h1 className='text-4xl font-thin mb-5'>Products</h1>
      <div className='mb-10'>
        <h2 className='text-3xl font-thin mb-3'>Product-1</h2>
        <button onClick={()=>handleNavigate("Product-1")}  className='bg-white text-black px-4 py-2 rounded x'>See Details</button>
      </div>
      <div className='mb-10'>
        <h2 className='text-3xl font-thin mb-3'>Product-2</h2>
        <button onClick={()=>handleNavigate("Product-2")}  className='bg-white text-black px-4 py-2 rounded x'>See Details</button>
      </div>
      <div className='mb-10'>
        <h2 className='text-3xl font-thin mb-3'>Product-3</h2>
        <button onClick={()=>handleNavigate("Product-3")} className='bg-white text-black px-4 py-2 rounded x'>See Details</button>
      </div>
    </div>
  )
}

export default Product