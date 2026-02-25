import React from 'react'
import { Game } from '../hooks/useGames'
import { Card, CardBody, Heading, Image } from '@chakra-ui/react'

interface Props{
    game:Game
}

const GameCard = ({game}:Props) => {
  return (
    <Card borderRadius={10} overflow='hidden'>{/*after border radius we have roundcorners on the bottom but not on top because the image is bigger than its container so overflow:hidden will solve the issue*/}
        <Image src={game.background_image}></Image>
        <CardBody>
            <Heading fontSize='2xl'>{game.name}</Heading>
        </CardBody>
        </Card>
  )
}

export default GameCard