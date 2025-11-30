import { useEffect, useState } from "react"

function Electronics({ cartproducts, setCartproducts }) {
  
  const [electronics, setElectronics] = useState([])

  const addcart = (Product) => {
    setCartproducts([...cartproducts, Product])
  }

  useEffect(() => {
    fetch("/electronics/smartphone.json")
      .then((data) => data.json())
      .then((data) => setElectronics(data))
  }, [])
  
  return (
    <>
      <div className="whole mt-5 pt-5 text-center mb-5 pb-5">
        <h1 className="display-3">Electronic-Items</h1>
        <div className="container my-5">
          <div className="row g-3">
            {electronics.map((e) => (
              <div
                className="col-12 col-sm-6 col-md-4 col-lg-3"
                key={e.id}
              >
                <div className="card h-100">
                  <img src={e.images[0]} className="card-img-top" alt={e.title} />
                  <div className="card-body">
                    <p className="card-text fw-bold text-center">{e.title}</p>
                    <p className="text-danger text-center fw-bold fs-4">${e.price}</p>
                    <p className="card-text text-center">⭐{e.rating}</p>

                    <button
                      className="btn btn-danger d-flex my-3 mx-auto"
                      onClick={() => { addcart(e); alert("Item Added To Cart") }}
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

export default Electronics
