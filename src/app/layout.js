import Link from 'next/link';

export const metadata = {
  title: 'My MTM6407 Site',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        style={{
          margin: 0,
          padding: 0,
          backgroundColor: '#eef2f3',
          fontFamily: "'Poppins', sans-serif",
        }}
      >
        <nav
          style={{
            padding: '1rem',
            backgroundColor: '#004d40',
            color: 'white',
            display: 'flex',
            justifyContent: 'center',
            gap: '2rem',
          }}
        >
          <Link href="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
          <Link href="/about" style={{ color: 'white', textDecoration: 'none' }}>About</Link>
          <Link href="/contact" style={{ color: 'white', textDecoration: 'none' }}>Contact</Link>
        </nav>

        {children}
      </body>
    </html>
  );
}
