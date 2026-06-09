import React from "react";
import { Product } from "../../types/Product";

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onViewDetails,
}) => {
  return (
    <div style={styles.card}>
      <div style={styles.imageContainer}>
        <img src={product.thumbnail} alt={product.title} style={styles.image} />
      </div>
      <div style={styles.content}>
        <span style={styles.category}>{product.category}</span>
        <h3 style={styles.title}>{product.title}</h3>
        <div style={styles.footer}>
          <span style={styles.price}>${product.price.toFixed(2)}</span>
          <div style={styles.rating}>
            <span style={styles.star}>★</span>
            <span>{product.rating}</span>
          </div>
        </div>
      </div>

      <button
        style={styles.viewDetailsButton}
        onClick={() => onViewDetails(product)}
      >
        View Details
      </button>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    overflow: "hidden" as const,
    display: "flex",
    flexDirection: "column" as const,
    transition: "transform 0.2s ease-in-out",
    cursor: "pointer",
    height: "100%",
  },
  imageContainer: {
    width: "100%",
    height: "200px",
    overflow: "hidden",
    backgroundColor: "#f5f5f5",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "contain" as const,
  },
  content: {
    padding: "1.25rem",
    display: "flex",
    flexDirection: "column" as const,
    flexGrow: 1,
  },
  category: {
    fontSize: "0.75rem",
    textTransform: "uppercase" as const,
    color: "#717171",
    letterSpacing: "0.05em",
    marginBottom: "0.5rem",
  },
  title: {
    fontSize: "1.1rem",
    margin: "0 0 1rem 0",
    color: "#222",
    fontWeight: 600,
    lineHeight: 1.4,
  },
  footer: {
    marginTop: "auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: {
    fontSize: "1.25rem",
    fontWeight: "bold" as const,
    color: "#282c34",
  },
  rating: {
    display: "flex",
    alignItems: "center",
    gap: "0.25rem",
    fontSize: "0.9rem",
    color: "#444",
  },
  star: {
    color: "#ffb400",
  },
  viewDetailsButton: {
    margin: "1rem",
    padding: "0.5rem 0.75rem",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#0b131d",
    color: "#fff",
    fontWeight: 600 as const,
    cursor: "pointer",
    alignSelf: "stretch" as const,
  },
};

export default ProductCard;
