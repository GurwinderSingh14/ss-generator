export default function Projects() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2rem', color: '#00796b' }}>My Projects</h1>
      <p style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
        Here are some cool projects I’ve built during my web development journey.
      </p>

      <ul style={{ paddingLeft: '1.2rem' }}>
        <li>🌐 Portfolio Website</li>
        <li>📱 React To-Do App</li>
        <li>🛒 E-commerce Mockup</li>
        <li>🖼️ Image Gallery with CSS Grid</li>
      </ul>
    </main>
  );
}
