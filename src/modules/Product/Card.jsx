import logo from './logo.svg';
// import img1 from './img1.jpg';
import '../../theme/scss/Product.css';

export const Card = (props) => {
  const { item, setSelected } = props;
  const { path, name, description, price } = item;

  return (
    <div className='Card'>
      <ul>
        <img src={path} alt="123132" />
        <p>{name}</p>
        <p>{description}</p>
        <p>{price}</p>
      </ul>
      <div className='btn' onClick={() => setSelected(item)}>
        <p>Выбрать</p>
      </div>
    </div>
  );
}





export default Card;
