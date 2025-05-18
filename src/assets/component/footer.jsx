export default function Footer() {
  return (
    <>
      <footer className="footer ftr-expand-lg text-white bg-dark fixed-bottom">
        <div className="container">
          <div className="row">
            <div className="col">
              <h4>Terima kasih telah berkunjung</h4>
            </div>
            <div className="col">
              <a
                className="email text-white m-2 text-decoration-none position-absolute start-0"
                href="mailto:gayungdukun8@gmail.com"
              >
                Contact
              </a>
              <a
                className="txt position-absolute end-0 text-white m-2 text-decoration-none"
                href=".navbar"
              >
                AGRIAWAN
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
