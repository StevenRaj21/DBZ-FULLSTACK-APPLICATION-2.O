import { Outlet } from "react-router-dom";
import Footer from "../Footer/Footer.component";
import Navbar from "../Navbar/Navbar.component";
import "./Layout.css";

const Layout = () => {
  return (
    <div className="app-layout">
      <Navbar />
      <main className="layout-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
