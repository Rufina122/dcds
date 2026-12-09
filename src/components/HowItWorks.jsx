const steps = [
  { number: '01', title: 'Personalize', text: 'Answer a quick survey about how you express yourself, what causes you stress, and what area would you like to work on. This way, we can fully personalize your journal!', image: 'step-one' },
  { number: '02', title: 'Write & Understand', text: 'Write, draw, reflect, understand. Alivio will guide you through the prompts and will help you manage your stress!', image: 'step-two' },
  { number: '03', title: 'Alivio!', text: 'Now you are aware, and have a way to manage and overcome your own stress. What are you waiting for? Alivio today!', image: 'step-three' },
]
export default function HowItWorks() {
  return <section className="steps-section container" id="steps"><div className="steps-intro"><div><span>How it works</span><h2>Understand &amp; Release<br/>the stress in 3 steps</h2></div><p>Alivio offers as many journals it takes, tackling different areas such as anxiety, overwhelmedness, sadness, or anger, and a variety of personal causes, to help you become aware of your emotions, and guide you in how to manage stress.</p></div><div className="steps-grid">{steps.map(step => <article className={`step ${step.image}`} key={step.number}><div className="step-title"><span className="step-number">{step.number}</span><h3>{step.title}</h3></div><p>{step.text}</p><div className={`image-placeholder ${step.image}`} aria-label="Image to be added" role="img"/></article>)}</div></section>
}
