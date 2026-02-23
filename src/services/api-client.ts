import axios from "axios";

export default axios.create({
    baseURL:'https://api.rawg.io/api',
    params:{
        key:'57542cb8812b4008af75344e7eae270b'  //api key that has been copied,this key will be included in query string of every HTTp request we send to our backend
    }
})