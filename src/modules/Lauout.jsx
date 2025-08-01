import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

export function Lauout (props) {

const {setShowModalCart = () => {}, showModalCart = false} = props;
    return (
        <div className="layout">
            <nav>
            <div>логотип</div>
            <div className="layout-links">
            <Link to="/products">Квартиры</Link>
            <Link to="/products">Дома</Link>
            <Link to="/products">Квартиры</Link>
            <Link to="/products">Дома</Link>
            </div>
            <div className="layout-sale" onClick={() => {setShowModalCart()}}>Корзина</div>
            </nav>
        </div>
    );
}