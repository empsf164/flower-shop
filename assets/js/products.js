// Product Catalog Database (30 Products)
const products = [
    {
        id: 1,
        name: "Blush Garden Bouquet",
        description: "An elegant, hand-tied arrangement of pastel pink roses, spray roses, and premium white hydrangeas, nestled in lush silver dollar eucalyptus. Perfect for conveying gentle affection or celebrating new beginnings.",
        price: 1499,
        originalPrice: 1499,
        rating: 4.8,
        reviewsCount: 34,
        flowerType: "Roses",
        category: "Bouquets",
        occasion: "Romance",
        sizes: {
            "Petite": 999,
            "Standard": 1499,
            "Deluxe": 2099,
            "Premium": 2799
        },
        availability: "In Stock",
        sku: "FL-BLUSH-GARDEN",
        image: "https://images.unsplash.com/photo-1596436889106-be35e843f974?auto=format&fit=crop&w=600&q=80",
        isBestSeller: true,
        isNewArrival: false,
        isDeal: false
    },
    {
        id: 2,
        name: "Crimson Romance Red Roses",
        description: "A timeless declaration of love. A dozen long-stemmed premium red roses arranged with delicate baby's breath and fresh green foliage. Hand-wrapped in luxurious eco-friendly Kraft paper.",
        price: 1899,
        originalPrice: 2299,
        rating: 4.9,
        reviewsCount: 88,
        flowerType: "Roses",
        category: "Bouquets",
        occasion: "Romance",
        sizes: {
            "Petite": 1299,
            "Standard": 1899,
            "Deluxe": 2599,
            "Premium": 3499
        },
        availability: "In Stock",
        sku: "FL-CRIMSON-ROM",
        image: "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=600&q=80",
        isBestSeller: true,
        isNewArrival: false,
        isDeal: true
    },
    {
        id: 3,
        name: "Spring Pastel Tulips",
        description: "Vibrant and fresh Dutch tulips in a beautiful assortment of pink, yellow, and white shades. Brings the joyful warmth of spring directly to your recipient's home.",
        price: 1299,
        originalPrice: 1299,
        rating: 4.7,
        reviewsCount: 22,
        flowerType: "Tulips",
        category: "Bouquets",
        occasion: "Birthday",
        sizes: {
            "Petite": 899,
            "Standard": 1299,
            "Deluxe": 1799,
            "Premium": 2299
        },
        availability: "In Stock",
        sku: "FL-SPRING-TULIP",
        image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=600&q=80",
        isBestSeller: false,
        isNewArrival: true,
        isDeal: false
    },
    {
        id: 4,
        name: "Pure White Lily Bouquet",
        description: "A stunning and fragrant arrangement of fresh Oriental white lilies and delicate white waxflowers. Represents purity, sympathy, and honor. An ideal choice for elegant expressions of support.",
        price: 1699,
        originalPrice: 1999,
        rating: 4.6,
        reviewsCount: 19,
        flowerType: "Lilies",
        category: "Bouquets",
        occasion: "Sympathy",
        sizes: {
            "Petite": 1199,
            "Standard": 1699,
            "Deluxe": 2299,
            "Premium": 2999
        },
        availability: "In Stock",
        sku: "FL-WHITE-LILY",
        image: "https://images.unsplash.com/photo-1508784411316-02b8cd4d3a3a?auto=format&fit=crop&w=600&q=80",
        isBestSeller: false,
        isNewArrival: false,
        isDeal: true
    },
    {
        id: 5,
        name: "Imperial Orchid Cascade",
        description: "An exotic double-stemmed white Phalaenopsis orchid plant in an elegant, textured ceramic pot. Known for its longevity and architectural elegance, it adds a touch of modern luxury to any space.",
        price: 2499,
        originalPrice: 2499,
        rating: 4.8,
        reviewsCount: 41,
        flowerType: "Orchids",
        category: "Plants",
        occasion: "Congratulations",
        sizes: {
            "Petite": 1799,
            "Standard": 2499,
            "Deluxe": 3299,
            "Premium": 4199
        },
        availability: "Few Left",
        sku: "FL-IMP-ORCHID",
        image: "https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=600&q=80",
        isBestSeller: true,
        isNewArrival: false,
        isDeal: false
    },
    {
        id: 6,
        name: "Golden Sunshine Tulips",
        description: "Bright yellow tulips arranged with fresh green stems and wrapped in delicate cream tissue paper. Radiating happiness and warmth, it is a perfect 'Get Well Soon' or 'Thank You' gesture.",
        price: 1199,
        originalPrice: 1199,
        rating: 4.5,
        reviewsCount: 12,
        flowerType: "Tulips",
        category: "Bouquets",
        occasion: "Thank You",
        sizes: {
            "Petite": 799,
            "Standard": 1199,
            "Deluxe": 1599,
            "Premium": 1999
        },
        availability: "In Stock",
        sku: "FL-GOLD-TULIP",
        image: "https://images.unsplash.com/photo-1550950158-d0d960dff51b?auto=format&fit=crop&w=600&q=80",
        isBestSeller: false,
        isNewArrival: false,
        isDeal: false
    },
    {
        id: 7,
        name: "Stargazer Lily Symphony",
        description: "Showy, highly fragrant pink Stargazer lilies offset by elegant white seasonal filler blooms and baby blue eucalyptus. A grand bouquet designed to capture immediate attention and fill the room with perfume.",
        price: 1999,
        originalPrice: 1999,
        rating: 4.7,
        reviewsCount: 30,
        flowerType: "Lilies",
        category: "Bouquets",
        occasion: "Anniversary",
        sizes: {
            "Petite": 1399,
            "Standard": 1999,
            "Deluxe": 2699,
            "Premium": 3499
        },
        availability: "In Stock",
        sku: "FL-PINK-LILY",
        image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80",
        isBestSeller: true,
        isNewArrival: false,
        isDeal: false
    },
    {
        id: 8,
        name: "Royal Purple Orchid Pot",
        description: "A gorgeous purple Phalaenopsis orchid in a premium stoneware pot. Its vibrant purple blooms contrast beautifully against dense dark green leaves. Easy to maintain and blooms for months.",
        price: 2299,
        originalPrice: 2299,
        rating: 4.7,
        reviewsCount: 15,
        flowerType: "Orchids",
        category: "Plants",
        occasion: "Anniversary",
        sizes: {
            "Petite": 1699,
            "Standard": 2299,
            "Deluxe": 2999,
            "Premium": 3799
        },
        availability: "In Stock",
        sku: "FL-PURPLE-ORC",
        image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=600&q=80",
        isBestSeller: false,
        isNewArrival: true,
        isDeal: false
    },
    {
        id: 9,
        name: "Secret Garden Mixed Bouquet",
        description: "A rustic, wild-inspired collection of ranunculus, blush garden roses, chamomile daisies, and delicate field grasses. Gives the feeling of walking through a hidden cottage garden in full bloom.",
        price: 1599,
        originalPrice: 1599,
        rating: 4.8,
        reviewsCount: 45,
        flowerType: "Mixed Flowers",
        category: "Bouquets",
        occasion: "Birthday",
        sizes: {
            "Petite": 1099,
            "Standard": 1599,
            "Deluxe": 2199,
            "Premium": 2899
        },
        availability: "In Stock",
        sku: "FL-SECRET-GARD",
        image: "https://images.unsplash.com/photo-1562240020-ce31ccb0fa7d?auto=format&fit=crop&w=600&q=80",
        isBestSeller: true,
        isNewArrival: false,
        isDeal: false
    },
    {
        id: 10,
        name: "Peach Juliet Garden Roses",
        description: "Rare and highly coveted Juliet peach-toned garden roses, expertly curated with apricot snapdragons, white lisianthus, and fresh herbs. The ultimate bouquet of understated luxury.",
        price: 2199,
        originalPrice: 2499,
        rating: 4.9,
        reviewsCount: 52,
        flowerType: "Roses",
        category: "Bouquets",
        occasion: "Romance",
        sizes: {
            "Petite": 1599,
            "Standard": 2199,
            "Deluxe": 2999,
            "Premium": 3899
        },
        availability: "Few Left",
        sku: "FL-PEACH-JULIET",
        image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=600&q=80",
        isBestSeller: false,
        isNewArrival: true,
        isDeal: true
    },
    {
        id: 11,
        name: "Fiddle Leaf Fig Premium",
        description: "A healthy, tall Fiddle Leaf Fig (Ficus Lyrata) potted in a stylish, minimalist ceramic pot. Known for its broad, violin-shaped glossy green leaves, it is the darling of modern interior design.",
        price: 2999,
        originalPrice: 2999,
        rating: 4.6,
        reviewsCount: 20,
        flowerType: "Indoor Plants",
        category: "Plants",
        occasion: "Congratulations",
        sizes: {
            "Petite": 2299,
            "Standard": 2999,
            "Deluxe": 3799,
            "Premium": 4699
        },
        availability: "In Stock",
        sku: "PL-FIDDLE-LEAF",
        image: "https://images.unsplash.com/photo-1592150621744-aca64f48394a?auto=format&fit=crop&w=600&q=80",
        isBestSeller: false,
        isNewArrival: false,
        isDeal: false
    },
    {
        id: 12,
        name: "Emerald Monstera Pot",
        description: "A gorgeous split-leaf Philodendron Monstera Deliciosa. Arrives potted in a dark grey terracotta container. Its iconic tropical leaves add immediate vitality and oxygen to any room.",
        price: 1899,
        originalPrice: 2199,
        rating: 4.8,
        reviewsCount: 16,
        flowerType: "Indoor Plants",
        category: "Plants",
        occasion: "Thank You",
        sizes: {
            "Petite": 1299,
            "Standard": 1899,
            "Deluxe": 2499,
            "Premium": 3199
        },
        availability: "In Stock",
        sku: "PL-MONSTERA-EM",
        image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=600&q=80",
        isBestSeller: false,
        isNewArrival: false,
        isDeal: true
    },
    {
        id: 13,
        name: "Luxury Velvet Red Rose Box",
        description: "Our signature black velvet gift box overflowing with 24 premium, perfectly aligned crimson roses. Includes a gold hot-stamped custom message tag. The absolute statement of romance.",
        price: 3499,
        originalPrice: 3499,
        rating: 5.0,
        reviewsCount: 96,
        flowerType: "Roses",
        category: "Flower Boxes",
        occasion: "Romance",
        sizes: {
            "Standard": 3499,
            "Deluxe": 4499,
            "Premium": 5499
        },
        availability: "In Stock",
        sku: "BX-VELVET-RED",
        image: "https://images.unsplash.com/photo-1591886960571-74d43a9d4166?auto=format&fit=crop&w=600&q=80",
        isBestSeller: true,
        isNewArrival: false,
        isDeal: false
    },
    {
        id: 14,
        name: "Pastel Meadow Flower Box",
        description: "A chic, round pastel pink gift box featuring seasonal blooms including lisianthus, spray roses, carnations, and dry lavender stems. An adorable present for birthdays and baby showers.",
        price: 1799,
        originalPrice: 1799,
        rating: 4.8,
        reviewsCount: 31,
        flowerType: "Mixed Flowers",
        category: "Flower Boxes",
        occasion: "Birthday",
        sizes: {
            "Petite": 1299,
            "Standard": 1799,
            "Deluxe": 2399,
            "Premium": 2999
        },
        availability: "In Stock",
        sku: "BX-PASTEL-MEAD",
        image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=600&q=80",
        isBestSeller: false,
        isNewArrival: true,
        isDeal: false
    },
    {
        id: 15,
        name: "Deluxe Spa & Floral Box",
        description: "A curated relaxation gift hamper featuring a petite blush rose bouquet, a botanical scented soy candle, organic rosewater mist, and organic bath salts. Hand-packed in a premium pine box.",
        price: 2799,
        originalPrice: 3200,
        rating: 4.9,
        reviewsCount: 27,
        flowerType: "Mixed Flowers",
        category: "Gift Sets",
        occasion: "Thank You",
        sizes: {
            "Standard": 2799,
            "Deluxe": 3799,
            "Premium": 4799
        },
        availability: "Few Left",
        sku: "GS-SPA-RELAX",
        image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
        isBestSeller: false,
        isNewArrival: false,
        isDeal: true
    },
    {
        id: 16,
        name: "Champagne & Blooms Luxury Set",
        description: "A celebratory combination of an elegant pastel rose and lily bouquet, paired with a half-bottle of premium sparkling grape juice (non-alcoholic) or fine champagne mockup, and gourmet truffles.",
        price: 3999,
        originalPrice: 3999,
        rating: 4.9,
        reviewsCount: 42,
        flowerType: "Roses",
        category: "Gift Sets",
        occasion: "Anniversary",
        sizes: {
            "Standard": 3999,
            "Deluxe": 4999,
            "Premium": 5999
        },
        availability: "In Stock",
        sku: "GS-CHAMP-BLOOM",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80",
        isBestSeller: true,
        isNewArrival: false,
        isDeal: false
    },
    {
        id: 17,
        name: "Bright Sunshine Sunflower Bouquet",
        description: "Five towering, cheerful sunflowers wrapped in high-quality canvas fabric with contrasting dark green ribbons. The ultimate gesture to brighten someone's day and express congratulations.",
        price: 1399,
        originalPrice: 1399,
        rating: 4.7,
        reviewsCount: 50,
        flowerType: "Sunflowers",
        category: "Bouquets",
        occasion: "Congratulations",
        sizes: {
            "Petite": 999,
            "Standard": 1399,
            "Deluxe": 1899,
            "Premium": 2499
        },
        availability: "In Stock",
        sku: "FL-SUNNY-SUN",
        image: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=600&q=80",
        isBestSeller: true,
        isNewArrival: false,
        isDeal: false
    },
    {
        id: 18,
        name: "Luxe White Phalaenopsis Orchid",
        description: "A massive, multi-branched cascade of premium white orchids potted in an imported marble-finish pot. Offers breathtaking height and sculptural elegance for luxury lobbies or living rooms.",
        price: 3899,
        originalPrice: 4500,
        rating: 4.8,
        reviewsCount: 14,
        flowerType: "Orchids",
        category: "Plants",
        occasion: "Congratulations",
        sizes: {
            "Standard": 3899,
            "Deluxe": 4999,
            "Premium": 6299
        },
        availability: "Few Left",
        sku: "PL-LUXE-ORCHID",
        image: "https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=600&q=80",
        isBestSeller: false,
        isNewArrival: true,
        isDeal: true
    },
    {
        id: 19,
        name: "Ethereal Sunset Mixed Bouquet",
        description: "A gorgeous sunset-inspired gradient of peach roses, dark orange tulips, deep wine dahlias, and burgundy eucalyptus stems. Brings a dramatic, warm color gradient to any decorative setting.",
        price: 1999,
        originalPrice: 1999,
        rating: 4.9,
        reviewsCount: 37,
        flowerType: "Mixed Flowers",
        category: "Bouquets",
        occasion: "Anniversary",
        sizes: {
            "Petite": 1399,
            "Standard": 1999,
            "Deluxe": 2799,
            "Premium": 3599
        },
        availability: "In Stock",
        sku: "FL-SUNSET-GRAD",
        image: "https://images.unsplash.com/photo-1502977249166-824b3a8a4d6d?auto=format&fit=crop&w=600&q=80",
        isBestSeller: false,
        isNewArrival: true,
        isDeal: false
    },
    {
        id: 20,
        name: "English Pear & Rose Meadow",
        description: "Inspired by the classic country meadows, this design features light pink English roses, pear blossom spray, chamomile, and fresh rosemary sprigs. Elegant, understated, and intensely natural.",
        price: 1699,
        originalPrice: 1699,
        rating: 4.7,
        reviewsCount: 23,
        flowerType: "Roses",
        category: "Bouquets",
        occasion: "Thank You",
        sizes: {
            "Petite": 1199,
            "Standard": 1699,
            "Deluxe": 2299,
            "Premium": 2999
        },
        availability: "In Stock",
        sku: "FL-PEAR-ROSE",
        image: "https://images.unsplash.com/photo-1533616688419-b7a585564566?auto=format&fit=crop&w=600&q=80",
        isBestSeller: false,
        isNewArrival: false,
        isDeal: false
    },
    {
        id: 21,
        name: "Graceful Sympathy Lily Casket",
        description: "A elegant, horizontal spray of large white Stargazer lilies, ivory carnations, and silver dollar eucalyptus leaves. Specifically structured for funeral services, offering quiet solace and beauty.",
        price: 2500,
        originalPrice: 2500,
        rating: 4.8,
        reviewsCount: 11,
        flowerType: "Lilies",
        category: "Seasonal Flowers",
        occasion: "Sympathy",
        sizes: {
            "Standard": 2500,
            "Deluxe": 3500,
            "Premium": 4500
        },
        availability: "In Stock",
        sku: "FL-SYMP-CASKET",
        image: "https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&w=600&q=80",
        isBestSeller: false,
        isNewArrival: false,
        isDeal: false
    },
    {
        id: 22,
        name: "Autumn Glow Amber Vase Set",
        description: "An editorial collection of golden tulips, orange chrysanthemums, and dry wheat ears. Arrives complete in a beautiful, heavy amber glass vase that catches the autumn sunlight perfectly.",
        price: 1899,
        originalPrice: 2099,
        rating: 4.7,
        reviewsCount: 19,
        flowerType: "Tulips",
        category: "Gift Sets",
        occasion: "Birthday",
        sizes: {
            "Standard": 1899,
            "Deluxe": 2599,
            "Premium": 3299
        },
        availability: "In Stock",
        sku: "GS-AUTUMN-AMB",
        image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=600&q=80",
        isBestSeller: false,
        isNewArrival: false,
        isDeal: true
    },
    {
        id: 23,
        name: "Premium Swiss Chocolate & Blooms",
        description: "A gorgeous pastel bouquet featuring carnations and mini-roses paired with a decadent box of 16 imported Swiss Lindt truffles. Packaged beautifully in an insulated thermal carrier bag.",
        price: 2199,
        originalPrice: 2199,
        rating: 4.9,
        reviewsCount: 29,
        flowerType: "Mixed Flowers",
        category: "Gift Sets",
        occasion: "Anniversary",
        sizes: {
            "Standard": 2199,
            "Deluxe": 2999,
            "Premium": 3799
        },
        availability: "In Stock",
        sku: "GS-SWISS-CHOCO",
        image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=600&q=80",
        isBestSeller: false,
        isNewArrival: true,
        isDeal: false
    },
    {
        id: 24,
        name: "Wild Lavender Lavender Field Box",
        description: "An ultra-fragrant collection of dried French lavender stems, dried cotton pods, and white statice blossoms arranged inside a rustic wooden planter box. Lasts for years and acts as an air freshener.",
        price: 1599,
        originalPrice: 1599,
        rating: 4.8,
        reviewsCount: 40,
        flowerType: "Seasonal Flowers",
        category: "Flower Boxes",
        occasion: "Thank You",
        sizes: {
            "Petite": 1199,
            "Standard": 1599,
            "Deluxe": 2199,
            "Premium": 2799
        },
        availability: "In Stock",
        sku: "BX-WILD-LAVENDER",
        image: "https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?auto=format&fit=crop&w=600&q=80",
        isBestSeller: false,
        isNewArrival: false,
        isDeal: false
    },
    {
        id: 25,
        name: "Graceful Gardenia Bonsai",
        description: "A miniature, beautifully trained Gardenia Bonsai tree, arriving potted in an glazed earthen vessel. Its creamy white blossoms offer a heavy, sweet tropical fragrance, carrying a calming presence.",
        price: 2799,
        originalPrice: 2799,
        rating: 4.5,
        reviewsCount: 8,
        flowerType: "Indoor Plants",
        category: "Plants",
        occasion: "Congratulations",
        sizes: {
            "Standard": 2799,
            "Deluxe": 3599
        },
        availability: "Out of Stock",
        sku: "PL-GARDENIA-BON",
        image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=600&q=80",
        isBestSeller: false,
        isNewArrival: false,
        isDeal: false
    },
    {
        id: 26,
        name: "Opulent White Rose Dome",
        description: "An elegant glass dome containing a single preserved, high-grade white rose surrounded by micro-led fairy lights. Inspired by fairy tales, designed to last up to three years without water.",
        price: 1999,
        originalPrice: 2499,
        rating: 4.9,
        reviewsCount: 17,
        flowerType: "Roses",
        category: "Single Stems",
        occasion: "Romance",
        sizes: {
            "Standard": 1999
        },
        availability: "In Stock",
        sku: "SS-ROSE-DOME",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80",
        isBestSeller: false,
        isNewArrival: false,
        isDeal: true
    },
    {
        id: 27,
        name: "Vibrant Summer Field Mix",
        description: "An energetic burst of color. Bright orange marigolds, hot pink snapdragons, violet delphiniums, and golden asters, loosely arranged in a vintage-style galvanized bucket. Inspires celebration.",
        price: 1499,
        originalPrice: 1499,
        rating: 4.6,
        reviewsCount: 14,
        flowerType: "Mixed Flowers",
        category: "Seasonal Flowers",
        occasion: "Birthday",
        sizes: {
            "Petite": 999,
            "Standard": 1499,
            "Deluxe": 2099,
            "Premium": 2699
        },
        availability: "In Stock",
        sku: "FL-SUMMER-BUCKET",
        image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=600&q=80",
        isBestSeller: false,
        isNewArrival: true,
        isDeal: false
    },
    {
        id: 28,
        name: "Stately White Callas",
        description: "Ten tall, sculptural white Calla Lilies arranged simply with glossy tropical leaves. Perfect for modern office spaces or minimalist homes, expressing sleek sophistication and congratulations.",
        price: 2199,
        originalPrice: 2199,
        rating: 4.8,
        reviewsCount: 22,
        flowerType: "Lilies",
        category: "Single Stems",
        occasion: "Congratulations",
        sizes: {
            "Standard": 2199,
            "Deluxe": 2899,
            "Premium": 3699
        },
        availability: "In Stock",
        sku: "SS-WHITE-CALLA",
        image: "https://images.unsplash.com/photo-1550950158-d0d960dff51b?auto=format&fit=crop&w=600&q=80",
        isBestSeller: false,
        isNewArrival: false,
        isDeal: false
    },
    {
        id: 29,
        name: "Sweet Carnation Basket",
        description: "A beautiful woven wicker basket filled with bi-color pink carnations, baby's breath, and soft foliage. Carnations are legendary for their hardiness, making this a long-lasting and sweet gift.",
        price: 1399,
        originalPrice: 1399,
        rating: 4.7,
        reviewsCount: 33,
        flowerType: "Mixed Flowers",
        category: "Bouquets",
        occasion: "Thank You",
        sizes: {
            "Petite": 999,
            "Standard": 1399,
            "Deluxe": 1899,
            "Premium": 2499
        },
        availability: "In Stock",
        sku: "FL-CARN-BASKET",
        image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=600&q=80",
        isBestSeller: false,
        isNewArrival: false,
        isDeal: false
    },
    {
        id: 30,
        name: "Purity Peace Lily Plant",
        description: "A hardy Spathiphyllum (Peace Lily) plant, complete with its characteristic white spade-like flower sails, potted in an eco-friendly fiber clay planter. An excellent air purifier.",
        price: 1199,
        originalPrice: 1399,
        rating: 4.6,
        reviewsCount: 45,
        flowerType: "Indoor Plants",
        category: "Plants",
        occasion: "Sympathy",
        sizes: {
            "Petite": 899,
            "Standard": 1199,
            "Deluxe": 1599
        },
        availability: "In Stock",
        sku: "PL-PEACE-LILY",
        image: "https://images.unsplash.com/photo-1593696140826-c58b021acf8b?auto=format&fit=crop&w=600&q=80",
        isBestSeller: false,
        isNewArrival: false,
        isDeal: true
    }
];

// Helper functions for catalog queries
function getProductById(id) {
    return products.find(p => p.id === parseInt(id));
}

function getBestSellers() {
    return products.filter(p => p.isBestSeller);
}

function getNewArrivals() {
    return products.filter(p => p.isNewArrival);
}

function getDeals() {
    return products.filter(p => p.isDeal);
}

function getRelatedProducts(productId, limit = 4) {
    const current = getProductById(productId);
    if (!current) return products.slice(0, limit);
    return products
        .filter(p => p.id !== current.id && (p.flowerType === current.flowerType || p.category === current.category))
        .slice(0, limit);
}
