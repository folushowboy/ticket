import React from 'react'
import { Header } from '../../layouts/header/Header'
import style from '../home/Home.module.css'
import { Link } from "react-router-dom";
import Login from '../login/Login';
function Home() {
  return (
    <section>
       <Header/>
        <div className={style.container}>
            <h1>Ticket Manager</h1>
            <p>A lightweight and fast ticket management app</p>
           <div>
            <Link to='/login'>
            <button>Login</button>
            </Link>
            <Link to='/signup'>
            <button>Signup</button>
            </Link>
           </div>
        </div>
    </section>
  )
}

export default Home