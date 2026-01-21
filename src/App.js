import { useState } from "react";
import { Container, Row, Col, Form, Button, Card, Spinner } from "react-bootstrap";

function App() {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchRecipes = async () => {
    if (!query) return;
    setLoading(true);

    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
    );
    const data = await res.json();

    setRecipes(data.meals || []);
    setLoading(false);
  };

  return (
    <Container className="py-4">
      <h2 className="text-center mb-4">Recipe Finder</h2>

      <Row className="justify-content-center mb-4">
        <Col md={6}>
          <Form className="d-flex">
            <Form.Control
              type="text"
              placeholder="Search recipe (e.g. chicken)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <Button className="ms-2" onClick={searchRecipes}>
              Search
            </Button>
          </Form>
        </Col>
      </Row>

      {loading && (
        <div className="text-center">
          <Spinner animation="border" />
        </div>
      )}

      <Row>
        {recipes.map((meal) => (
          <Col md={4} className="mb-4" key={meal.idMeal}>
            <Card className="h-100">
              <Card.Img variant="top" src={meal.strMealThumb} />
              <Card.Body>
                <Card.Title>{meal.strMeal}</Card.Title>
                <Card.Text>
                  <strong>Category:</strong> {meal.strCategory}
                  <br />
                  <strong>Area:</strong> {meal.strArea}
                </Card.Text>
                <Button
                  variant="outline-primary"
                  href={meal.strYoutube}
                  target="_blank"
                >
                  Watch Recipe
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {recipes.length === 0 && !loading && (
        <p className="text-center text-muted">No recipes found</p>
      )}
    </Container>
  );
}

export default App;
