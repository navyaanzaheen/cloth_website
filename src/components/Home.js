import React, { useState } from "react";
import SortDropdown from "../components/SortDropdown";
import Display from "../components/Display";
import "./home.css";
import { FaShoppingCart } from "react-icons/fa";
import { useGrid } from "../Context/GridContext";
import AddToCart from "../components/AddToCart";



  const products = [
  {
    image: "/images/women/women1.webp",
    name: "Textured Dobby Printed Shirt IPS-44514",
    price: 2990,
    discount: 40,
  },
  {
    image: "/images/women/women2.webp",
    name: "Poly Cambric Printed Shirt IPS-44540",
    price: 3990,
    discount: 40,
  },
  {
    image: "/images/women/women3.webp",
    name: "Chambray Block Printed Co-Ord Set KST-43018",
    price: 5736,
    discount: 40,
  },
  {
    image: "/images/women/women4.webp",
    name: "Paper Cotton Embroidered Co-Ord Set KST-43025",
    price: 6490,
    discount: 40,
    stock: "low",
  },
  {
    image: "/images/women/women5.webp",
    name: "Cotton Viscose Printed Co-Ord Set KST-43357",
    price: 7370,
    discount: 40,
  },
  {
    image: "/images/women/women6.webp",
    name: "3 Piece Unstitched Printed Lawn Suit CLP-52167",
    price: 3890,
    isNew: true,
  },
  {
    image: "/images/women/women7.webp",
    name: "3 Piece Unstitched Printed Lawn Suit SD-52088",
    price: 3890,
    isNew: true,
  },
  {
    image: "/images/women/women8.webp",
    name: "Textured Dobby Printed Shirt IPS-44511",
    price: 2990,
    discount: 25,
  },
  {
    image: "/images/women/women9.webp",
    name: "Cotton Viscose Printed Co-Ord Set KST-43363",
    price: 8096,
    discount: 40,
  },
  {
    image: "/images/women/women10.webp",
    name: "Cotton Viscose Printed Co-Ord Set KST-43358",
    price: 7685,
    discount: 40,
  },
  {
    image: "/images/women/women11.webp",
    name: "Cotton Viscose Printed Co-Ord Set KST-43359",
    price: 7685,
    discount: 40,
  },
  {
    image: "/images/women/women12.webp",
    name: "3PC Lawn Printed Suit IUSTKSD-506",
    price: 7990,
    discount: 30,
    stock: "low",
  },

  {
    image: "/images/men/men1.webp",
    name: "Grey Styling Suit SK-S23-032",
    price: 13902,
    discount: 40,
    stock: "low",
  },

  {
    image: "/images/men/men2.webp",
    name: "Styling Suits SK-S24-110",
    price: 9490,
    discount: 40,
    
  },

  {
    image: "/images/men/men3.webp",
    name: "Vision Albite Unstitched Fabric Blended",
    price: 7337,
    discount: 40,
    stock:"low",
    
  },

  {
    image: "/images/men/men4.webp",
    name: "Vision Daffodil Unstitched Fabric Blended",
    price: 8225,
    discount: 30,
    stock:"low",
    
  },


  {
    image: "/images/men/men5.webp",
    name: "Titanium Latha Unstitched Fabric Cotton-LF",
    price: 8330,
    discount: 50,
    stock:"low",
    
  },

   {
    image: "/images/men/men6.webp",
    name: "Titanium Latha Unstitched Fabric Cotton-LF",
    price: 8330,
    discount: 50,
    stock:"low",
    
  },

   {
    image: "/images/men/men7.webp",
    name: "Titanium Latha Unstitched Fabric Cotton-LF",
    price: 8330,
    discount: 50,
    stock:"low",
    
  },


   {
    image: "/images/women/women13.webp",
    name: "Crew Neck Tee With Embroidery On Front WM-KTP-SS24-027",
    price: 2350,
    discount: 40,
    stock:"low",
    
  },

   {
    image: "/images/women/women14.webp",
    name: "Collar Shirt WM-CS-SS24-001",
    price: 3490,
    discount: 40,
    stock:"low",
    
  },



   {
    image: "/images/women/women15.webp",
    name: "Printed Shirt WM-CS-SS24-036",
    price: 3581,
    discount: 40,
    stock:"low",
    
  },


     {
    image: "/images/women/women16.webp",
    name: "Navy Blue Basic Top WM-KTP-SS24-018",
    price: 2350,
    discount: 40,
    stock:"low",
    
  },







   {
    image: "/images/women/women17.webp",
    name: "Loose Fit Graphic Tee WM-KTP-WS24-012",
    price: 2990,
    discount: 40,
    stock:"low",
    
  },


  {
    image: "/images/bedsheets/bedsheet1.jpg",
    name: "Wood Land T-300 Quilt Cover Set",
    price: 15391,
    discount: 60,
    
    
  },

  {
    image: "/images/bedsheets/bedsheet2.jpg",
    name: "Brocade Flora Everyday Classic Sheet Set",
    price: 5541,
    discount: 40,
    
    
  },


  {
    image: "/images/bedsheets/bedsheet3.jpg",
    name: "Ogee Damask Everyday Classic Sheet Set",
    price: 5541,
    discount: 40,
  
    
  },

  {
    image: "/images/bedsheets/bedsheet4.jpg",
    name: "Dusty Pink Everyday Classic Sheet Set",
    price:5541,
    discount: 40,
    
    
  },


  {
    image: "/images/bedsheets/bedsheet5.jpg",
    name: "Lavender Fall Everyday Classic Sheet Set",
    price:5541,
    discount: 40,
    
    
  },


  {
    image: "/images/LadiesBag/bag1.jpg",
    name: "Peach Shoulder Bag IWB-SHB24-47",
    price:6659,
    discount: 50,
    stock:"low",
    
    
  },


  {
    image: "/images/WomenSleeper/sleeper1.jpg",
    name: "Women Black Heels IFS-HLS25-001",
    price:3990,
    discount: 50,
    stock:"low",
    
    
  },


  {
    image: "/images/WomenSleeper/sleeper2.jpg",
    name: "Women Black Sandal IFS-SDL25-001",
    price:3990,
    discount: 25,
    stock:"low",
    
    
  },

  {
    image: "/images/WomenSleeper/sleeper3.jpg",
    name: "Women Tan Sandal IFS-SDL25-002",
    price:3990,
    discount: 25,
    stock:"low",
    
    
  },

  {
    image: "/images/WomenSleeper/sleeper4.jpg",
    name: "Golden Kolhapuri IWE-KLP24-003",
    price:4607,
    discount: 40,
    stock:"low",
    
    
  },

  {
    image: "/images/WomenSleeper/sleeper5.jpg",
    name: "Black Slipper IWE-SLP24-020",
    price:5633,
    discount: 50,
    stock:"low",
    
    
  },

  {
    image: "/images/men/men8.webp",
    name: "Twin Stripe Tee TS-CNSJ24-198",
    price:2350,
    discount: 40,
    stock:"low",
    
    
  },
  



];



const formatPKR = (amount) => `PKR ${amount.toLocaleString("en-PK")}`;

export default function Home() {
  const { columns } = useGrid();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [loading, setLoading] = useState(false);


    const handleLoadMore = () => {
    setLoading(true); // Show loader image
    setTimeout(() => {
      setLoading(false); // Hide loader image after 1 sec

      // Your load more logic here
      console.log("Load more clicked");
    }, 1000);
  };


  const fullText = `
Gul Ahmed Azadi Sale 2025 - Up to 50% Off on All Categories
Celebrate Pakistan’s spirit with our Azadi Sale 2025. Enjoy up to 50% off on everything you love at Gul Ahmed Ideas. Snag vibrant lawn suits and ready to wear outfits that keep you looking fresh all day. Accessorize without breaking the bank by styling your look with our jewelry, bags, and shoes. Moreover, give your home a makeover with cozy bedding at affordable prices, thanks to Gul Ahmed's Independence Day sale 2025!

Ideas by Gul Ahmed Online Summer Sale on Brand 2025: Up to 50% Off!
Celebrate our exciting summer Azadi sale online 2025 at Gul Ahmed Ideas. Enjoy up to 50% off on a wide array of branded apparel and home essentials in Pakistan. Our 14th August sale includes everything from exquisite unstitched fabrics, modern menswear, and elegant women's prêt, to adorable children's fashion, and premium home textile items. Plus, don't miss out on a variety of must-have fashion accessories.

Whether you're updating your personal style or refreshing your living space, our summer collection sale offers the best in fashion and home decor online in Pakistan. Explore our handpicked selections and take advantage of exclusive deals and trends, cementing our status as Pakistan's top destination for your shopping extravaganzas.

Gul Ahmed Summer Sale on Unstitched
Experience the ultimate freedom of creativity with Gulahmed’s summer sale on our unstitched clothing range. At Gul Ahmed, we treat our cloth like an artist treats their canvas—with love, respect, and dedication. Explore our diverse range of unstitched fabrics for both men and women, including classic and contemporary designs that will help you craft your unique style. From soft cotton to luxurious chiffons, our fabrics are carefully crafted to cater to your preferences. During our sale, enjoy unbeatable prices on our unstitched fabrics and elevate your wardrobe without breaking the bank.

Azadi Sale on Women’s Ready to Wear Clothing
Upgrade your wardrobe with our ready to wear collection on sale, designed to cater to your busy lifestyle. Our fashionably contemporary yet timeless designs have a strong pedigree that's reflected in the quality of our fabrics and craftsmanship. Whether you're looking for formal wear, semi formal wear, or casual wear, we have it all. During our sale, explore our vast range of styles and enjoy amazing discounts on our ready-to-wear collection.

Independence Day Sale on Men’s Stitched and Unstitched Clothing
At Ideas by Gul Ahmed, we understand that fashion is an important part of your life, and our men's clothing range is designed to help you express your unique style. From classic suits to modern kurtas, our clothing range is carefully crafted to cater to the diverse needs of our customers. Whether you're looking for formal wear or casual wear, our men's clothing range has got you covered. During our online summer sale 2025, enjoy unbeatable prices on our men's clothing range and elevate your wardrobe to the next level.

Sale on Home Essentials
Make your home a reflection of your style with our home items range. From bedding to cushions and bath items, our home items are crafted to bring comfort and style to your living space. During our online clothing sale, explore our vast range of home items and enjoy amazing discounts on your favorite items.

Sale on Kids' Clothing
Dress your little ones in style with our kids clothing range. Our range includes everything from cute dresses to stylish suits, all crafted with the same love and dedication as our adult clothing range. At Ideas summer sale, explore our vast range of kids' clothing and enjoy amazing discounts on your favorite items.

Sale on Shoes and Bags
Complete your look with our range of shoes and bags. Our shoes and bags are designed to meet your diverse needs. From classic heels to comfortable flats, we have a range of styles to suit your preferences. During our Azadi sale on brand 2025, enjoy unbeatable prices on our range of shoes and bags and take your look to the next level.
  `;

  const previewText = fullText.slice(0, 400) + "...";


  const handleAddToCartClick = (product) => {
    setSelectedProduct(product);
  };

  return (
     <div>
      <div className="top-controls-wrapper">
        <Display />
        <SortDropdown />
      </div>

      <div className={`product-grid grid-${columns}`}>
        {products.map((product, index) => {
          const hasDiscount = product.discount && product.discount > 0;
          const discountedPrice = hasDiscount
            ? Math.floor(product.price * (1 - product.discount / 100))
            : null;

          return (
            <div key={index} className="product-card">
              <img
                src={product.image}
                alt={product.name}
                className="gallery-image"
                onClick={() => handleAddToCartClick(product)}
              />

              <button
                className="add-to-cart"
                onClick={() => handleAddToCartClick(product)}
              >
                <FaShoppingCart style={{ marginRight: "6px" }} />
                Add to Cart
              </button>

              <h5 className="product-name">{product.name}</h5>

              <p className="product-price">
                {hasDiscount ? (
                  <>
                    <span className="discounted-price">
                      {formatPKR(discountedPrice)}
                    </span>{" "}
                    <span className="original-price">
                      {formatPKR(product.price)}
                    </span>
                  </>
                ) : (
                  <span className="discounted-price">{formatPKR(product.price)}</span>
                )}
              </p>

              <div className="product-meta">
                {hasDiscount && (
                  <p className="product-discount">{product.discount}% OFF</p>
                )}
                {product.isNew && <span className="badge new">New</span>}
                {product.stock === "low" && (
                  <span className="badge low-stock">Few Items Left</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Load More Button */}
          <div style={{ textAlign: "center", margin: "20px 0" }}>
      {loading ? (
        <img
          src="https://www.gulahmedshop.com/media/favicon/stores/1/100x100.png"
          alt="Loading..."
            style={{
            animation: "spin 1s linear infinite",
            width: "50px",
            height: "50px",
          }}

        />
      ) : (
        <button
          style={{
            backgroundColor: "lightgreen",
            color: "white",
            padding: "10px 20px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "16px",
          }}
          onClick={handleLoadMore}
        >
          Load More
        </button>
      )}
    </div>
  );


      {/* Separator line with text */}
      <div
        style={{
          textAlign: "center",
          margin: "30px 0",
          fontWeight: "bold",
          fontSize: "18px",
          position: "relative",
        }}
      >
        <hr style={{ borderTop: "1px solid #ccc", marginBottom: "10px" }} />
        <span
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            backgroundColor: "#fff",
            padding: "0 15px",
            color: "#131313ff",
            
          }}
        >
          You may be interested in
        </span>
      </div>

      {/* Links below separator */}
      <div style={{ textAlign: "center", marginBottom: "20px", fontSize: "16px" }}>
  {[
    { href: "/lawn-collection", label: "Lawn Collection" },
    { href: "/summer-lawn-collection", label: "Summer Lawn Collection 2025" },
    { href: "/lawnshirts", label: "Lawn Shirts" },
    { href: "/lawnkurti", label: "Lawn Kurti" },
    { href: "/embroidered-lawn", label: "Embroidered Lawn" },
    { href: "/stitched-lawn", label: "Stitched Lawn" },
    { href: "/unstitched-lawn", label: "Unstitched Lawn" },
    { href: "/3-piece-lawn-suit", label: "3 Piece Lawn Suit" },
    { href: "/2-piece-lawn", label: "2 Piece Lawn" },
    { href: "/lawn-suit", label: "Lawn Suit" },
    { href: "/printed-lawn", label: "Printed Lawn" },
    { href: "/luxury-lawn", label: "Luxury Lawn" },
    { href: "/lawn-sale", label: "Lawn Sale" },
  ].map((link, index, array) => (
    <span key={index}>
      <a
        href={link.href}
        style={{
          color: "black",
          textDecoration: "none",
          fontWeight: "300",
          margin: "0 5px",
          
        }}
      >
        {link.label}
      </a>
      {index < array.length - 1 && " | "}
    </span>
  ))}
</div>

<hr/>

    <div style={{ fontSize: "16px", lineHeight: "1.6" ,textAlign:"left",marginTop:"20px", marginLeft:"60px"}}>
      <p style={{ whiteSpace: "pre-line" }}>
        {isExpanded ? fullText : previewText}
      </p>
      <div style={{ display: "flex", justifyContent: "center", marginTop: "10px" }}>
  <button
    onClick={() => setIsExpanded(!isExpanded)}
    style={{
      background: "none",
      border: "none",
      color: "black",
      cursor: "pointer",
      fontWeight: "bold",
      textDecoration: "underline",
      fontSize: "14px",
    }}
  >
    {isExpanded ? "Show Less" : "Show More"}
  </button>
</div>

    </div>



      {selectedProduct && (
        <AddToCart product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </div>
  );
}
