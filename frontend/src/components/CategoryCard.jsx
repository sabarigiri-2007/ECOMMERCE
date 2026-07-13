import PropTypes from 'prop-types';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const PLACEHOLDER = '/images/placeholder.png';

function CategoryCard({ category }) {
  const [imgSrc, setImgSrc] = useState(category.image || PLACEHOLDER);

  return (
    <Link
      to={`/products?category=${category.id}`}
      className="group flex flex-col items-center gap-2 p-3 bg-white rounded-xl shadow-sm border border-gray-100 hover:border-blue-300 hover:shadow-md transition-all duration-200 text-center"
      aria-label={`Browse ${category.name}`}
    >
      <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden bg-gray-50 border-2 border-gray-100 group-hover:border-blue-200 transition-colors">
        <img
          src={imgSrc}
          alt={category.name}
          width={80}
          height={80}
          loading="lazy"
          onError={() => setImgSrc(PLACEHOLDER)}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      <span className="text-xs md:text-sm font-semibold text-gray-700 group-hover:text-blue-600 transition-colors line-clamp-2">
        {category.name}
      </span>
    </Link>
  );
}

CategoryCard.propTypes = {
  category: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    image: PropTypes.string,
  }).isRequired,
};

export default CategoryCard;
