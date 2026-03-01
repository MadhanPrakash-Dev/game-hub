import { SimpleGrid, Skeleton, Text } from "@chakra-ui/react";
import useGames, { Platform } from "../hooks/useGames";
import GameCard from "./GameCard";
import GameCardSkeleton from "./GameCardSkeleton";
import GameCardContainer from "./GameCardContainer";
import { Genre } from "../hooks/useGenres";

interface Props{
  selectedGenre:Genre|null //after the app component is notified of selectedgenre,now we need to pass it to the gamegrid so it can be passed to the backend while fetching games
  selectedPlatform:Platform|null;
}

const GameGrid = ({selectedGenre,selectedPlatform}:Props) => {
    const{data,error,isLoading}=useGames(selectedGenre,selectedPlatform);//our component is lot cleaner it doesn't know about making http request,it's primarily responsible for returning markup //herewe are reanming data to games
    const skeletons=[1,2,3,4,5,6,7,8];
  return (
    <>
    {error && <Text>{error}</Text>}
    <SimpleGrid columns={{sm:1,md:2,lg:3,xl:4}} padding='10px' spacing={3}>{/*cols={3} nu previous a kuduthom now we give object with breakpoints*/}
      {isLoading && skeletons.map(skeleton=><GameCardContainer  key={skeleton}><GameCardSkeleton></GameCardSkeleton></GameCardContainer>)}{/* if isLoading is true*/}
        {data.map(game=>(<GameCardContainer key={game.id}><GameCard  game={game}></GameCard></GameCardContainer>))}
    </SimpleGrid>
    </>
  );
};

export default GameGrid