/**
 * Duggu UI Studio — Realistic Hisar Marketplace Mock Data
 */

export const mockData = {
  serviceZone: {
    city: 'Hisar',
    state: 'Haryana',
    status: 'ACTIVE',
    polygonName: 'Hisar Municipal Boundary',
    supportedLocalities: [
      'Sector 13',
      'Model Town',
      'Urban Estate II',
      'PLA (Pocket A & B)',
      'Rajgarh Road',
      'Delhi Road',
      'Auto Market'
    ]
  },
  
  categories: [
    { id: 'cat-all', name: 'All Stores', icon: '🍽️' },
    { id: 'cat-rest', name: 'Restaurants', icon: '🍛' },
    { id: 'cat-groc', name: 'Fresh Grocery', icon: '🥦' },
    { id: 'cat-dairy', name: 'Dairy & Sweets', icon: '🥛' },
    { id: 'cat-bakery', name: 'Bakery & Snacks', icon: '🥐' }
  ],

  stores: [
    {
      id: 'store-1',
      name: 'Model Town Rasoi',
      type: 'RESTAURANT',
      category: 'North Indian, Thali & Tandoor',
      rating: 4.8,
      ratingCount: 320,
      deliveryTime: '25-35 mins',
      distanceKm: 2.4,
      locality: 'Model Town, Hisar',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
      banner: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
      isOpen: true,
      minOrderPaise: 15000,
      menu: [
        {
          id: 'item-101',
          name: 'Special Paneer Butter Masala',
          category: 'Main Course',
          pricePaise: 26000,
          originalPricePaise: 26000,
          isAvailable: true,
          isVeg: true,
          description: 'Rich cottage cheese cubes cooked in creamy tomato butter gravy with aromatic spices.',
          image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=400&q=80',
          variants: [
            { id: 'v1', name: 'Half (Serves 1)', pricePaise: 16000 },
            { id: 'v2', name: 'Full (Serves 2)', pricePaise: 26000 }
          ],
          addons: [
            { id: 'a1', name: 'Extra Butter Cube', pricePaise: 2500 },
            { id: 'a2', name: 'Spicy Masala Boost', pricePaise: 1500 }
          ]
        },
        {
          id: 'item-102',
          name: 'Dal Makhani Rasoi Special',
          category: 'Main Course',
          pricePaise: 22000,
          originalPricePaise: 22000,
          isAvailable: true,
          isVeg: true,
          description: 'Slow-cooked black lentils simmered overnight with cream and homemade butter.',
          image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=400&q=80',
          variants: [],
          addons: []
        },
        {
          id: 'item-103',
          name: 'Butter Naan',
          category: 'Breads',
          pricePaise: 4500,
          originalPricePaise: 4500,
          isAvailable: true,
          isVeg: true,
          description: 'Traditional clay oven baked flatbread brushed with fresh butter.',
          image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=400&q=80',
          variants: [],
          addons: []
        },
        {
          id: 'item-104',
          name: 'Gulab Jamun (2 Pcs)',
          category: 'Desserts',
          pricePaise: 7000,
          originalPricePaise: 7000,
          isAvailable: true,
          isVeg: true,
          description: 'Hot melt-in-mouth milk dumplings dipped in saffron sugar syrup.',
          image: 'https://images.unsplash.com/photo-1593701461250-d7b22dfd3a77?auto=format&fit=crop&w=400&q=80',
          variants: [],
          addons: []
        }
      ]
    },
    {
      id: 'store-2',
      name: 'Hisar Fresh Mart (Grocery)',
      type: 'GROCERY',
      category: 'Daily Staples, Fresh Fruits & Veggies',
      rating: 4.6,
      ratingCount: 180,
      deliveryTime: '20-30 mins',
      distanceKm: 1.8,
      locality: 'Sector 13 Market, Hisar',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80',
      banner: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=1000&q=80',
      isOpen: true,
      minOrderPaise: 10000,
      menu: [
        {
          id: 'item-201',
          name: 'Aashirvaad Shudh Chakki Atta (5kg)',
          category: 'Atta & Flour',
          pricePaise: 24500,
          originalPricePaise: 24500,
          isAvailable: true,
          isVeg: true,
          description: '100% whole wheat flour, naturally rich in dietary fibre.',
          image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80',
          packSize: '5 kg Pack',
          variants: [],
          addons: []
        },
        {
          id: 'item-202',
          name: 'Amul Taaza Toned Milk (1 Litre)',
          category: 'Dairy',
          pricePaise: 5400,
          originalPricePaise: 5400,
          isAvailable: true,
          isVeg: true,
          description: 'Pasteurised toned milk with essential nutrients.',
          image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=400&q=80',
          packSize: '1 L Pouch',
          variants: [],
          addons: []
        },
        {
          id: 'item-203',
          name: 'Farm Fresh Tomatoes (1kg)',
          category: 'Fresh Vegetables',
          pricePaise: 4000,
          originalPricePaise: 4000,
          isAvailable: true,
          isVeg: true,
          description: 'Locally sourced fresh hybrid ripe red tomatoes.',
          image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=400&q=80',
          packSize: '1 kg',
          variants: [],
          addons: []
        }
      ]
    }
  ],

  activeOrder: {
    orderId: 'ORD-HSR-1049',
    displayId: '#1049',
    storeName: 'Model Town Rasoi',
    storeType: 'RESTAURANT',
    storeAddress: 'Booth 44, Model Town Market, Hisar',
    deliveryAddress: 'House 312, Sector 13, Urban Estate, Hisar',
    buyerName: 'Aman Sharma',
    buyerPhoneMasked: '+91 98765-XXXXX',
    status: 'ACCEPTED',
    stepIndex: 2, // 0: Placed, 1: Accepted, 2: Preparing, 3: Ready, 4: Picked Up, 5: Out for Delivery, 6: Delivered
    deliveryOtp: '4821',
    placedAt: '12:30 PM',
    prepTimeMins: 25,
    paymentMethod: 'ONLINE_UPI',
    paymentStatus: 'SUCCEEDED',
    items: [
      { name: 'Special Paneer Butter Masala', qty: 1, variant: 'Full', pricePaise: 26000 },
      { name: 'Butter Naan', qty: 2, variant: null, pricePaise: 9000 },
      { name: 'Gulab Jamun (2 Pcs)', qty: 1, variant: null, pricePaise: 7000 }
    ],
    itemTotalPaise: 42000,
    deliveryFeePaise: 0, // ₹0 Launch delivery promotion (D-039)
    gstPaise: 2100, // 5% GST
    totalPaise: 44100
  },

  activeRider: {
    id: 'rider-01',
    name: 'Suresh Kumar',
    phone: '+91 94160-88123',
    vehicle: 'Hero Splendor (HR-20-AB-4192)',
    isOnline: true,
    currentLocation: 'Sector 13 Central Market',
    todayDeliveries: 7,
    todayEarningsPaise: 38500, // ₹385.00
    codRunningLiabilityPaise: 65000, // ₹650.00 (< ₹1,000 threshold)
    codThresholdPaise: 100000, // ₹1,000 threshold
    activeOffer: {
      offerId: 'OFFER-772',
      orderId: 'ORD-HSR-1049',
      storeName: 'Model Town Rasoi',
      pickupDistanceKm: 1.2,
      deliveryDistanceKm: 2.8,
      estimatedEarningsPaise: 4200, // ₹10 base + ₹2/km = ₹10 + 2*16 = ₹42
      timeLeftSeconds: 58
    }
  },

  adminKpis: {
    todayOrders: 48,
    todayGmvPaise: 1864000, // ₹18,640.00
    activeVendors: 12,
    activeRiders: 8,
    completedDeliveries: 31,
    inTransitOrders: 14,
    cancelledOrders: 3,
    openTickets: 5,
    codLiabilityTotalPaise: 1425000 // ₹14,250.00
  }
};
