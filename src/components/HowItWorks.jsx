const steps = [
  { number: '01', title: 'Personalize', text: 'Answer a quick survey about how you express yourself, what causes you stress, and what area would you like to work on. This way, we can fully personalize your journal!', image: '8d0094be635719e51061ac091e6183ce57e45651.jpg', offset: '' },
  { number: '02', title: 'Write & Understand', text: 'Write, draw, reflect, understand. Alivio will guide you through the prompts and will help you manage your stress!', image: '96264fb99cc9f249742bb8d22d31683984d1f301.png', offset: 'md:pt-36' },
  { number: '03', title: 'Alivio!', text: 'Now you are aware, and have a way to manage and overcome your own stress. What are you waiting for? Alivio today!', image: 'Rectangle%2030.png', offset: 'md:pt-12' },
]
export default function HowItWorks() {
  return <section className="mx-auto w-[calc(100%-48px)] max-w-[1110px] pt-24 pb-[120px] max-md:w-[calc(100%-36px)] max-md:py-16" id="steps">
    <div className="grid grid-cols-2 items-center gap-[60px] max-md:grid-cols-1 max-md:gap-4">
      <div><span className="text-base text-[#424242]">How it works</span><h2 className="mt-1 font-[Georgia,Times_New_Roman,serif] text-[34px] leading-[1.4] font-bold text-[#01996d] max-md:text-[29px]">Understand &amp; Release<br/>the stress in 3 steps</h2></div>
      <p className="mt-4 max-w-[470px] text-[14px] leading-[1.55] text-[#484848]">Alivio offers as many journals it takes, tackling different areas such as anxiety, overwhelmedness, sadness, or anger, and a variety of personal causes, to help you become aware of your emotions, and guide you in how to manage stress.</p>
    </div>
    <div className="mt-[78px] grid grid-cols-3 items-start gap-[55px] max-md:mt-10 max-md:grid-cols-1 max-md:gap-12">
      {steps.map(step => <article className={step.offset} key={step.number}>
        <div className="relative flex h-[92px] items-center"><span className="font-[Georgia,serif] text-[68px] leading-none text-[#cdece3]">{step.number}</span><h3 className="absolute top-12 left-[53px] m-0 whitespace-nowrap font-[Georgia,serif] text-xl font-bold text-[#111]">{step.title}</h3></div>
        <p className="my-[10px] mb-6 min-h-24 text-[14px] leading-[1.55] text-[#484848]">{step.text}</p>
        <img className="aspect-[4/5] w-full rounded-[7px] bg-[#eeefed] object-cover object-center" src={`${import.meta.env.BASE_URL}images/${step.image}`} alt=""/>
      </article>)}
    </div>
  </section>
}
