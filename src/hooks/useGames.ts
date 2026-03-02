import { GameQuery } from "../App";
import useData from "./useData";
import { Genre } from "./useGenres";

export interface Platform {
  id: number;
  name: string;
  slug: string;
} //parent_platform is like ps ,platform is like ps4,ps5..

export interface Game {
  id: number;
  name: string;
  background_image: string; //property in rawg api documentation
  parent_platforms: { platform: Platform }[]; //parent_platform is not a platform[] array its an array of objects where each object has a property called platform of type platform
  metacritic: number;
  rating_top:number;//for emoji
}

const useGames = (gameQuery: GameQuery) =>
  useData<Game>(
    "/games",
    {
      params: {
        genres: gameQuery.genre?.id,
        parent_platforms: gameQuery.platform?.id,
        ordering:gameQuery.sortOrder,//with this query object we dont need to add sortorder as another dependency below
        search:gameQuery.searchText
      },
    },
    [gameQuery],
  ); //params is property of axiosrequestconfig,optional chaining is because selected genres can be null
//last argument is for array of dependencies in this case we want to be dependent on selectedgenre.id                               //to render playstation platforms is changed to parent_platform
export default useGames;
