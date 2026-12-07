import { useParams } from "react-router-dom"
import { PRENDAS_NATAL } from "../data/christmasList";
import { Link } from "react-router-dom";

export default function ChristmasPresentsDetails() {
    //preciso de fazer uma chamada à Api para buscar o curso específico, e para isso preciso do parametro da rota

    let { responsavel, id } = useParams();
    console.log(responsavel, id);

    
    return (
        <div className="gift-card">
            {PRENDAS_NATAL[responsavel,id] ? PRENDAS_NATAL[responsavel].map((prenda) => (prenda.id == id && 
                <div>
                    <h3>{prenda.title}</h3>
                    <p>Para: {prenda.destinatario}</p>
                    <p>Descriçao: {prenda.description} </p>
                    <p>Preço {prenda.price} </p>
                    <p>Disponível em: {prenda.loja} </p>
                    <p> <Link to={prenda.link} >Ir à loja</Link></p>
                </div>
            )): <p>Não existe prenda de natal com esta informação. <Link to={"/prendas-de-natal"}>Voltar à Lista</Link></p>}
        </div>
    );
}