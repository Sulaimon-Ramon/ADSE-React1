
function Footer() {
  const hour = new Date().getHours();
  const openHour = 7;
  const closeHour = 22;
  const isOpen = hour >= openHour && hour <= closeHour;

  return (
    <div className="footer">
      {isOpen ? (
        <Order closeHour ={closeHour} />
      ) : (
        <p>
          kindly check us between {openHour}:00 and {closeHour}:00. Thanks.
        </p>      )}
    </div>
  );
}

function Order(props) {
  return (
      <div className="order">
          <p>
            we are currently open until {props.closeHour}:00 come visit us or order
            online
          </p>
        </div>
  )
}

export default Footer;
