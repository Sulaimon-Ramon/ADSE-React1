import pizzaData from "../../public/pizzas/data";
import Hero from "./Hero";


function Menu() {
  const pizza = pizzaData;
  const numPizzas = pizza.length
  
  return (
    <div>
      <main className="menu">
        <h2>our Menu</h2>
        <p>
          Craving pizza? We’ve got you covered. From cheesy classics to loaded
          specials, every bite is unforgettable.
        </p>

        {
          numPizzas > 0 && ( 
          <ul className="pizzas">
          {pizza.map((hero) => (
            <Hero heroObj={hero} key={hero.name} />
          ))}
        </ul>
        ) 
      }
       
      </main>
    </div>
  );
}

export default Menu;
