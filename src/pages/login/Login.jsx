import React from "react";
import style from '../login/Login.module.css'
import { Header } from "../../layouts/header/Header";
import { Link } from "react-router-dom";

function Login() {



  return (
    <div>
      <Header className="active"/>
      <section className={style.auth_Section}>
        <div className={style.auth_Container}>
          <h1>Welcome Back</h1>
          <p>Login to access your dashboard</p>

          <form action="" className={style.login}>
            <div className={style.content}>
              <label className={style.label} htmlFor="">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="you@example.com"
                required
              />
              <small className="error-msg" id="emailError"></small>
            </div>

            <div>
              <label className={style.label} htmlFor="">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Enter your password"
                autoComplete="new-password"
                required
              />
              <small className="error-msg" id="passwordError"></small>
            </div>
          </form>
          <Link to='/dashboard'>
           <button id="submit" className={style.btn}>Submit</button>
          </Link>
           
          
        </div>
      </section>
    </div>
  );
}

export default Login;
