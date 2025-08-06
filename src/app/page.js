import Link from 'next/link';

export default function Home() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <nav style={{ marginBottom: '1rem' }}>
  
  <Link href="/projects">Projects</Link>
</nav>


      <h1 style={{ fontSize: '2.5rem', color: '#004d40', textAlign: 'center' }}>Welcome to My Site!</h1>
      <p style={{ fontSize: '1.2rem', textAlign: 'center', color: '#333' }}>
        This is my homepage for MTM6407 Web Development IV. Explore the About, Contact, and Projects pages to learn more!
      </p>
    </main>
  );
}
