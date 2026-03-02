import { Game } from '../hooks/useGames'
import { Card, CardBody, Heading, HStack, Image, Text } from '@chakra-ui/react'
import PlatformIconList from './PlatformIconList'
import CriticScore from './CriticScore'
import getCroppedImageUrl from '../services/image-url'
import Emoji from './Emoji'

interface Props{
    game:Game
}

const GameCard = ({game}:Props) => {
  return (
    <Card >{/*after border radius we have roundcorners on the bottom but not on top because the image is bigger than its container so overflow:hidden will solve the issue*/}
        <Image src={getCroppedImageUrl(game.background_image)}></Image>{/*game.background_image is passed as an argument to getCroppedImageUrl*/}
        <CardBody>
            <HStack justifyContent='space-between' marginBottom={3}>
                <PlatformIconList platforms={game.parent_platforms.map(p=>p.platform)}></PlatformIconList>{/* with this mapping we are constructing an array of platform objects*/}
                <CriticScore score={game.metacritic}></CriticScore>
            </HStack>
             <Heading fontSize='2xl'>{game.name}<Emoji rating={game.rating_top}></Emoji></Heading>
        </CardBody>
        </Card>
  )
}

export default GameCard