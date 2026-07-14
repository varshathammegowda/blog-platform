import "./Navbar.css";
function Navbar() {
  return (
    <nav>
      <h2>Blog Platform</h2>

      <a href="#">Home</a> |{" "}
      <a href="#">Login</a> |{" "}
      <a href="#">Register</a> |{" "}
      <a href="#">Create Post</a>
    </nav>
  );
}

export default Navbar;