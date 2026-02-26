import React from "react";
import { Container, Row, Col, Nav, NavLink } from "reactstrap";
import { NavLink as ReactLink } from "react-router-dom";

const CustomFooter = () => {
  return (
    <footer className="bg-dark text-white pt-5 pb-3 mt-auto">
      <Container>
        <Row>
          {/* Column 1: Brand/About */}
          <Col md="3" className="mb-4">
            <h5 className="text-warning">💰 MyWallet AI</h5>
            <p className="text-light small">
              The smartest way to manage your digital assets. Powered by
              advanced AI to help you save and spend wiser.
            </p>
          </Col>

          {/* Column 2: Dashboards (Management) */}
          <Col md="3" className="mb-4 text-center">
            <h5 className="text-white">Management</h5>
            <Nav vertical>
              <NavLink
                tag={ReactLink}
                to="/customer-dashboard"
                className="text-white-50 p-1"
              >
                Customer Hub
              </NavLink>
              <NavLink
                tag={ReactLink}
                to="/account-dashboard"
                className="text-white-50 p-1"
              >
                Account Hub
              </NavLink>
              <NavLink
                tag={ReactLink}
                to="/transaction-dashboard"
                className="text-white-50 p-1"
              >
                Transactions
              </NavLink>
              <NavLink
                tag={ReactLink}
                to="/address-dashboard"
                className="text-white-50 p-1"
              >
                Address Audit
              </NavLink>
            </Nav>
          </Col>

          {/* Column 3: Intelligent Services */}
          <Col md="3" className="mb-4 text-center">
            <h5 className="text-white">Smart Tools</h5>
            <Nav vertical>
              {/* This points to your new AI Page */}
              <NavLink
                tag={ReactLink}
                to="/ai-assistant"
                className="text-info fw-bold p-1"
              >
                ✨ AI Assistant
              </NavLink>
              <NavLink
                tag={ReactLink}
                to="/search-accounts"
                className="text-white-50 p-1"
              >
                Global Search
              </NavLink>
              <NavLink
                tag={ReactLink}
                to="/view-addresses"
                className="text-white-50 p-1"
              >
                Address Reports
              </NavLink>
            </Nav>
          </Col>

          {/* Column 4: Social/Contact */}
          <Col md="3" className="mb-4 text-end">
            <h5 className="text-white">Connect</h5>
            <div className="d-flex justify-content-end gap-3 mb-3">
              <a
                href="https://www.instagram.com/hardik_sharma.08?igsh=czI4MXU5M3Bodjdv"
                className="text-white-50"
              >
                <i className="fab fa-facebook"></i>
              </a>
              <a
                href="https://www.snapchat.com/add/hardikgautam108?share_id=56_ltIu8dpE&locale=en-US"
                className="text-white-50"
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/hardik-3027a5321?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                className="text-white-50"
              >
                <i className="fab fa-linkedin"></i>
              </a>
            </div>
            <p className="text-white-50 small mb-0">hardik@mywallet.ai</p>
          </Col>
        </Row>

        <hr className="border-secondary opacity-25" />

        <Row>
          <Col className="text-center">
            <p className="text-white-50 small">
              &copy; 2026 Created by{" "}
              <strong className="text-white">Hardik</strong>. All Rights
              Reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default CustomFooter;
