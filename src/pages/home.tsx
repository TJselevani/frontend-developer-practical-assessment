import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { isAuthenticated, user } = useAuth();
  return (
    <div style={styles.container}>
      <h1>Welcome to the Home Page</h1>
      {isAuthenticated ? (
        <p>Hi there, {user}!</p>
      ) : (
        <p>Please sign in to view products</p>
      )}
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "center",
    marginTop: "50px",
  },
};
