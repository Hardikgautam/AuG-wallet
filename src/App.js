import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Core Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Services from "./pages/Services";
import ErrorPage from "./pages/ErrorPage";

// Customer & Account Management
import AddCustomer from "./pages/AddCustomer";
// import SearchCustomer from "./pages/SearchCustomer"; // Commented out until file exists
import CustomerDashboard from "./pages/CustomerDashboard";
import AddressList from "./pages/AddressList";
import AccountSearch from "./pages/AccountSearch";
import AddressDashboard from "./pages/AddressDashboard";
import AccountDashboard from "./pages/AccountDashboard";
import CreateAccount from "./pages/CreateAccount";

// Transactions & AI
import TransactionPage from "./pages/TransactionPage";
import TransactionDashboard from "./pages/TransactionDashboard";
import TransactionHistory from "./pages/TransactionHistory";
import AiAssistant from "./pages/AiAssistant";
import GetDocumentByIdPage from "./pages/GetDocumentByIdPage";
import GetDocumentByTypePage from "./pages/GetDocumentByTypePage";
import GetDocumentsByCustomerPage from "./pages/GetDocumentsByCustomerPage";
import DeleteDocumentPage from "./pages/DeleteDocumentPage";
// DOCUMENT MANAGEMENT (New Flow)
//import ViewDocumentPage from "./pages/ViewDocumentPage";
import UploadPage from "./pages/UploadPage"; // Local Folder Path
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Navigation & Auth */}
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/services" element={<Services />} />

        <Route path="/get-document-by-id" element={<GetDocumentByIdPage />} />
        <Route
          path="/get-document-by-type"
          element={<GetDocumentByTypePage />}
        />
        <Route
          path="/get-documents-by-customer"
          element={<GetDocumentsByCustomerPage />}
        />
        <Route path="/delete-document-by-id" element={<DeleteDocumentPage />} />
        {/* Dashboards */}
        <Route path="/customer-dashboard" element={<CustomerDashboard />} />
        <Route path="/account-dashboard" element={<AccountDashboard />} />
        <Route path="/address-dashboard" element={<AddressDashboard />} />
        <Route
          path="/transaction-dashboard"
          element={<TransactionDashboard />}
        />

        {/* Operations */}
        <Route path="/add-customer" element={<AddCustomer />} />
        <Route path="/view-addresses" element={<AddressList />} />
        <Route path="/search-accounts" element={<AccountSearch />} />
        <Route path="/create-account" element={<CreateAccount />} />

        {/* Uncomment this route once SearchCustomer.jsx is created in your pages folder */}
        {/* <Route path="/search-lastname" element={<SearchCustomer />} /> */}

        {/* Transactions */}
        <Route path="/transactions" element={<TransactionPage />} />
        <Route path="/send-money" element={<TransactionPage />} />
        <Route path="/add-funds" element={<TransactionPage />} />
        <Route path="/transaction-history" element={<TransactionHistory />} />

        {/* Support */}
        <Route path="/ai-assistant" element={<AiAssistant />} />
        <Route path="/support" element={<AiAssistant />} />

        {/* --- DOCUMENT MANAGEMENT --- */}
        {/* Upload to Oracle DB */}
        {/* Upload to Local Server Filesystem */}
        <Route path="/upload-local" element={<UploadPage />} />
        {/* The Grid View for Searching & Displaying Documents */}

        {/* 404 Error - Always Keep at the Bottom */}
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
