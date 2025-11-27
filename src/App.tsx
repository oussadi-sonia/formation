import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import PropertyListPage from "./pages/PropertyListPage";
import PropertyCreatePage from "./pages/PropertyCreatePage";
import PropertyDetailPage from "./pages/PropertyDetailPage";
import PropertyEditPage from "./pages/PropertyEditPage";
import './App.css'

function App() {
  

  return (
    <>
      <BrowserRouter>
        <nav className="navbar navbar-expand navbar-dark bg-dark mb-4">
          <div className="container-fluid">
            <Link to="/" className="navbar-brand">
              ImmoReact
            </Link>
            <div className="navbar-nav">
              <Link to="/properties" className="nav-link">
                Biens
              </Link>
              <Link to="/properties/create" className="nav-link">
                Ajouter un bien
              </Link>
            </div>
          </div>
        </nav>
        <Routes>
          <Route path="/" element={<PropertyListPage />} />
          <Route path="/properties" element={<PropertyListPage />} />
          <Route path="/properties/create" element={<PropertyCreatePage />} />
          <Route path="/properties/:id" element={<PropertyDetailPage />} />
          <Route path="/properties/:id/edit" element={<PropertyEditPage />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
