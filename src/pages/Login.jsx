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
import { useNavigate } from "react-router-dom";
import { login } from "../services/userService";

const Login = () => {
  const navigate = useNavigate();

  const [loginDetails, setLoginDetails] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setLoginDetails({
      ...loginDetails,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    login(loginDetails)
      .then((res) => {
        console.log("Login Success:", res.data);
        localStorage.setItem("user_data", JSON.stringify(res.data));

        navigate("/");
      })
      .catch((err) => {
        console.error(err);
        setError("Invalid Email or Password. Please try again.");
      });
  };

  return (
    <Base>
      <Container className="mt-5">
        <Row>
          <Col md={{ size: 6, offset: 3 }}>
            <Card className="shadow border-0" style={{ borderRadius: "15px" }}>
              <CardHeader
                className="bg-primary text-white text-center py-3"
                style={{ borderRadius: "15px 15px 0 0" }}
              >
                <h3 className="mb-0">Secure Login</h3>
              </CardHeader>
              <CardBody className="p-4">
                <div className="text-center mb-4">
                  <p className="text-muted">
                    Enter your credentials to access your wallet
                  </p>
                </div>

                {error && <Alert color="danger">{error}</Alert>}

                <Form onSubmit={handleLogin}>
                  <FormGroup floating>
                    <Input
                      id="email"
                      name="email"
                      placeholder="Email"
                      type="email"
                      className="rounded-pill"
                      required
                      value={loginDetails.email}
                      onChange={handleChange}
                    />
                    <Label for="email">Email Address</Label>
                  </FormGroup>

                  <FormGroup floating>
                    <Input
                      id="password"
                      name="password"
                      placeholder="Password"
                      type="password"
                      className="rounded-pill"
                      required
                      value={loginDetails.password}
                      onChange={handleChange}
                    />
                    <Label for="password">Password</Label>
                  </FormGroup>

                  <div className="d-grid gap-2 mt-4">
                    <Button
                      type="submit"
                      color="primary"
                      className="rounded-pill py-2 fw-bold"
                    >
                      Login to Wallet
                    </Button>
                    <Button
                      color="link"
                      size="sm"
                      className="text-decoration-none"
                    >
                      Forgot Password?
                    </Button>
                  </div>
                </Form>
              </CardBody>
            </Card>

            <div className="text-center mt-3">
              <p>
                Don't have an account?{" "}
                <a href="/signup" className="fw-bold text-primary">
                  Sign Up
                </a>
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </Base>
  );
};

export default Login;
