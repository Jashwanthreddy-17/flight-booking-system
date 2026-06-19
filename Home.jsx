import Header from "../components/layout/Header";
import SearchForm from "../components/search/SearchForm";
import PopularDestinations from "../components/deals/PopularDestinations";

export default function Home() {
  return (
    <>
      <Header />

      <section className="hero">

        <div className="hero-content">

          <h1 className="hero-title">
            Fly to <span>Anywhere</span> in
            the World
          </h1>

          <p className="hero-sub">
            Search 10,000+ airports ·
            900+ airlines · Best prices
            guaranteed
          </p>

          <SearchForm />

        </div>

      </section>

      <section className="stats-bar">

        <div className="stats-inner">

          <div>
            <div className="stat-num">
              900+
            </div>

            <div className="stat-label">
              Airlines
            </div>
          </div>

          <div>
            <div className="stat-num">
              10,000+
            </div>

            <div className="stat-label">
              Airports
            </div>
          </div>

          <div>
            <div className="stat-num">
              250+
            </div>

            <div className="stat-label">
              Countries
            </div>
          </div>

          <div>
            <div className="stat-num">
              50M+
            </div>

            <div className="stat-label">
              <PopularDestinations />
              
              Travelers
            </div>
          </div>

        </div>

      </section>
    </>
  );
}