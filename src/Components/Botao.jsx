import Button from 'react-bootstrap/Button';

function TypesExample({ onClick }) {
  return (
    <>
      <Button variant="success"  className="mt-3" onClick={onClick}> Adicione </Button>
     
    </>
  );
}

export default TypesExample;