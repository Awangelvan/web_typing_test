import logo from "../galery/logo.svg";

export default function Navbar() {
  return (
    <>
      <nav className="navbar navbar-light bg-light">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            <img
              src={logo}
              alt="logo"
              width="50"
              height="35"
              className="d-inline-block align-text-center"
            />
            coveType
          </a>
        </div>
      </nav>
    </>
  );
}
