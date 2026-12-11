import { useEffect, useState } from "react";

export default function RickAndMorty() {
    const [characters, setCharacters] = useState([]);

    useEffect(() => {
        fetch('https://rickandmortyapi.com/api/character')
            .then((response) => response.json())
            .then((resData) => {
                setCharacters(resData.results);
            });
    }, []);

    return (
        <>
            {(!characters || characters.length <= 0) && <p> Ups, nao temos personagens disponíveis</p>}
            {(characters && characters.length > 0) &&
                <div className="container">
                    <div className="row row-cols-2 md:row-cols-4 lg:row-cols-6 g-3">
                        {characters.map((item) => (
                            <div key={item.id} className="card">
                                <img class="card-img-top" src={item.image} alt={item.name} width={150} />
                                <div>
                                    <h5 class="card-title">{item.name}: </h5>
                                    <p class="card-text">{item.species}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                }
        </>
    )
}