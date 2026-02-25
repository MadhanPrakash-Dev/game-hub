import { Game } from '../hooks/useGames'
import { Card, CardBody, Heading, Image, Text } from '@chakra-ui/react'
import PlatformIconList from './PlatformIconList'

interface Props{
    game:Game
}

const GameCard = ({game}:Props) => {
  return (
    <Card borderRadius={10} overflow='hidden'>{/*after border radius we have roundcorners on the bottom but not on top because the image is bigger than its container so overflow:hidden will solve the issue*/}
        <Image src={game.background_image}></Image>
        <CardBody>
            <Heading fontSize='2xl'>{game.name}</Heading>
            <PlatformIconList platforms={game.parent_platforms.map(p=>p.platform)}></PlatformIconList>{/* with this mapping we are constructing an array of platform objects*/}
        </CardBody>
        </Card>
  )
}

export default GameCard