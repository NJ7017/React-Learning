import React from 'react'


const Card = (userName) => {
    return (
        <div>
            <div className="card">
                <img src="https://plus.unsplash.com/premium_photo-1749010150570-366f704b7c96?q=80&w=1336&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
                <h1>{userName.user}</h1>
                <h4>Age - {userName.age}</h4>
                <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Recusandae, veritatis.</p>
                <button>View Profile</button>
            </div>
            <div>

            </div>
        </div>

    )
}

export default Card


