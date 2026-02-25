import { SimpleGrid, Text } from "@chakra-ui/react";
import useGames from "../hooks/useGames";
import GameCard from "./GameCard";


const GameGrid = () => {
    const{games,error}=useGames();//our component is lot cleaner it doesn't know about making http request,it's primarily responsible for returning markup
   

  return (
    <>
    {error && <Text>{error}</Text>}
    <SimpleGrid columns={{sm:1,md:2,lg:3,xl:5}} padding='10px' spacing={10}>{/*cols={3} nu previous a kuduthom now we give object with breakpoints*/}
        {games.map(game=>(<GameCard key={game.id} game={game}></GameCard>))}
    </SimpleGrid>
    </>
  );
};

export default GameGrid