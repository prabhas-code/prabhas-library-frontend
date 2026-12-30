import Headers from "../components/Header";
import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";
import { useSelector } from "react-redux";

const Layout = () => {
  const user = useSelector((state) => state.auth.user);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#14181F]">
      <Headers />
      <main
        className={`flex-1 pt-16 md:pt-[72px] ${user ? "pb-20 md:pb-0" : ""}`}
      >
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
