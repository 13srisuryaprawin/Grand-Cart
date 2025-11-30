import React, { useEffect, useState } from "react";

function Cart({ cartproducts, setCartproducts }) {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const newTotal = cartproducts.reduce((acc, curr) => acc + parseInt(curr.price), 0);
    setTotal(newTotal);
  }, [cartproducts]);

  const removecart = (product) => {
    setCartproducts(cartproducts.filter((item) => item.id !== product.id));
    alert("Item Removed from Cart");
  };

  return (
    <>
      <div className="whole mt-5 pt-5 mb-5 pb-5 mx-3">
        <h1 className="text-center display-2">Cart Items</h1>
        <div className="container my-5">
          <div className="row g-3 d-flex">
            {cartproducts.length === 0 ? (
              <h3 className="text-center text-muted">No items in cart</h3>
            ) : (
              cartproducts.map((b) => (
                <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={b.id}>
                  <div className="card h-100">
                    <img src={b.images[0]} className="card-img-top" alt={b.title} />
                    <div className="card-body">
                      <p className="card-text fw-bold text-center">{b.title}</p>
                      <p className="text-danger text-center fw-bold fs-4">${b.price}</p>
                      <p className="card-text text-center">⭐{b.rating}</p>
                      <button
                        className="btn btn-danger d-flex my-3 mx-auto"
                        onClick={() => removecart(b)}
                      >
                        Remove From Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
      <h3 className="text-center mb-5">Total Amount $: {total}</h3>
    </>
  );
}

export default Cart;
