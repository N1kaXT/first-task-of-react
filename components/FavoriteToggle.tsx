import {useLocalStorage} from '@/app/hooks/useLocalStorage';
import FavoriteButton from './FavoriteButton';


export default function FavoriteToggle(id : {id:number}) {
  const [favorites, setFavorites] = useLocalStorage<number[]>("gamehub:favorites", []);
  
const toggle = () =>
     setFavorites((prev) => 
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);

    return <FavoriteButton size="lg" active={favorites.includes(id)} onToggle={toggle} />;
  
}
