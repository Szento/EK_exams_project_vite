import { useEffect, useState } from "react";
import facade from "../apiFacade";
import "./Home.css";

function Home() {
  const [stores, setStores] = useState(null);
  const [error, setError] = useState("");

  const zip = facade.getUser()?.zipCode ?? "2800";

    useEffect(() => {
    fetch(`http://localhost:8000/api/food-waste/${zip}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        setStores(data);
        setError("");
      })
      .catch((err) => setError(err.message));
  }, [zip]);

  return (
    <div>
      <h1>Butikker med madspild i {zip}</h1>

      {error && <p className="auth-error">{error}</p>}
      {!stores && !error && <p>Henter butikker...</p>}
      {stores && stores.length === 0 && <p>Ingen tilbud i dit område lige nu.</p>}

      <div className="slider">
        {stores?.map((s) => (
          <div key={s.store.id} className="slider-item">
            <img
              src={`/images/brands/${s.store.brand}.png`}
              alt={s.store.brand}
              onError={(e) => (e.target.style.display = "none")}
            />
            <p className="store-name">{s.store.name}</p>
            <p className="store-count">{s.clearances.length} varer</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;