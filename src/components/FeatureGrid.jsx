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
  MdCloudUpload,
  MdOutlinePageview,
  MdDelete,
  MdFindInPage,
  MdHistory,
  MdSupportAgent,
  MdManageSearch, // Imported a better icon for advanced search
} from "react-icons/md";
import FeatureCard from "./FeatureCard";

const FeatureGrid = () => {
  const myFeatures = [
    // --- CUSTOMER ---
    {
      title: "Add Customer",
      path: "/add-customer",
      icon: MdPersonAdd,
      color: "primary",
    },
    // NEW ADVANCED SEARCH CARD
    {
      title: "Customer Directory",
      sub: "Advanced Search & Pagination",
      path: "/search-customers",
      icon: MdManageSearch,
      color: "info",
    },
    {
      title: "Search User",
      sub: "Search by Last Name",
      path: "/search-lastname",
      icon: MdSearch,
      color: "warning",
    },

    // --- ACCOUNT ---
    {
      title: "Open New Account",
      sub: "Link products to existing users",
      path: "/create-account",
      icon: MdAddCard,
      color: "primary",
    },
    {
      title: "Account Search",
      sub: "Filter by Balance/Email",
      icon: MdAccountBalance,
      color: "danger",
      path: "/search-accounts",
    },

    // --- TRANSACTIONS ---
    {
      title: "Transactions",
      sub: "Deposit / Withdraw / Transfer",
      icon: MdSwapHoriz,
      color: "warning",
      path: "/transactions",
    },
    {
      title: "Transaction History",
      sub: "View all transactions",
      icon: MdHistory,
      color: "info",
      path: "/transaction-history",
    },

    // --- ADDRESS ---
    {
      title: "Address Audit",
      sub: "Check Null/Not Null",
      icon: MdLocationOn,
      color: "info",
      path: "/view-addresses",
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

    // --- KYC DOCUMENTS ---
    {
      title: "Upload KYC (Local)",
      sub: "Upload to Local Server",
      path: "/upload-local",
      icon: MdCloudUpload,
      color: "info",
    },
    {
      title: "Get Document by ID",
      sub: "Fetch document by Document ID",
      path: "/get-document-by-id",
      icon: MdFindInPage,
      color: "primary",
    },
    {
      title: "Get Document by Type",
      sub: "Search by Customer & DocType",
      path: "/get-document-by-type",
      icon: MdOutlinePageview,
      color: "warning",
    },
    {
      title: "Get Documents by Customer",
      sub: "All docs for a Customer ID",
      path: "/get-documents-by-customer",
      icon: MdAccountBalance,
      color: "success",
    },
    {
      title: "Delete Document",
      sub: "Soft delete by Document ID",
      path: "/delete-document-by-id",
      icon: MdDelete,
      color: "danger",
    },

    // --- AI & SUPPORT ---
    {
      title: "AI Assistant",
      sub: "Smart Local AI Help",
      path: "/ai-assistant",
      icon: MdAutoAwesome,
      color: "dark",
    },
    {
      title: "Support",
      sub: "Get help & support",
      path: "/support",
      icon: MdSupportAgent,
      color: "info",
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
