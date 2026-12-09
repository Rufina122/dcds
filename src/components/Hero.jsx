export default function Hero() {
  return <section className="relative flex h-[655px] items-center overflow-hidden bg-[#e9ece8] max-md:h-[570px] max-md:items-start max-md:pt-24" id="top">
    <img className="absolute inset-0 h-full w-full object-cover object-[center_43%] max-md:object-[58%_center]" src={`${import.meta.env.BASE_URL}images/37950a8759edf0e20d5a220158df57a29866bea3.jpg`} alt=""/>
    <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/70 to-transparent" aria-hidden="true"/>
    <div className="relative mx-auto w-[calc(100%-48px)] max-w-[1110px] pb-2.5 max-md:w-[calc(100%-36px)]">
      <h1 className="mb-5 font-[Georgia,Times_New_Roman,serif] text-[50px] leading-[1.06] font-bold text-[#01996d] max-md:text-[42px]">Be aware,<br/>Manage well.</h1>
      <p className="mb-[30px] text-[14px] leading-[1.55] text-[#484848]">Everyone experiences stress in different ways.<br/>Let Alivio guide you, in a personalized journal<br className="max-md:hidden"/> experience, to overcome your stress.</p>
      <a className="inline-flex min-h-[50px] min-w-[150px] items-center justify-center rounded-[3px] bg-[#01996d] px-6 text-[15px] text-white no-underline" href="#steps">Find Your Way</a>
    </div>
  </section>
}
