import LayoutOne from './layout/LayoutOne';

export default function Home() {
  return (
    <LayoutOne>
      <section style={{ textAlign: 'center', padding: '4rem 2rem' }}>
        <h1 style={{ 
          fontSize: '3rem', 
          color: '#00796b', 
          marginBottom: '1rem', 
          fontWeight: '700', 
          lineHeight: '1.2',
          fontFamily: "'Poppins', sans-serif"
        }}>
          Welcome to My Website
        </h1>
        <p style={{ 
          fontSize: '1.3rem', 
          maxWidth: '600px', 
          margin: '0 auto', 
          color: '#444', 
          lineHeight: '1.6',
          fontFamily: "'Poppins', sans-serif"
        }}>
          This is a personal interest site built with Next.js for MTM6407 — showcasing modern web development techniques, responsive design, and clean code.
        </p>
      </section>
    </LayoutOne>
  );
}
