const links = ['Why Alivio', 'Solutions', 'Community', 'Pricing']
export default function Footer() {
  return <footer className="footer" id="footer"><div className="container"><a className="footer-brand" href="#top">Alivio</a><nav aria-label="Footer navigation">{links.map(link => <a key={link} href="#steps">{link}</a>)}</nav></div></footer>
}
