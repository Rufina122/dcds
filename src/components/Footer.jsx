const links = ['Why Alivio', 'Solutions', 'Community', 'Pricing']
export default function Footer() {
  return <footer className="min-h-[260px] bg-[#245852] py-[50px] pb-[60px] text-white" id="footer"><div className="mx-auto w-[calc(100%-48px)] max-w-[1110px] max-md:w-[calc(100%-36px)]"><a className="text-[25px] font-bold text-white no-underline" href="#top">Alivio</a><nav className="mt-8 flex flex-col items-start gap-[22px]" aria-label="Footer navigation">{links.map(link => <a className="text-base text-white no-underline" key={link} href="#steps">{link}</a>)}</nav></div></footer>
}
