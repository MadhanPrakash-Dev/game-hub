import useData from "./useData";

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

const useGames=()=> useData<Game>('/games');

export default useGames;