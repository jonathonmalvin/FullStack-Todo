import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

const api = axios.create({
    baseURL: 'http://localhost:8000/api', 
    withCredentials: true, // eta cookie permission er jonno

})
//http://localhost:5000/api/auth/refresh
let accessToken = null; // token ta ekhane store korbo

export const setToken = (token) => {accessToken = token;} //user jokhon login korbe tokhon backend theke je token ta asbe sheta ekhane store korbo


//Interceptor automatically detect করে access token expire হয়েছে কিনা → expire হলে refresh করে নতুন access token নিয়ে নেয়।
api.interceptors.request.use(async (config) => {// request er age check korbo token ta valid kina
    console.log("this is before api call")
    

    if(accessToken){ // jodi token valid thake tahole

        const decoded = jwtDecode(accessToken); // token er modhe ja info thakbe sheta ber kore niye asbe

        if(decoded.exp * 1000 < Date.now()){ // jodi token expire hoye jai tahole notun token nibo
          const res = await api.post('/auth/refresh'); // auth/refresh route backend theke frontend a notun token ta dibe
          accessToken = res.data.accessToken; // notun token ta accessToken variable e store korbo
        }

        //jodi token expire na hoy tahole 
        config.headers.Authorization =`Bearer ${accessToken}`; // token ta header er modhe pathabo
    }
    return config; 
    
});

export default api;