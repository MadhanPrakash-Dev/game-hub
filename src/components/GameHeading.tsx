import { Heading } from '@chakra-ui/react'
import { GameQuery } from '../App'

interface Props{
    gameQuery:GameQuery;
}
//initially we need to render         -games
//when genre is selected              -action(genre)games
//when platform is selected           -xbox games
//when platform and genre is selected -xbox action games
const GameHeading = ({gameQuery}:Props) => {
    const heading=`${gameQuery.platform?.name ||''} ${gameQuery.genre?.name||''} Games`;

  return (
    <Heading as='h1' marginY={5} fontSize='5xl'>{heading}</Heading>
  )
}

export default GameHeading