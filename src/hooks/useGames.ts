import { useEffect, useState } from "react";
import apiClient from "../services/api-client";
import { CanceledError } from "axios";

export interface Game{
    id:number;
    name:string;
    background_image:string;//property in rawg api documentation
}

interface FetchGamesResponse{
    count:number;
    results:Game[];
}

const useGames=()=>{
 const[games,setGames]=useState<Game[]>([]);
    const[error,setError]=useState('');//now we use effect hook to send fetch request to the backend

    useEffect(()=>{
        const controller= new AbortController();//we create controller object and set it to an instance of abortcontroller now when making GET request we pass an object as a  second argument and set signal property to a controller.signal
        apiClient.get<FetchGamesResponse>('/games',{ signal:controller.signal }) /*send the request to  the games endpoint*/
              .then(res=>setGames(res.data.results))/* we create an interface to deefine the shape of response object*/
              .catch(err=> {
                if(err instanceof CanceledError) return;
                setError(err.message)});

            return ()=>controller.abort();//cleanup function  
    },[]); //[]-array of dependency in effect hook,without this we constantly send request to our backend

    return {games,error};//idha return panna than namma component la use panna mudiyum
}

export default useGames;