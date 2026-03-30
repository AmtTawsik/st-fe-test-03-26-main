import { motion } from 'framer-motion';
import type { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  // Format price with Taka symbol as per design
  const formattedPrice = `৳ ${product.price.toLocaleString()}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04, ease: 'easeOut' }}
      className="group flex flex-col bg-white overflow-hidden hover:shadow-md transition-all duration-300 cursor-pointer rounded-[8px] border border-transparent hover:border-gray-100"
      aria-label={`Product: ${product.name}`}
    >
      {/* Image Container - Square aspect ratio with subtle background */}
      <div className="relative aspect-square overflow-hidden bg-[#E2E8F0] flex items-center justify-center">
        <img
          src={product.imageUrl}
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-500 ${
            product.stock > 0 ? 'group-hover:scale-105' : 'opacity-60 grayscale'
          }`}
          loading="lazy"
        />
        
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black/5 flex items-center justify-center backdrop-blur-[1px]">
            <span className="bg-white/95 text-gray-900 font-bold text-xs tracking-widest uppercase px-4 py-1.5 rounded-full shadow-lg border border-gray-100">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col py-4 px-2 gap-1.5 flex-1">
        {/* Brand / Category */}
        <span className="text-[14px] text-[#5A6573] font-normal">
          {product.category || 'Fabrilife'}
        </span>

        {/* Title */}
        <h3 className="text-[16px] font-semibold text-[#1A2B3D] leading-[1.4] line-clamp-2 min-h-[44px]">
          {product.name}
        </h3>

        {/* Price */}
        <div className="mt-auto pt-1">
          <span className="text-[20px] font-bold text-[#1882FF] tracking-wide">
            {formattedPrice}
          </span>
        </div>
      </div>
    </motion.article>
  );
}
