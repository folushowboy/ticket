import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import style from "../header/Header.module.css";

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const openMenu = () => setMenuOpen(true);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header>
      <div className={style.heading}>
        <NavLink to="/">
          <h1 className={style.h1}>Ticket App</h1>
        </NavLink>
        <nav
          id="menu"
          style={{ display: menuOpen ? "block" : style.nav }}
          className={style.menu}
        >
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? style.active : undefined)}
          >
            Home
          </NavLink>

          <NavLink
            to="/login"
            className={({ isActive }) => (isActive ? style.active : undefined)}
          >
            Login
          </NavLink>

          <NavLink
            to="/signup"
            className={({ isActive }) => (isActive ? style.active : undefined)}
          >
            Signup
          </NavLink>

          <NavLink
            to="/dashboard"
            className={({ isActive }) => (isActive ? style.active : undefined)}
          >
            Dashboard
          </NavLink>
        </nav>
        <div className={style.icons}>
          <svg
            id="closeIcon"
            onClick={closeMenu}
            style={{ display: menuOpen ? "block" : "none" }}
            xmlns="http://www.w3.org/2000/svg"
            height="24px"
            viewBox="0 -960 960 960"
            width="24px"
            fill="blue"
          >
            <path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z" />
          </svg>

          <svg
            id="openIcon"
            onClick={openMenu}
            style={{ display: menuOpen ? "none" : "block" }}
            xmlns="http://www.w3.org/2000/svg"
            height="24px"
            viewBox="0 -960 960 960"
            width="24px"
            fill="blue"
          >
            <path d="M120-680v-80h720v80H120Zm0 480v-80h720v80H120Zm0-240v-80h720v80H120Z" />
          </svg>
        </div>
      </div>
    </header>
  );
};
