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
  Alert,
  Spinner,
  Table,
  Row,
  Col,
} from "reactstrap";
import Base from "../components/Base";
import { getDocumentById } from "../services/imageService";

const GetDocumentByIdPage = () => {
  const [docId, setDocId] = useState("");
  const [doc, setDoc] = useState(null);
  const [msg, setMsg] = useState({ text: "", color: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!docId)
      return setMsg({ text: "Please enter a Document ID.", color: "warning" });

    setLoading(true);
    setDoc(null);
    setMsg({ text: "", color: "" });

    try {
      const res = await getDocumentById(parseInt(docId));
      // res.data.data contains the Map we created in Spring Boot
      setDoc(res.data.data);
      setMsg({ text: res.data.message || "Success", color: "success" });
    } catch (err) {
      setMsg({
        text:
          err.response?.data?.message ||
          "Document not found or error reading file.",
        color: "danger",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Base>
      <Container
        className="py-5"
        style={{ maxWidth: doc ? "1000px" : "600px" }}
      >
        <Card className="shadow border-0">
          <CardBody className="p-4">
            <h3 className="text-center text-info fw-bold mb-4">
              Document Retrieval System
            </h3>

            {msg.text && (
              <Alert
                color={msg.color}
                toggle={() => setMsg({ text: "", color: "" })}
              >
                {msg.text}
              </Alert>
            )}

            <Form onSubmit={handleSubmit} className="mb-4">
              <FormGroup>
                <Label className="fw-bold">Enter Document ID</Label>
                <div className="d-flex gap-2">
                  <Input
                    type="number"
                    placeholder="e.g. 1"
                    value={docId}
                    onChange={(e) => setDocId(e.target.value)}
                    disabled={loading}
                  />
                  <Button
                    color="info"
                    disabled={loading}
                    style={{ minWidth: "120px" }}
                  >
                    {loading ? <Spinner size="sm" /> : "Fetch"}
                  </Button>
                </div>
              </FormGroup>
            </Form>

            {doc && (
              <div className="mt-4 animate__animated animate__fadeIn">
                <Row>
                  {/* Left Column: Details */}
                  <Col lg={5}>
                    <h6 className="fw-bold text-secondary text-uppercase small">
                      Metadata
                    </h6>
                    <Table
                      bordered
                      hover
                      responsive
                      size="sm"
                      className="mt-2 shadow-sm"
                    >
                      <tbody>
                        {Object.entries(doc)
                          .filter(([key]) => key !== "imageData") // Hide the giant Base64 string from table
                          .map(([key, val]) => (
                            <tr key={key}>
                              <th
                                className="bg-light text-capitalize"
                                style={{ width: "40%" }}
                              >
                                {key}
                              </th>
                              <td style={{ fontSize: "0.85rem" }}>
                                {String(val)}
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </Table>
                  </Col>

                  {/* Right Column: Image Preview */}
                  <Col lg={7} className="text-center">
                    <h6 className="fw-bold text-secondary text-uppercase small">
                      Image Preview
                    </h6>
                    <div className="border rounded p-3 bg-white shadow-sm">
                      {doc.imageData ? (
                        <img
                          // This uses the Base64 string from the backend
                          src={`data:${doc.filetype || "image/jpeg"};base64,${doc.imageData}`}
                          alt="Document"
                          className="img-fluid rounded border"
                          style={{ maxHeight: "400px", cursor: "zoom-in" }}
                          onClick={() => {
                            // Helper: Open image in new tab
                            const newTab = window.open();
                            newTab.document.write(
                              `<img src="data:image/jpeg;base64,${doc.imageData}" />`,
                            );
                          }}
                        />
                      ) : (
                        <div className="py-5 text-muted">
                          No image data available
                        </div>
                      )}
                    </div>
                    <p
                      className="mt-2 mb-0 x-small text-muted"
                      style={{ fontSize: "0.7rem" }}
                    >
                      Stored at:{" "}
                      <code className="text-info">{doc.filePath}</code>
                    </p>
                  </Col>
                </Row>
              </div>
            )}
          </CardBody>
        </Card>
      </Container>
    </Base>
  );
};

export default GetDocumentByIdPage;
