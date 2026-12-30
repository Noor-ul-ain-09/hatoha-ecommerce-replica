
"use client";

import { useState } from "react";
import Link from "next/link";
import { formatPrice, products, categories } from "../../data/products";
import ProductCard from "../../data/ProductCard";
import { useCart } from "../../components/CartProvider";

const teaDetails = {
  "extra-steamed-tea": {
    subtitle: "Experience the authentic taste of Japanese green tea.",
    specifications: [
      ["Contents", "30g"],
      ["Cultivar", "Yabukita"],
      ["Origin", "Makinohara Plateau, Shizuoka, Japan"],
      ["Producer", "Danouen"],
      ["Pairing", "Japanese sweets and cream-based cakes"],
    ],
    flavour: [
      ["Aroma", 3],
      ["Umami & sweetness", 5],
      ["Astringency & bitterness", 2],
    ],
    description:
      "Made from Yabukita tea leaves harvested around the time of Hachiju-hachiya. This tea is finished using a deep-steaming process. Its gently sweet aroma, deep green colour and mellow mouthfeel create a satisfying cup of Japanese tea.",
    producer:
      "Danouen is the producer of this Extra-Steamed Tea. The tea is made using Yabukita leaves and a deep-steaming finishing process.",
    region:
      "The Makinohara Plateau in Shizuoka Prefecture is the origin of this tea. The region is known for Japanese tea cultivation and is closely associated with the production of Shizuoka green tea.",
    hot: [
      "Use approximately 3g of tea leaves.",
      "Add 120ml of water at around 90°C.",
      "Steep for approximately 30 seconds, then serve.",
    ],
    iced: [
      "Place approximately 5g of tea leaves in a bottle.",
      "Add 500ml of cold water.",
      "Refrigerate for approximately 6 hours before serving.",
    ],
  },

  "slightly-fermented-sencha": {
    subtitle: "A floral fragrance hidden within Japanese green tea.",
    specifications: [
      ["Contents", "30g"],
      ["Cultivar", "Asatsuyu and Tsuyu Hikari"],
      ["Origin", "Makinohara Plateau, Shizuoka, Japan"],
      ["Producer", "Katsumata Kaitaku Tea Agricultural Cooperative"],
      ["Pairing", "Japanese sweets, yokan, manju and cream cakes"],
    ],
    flavour: [
      ["Aroma", 5],
      ["Umami & sweetness", 3],
      ["Astringency & bitterness", 3],
    ],
    description:
      "A distinctive green tea with a sweet, floral fragrance. A special withering process brings out aromas reminiscent of jasmine, lily, orchid and muscat. No artificial fragrance is added. Its taste and colour remain those of Japanese green tea, with a refreshing and gentle finish.",
    producer:
      "This tea is produced by Katsumata Kaitaku Tea Agricultural Cooperative.",
    region:
      "The Makinohara Plateau in Shizuoka Prefecture is the growing region for this tea. Its tea-growing heritage provides the setting for the distinctive Japanese green tea used in this product.",
    hot: [
      "Use 3g of tea leaves.",
      "Add 120ml of water at around 90°C.",
      "Steep for approximately 30 seconds.",
    ],
    iced: [
      "Add 5g of tea leaves to 500ml of water.",
      "Shake the bottle gently.",
      "Refrigerate for approximately 6 hours.",
    ],
  },

  "premium-uji-matcha-1kg": {
    subtitle: "Authentic first-flush Uji matcha from Kyoto, crafted for cafés, restaurants and pastry chefs.",
    specifications: [
      ["Product name", "Premium First Flush Uji Matcha | 1kg (2.2 lb)"],
      ["Origin", "Uji, Kyoto, Japan"], ["Ingredients", "Green tea (matcha)"],
      ["Cultivars", "Okumidori, Yabukita and others"], ["Cultivation", "Non-organic"],
      ["Harvest", "First flush"], ["Grinding method", "Stone mill ground"],
      ["Shelf life", "12 months from manufacture (unopened)"],
      ["Storage", "Store in a cool, dark place away from direct sunlight."],
    ],
    flavour: [["Umami & sweetness",4],["Bitterness & astringency",2],["Colour",4]],
    description: "Uji, Kyoto, is one of Japan’s celebrated matcha-producing regions. This first-harvest matcha offers rich umami, gentle natural sweetness, a smooth mellow texture and a clean finish. Its full-bodied flavour holds up well with milk and sweeteners, making it versatile for traditional usucha, matcha lattes, ice cream, cakes and other desserts. The 1kg format is intended for cafés, restaurants, hotels and pastry shops seeking a dependable supply of Japanese matcha.",
    producer: "This matcha is sourced from the renowned Uji tea-growing region of Kyoto, where tea cultivation and matcha production have a long history. The product is made from first-flush tea leaves and stone-mill ground.",
    region: "Uji in Kyoto is internationally recognised for high-quality Japanese green tea. Its tea-growing heritage, careful cultivation and traditional processing have made Uji matcha a celebrated ingredient for tea ceremony and contemporary food and drink.",
    hot: ["Sift 1.5–2g of matcha into a warmed bowl.","Add approximately 60–70ml of water at 70–80°C.","Whisk briskly in an M-shaped motion until a fine foam forms."],
    iced: ["Sift 2g of matcha into a shaker or bottle.","Add 60ml of cool water and shake until smooth.","Pour over ice; add cold water or milk to taste."],
  },
  "hatoha-can": {
    subtitle: "A simple, stylish airtight tea canister for everyday storage.",
    specifications: [["Material","Steel"],["Size","Approx. φ68 × H102mm"],["Use","Tea, coffee, cookies and small items"],["Care","Keep dry; avoid prolonged moisture." ]],
    flavour: [], description: "The HATOHA Can is designed to help protect tea leaves from oxygen, moisture and light. Its squeeze-type lid is easy to open and close, while the understated matte silver finish suits a modern kitchen. It can also hold coffee, cookies and small everyday items.", producer: "Selected by HATOHA as a practical tea-storage accessory.", region: "A useful tea utensil for storing Japanese tea between brewing sessions.", hot: ["Place dry tea leaves inside the clean canister.","Close the lid firmly after each use.","Keep away from heat, sunlight and humidity."], iced: ["The canister is for dry storage, not brewing."]
  },
  "tea-incense-burner": {
    subtitle: "Enjoy the gentle aroma of tea leaves in your home.",
    specifications: [["Product type","Tea incense burner / chakouro"],["Use","Enjoying the aroma of dry tea leaves"],["Care","Use on a stable, heat-resistant surface and follow product instructions."]],
    flavour: [], description: "This tea incense burner offers another way to appreciate the fragrance of Japanese tea. Add a small amount of suitable tea leaves and enjoy the aroma as part of a quiet tea-time ritual. Always follow the supplied safety instructions and never leave a heat source unattended.", producer: "A tea accessory selected for HATOHA’s range of Japanese tea utensils.", region: "Tea fragrance is an important part of Japanese tea appreciation, and this utensil brings that sensory experience into the home.", hot: ["Use only as directed by the product instructions.","Place on a stable, heat-resistant surface.","Never leave heating material unattended."], iced: ["Not intended for cold brewing."]
  },
  "tea-nugui-tsuyu-hikari": {
    subtitle: "A refreshing Tsuyu Hikari sencha in HATOHA’s distinctive tenugui wrapping.",
    specifications: [["Tea variety","Tsuyu Hikari sencha"],["Packaging","Tenugui cloth wrapping"],["Origin","Japan"],["Storage","Keep in a cool, dry place away from strong odours."]],
    flavour: [["Aroma",4],["Umami & sweetness",4],["Astringency & bitterness",2]], description: "Tsuyu Hikari is known for a bright green liquor and fresh, clean aroma. This tea offers a mellow balance of umami and sweetness. HATOHA’s tenugui-style wrapping adds a reusable Japanese cloth element to the presentation.", producer: "Selected and presented by HATOHA.", region: "Tsuyu Hikari is a Japanese tea cultivar appreciated for its vivid colour and fresh character.", hot: ["Place one tea bag in a cup.","Add hot water according to the package directions.","Steep, remove the bag and enjoy."], iced: ["Place one tea bag in a bottle with cold water.","Refrigerate until the tea reaches the preferred strength.","Remove the bag and serve chilled."]
  },
  "hokusai-sencha-tea-bag": {
    subtitle: "Japanese sencha tea bags featuring Katsushika Hokusai’s Mount Fuji artwork.",
    specifications: [["Tea type","Sencha green tea"],["Packaging","Pyramid tea bags"],["Artwork","Thirty-Six Views of Mount Fuji"],["Storage","Keep cool and dry; avoid transferring odours."]],
    flavour: [["Aroma",3],["Umami & sweetness",4],["Astringency & bitterness",3]], description: "A convenient way to enjoy Japanese sencha, presented with artwork inspired by Hokusai’s Thirty-Six Views of Mount Fuji. The pyramid-shaped bag gives the tea leaves room to open during infusion.", producer: "Selected by HATOHA as part of its Japanese tea bag collection.", region: "The tea is part of Japan’s sencha tradition, enjoyed for its balance of fresh aroma, umami and gentle astringency.", hot: ["Place one tea bag in a cup.","Add approximately 150ml of hot water.","Steep for around 1–2 minutes, adjusting to taste."], iced: ["Place one tea bag in a bottle with 300ml cold water.","Refrigerate for around 6 hours.","Remove the bag and serve over ice."]
  },
  "white-teapot": {
    subtitle: "A clean, functional teapot for everyday Japanese tea.", specifications: [["Capacity","260ml"],["Material","Ceramic"],["Use","Brewing loose-leaf tea"],["Care","Rinse and dry after use."]], flavour: [], description: "This white teapot pairs a simple silhouette with everyday functionality. Its 260ml capacity is suited to preparing a small pot of Japanese tea and sharing a carefully brewed infusion.", producer: "A tea utensil selected by HATOHA.", region: "Designed to complement a modern tea setting while supporting the daily ritual of brewing Japanese tea.", hot: ["Warm the teapot with hot water.","Add the recommended amount of tea leaves.","Pour in water at the temperature suited to the tea.","Steep and pour evenly into cups."], iced: ["Brew a concentrated infusion and pour over ice, or cold-brew in the refrigerator."]
  },
  "red-raku-matcha-bowl": {
    subtitle: "A traditional Kiyomizu ware red Raku bowl for preparing matcha.", specifications: [["Ware","Kiyomizu ware"],["Style","Red Raku"],["Use","Preparing and serving matcha"],["Care","Handle carefully; wash gently and dry fully."]], flavour: [], description: "A traditional red Raku matcha bowl with a warm, tactile appearance. Its shape is designed for whisking matcha and enjoying the tea ceremony experience at home.", producer: "Associated with the Kiyomizu ware tradition of Kyoto.", region: "Kiyomizu ware is a Kyoto ceramic tradition known for a broad range of forms and decorative approaches.", hot: ["Warm and dry the bowl.","Sift matcha into the bowl.","Add hot water and whisk until smooth."], iced: ["Prepare matcha in the bowl, then pour over ice or chilled milk."]
  },
  "fuji-tea-bag-set": {
    subtitle: "A three-piece Japanese tea bag assortment featuring Hokusai’s iconic artwork.", specifications: [["Set contents","3 tea bag selections"],["Theme","Thirty-Six Views of Mount Fuji"],["Use","Gifting and everyday tea"],["Storage","Keep cool and dry."]], flavour: [["Aroma",4],["Umami & sweetness",4],["Astringency & bitterness",3]], description: "This three-piece assortment brings together Japanese tea bag selections in packaging inspired by Hokusai’s Thirty-Six Views of Mount Fuji. It is convenient for discovering different teas or sharing Japanese tea with friends and family.", producer: "Curated by HATOHA.", region: "The set celebrates Japanese tea culture alongside one of Japan’s best-known ukiyo-e art themes.", hot: ["Choose a tea bag from the set.","Add hot water following the individual package directions.","Steep and enjoy."], iced: ["Use the cold-brew directions printed on the selected tea’s package."]
  },
  "organic-matcha": {
    subtitle: "JAS-certified organic matcha carefully grown in Kyoto.",
    specifications: [["Origin","Kyoto, Japan"],["Certification","JAS organic"],["Tea type","Matcha green tea powder"],["Use","Usucha, lattes, sweets and baking"],["Storage","Keep sealed in a cool, dark, dry place."]],
    flavour: [["Aroma",4],["Umami & sweetness",4],["Bitterness & astringency",3]],
    description: "This organic matcha is grown in Kyoto and finely milled into a vivid green powder. It can be prepared as traditional matcha or used in lattes, ice cream, cakes and other recipes. Sift before whisking for a smooth finish.",
    producer: "Selected from HATOHA’s Kyoto-grown organic tea range.",
    region: "Kyoto has a long history of tea cultivation and matcha production, with regional growing and processing traditions recognised throughout Japan.",
    hot: ["Sift 1.5–2g matcha into a bowl.","Add 60–70ml water at around 70–80°C.","Whisk briskly until smooth and lightly foamy."],
    iced: ["Sift matcha into a shaker with cool water.","Shake until fully blended.","Pour over ice and add milk or water as desired."]
  },
  "milk-caramel-sandwich": {
    subtitle: "A sweet snack to enjoy alongside Japanese tea.",
    specifications: [["Product type","Milk caramel confectionery"],["Pairing","Japanese green tea, hojicha and black tea"],["Availability","Currently sold out"]], flavour: [],
    description: "A milk caramel sandwich confectionery with a rich, mellow sweetness. Designed as a small treat alongside a cup of Japanese tea. This item is currently unavailable.", producer: "HATOHA sweets selection.", region: "A tea-time sweet selected to pair with Japanese tea.", hot: ["Serve at room temperature with freshly brewed tea."], iced: ["Enjoy chilled if preferred."]
  },
  "matcha-caramel-sandwich": {
    subtitle: "A matcha-flavoured caramel sweet for Japanese tea time.",
    specifications: [["Product type","Matcha caramel confectionery"],["Pairing","Sencha, matcha and roasted tea"],["Availability","Currently sold out"]], flavour: [],
    description: "A caramel sandwich sweet with the distinctive taste of Japanese matcha. Its tea-inspired flavour makes it a natural accompaniment to a relaxing tea break. This item is currently unavailable.", producer: "HATOHA sweets selection.", region: "Inspired by the pairing of Japanese confectionery and tea.", hot: ["Serve at room temperature with freshly brewed tea."], iced: ["Enjoy chilled if preferred."]
  },
  "japanese-tea-award-event": {
    subtitle: "A guided tasting of award-winning Japanese teas.",
    specifications: [["Event","Japanese Tea AWARD 2026 tasting"],["Date","23 January 2027"],["Time","13:30–16:30"],["Venue","Ito Ryokan, Nihonbashi Ningyocho, Tokyo"],["Admission","¥5,900 (tax included)"]], flavour: [],
    description: "A tasting event featuring 21 Platinum Award-winning teas selected from the Japanese Tea AWARD 2026. Guests can sample the teas brewed by a tea professional and enjoy a relaxed gathering with tea sweets.", producer: "Hosted by Nihon Chaya HATOHA.", region: "The event celebrates tea producers and award-winning Japanese teas from across Japan.", hot: ["Event tasting teas are brewed and served by the host."], iced: ["Please refer to the event information for serving details."]
  },
  "tea-nugui-set": {
    subtitle: "Six Japanese teas presented in reusable tenugui cloth wrapping.", specifications: [["Set contents","6 individually wrapped teas"],["Packaging","Tenugui cloth"],["Use","Gift giving and tea tasting"],["Storage","Keep tea sealed in a cool, dry place."]], flavour: [["Aroma",4],["Umami & sweetness",4],["Astringency & bitterness",3]], description: "The TEA-NUGUI set combines six Japanese teas with HATOHA’s distinctive tenugui cloth wrapping. The cloth can be reused after opening, making the set a thoughtful gift and a practical way to enjoy a selection of Japanese teas.", producer: "Prepared by HATOHA.", region: "Tenugui are traditional Japanese cotton cloths, valued for their versatility and everyday usefulness.", hot: ["Select one wrapped tea.","Follow the brewing directions supplied with that tea.","Enjoy the tea and reuse the cloth wrapping."], iced: ["Use the cold-brew directions supplied with the selected tea."]
  }

};

function ShareLinks() {
  const pageUrl =
    typeof window !== "undefined" ? window.location.href : "";

  const encodedUrl = encodeURIComponent(pageUrl);

  return (
    <div className="product-share">
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on Facebook"
      >
        <img
          src="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6/svgs/brands/facebook-f.svg"
          alt=""
        />
        <span>Share</span>
      </a>

      <a
        href={`https://twitter.com/intent/tweet?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Tweet on Twitter"
      >
        <img
          src="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6/svgs/brands/twitter.svg"
          alt=""
        />
        <span>Tweet</span>
      </a>
    </div>
  );
}
export default function ProductDetailClient({ product }) {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const availableImages = [...new Set([product.image, product.hoverImage].filter(Boolean))].slice(0, 2);
  if (availableImages.length === 0) availableImages.push("/images/product-lineup.jpg");
  const images = availableImages.length === 1 ? [availableImages[0], availableImages[0]] : availableImages;

  const details = teaDetails[product.id];

  const category = categories.find(
    (item) => item.slug === product.category
  );

  const relatedProducts = products.filter((item) => {
    if (item.id === product.id) return false;

    return item.category === product.category;
  });

  function changeQuantity(amount) {
    setQuantity((current) => Math.max(1, current + amount));
    setAdded(false);
  }

  function addToCart() {
    addItem(product, quantity);
    setAdded(true);
  }

  return (
    <main className="product-detail-page">

      {/* BREADCRUMB */}
      <nav className="product-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>›</span>
        <a href={`/collections/${product.category}`}>
          {category?.title || product.category}
        </a>
        <span>›</span>
        <span className="breadcrumb-current">{product.name}</span>
      </nav>

      <div className="product-detail-layout">

        {/* PRODUCT GALLERY */}
        <section className="product-detail-gallery">
          <div className="product-detail-main-image">
            {images.length > 0 ? (
              <img
                src={images[selectedImage]}
                alt={product.name}
              />
            ) : (
              <div className="product-image-placeholder">
                {product.name}
              </div>
            )}
            {images.length > 1 && <>
              <button type="button" className="product-gallery-arrow product-gallery-prev" onClick={() => setSelectedImage((selectedImage + images.length - 1) % images.length)} aria-label="Previous product image">‹</button>
              <button type="button" className="product-gallery-arrow product-gallery-next" onClick={() => setSelectedImage((selectedImage + 1) % images.length)} aria-label="Next product image">›</button>
            </>}
          </div>

          {images.length > 1 && (
            <div className="product-detail-thumbnails">
              {images.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  className={
                    selectedImage === index
                      ? "product-thumbnail active"
                      : "product-thumbnail"
                  }
                  onClick={() => setSelectedImage(index)}
                  aria-label={`View product image ${index + 1}`}
                >
                  <img src={image} alt="" />
                </button>
              ))}
            </div>
          )}
        </section>

        {/* PRODUCT SUMMARY */}
        <section className="product-detail-info">
          <p className="product-detail-category">
            {category?.title || product.category}
          </p>

          <h1>{product.name}</h1>

          {details?.subtitle && (
            <p className="product-detail-subtitle">
              {details.subtitle}
            </p>
          )}

          <p className="product-detail-price">
            {formatPrice(product.price)}
          </p>

          {product.originalPrice && (
            <p className="product-detail-original-price">
              {formatPrice(product.originalPrice)}
            </p>
          )}

          {product.badge && (
            <p className="product-detail-badge">
              {product.badge}
            </p>
          )}

          {product.soldOut ? (
            <p className="product-detail-soldout">Sold Out</p>
          ) : (
            <>
              <div className="product-quantity">
                <label>Quantity</label>

                <div className="quantity-control">
                  <button
                    type="button"
                    onClick={() => changeQuantity(-1)}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>

                  <span>{quantity}</span>

                  <button
                    type="button"
                    onClick={() => changeQuantity(1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                type="button"
                className="product-add-button"
                onClick={addToCart}
              >
                {added
                  ? `ADDED · ${formatPrice(product.price * quantity)} (${quantity})`
                  : `ADD TO CART · ${formatPrice(product.price * quantity)} (${quantity})`}
              </button>

              {added && (
                <p className="product-added-message">
                  {quantity} × {product.name} added to your demo cart.
                </p>
              )}
            </>
          )}

          <p className="product-detail-description">
            {product.description}
          </p>
          {/* DETAILED PRODUCT INFORMATION */}
          {details && (
            <div className="product-extra-information">
          
              <section className="product-detail-section">
                <h2>Product Information</h2>
                <div className="product-specifications">
                  {details.specifications.map(([label, value]) => (
                    <div key={label} className="product-spec-row">
                      <strong>{label}</strong>
                      <span>{value}</span>
                    </div>
                  ))}
                </div>
              </section>
          
              {product.id === "premium-uji-matcha-1kg" && <>
                <section className="product-detail-section">
                  <h2>Recommended Uses</h2>
                  <ul><li>Usucha (thin tea) for Japanese tea ceremony</li><li>Matcha lattes and other beverages</li><li>Matcha ice cream and desserts</li><li>Matcha cakes and baked goods</li></ul>
                </section>
                <section className="product-detail-section">
                  <h2>Storage Instructions</h2>
                  <p>Tea is sensitive to light, heat, oxygen and moisture. After opening, reseal the package tightly and use as soon as possible. Check the product label for the exact best-before date.</p>
                </section>
                <section className="product-detail-section">
                  <h2>Wholesale Volume Discounts</h2>
                  <p>Use one of the following codes at checkout when your qualifying quantity is in the cart:</p>
                  <ul><li><strong>WHOLESALE10</strong> — 10% off orders of 10kg.</li><li><strong>WHOLESALE5</strong> — 5% off orders of 5kg or more.</li><li><strong>WHOLESALE3</strong> — 3% off orders of 3kg or more.</li></ul>
                  <p>Each coupon may be used repeatedly. Orders are limited to 10kg per transaction. For larger orders, contact HATOHA for a custom quotation.</p>
                </section>
                <section className="product-detail-section">
                  <h2>Shipping from Japan</h2>
                  <ul><li>Shipping cost is calculated at checkout based on destination.</li><li>Orders are shipped from Japan via Japan Post EMS where available.</li><li>Tracking details are provided when available.</li><li>Delivery times depend on destination and customs clearance.</li><li>Applicable import duties, taxes and customs fees are the customer’s responsibility unless checkout states otherwise.</li><li>Please check local import requirements before ordering.</li></ul>
                </section>
              </>}
              <section className="product-detail-section">
                <h2>Flavour Profile</h2>
                {details.flavour.map(([label, score]) => (
                  <div className="flavour-row" key={label}>
                    <span>{label}</span>
                    <div className="flavour-bars">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <span
                          key={index}
                          className={
                            index < score ? "flavour-bar filled" : "flavour-bar"
                          }
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </section>

              <section className="product-detail-section">
                <h2>About This Tea</h2>
                <p>{details.description}</p>
              </section>
          
              <section className="product-detail-section">
                <h2>About the Producer</h2>
                <p>{details.producer}</p>
              </section>
          
              <section className="product-detail-section">
                <h2>About the Makinohara Plateau in Shizuoka Prefecture</h2>
                <p>{details.region}</p>
              </section>
          
              <section className="product-detail-section brewing-section">
                <h2>How to Brew Delicious Tea</h2>
          
                <div className="brewing-grid">
                  <div className="brewing-method">
                    <h3>Hot Tea</h3>
                    <ol>
                      {details.hot.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </div>
          
                  <div className="brewing-method">
                    <h3>Iced Tea</h3>
                    <ol>
                      {details.iced.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </div>
                </div>
              </section>
          
            </div>
          )}
          {!details && (
            <div className="product-extra-information product-basic-information">
              <section className="product-detail-section">
                <h2>Product Information</h2>
                <p>{product.searchDescription || product.description}</p>
                <div className="product-specifications">
                  <div className="product-spec-row"><strong>Product</strong><span>{product.name}</span></div>
                  <div className="product-spec-row"><strong>Category</strong><span>{category?.title || product.category}</span></div>
                  {product.originalPrice && <div className="product-spec-row"><strong>Offer</strong><span>Special offer price</span></div>}
                  {product.category === "teabag" && <div className="product-spec-row"><strong>Brewing</strong><span>Follow the brewing instructions printed on the package.</span></div>}
                </div>
              </section>
            </div>
          )}
        </section>
      </div>

      {/* SOCIAL SHARING */}
      <ShareLinks product={product} />

      {/* RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <section className="related-products">
          <h2>Related Products</h2>

          <div className="related-products-grid">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      <nav className="product-category-navigation" aria-label="Browse products in this category">
        {(() => {
          const categoryItems = products.filter((item) => item.category === product.category && !item.soldOut);
          const index = categoryItems.findIndex((item) => item.id === product.id);
          if (categoryItems.length < 2 || index < 0) return null;
          const previous = categoryItems[(index - 1 + categoryItems.length) % categoryItems.length];
          const next = categoryItems[(index + 1) % categoryItems.length];
          return <><Link href={`/products/${previous.id}`}>← {previous.name}</Link><Link href={`/products/${next.id}`}>{next.name} →</Link></>;
        })()}
      </nav>

      <div className="product-back-link">
        <Link href="/collections/all" className="back-to-products">
          BACK TO PRODUCTS
        </Link>
      </div>
    </main>
  );
}
