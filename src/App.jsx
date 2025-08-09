import FoodItems from "./components/FoodItems";
import ErrorMessage from "./components/ErrorMessage";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Container from "./components/Container";

function App() {
  let FoodList = ["Dal", "Green vegetable", "Roti", "Salad", "Milk", "Ghee"];
  //let FoodList = [];

  //let emptyMessage = FoodItems.length ===0 ? <h1>I  am still hungry</h1> : null;  // by using ternary operator
  return (
    <>
      <Container>
        <h1 className="food-heading">Healthy food</h1>
        <ErrorMessage items={FoodList}></ErrorMessage>
        <FoodItems items={FoodList} />
      </Container>
      <Container>
        <p>
          Above is the list of healthy foods that are good for your health and
          well being.
        </p>
      </Container>
    </>
  );
}

export default App;
