import { Grid, GridItem,Show} from '@chakra-ui/react'
import NavBar from './components/NavBar'
import GameGrid from './components/GameGrid'
import GenreList from './components/GenreList'

function App() {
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
    <GridItem area='aside' paddingX={5}><GenreList></GenreList></GridItem>
    </Show>
    <GridItem area='main'><GameGrid></GameGrid></GridItem>
  </Grid>
}

export default App
