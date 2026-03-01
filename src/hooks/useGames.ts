import useData from "./useData";
import { Genre } from "./useGenres";

export interface Platform{
    id:number;
    name:string;
    slug:string;
}//parent_platform is like ps ,platform is like ps4,ps5..

export interface Game{
    id:number;
    name:string;
    background_image:string;//property in rawg api documentation
    parent_platforms:{platform:Platform}[]   //parent_platform is not a platform[] array its an array of objects where each object has a property called platform of type platform
    metacritic:number;
}

const useGames=(selectedGenre:Genre|null,selectedPlatform:Platform|null)=> useData<Game>('/games',{params:{genres:selectedGenre?.id,parent_platforms:selectedPlatform?.id}},[selectedGenre?.id,selectedPlatform?.id]);//params is property of axiosrequestconfig,optional chaining is because selected genres can be null
//last argument is for array of dependencies in this case we want to be dependent on selectedgenre.id                               //to render playstation platforms is changed to parent_platform
export default useGames;