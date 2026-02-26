import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Services from "./pages/Services";
import AddCustomer from "./pages/AddCustomer";
import SearchCustomer from "./pages/SearchCustomer";
import CustomerDashboard from "./pages/CustomerDashboard";
import AddressList from "./pages/AddressList";
import AccountSearch from "./pages/AccountSearch";
import TransactionPage from "./pages/TransactionPage";
import TransactionDashboard from "./pages/TransactionDashboard";
import AddressDashboard from "./pages/AddressDashboard";
import AccountDashboard from "./pages/AccountDashboard";
import AiAssistant from "./pages/AiAssistant";
import CreateAccount from "./pages/CreateAccount";
import TransactionHistory from "./pages/TransactionHistory";
import ErrorPage from "./pages/ErrorPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/services" element={<Services />} />
        <Route path="/customer-dashboard" element={<CustomerDashboard />} />
        <Route path="/account-dashboard" element={<AccountDashboard />} />
        <Route path="/address-dashboard" element={<AddressDashboard />} />
        <Route
          path="/transaction-dashboard"
          element={<TransactionDashboard />}
        />
        <Route path="/dashboard" element={<Home />} />{" "}
        <Route path="/add-customer" element={<AddCustomer />} />
        <Route path="/search-lastname" element={<SearchCustomer />} />
        <Route path="/view-addresses" element={<AddressList />} />
        <Route path="/search-accounts" element={<AccountSearch />} />
        <Route path="/transactions" element={<TransactionPage />} />
        <Route path="/ai-assistant" element={<AiAssistant />} />
        <Route path="/support" element={<AiAssistant />} />
        <Route path="/send-money" element={<TransactionPage />} />
        <Route path="/create-account" element={<CreateAccount />} />
        <Route path="/add-funds" element={<TransactionPage />} />
        <Route path="/transaction-history" element={<TransactionHistory />} />
        {/* 404 Page */}
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
