import CustomNavbar from "./CustomNavbar";
import CustomFooter from "./CustomerFooter";

const Base = ({ title = "Welcome to our Website", children }) => {
  return (
    <div className="app-container">
      <div className="container-fluid p-0 m-0">
        <CustomNavbar />
        <div className="mmain-content container mt-3">{children}</div>
        <CustomFooter />
      </div>
    </div>
  );
};

export default Base;
