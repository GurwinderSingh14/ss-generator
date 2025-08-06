import LayoutOne from './layout/LayoutOne';
import Link from 'next/link';

export default function Home() {
  return (
    <LayoutOne>
      <section
        style={{
          maxWidth: '700px',
          margin: '5rem auto',
          padding: '0 1rem',
          textAlign: 'center',
          fontFamily: "'Poppins', sans-serif",
          color: '#004d40',
        }}
      >
        <h1
          style={{
            fontSize: '3.5rem',
            fontWeight: '800',
            marginBottom: '1rem',
            lineHeight: '1.1',
          }}
        >
          Welcome to My Website
        </h1>

        <p
          style={{
            fontSize: '1.25rem',
            marginBottom: '2.5rem',
            color: '#2e7d32',
            lineHeight: '1.6',
          }}
        >
          A personal interest site built with Next.js for MTM6407. Explore my projects, learn about me, or get in touch!
        </p>

        <Link href="/projects" style={buttonStyle}>
          View Projects
        </Link>
      </section>
    </LayoutOne>
  );
}

const buttonStyle = {
  display: 'inline-block',
  backgroundColor: '#00796b',
  color: '#fff',
  padding: '0.75rem 2rem',
  borderRadius: '30px',
  textDecoration: 'none',
  fontWeight: '600',
  fontSize: '1.1rem',
  transition: 'background-color 0.3s ease',
  cursor: 'pointer',
  userSelect: 'none',
};

