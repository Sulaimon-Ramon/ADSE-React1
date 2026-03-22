

function Hero({heroObj}) {
  // if(heroObj.soldOut) return null;
  return (
    <div className={`pizza ${heroObj.soldOut ? "sold-out" : ""}`}>
      <img src={heroObj.photoName} alt={heroObj.name} />
      <div>
        <h3>{heroObj.name}</h3>
        <p>{heroObj.ingredients}</p>
        <span>{heroObj.soldOut ? "Sold Out" : heroObj.price}</span>
      </div>
    </div>
  );
}

export default Hero;
