export default function About() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12" style={{marginTop: "10px"}}>
      <h2 className="text-3xl font-bold text-emerald-900 mb-6 border-b pb-2">About Flower Plant</h2>
      
      <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
        <section>
          <h3 className="text-xl font-semibold text-emerald-800 mb-2">Our Vision</h3>
          <p>We envision a world where everyone, regardless of their living situation or previous experience, can successfully nurture and enjoy the benefits of plant life. We believe greener homes lead to happier, healthier lives.</p>
        </section>
        <section>
          <h3 className="text-xl font-semibold text-emerald-800 mb-2">Our Mission</h3>
          <p>Flower Plant's mission is to demystify plant care. We strive to provide accessible, accurate, and easy-to-understand information that empowers individuals to grow their confidence alongside their personal gardens.</p>
        </section>
        <section>
          <h3 className="text-xl font-semibold text-emerald-800 mb-2">Our Purpose</h3>
          <p>Founded in Copenhagen, we are driven by a passion for sustainability and indoor gardening. Our platform serves as a central hub where plant enthusiasts can not only learn but also manage their own collections, ensuring every leaf and stem gets the attention it deserves.</p>
        </section>
      </div>
    </div>
  );
}