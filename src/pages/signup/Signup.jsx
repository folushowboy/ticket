import React from "react";
import { Header } from "../../layouts/header/Header";
import style from "../signup/Signup.module.css";
import { Link } from "react-router-dom";
function Signup() {
  return (
    <div>
      <Header />
      <section className={style.signup_Section}>
        <div className={style.signup_Container}>
          <h2>Create an Account</h2>
          <p>Join to manage tickets</p>

          <form action="" className={style.signup}>
            <div className={style.signup_content}>
              <label className={style.label} htmlFor="">Name</label>
              <input
                type="text"
                id="username"
                name="username"
                placeholder="Enter your Name"
                autoComplete="username"
                required
              />
              <small className="error-msg" id="emailError"></small>
            </div>

            <div className={style.signup_content}>
              <label className={style.label} htmlFor="">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="you@example.com"
                autoComplete="new-email"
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
          <Link to="/dashboard">
            <button id="submit" className={style.btn}>
              Submit
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Signup;
