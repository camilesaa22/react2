import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import italia from '../assets/italiareact2.jpg'
import grecia from '../assets/greciareact2.jpg'
import amazonas from '../assets/amazonasreact2.jpg'

function CardExample() {
  return (
    
    <CardGroup>
      <Card>
        <Card.Img variant="top" src={italia} style={{height:"230px"}}/>
        <Card.Body>
          <Card.Title>Itália</Card.Title>
          <Card.Text>
            “Descubra a magia da Italy, onde história, gastronomia e paisagens inesquecíveis se encontram em cada esquina.”
          </Card.Text>
        </Card.Body>
        <Card.Footer>
          <small className="text-muted"></small>
        </Card.Footer>
      </Card>
      <Card>
        <Card.Img variant="top" src={grecia} style={{height:"230px"}} />
        <Card.Body>
          <Card.Title>Grécia</Card.Title>
          <Card.Text>
           “Encante-se com a Grécia, berço da civilização, com ilhas paradisíacas e cenários de tirar o fôlego.”
          </Card.Text>
        </Card.Body>
        <Card.Footer>
          <small className="text-muted"></small>
        </Card.Footer>
      </Card>
      <Card>
        <Card.Img variant="top" src={amazonas} style={{height:"230px"}} />
        <Card.Body>
          <Card.Title>Amazonas</Card.Title>
          <Card.Text>
           “Viva a aventura na Amazon, um dos lugares mais ricos e impressionantes do planeta, repleto de vida e natureza exuberante.”
          </Card.Text>
        </Card.Body>
        <Card.Footer>
          <small className="text-muted"></small>
        </Card.Footer>
      </Card>
    </CardGroup>
  );
}

export default CardExample;