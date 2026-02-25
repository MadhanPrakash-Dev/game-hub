import { Text } from "@chakra-ui/react";
import useGames from "../hooks/useGames";


const GameGrid = () => {
    const{games,error}=useGames();//our component is lot cleaner it doesn't know about making http request,it's primarily responsible for returning markup
   

  return (
    <>
    {error && <Text>{error}</Text>}
    <ul>
        {games.map(game=><li key={game.id}>{game.name}</li>)}
    </ul>
    </>
  );
}

export default GameGrid