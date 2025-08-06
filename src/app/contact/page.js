export default function Contact() {
  return (
    <main style={{
      maxWidth: '900px',
      margin: '3rem auto',
      padding: '2.5rem',
      fontFamily: 'Arial, sans-serif',
      lineHeight: '1.8',
      backgroundColor: '#fefefe',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
      color: '#333'
    }}>
      <h1 style={{ textAlign: 'center', color: '#00796b', marginBottom: '1.5rem' }}>
        Contact Me
      </h1>

      <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
        I’m always open to connecting with fellow developers, potential collaborators, or anyone interested in web development.
      </p>

      <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>
        Please feel free to reach out by email at: <br />
        <strong>
          <a href="mailto:avneet@example.com" style={{ color: '#00796b', textDecoration: 'underline' }}>
            garry@example.com
          </a>
        </strong>
      </p>

      <section>
        <h2 style={{ color: '#004d40', marginBottom: '0.75rem' }}>Connect on Social Media</h2>
        <ul style={{ listStyle: 'none', paddingLeft: 0, fontSize: '1.05rem' }}>
          <li>
            <a href="https://www.linkedin.com/in/gurwinder-singh-6337b52a9/" target="_blank" rel="noopener noreferrer" style={{ color: '#00796b', textDecoration: 'underline' }}>
              LinkedIn
            </a>
          </li>
          <li>
            <a href="https://github.com/GurwinderSingh14" target="_blank" rel="noopener noreferrer" style={{ color: '#00796b', textDecoration: 'underline' }}>
              GitHub
            </a>
          </li>
          <li>
            <a href="https://twitter.com/gurwinder" target="_blank" rel="noopener noreferrer" style={{ color: '#00796b', textDecoration: 'underline' }}>
              Twitter
            </a>
          </li>
        </ul>
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h2 style={{ color: '#004d40', marginBottom: '0.75rem' }}>Send me a message</h2>
        <p style={{ fontSize: '1.05rem' }}>
          A contact form will be available soon. Meanwhile, you can send me an email or reach out on social media.
        </p>
      </section>
    </main>
  );
}
