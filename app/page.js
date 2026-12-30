
"use client";

import { useState } from "react";


const slides = [
  {
    title: "Product Lineup",
    description:
      "A curated selection of fine teas, sweets, and tea utensils.",
    button: "PRODUCT LIST",
    link: "/collections/all",
    image: "/images/product-lineup.jpg",
  },
  {
    title: "Creative Tea",
    description:
      "Creating a rich, relaxing time with tea.",
    button: "CONCEPT",
    link: "/pages/concept",
    image: "/images/creative-tea.jpg",
  },
  {
    title: "Japanese Tea Experiences & Workshops",
    description:
      "Now accepting reservation for brewing lessons paired with flavours of Nihonbashi",
    button: "EXPERIENCE",
    link: "/pages/experience",
    image: "/images/japanese-tea-experiences.jpg",
  },

];


export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedInstagramPost, setSelectedInstagramPost] = useState(null);
  const slide = slides[currentSlide];
  const instagramCaptions = [
  `[Event] 01/23/2027 (Sat) Japanese Tea AWARD 2026 Platinum Award total 21 points tasting event will be held (with tea sweets)

Japan's largest Japanese tea contest, "Japanese Tea AWARD", where consumers choose based only on "deliciousness". This year, the "Katsumada Kaichi Tea Agricultural Cooperative Association" was crowned the highest prize of the Japanese Tea Award, the first in Shizuoka Prefecture.
Nihon Chaya Hatoha held a tasting event where all of the top 21 Platinum Award winning teas including the Japan Tea Award out of 442 items entered in the Nihon Tea AWARD 2026, can be tasted at once. The owner of Hatoha, a Japanese tea house who has previously won the Japanese Tea AWARD himself, carefully brews one cup of the year's finest tea.
The venue is located in Nihonbashi Ningyo-cho, a long-established 'Ito Ryokan' that We hope to have a meeting where you can relax and enjoy tea sweets and chat in a peaceful atmosphere different from the review meeting.
It's not often you get a chance to enjoy the Platinum Award of Japanese Tea AWARD brewed by a professional expert. Please come along for a summary of the Japanese tea scene in 2026.
To apply for participation, please visit the Nihon Chaya Hatoha Online Store.

■ Date & Time: Saturday, January 23, 2027 13:30-16:30
■ Venue: Ito Ryokan
2-31-3 Nihonbashi Ningyo-cho, Chuo-ku, Tokyo
■ Membership fee: 5,900 yen (including tax)
■Capacity: First 5
■Participating in the お:
Japanese Tea House Hatoha Online Store
https://tea-hatoha.com/collections/recommendation/products/eve20270123

Japanese Tea House Hatoha Online
tea-hatoha.com
※Free shipping for purchase of ¥10,000 or more.

#日本茶屋ハトハ #ハトハ #hatoha #日本茶AWARD #伊東旅館`,
  `【Event】2027/01/15 (Fri) to 17 (Sun) Lalaport Bamboo Leaf "Tea Festival Bamboo Leaves"

Thank you very much for always choosing Nihon Chaya Hatoha.
Japanese Tea House Hatoha will have a booth at the "Tea Fest Kanoha" held at Ralaporto Kushinoha for three days from 15 (Fri) to 17 (Sun) January 2027. In addition to selling tea leaves, he is also in charge of workshops.
This is the third time we are kicking off this tea extravaganza.
【Event Website】 https://teafes-k.com/

The following is the official information.
——————————
Tea Festival Bamboo Leaf, with the theme of "Travel the World with Tea", it is a festival where various and attractive brands such as Japanese tea, black tea, Chinese tea, herbal tea, flower tea, medicinal tea, etc. are gathered together.
I want to send a rich time of "enjoying tea" to many people. This event will make you a tea lover through various experiences. At the venue, you can have tea tastings and tea talks with producers and specialty shops who love tea. Discover your favorite tea while enjoying teas from around the world. We are also preparing participation plans, including a variety of seminars and workshops from vendors.
We are looking forward to seeing you all.

<Open period > January 15th (Fri) ~17th (Sun) 2027 10:00 ~18:00 ※15th (Fri) start at 11:00

<Venue> Crystal Court, 2nd Floor, La Laporto Bunoha Main Building https://maps.app.goo.gl/tMDtSgbENqLFeUFK7

<Admission> Free

<Special Project> ●Special Seminar (Details and Tickets)
3 Japanese Tea Seminar Special Lesson to Learn Japanese Tea Iroha Instructor: Nihon Tea House Hatoha Representative Shuhachi Mizumasa

●Tasting Rally Special Benefits ♪ Advance Reservation (Ticket) 30 Deadline for Tasting Rally Reception 17:30

<Brands>
●West Lake Tea Room (Chinese Tea/Black Tea)
● Rain Blunt Tea (black tea) specialty in Japanese black tea
●Pure Tips(Black tea, white tea, green tea)
●AZ Tea, Serendiva(black tea・Japanese tea)
● Patta Tea (Indian Tea)
● Wind Farm (Black Tea / Herbal Tea)
● Hanks Cascara Tea (Fruit Tea)
● SUNCHAI
● Ohara Shunka Garden (black tea, Japanese tea, Chinese tea)
●IKOI JAPANESE TEA（日本茶）
● Daigao Courage Tea @ Shanghai, Guangzhou, Suzhou, China (Chinese tea)
● Chawan wing (Chinese tea)
● Organic Pouer (Chinese Tea)
●Mine Tea Shop (Hakka Tea)
● Flower blossom chrysanthemum (Taiwanese tea)
●Lucky tea (Chinese tea ・Taiwan tea)
●It Beauté TEA (Fruit, Herbal Tea, Japanese Tea)
●日本茶屋ハトハ（日本茶）
● Ronnefeld Tokyo / Tea Sweets Lab / Container (Tea)
●TEAISM(Tea)
●Koren tea Umurukaru (medical tea)
●fuacha~Flower tea and fruit tea shop~(Flower tea・Chinese tea)

<Tea Festival Bamboo Leaves 2026 Event Report> https://youtu.be/OLN0M9_ChZk?si=zc1j-0Fo6Qbk-Sb_
——————————
Japanese Tea House Hatoha Online
tea-hatoha.com
※Free shipping for purchase of ¥10,000 or more.

#日本茶屋ハトハ #ハトハ #hatoha #ティーフェス柏の葉 #ららぽーと柏の葉`,
  `<12/18(Fri) Matcha BAR@Chazakagashi>
A collaboration event with "Chazakagashi", a tea, miscellaneous goods, and sweets shop, featuring tea and Japanese tea. This time, it's "Matcha BAR" where you can enjoy matcha cocktails made with matcha mini shaker.
As a special menu for this event, "Matcha Noel" and "Matcha Sparkling" are available, perfect for Christmas.
All-you-can-drink and non-alcoholic menu are also available. Please feel free to drop by, whether you're alone or just stopping by for a drink.

<Event Details>
■Date: December 18, 2026 (Fri) 18:00-22:00 (LO 21:30)
■Venue: Chazakagashi Togoshi Ginza Store
https://www.chazakka.net
■Address: 1-19-17 Togoshi, Shinagawa-ku, Tokyo
https://maps.app.goo.gl/ZSZw5UeLxWgEqMaJA

<Menu>
Matcha Noel, Matcha Sparkling, Matcha Beer, Matcha Gin & Tonic, Matcha Lemon Sour, Matcha Shochu & Gin, Chazakagashi's whimsical snacks, and more.
#ハトハ #hatoha #株式会社吉村 #茶雑菓 #抹茶bar`,
  `【Urgent notice: Daijianai staff exhibition 2026 out of store 】

This is a last-minute announcement, drinks will be available at the "Oedo Sumida Artisan Exhibition 2026" held at Sumida Hokusai Art Museum MARUGEN100 / Midoricho Park for two days on December 5th (Sat) and 6th (Sun).
Oedo Sumida Craftsmen Exhibition is an exhibition of traditional craftsmanship in Sumida Ward. You can also enjoy demonstrations and experiences of craftsmanship. Of course, you can also appreciate Katsushika Hokusai's works at the museum.
At Hatoha, we provide winter drinks such as sencha with the fragrance of eggplant and aozan pepper, hojicha chai with the fragrant of seven kinds of spices, matcha latte, and matcha beer.
Stop by for this weekend getaway.

Event information below.
—————————
【Oedo Sumida Artisan Exhibition 2026】
Talk, watch, make, buy with craftsmen. Eight days full of traditional craftsmanship. An experiential exhibition you'll want to visit over and over again.

<List of December 5th (Sat) and 6th (Sun)>
● 政Fittings・Masako Shioga
Making roots with initials
Suzu bean dish making

● Yuzen / Katou
Friendship experience with handkerchiefs

● ◇ Kanzashi・Sanmasa
Butterfly kanzashi / rooting making

● Leather Product Manufacture · Mayumi Waku
Original key holder
Hokusai manga sumo leather accessory bag

<TRIAL HOURS AVAILABLE>
10：00～/11：00～/14：00～/15：00～

<Details>
●Duration: November 28th, 2026 ~December 06th, 2026
● Venue: Sumida Hokusai Art Museum MARUGEN100 / Midoromachi Park
●Address: 2-7-2 Kamezawa, Sumida-ku, Tokyo
●Time:10:00 ~16:30
● Admission: Free

https://visit-sumida.jp/event/sumida_hikarinonightgarden2026/

---------------------------
Japanese Tea House Hatoha Online
tea-hatoha.com
※Free shipping for purchase of ¥10,000 or more.

#日本茶屋ハトハ #ハトハ #すみだ北斎美術館 #墨田区 #大江戸すみだ職人展`,
  `Nihon Teahouse Hatoha and Otonami present "Course pairing that enjoys seasonal famous tea and Nihonbashi's masterpieces." You can enjoy 4 types of tea and 3 types of food that we select for each season. November and December theme is "Tea to Warm Winter".

■ Opening tea
Presented Kaga Bocha/Maruhachi Seichaba (Kaga City, Ishikawa Prefecture)
■先付
Large Kakimochi/Osaido Main Store (Asakusa, Tokyo)
■ Main tea
Oshinashi Kabuse/Marusige Shimizu Seicha (Mie Prefecture)
■ Snack
Oden/Kammochi (Nihonbashi, Tokyo)
■ Dessert Tea
Matured red hojicha/Ikenoyaen (Saitama Prefecture)
■茶菓子
Dorayaki/Usagiya (Nihonbashi, Tokyo)
■ Closing tea
Kamairicha/Ushino Nanbu Kamairi Tea Industry Association (Ushino City, Saga Prefecture

You can enjoy the marriage of Nihonbashi's taste buds and Japanese tea, such as Kabuse tea that matches the flavor of Shinshou Oden's soup soup, and aged beni hojicha that matches the elegant sweetness of NihonBashi's famous confection Rabbit and Nodorayaki.
It will also be held twice each day in December on Friday 11th and Saturday 26th. Enjoy a Japanese tea experience only here that will fill your stomach after winter.
*Tea and food may change depending on availability.

For reservations ↓
https://otonami.jp/experiences/encounter-hatoha-2pairing/?utm_medium=referral&utm_campaign=referral_encounter-hatoha-2pairing

Japanese Tea House Hatoha Online
tea-hatoha.com
※Free shipping for purchase of ¥10,000 or more.

#日本茶屋ハトハ #ハトハ #hatoha #Otonami #日本橋`,
  `<11/27 (Fri) Burari Tea BAR held @ tea confections>
A collaboration event on the theme of tea and alcohol with tea, goods and confectionery shop "Chazatsukashi" and Japanese tea house Hatoha.
The owner of Hatoha suggests a hot cocktail made with "burari tea" in a leaf tea cup. For this special menu, "Citrus Green Tea Gin" and "Cacao Hojicha Whiskey" are available.
All you can drink & non-alcoholic menu also available. Feel free to drop in, whether you're here for yourself or a drink.

<Event Summary>
■ Date & Time: Friday, November 27th, 2026 18:00-22:00 (Last order 21:30)
■ Venue: Tea confections Togoshi Ginza
https://www.chazakka.net
■Address: 1-19-17 Togoshi, Shinagawa-ku,
https://maps.app.goo.gl/ZSZw5UeLxWgEqMaJA

<LINEUP>
Whimsical snacks of citrus sencha gin, cacao hojicha whiskey, shochu hojicha, shochuchu tea, plum wine, cassis sencha, tea confections, etc.

#ハトハ #hatoha #株式会社吉村 #茶雑菓 #ぶらり茶bar`,
  `<Thirty-six views of Hatoha is on sale at the "Moving Ukiyoe Exhibition GIFU">
"Ukiyo-e in Motion" is an immersive sensory digital art museum where you can immerse yourself in the world of ukiyo-oe in a three-dimensional visual space with various concepts based on over 300 works by world-class ukiyoe artists such as Hokusai Katsushika, Kuniyoshi Utagawa, Hiroshige Utagawa Utagawa and Utagawa artists, using cutting-edge 3DCG animation and projection mapping to create new sensory digital artworks that can be enjoyed across generations and languages.
Take a break with Japanese tea while you soak in the afterglow of your viewing.

<Moving Ukiyoe Exhibition GIFU>
https://www.ukiyoeimmersiveart.com/gifu

◾day time
November 6th, 2026 (Fri) to January 11th, 2027 (Monday, Holiday) 9:00-17:00
※Last entry 16:30
※Closed days: 毎n 月n 月n 23n 23n 23n 11n 11n 11n 11n 11n 11n 11n 11n 11n 24n 24n 24n 24n 24n 24n 24n )n )n )n )n )n
◾️Venue
Gifu City Museum of History, 1st Floor Special Exhibition Room
(18-1, Omiya-cho, Gifu City, Gifu Prefecture (in Gifu Park)

Japanese Tea House Hatoha Online
tea-hatoha.com
※Free shipping for purchase of ¥10,000 or more.

#日本茶屋ハトハ #ハトハ #hatoha #動き出す浮世絵展 #ukiyoeimmersiveart`,
  `At the "Daitokuji Exhibition" at the Tokyo National Museum, where Hatoha is collaborating.
This is probably because the opening day is longer than usual, so the crowd is slow. I was able to carefully appreciate the 'Kannon Monkey Zu' and 'Yohen Tenmoku', which are national treasures, which are the eyes of the early period. Personally, I'm moved by the magnificent scale but delicate depiction of 'Buddha'. The special shop also sells Hatoja tea.
After the Daitokuji exhibition, we're going to the simultaneous sound art night event "ZEN NIGHT TOKYO".
Spend a calm moment with neuromusic surrounded by a spectacularly lit garden. My body was a bit tired from viewing the Daitoku-ji Temple exhibition, and I felt warm amazake.
On set viewing, highly recommended.

<Event Summary> ■Exhibition Name: Special Exhibition "Daitokuji Honcho Musoushou" (700th Anniversary of the Founding) ■Location: Tokyo National Museum Heiseikan ■Date: October 14th (Wed) ~ December 6th (Sun), 2026. ■Opening Hours: 9:30am-5:00pm 開催Every Friday and Saturday, November 1st, 2nd, and 22nd until 8:00pm <Admission 30 minutes before closing
Official Page https://daitokuji2026.exhn.jp

<Tokyo National Museum Daitokuji Exhibition x Nihon Tea House Hatoha Original Collaboration Tea>
■Set of three small tea cans (teabags) ・Sencha: National Treasure "Daitokuji Karamon"/Azuchi-Momoyama period ・Japanese Black Tea: Important Cultural Property "Kashio Nagatori"/Needle Inscription "Zhang Seizo", China, Yuan period, 14th century/Kyoto, possessed by Korin-in Temple ・Hojicha: "The Dragon Zu"/Painted by Tohaku Hase

■Sencha (leaf), National Treasure, 'Kannon Monkeye-zu' (partial)/Painted by Mokkei, China, Southern Song period, 13th century, poss
■Hojicha (leaf), National Treasure, 'Kannon Monkey-zu' (part)/Painted by Mokkei, China, Southern Song period, 13th century, in possession of
■Japanese black tea (leaf) Important Cultural Property 'Hyakki Yagyo Emaki' (partial) / Attributed to Mitsunobu TOSA, Muromachi period, 15th century; Shinju Kanzo, Kyoto.

■Tea can (can only) 'Saruka-zu' (out of 'Kannon Monkey-zu', a national treasure) (partial) / by Mokkei, China, Southern Song period, 13th century,

Japanese Tea House Hatoha Online
tea-hatoha.com
※Free shipping for purchase of ¥10,000 or more.

#日本茶屋ハトハ #ハトハ #hatoha #大徳寺展 #東京国立博物館`,
  `【Tokyo National Museum Daitokuji Exhibition x Nihon Tea House Hatoha Original Collaboration Tea for Sale】

Nihon Tea House Hatoha is selling an original collaboration tea with the "700th Anniversary of Founding Special Exhibition "Daitokuji Honcho Musou no Zenenen" held at the Tokyo National Museum Heiseikan.

Daitoku-ji Temple, which spreads across Murasakino, Kyoto, is the largest temple in Rakuhoku, conveying the fierce folding screen of the founding priest Shuho Myocho (Dait Since the temple was founded in 1326, famous monks representing each era have emerged, and the temple has developed while gathering the faith of the emperor, warlords in the Sengoku period, SEN no Rikyu, and Among them, Emperor Godaigo praised Daitoku-ji Temple as 'Honcho Muslim Bodhisattva', and it shines its light as one of the two Bodhis 2026 marks the 700th milestone year of the establishment of Daitoku-ji Temple. Meet the temple treasures of the Daitokuji mountain, including the sub-temple and the Daitoku-ji school temple, to introduce their history and culture.
Nihon Tea House Hatoha sells Japanese tea products designed in packages including National Treasures "Kannon Monkey Zu" and Important Cultural Property "Kanoo Nagatori-zu" at the special shop at the Tokyo National Museum Heiseikan. Indulge in pure bliss while basking in the afterglow of our finest treasures.

<Event Summary> ■Exhibition Name: Special Exhibition "Daitokuji Honcho Musoushou" (700th Anniversary of the Founding) ■Location: Tokyo National Museum Heiseikan ■Date: October 14th (Wed) ~ December 6th (Sun), 2026. ■Opening Hours: 9:30am-5:00pm 開催Every Friday and Saturday, November 1st, 2nd, and 22nd until 8:00pm <Admission 30 minutes before closing
Official Page https://daitokuji2026.exhn.jp

<Original collaboration tea>
■Set of three small tea cans (teabags) ・Sencha: National Treasure "Daitokuji Karamon"/Azuchi-Momoyama period ・Japanese Black Tea: Important Cultural Property "Kashio Nagatori"/Needle Inscription "Zhang Seizo", China, Yuan period, 14th century/Kyoto, possessed by Korin-in Temple ・Hojicha: "The Dragon Zu"/Painted by Tohaku Hase

■Sencha (leaf), National Treasure, 'Kannon Monkeye-zu' (partial)/Painted by Mokkei, China, Southern Song period, 13th century, poss
■Hojicha (leaf), National Treasure, 'Kannon Monkey-zu' (part)/Painted by Mokkei, China, Southern Song period, 13th century, in possession of
■Japanese black tea (leaf) Important Cultural Property 'Hyakki Yagyo Emaki' (partial) / Attributed to Mitsunobu TOSA, Muromachi period, 15th century; Shinju Kanzo, Kyoto.

■Tea can (can only) 'Saruka-zu' (out of 'Kannon Monkey-zu', a national treasure) (partial) / by Mokkei, China, Southern Song period, 13th century,

Japanese Tea House Hatoha Online
tea-hatoha.com
※Free shipping for purchase of ¥10,000 or more.

#日本茶屋ハトハ #ハトハ #hatoha #大徳寺展 #東京国立博物館`
];
  return (
    <main className="hatoha-home">

      {/* Main carousel */}
      <section className="hero-carousel">
        <div
          className="hero-track"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((item) => (
            <div className="hero-slide" key={item.image}>
              <img src={item.image} alt={item.title} />
      
              <div className="hero-content">
                <h1>{item.title}</h1>
                <p>{item.description}</p>
                <a href={item.link} className="cta-button">
                  {item.button}
                </a>
              </div>
            </div>
          ))}
        </div>
      
        <button
          className="carousel-arrow prev"
          onClick={() =>
            setCurrentSlide((currentSlide - 1 + slides.length) % slides.length)
          }
        >
          &#10094;
        </button>
      
        <button
          className="carousel-arrow next"
          onClick={() =>
            setCurrentSlide((currentSlide + 1) % slides.length)
          }
        >
          &#10095;
        </button>
      </section>

      
      {/* Premium Matcha & Hojicha for Professionals */}
      <section className="wholesale-banner">

        <div className="wholesale-overlay">

          <h2>
            Premium Matcha & Hojicha for Professionals
          </h2>

          <p>
            Carefully selected matcha and hojicha powders for cafés,
            restaurants, and tea businesses worldwide.
          </p>

          <a href="/collections/wholesale" className="cta-button" >
            WHOLESALE
          </a>

        </div>

      </section>
      
      {/* TEA-NUGUI section */}
      <section className="tea-nugui-banner">

        <div className="tea-nugui-overlay">

          <h2>
            TEA-NUGUI – Japanese Tea Wrapped in Traditional Tenugui
          </h2>

          <p>
            A diverse lineup. Unique tenugui packaging by HATOHA
            (Utility Model registered).
          </p>

          <a href="/collections/teabag" className="cta-button">
            TEA-NUGUI
          </a>

        </div>

      </section>
      
      {/* Shipping Information */}
      <section className="shipping-info">
        <p>□ Shipping is free for purchases of ¥10,000 or more.</p>
        <p>□ All prices include consumption tax.</p>
        <p>
          □ For purchases of up to 3 bagged tea products,
          a flat shipping fee of ¥360 applies nationwide.
        </p>
        <p>□ Orders from overseas start at $100 or more.</p>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <h2>Featured Products</h2>

        <div className="product-grid">
          <a href="/products/tea-nugui-set" className="product-card">
            
            <div className="product-image-container">
              <img
                className="main-product-image"
                src="/images/tea-nugui-set.jpg"
                alt="TEA-NUGUI Set of 6"
              />
              <img
                className="hover-product-image"
                src="/images/tea-nugui-set-hover.jpg"
                alt="TEA-NUGUI Set of 6 alternate view"
              />
            </div>

            <span className="sale-label">Sale</span>
            <h3>〖10% OFF〗＜Tea Wrapped in a Tenugui＞ TEA-NUGUI Set of 6</h3>
            <p className="price">
              ¥7,873 <del>¥8,748</del>
            </p>
          </a>

          <a href="/products/fuji-tea-bag-set" className="product-card">

            <div className="product-image-container">
              <img
                className="main-product-image"
                src="/images/fuji-tea-bag-set.jpg"
                alt="Fuji 36 Views Tea Bag Set"
              />
              <img
                className="hover-product-image"
                src="/images/fuji-tea-bag-set-hover.jpg"
                alt="Fuji 36 Views Tea Bag Set alternate view"
              />
            </div>

            <span className="sale-label">Sale</span>
            <h3>〖10% OFF〗3-Piece Fuji 36 Views Tea Bag Set</h3>
            <p className="price">
              ¥2,479 <del>¥2,700</del>
            </p>
          </a>

          <a href="/products/white-teapot" className="product-card">

            <div className="product-image-container">
              <img
                className="main-product-image"
                src="/images/white-teapot.jpg"
                alt="White Teapot 260ml"
              />
              <img
                className="hover-product-image"
                src="/images/white-teapot-hover.jpg"
                alt="White Teapot 260ml"
              />
            </div>

            <h3>White Teapot 260ml</h3>
            <p className="price">¥5,940</p>
          </a>
        </div>
      </section>
      
      {/* Collection Section */}
      <section className="collections-section">
        <h2>Collection</h2>

        <div className="collections-grid">

          <a href="/collections/wholesale" className="collection-card">
            <img src="/images/collection-wholesale.jpg" alt="Wholesale" />
            <div className="collection-overlay">
              <h3>Premium Matcha & Hojicha for Professionals</h3>
                <span className="cta-button">
                    WHOLESALE
                  </span>
              </div>
          </a>

          <a href="/collections/teabag" className="collection-card">
            <img src="/images/collection-tea-bags.jpg" alt="Tea Bags" />
            <div className="collection-overlay">
              <h3>Enjoy Tea with Ease</h3>
                <a href="/collections/teabag" className="cta-button">
                  TEA BAGS
                </a>
            </div>
          </a>
      
          <a href="/collections/leaf" className="collection-card">
            <img src="/images/collection-loose-leaf.jpg" alt="Loose Leaf Tea" />
            <div className="collection-overlay">
              <h3>Discover Authentic Japanese Tea</h3>
                <a href="/collections/leaf" className="cta-button">
                  LOOSE-LEAF TEA
                </a>
            </div>
          </a>
      
          <a href="/collections/sweets" className="collection-card">
            <img src="/images/collection-sweets.jpg" alt="Sweets" />
            <div className="collection-overlay">
              <h3>Enjoy Sweets with Your Tea</h3>
                <a href="/collections/sweets" className="cta-button">
                  Sweets
                </a>
            </div>
          </a>
      
          <a href="/collections/set" className="collection-card">
            <img src="/images/collection-sets.jpg" alt="Sets" />
            <div className="collection-overlay">
              <h3>Give the Gift of Tea</h3>
                <a href="/collections/set" className="cta-button">
                  SETS
                </a>
            </div>
          </a>
      
          <a href="/collections/teaware" className="collection-card">
            <img src="/images/collection-teaware.jpg" alt="Teaware" />
            <div className="collection-overlay">
              <h3>Discover Japanese Tea Ware</h3>
                <a href="/collections/teaware" className="cta-button">
                  Teaware
                </a>
            </div>
          </a>
      
        </div>
      </section>
      
      {/* News Section */}
      <section className="news-section">
        <h2>News</h2>

        <div className="news-grid">

          <a href="/blogs/news/daitokuji-collaboration" className="news-card">
            <img src="/images/news-collaboration.jpg" alt="Daitoku-ji collaboration" />
            <div className="news-card-overlay">
              <h3>[Collaboration] Daitoku-ji 700th Anniversary Special Exhibition × Nihon Chaya Hato-ha Original Collaboration Merchandise Now on Sale</h3>
            </div>
          </a>

          <a href="/blogs/news/okuyutaka-fresh-shincha" className="news-card">
            <img src="/images/news-shincha.jpg" alt="Okuyutaka Fresh Shincha" />
            <div className="news-card-overlay">
            <h3>[Product] Seasonal Limited “Okuyutaka Fresh Shincha” Now on Sale</h3>
            </div>
          </a>

          <a href="/blogs/news/online-store-notice" className="news-card">
            <img src="/images/news-store-notice.jpg" alt="Online store notice" />
            <div className="news-card-overlay">
            <h3>[Online Store] Notice of Temporary Suspension</h3>
            </div>
          </a>
        </div>

        <div className="news-more">
          <a href="/blogs/news" className="cta-button">VIEW ALL</a>
        </div>
      </section>

      {/* Tea Tips Section */}
      <section className="tea-tips-section">
        <h2>Tea Tips</h2>
      
        <div className="tea-tips-grid">
          <a href="/blogs/tips/recipe009-matcha-beer" className="tea-tip-card">
            <img src="/images/tea-tip-matcha-beer.jpg" alt="Matcha Beer" />
            <div className="tea-tip-card-overlay">
              <h3>HATOHA'S RECIPE 009 Matcha Beer</h3>
            </div>
          </a>
          
          <a href="/blogs/tips/recipe008-matcha-tonic" className="tea-tip-card">
            <img src="/images/tea-tip-matcha-tonic.jpg" alt="Matcha Tonic" />
            <div className="tea-tip-card-overlay">
              <h3>HATOHA'S RECIPE 008 Matcha Tonic</h3>
            </div>
          </a>
      
          <a href="/blogs/tips/recipe007-cold-brew-sencha" className="tea-tip-card">
            <img src="/images/tea-tip-cold-brew-sencha.jpg" alt="Cold Brew Sencha" />
            <div className="tea-tip-card-overlay">
              <h3>HATOHA'S RECIPE 007 Cold Brew Sencha</h3>
            </div>
          </a>
        </div>
      
        <div className="tea-tips-more">
          <a href="/blogs/tips" className="cta-button">
            VIEW ALL TEA TIPS
          </a>
        </div>
      </section>

      <section className="past-tea-tips-link">
        <a href="/blogs/hint">Click here for past &quot;Tea Tips,&quot; including &quot;Delicious Tea Recipes.&quot;</a>
      </section>

      <section className="media-coverage">
        <h2>Media Coverage</h2>

        <div className="media-coverage-grid">
          <img src="/images/media-1.jpg" alt="Media coverage" />
          <img src="/images/media-2.jpg" alt="Media coverage" />
          <img src="/images/media-3.jpg" alt="Media coverage" />
          <img src="/images/media-4.jpg" alt="Media coverage" />
          <img src="/images/media-5.jpg" alt="Media coverage" />
          <img src="/images/media-6.jpg" alt="Media coverage" />
        </div>
      </section>

      <section className="instagram-section">
  <h2>Instagram</h2>

  <div className="instagram-grid">
    {Array.from({ length: 9 }, (_, index) => (
      <div
        className="instagram-post"
        key={index}
        onClick={() => setSelectedInstagramPost(index)}
      >
        <img
          src={`/images/instagram-${index + 1}.jpg`}
          alt={`HATOHA Instagram post ${index + 1}`}
        />

        <div className="instagram-overlay">
          <svg
  xmlns="http://www.w3.org/2000/svg"
  width="42"
  height="42"
  viewBox="0 0 24 24"
  fill="none"
  stroke="white"
  strokeWidth="1.8"
  strokeLinecap="round"
  strokeLinejoin="round"
>
  <rect x="3" y="3" width="18" height="18" rx="5" />
  <circle cx="12" cy="12" r="4" />
  <circle cx="17.5" cy="6.5" r="0.8" fill="white" stroke="none" />
</svg>
        </div>
      </div>
    ))}
  </div>
</section>
      {selectedInstagramPost !== null && (
        <div
          className="instagram-modal"
          onClick={() => setSelectedInstagramPost(null)}
        >
          <div
            className="instagram-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="instagram-close"
              onClick={() => setSelectedInstagramPost(null)}
            >
              ×
            </button>
      
            <button
              className="instagram-arrow instagram-prev"
              onClick={() =>
                setSelectedInstagramPost(
                  (selectedInstagramPost + 8) % 9
                )
              }
            >
              ‹
            </button>
      
            <div className="instagram-modal-image">
              <img
                src={`/images/instagram-${selectedInstagramPost + 1}.jpg`}
                alt={`HATOHA Instagram post ${selectedInstagramPost + 1}`}
              />
            </div>
      
            <div className="instagram-modal-info">
              <div className="instagram-modal-header">
                <img
                  src="/images/hatoha-logo.png"
                  alt="HATOHA logo"
                />
                <a
                  href="https://www.instagram.com/tea.hatoha/"
                  target="_blank"
                  rel="noreferrer"
                >
                  tea.hatoha
                </a>
              </div>
      
              <div className="instagram-modal-caption">
                <p>{instagramCaptions[selectedInstagramPost]}</p>
              </div>
            </div>
      
            <button
              className="instagram-arrow instagram-next"
              onClick={() =>
                setSelectedInstagramPost(
                  (selectedInstagramPost + 1) % 9
                )
              }
            >
              ›
            </button>
          </div>
        </div>
      )}

      
      
    </main>
  );
}
