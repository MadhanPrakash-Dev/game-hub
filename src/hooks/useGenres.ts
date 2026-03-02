import genres from "../data/genres";

export interface Genre{
    id:number;
    name:string;
    image_background:string;//property founded from chrome dev tools while inspecting so we need to add this property in our interface for images for genre
}

const useGenres=()=>({data:genres,isLoading:false,error:null});

export default useGenres;