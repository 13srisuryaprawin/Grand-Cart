import { useEffect, useState } from "react"


function Fashion({ cartproducts, setCartproducts }) {
  const [fashion,setFashion]=useState([])

  const addcart=(Product)=>{
  setCartproducts([...cartproducts,Product])
}

  useEffect(()=>{
    fetch("/fashion/mens-shirts.json")
    .then((data)=>data.json())
    .then((data)=>setFashion(data))
  },[])
  
  return (
  <>
       <div className="whole mt-5 pt-5 text-center mb-5 pb-5">
        <h1 className="display-3">Fashions</h1>
        <div className="container my-5">
          <div className="row g-3">
            {fashion.map((f) => (
              <div
                className="col-12 col-sm-6 col-md-4 col-lg-3"
                key={f.id}
              >
                <div className="card h-100">
                  <img src={f.images[0]} className="card-img-top" alt={f.title} />
                  <div className="card-body">
                    <p className="card-text fw-bold text-center">{f.title}</p>
                    <p className="text-danger text-center fw-bold fs-4">${f.price}</p>
                    <p className="card-text text-center">⭐{f.rating}</p>

                    <button
                      className="btn btn-danger d-flex my-3 mx-auto"
                      onClick={() => { addcart(f); alert("Item Added To Cart") }}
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

export default Fashion