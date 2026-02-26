import React from "react";
import { Row, Col } from "reactstrap";
import {
  MdPersonAdd,
  MdSearch,
  MdAccountBalance,
  MdSwapHoriz,
  MdLocationOn,
  MdDashboard,
  MdAccountBalanceWallet,
  MdOutlineManageAccounts,
  MdMap,
  MdAddCard,
  MdAutoAwesome,
} from "react-icons/md";
import FeatureCard from "./FeatureCard";

const FeatureGrid = () => {
  const myFeatures = [
    // --- ACTIONS ---
    {
      title: "Add Customer",
      path: "/add-customer",
      icon: MdPersonAdd,
      color: "primary",
    },
    {
      title: "Search User",
      path: "/search-lastname",
      icon: MdSearch,
      color: "warning",
    },
    {
      title: "Address Audit",
      sub: "Check Null/Not Null",
      icon: MdLocationOn,
      color: "info",
      path: "/view-addresses",
    },
    {
      title: "Account Search",
      sub: "Filter by Bal/Email",
      icon: MdAccountBalance,
      color: "danger",
      path: "/search-accounts",
    },
    {
      title: "Transactions",
      sub: "Deposit / Withdraw / Transfer",
      icon: MdSwapHoriz,
      color: "warning",
      path: "/transactions",
    },
    {
      title: "Open New Account",
      sub: "Link products to existing users",
      path: "/create-account",
      icon: MdAddCard, // Fixed: Added missing icon
      color: "primary",
    },

    // --- DASHBOARDS ---
    {
      title: "Customer Dashboard",
      path: "/customer-dashboard",
      icon: MdOutlineManageAccounts,
      color: "success",
    },
    {
      title: "Account Dashboard",
      path: "/account-dashboard",
      icon: MdAccountBalanceWallet,
      color: "success",
    },
    {
      title: "Address Dashboard",
      path: "/address-dashboard",
      icon: MdMap,
      color: "success",
    },
    {
      title: "Transaction Dashboard",
      path: "/transaction-dashboard",
      icon: MdDashboard,
      color: "success",
    },
    {
      title: "AUG-AI Assistant",
      sub: "Smart Local AI Help",
      path: "/ai-assistant", // Ensure this matches your App.js route
      icon: MdAutoAwesome,
      color: "dark", // Using dark to make it stand out
    },
  ];

  return (
    <Row>
      {myFeatures.map((item, index) => (
        <Col key={index} md="4" className="mb-4">
          <FeatureCard
            title={item.title}
            sub={item.sub}
            path={item.path}
            icon={item.icon}
            color={item.color}
          />
        </Col>
      ))}
    </Row>
  );
};

export default FeatureGrid;
