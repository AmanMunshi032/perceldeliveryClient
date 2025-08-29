import axios from 'axios';
import UseAuth from './useAuth';
import { useNavigate } from 'react-router';


const  axiosSecure = axios.create({
baseURL: 'http://localhost:3000',
})

const UseAxiousSecure = () => {
    const {user,Logout}=UseAuth()
    const Navigate =useNavigate()
    axiosSecure.interceptors.request.use(config=>{
        config.headers.Authorization = `Bearer ${user.accessToken}`
        return config ;
    },error=>{
        return Promise.reject(error)
    })
    axiosSecure.interceptors.response.use(res=>{
      return res;
       
},error=>{
          const status = error.status;
        if (status === 403) {
            Navigate('/Forbidden');
        }
        else if (status === 401) {
            Logout()
                .then(() => {
                    Navigate('/Login')
                })
                .catch(() => { })
        }

        return Promise.reject(error);
})
    return axiosSecure ;
};

export default UseAxiousSecure;