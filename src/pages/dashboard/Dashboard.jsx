import React from "react";
import style from "../dashboard/Dashboard.module.css";
import { Link } from "react-router-dom";
import { Header } from "../../layouts/header/Header";
function dashboard() {
  return (
    <div>
      <section>
        <Header />
        <div className={style.container}>
          <div className={style.header}>
            <h3>Dashboard</h3>
            <Link to="/">
              <button className={style.btn}>Logout</button>
            </Link>
          </div>

          <div className={style.hero}>
            <div className={style.heroCard}>
              <p className={style.text}>Total Tickets</p>
              <p className={style.number}>0</p>
            </div>
            <div className={style.heroCard}>
              <p className={style.text}>Open</p>
              <p className={style.number}>0</p>
            </div>
            <div className={style.heroCard}>
              <p className={style.text}>Closed</p>
              <p className={style.number}>0</p>
            </div>
          </div>

          <div className={style.text_container}>
            <h5>Create Ticket</h5>
            <div className={style.text_content}>
              <input type="text" name="" id="" />
              <select name="status" id="status">
                <option value="open">Open</option>
                <option value="in progress">In Progress</option>
                <option value="closed">Closed</option>
              </select>
              <button>Add Ticket</button>
            </div>
            <textarea
              name=""
              id=""
              placeholder="Description (Optional)"
            ></textarea>
            <div className={style.tickets}>
              <h5>Your Tickets</h5>
              <p>No tickets yet</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default dashboard;
