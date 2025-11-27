import { useState } from "react";

export default function Autocomplete({ list = [], onSelect}) {
    const [ville, setVille] = useState("");
    const [filtredVilles, setFiltered] = useState([]);
    

    const handleChange = (e) => {
        const value = e.target.value;
        setVille(value);
        if (value.length > 0) {
            const results = list.filter((item) =>
                item.toLowerCase().includes(value.toLowerCase())
            );
            setFiltered(results);
        } else {
            setFiltered([]);
            onSelect("");
        }
    };
    const handleSelect = (city) => {
        setVille(city);
        setFiltered([]);
        if (onSelect) onSelect(city);
    };
    
    console.log(filtredVilles);
    return (
        <>
            <input
                type="text"
                value={ville}
                onChange={handleChange}
                placeholder="Tape une ville..."
                className="form-control"
            />
            {filtredVilles.length > 0 && (
                <ul className="list-group">
                    {filtredVilles.map((item, index) => (
                        <li
                            key={index}
                            className="list-group-item list-group-item-action"
                            onClick={() => handleSelect(item)}
                        >
                            {item}
                        </li>
                    ))}
                </ul>
            )}
            

        </>
    );
}