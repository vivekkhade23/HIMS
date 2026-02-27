function DashboardPage() {
  return (
    <section>
      <h2>Welcome to HIMS Dashboard</h2>
      <p>
        This interface connects independent Node.js microservices for Masters, OPD,
        IPD, Billing, Nursing Station, Lab, Pharmacy, and Radiology.
      </p>
      <div className="grid">
        <article className="info-box">Patient Workflows</article>
        <article className="info-box">Clinical Operations</article>
        <article className="info-box">Diagnostics & Prescriptions</article>
        <article className="info-box">Revenue & Billing Insights</article>
      </div>
    </section>
  );
}

export default DashboardPage;
