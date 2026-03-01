import useData from "./useData";

interface Platform{
    id:number;
    name:string;
    slug:string;
}

const usePlatforms=()=>useData<Platform>('/platforms/lists/parents');//the endpoint is in rawg api documentation in get a list of parent platforms
//useData is a generic hook now we can easily create custo, hooks for fetching all kinds of data
export default usePlatforms;