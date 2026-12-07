import { Link } from "react-router-dom";
import ButtonComponent from "../components/ButtonComponent";
import { PRENDAS_NATAL } from "../data/christmasList";
import { useState } from "react";
import './ChristmasPresents.css'

const responsaveis = [{ id: "rachel", nome: "Rachel" }, { id: "mario", nome: "Mario" }]

export default function ChristmasPresents({
    title = "🎄Organização Prendas de Natal🎁",
}) {
    //HOOKS DO REACT: USESTATE
    const [myGift, setMyGift] = useState();

    function handleClick(message) {
        setMyGift(message);
    }

    // let total = 0;
    // PRENDAS_NATAL.map((prenda) => {
    //     if (prenda.responsavel == myGift) {
    //         total = total + 1;
    //     }
    // });
    { console.log(PRENDAS_NATAL) }
    return (
        <div className="gift-page">
            <h2>{title}</h2>
            <menu>
                <ButtonComponent
                    isActive={myGift == "rachel"}
                    functionForClick={() => handleClick("rachel")}
                >
                    Rachel
                </ButtonComponent>
                <ButtonComponent
                    isActive={myGift == "mario"}
                    functionForClick={() => handleClick("mario")}
                >
                    Mario
                </ButtonComponent>
                <ButtonComponent
                    isActive={myGift == "luna"}
                    functionForClick={() => handleClick("luna")}
                >
                    Luna 🐈‍⬛
                </ButtonComponent>

            </menu>
            <div >

                {!myGift ? (
                    <p className="gift-message">Selecciona uma opção:</p>
                ) :
                    // myGift.length == 0  ? (
                    //     <p className="gift-message">
                    //         Este responsável ainda não tem prendas atribuídas.
                    //     </p>
                    // ) : 
                    (
                        <div className="gift-grid">

                            {PRENDAS_NATAL[myGift].length > 0 ?
                                PRENDAS_NATAL[myGift].map((prenda) => (
                                    (<div key={prenda.id} className="gift-card">
                                        <h3>{prenda.title}</h3>
                                        <p>Para: {prenda.destinatario}</p>
                                        <Link to={`/prendas-de-natal/${myGift}/${prenda.id}`} className="gift-link">
                                            Ver detalhes
                                        </Link>
                                    </div>)
                                )) : <p className="gift-card">Erro: Este utilizador não tem prendas atribuidas</p>}
                        </div>
                    )}
            </div>
        </div>
    );
}