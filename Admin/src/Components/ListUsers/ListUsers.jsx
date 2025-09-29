import React, { useState, useEffect } from 'react'
import './ListUsers.css'
import cross_icon from '../../assets/cross_icon.png'

const ListUsers = () => {

    const [allusers,setAllUsers]= useState([]);
    const fetchInfo = async ()=>{
        await fetch('http://localhost:4000/allusers').then((res)=>res.json()).then((data)=>{setAllUsers(data)});
    }

    useEffect(()=>{
        fetchInfo();
    },[])

    const remove_user = async (id)=>{
        await fetch('http://localhost:4000/removeuser',{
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
        <div className='list-user'>
            <h1>All Users List</h1>
            <div className="listuser-format-main">
                <p>User Id #</p>
                <p>Name</p>
                <p>Email</p>
                <p>Address</p>
                <p>Created date</p>
                <p>Remove</p>
            </div>
            <div className="listuser-allusers">
                <hr />
                {allusers.map((user)=>{
                    return <><div key={user._id} className="listuser-format-main  listuser-format">
                        <p>{user._id}</p>
                        <p>{user.name}</p>
                        <p>{user.email}</p>
                        {(user.street1 && user.city) ? (
                            <p>{user.street1}, {user.street2}, {user.city}, {user.state}, {user.country}. {user.zipCode}</p>
                        ) : <p></p>}
                        <p>{user.date}</p>
                        <img onClick={()=>{remove_user(user._id)}} className='listuser-remove-icon' src={cross_icon} alt="" />
                        </div>
                        <hr />
                        </>
                })}
            </div>

        </div>
    )
}

export default ListUsers