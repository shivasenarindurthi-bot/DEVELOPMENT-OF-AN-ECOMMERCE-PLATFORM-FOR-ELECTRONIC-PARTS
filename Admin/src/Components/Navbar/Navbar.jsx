import React from 'react'
import { Link } from 'react-router-dom';
import './Navbar.css'
import navlogo from '../../assets/nav-logo.svg'
import navProfile from '../../assets/nav-profile.svg'

const Navbar = () => {
    return (
        <div className='navbar'>
            <img src={navlogo} alt="" className="nav-logo" />
            <div className="nav-login-cart">
                {sessionStorage.getItem('auth-token')
                    ?<button onClick={() => { sessionStorage.removeItem('auth-token'); sessionStorage.removeItem('isAdminLoggedIn'); window.location.replace('/login'); } }>Logout</button>
                    :<Link to='/login'><button>Login</button></Link>}
            </div>
        </div>
    )
}

export default Navbar