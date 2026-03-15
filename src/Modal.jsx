import "./Modal.css";

const Modal = ({ title, children }) => {
  return (
    <div className="modal">
      <h1 className="title">{title}</h1>
      <div>{children}</div>
    </div>
  );
};

export default Modal;
