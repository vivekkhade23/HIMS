function ServiceCard({ item }) {
  return (
    <article className="service-card record-card">
      <h3>{item.title}</h3>
      <p>
        <strong>Status:</strong> {item.status}
      </p>
      <small>Updated: {new Date(item.updatedAt).toLocaleString()}</small>
    </article>
  );
}

export default ServiceCard;
