import { useState } from 'react';

export const useHover = () => {
  const [hoveredProduct, setHoveredProduct] = useState(null);

  const handleMouseEnter = (productId) => {
    setHoveredProduct(productId);
  };

  const handleMouseLeave = () => {
    setHoveredProduct(null);
  };

  return {
    hoveredProduct,
    handleMouseEnter,
    handleMouseLeave
  };
};
