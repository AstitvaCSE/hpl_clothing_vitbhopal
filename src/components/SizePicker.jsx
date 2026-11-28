import { motion } from 'framer-motion';

/**
 * SizePicker — crisp minimal size toggle grid.
 */
export default function SizePicker({ variants = [], selected, onSelect }) {
  if (!variants.length) return null;

  return (
    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Select size">
      {variants.map((v) => {
        const inStock = v.stock_qty > 0;
        const isSelected = selected === v.size;

        return (
          <motion.button
            key={v.size}
            type="button"
            className={`min-w-[46px] h-11 px-3 text-xs font-medium tracking-wider border transition-colors duration-200 ${
              isSelected
                ? 'bg-[#111111] text-white border-[#111111]'
                : inStock
                  ? 'bg-white text-[#111111] border-[#e5e4df] hover:border-[#111111]'
                  : 'bg-[#f2f1ec] text-[#8a8a84]/50 border-[#e5e4df] cursor-not-allowed line-through'
            }`}
            disabled={!inStock}
            onClick={() => onSelect(v.size)}
            whileTap={inStock ? { scale: 0.96 } : {}}
            role="radio"
            aria-checked={isSelected}
            aria-label={`Size ${v.size}${!inStock ? ', out of stock' : ''}`}
          >
            {v.size}
          </motion.button>
        );
      })}
    </div>
  );
}
