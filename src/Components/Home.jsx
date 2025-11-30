import { useEffect, useState } from "react"
import axios from "axios"


const Home = ({ cartproducts, setCartproducts }) => {
  const [home,sethome]=useState([])
  

   const addcart=(Product)=>{
  setCartproducts([...cartproducts,Product])
}
  
  useEffect(()=>{
    axios.get("/home/decorations.json")
    .then(resource=>{sethome(resource.data)})
  },[])
  
   return (
  <>
   <div className="whole mt-5 pt-5 text-center mb-5 pb-5">
        <h1 className="display-3">Home Decorations</h1>
        <div className="container my-5">
          <div className="row g-3">
            {home.map((h) => (
              <div
                className="col-12 col-sm-6 col-md-4 col-lg-3"
                key={h.id}
              >
                <div className="card h-100">
                  <img src={h.images[0]} className="card-img-top" alt={h.title} />
                  <div className="card-body">
                    <p className="card-text fw-bold text-center">{h.title}</p>
                    <p className="text-danger text-center fw-bold fs-4">${h.price}</p>
                    <p className="card-text text-center">⭐{h.rating}</p>

                    <button
                      className="btn btn-danger d-flex my-3 mx-auto"
                      onClick={() => { addcart(h); alert("Item Added To Cart") }}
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

export default Home