import React, { useState } from "react";
import { NavLink as ReactLink, useNavigate } from "react-router-dom"; // Added useNavigate
import {
  Collapse,
  Navbar,
  NavbarToggler,
  NavbarBrand,
  Nav,
  NavItem,
  NavLink,
  UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
  NavbarText,
  Button,
} from "reactstrap";

const CustomNavbar = (props) => {
  const [isOpen, setIsOpen] = useState(false);
  const toggle = () => setIsOpen(!isOpen);

  // 1. Mock Authentication State
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const navigate = useNavigate();

  // 2. Handle Action Logic
  const handleAuthAction = () => {
    if (isLoggedIn) {
      // Logic for logging out
      setIsLoggedIn(false);
      navigate("/login");
    } else {
      // Logic for logging in (redirecting to login page)
      navigate("/login");
    }
  };

  return (
    <div>
      <Navbar
        color="primary"
        dark
        expand="md"
        className="shadow px-4 sticky-top"
      >
        <NavbarBrand tag={ReactLink} to="/">
          💰 MyWallet AI
        </NavbarBrand>
        <NavbarToggler onClick={toggle} />

        <Collapse isOpen={isOpen} navbar>
          <Nav className="me-auto" navbar>
            <NavItem>
              <NavLink tag={ReactLink} to="/dashboard">
                Home
              </NavLink>
            </NavItem>

            {/* Only show management hub if logged in */}
            {isLoggedIn && (
              <UncontrolledDropdown nav inNavbar>
                <DropdownToggle nav caret>
                  Management Hubs
                </DropdownToggle>
                <DropdownMenu end className="shadow border-0">
                  <DropdownItem tag={ReactLink} to="/customer-dashboard">
                    Customer Management
                  </DropdownItem>
                  <DropdownItem tag={ReactLink} to="/account-dashboard">
                    Account Management
                  </DropdownItem>
                </DropdownMenu>
              </UncontrolledDropdown>
            )}

            <NavItem>
              <NavLink
                tag={ReactLink}
                to="/ai-assistant"
                className="text-warning fw-bold"
              >
                ✨ Ask AI Assistant
              </NavLink>
            </NavItem>
          </Nav>

          {/* 3. Conditional User Display */}
          {isLoggedIn ? (
            <>
              <NavbarText className="me-3 text-white border-end pe-3">
                User: <strong>Hardik</strong>
              </NavbarText>
              <Button
                color="danger"
                size="sm"
                className="ms-2"
                onClick={handleAuthAction}
              >
                Logout
              </Button>
            </>
          ) : (
            <div className="d-flex">
              <Button
                color="success"
                size="sm"
                className="me-2"
                onClick={() => navigate("/login")}
              >
                Login
              </Button>
              <Button
                color="light"
                outline
                size="sm"
                onClick={() => navigate("/signup")}
              >
                Sign Up
              </Button>
            </div>
          )}
        </Collapse>
      </Navbar>
    </div>
  );
};

export default CustomNavbar;
