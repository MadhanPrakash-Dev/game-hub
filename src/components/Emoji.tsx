import bullsEye from'../assets/bulls-eye.webp';
import thumbsUp from'../assets/thumbs-up.webp';
import meh from'../assets/meh.webp';
import { Image, ImageProps } from '@chakra-ui/react';

interface Props{
    rating:number;
}

const Emoji = ({rating}:Props) => {
    if(rating<3) return null;
                       //index signature below ImageProps-chakra this type defines the props available in image component
    const  emojiMap:{[key:number]:ImageProps}={//in this object our keys are numbers representing the rating of the game
        3:{src:meh,alt:'meh',boxSize:'25px'},
        4:{src:thumbsUp,alt:'recommended',boxSize:'25px'},
        5:{src:bullsEye,alt:'exceptional',boxSize:'35px'}
    }

  return (
    <Image {...emojiMap[rating]} marginTop={1}></Image>//here we can use alt,src in image tag but here we are rendering the value associated with a given key
  )
}

export default Emoji