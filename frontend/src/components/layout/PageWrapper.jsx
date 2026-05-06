import Navbar from './Navbar.jsx';

export default function PageWrapper({ children, fullScreen = false, showNav = true }) {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)' }}>
      {showNav && <Navbar />}
      <main style={{
        paddingTop: showNav ? 64 : 0,
        minHeight: '100vh',
        ...(fullScreen ? {} : {
          maxWidth: 1200,
          margin: '0 auto',
          padding: showNav ? '40px 24px' : '0 24px',
        }),
      }}>
        {children}
      </main>
    </div>
  );
}
