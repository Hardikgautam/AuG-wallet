import React, { useState } from "react";
import {
  Container,
  Card,
  CardBody,
  Nav,
  NavItem,
  NavLink,
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  Alert,
} from "reactstrap";
import Base from "../components/Base";
import {
  depositAmount,
  withdrawAmount,
  fundTransfer,
} from "../services/transactionService";

const TransactionPage = () => {
  const [activeTab, setActiveTab] = useState("deposit");
  const [formData, setFormData] = useState({
    accountnumber: "",
    targetAccountNumber: "",
    amount: "",
    description: "",
  });
  const [message, setMessage] = useState({ text: "", color: "" });

  const handleInput = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage({ text: "", color: "" });

    // 1. Prepare Payload to match TransactionDepositRequestDTO exactly
    const payload = {
      customerid: 1, // Defaulting to 1 as per your DTO requirement
      accountnumber: parseInt(formData.accountnumber),
      amount: parseFloat(formData.amount),
      transactionType: activeTab === "deposit" ? "CREDIT" : "DEBIT",
      transactiondate: new Date().toISOString().split("T")[0],
      description: formData.description,
      // Mapping nested objects for @NotNull validation in Java
      fromAccount: {
        accountnumber: parseInt(formData.accountnumber),
      },
      toAccount: {
        accountnumber:
          activeTab === "transfer"
            ? parseInt(formData.targetAccountNumber)
            : parseInt(formData.accountnumber),
      },
    };

    // 2. Determine which API to call
    let apiCall;
    if (activeTab === "deposit") apiCall = depositAmount(payload);
    else if (activeTab === "withdraw") apiCall = withdrawAmount(payload);
    else apiCall = fundTransfer(payload);

    apiCall
      .then((res) => {
        setMessage({
          text: `Success! Transaction ID: ${res.data.data}`,
          color: "success",
        });
        // Clear form after success
        setFormData({
          accountnumber: "",
          targetAccountNumber: "",
          amount: "",
          description: "",
        });
      })
      .catch((err) => {
        console.error("API Error:", err.response?.data);
        setMessage({
          text:
            err.response?.data?.message ||
            "Transaction Failed. Check limits (Max 10k) and Account validity.",
          color: "danger",
        });
      });
  };

  return (
    <Base>
      <Container className="py-5" style={{ maxWidth: "600px" }}>
        <Card className="shadow border-0">
          <CardBody className="p-4">
            <h3 className="text-center mb-4 text-primary fw-bold">
              Banking Operations
            </h3>

            <Nav pills className="justify-content-center mb-4">
              <NavItem>
                <NavLink
                  className={activeTab === "deposit" ? "active bg-success" : ""}
                  onClick={() => setActiveTab("deposit")}
                  style={{ cursor: "pointer" }}
                >
                  Deposit
                </NavLink>
              </NavItem>
              <NavItem className="mx-2">
                <NavLink
                  className={activeTab === "withdraw" ? "active bg-danger" : ""}
                  onClick={() => setActiveTab("withdraw")}
                  style={{ cursor: "pointer" }}
                >
                  Withdraw
                </NavLink>
              </NavItem>
              <NavItem>
                <NavLink
                  className={
                    activeTab === "transfer" ? "active bg-primary" : ""
                  }
                  onClick={() => setActiveTab("transfer")}
                  style={{ cursor: "pointer" }}
                >
                  Transfer
                </NavLink>
              </NavItem>
            </Nav>

            {message.text && (
              <Alert
                color={message.color}
                className="animate__animated animate__fadeIn"
              >
                {message.text}
              </Alert>
            )}

            <Form onSubmit={handleSubmit}>
              <FormGroup>
                <Label className="fw-bold">Your Account Number</Label>
                <Input
                  name="accountnumber"
                  type="number"
                  placeholder="Enter account number"
                  value={formData.accountnumber}
                  onChange={handleInput}
                  required
                />
              </FormGroup>

              {activeTab === "transfer" && (
                <FormGroup className="animate__animated animate__slideInDown">
                  <Label className="fw-bold text-primary">
                    Recipient Account Number
                  </Label>
                  <Input
                    name="targetAccountNumber"
                    type="number"
                    placeholder="Enter target account"
                    value={formData.targetAccountNumber}
                    onChange={handleInput}
                    required
                  />
                </FormGroup>
              )}

              <FormGroup>
                <Label className="fw-bold">Amount (₹)</Label>
                <Input
                  name="amount"
                  type="number"
                  placeholder="Max limit ₹10,000"
                  value={formData.amount}
                  onChange={handleInput}
                  required
                />
              </FormGroup>

              <FormGroup>
                <Label className="fw-bold">Description</Label>
                <Input
                  name="description"
                  type="text"
                  placeholder="Reason for transaction"
                  value={formData.description}
                  onChange={handleInput}
                />
              </FormGroup>

              <Button
                color={
                  activeTab === "deposit"
                    ? "success"
                    : activeTab === "withdraw"
                      ? "danger"
                      : "primary"
                }
                block
                size="lg"
                className="mt-4 shadow-sm"
              >
                Confirm {activeTab.toUpperCase()}
              </Button>
            </Form>
          </CardBody>
        </Card>
      </Container>
    </Base>
  );
};

export default TransactionPage;
