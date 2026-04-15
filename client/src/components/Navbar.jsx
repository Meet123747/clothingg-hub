import { Link } from "react-router-dom";

function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "20px 40px",
      background: "black",
      color: "white"
    }}>

      <h2>ClothingHub</h2>

      <div style={{
        display: "flex",
        gap: "20px",
        alignItems: "center"
      }}>

        <Link to="/" style={{color:"white"}}>Home</Link>
        <Link to="/shop" style={{color:"white"}}>Shop</Link>
        <Link to="/men" style={{color:"white"}}>Men</Link>
        <Link to="/women" style={{color:"white"}}>Women</Link>
        <Link to="/kids" style={{color:"white"}}>Kids</Link>
        <Link to="/cart" style={{color:"white"}}>Cart</Link>

        {user ? (
          <button
            onClick={handleLogout}
            style={{
              background: "red",
              color: "white",
              border: "none",
              padding: "5px 10px",
              cursor: "pointer"
            }}
          >
            Logout
          </button>
        ) : (
          <>
            <Link to="/login" style={{color:"white"}}>Login</Link>
            <Link to="/register" style={{color:"white"}}>Register</Link>
            <Link to="/login">Login</Link>
          </>
        )}

      </div>

    </nav>
  );
}

export default Navbar;