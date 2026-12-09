import nameImg from '../assets/blocks/1-name.png';
import vidImg from '../assets/blocks/2-vid.png';
import dateImg from '../assets/blocks/3-date.png';
import cityImg from '../assets/blocks/8-city.png';
import titleImg from '../assets/blocks/4-title.png';
import textImg from '../assets/blocks/5-text.png';
import pricazImg from '../assets/blocks/pricaz.png';
import signImg from '../assets/blocks/6-sign.png';
import execImg from '../assets/blocks/7-exec.png';

export const levels = [
  {
    id: 'prikaz-1',
    title: 'Приказ о назначении',
    hint: 'Перетащите кусочки на стол в правильном порядке: от шапки к подписи.',
    correctOrder: ['name', 'vid', 'date', 'city', 'title', 'text', 'pricaz', 'sign', 'exec'],
    blocks: [
      { id: 'text',  img: textImg },
      { id: 'date',  img: dateImg },
      { id: 'city',  img: cityImg },
      { id: 'title', img: titleImg },
      { id: 'pricaz', img: pricazImg },
      { id: 'sign',  img: signImg },
      { id: 'vid',   img: vidImg },
      { id: 'exec',  img: execImg },
      { id: 'name',  img: nameImg },
      
    ],
  },
];