import { Button, Heading, HStack, Image, List, ListItem, Spinner, Text } from '@chakra-ui/react';
import useGenres, { Genre } from '../hooks/useGenres'
import getCroppedImageUrl from '../services/image-url';

interface Props{
  onSelectGenre:(genre:Genre)=>void;//when we select genre this component should notify the app component to set the selectedgenre,the component holding some state should be the one updating it
  selectedGenre:Genre|null;//for highlighting the selected genre
}

const GenreList = ({selectedGenre,onSelectGenre}:Props) => {
    const {data,isLoading,error}=useGenres();
    if(error) return null;//the both if statements are not needed since we make the genres static these 2 if's are left incase if we change our minds in the future 
    if(isLoading) return <Spinner></Spinner>//for aside if loading is true we return a spinner component in chakra
  return (//here ul,li a chakra la ulla list,list item vechu replace pannirukom so we can display list without bullet points
    <>
    <Heading fontSize='2xl' marginBottom={3}>Genres</Heading>
    <List>
        {data.map(genre=>( 
          <ListItem key={genre.id} paddingY='5px'>
          <HStack>
            <Image boxSize='32px' borderRadius={8} objectFit='cover' src={getCroppedImageUrl(genre.image_background)}></Image>
            <Button whiteSpace='normal' textAlign='left' fontWeight={genre.id === selectedGenre?.id?'bold':'normal'} onClick={()=>onSelectGenre(genre)} fontSize='lg' variant='link'>{genre.name}</Button>{/*variant=link so that our button look like links*/}
          </HStack></ListItem>))}{/*optional chaining in selected genre because it can also be null*/}
    </List>
    </>
  )
}

export default GenreList