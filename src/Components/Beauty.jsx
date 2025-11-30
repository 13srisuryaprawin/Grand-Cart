import { useState,useEffect } from 'react'


function Beauty({cartproducts,setCartproducts}) {
const [beauty ,setBeauty] =useState([])


const addcart=(Product)=>{
  setCartproducts([...cartproducts,Product])
}


useEffect(() => {
  fetch("/baeuty-care/beauty.json")
  .then((data)=>(data).json())
  .then((data)=>setBeauty(data))

}, []);



  return (
    <>
    <div className="whole mt-5 pt-5 mb-5 pb-5 ">
        <h1 className=" text-center display-2">Beauty Products</h1>
        <div className="container my-5">
          <div className="row g-3">
            {beauty.map((b) => (
              <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={b.id} cartproduct={cartproducts} setCartproducts={setCartproducts}>
                <div className="card h-100">
                  <img src={b.images[0]} className="card-img-top" alt={b.title} />
                  <div className="card-body">
                    <p className="card-text fw-bold text-center"> {b.title} </p>
                    <p className="text-danger text-center fw-bold fs-4 ">${b.price}</p>
                    <p className="card-text text-center ">⭐{b.rating}</p>
                    {/* <p className='fw-bold text-center my-auto mx-auto'>{b.}</p> */}
                    <button className='btn btn-danger d-flex my-3 mx-auto' onClick={()=>{addcart(b);alert("Item Added To Cart")}}>Add To Cart</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
      </div>
    </>
  )
}

export default Beauty