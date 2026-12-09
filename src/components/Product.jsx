export default function Product() {
  return <section className="product container" id="product"><div className="product-image"><img className="customer-photo" src={`${import.meta.env.BASE_URL}images/Image.png`} alt="Alivio customer"/></div><div className="product-copy"><span>Our product</span><h2>You tell us your stress,<br/>We make your diary</h2><p>Everyone experiences it, and in different ways.<br/>Let Alivio guide you, in a personalized journal experience, to overcome your stress.</p><a className="button" href="#top">Find Your Way</a></div></section>
}
