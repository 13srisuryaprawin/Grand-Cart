import logo from "../assets/logo.png";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg bg-dark navbar-dark">
      <div className="container-fluid">
        <img 
          src={logo} 
          alt="Logo" 
          className="ms-3 rounded-circle" 
          style={{ width: "60px" }} 
        />
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarSupportedContent" 
          aria-controls="navbarSupportedContent" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav mx-4 mb-lg-0 mx-auto">
            <li className="nav-item">
              <Link to="/" className="nav-link active">Home</Link>
            </li>
            <li className="nav-item mx-4">
              <Link to="/beauty" className="nav-link">Beauty & Care</Link>
            </li>
            <li className="nav-item mx-3">
              <Link to="/electronics" className="nav-link">Electronics</Link>
            </li>
            <li className="nav-item mx-3">
              <Link to="/fashion" className="nav-link">Fashion</Link>
            </li>
            <li className="nav-item mx-3">
              <Link to="/kitchentools" className="nav-link">Kitchen tools</Link>
            </li>
          </ul>
            <h5 className="nav-item mx-3 text-light text-">
              <Link to="/cart" className="nav-link"> <FontAwesomeIcon icon={faCartShopping} />Cart</Link>
            </h5>

          {/* <form className="d-flex" role="search">
            <input 
              className="form-control me-2" 
              type="search" 
              placeholder="Search" 
              aria-label="Search"
            />
            <button className="btn btn-outline-success" type="submit">Search</button>
          </form> */}
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
