import { useNavigate, useParams } from 'react-router-dom';

export const ProductDetail = () => {
    const navigate = useNavigate();
    const { id } = useParams();

    return(
        <>
            <button></button>
            <h1>Product Detail</h1>
            <p>Product ID: {id}</p>
            <button onClick={() => navigate(-1)}>Go Back</button>
        </>
    )
}