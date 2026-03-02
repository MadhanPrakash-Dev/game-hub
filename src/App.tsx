import { Box, Flex, Grid, GridItem, HStack, Show } from "@chakra-ui/react";
import NavBar from "./components/NavBar";
import GameGrid from "./components/GameGrid";
import GenreList from "./components/GenreList";
import { useState } from "react";
import { Genre } from "./hooks/useGenres";
import PlatformSelector from "./components/PlatformSelector";
import { Platform } from "./hooks/useGames";
import SortSelector from "./components/SortSelector";
import GameHeading from "./components/GameHeading";

export interface GameQuery {
  genre: Genre | null;
  platform: Platform | null;
  sortOrder:string;
  searchText:string;
}

function App() {
  //to share selected genre with gamegrid,to share state b/w two components-we should lift it up to its closest parent its the app component thats where we have the genrelist and gamegrid
  const [gameQuery, setGameQuery] = useState<GameQuery>({} as GameQuery); //previous state variables are replaced with this line so we pack related variables inside an object so here we use query object pattern

  return (
    <Grid
      templateAreas={{
        base: `"nav" "main"`, //for mobile devices we want to have only nav and main
        lg: `"nav nav" "aside main"`, //lg devices are devices wider than 1024px
      }}
      templateColumns={{
        //based on breakpoints we've given thee spacing
        base: "1fr",
        lg: "200px 1fr",
      }}
    >
      <GridItem area="nav">
        <NavBar onSearch={(searchText)=>setGameQuery({...gameQuery,searchText})}></NavBar>
      </GridItem>
      <Show above="lg">
        {" "}
        {/*eventhough we set breakpoints for mobile and lg devices aside appears in mobile so to prevent this we wrap this griditem inside show*/}
        <GridItem area="aside" paddingX={5}>
          <GenreList
            selectedGenre={gameQuery.genre}
            onSelectGenre={(genre) => setGameQuery({ ...gameQuery, genre })}
          ></GenreList>
        </GridItem>
      </Show>{" "}
      {/*the above onselectgenre causes the app component to rerender*/}
      <GridItem area="main">
        <Box paddingLeft={2}>
        <GameHeading gameQuery={gameQuery}></GameHeading>
        <Flex  marginBottom={5}>
          <Box marginRight={5}>
             <PlatformSelector
          selectedPlatform={gameQuery.platform}
          onSelectPlatform={(platform) =>
            setGameQuery({ ...gameQuery, platform })
          }
        ></PlatformSelector>
          </Box>
        <SortSelector sortOrder={gameQuery.sortOrder} onSelectSortOrder={(sortOrder)=>setGameQuery({...gameQuery,sortOrder})}></SortSelector>
        </Flex>
        </Box>
        <GameGrid gameQuery={gameQuery}></GameGrid>
      </GridItem>
      {/*in the next render we pass the selected genre to the gamegrid*/}
    </Grid>
  );
}

export default App;
