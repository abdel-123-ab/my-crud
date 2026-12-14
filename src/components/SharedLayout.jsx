import { Outlet,Link } from "react-router";
import Navbar from "./Navbar";


function SharedLayout() {
  return (
    <>
    <Navbar/>
    <Outlet/>
    <footer>2026</footer>
    </>
  )
}

export default SharedLayout