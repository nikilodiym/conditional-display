import { useContext, useMemo } from 'react';
import { CartContext } from ' ./src/context/CartContext';

const useCart = () => {
  const { cartItems, addToCart, removeFromCart } = useContext(CartContext);

  const totalItems = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  }, [cartItems]);

  return {
    cartItems,
    addToCart,
    removeFromCart,
    totalItems,
  };
};

export default useCart;