
const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white px-5 py-3 shadow-sm">
      <a className="navbar-brand fw-bold" href="#">
        Finvesto
      </a>

      <div className="ms-auto d-flex gap-4">
        <a href="#" className="nav-link">
          API Documentation
        </a>
        <a href="#" className="nav-link">
          Mutual Fund APP
        </a>
        <a href="#" className="nav-link">
          Blog
        </a>
        <a href="#" className="nav-link active">
          Contact us
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
