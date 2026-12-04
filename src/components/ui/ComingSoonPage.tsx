type ComingSoonPageProps = {
  page: string
}

function ComingSoonPage({ page }: ComingSoonPageProps) {
  return (
    <div className="dashboard coming-soon-page">
      <section className="welcome-row">
        <div>
          <div className="eyebrow">VEGA WORKSPACE</div>
          <h1>{page}</h1>
          <p>This area is part of the VEGA practice management workspace.</p>
        </div>
      </section>

      <section className="panel coming-soon-panel">
        <div className="assistant-symbol">✳</div>
        <h2>{page} is coming soon.</h2>
        <p>
          We're building a more organized way to manage your practice.
          This section will be available in a future development step.
        </p>
      </section>

      <footer className="dashboard-footer">
        <span>
          VEGA <span className="footer-dot">·</span> Your practice, in sync.
        </span>
        <span>
          Demo workspace <span className="footer-dot">·</span> Sample data
        </span>
      </footer>
    </div>
  )
}

export default ComingSoonPage