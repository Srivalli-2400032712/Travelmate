// src/pages/Homestays.jsx
import { useState } from "react";

const DEFAULT_IMAGE =
  "https://cdn.pixabay.com/photo/2017/08/10/07/32/home-2615212_1280.jpg";

const FALLBACK_IMAGE = "https://placehold.co/400x250?text=Homestay";

// ONE HOMESTAY FOR EACH ATTRACTION / PLACE YOU LISTED
const HOMESTAYS = [
  // ANDHRA PRADESH – South
  {
    id: 1,
    name: "Temple View Homestay",
    location: "Tirupati, Andhra Pradesh",
    price: 2400,
    facilities: "Near Tirumala Temple • Breakfast • WiFi",
    image: "https://img.sanishtech.com/u/313fbcfc54a5eb90634f3dc81727a2e6.jpg",
  },
  {
    id: 2,
    name: "Araku Valley View Stay",
    location: "Araku Valley, Andhra Pradesh",
    price: 2600,
    facilities: "Hill Views • Local Cuisine • Bonfire",
    image: "https://img.sanishtech.com/u/c6a6b61a7fef08867fa08cad77bd79fa.jpg",
  },
  {
    id: 3,
    name: "RK Beachside Homestay",
    location: "Visakhapatnam, Andhra Pradesh",
    price: 2500,
    facilities: "Near RK Beach • Sea Breeze Balcony • WiFi",
    image: "https://img.sanishtech.com/u/995726d10bcc9c1501b39cea63282c7e.jpg",
  },

  // ARUNACHAL PRADESH – North-East
  {
    id: 4,
    name: "Monastery View Homestay",
    location: "Tawang, Arunachal Pradesh",
    price: 2800,
    facilities: "Mountain View • Heater • Breakfast",
    image: "https://img.sanishtech.com/u/1f5d8641fcbdb4b1cdbbb09f898beff1.jpg",
  },
  {
    id: 5,
    name: "Valley Breeze Cottage",
    location: "Ziro Valley, Arunachal Pradesh",
    price: 2600,
    facilities: "Valley View • Peaceful Surroundings",
    image: "https://img.sanishtech.com/u/17583ea533a2b84a440bbe6cd57281ab.jpg",
  },

  // ASSAM – North-East
  {
    id: 6,
    name: "Wildlife Safari Homestay",
    location: "Kaziranga National Park, Assam",
    price: 2700,
    facilities: "Safari Assistance • Local Food",
    image: "https://img.sanishtech.com/u/0a2b54e459ede6ccc1a70d8e014bb325.jpg",
  },
  {
    id: 7,
    name: "Island Riverside Stay",
    location: "Majuli Island, Assam",
    price: 2300,
    facilities: "River View • Cultural Experience",
    image: "https://img.sanishtech.com/u/e87f7db3cfef001142e83610e89c93d8.jpg",
  },

  // BIHAR – East
  {
    id: 8,
    name: "Pilgrim Stay Bodh Gaya",
    location: "Bodh Gaya, Bihar",
    price: 2200,
    facilities: "Near Mahabodhi Temple • Veg Meals",
    image: "https://img.sanishtech.com/u/f49e2010c411ae13c416ed9556839506.jpg",
  },
  {
    id: 9,
    name: "Nalanda Heritage Homestay",
    location: "Nalanda, Bihar",
    price: 2100,
    facilities: "Heritage Walks • Local Guide",
    image: "https://img.sanishtech.com/u/52660be77ed88a5fc1b5012d88beee09.jpg",
  },

  // CHHATTISGARH – Central
  {
    id: 10,
    name: "Chitrakote Falls Retreat",
    location: "Chitrakote Falls, Chhattisgarh",
    price: 2300,
    facilities: "Falls View • Nature Trails",
    image: "https://img.sanishtech.com/u/166cbe3e874e61d94d115bf58757ccd1.jpg",
  },
  {
    id: 11,
    name: "Forest Edge Homestay",
    location: "Barnawapara Sanctuary, Chhattisgarh",
    price: 2400,
    facilities: "Jungle Stay • Bird Watching",
    image: "https://img.sanishtech.com/u/2a73d48200db57c3c9bb8c28928f8f5a.jpg",
  },

  // GOA – West
  {
    id: 12,
    name: "Baga Beachside Villa",
    location: "Baga Beach, Goa",
    price: 3200,
    facilities: "5 min Walk to Beach • AC • WiFi",
    image: "https://img.sanishtech.com/u/02544095e09f4dff8ef059a055592b1d.jpg",
  },
  {
    id: 13,
    name: "Old Goa Heritage Stay",
    location: "Old Goa Churches, Goa",
    price: 2900,
    facilities: "Near Churches • Portuguese Style Home",
    image: "https://img.sanishtech.com/u/b310389ba6cf5f8661dda9f076598088.jpg",
  },

  // GUJARAT – West
  {
    id: 14,
    name: "Gir Jungle Homestay",
    location: "Gir National Park, Gujarat",
    price: 2800,
    facilities: "Safari Help • Local Food",
    image: "https://img.sanishtech.com/u/fc57506796c2528787bf827f0ba1987f.jpg",
  },
  {
    id: 15,
    name: "Rann Desert Camp Stay",
    location: "Rann of Kutch, Gujarat",
    price: 3000,
    facilities: "White Desert View • Cultural Night",
    image: "https://img.sanishtech.com/u/fad7f317819766854cfb276be3de1b7c.jpg",
  },
  {
    id: 16,
    name: "Somnath Seaside Stay",
    location: "Somnath, Gujarat",
    price: 2500,
    facilities: "Near Temple • Sea Breeze",
    image: "https://img.sanishtech.com/u/bbc3d35b71f5267a00e661364e40a714.jpg",
  },

  // HARYANA – North
  {
    id: 17,
    name: "Kurukshetra Heritage Stay",
    location: "Kurukshetra, Haryana",
    price: 2200,
    facilities: "Near Sacred Sites • Guided Tours",
    image: "https://img.sanishtech.com/u/da98a188d591f77873a6644818c88782.jpg",
  },
  {
    id: 18,
    name: "Birdwatcher Homestay",
    location: "Sultanpur Bird Sanctuary, Haryana",
    price: 2300,
    facilities: "Birding Support • Calm Environment",
    image: "https://img.sanishtech.com/u/8a1ed4b3e0b7cce1791a9d0b728fa2da.jpg",
  },

  // HIMACHAL PRADESH – North
  {
    id: 19,
    name: "Mall Road View Homestay",
    location: "Shimla, Himachal Pradesh",
    price: 2600,
    facilities: "Near Mall Road • Heater • WiFi",
    image: "https://img.sanishtech.com/u/28a5c1cf31403cf2d6531b99e457e1fc.jpg",
  },
  {
    id: 20,
    name: "Snow View Chalet",
    location: "Manali, Himachal Pradesh",
    price: 3000,
    facilities: "Mountain View • Fireplace • WiFi",
    image: "https://img.sanishtech.com/u/b2e859c618a5462bd6e3af97ddfe16e3.jpg",
  },
  {
    id: 21,
    name: "Dharamshala Monastery Stay",
    location: "Dharamshala, Himachal Pradesh",
    price: 2700,
    facilities: "Monastery Nearby • Calm Ambience",
    image: "https://img.sanishtech.com/u/236069e5a6e97e2da0fbbb85d772f428.jpg",
  },

  // JHARKHAND – East
  {
    id: 22,
    name: "Ranchi Hillside Homestay",
    location: "Ranchi, Jharkhand",
    price: 2100,
    facilities: "City + Nature Mix • WiFi",
    image: "https://img.sanishtech.com/u/efa3804a485c563504d77bf096241efa.jpg",
  },
  {
    id: 23,
    name: "Betla Forest Stay",
    location: "Betla National Park, Jharkhand",
    price: 2300,
    facilities: "Forest Trails • Wildlife Experience",
    image: "https://img.sanishtech.com/u/b49bd07c54d898578b3f365f62ed9654.jpg",
  },

  // KARNATAKA – South
  {
    id: 24,
    name: "Coorg Coffee Estate Homestay",
    location: "Coorg, Karnataka",
    price: 2800,
    facilities: "Coffee Plantation • Bonfire",
    image: "https://img.sanishtech.com/u/60dd2fe0ff0d76273432def5ac0f63e4.jpg",
  },
  {
    id: 25,
    name: "Hampi Heritage Stay",
    location: "Hampi, Karnataka",
    price: 2600,
    facilities: "Near Ruins • Heritage Tour",
    image: "https://img.sanishtech.com/u/c9ba86afc0d09831af5cc322771c4656.jpg",
  },
  {
    id: 26,
    name: "Mysuru Palace View Stay",
    location: "Mysuru, Karnataka",
    price: 2400,
    facilities: "City Stay • Cultural Experience",
    image: "https://img.sanishtech.com/u/987a764fcd76acc6e80d7d2961a14aec.jpg",
  },

  // KERALA – South
  {
    id: 27,
    name: "Munnar Tea Valley Homestay",
    location: "Munnar, Kerala",
    price: 2600,
    facilities: "Tea Garden View • Breakfast",
    image: "https://img.sanishtech.com/u/c692d0b6db3a9f6086fd1dd0fc77d4c4.jpg",
  },
  {
    id: 28,
    name: "Alleppey Backwater House",
    location: "Alleppey, Kerala",
    price: 3000,
    facilities: "Near Houseboats • Backwater View",
    image: "https://img.sanishtech.com/u/3276f64cb9a5dea2a654d16ee2d8f48f.jpg",
  },
  {
    id: 29,
    name: "Kochi Heritage Stay",
    location: "Kochi, Kerala",
    price: 2300,
    facilities: "Fort Kochi Access • Sea Breeze",
    image: "https://img.sanishtech.com/u/c1b7fdbaffc3b1d10a1a9d86880e461e.jpg",
  },
  {
    id: 30,
    name: "Wayanad Nature Homestay",
    location: "Wayanad, Kerala",
    price: 2600,
    facilities: "Hill & Forest View • Trekking",
    image: "https://img.sanishtech.com/u/64d9b84609f1ca90fbc7dfe328d0f8ca.jpg",
  },

  // MADHYA PRADESH – Central
  {
    id: 31,
    name: "Khajuraho Temple Stay",
    location: "Khajuraho, Madhya Pradesh",
    price: 2500,
    facilities: "Near Temples • Heritage Walks",
    image: "https://img.sanishtech.com/u/5a1e1d13fc75d78f681b9f3fad4c2d73.jpg",
  },
  {
    id: 32,
    name: "Bandhavgarh Jungle Homestay",
    location: "Bandhavgarh, Madhya Pradesh",
    price: 2800,
    facilities: "Safari Jeep Support • Nature Stay",
    image: "https://img.sanishtech.com/u/c3ff1b305564c979a2045a3e8ede2c2d.jpg",
  },
  {
    id: 33,
    name: "Ujjain Pilgrim Homestay",
    location: "Ujjain, Madhya Pradesh",
    price: 2300,
    facilities: "Near Temples • Veg Food",
    image: "https://img.sanishtech.com/u/74166bf7c221cb4a78e86009ed153d25.jpg",
  },

  // MAHARASHTRA – West
  {
    id: 34,
    name: "Mumbai City Apartment Stay",
    location: "Mumbai, Maharashtra",
    price: 3000,
    facilities: "City View • WiFi • Kitchen",
    image: "https://img.sanishtech.com/u/300db8b214330bfc9bde02e13a90f17b.jpg",
  },
  {
    id: 35,
    name: "Lonavala Hillside Homestay",
    location: "Lonavala, Maharashtra",
    price: 2600,
    facilities: "Valley View • Monsoon Friendly",
    image: "https://img.sanishtech.com/u/9adda7440a76783f8e4c37f8fbdcfa9d.jpg",
  },
  {
    id: 36,
    name: "Ajanta-Ellora Heritage Stay",
    location: "Ajanta & Ellora, Maharashtra",
    price: 2700,
    facilities: "Near Caves • Guided Tours",
    image: "https://img.sanishtech.com/u/a1559478f63ba86651f29191730ee367.jpg",
  },

  // MANIPUR – North-East
  {
    id: 37,
    name: "Loktak Lakefront Stay",
    location: "Loktak Lake, Manipur",
    price: 2500,
    facilities: "Lake View • Boating",
    image: "https://img.sanishtech.com/u/9c9fa7eb7d89b99c6ed7a7ee6494488e.jpg",
  },
  {
    id: 38,
    name: "Imphal City Homestay",
    location: "Imphal, Manipur",
    price: 2200,
    facilities: "City Stay • Local Food",
    image: "https://img.sanishtech.com/u/a1ac8ea3cff8cb2044f8d7ed60a5209a.jpg",
  },

  // MEGHALAYA – North-East
  {
    id: 39,
    name: "Shillong Hill Homestay",
    location: "Shillong, Meghalaya",
    price: 2600,
    facilities: "Hill View • Calm Neighbourhood",
    image: "https://img.sanishtech.com/u/3edd2e4e3a154c0695c3851d6d58f907.jpg",
  },
  {
    id: 40,
    name: "Cherrapunji Rain Retreat",
    location: "Cherrapunji, Meghalaya",
    price: 2700,
    facilities: "Waterfall Trips • Misty Views",
    image: "https://img.sanishtech.com/u/a361acffe4f3893601b37ab5d8e933ea.jpg",
  },
  {
    id: 41,
    name: "Root Bridge Eco Stay",
    location: "Living Root Bridges, Meghalaya",
    price: 2600,
    facilities: "Nature Trails • Eco Friendly",
    image: "https://img.sanishtech.com/u/8b29db7100860f8b66738f59da4ca5de.jpg",
  },

  // MIZORAM – North-East
  {
    id: 42,
    name: "Aizawl Hilltop Homestay",
    location: "Aizawl, Mizoram",
    price: 2500,
    facilities: "City & Hill View • WiFi",
    image: "https://img.sanishtech.com/u/763084ce43e5b79e7e6247abeb199dd2.jpg",
  },
  {
    id: 43,
    name: "Vantawng Falls Retreat",
    location: "Vantawng Falls, Mizoram",
    price: 2400,
    facilities: "Waterfall View • Nature Walks",
    image: "https://img.sanishtech.com/u/eea5fed0c6774befcc1f55ab04795f74.jpg",
  },

  // NAGALAND – North-East
  {
    id: 44,
    name: "Kohima Heritage Homestay",
    location: "Kohima, Nagaland",
    price: 2500,
    facilities: "Cultural Experience • Local Cuisine",
    image: "https://img.sanishtech.com/u/785d04691c37a2b6b4e587993cc3e8ad.jpg",
  },
  {
    id: 45,
    name: "Dzukou Valley Trek Stay",
    location: "Dzukou Valley, Nagaland",
    price: 2700,
    facilities: "Trekking Support • Scenic Views",
    image: "https://img.sanishtech.com/u/d056b9ac94f320600e8182aacea18fd3.jpg",
  },
  {
    id: 46,
    name: "Hornbill Festival Village Stay",
    location: "Hornbill Festival, Nagaland",
    price: 2900,
    facilities: "Festival Access • Cultural Shows",
    image: "https://img.sanishtech.com/u/c9eb28898520bfbfa5cb446281235fb8.jpg",
  },

  // ODISHA – East
  {
    id: 47,
    name: "Puri Beach Homestay",
    location: "Puri, Odisha",
    price: 2400,
    facilities: "Near Jagannath Temple • Beach Walks",
    image: "https://img.sanishtech.com/u/26cdeb021b8ca51e411ace95340befae.jpg",
  },
  {
    id: 48,
    name: "Konark Sun Temple Stay",
    location: "Konark Sun Temple, Odisha",
    price: 2300,
    facilities: "Heritage Tours • Local Guide",
    image: "https://img.sanishtech.com/u/c30576c07841f62c4aeb9e095f3de962.jpg",
  },
  {
    id: 49,
    name: "Chilika Lakefront Retreat",
    location: "Chilika Lake, Odisha",
    price: 2500,
    facilities: "Lake View • Bird Watching",
    image: "https://img.sanishtech.com/u/5490b38578dd112dfa5db5c6f34fd37b.jpg",
  },

  // PUNJAB – North
  {
    id: 50,
    name: "Golden Temple View Homestay",
    location: "Amritsar – Golden Temple, Punjab",
    price: 2600,
    facilities: "Walk to Temple • Langar Experience",
    image: "https://img.sanishtech.com/u/5000b3d641f754d9a8771d853d0d5c0f.jpg",
  },
  {
    id: 51,
    name: "Wagah Border Stay",
    location: "Wagah Border, Punjab",
    price: 2300,
    facilities: "Easy Border Ceremony Access",
    image: "https://img.sanishtech.com/u/65a39c870ab3366bf8c68c5708a05bcc.jpg",
  },

  // RAJASTHAN – West
  {
    id: 52,
    name: "Jaipur Haveli Stay",
    location: "Jaipur, Rajasthan",
    price: 2700,
    facilities: "Heritage Rooms • Rooftop Dinner",
    image: "https://img.sanishtech.com/u/d61200cf66895a26b7f963f37f55b6cb.jpg",
  },
  {
    id: 53,
    name: "Udaipur Lake View Homestay",
    location: "Udaipur, Rajasthan",
    price: 2900,
    facilities: "Lake Facing • Romantic Ambience",
    image: "https://img.sanishtech.com/u/a17043142d06ebb952e29d5eec5ee549.jpg",
  },
  {
    id: 54,
    name: "Jaisalmer Desert Camp Homestay",
    location: "Jaisalmer, Rajasthan",
    price: 3000,
    facilities: "Camel Safari • Cultural Night",
    image: "https://img.sanishtech.com/u/e908939c408db6af5ba558c5e04bb97b.jpg",
  },
  {
    id: 55,
    name: "Blue City Homestay",
    location: "Jodhpur, Rajasthan",
    price: 2600,
    facilities: "Fort View • Old City Walks",
    image: "https://img.sanishtech.com/u/36ed8377ce1aa64df187df3c571ed3e0.jpg",
  },

  // SIKKIM – North-East
  {
    id: 56,
    name: "Gangtok Hill Homestay",
    location: "Gangtok, Sikkim",
    price: 2700,
    facilities: "Himalaya Views • City Access",
    image: "https://img.sanishtech.com/u/7a54a2aa4e4372262949d749f11cbaf1.jpg",
  },
  {
    id: 57,
    name: "Nathula Pass Base Stay",
    location: "Near Nathula Pass, Sikkim",
    price: 2900,
    facilities: "High Altitude Stay • Scenic Drive",
    image: "https://img.sanishtech.com/u/6cb9531c9b9c43f7fcbc4e5005ddefe2.jpg",
  },
  {
    id: 58,
    name: "Gurudongmar Lake View Base",
    location: "Gurudongmar Region, Sikkim",
    price: 3000,
    facilities: "Base Stay • Mountain Views",
    image: "https://img.sanishtech.com/u/ba78ca5c637e86616158e6c3d2be00e3.jpg",
  },

  // TAMIL NADU – South
  {
    id: 59,
    name: "Ooty Hill Cottage",
    location: "Ooty, Tamil Nadu",
    price: 2500,
    facilities: "Tea Garden View • Fireplace",
    image: "https://img.sanishtech.com/u/663d840e762dbda3224adda789f0b50c.jpg",
  },
  {
    id: 60,
    name: "Kodaikanal Lake Homestay",
    location: "Kodaikanal, Tamil Nadu",
    price: 2600,
    facilities: "Near Lake • Misty Views",
    image: "https://img.sanishtech.com/u/c3d14f70596006ec835b67fc3795259a.jpg",
  },
  {
    id: 61,
    name: "Mahabalipuram Beach Stay",
    location: "Mahabalipuram, Tamil Nadu",
    price: 2400,
    facilities: "Temple + Beach Access",
    image: "https://img.sanishtech.com/u/6764ae415ea98319c272f2d5a8b2018f.jpg",
  },
  {
    id: 62,
    name: "Madurai Temple Homestay",
    location: "Madurai, Tamil Nadu",
    price: 2200,
    facilities: "Near Meenakshi Temple • Veg Meals",
    image: "https://img.sanishtech.com/u/4f7414992604481203b8dd8c7dc40c9c.jpg",
  },

  // TELANGANA – South
  {
    id: 63,
    name: "Hyderabad Charminar Stay",
    location: "Hyderabad – Charminar, Telangana",
    price: 2500,
    facilities: "City Centre • Food Streets",
    image: "https://img.sanishtech.com/u/21e0ba98d2f7bd3eaf32469e536cdfd2.jpg",
  },
  {
    id: 64,
    name: "Ramoji Film City Stay",
    location: "Ramoji Film City, Telangana",
    price: 2800,
    facilities: "Resort-Like • Film City Access",
    image: "https://img.sanishtech.com/u/2e02ea64da16703dcb4607656fe4d41f.jpg",
  },

  // TRIPURA – North-East
  {
    id: 65,
    name: "Agartala Palace View Stay",
    location: "Ujjayanta Palace, Tripura",
    price: 2300,
    facilities: "Near Palace • City Walks",
    image: "https://img.sanishtech.com/u/aff030a757e584cdd2b076e8c54b3abf.jpg",
  },
  {
    id: 66,
    name: "Neermahal Lake Palace Stay",
    location: "Neermahal, Tripura",
    price: 2400,
    facilities: "Lake Palace View • Boat Rides",
    image: "https://img.sanishtech.com/u/285fcd4ca3721210c07f9f90f6110f6b.jpg",
  },

  // UTTAR PRADESH – North
  {
    id: 67,
    name: "Taj Mahal View Homestay",
    location: "Agra – Taj Mahal, Uttar Pradesh",
    price: 2600,
    facilities: "Rooftop Taj View • Heritage Feel",
    image: "https://img.sanishtech.com/u/190d70d8e10962f7dea74d93a0a81b15.jpg",
  },
  {
    id: 68,
    name: "Ghatside Stay Varanasi",
    location: "Varanasi, Uttar Pradesh",
    price: 2400,
    facilities: "Near Ghats • Ganga Aarti View",
    image: "https://img.sanishtech.com/u/520939e40e9b212ae30fa9f5d319b784.jpg",
  },
  {
    id: 69,
    name: "Lucknow Heritage Homestay",
    location: "Lucknow, Uttar Pradesh",
    price: 2300,
    facilities: "Nawabi Food • City Tours",
    image: "https://img.sanishtech.com/u/069bb8df5ca5c0e4f4470134f9c6afee.jpg",
  },

  // UTTARAKHAND – North
  {
    id: 70,
    name: "Rishikesh Ganga View Stay",
    location: "Rishikesh, Uttarakhand",
    price: 2400,
    facilities: "Ganga View • Yoga Friendly",
    image: "https://img.sanishtech.com/u/813b47e25e55d1a84124bca29a676309.jpg",
  },
  {
    id: 71,
    name: "Haridwar Pilgrim Homestay",
    location: "Haridwar, Uttarakhand",
    price: 2200,
    facilities: "Near Har Ki Pauri • Veg Meals",
    image: "https://img.sanishtech.com/u/17e6718286f19a090dd0d3df040ede7a.jpg",
  },
  {
    id: 72,
    name: "Nainital Lake View Cottage",
    location: "Nainital, Uttarakhand",
    price: 2600,
    facilities: "Lake View • Balcony",
    image: "https://img.sanishtech.com/u/6d60eac95d1bbbc26d2b954262bc8124.jpg",
  },
  {
    id: 73,
    name: "Valley of Flowers Base Stay",
    location: "Valley of Flowers Region, Uttarakhand",
    price: 2700,
    facilities: "Trekking Base • Mountain Views",
    image: "https://img.sanishtech.com/u/3fa1181e93f19f429fea5f009ff1ca21.jpg",
  },

  // WEST BENGAL – East
  {
    id: 74,
    name: "Kolkata City Heritage Stay",
    location: "Kolkata, West Bengal",
    price: 2300,
    facilities: "City Centre • Heritage Zones",
    image: "https://img.sanishtech.com/u/4dfb7ece41eee872e7c5aecfda27d720.jpg",
  },
  {
    id: 75,
    name: "Darjeeling Tea Garden Homestay",
    location: "Darjeeling, West Bengal",
    price: 2700,
    facilities: "Tea Estate • Toy Train Nearby",
    image: "https://img.sanishtech.com/u/d71db3030bf80520242ab22ec1c68763.jpg",
  },
  {
    id: 76,
    name: "Sundarbans Eco Homestay",
    location: "Sundarbans, West Bengal",
    price: 2600,
    facilities: "Mangrove Tours • Eco Friendly",
    image: "https://img.sanishtech.com/u/6bf694a39bc6b1ccadb0bccce33d7fdb.jpg",
  },

  // DELHI (NCT) – Capital
  {
    id: 77,
    name: "India Gate Central Stay",
    location: "Near India Gate, Delhi (NCT)",
    price: 2500,
    facilities: "City Access • India Gate Evening Walk",
    image: "https://img.sanishtech.com/u/d5be64e53eb61e072b4acd460e79ee68.jpg",
  },
  {
    id: 78,
    name: "Qutub Minar Heritage Stay",
    location: "Near Qutub Minar, Delhi (NCT)",
    price: 2400,
    facilities: "Heritage Area • City Explore",
    image: "https://img.sanishtech.com/u/86797ea6a3683a607c2821e85f44f401.jpg",
  },
  {
    id: 79,
    name: "Old Delhi Fort View Stay",
    location: "Near Red Fort, Delhi (NCT)",
    price: 2300,
    facilities: "Old City Experience • Street Food",
    image: "https://img.sanishtech.com/u/fad403daa3e1bcbaee824e118930200e.jpg",
  },

  // JAMMU & KASHMIR – North
  {
    id: 80,
    name: "Srinagar Houseboat Stay",
    location: "Srinagar, Jammu & Kashmir",
    price: 3200,
    facilities: "Dal Lake Houseboat • Shikara Ride",
    image: "https://img.sanishtech.com/u/fa21c0c296b947fd80c305c9541d3e97.jpg",
  },
  {
    id: 81,
    name: "Gulmarg Ski Homestay",
    location: "Gulmarg, Jammu & Kashmir",
    price: 3000,
    facilities: "Snow Activities • Mountain View",
    image: "https://img.sanishtech.com/u/fa21c0c296b947fd80c305c9541d3e97.jpg",
  },
  {
    id: 82,
    name: "Pahalgam Valley Homestay",
    location: "Pahalgam, Jammu & Kashmir",
    price: 2800,
    facilities: "Valley View • Nature Trails",
    image: "https://img.sanishtech.com/u/6f4649989c60876083f07670b71e508e.jpg",
  },

  // LADAKH – North
  {
    id: 83,
    name: "Leh Monastery View Homestay",
    location: "Leh, Ladakh",
    price: 3000,
    facilities: "High Altitude • Monastery Nearby",
    image: "https://img.sanishtech.com/u/ca90ab5250eb0fb328189947d6b52f11.jpg",
  },
  {
    id: 84,
    name: "Pangong Lakefront Camp",
    location: "Pangong Lake, Ladakh",
    price: 3400,
    facilities: "Lakefront Tents • Stargazing",
    image: "https://img.sanishtech.com/u/ca90ab5250eb0fb328189947d6b52f11.jpg",
  },
  {
    id: 85,
    name: "Nubra Valley Sand Dunes Stay",
    location: "Nubra Valley, Ladakh",
    price: 3200,
    facilities: "Desert + Mountain Views • Camel Ride",
    image: "https://img.sanishtech.com/u/76a0adb5da0ad87fd271e469109b7ede.jpg",
  },

  // PUDUCHERRY – South
  {
    id: 86,
    name: "White Town Heritage Stay",
    location: "White Town, Puducherry",
    price: 2500,
    facilities: "French Style Home • Beach Walk",
    image: "https://img.sanishtech.com/u/0d2f13b272ea6d08757657903ba62fa8.jpg",
  },
  {
    id: 87,
    name: "Auroville Serenity Homestay",
    location: "Auroville, Puducherry",
    price: 2400,
    facilities: "Calm Space • Yoga Friendly",
    image: "https://img.sanishtech.com/u/3047f582b81f3113095306566ce0de9d.jpg",
  },
  {
    id: 88,
    name: "Promenade Beachfront Homestay",
    location: "Promenade Beach, Puducherry",
    price: 2600,
    facilities: "Sea View • Evening Promenade Walks",
    image: "https://img.sanishtech.com/u/8e57699c589d473ef0ca17f35f980444.jpg",
  },

  // ANDAMAN & NICOBAR – Islands
  {
    id: 89,
    name: "Port Blair Bay View Stay",
    location: "Port Blair, Andaman & Nicobar Islands",
    price: 3200,
    facilities: "Sea View • Island Tours",
    image: "https://img.sanishtech.com/u/a3ee0de66bad5fe2ec3eda12c5ebbf01.jpg",
  },
  {
    id: 90,
    name: "Havelock Beach Homestay",
    location: "Havelock Island, Andaman & Nicobar Islands",
    price: 3400,
    facilities: "Beach Access • Coral Trips",
    image: "https://img.sanishtech.com/u/5a4dee000ceaee4dede7af5f8604ea83.jpg",
  },
];

export default function Homestays() {
  const [search, setSearch] = useState("");

  // booking state
  const [selected, setSelected] = useState(null); // selected homestay
  const [checkIn, setCheckIn] = useState("");
  const [days, setDays] = useState(1);

  // filter by name or location
  const filteredHomestays = HOMESTAYS.filter((h) => {
    const text = search.toLowerCase();
    return (
      h.name.toLowerCase().includes(text) ||
      h.location.toLowerCase().includes(text)
    );
  });

  function handleBookClick(h) {
    setSelected(h);
    setCheckIn("");
    setDays(1);
    const el = document.getElementById("booking-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  function handleConfirmBooking(e) {
    e.preventDefault();

    if (!selected) {
      alert("Please select a homestay to book.");
      return;
    }

    if (!checkIn) {
      alert("Please choose a check-in date.");
      return;
    }

    const nights = Number(days);
    if (!nights || nights <= 0) {
      alert("Number of days must be at least 1.");
      return;
    }

    const checkInDate = new Date(checkIn + "T00:00:00");
    if (Number.isNaN(checkInDate.getTime())) {
      alert("Please enter a valid check-in date.");
      return;
    }

    const checkOutDate = new Date(checkInDate);
    checkOutDate.setDate(checkOutDate.getDate() + nights);

    const totalAmount = selected.price * nights;

    alert(
      `Booking Summary

Homestay: ${selected.name}
Location: ${selected.location}

Check-in:  ${checkInDate.toDateString()}
Check-out: ${checkOutDate.toDateString()}
No. of nights: ${nights}

Total amount: ₹${totalAmount}`
    );
  }

  return (
    <section
      style={{
        maxWidth: "1100px",
        margin: "2rem auto",
        padding: "0 1.5rem",
      }}
    >
      <h1>Homestay Listings &amp; Management</h1>
      <p>
        Search for homestays by location or name. This list covers major tourist
        places across India mapped to sample homestays.
      </p>

      {/* search input */}
      <input
        type="text"
        placeholder="Search by location or name (e.g. Coorg, Tirupati, Goa, Ladakh)..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          margin: "1rem 0",
          padding: "0.5rem 0.6rem",
          width: "100%",
          maxWidth: "400px",
        }}
      />

      {filteredHomestays.length === 0 && (
        <p>No homestays found for “{search}”. Try another city or place.</p>
      )}

      {/* homestay cards */}
      {filteredHomestays.map((h) => (
        <div
          key={h.id}
          style={{
            border: "1px solid #e5e7eb",
            padding: "1rem",
            marginBottom: "1rem",
            background: "#ffffff",
            display: "flex",
            gap: "1rem",
            alignItems: "stretch",
          }}
        >
          {/* image */}
          <div style={{ flex: "0 0 220px" }}>
            <img
              src={h.image || DEFAULT_IMAGE}
              alt={h.name}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = FALLBACK_IMAGE;
              }}
              style={{
                width: "100%",
                height: "160px",
                objectFit: "cover",
                borderRadius: "6px",
              }}
            />
          </div>

          {/* text info */}
          <div style={{ flex: 1 }}>
            <h2 style={{ marginBottom: "0.2rem" }}>{h.name}</h2>
            <p style={{ marginBottom: "0.2rem" }}>{h.location}</p>
            <p style={{ marginBottom: "0.2rem" }}>₹{h.price} / night</p>
            <p style={{ fontSize: "0.9rem", color: "#4b5563" }}>
              {h.facilities}
            </p>

            <button
              onClick={() => handleBookClick(h)}
              style={{ marginTop: "0.8rem", width: "100%" }}
            >
              Book Now
            </button>
          </div>
        </div>
      ))}

      {/* booking form at bottom */}
      {selected && (
        <div
          id="booking-section"
          style={{
            marginTop: "2rem",
            padding: "1.2rem 1.3rem",
            borderRadius: "8px",
            border: "1px solid #e5e7eb",
            background: "#ffffff",
          }}
        >
          <h2>Booking Details</h2>
          <p>
            You are booking: <strong>{selected.name}</strong> in{" "}
            <strong>{selected.location}</strong> (₹{selected.price} per night)
          </p>

          <form
            onSubmit={handleConfirmBooking}
            style={{ marginTop: "1rem", maxWidth: "420px" }}
          >
            <label style={{ marginTop: "0.5rem", fontSize: "0.9rem" }}>
              Check-in date
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                style={{ marginTop: "0.25rem" }}
              />
            </label>

            <label style={{ marginTop: "0.8rem", fontSize: "0.9rem" }}>
              Number of days
              <input
                type="number"
                min="1"
                value={days}
                onChange={(e) => setDays(e.target.value)}
                style={{ marginTop: "0.25rem" }}
              />
            </label>

            <button type="submit" style={{ marginTop: "1rem" }}>
              Confirm Booking (demo)
            </button>
          </form>
        </div>
      )}
    </section>
  );
}
