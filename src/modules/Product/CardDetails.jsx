import logo from './logo.svg';
// import img1 from './img1.jpg';
import '../../theme/scss/Product.css';
import {useEffect, useState} from 'react';
import { saveCart } from '../utils/utils';

export const CardDetails = (props) => {
  const { item, setSelected } = props;
  const [count, setCount] = useState(0);
  return (
    <div className='Card-popup'>
      <div className='Card'>
        <ul>
          <img src={item.path} alt="123132" />
          <p>{item.name}</p>
          <p>{item.description}</p>
          <p>{item.price}</p>
        </ul>
        <div className='btn' onClick={() => setSelected(null)}>
        <div className='btn' onClick={() => saveCart('Cart', {count, item} )}><p>Заказать</p></div>
        <div className='btnn' onClick={() => props.setSelected(null)}><p>Закрыть</p></div>
        </div>
        <div>
          <div onClick={() => {setCount(count+1)}}>+</div>
          <div>{count}</div>
          <div onClick={() => {setCount(count-1)}}>-</div>
        </div>
      </div>
    </div>
  );
}





export default CardDetails;
