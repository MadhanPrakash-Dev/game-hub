import { useEffect, useState } from "react";
import apiClient from "../services/api-client";
import { AxiosRequestConfig, CanceledError } from "axios";
//useData is made generic from cut and pasting the codes of useGenres.ts and useGames.ts

interface FetchResponse<T>{
    count:number;
    results:T[];//we refer rawg api documentation here we T is generic type parameter
}//to make the useData.ts more flexible we give the requestconfig parameter in this object we can pass data in the requestbody and query string parameter

const useData=<T>(endpoint:string,requestConfig?:AxiosRequestConfig,deps?:any[])=>{//deps:dependency array after optional parameter the next parameter should be also optional else we get error
    const[data,setData]=useState<T[]>([]);//Genre[] is an interface
     const[error,setError]=useState('');//now we use effect hook to send fetch request to the backend
     const[isLoading,setLoading]=useState(false);
    
        useEffect(()=>{
            const controller= new AbortController();//we create controller object and set it to an instance of abortcontroller now when making GET request we pass an object as a  second argument and set signal property to a controller.signal
    
            setLoading(true);
            apiClient.get<FetchResponse<T>>(endpoint,{ signal:controller.signal,...requestConfig }) /*send the request to  the games endpoint*/ //here we spread requestconfig obj to add any additional proiperty here
                  .then(res=>{
                    setData(res.data.results)
                    setLoading(false);
                })/* we create an interface to deefine the shape of response object*/
                  .catch(err=> {
                    if(err instanceof CanceledError) return;
                    setError(err.message)
                    setLoading(false);
                });
    
                return ()=>controller.abort();//cleanup function  
        },deps?[...deps]:[]); //[]-array of dependency in effect hook,without this we constantly send request to our backend
    //if deps is truthy well spread deps else empty array
        return {data,error,isLoading};//idha return panna than namma component la use panna mudiyum
}

export default useData;