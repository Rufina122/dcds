export default function Product() {
  return <section className="mx-auto grid w-[calc(100%-48px)] max-w-[1110px] grid-cols-2 items-center gap-[70px] py-[70px] pb-[100px] max-md:w-[calc(100%-36px)] max-md:grid-cols-1 max-md:gap-[60px] max-md:py-[65px] max-md:pb-[90px]" id="product">
    <div className="relative ml-10 h-[400px] max-md:mx-[30px] max-md:mr-[10px] max-md:h-[330px]">
      <img className="h-full w-full rounded-lg object-contain object-bottom" src={`${import.meta.env.BASE_URL}images/Image.png`} alt="Alivio customer"/>
      <img className="absolute -bottom-9 -left-10 h-44 w-44 object-contain" src={`${import.meta.env.BASE_URL}images/Card.png`} alt="Customized journal summary for Mikayla"/>
    </div>
    <div><span className="text-base text-[#424242]">Our product</span><h2 className="mt-2 mb-4 font-[Georgia,Times_New_Roman,serif] text-[34px] leading-[1.4] font-bold text-[#01996d] max-md:text-[29px]">You tell us your stress,<br/>We make your diary</h2><p className="mb-[22px] text-[14px] leading-[1.55] text-[#484848]">Everyone experiences it, and in different ways.<br/>Let Alivio guide you, in a personalized journal experience, to overcome your stress.</p><a className="inline-flex min-h-[50px] min-w-[150px] items-center justify-center rounded-[3px] bg-[#01996d] px-6 text-[15px] text-white no-underline" href="#top">Find Your Way</a></div>
  </section>
}
