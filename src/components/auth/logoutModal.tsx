import { useState } from "react";

interface LogoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const LogoutModal = ({ isOpen, onClose, onConfirm }: LogoutModalProps) => {
  const [confirmHovered, setConfirmHovered] = useState(false);
  const [cancelHovered, setCancelHovered] = useState(false);

  if (!isOpen) return null;

  return (
    <div style={styles.backdrop}>
      <div style={styles.modal}>
        <h2 style={styles.title}>Log Out?</h2>

        <img
          src="phone-mobile-svgrepo-com.svg"
          alt="Phone transfer"
          width={48}
          height={48}
        />

        <p style={styles.message}>Are you sure you want to log out?</p>

        <div style={styles.actions}>
          <button
            onClick={onClose}
            style={{
              ...styles.cancelBtn,
              ...(cancelHovered ? styles.cancelBtnHover : {}),
            }}
            onMouseEnter={() => setCancelHovered(true)}
            onMouseLeave={() => setCancelHovered(false)}
          >
            Back
          </button>
          <button
            onClick={onConfirm}
            style={{
              ...styles.confirmBtn,
              ...(confirmHovered ? styles.confirmBtnHover : {}),
            }}
            onMouseEnter={() => setConfirmHovered(true)}
            onMouseLeave={() => setConfirmHovered(false)}
          >
            Yes, log out
          </button>
        </div>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  backdrop: {
    position: "fixed",
    inset: 0,
    zIndex: 50,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0, 0, 0, 0.45)",
  },
  modal: {
    width: "100%",
    maxWidth: 420,
    borderRadius: 12,
    backgroundColor: "#ffffff",
    padding: "36px 32px 28px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: 700,
    color: "#111111",
    margin: "0 0 24px",
    letterSpacing: "-0.02em",
  },
  iconWrapper: {
    width: 72,
    height: 72,
    borderRadius: "50%",
    backgroundColor: "#F5F5F5",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  message: {
    fontSize: 14,
    color: "#555555",
    margin: "0 0 28px",
    lineHeight: 1.5,
  },
  actions: {
    display: "flex",
    gap: 12,
    width: "100%",
  },
  cancelBtn: {
    flex: 1,
    padding: "11px 0",
    borderRadius: 8,
    border: "1.5px solid #D1D5DB",
    backgroundColor: "#ffffff",
    color: "#111111",
    fontWeight: 600,
    fontSize: 14,
    cursor: "pointer",
    transition: "background-color 0.15s",
  },
  cancelBtnHover: {
    backgroundColor: "#F9FAFB",
  },
  confirmBtn: {
    flex: 1,
    padding: "11px 0",
    borderRadius: 8,
    border: "none",
    backgroundColor: "#111111",
    color: "#ffffff",
    fontWeight: 600,
    fontSize: 14,
    cursor: "pointer",
    transition: "background-color 0.15s",
  },
  confirmBtnHover: {
    backgroundColor: "#333333",
  },
};

export default LogoutModal;
