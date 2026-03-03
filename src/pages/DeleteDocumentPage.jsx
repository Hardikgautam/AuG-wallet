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
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "reactstrap";
import Base from "../components/Base";
import { deleteDocument } from "../services/imageService";

const DeleteDocumentPage = () => {
  const [docId, setDocId] = useState("");
  const [msg, setMsg] = useState({ text: "", color: "" });
  const [loading, setLoading] = useState(false);
  const [modal, setModal] = useState(false);

  const handleDelete = async () => {
    setModal(false);
    setLoading(true);
    setMsg({ text: "", color: "" });
    try {
      const res = await deleteDocument(parseInt(docId));
      setMsg({
        text: res.data.message || "Document deleted successfully!",
        color: "success",
      });
      setDocId("");
    } catch (err) {
      setMsg({
        text:
          err.response?.data?.message || "Document not found or delete failed.",
        color: "danger",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!docId)
      return setMsg({ text: "Please enter a Document ID.", color: "warning" });
    setModal(true);
  };

  return (
    <Base>
      <Container className="py-5" style={{ maxWidth: "500px" }}>
        <Card className="shadow border-0">
          <CardBody className="p-4">
            <h3 className="text-center text-danger fw-bold mb-4">
              Delete Document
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
                  Document ID <span className="text-danger">*</span>
                </Label>
                <Input
                  type="number"
                  min="1"
                  placeholder="Enter Document ID to delete"
                  value={docId}
                  onChange={(e) => setDocId(e.target.value)}
                  disabled={loading}
                />
              </FormGroup>
              <Button color="danger" block className="mt-3" disabled={loading}>
                {loading ? (
                  <>
                    <Spinner size="sm" className="me-2" />
                    Deleting...
                  </>
                ) : (
                  "🗑️ Delete Document"
                )}
              </Button>
            </Form>
          </CardBody>
        </Card>

        {/* Confirm Modal */}
        <Modal isOpen={modal} toggle={() => setModal(false)} centered>
          <ModalHeader toggle={() => setModal(false)}>
            Confirm Delete
          </ModalHeader>
          <ModalBody>
            Are you sure you want to delete{" "}
            <strong>Document ID: {docId}</strong>? This action cannot be undone.
          </ModalBody>
          <ModalFooter>
            <Button color="danger" onClick={handleDelete}>
              Yes, Delete
            </Button>
            <Button color="secondary" onClick={() => setModal(false)}>
              Cancel
            </Button>
          </ModalFooter>
        </Modal>
      </Container>
    </Base>
  );
};

export default DeleteDocumentPage;
