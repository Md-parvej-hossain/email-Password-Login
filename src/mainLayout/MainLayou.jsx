import { Outlet } from 'react-router';
import Footer from '../Componants/Footer';
import Navber from '../Componants/Navber';

const MainLayou = () => {
  return (
    <div>
     <Navber/>
      <div className="min-h-[calc(100vh-369px)]">
        <Outlet></Outlet>
      </div>

      <Footer />
    </div>
  );
};

export default MainLayou;
