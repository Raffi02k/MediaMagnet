import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { locations } from '../data/locations';
import '../styles/locations.css';

export default function LocationsIndexPage() {
  return (
    <div className="locations-index-page page-transition">
      <PageMeta
        title="Webbyrå & Hemsidor per Ort | MediaMagnet"
        description="MediaMagnet är en webbyrå som bygger moderna hemsidor, lokal SEO och stark digital närvaro till fast pris i Stockholm, Göteborg, Malmö och fler orter."
      />

      <div className="container">
        <header className="locations-index-hero">
          <span className="location-eyebrow">ORTER VI BYGGER I</span>
          <h1>Webbyrå & hemsidor för företag i hela Sverige</h1>
          <p>
            MediaMagnet hjälper lokala företag att bygga moderna, säljande hemsidor och dominera på Google. Välj din stad nedan för att se hur vi kan hjälpa ert företag att bli lättare att hitta, förstå och välja.
          </p>
        </header>

        <div className="locations-index-grid">
          {locations.map(location => (
            <Link
              key={location.slug}
              to={`/webbyra/${location.slug}`}
              className="location-index-card"
            >
              <div>
                <h3>Webbyrå i {location.name}</h3>
                <div className="location-card-region">{location.region}</div>
                <div className="location-card-nearby">
                  {location.nearbyAreas.slice(0, 5).join(' · ')}
                </div>
              </div>
              <span className="location-card-link-text">
                Se vad vi bygger i {location.name} <span>→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
