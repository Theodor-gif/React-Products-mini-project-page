import Style from './Filter.module.css'
import { useState } from 'react';

function Filter() {
  const [size, setSize] = useState(false);
  const [man, setMan] = useState(false);
  const [woman, setWoman] = useState(false);
  const [kid, setKid] = useState(false);

  return (
    <div className={Style.filterContainer}>
      <ul className={Style.filterList}>
        <li className={Style.filterItem}
            onMouseEnter={() => setSize(true)}
            onMouseLeave={() => setSize(false)}
        >
          <button className={Style.button}>Size</button>
          {size && <input type='number' min='38' max='45' name='size-user' placeholder='40'/>}
        </li>
        <li className={Style.filterItem}
            onMouseEnter={() => setMan(true)}
            onMouseLeave={() => setMan(false)}
        >
            <button className={Style.button}>Man</button>
            {man && 
            <select>
                <option value='jeans'>Jeans</option>
                <option value='shorts'>Shorts</option>
            </select>}
        </li>
        <li className={Style.filterItem}
            onMouseEnter={() => setWoman(true)}
            onMouseLeave={() => setWoman(false)}
        >
            <button className={Style.button}>Woman</button>
            {woman && 
            <select>
                <option value='jeans'>Jeans</option>
                <option value='shorts'>Shorts</option>
            </select>}
        </li>
        <li className={Style.filterItem}
            onMouseEnter={() => setKid(true)}
            onMouseLeave={() => setKid(false)}
        >
            <button className={Style.button}>Kid</button>
            {kid && 
            <select>
                <option value='jeans'>Jeans</option>
                <option value='shorts'>Shorts</option>
            </select>}
        </li>
      </ul>
    </div>
  );
}

export default Filter;