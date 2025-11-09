"use client";

import HomePage from "@/components/admin/HomePage";
import InfoPage from "@/components/admin/InfoPage";
import OrderPage from "@/components/admin/OrderPage";
import { Button } from "@/components/ui/button";
import { UserData } from "@/context/UserContext";
import { Home, Info, MenuIcon, ShoppingBag, X } from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const [selectedPage, setSelectedPage] = useState("home");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigate = useNavigate();

  const { user } = UserData();
  if (user.role !== "admin") return navigate("/");
  const renderPageContent = () => {
    switch (selectedPage) {
      case "home":
        return <HomePage />;
      case "orders":
        return <OrderPage />;
      case "info":
        return <InfoPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } fixed lg:relative lg:translate-x-0 w-60 h-full shadow-lg transition-transform duration-300 
        bg-white dark:bg-gray-900 border-r dark:border-gray-800 z-50`}
      >
        <div className="flex flex-col h-full p-4">
          <h1 className="text-lg font-bold mb-4">Admin Panel</h1>

          <div className="space-y-2">
            <Button
              variant="ghost"
              onClick={() => setSelectedPage("home")}
              className={`w-full flex items-center gap-2 justify-start ${
                selectedPage === "home"
                  ? "bg-gray-300 dark:bg-gray-700"
                  : "bg-white dark:bg-gray-900"
              }`}
            >
              <Home className="w-5 h-5" />
              Home
            </Button>

            <Button
              variant="ghost"
              onClick={() => setSelectedPage("orders")}
              className={`w-full flex items-center gap-2 justify-start ${
                selectedPage === "orders"
                  ? "bg-gray-300 dark:bg-gray-700"
                  : "bg-white dark:bg-gray-900"
              }`}
            >
              <ShoppingBag className="w-5 h-5" />
              Orders
            </Button>

            <Button
              variant="ghost"
              onClick={() => setSelectedPage("info")}
              className={`w-full flex items-center gap-2 justify-start ${
                selectedPage === "info"
                  ? "bg-gray-300 dark:bg-gray-700"
                  : "bg-white dark:bg-gray-900"
              }`}
            >
              <Info className="w-5 h-5" />
              Info
            </Button>

            <Button
              variant="ghost"
              className="lg:hidden"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="w-5 h-5" /> Close
            </Button>
          </div>
        </div>
      </div>

      {/* Top Bar & Page */}
      <div className="flex-1 flex flex-col">
        <div className="shadow dark:shadow-gray-800 p-4 flex items-center justify-between lg:justify-end bg-white dark:bg-gray-900">
          <Button
            variant="outline"
            className="lg:hidden dark:border-gray-700 dark:bg-gray-800"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <MenuIcon className="w-5 h-5" />
          </Button>
          <h2 className="text-lg font-bold hidden lg:block">Admin Dashboard</h2>
        </div>
        <div className="p-4">{renderPageContent()}</div>
      </div>
    </div>
  );
};

export default AdminDashboard;
