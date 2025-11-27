import { Link } from "react-router-dom";

export default function Form ({onSubmit, children}) {

    return ( 
        <form onSubmit={onSubmit}>
            <div className="bo-bloc rounded p-4 mb-4">
                {children}
                <div className="row justify-content-end pr-3 mt-4">
                    <Link to="/properties" className="btn btn-sm btn-secondary mr-1" title="Annuler" href="/exo4/annonces/" data-discover="true">
                        <i className="fas fa-ban"></i>
                        <span className="d-none d-lg-inline"> Annuler</span>
                    </Link>
                    <button type="submit" className="btn btn-sm btn-primary mr-1 submit" title="Enregistrer" name="action" value="enregistrer">
                        <i className="fas fa-check"></i>
                        <span className="d-none d-lg-inline"> Enregistrer</span>
                    </button>
                </div>
            </div>
        </form>
    );
}