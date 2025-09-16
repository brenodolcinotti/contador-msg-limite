import React, {useState, useEffect} from "react"; // Dois hooks

function ContadorCurtidas(){
  const [contador, setContadorCurtidas] = useState(0);

  useEffect(() => {
    // useEffect com dependência -> da variável de estado 'contador'
    // Agirá similar ao componentDidMount e componentDidUpdate
    document.title = `Contagem ${contador}`
    console.log("Componente atualizado!")
    // Condição if para exibir uma mensagem non console quando atingir 5 ou mais curtidas
    if(contador >= 5){
      console.log("Curtidas em alta!")
    }
  });

  const incrementar = () => {
    setContadorCurtidas(contador+1)
  };

  return(
    <div>
      <h2>Contador de Curtidas</h2>
      <p>Curtidas: {contador}</p>
      <button onClick={incrementar}>Incrementar</button>
    </div>
  );
}
export default ContadorCurtidas;