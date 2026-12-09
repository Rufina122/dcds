const links = ['Why Alivio', 'Solutions', 'Community', 'Pricing']
export default function Header() {
  return <header className="h-[78px] border-b border-[#e5e5e5] bg-white max-md:h-auto max-md:min-h-[68px]">
    <div className="mx-auto flex h-full w-[calc(100%-48px)] max-w-[1110px] items-center justify-between gap-8 max-md:flex-wrap max-md:gap-3 max-md:py-3 max-md:w-[calc(100%-36px)]">
      <a className="text-[25px] font-bold text-[#01996d] no-underline" href="#top">Alivio</a>
      <nav className="flex items-center gap-10 max-md:order-3 max-md:w-full max-md:justify-between max-md:gap-2" aria-label="Main navigation">
        {links.map(link => <a className="text-[15px] text-[#292929] no-underline max-md:text-[13px]" key={link} href="#steps">{link}</a>)}
      </nav>
      <div className="flex items-center gap-8 max-md:gap-3">
        <a className="text-[15px] text-[#292929] no-underline max-md:text-[13px]" href="#footer">Sign in</a>
        <a className="inline-flex min-h-11 min-w-[110px] items-center justify-center rounded-[3px] bg-[#01996d] px-5 text-[15px] text-white no-underline max-md:min-w-[90px] max-md:px-3 max-md:text-[13px]" href="#product">Start Trial</a>
      </div>
    </div>
  </header>
}
