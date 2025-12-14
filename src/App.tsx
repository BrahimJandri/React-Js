import ListGroup from "./components/ListGroup";

function App() {
    const item = ["Agadir", "Casablanca", "Rabat", "Merrakech"];
  
  return (
    <>
      <ListGroup items={item} heading="Cietes"/>
    </>
  );
}

export default App;
