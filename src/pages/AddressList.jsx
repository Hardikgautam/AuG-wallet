import React, { useState } from "react";
import { Container, Table, Button, ButtonGroup, Alert } from "reactstrap";
import Base from "../components/Base";
import {
  getAddressesWithNotNullLine2,
  getAddressesWithNullLine2,
} from "../services/addressService";

const AddressList = () => {
  const [addresses, setAddresses] = useState([]);
  const [title, setTitle] = useState("Select a Filter to View Addresses");

  const loadAddresses = (type) => {
    const apiCall =
      type === "NULL"
        ? getAddressesWithNullLine2()
        : getAddressesWithNotNullLine2();

    apiCall
      .then((res) => {
        setAddresses(res.data.data);
        setTitle(
          type === "NULL"
            ? "Addresses with Missing Line 2"
            : "Addresses with Complete Info",
        );
      })
      .catch((err) => {
        console.error(err);
        alert("Error fetching data");
      });
  };

  return (
    <Base>
      <Container className="mt-5">
        <h3 className="mb-4">{title}</h3>

        <ButtonGroup className="mb-4">
          <Button color="primary" onClick={() => loadAddresses("NOT_NULL")}>
            View Not Null Line 2
          </Button>
          <Button color="secondary" onClick={() => loadAddresses("NULL")}>
            View Null Line 2
          </Button>
        </ButtonGroup>

        {addresses.length > 0 ? (
          <Table striped bordered hover responsive>
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Line 1</th>
                <th>Line 2</th>
                <th>City</th>
                <th>State</th>
                <th>Pincode</th>
              </tr>
            </thead>
            <tbody>
              {addresses.map((addr) => (
                <tr key={addr.addressid}>
                  <td>{addr.addressid}</td>
                  <td>{addr.addressline1}</td>
                  <td>
                    {addr.addressline2 || (
                      <span className="text-danger italic">N/A</span>
                    )}
                  </td>
                  <td>{addr.city}</td>
                  <td>{addr.state}</td>
                  <td>{addr.pincode}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        ) : (
          <Alert color="info">No addresses loaded. Click a button above.</Alert>
        )}
      </Container>
    </Base>
  );
};

export default AddressList;
