import { Product } from "../../types/Product";

interface ProductDialogProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductDialog({
  product,
  onClose,
}: ProductDialogProps) {
  if (!product) return null;

  return (
    <div style={styles.overlay}>
      <div style={styles.dialog}>
        <h2>{product.title}</h2>
        <img src={product.thumbnail} alt={product.title} style={styles.image} />
        <p>
          {""}
          <strong>Description: </strong>
          <br />
          {product.description}
        </p>
        <p>
          {" "}
          <strong> Category: </strong>
          {product.category}
        </p>
        <p>
          {" "}
          <strong>Rating: </strong>
          {product.rating}
        </p>
        <p>
          {" "}
          <strong>Price: </strong>${product.price}
        </p>
        <p>
          {" "}
          <strong>discountPercentage: </strong>
          {product.discountPercentage}%
        </p>
        <p>
          {" "}
          <strong>Stock: </strong>
          {product.stock}
        </p>
        <p>
          {" "}
          <strong>tags: </strong>
          {product.tags.join(", ")}
        </p>
        <p>
          {" "}
          <strong>Brand: </strong>
          {product.brand}
        </p>
        <p>
          {" "}
          <strong>SKU: </strong>
          {product.sku}
        </p>
        <p>
          {" "}
          <strong>Weight: </strong>
          {product.weight}
        </p>
        <p>
          {" "}
          <strong>Dimensions: </strong>
          {product.dimensions.width} x {product.dimensions.height} x{" "}
          {product.dimensions.depth}
        </p>
        <p>
          {" "}
          <strong>Warranty Information: </strong>
          {product.warrantyInformation}
        </p>
        <p>
          {" "}
          <strong>Shipping Information: </strong>
          {product.shippingInformation}
        </p>
        <p>
          {" "}
          <strong>Availability:</strong> {product.availabilityStatus}
        </p>
        <p>
          {" "}
          <strong>Return Policy:</strong> {product.returnPolicy}
        </p>
        <p>
          {" "}
          <strong>Minimum Order Quantity:</strong>{" "}
          {product.minimumOrderQuantity}
        </p>

        <p>
          <strong>Created At:</strong> {product.meta.createdAt}
        </p>
        <p>
          <strong>Updated At:</strong> {product.meta.updatedAt}
        </p>
        <p>
          <strong>Barcode:</strong> {product.meta.barcode}
        </p>
        <p>
          <strong>QR Code:</strong>
          <img
            key={product.meta.barcode}
            src={product.meta.qrCode}
            alt={`${product.title} QR Code`}
            style={styles.image}
          />
        </p>

        <div>
          <strong>Images:</strong>
          <br />
          {product.images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`${product.title} ${index + 1}`}
              style={styles.smallImage}
            />
          ))}
        </div>

        <div>
          reviews:
          {product.reviews.map((review, index) => (
            <div key={index} style={styles.reviews}>
              <p>
                {" "}
                <strong>Rating:</strong> {review.rating}
              </p>
              <p>
                {" "}
                <strong>Comment:</strong> {review.comment}
              </p>
              <p>
                {" "}
                <strong>Date:</strong> {review.date}
              </p>
              <p>
                {" "}
                <strong>Reviewer Name:</strong> {review.reviewerName}
              </p>
              <p>
                {" "}
                <strong>Reviewer Email:</strong> {review.reviewerEmail}
              </p>
            </div>
          ))}
        </div>

        <button onClick={onClose} style={styles.closeBtn}>
          Close
        </button>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed" as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  dialog: {
    backgroundColor: "#fff",
    padding: "2rem",
    borderRadius: "8px",
    width: "400px",
    maxHeight: "80vh",
    overflowY: "auto" as const,
  },
  image: {
    width: "100%",
    borderRadius: "4px",
    marginBottom: "1rem",
  },
  smallImage: {
    width: "120px",
    borderRadius: "4px",
    marginBottom: "1rem",
  },
  closeBtn: {
    marginTop: "1rem",
    padding: "0.5rem 1rem",
    backgroundColor: "#282c34",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  reviews: {
    border: "1px solid #ddd",
    padding: "1rem",
    marginBottom: "1rem",
    borderRadius: "4px",
    fontSize: "0.9rem",
  },
};
