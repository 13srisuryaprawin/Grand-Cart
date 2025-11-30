import axios from "axios"
import { useEffect, useState } from "react"


function KitchenTools({ cartproducts, setCartproducts }) {

  const [kitchen,setKitchen]=useState([])
 
  const addcart=(Product)=>{
  setCartproducts([...cartproducts,Product])}

  useEffect(()=>{
    axios.get("/kitchen/accessories.json")
  .then(data=>{setKitchen(data.data)})
  },[])

  return (
    <>
    <div className="whole mt-5 pt-5 text-center mb-5 pb-5">
        <h1 className="display-3">Kitchen Items</h1>
        <div className="container my-5">
          <div className="row g-3">
            {kitchen.map((k) => (
              <div
                className="col-12 col-sm-6 col-md-4 col-lg-3"
                key={k.id}
              >
                <div className="card h-100">
                  <img src={k.images[0]} className="card-img-top" alt={k.title} />
                  <div className="card-body">
                    <p className="card-text fw-bold text-center">{k.title}</p>
                    <p className="text-danger text-center fw-bold fs-4">${k.price}</p>
                    <p className="card-text text-center">⭐{k.rating}</p>

                    <button
                      className="btn btn-danger d-flex my-3 mx-auto"
                      onClick={() => { addcart(k); alert("Item Added To Cart") }}
                    >
                      Add To Cart
                    </button>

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

export default KitchenTools