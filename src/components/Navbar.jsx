import React from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'

function Navbar() {
    const token = sessionStorage.getItem("userInfo")
    const userToken = token ? JSON.parse(token) : null
    const navigate = useNavigate()

    const logoutHandler = () => {
        sessionStorage.clear("userInfo")
        navigate("/Login")
    }


    return (
        <>
       <header
  id="header"
  className="header d-flex align-items-center position-relative"
>
  <div className="container-fluid container-xl position-relative d-flex align-items-center justify-content-between">
    <a href="index.html" className="logo d-flex align-items-center">
      {/* Uncomment the line below if you also wish to use an image logo */}
      <img src="assets/img/logo.png" alt="AgriCulture" />
      {/* <h1 class="sitename">AgriCulture</h1>  */}
    </a>
    <nav id="navmenu" className="navmenu">
      <ul>
        <li>
          <NavLink to={"/"} className="active">
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to={"/About"}>About Us</NavLink>
        </li>
        <li>
          <NavLink to={"/service"}>Our Services</NavLink>
        </li>
        <li>
          <NavLink to={"/testimonial"}>Testimonials</NavLink>
        </li>
        <li>
          <NavLink to={"/blog"}>Blog</NavLink>
        </li>
        {/* <li className="dropdown">
          <a href="#">
            <span>Dropdown</span>{" "}
            <i className="bi bi-chevron-down toggle-dropdown" />
          </a>
          <ul>
            <li>
              <a href="#">Dropdown 1</a>
            </li>
            <li className="dropdown">
              <a href="#">
                <span>Deep Dropdown</span>{" "}
                <i className="bi bi-chevron-down toggle-dropdown" />
              </a>
              <ul>
                <li>
                  <a href="#">Deep Dropdown 1</a>
                </li>
                <li>
                  <a href="#">Deep Dropdown 2</a>
                </li>
                <li>
                  <a href="#">Deep Dropdown 3</a>
                </li>
                <li>
                  <a href="#">Deep Dropdown 4</a>
                </li>
                <li>
                  <a href="#">Deep Dropdown 5</a>
                </li>
              </ul>
            </li>
            <li>
              <a href="#">Dropdown 2</a>
            </li>
            <li>
              <a href="#">Dropdown 3</a>
            </li>
            <li>
              <a href="#">Dropdown 4</a>
            </li>
          </ul>
        </li> */}
        <li>
          <NavLink to={"/contact"}>Contact</NavLink>
        </li>
        {!userToken ? <>
                                <li>
                                    <NavLink to={"/Signup"}>Signup</NavLink>
                                </li>
                                <li>
                                    <NavLink to={"/Login"}>Login</NavLink>
                                </li>
                            </> : <li>
                                <button className='btn btn-danger' onClick={logoutHandler} >Logout</button>
                            </li>}
      </ul>
      <i className="mobile-nav-toggle d-xl-none bi bi-list" />
    </nav>
  </div>
</header>


        </>
    )
}

export default Navbar