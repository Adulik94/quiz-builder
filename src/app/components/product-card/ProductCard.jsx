'use client';
import Image from 'next/image';
import styles from './ProductCard.module.css';

const ProductCard = ({ product }) => {
  // If product doesn't have rating/review, generate it:
  const rating = product.rating ?? (Math.random() * 2 + 3); // 3.0 - 5.0
  const reviews = product.reviews ?? Math.floor(Math.random() * 400 + 10); // 10 - 410

  const stars = Math.round(rating);

  return (
    <div className={styles.productCard}>
      
      <Image
        src={product.image || 'placeholder.jpg'}
        alt={product.name}
        className={styles.productImage}
        width={600}
        height={800}
      />
      <h4 className={styles.productName}>{product.name}</h4>

      {/* Rating  */}
      <div className={styles.ratingRow}>
        <div className={styles.stars}>
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className={i < stars ? styles.starFilled : styles.starEmpty}>
              ★
            </span>
          ))}
        </div>
        <span className={styles.reviewCount}>{reviews} reviews </span>
      </div>
      <div className={styles.productFooter}>
        <span className={styles.productPrice}>{product.price}</span>
        <button className={styles.addToCartButton}>Add to Cart</button>
      </div>

      <p className={styles.productDescription}>{product.product_description}</p>
    </div>
  );
};

export default ProductCard;
