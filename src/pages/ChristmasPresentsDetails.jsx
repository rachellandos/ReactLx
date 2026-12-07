import { useParams } from "react-router-dom"
import { PRENDAS_NATAL } from "../data/christmasList";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function ChristmasPresentsDetails() {
    //preciso de fazer uma chamada à Api para buscar o curso específico, e para isso preciso do parametro da rota

    let { responsavel, id } = useParams();
    // console.log(responsavel, id);
    // console.log((responsavel == PRENDAS_NATAL[responsavel] && id==PRENDAS_NATAL[id])) 

    // const [myGiftDetails, setMyGiftDetails] = useState();

    const found = PRENDAS_NATAL[responsavel].find((prenda) => prenda.id == id);
console.log(found)

    // function handleClick(message) {
    //     setMyGift(message);
    // }

    return (
        
        <div className="gift-card">
            {(!found) 
            ? 
            (<p>Não existe prenda de natal com esta informação. <Link to={"/prendas-de-natal"}>Voltar à Lista</Link></p>) 
            : 
            (PRENDAS_NATAL[responsavel].map((prenda) => (prenda.id == id &&
                <div key={prenda.id}>
                    <h3>{prenda.title}</h3>
                    <p>Para: {prenda.destinatario}</p>
                    <p>Descriçao: {prenda.description} </p>
                    <p>Preço {prenda.price} </p>
                    <p>Disponível em: {prenda.loja} </p>
                    <p> <Link to={prenda.link} target="_blank">Ir à loja</Link></p>
                </div>)
            ))}
        </div>
    );
}