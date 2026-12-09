const links = ['Why Alivio', 'Solutions', 'Community', 'Pricing']
export default function Header() {
  return <header className="site-header"><div className="nav container"><a className="brand" href="#top">Alivio</a><nav aria-label="Main navigation">{links.map(link => <a key={link} href="#steps">{link}</a>)}</nav><div className="nav-actions"><a href="#footer">Sign in</a><a className="button nav-button" href="#product">Start Trial</a></div></div></header>
}
