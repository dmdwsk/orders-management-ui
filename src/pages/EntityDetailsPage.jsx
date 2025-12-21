import {useNavigate, useParams} from 'react-router-dom';
export default function EntityDetailsPage(){
    const {type, id} = useParams();
    if(type==="order"){
        return <h1>Order details: {id}</h1>;
    }
}