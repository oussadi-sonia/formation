import { useEffect, useState } from "react";
import Form from "../components/Form";
import { useNavigate, useParams } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import axios from "axios";



export default function PropertyEditPage () {
    const navigate = useNavigate();
    const params = useParams();
    const { data, loading, errors } = useFetch(
        "http://192.168.41.56/TEMP/biens/" + params.id + ".json"
    );

    const [formData, setFormData] = useState({
        title: "",
        type: "",
        city: "",
        description: "",
        surface: 0,
        price : 0,
    });

    // Remplir le formulaire une fois que data est disponible
    useEffect(() => {
      if (data) {
        console.log(data);
        setFormData(data);
      }
    }, [data]);

    const handleChange = (e) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    };
    
    function handleSubmit (e) {
        e.preventDefault();
        navigate("/properties"); 
    }
    return (
        <>
        <div className="container">
            <Form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Titre</label>
                    <input type="text" className="form-control" value={formData.title} onChange={() => handleChange}  /> 
                </div>
                <div className="form-group">
                    <label>Type</label>
                    <input type="text" className="form-control" value={formData.type} onChange={() => handleChange}  /> 
                </div>
                <div className="form-group">
                    <label>Surface</label>
                    <input type="number" className="form-control" value={formData.surface} onChange={() => handleChange}  /> 
                </div>
                <div className="form-group">
                    <label>Prix</label>
                    <input type="number" className="form-control" value={formData.price} onChange={() => handleChange}  /> 
                </div>

                <div className="form-group">
                    <label>Ville</label>
                    <input type="text" className="form-control" value={formData.city} onChange={() => handleChange}  /> 
                </div>
                <div className="form-group">
                    <label>Description</label>
                    <textarea className="form-control" value={formData.description} onChange={() => handleChange}  /> 
                </div> 
       
            </Form>
        </div>  

        </>
                
    );
}