import React from "react";
import Sidebar from "../../shared/Sidebar";
import { Outlet } from "react-router";

const MainLayout = () => {
  return (
    <div className="flex bg-black">
      <Sidebar />
      <Outlet />
    </div>
  );
};

export default MainLayout;
