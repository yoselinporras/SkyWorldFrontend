import { useNavigate } from "react-router";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav style={{ display: "flex", gap: "1rem", background: "#eee", padding: "1rem" }}>
      <button onClick={() => navigate("/")}>Comprar</button>
      <button onClick={() => navigate("/acerca")}>Mis vuelos</button>
      <button onClick={() => navigate("/contacto")}>Español</button>
      <button onClick={() => navigate("/contacto")}>Ingles</button>
    </nav>
  );
};

export default Navbar;