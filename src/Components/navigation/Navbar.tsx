import { navItems } from "./navItems";
import { NavLink } from "react-router-dom";
import "./Navbar.css";
import logo from "../../assets/Farooq Logo.png";
import { FaRegMessage } from "react-icons/fa6";
// import Button from "@mui/material/Button";

import { Button } from "antd";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src={logo} alt={"image not found"} />
      </div>
      {navItems.map((item) =>
        item.type === "scroll" ? (
          <a key={item.target} href={`#${item.target}`}>
            {item.name}
          </a>
        ) : (
          <NavLink key={item.target} to={item.target}>
            {item.name}
          </NavLink>
        ),
      )}
      <Button variant="outlined" className="btn-talk" aria-pressed={true}>
        Lets Talk
        <FaRegMessage />
      </Button>
    </nav>
  );
}

export default Navbar;
