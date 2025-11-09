import "./styles.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Card from "./components/Card";
import data from "./data";

function App() {
  const elementData = data.map((elemento) => {
    return (
      <Card
        img={elemento.coverImg}
        rating={elemento.stats.rating}
        reviewCount={elemento.stats.reviewCount}
        country={elemento.location}
        title={elemento.title}
        price={elemento.price}
        openspots={elemento.openSpots}
      />
    );
  });

  return (
    <>
      <Navbar />
      <Hero />
      <section className="card-list">{elementData}</section>
    </>
      
  );
}

export default App;
