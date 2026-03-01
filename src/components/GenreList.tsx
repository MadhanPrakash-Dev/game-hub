import { HStack, Image, List, ListItem, Text } from '@chakra-ui/react';
import useGenres from '../hooks/useGenres'
import getCroppedImageUrl from '../services/image-url';

const GenreList = () => {
    const {data}=useGenres();
  return (//here ul,li a chakra la ulla list,list item vechu replace pannirukom so we can display list without bullet points
    <List>
        {data.map(genre=>( 
          <ListItem key={genre.id} paddingY='5px'>
          <HStack>
            <Image boxSize='32px' borderRadius={8} src={getCroppedImageUrl(genre.image_background)}></Image>
            <Text fontSize='lg'>{genre.name}</Text>
          </HStack></ListItem>))}
    </List>
  )
}

export default GenreList