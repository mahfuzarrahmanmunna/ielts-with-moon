// components/Layouts/RootLayouts.tsx

import { Outlet } from "react-router";
import Navbar from "../Components/Navbar/Navbar";

const RootLayouts = () => {
  return (
    <div>
          <Navbar />
          <Outlet/>
    </div>
  );
};

export default RootLayouts;
