import React, { useState } from "react";
import {
  Container,
  Card,
  CardBody,
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  Row,
  Col,
  Alert,
} from "reactstrap";
import Base from "../components/Base";
import { createAccount } from "../services/accountService";

const CreateAccount = () => {
  const [formData, setFormData] = useState({
    accountType: "CURRENT",
    openingBalance: "",
    openingDate: new Date().toISOString().split("T")[0],
    description: "Customer account opening",
    customerid: "",
    firstName: "",
    lastName: "",
    contactNo: "",
    emailId: "",
    gender: "MALE",
    password: "",
    city: "",
    state: "",
    pincode: "",
    addressLine1: "",
    addressLine2: "",
  });

  const [msg, setMsg] = useState({ text: "", color: "" });

  const handleInput = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const submitForm = (e) => {
    e.preventDefault();

    const payload = {
      customer: {
        customerid: formData.customerid ? parseInt(formData.customerid) : null,
        firstName: formData.firstName,
        lastName: formData.lastName,
        contactNo: formData.contactNo,
        emailId: formData.emailId,
        gender: formData.gender,
        password: formData.password,
        registerationDate: new Date().toISOString().split("T")[0],
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
        addressLine1: formData.addressLine1,
        addressLine2: formData.addressLine2,
      },
      accountType: formData.accountType,
      openingBalance: parseFloat(formData.openingBalance),
      openingDate: formData.openingDate,
      description: formData.description,
    };

    createAccount(payload)
      .then((res) => {
        setMsg({
          text: `Success! Account Number ${res.data.data} generated.`,
          color: "success",
        });
      })
      .catch((err) => {
        setMsg({
          text:
            "Error: " +
            (err.response?.data?.message || "Check your data mapping"),
          color: "danger",
        });
      });
  };

  return (
    <Base>
      <Container className="py-4">
        <Card className="shadow-lg border-0">
          <CardBody className="p-4">
            <h2 className="text-center mb-4 text-primary">
              Banking Registration
            </h2>
            <hr />
            {msg.text && <Alert color={msg.color}>{msg.text}</Alert>}

            <Form onSubmit={submitForm}>
              {/* SECTION 1: CUSTOMER IDENTIFICATION */}
              <h5 className="mb-3 text-secondary">Step 1: Customer Identity</h5>
              <Row>
                <Col md={12}>
                  <FormGroup>
                    <Label className="fw-bold">Customer ID (Primary Key)</Label>
                    <Input
                      type="number"
                      name="customerid"
                      placeholder="Enter ID (e.g., 1)"
                      value={formData.customerid}
                      onChange={handleInput}
                      required
                    />
                  </FormGroup>
                </Col>
              </Row>
              <Row>
                <Col md={4}>
                  <FormGroup>
                    <Label>First Name</Label>
                    <Input
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInput}
                      required
                    />
                  </FormGroup>
                </Col>
                <Col md={4}>
                  <FormGroup>
                    <Label>Last Name</Label>
                    <Input
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInput}
                      required
                    />
                  </FormGroup>
                </Col>
                <Col md={4}>
                  <FormGroup>
                    <Label>Gender</Label>
                    <Input
                      type="select"
                      name="gender"
                      value={formData.gender}
                      onChange={handleInput}
                    >
                      <option value="MALE">MALE</option>
                      <option value="FEMALE">FEMALE</option>
                    </Input>
                  </FormGroup>
                </Col>
              </Row>

              {/* SECTION 2: CONTACT & SECURITY */}
              <Row>
                <Col md={4}>
                  <FormGroup>
                    <Label>Contact Number</Label>
                    <Input
                      name="contactNo"
                      value={formData.contactNo}
                      onChange={handleInput}
                      required
                    />
                  </FormGroup>
                </Col>
                <Col md={4}>
                  <FormGroup>
                    <Label>Email ID</Label>
                    <Input
                      type="email"
                      name="emailId"
                      value={formData.emailId}
                      onChange={handleInput}
                      required
                    />
                  </FormGroup>
                </Col>
                <Col md={4}>
                  <FormGroup>
                    <Label>Security Password</Label>
                    <Input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleInput}
                      required
                    />
                  </FormGroup>
                </Col>
              </Row>

              {/* SECTION 3: ADDRESS */}
              <h5 className="mt-4 mb-3 text-secondary">
                Step 2: Address Details
              </h5>
              <Row>
                <Col md={4}>
                  <FormGroup>
                    <Label>City</Label>
                    <Input
                      name="city"
                      value={formData.city}
                      onChange={handleInput}
                    />
                  </FormGroup>
                </Col>
                <Col md={4}>
                  <FormGroup>
                    <Label>State</Label>
                    <Input
                      name="state"
                      value={formData.state}
                      onChange={handleInput}
                    />
                  </FormGroup>
                </Col>
                <Col md={4}>
                  <FormGroup>
                    <Label>Pincode</Label>
                    <Input
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleInput}
                    />
                  </FormGroup>
                </Col>
              </Row>
              <FormGroup>
                <Label>Address Line 1</Label>
                <Input
                  name="addressLine1"
                  value={formData.addressLine1}
                  onChange={handleInput}
                />
              </FormGroup>
              <FormGroup>
                <Label>Address Line 2 (Optional)</Label>
                <Input
                  name="addressLine2"
                  value={formData.addressLine2}
                  onChange={handleInput}
                />
              </FormGroup>

              {/* SECTION 4: ACCOUNT DETAILS */}
              <h5 className="mt-4 mb-3 text-secondary">
                Step 3: Account Configuration
              </h5>
              <Row>
                <Col md={4}>
                  <FormGroup>
                    <Label className="fw-bold">Account Type</Label>
                    <Input
                      type="select"
                      name="accountType"
                      value={formData.accountType}
                      onChange={handleInput}
                    >
                      <option value="CURRENT">CURRENT</option>
                      <option value="SAVING">SAVING</option>
                      <option value="LOAN">LOAN</option>
                    </Input>
                  </FormGroup>
                </Col>
                <Col md={4}>
                  <FormGroup>
                    <Label className="fw-bold">Opening Balance (₹)</Label>
                    <Input
                      type="number"
                      name="openingBalance"
                      value={formData.openingBalance}
                      onChange={handleInput}
                      required
                    />
                  </FormGroup>
                </Col>
                <Col md={4}>
                  <FormGroup>
                    <Label className="fw-bold">Opening Date</Label>
                    <Input
                      type="date"
                      name="openingDate"
                      value={formData.openingDate}
                      onChange={handleInput}
                    />
                  </FormGroup>
                </Col>
              </Row>
              <FormGroup>
                <Label>Account Description</Label>
                <Input
                  type="text"
                  name="description"
                  value={formData.description}
                  onChange={handleInput}
                />
              </FormGroup>

              <Button
                color="primary"
                block
                size="lg"
                className="mt-4 py-3 fw-bold shadow-sm"
              >
                Register Customer & Open Account
              </Button>
            </Form>
          </CardBody>
        </Card>
      </Container>
    </Base>
  );
};

export default CreateAccount;
