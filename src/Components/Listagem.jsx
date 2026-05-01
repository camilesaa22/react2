
const Listagem = ({ tarefas = [] }) => {
  return (
    <ul>
      {tarefas.map((tarefa, index) => (
        <li key={index}>{tarefa}</li>
      ))}
    </ul>
  );
};

export default Listagem;