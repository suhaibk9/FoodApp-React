import { MENU_URL } from './constants';
import parseMenu from './parseMenu';
import useFetch from './useFetch';

const useResturantMenu = (id) => useFetch(`${MENU_URL}/${id}`, parseMenu);

export default useResturantMenu;
