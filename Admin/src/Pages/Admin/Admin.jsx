import React from 'react'
import './Admin.css'
import Sidebar from '../../Components/Sidebar/Sidebar'
import {Routes, Route} from 'react-router-dom'
import AddProduct from '../../Components/AddProduct/AddProduct'
import ListProduct from '../../Components/ListProduct/ListProduct'
import ListOrders from '../../Components/ListOrders/ListOrders'
import ListUsers from '../../Components/ListUsers/ListUsers'
import LoginSignup from '../../Components/LoginSingup/LoginSignup'

const Admin = () => {
    return (
        <div className='admin'>
            {sessionStorage.getItem("isAdminLoggedIn") && (<Sidebar/>)}
            <Routes>
                <Route path='/addproduct' element={<AddProduct/>}/>
                <Route path='/listproduct' element={<ListProduct/>}/>
                <Route path='/listorders' element={<ListOrders/>}/>
                <Route path='/listusers' element={<ListUsers/>}/>
                <Route path='/login' element={<LoginSignup/>}/>
            </Routes>

        </div>
    )
}

export default Admin