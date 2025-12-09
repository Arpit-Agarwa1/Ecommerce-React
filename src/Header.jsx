import { useContext } from "react";
import { Link } from "react-router-dom";
import "./Header.css";
import { ecomContext } from "./context/EcomProvider";
function Header() {
  const { cart } = useContext(ecomContext);

  return (
    <>
      <div className="header">
        <Link to="/">
          {" "}
          <h1>Ecommerce</h1>
        </Link>
        <div className="navbar">
          <ul>
            <Link to="">
              <li>Home</li>
            </Link>

            <li>
              <Link to="cart">
                Cart <span>{cart.length}</span>
              </Link>
            </li>
            <Link to="about">
              <li>About</li>
            </Link>
            <li>Login</li>
          </ul>
        </div>
      </div>
    </>
  );
}

export default Header;
