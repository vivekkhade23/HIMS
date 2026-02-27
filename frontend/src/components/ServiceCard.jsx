function ServiceCard({ item }) {
  return (
    <article className="service-card">
      <h3>{item.title}</h3>
      <p>Status: {item.status}</p>
      <small>Updated: {new Date(item.updatedAt).toLocaleString()}</small>
    </article>
  );
}

export default ServiceCard;
