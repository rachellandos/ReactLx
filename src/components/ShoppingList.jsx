import './ShoppingList.css';
import reactLogo from "../assets/react.svg";
import { SHOPPING_LIST } from '../data/coreConcepts';

function ShoppingItems({ title, quantity }) {
    return (
        <div className="shopping_item_list">
            <p><b>{title}</b> - {quantity}</p>
        </div>
    )
}

export default function ShoppingList() {
    return (
        <div className="container">
            <div className="row">
                <h5>Carregamento de Listas</h5>

                {SHOPPING_LIST.map((item) => (
                    <ShoppingItems {...item} key={item.title} />
                ))}
            </div>
        </div>
    );
}