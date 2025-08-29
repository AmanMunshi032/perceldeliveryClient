import axios from "axios";

const  axiousesInstance = axios.create({
baseURL: 'http://localhost:3000',
})
const Axiousesinstent = () => {
    return axiousesInstance;
      
};

export default Axiousesinstent;