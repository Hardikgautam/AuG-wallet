import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  CardHeader,
  CardBody,
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  Alert,
  FormFeedback,
} from "reactstrap";
import Base from "../components/Base";
import { saveCustomer } from "../services/customerService";

const AddCustomer = () => {
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    emailId: "",
    contactNo: "",
    gender: "MALE",
    password: "",
    confirmPassword: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [status, setStatus] = useState({
    loading: false,
    success: "",
    error: "",
  });

  const capRegex = /^[A-Z\s]*$/;
  const numRegex = /^[0-9]*$/;

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const submitForm = (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: "", error: "" });

    if (data.password !== data.confirmPassword) {
      setStatus({
        loading: false,
        success: "",
        error: "Passwords do not match!",
      });
      return;
    }

    const strictCap = /^[A-Z\s]+$/;
    if (
      !strictCap.test(data.firstName) ||
      !strictCap.test(data.lastName) ||
      !strictCap.test(data.city) ||
      !strictCap.test(data.state)
    ) {
      setStatus({
        loading: false,
        success: "",
        error:
          "Please ensure all name and location fields are in CAPITAL LETTERS.",
      });
      return;
    }

    saveCustomer(data)
      .then((response) => {
        setStatus({
          loading: false,
          success: `Success! ${response.data.message}. ID: ${response.data.data}`,
          error: "",
        });
        setData({
          firstName: "",
          lastName: "",
          emailId: "",
          contactNo: "",
          gender: "MALE",
          password: "",
          confirmPassword: "",
          addressLine1: "",
          addressLine2: "",
          city: "",
          state: "",
          pincode: "",
        });
      })
      .catch((err) => {
        setStatus({
          loading: false,
          success: "",
          error: "Submission failed. Check backend connection.",
        });
      });
  };

  return (
    <Base>
      <Container className="mt-4 mb-5">
        <Row>
          <Col md={{ size: 8, offset: 2 }}>
            <Card className="shadow-lg border-0">
              <CardHeader className="bg-dark text-white text-center py-3">
                <h4>Customer Registration</h4>
              </CardHeader>
              <CardBody className="p-4">
                {status.success && (
                  <Alert color="success">{status.success}</Alert>
                )}
                {status.error && <Alert color="danger">{status.error}</Alert>}

                <Form onSubmit={submitForm}>
                  <h5 className="text-primary mb-3">Personal Info</h5>
                  <Row>
                    <Col md={6}>
                      <FormGroup>
                        <Label>First Name</Label>
                        <Input
                          name="firstName"
                          value={data.firstName}
                          onChange={handleChange}
                          invalid={
                            data.firstName !== "" &&
                            !capRegex.test(data.firstName)
                          }
                          placeholder="EX: HARDIK"
                          required
                        />
                        <FormFeedback>
                          Please use ONLY CAPITAL LETTERS.
                        </FormFeedback>
                      </FormGroup>
                    </Col>
                    <Col md={6}>
                      <FormGroup>
                        <Label>Last Name</Label>
                        <Input
                          name="lastName"
                          value={data.lastName}
                          onChange={handleChange}
                          invalid={
                            data.lastName !== "" &&
                            !capRegex.test(data.lastName)
                          }
                          placeholder="EX: SHARMA"
                          required
                        />
                        <FormFeedback>
                          Please use ONLY CAPITAL LETTERS.
                        </FormFeedback>
                      </FormGroup>
                    </Col>
                  </Row>

                  <Row>
                    <Col md={6}>
                      <FormGroup>
                        <Label>Email ID</Label>
                        <Input
                          type="email"
                          name="emailId"
                          value={data.emailId}
                          onChange={handleChange}
                          required
                        />
                      </FormGroup>
                    </Col>
                    <Col md={6}>
                      <FormGroup>
                        <Label>Contact Number</Label>
                        <Input
                          name="contactNo"
                          value={data.contactNo}
                          onChange={handleChange}
                          invalid={
                            data.contactNo !== "" &&
                            (!numRegex.test(data.contactNo) ||
                              data.contactNo.length > 10)
                          }
                          placeholder="10 digits"
                          required
                        />
                        <FormFeedback>Must be exactly 10 digits.</FormFeedback>
                      </FormGroup>
                    </Col>
                  </Row>

                  <Row>
                    <Col md={4}>
                      <FormGroup>
                        <Label>Gender</Label>
                        <Input
                          type="select"
                          name="gender"
                          value={data.gender}
                          onChange={handleChange}
                        >
                          <option value="MALE">Male</option>
                          <option value="FEMALE">Female</option>
                        </Input>
                      </FormGroup>
                    </Col>
                    <Col md={4}>
                      <FormGroup>
                        <Label>Password</Label>
                        <Input
                          type="password"
                          name="password"
                          value={data.password}
                          onChange={handleChange}
                          required
                        />
                      </FormGroup>
                    </Col>
                    <Col md={4}>
                      <FormGroup>
                        <Label>Confirm Password</Label>
                        <Input
                          type="password"
                          name="confirmPassword"
                          value={data.confirmPassword}
                          onChange={handleChange}
                          invalid={
                            data.confirmPassword !== "" &&
                            data.confirmPassword !== data.password
                          }
                          required
                        />
                        <FormFeedback>Passwords do not match!</FormFeedback>
                      </FormGroup>
                    </Col>
                  </Row>

                  <hr className="my-4" />
                  <h5 className="text-primary mb-3">Address Information</h5>
                  <Row>
                    <Col md={6}>
                      <FormGroup>
                        <Label>Address Line 1</Label>
                        <Input
                          name="addressLine1"
                          value={data.addressLine1}
                          onChange={handleChange}
                          required
                        />
                      </FormGroup>
                    </Col>
                    <Col md={6}>
                      <FormGroup>
                        <Label>Address Line 2</Label>
                        <Input
                          name="addressLine2"
                          value={data.addressLine2}
                          onChange={handleChange}
                        />
                      </FormGroup>
                    </Col>
                  </Row>

                  <Row>
                    <Col md={4}>
                      <FormGroup>
                        <Label>City</Label>
                        <Input
                          name="city"
                          value={data.city}
                          onChange={handleChange}
                          invalid={
                            data.city !== "" && !capRegex.test(data.city)
                          }
                          placeholder="PANIPAT"
                          required
                        />
                      </FormGroup>
                    </Col>
                    <Col md={4}>
                      <FormGroup>
                        <Label>State</Label>
                        <Input
                          name="state"
                          value={data.state}
                          onChange={handleChange}
                          invalid={
                            data.state !== "" && !capRegex.test(data.state)
                          }
                          placeholder="HARYANA"
                          required
                        />
                      </FormGroup>
                    </Col>
                    <Col md={4}>
                      <FormGroup>
                        <Label>Pincode</Label>
                        <Input
                          name="pincode"
                          value={data.pincode}
                          onChange={handleChange}
                          invalid={
                            data.pincode !== "" &&
                            (!numRegex.test(data.pincode) ||
                              data.pincode.length > 6)
                          }
                          placeholder="6 digits"
                          required
                        />
                      </FormGroup>
                    </Col>
                  </Row>

                  <Button
                    color="dark"
                    block
                    className="mt-4 py-2 fw-bold"
                    disabled={status.loading}
                  >
                    {status.loading ? "Processing..." : "Register Customer"}
                  </Button>
                </Form>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
    </Base>
  );
};

export default AddCustomer;
