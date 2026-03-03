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
  Badge,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "reactstrap";
import Base from "../components/Base";
import { getDocumentsByCustomerId } from "../services/imageService";

const GetDocumentsByCustomerPage = () => {
  const [customerId, setCustomerId] = useState("");
  const [docs, setDocs] = useState([]);
  const [msg, setMsg] = useState({ text: "", color: "" });
  const [loading, setLoading] = useState(false);

  // State for image modal
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedDocName, setSelectedDocName] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!customerId)
      return setMsg({ text: "Please enter a Customer ID.", color: "warning" });

    setLoading(true);
    setDocs([]);
    setMsg({ text: "", color: "" });

    try {
      const res = await getDocumentsByCustomerId(parseInt(customerId));
      const data = res.data.data; // This is the responselist from controller

      if (!data || data.length === 0) {
        setMsg({
          text: "No documents found for this customer.",
          color: "warning",
        });
      } else {
        setDocs(data);
        setMsg({
          text: `Found ${data.length} document(s).`,
          color: "success",
        });
      }
    } catch (err) {
      setMsg({
        text: err.response?.data?.message || "Failed to fetch documents.",
        color: "danger",
      });
    } finally {
      setLoading(false);
    }
  };

  const toggleModal = () => setModalOpen(!modalOpen);

  const handleViewImage = (imageData, docName) => {
    if (imageData) {
      setSelectedImage(`data:image/jpeg;base64,${imageData}`);
      setSelectedDocName(docName || "Document");
      toggleModal();
    }
  };

  const getStatusColor = (status) => {
    // Assuming status could be "ACTIVE", "INACTIVE", etc.
    const statusStr = String(status || "").toUpperCase();
    if (statusStr === "ACTIVE") return "success";
    if (statusStr === "INACTIVE") return "danger";
    if (statusStr === "PENDING") return "warning";
    return "secondary";
  };

  const getStatusText = (status) => {
    return status || "Unknown";
  };

  const getFileTypeColor = (type) => {
    const typeStr = String(type || "").toUpperCase();
    if (typeStr.includes("AADHAR")) return "primary";
    if (typeStr.includes("PAN")) return "success";
    if (typeStr.includes("LICENSE")) return "warning";
    if (typeStr.includes("PASSPORT")) return "info";
    return "secondary";
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "—";
    try {
      return new Date(dateStr).toLocaleDateString();
    } catch {
      return dateStr;
    }
  };

  return (
    <Base>
      <Container className="py-5" style={{ maxWidth: "960px" }}>
        <Card className="shadow border-0">
          <CardBody className="p-4">
            <h3 className="text-center text-info fw-bold mb-4">
              All Documents by Customer
            </h3>

            {msg.text && (
              <Alert
                color={msg.color}
                toggle={() => setMsg({ text: "", color: "" })}
              >
                {msg.text}
              </Alert>
            )}

            <Form onSubmit={handleSubmit}>
              <FormGroup>
                <Label className="fw-bold">
                  Customer ID <span className="text-danger">*</span>
                </Label>
                <Input
                  type="number"
                  min="1"
                  placeholder="Enter Customer ID"
                  value={customerId}
                  onChange={(e) => setCustomerId(e.target.value)}
                  disabled={loading}
                />
              </FormGroup>
              <Button color="info" block className="mt-3" disabled={loading}>
                {loading ? (
                  <>
                    <Spinner size="sm" className="me-2" />
                    Fetching...
                  </>
                ) : (
                  "Fetch All Documents"
                )}
              </Button>
            </Form>

            {docs.length > 0 && (
              <div className="mt-4">
                <h6 className="fw-bold text-secondary mb-3">
                  Documents for Customer #{customerId}:
                </h6>
                <div className="table-responsive">
                  <Table bordered hover size="sm" className="align-middle">
                    <thead className="table-dark">
                      <tr>
                        <th>#</th>
                        <th>Document ID</th>
                        <th>Document Type</th>
                        <th>Document Name</th>
                        <th>File Name</th>
                        <th>Status</th>
                        <th>Upload Date</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {docs.map((doc, idx) => (
                        <tr key={doc.documentid || idx}>
                          <td>{idx + 1}</td>
                          <td>
                            <strong>{doc.documentid}</strong>
                          </td>
                          <td>
                            <Badge color={getFileTypeColor(doc.filetype)}>
                              {doc.filetype || "—"}
                            </Badge>
                          </td>
                          <td>{doc.docname || "—"}</td>
                          <td>
                            <small className="text-muted">
                              {doc.fileName || "—"}
                            </small>
                          </td>
                          <td>
                            <Badge color={getStatusColor(doc.status)}>
                              {getStatusText(doc.status)}
                            </Badge>
                          </td>
                          <td>{formatDate(doc.uploadDate)}</td>
                          <td>
                            {doc.imageData && (
                              <Button
                                color="info"
                                size="sm"
                                onClick={() =>
                                  handleViewImage(doc.imageData, doc.docname)
                                }
                              >
                                <i className="bi bi-eye"></i> View
                              </Button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              </div>
            )}
          </CardBody>
        </Card>
      </Container>

      {/* Image View Modal */}
      <Modal isOpen={modalOpen} toggle={toggleModal} size="lg">
        <ModalHeader toggle={toggleModal}>{selectedDocName}</ModalHeader>
        <ModalBody className="text-center">
          {selectedImage && (
            <img
              src={selectedImage}
              alt={selectedDocName}
              style={{
                maxWidth: "100%",
                maxHeight: "500px",
                objectFit: "contain",
              }}
            />
          )}
        </ModalBody>
        <ModalFooter>
          <Button color="secondary" onClick={toggleModal}>
            Close
          </Button>
        </ModalFooter>
      </Modal>
    </Base>
  );
};

export default GetDocumentsByCustomerPage;
