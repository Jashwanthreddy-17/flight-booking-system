export default function PopularDestinations() {
  const destinations = [
    {
      city: "Dubai",
      country: "UAE",
      price: "₹18,999",
      image:
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
    },
    {
      city: "London",
      country: "United Kingdom",
      price: "₹42,999",
      image:
        "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad",
    },
    {
      city: "Singapore",
      country: "Singapore",
      price: "₹22,499",
      image:
        "https://images.unsplash.com/photo-1525625293386-3f8f99389edd",
    },
    {
      city: "Paris",
      country: "France",
      price: "₹39,999",
      image:
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
    },
  ];

  return (
    <section className="destinations-section">
      <div className="container">

        <h2 className="section-title">
          Popular Destinations
        </h2>

        <div className="destination-grid">

          {destinations.map((item) => (
            <div
              className="destination-card"
              key={item.city}
            >
              <img
                src={item.image}
                alt={item.city}
              />

              <div className="destination-content">
                <h3>{item.city}</h3>

                <p>{item.country}</p>

                <span>
                  From {item.price}
                </span>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}