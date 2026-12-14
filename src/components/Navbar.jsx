import { Link } from "react-router"

const Navbar = () => {
  return (
    <nav>
     <Link to="/">home</Link>
     <Link to="/products">products</Link>
     
    </nav>
  )
}

export default Navbar