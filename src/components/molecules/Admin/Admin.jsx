import React from 'react';
import { TabContext, TabList } from "@mui/lab";
import { Box, Tab } from "@mui/material";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Footer from "../Footer/Footer.jsx";
import './Admin.css';
import AddProduct from '../AddProduct/AddProduct.jsx'
import AddFaq from '../AddFaq/AddFaq.jsx'

function Admin() {

  const navigate = useNavigate();
  const location = useLocation();
  const leftRoutes = {
    "/dashboard/admin/addProduct": "1",
    "/dashboard/admin/addFaq": "2"
  };
  const [leftValue, setLeftValue] = useState("1");
   // ✅ Sync tab selection with URL
    useEffect(() => {
      const path = location.pathname;
      console.log("Current Path:", path);
 
      if (leftRoutes[path]) {
        setLeftValue(leftRoutes[path]);
        console.log("Left Tab Value Set To:", leftRoutes[path]);
      } 
    }, [location.pathname]);

    const handleLeftChange = (e, newValue) => {
    setLeftValue(newValue);
    console.log("Left Tab Changed To:", newValue);
    const tabToRoute = {
      "1": "admin/addProduct",
      "2": "admin/addFaq",
    };

   navigate(tabToRoute[newValue]);
  };
   return (
    
    <Box  sx={{
    minHeight: "80vh",
    display: "flex",
    flexDirection: "column",
    bgcolor: "background.paper"
   
  }}>
    <Box sx={{ display: "flex", height: "calc(100vh - 48px)",  flexShrink: "0"}}>
        <TabContext value={leftValue}>
          <Box sx={{ width: 200, borderRight: 1, borderColor: "divider" }}>
            <TabList
              orientation="vertical"
              variant="scrollable"
              onChange={handleLeftChange}
            >
              <Tab label="Add Product" value="1" />
              <Tab label="Add Faq" value="2" />
            </TabList>
          
          </Box>
        </TabContext>

        {/* ✅ ROUTE CONTENT */}
        <Box sx={{ flex: 1, p: 2, ml: "20px", overflowY: "auto" }}>
          <Outlet/>
        </Box>
        
      </Box>
 
  </Box>);
}

export default Admin;