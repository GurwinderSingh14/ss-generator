export default function About() {
  return (
    <main style={{
      maxWidth: '900px',
      margin: '3rem auto',
      padding: '2.5rem',
      fontFamily: 'Arial, sans-serif',
      lineHeight: '1.8',
      backgroundColor: '#f9f9f9',
      borderRadius: '12px',
      boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
      color: '#333'
    }}>
      <h1 style={{ textAlign: 'center', color: '#00796b', marginBottom: '1.5rem' }}>
        About Me
      </h1>

      <section>
        <p style={{ fontSize: '1.1rem' }}>
          Hi! I'm <strong>Avneet</strong>, a web development student currently enrolled in MTM6407 – Web Development IV. I’m passionate about building modern, responsive websites and exploring creative solutions using today's web technologies.
        </p>
        <p style={{ fontSize: '1.1rem' }}>
          This static site was built using <strong>Next.js</strong>, and it's part of my coursework to understand static site generation, layout management, and routing in modern frameworks.
        </p>
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h2 style={{ color: '#004d40' }}>💻 Skills & Tools</h2>
        <ul style={{ paddingLeft: '1.5rem', fontSize: '1.05rem' }}>
          <li>HTML5, CSS3, JavaScript (ES6+)</li>
          <li>React.js & Next.js</li>
          <li>Responsive Design & Mobile-First Development</li>
          <li>Git & GitHub for version control</li>
          <li>Basic design with Figma, Canva, and Photoshop</li>
        </ul>
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h2 style={{ color: '#004d40' }}>🌟 Interests</h2>
        <p style={{ fontSize: '1.05rem' }}>
          Outside of coding, I enjoy graphic design, photography, and learning new tech tools. I also love participating in hackathons and collaborating on group projects that challenge my creativity and problem-solving skills.
        </p>
      </section>

      <section style={{ marginTop: '2rem' }}>
        <h2 style={{ color: '#004d40' }}>📫 Contact</h2>
        <p style={{ fontSize: '1.05rem' }}>
          Want to connect? Check out the <a href="/contact" style={{ color: '#00796b', textDecoration: 'underline' }}>Contact</a> page to get in touch with me.
        </p>
      </section>
    </main>
  );
}
