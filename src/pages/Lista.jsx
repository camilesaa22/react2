import { useState, useEffect } from "react";
import Listagem from "../Components/Listagem";
import TypesExample from "../Components/Botao";
import Form from "react-bootstrap/Form";

function Lista() {
  const [tarefas, setTarefas] = useState(() => {
    const salvas = localStorage.getItem("tarefas");
    return salvas ? JSON.parse(salvas) : [];
  });

  const [texto, setTexto] = useState("");

  useEffect(() => {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
  }, [tarefas]);

  const adicionar = () => {
    if (texto.trim() === "") return;

    setTarefas([...tarefas, texto]);
    setTexto("");
  };

 const limpar = () => {
    setTarefas([]);
    localStorage.removeItem("tarefas");
  };

  return (
    <>
      <h1>Lista de itens essenciais!</h1>
     
     <Form.Control
        type="text"
        placeholder="Digite uma tarefa..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
<div className="d-flex flex-column gap-2 mt-2">
         <TypesExample onClick={adicionar} />
  
<button  onClick={limpar} style={{
         marginTop: "10px",
      backgroundColor: "red",
      color: "white",
      border: "none",
      padding: "10px",
      borderRadius: "5px",
        }}>Limpar tudo</button>
</div>
        
      <Listagem tarefas={tarefas} />
    </>
  );
}

export default Lista;

