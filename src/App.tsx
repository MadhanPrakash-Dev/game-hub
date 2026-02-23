import { Grid, GridItem,Show} from '@chakra-ui/react'
import NavBar from './components/NavBar'

function App() {
  return <Grid templateAreas={{
    base:`"nav" "main"`,//for mobile devices we want to have only nav and main
    lg:`"nav nav" "aside main"` //lg devices are devices wider than 1024px
  }}>
    <GridItem area='nav'><NavBar></NavBar></GridItem>
    <Show above="lg"> {/*eventhough we set breakpoints for mobile and lg devices aside appears in mobile so to prevent this we wrap this griditem inside show*/}
    <GridItem area='aside' bg='gold'>Aside</GridItem>
    </Show>
    <GridItem area='main' bg='dodgerblue'>Main</GridItem>
  </Grid>
}

export default App
