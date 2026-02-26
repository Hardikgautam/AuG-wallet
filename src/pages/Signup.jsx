import {
  Button,
  Form,
  FormGroup,
  Label,
  Input,
  Card,
  CardBody,
  CardHeader,
  Container,
  Row,
  Col,
  Alert,
} from "reactstrap";
import Base from "../components/Base";
import { useState } from "react";
import { signUp } from "../services/userService";

const Signup = () => {
  const [data, setData] = useState({
    fname: "",
    lname: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const submitForm = (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (data.password !== data.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    signUp(data)
      .then((response) => {
        console.log("Success:", response);
        setSuccess(true);
        setData({
          fname: "",
          lname: "",
          email: "",
          password: "",
          confirmPassword: "",
        });
      })
      .catch((err) => {
        console.error("Error:", err);
        if (err.response && err.response.data.message) {
          setError(err.response.data.message);
        } else {
          setError(
            "Registration failed! Please check your connection or try again.",
          );
        }
      });
  };

  return (
    <Base>
      <Container className="mt-5 mb-5">
        <Row>
          <Col md={{ size: 6, offset: 3 }}>
            <Card className="shadow border-0" style={{ borderRadius: "15px" }}>
              <CardHeader
                className="bg-success text-white text-center py-3"
                style={{ borderRadius: "15px 15px 0 0" }}
              >
                <h3 className="mb-0">Create Your Wallet</h3>
              </CardHeader>
              <CardBody className="p-4">
                {/* Error Alert */}
                {error && <Alert color="danger">{error}</Alert>}

                {/* Success Alert */}
                {success && (
                  <Alert color="success">
                    Registration successful!{" "}
                    <a href="/login" className="alert-link">
                      Click here to Login
                    </a>
                    .
                  </Alert>
                )}

                <Form onSubmit={submitForm}>
                  {/* First Name */}
                  <FormGroup floating>
                    <Input
                      id="fname"
                      name="fname"
                      type="text"
                      placeholder="First Name"
                      className="rounded-pill"
                      required
                      value={data.fname}
                      onChange={handleChange}
                      pattern="^[a-zA-Z\s]{2,30}$"
                    />
                    <Label for="fname">First Name</Label>
                  </FormGroup>

                  {/* Last Name */}
                  <FormGroup floating>
                    <Input
                      id="lname"
                      name="lname"
                      type="text"
                      placeholder="Last Name"
                      className="rounded-pill"
                      required
                      value={data.lname}
                      onChange={handleChange}
                      pattern="^[a-zA-Z\s]{2,30}$"
                    />
                    <Label for="lname">Last Name</Label>
                  </FormGroup>

                  {/* Email */}
                  <FormGroup floating>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="Email"
                      className="rounded-pill"
                      required
                      value={data.email}
                      onChange={handleChange}
                    />
                    <Label for="email">Email Address</Label>
                  </FormGroup>

                  {/* Password */}
                  <FormGroup floating>
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      placeholder="Password"
                      className="rounded-pill"
                      required
                      value={data.password}
                      onChange={handleChange}
                      pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$"
                    />
                    <Label for="password">Password</Label>
                  </FormGroup>

                  {/* Confirm Password */}
                  <FormGroup floating>
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      placeholder="Confirm Password"
                      className="rounded-pill"
                      required
                      value={data.confirmPassword}
                      onChange={handleChange}
                    />
                    <Label for="confirmPassword">Confirm Password</Label>
                  </FormGroup>

                  <div className="d-grid gap-2 mt-4">
                    <Button
                      color="success"
                      className="rounded-pill py-2 fw-bold"
                      type="submit"
                    >
                      Register Account
                    </Button>
                  </div>
                </Form>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
    </Base>
  );
};

export default Signup;
