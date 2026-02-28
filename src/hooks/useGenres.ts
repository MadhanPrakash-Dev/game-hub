import { useEffect, useState } from "react";
import apiClient from "../services/api-client";
import { CanceledError } from "axios";

interface Genre{
    id:number;
    name:string;
}

interface FetchGenresResponse{
    count:number;
    results:Genre[];//we refer rawg api documentation
}

const useGenres=()=>{
    const[genres,setGenres]=useState<Genre[]>([]);//Genre[] is an interface
     const[error,setError]=useState('');//now we use effect hook to send fetch request to the backend
     const[isLoading,setLoading]=useState(false);
    
        useEffect(()=>{
            const controller= new AbortController();//we create controller object and set it to an instance of abortcontroller now when making GET request we pass an object as a  second argument and set signal property to a controller.signal
    
            setLoading(true);
            apiClient.get<FetchGenresResponse>('/genres',{ signal:controller.signal }) /*send the request to  the games endpoint*/
                  .then(res=>{
                    setGenres(res.data.results)
                    setLoading(false);
                })/* we create an interface to deefine the shape of response object*/
                  .catch(err=> {
                    if(err instanceof CanceledError) return;
                    setError(err.message)
                    setLoading(false);
                });
    
                return ()=>controller.abort();//cleanup function  
        },[]); //[]-array of dependency in effect hook,without this we constantly send request to our backend
    
        return {genres,error,isLoading};//idha return panna than namma component la use panna mudiyum
}

export default useGenres;