export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>© {new Date().getFullYear()} Recipe Explorer • Built with React + Vite</p>
      </div>
    </footer>
  );
}
