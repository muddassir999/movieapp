import React from "react";
export default function Features() {
  const features = [
    {
      icon: "🚚",
      title: "Free Delivery",
      description: "Enjoy free shipping on orders above ₹999 across India.",
    },
    {
      icon: "🔁",
      title: "Easy Returns",
      description: "7-day return policy for unopened perfumes.",
    },
    {
      icon: "📦",
      title: "Secure Packaging",
      description: "Leak-proof, scent-protected, and elegant packaging.",
    },
   {
      icon: "📍",
      title: "Order Tracking",
      description: "Track your order via SMS/email updates.",
    },
  ];

  return (
    <section className="features-section">
      <h2 className="features-heading">Why Shop With Us?</h2>
      <div className="features-grid">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <div className="feature-icon">{feature.icon}</div>
            <h3 className="feature-title">{feature.title}</h3>
            <p className="feature-description">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
