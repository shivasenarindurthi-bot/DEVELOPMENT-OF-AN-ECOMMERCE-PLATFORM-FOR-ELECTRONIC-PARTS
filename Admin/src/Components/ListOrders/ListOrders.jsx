import React, { useState, useEffect } from 'react'
import './ListOrders.css'
import cross_icon from '../../assets/cross_icon.png'

const ListOrders = () => {

    const [allorders,setAllOrders]= useState([]);
    const fetchInfo = async ()=>{
        await fetch('http://localhost:4000/allorders').then((res)=>res.json()).then((data)=>{setAllOrders(data)});
    }

    useEffect(()=>{
        fetchInfo();
    },[])

    const remove_order = async (id)=>{
        await fetch('http://localhost:4000/removeorder',{
            method:'POST',
            headers:{
                Accept:'application/json',
                'Content-Type':'application/json',
            },
            body:JSON.stringify({id:id})
        })
        await fetchInfo();
    }

    return (
        <div className='list-order'>
            <h1>All Orders List</h1>
            <div className="listorder-format-main">
                <p>Order Id #</p>
                <p>Order By</p>
                <p>Shipping Address</p>
                <p>No. of Items</p>
                <p>Total Price</p>
                <p>Order date</p>
                <p>Remove</p>
            </div>
            <div className="listorder-allorders">
                <hr />
                {allorders.map((order)=>{
                    return <><div key={order._id} className="listorder-format-main  listorder-format">
                        <p>{order._id}</p>
                        <p>{order.username}</p>
                        <p> {order.shippingAddress.street1}, {order.shippingAddress.street2},
                                         {order.shippingAddress.city}, {order.shippingAddress.state}, {order.shippingAddress.country}. {order.shippingAddress.zipCode}</p>
                        <p>{order.noOfItems}</p>
                        <p>${order.totalPrice}</p>
                        <p>{order.date}</p>
                        <img onClick={()=>{remove_order(order._id)}} className='listorder-remove-icon' src={cross_icon} alt="" />
                        </div>
                        <hr />
                        </>
                })}
            </div>

        </div>
    )
}

export default ListOrders