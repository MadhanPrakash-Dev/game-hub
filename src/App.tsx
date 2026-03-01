import { Grid, GridItem,Show} from '@chakra-ui/react'
import NavBar from './components/NavBar'
import GameGrid from './components/GameGrid'
import GenreList from './components/GenreList'
import { useState } from 'react'
import { Genre } from './hooks/useGenres'
import PlatformSelector from './components/PlatformSelector'
import { Platform } from './hooks/useGames'

function App() {//to share selected genre with gamegrid,to share state b/w two components-we should lift it up to its closest parent its the app component thats where we have the genrelist and gamegrid
  const[selectedGenre,setSelectedGenre]=useState<Genre|null>(null);//initially no genre is selected<genre>given  is because we cannot set selectedgenre to any value other than null because the ts compiler doesnt know that this variable can store genre objects 
  const[selectedPlatform,setSelectedPlatform]=useState<Platform|null>(null);

  return <Grid templateAreas={{
    base:`"nav" "main"`,//for mobile devices we want to have only nav and main
    lg:`"nav nav" "aside main"` //lg devices are devices wider than 1024px
  }}
  templateColumns={{//based on breakpoints we've given thee spacing
    base:'1fr',
    lg:'200px 1fr'
  }}
  >
    <GridItem area='nav'><NavBar></NavBar></GridItem>
    <Show above="lg"> {/*eventhough we set breakpoints for mobile and lg devices aside appears in mobile so to prevent this we wrap this griditem inside show*/}
    <GridItem area='aside' paddingX={5}><GenreList selectedGenre={selectedGenre} onSelectGenre={(genre)=>setSelectedGenre(genre)}></GenreList></GridItem>
    </Show>                                                                   {/*the above onselectgenre causes the app component to rerender*/}
    <GridItem area='main'><PlatformSelector selectedPlatform={selectedPlatform} onSelectPlatform={(platform)=>setSelectedPlatform(platform)}></PlatformSelector><GameGrid selectedPlatform={selectedPlatform} selectedGenre={selectedGenre}></GameGrid></GridItem>{/*in the next render we pass the selected genre to the gamegrid*/}
  </Grid>
}

export default App
