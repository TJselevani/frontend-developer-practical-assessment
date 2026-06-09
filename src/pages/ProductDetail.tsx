import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Product } from "../types/Product";

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <span>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          style={{
            color: star <= Math.round(rating) ? "#f0ad4e" : "#ddd",
            fontSize: "1rem",
          }}
        >
          ★
        </span>
      ))}
      <span style={{ color: "#888", fontSize: "0.8rem", marginLeft: 4 }}>
        ({rating.toFixed(1)})
      </span>
    </span>
  );
};

const Badge = ({ label }: { label: string }) => (
  <span style={styles.badge}>{label}</span>
);

const InfoRow = ({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) => (
  <tr style={styles.tr}>
    <td style={{ ...styles.td, ...styles.infoLabel }}>{label}</td>
    <td style={styles.td}>{value}</td>
  </tr>
);

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [expandedSection, setExpandedSection] = useState<string | null>(
    "overview",
  );

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await response.json();
        setProduct(data);
      } catch (error) {
        console.error("Failed to fetch product:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <p>Loading product details...</p>;
  if (!product) return <p>Product not found.</p>;

  const toggle = (section: string) =>
    setExpandedSection((prev) => (prev === section ? null : section));

  const sections = [
    { key: "overview", label: "Overview" },
    { key: "shipping", label: "Shipping & Warranty" },
    { key: "dimensions", label: "Dimensions & SKU" },
    { key: "reviews", label: `Reviews (${product.reviews?.length ?? 0})` },
  ];

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h2 style={styles.pageTitle}>Product Details</h2>
        <div style={styles.breadcrumb}>
          <button onClick={() => navigate(-1)} style={styles.backButton}>
            ‹ Back
          </button>
          <span style={styles.breadcrumbText}>Product Details</span>
        </div>
      </header>

      <div style={styles.content}>
        <div style={styles.walletInfo}>
          Inua mkulima wallet balance:{" "}
          <span style={styles.balance}>Kes 2,400.00</span>
        </div>

        <div style={styles.mainLayout}>
          {/* Left Side */}
          <section style={styles.productSection}>
            <div style={styles.productHero}>
              {product.thumbnail && (
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  style={styles.thumbnail}
                />
              )}
              <div style={styles.heroInfo}>
                <h3 style={styles.productTitle}>{product.title}</h3>
                <p style={styles.brand}>
                  {product.brand} · {product.category}
                </p>
                <div
                  style={{
                    display: "flex",
                    gap: 6,
                    flexWrap: "wrap" as const,
                    marginTop: 6,
                  }}
                >
                  {product.tags?.map((tag: string) => (
                    <Badge key={tag} label={tag} />
                  ))}
                </div>
                <div style={{ marginTop: 8 }}>
                  <StarRating rating={product.rating} />
                </div>
              </div>
            </div>

            <div style={styles.divider} />

            {/* Accordion sections */}
            {sections.map(({ key, label }) => (
              <div key={key}>
                <button style={styles.accordionBtn} onClick={() => toggle(key)}>
                  <span>{label}</span>
                  <span style={styles.accordionIcon}>
                    {expandedSection === key ? "▲" : "▼"}
                  </span>
                </button>

                {expandedSection === key && (
                  <div style={styles.accordionBody}>
                    {key === "overview" && (
                      <table style={styles.table}>
                        <tbody>
                          <InfoRow
                            label="Description"
                            value={
                              <span style={{ color: "#555", lineHeight: 1.5 }}>
                                {product.description}
                              </span>
                            }
                          />
                          <InfoRow
                            label="Price"
                            value={
                              <strong style={{ color: "#333" }}>
                                Kes {product.price}
                              </strong>
                            }
                          />
                          <InfoRow
                            label="Discount"
                            value={
                              <span style={{ color: "#c0392b" }}>
                                {product.discountPercentage}% off
                              </span>
                            }
                          />
                          <InfoRow
                            label="Stock"
                            value={`${product.stock} units`}
                          />
                          <InfoRow
                            label="Availability"
                            value={
                              <span
                                style={{
                                  color:
                                    product.availabilityStatus === "In Stock"
                                      ? "#27ae60"
                                      : "#c0392b",
                                  fontWeight: 600,
                                }}
                              >
                                {product.availabilityStatus}
                              </span>
                            }
                          />
                          <InfoRow
                            label="Min. Order Qty"
                            value={`${product.minimumOrderQuantity} units`}
                          />
                          <InfoRow
                            label="Return Policy"
                            value={product.returnPolicy}
                          />
                        </tbody>
                      </table>
                    )}

                    {key === "shipping" && (
                      <table style={styles.table}>
                        <tbody>
                          <InfoRow
                            label="Shipping"
                            value={product.shippingInformation}
                          />
                          <InfoRow
                            label="Warranty"
                            value={product.warrantyInformation}
                          />
                          <InfoRow
                            label="Barcode"
                            value={
                              <span
                                style={{
                                  fontFamily: "monospace",
                                  fontSize: "0.85rem",
                                  color: "#555",
                                }}
                              >
                                {product.meta?.barcode}
                              </span>
                            }
                          />
                          <InfoRow
                            label="QR Code"
                            value={
                              <img
                                src={product.meta?.qrCode}
                                alt="QR Code"
                                style={{
                                  width: 72,
                                  height: 72,
                                  borderRadius: 4,
                                  border: "1px solid #eee",
                                }}
                              />
                            }
                          />
                        </tbody>
                      </table>
                    )}

                    {key === "dimensions" && (
                      <table style={styles.table}>
                        <tbody>
                          <InfoRow
                            label="SKU"
                            value={
                              <span
                                style={{
                                  fontFamily: "monospace",
                                  fontSize: "0.85rem",
                                }}
                              >
                                {product.sku}
                              </span>
                            }
                          />
                          <InfoRow
                            label="Weight"
                            value={`${product.weight} g`}
                          />
                          <InfoRow
                            label="Dimensions"
                            value={`${product.dimensions?.width} × ${product.dimensions?.height} × ${product.dimensions?.depth} cm`}
                          />
                          <InfoRow
                            label="Images"
                            value={
                              <div
                                style={{
                                  display: "flex",
                                  gap: 6,
                                  flexWrap: "wrap" as const,
                                }}
                              >
                                {product.images?.map(
                                  (img: string, i: number) => (
                                    <img
                                      key={i}
                                      src={img}
                                      alt={`Product ${i + 1}`}
                                      style={{
                                        width: 56,
                                        height: 56,
                                        objectFit: "cover",
                                        borderRadius: 4,
                                        border: "1px solid #eee",
                                      }}
                                    />
                                  ),
                                )}
                              </div>
                            }
                          />
                        </tbody>
                      </table>
                    )}

                    {key === "reviews" && (
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column" as const,
                          gap: 12,
                        }}
                      >
                        {product.reviews?.length ? (
                          product.reviews.map((review: any, i: number) => (
                            <div key={i} style={styles.reviewCard}>
                              <div style={styles.reviewHeader}>
                                <span style={styles.reviewerName}>
                                  {review.reviewerName}
                                </span>
                                <StarRating rating={review.rating} />
                              </div>
                              <p style={styles.reviewComment}>
                                "{review.comment}"
                              </p>
                              <span style={styles.reviewDate}>
                                {new Date(review.date).toLocaleDateString(
                                  "en-KE",
                                  {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                  },
                                )}
                              </span>
                            </div>
                          ))
                        ) : (
                          <p style={{ color: "#aaa", fontStyle: "italic" }}>
                            No reviews yet.
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}
                <div style={styles.divider} />
              </div>
            ))}
          </section>

          {/* Right */}
          <section style={styles.selectedSection}>
            <h3 style={styles.sectionTitle}>Selected Products</h3>
            <div style={styles.selectedPlaceholder}>
              {product.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`${product.title} ${index + 1}`}
                  style={styles.smallImage}
                />
              ))}
            </div>
            <button style={styles.deductButton}>Deduct 0.00 KES</button>
          </section>
        </div>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: { display: "flex", flexDirection: "column", gap: "20px" },
  header: { marginBottom: "10px" },
  pageTitle: { fontSize: "1.5rem", margin: "0 0 15px 0", color: "#333" },
  breadcrumb: { display: "flex", alignItems: "center", gap: "15px" },
  backButton: {
    backgroundColor: "#f0ad4e",
    color: "white",
    border: "none",
    padding: "8px 20px",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "0.9rem",
    fontWeight: "bold",
  },
  breadcrumbText: { color: "#999", fontSize: "0.9rem" },
  content: { display: "flex", flexDirection: "column", gap: "25px" },
  walletInfo: { fontSize: "1rem", fontWeight: 500 },
  balance: { fontWeight: "bold" },
  mainLayout: {
    display: "grid",
    gridTemplateColumns: "1.2fr 1fr",
    gap: "30px",
  },

  //########################## LEFT PANEL ###########################
  productSection: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "8px",
    border: "1px solid #ddd",
  },
  productHero: {
    display: "flex",
    gap: 16,
    alignItems: "flex-start",
    marginBottom: 16,
  },
  thumbnail: {
    width: 90,
    height: 90,
    objectFit: "cover",
    borderRadius: 8,
    border: "1px solid #eee",
    flexShrink: 0,
  },
  heroInfo: { flex: 1 },
  productTitle: {
    fontSize: "1rem",
    fontWeight: 700,
    color: "#333",
    margin: "0 0 4px",
  },
  brand: { fontSize: "0.82rem", color: "#888", margin: 0 },
  badge: {
    display: "inline-block",
    backgroundColor: "#fff8e7",
    color: "#b5870a",
    border: "1px solid #f0d58a",
    borderRadius: 20,
    padding: "2px 10px",
    fontSize: "0.75rem",
    fontWeight: 600,
  },
  divider: { height: 1, backgroundColor: "#f0f0f0", margin: "4px 0" },

  accordionBtn: {
    width: "100%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "none",
    border: "none",
    padding: "12px 4px",
    cursor: "pointer",
    fontSize: "0.9rem",
    fontWeight: 600,
    color: "#444",
    textAlign: "left",
  },
  accordionIcon: { fontSize: "0.7rem", color: "#aaa" },
  accordionBody: { paddingBottom: 12 },

  table: { width: "100%", borderCollapse: "collapse" },
  tr: { borderBottom: "1px solid #f5f5f5" },
  td: {
    padding: "9px 6px",
    fontSize: "0.88rem",
    color: "#444",
    verticalAlign: "top",
  },
  infoLabel: {
    color: "#999",
    fontWeight: 600,
    width: "38%",
    whiteSpace: "nowrap",
  },

  reviewCard: {
    backgroundColor: "#fafafa",
    border: "1px solid #eee",
    borderRadius: 8,
    padding: "12px 14px",
  },
  reviewHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  reviewerName: { fontWeight: 600, fontSize: "0.88rem", color: "#333" },
  reviewComment: {
    color: "#555",
    fontSize: "0.85rem",
    margin: "4px 0",
    fontStyle: "italic",
  },
  reviewDate: { fontSize: "0.75rem", color: "#bbb" },

  //########################## RIGHT PANEL ###########################
  selectedSection: { display: "flex", flexDirection: "column", gap: "20px" },
  sectionTitle: { fontSize: "1.1rem", margin: "0 0 15px 0", color: "#444" },
  selectedPlaceholder: {
    backgroundColor: "#fffdf5",
    border: "1px solid #e0d9b5",
    borderRadius: "8px",
    height: "180px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    textAlign: "center",
  },
  placeholderText: {
    color: "#b5a67c",
    fontStyle: "italic",
    fontSize: "0.95rem",
    lineHeight: 1.5,
  },
  deductButton: {
    backgroundColor: "#888",
    color: "white",
    border: "none",
    padding: "15px",
    borderRadius: "8px",
    fontSize: "1rem",
    fontWeight: "bold",
    cursor: "not-allowed",
    marginTop: "auto",
  },

  smallImage: {
    width: "120px",
    borderRadius: "4px",
    marginBottom: "1rem",
  },
};

export default ProductDetail;
