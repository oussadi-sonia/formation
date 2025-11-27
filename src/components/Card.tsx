import { Link } from "react-router-dom";

export default function Card({ property, source }) {
  return (
    <div
      className="card mt-5"
      style={ source == "liste" ? { width: "23rem" } : { width: "50%" }}
    >
      <img
        src="https://www.barnes-lyon.com/rails/active_storage/representations/redirect/eyJfcmFpbHMiOnsiZGF0YSI6MjQzMDIsInB1ciI6ImJsb2JfaWQifX0=--856a3ece3fc9750be02b3e76f404fd54d4edb63f/eyJfcmFpbHMiOnsiZGF0YSI6eyJmb3JtYXQiOiJqcGciLCJzYXZlciI6eyJxdWFsaXR5Ijo0MH19LCJwdXIiOiJ2YXJpYXRpb24ifX0=--8948e63fc9be155f2430eefaa6f0df90bc59b25f/appartement-contemporain-lyon.jpg"
        className="card-img-top"
        alt="..."
      />
      <div className="card-body">
        <h5 className="card-title">
          <Link to={"/properties/" + property.id}>{property.title}</Link>
          <Link to={"/properties/" + property.id + "/edit"}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              className="bi bi-pencil-square"
              viewBox="0 0 16 16"
            >
              <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z" />
              <path
                fill-rule="evenodd"
                d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z"
              />
            </svg>
          </Link>
        </h5>
        {/* Badges */}
        <div className="d-flex justify-content-between">
          {/* Badge Prix */}
          <span className="badge bg-success">{property.price} €</span>

          {/* Badge Disponibilité */}
          <span
            className={`badge ${
              property.available ? "bg-primary" : "bg-danger"
            }`}
          >
            {property.available ? "Disponible" : "Indisponible"}
          </span>
        </div>
        {/* localisation */}
        <p className="mt-2 mb-1">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-geo-alt-fill" viewBox="0 0 16 16">
            <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6"/>
          </svg> {property.city}
        </p>
        {/* Description */}
        <p className="card-text">{property.description}</p>

      </div>
    </div>
  );
}
